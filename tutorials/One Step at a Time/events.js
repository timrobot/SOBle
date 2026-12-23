// The stairs are sized in inches, the UI's unit; the checks compare meters.
const INCH = 0.0254
// The deck (Deck.xml) stands 48 in high, with a 48 in opening between its
// front posts: six 8 in rises reach it. Tread depth and landing keep the
// Stairs tool's sizes.
const goal = { steps: 6, rise: 8, width: 48 }
const tread = 10
const landingDepth = 36
const deckFrontY = 40
// Where the stairs' origin (the middle of the first riser's bottom edge)
// stands when the landing meets the deck.
const goalPosition = [0, deckFrontY - landingDepth - (goal.steps - 1) * tread, 0]
// The outline: the landing, the last step, against the deck.
const landingOutline = {
  x: 0, y: (deckFrontY - landingDepth / 2) * INCH, z: goal.steps * goal.rise * INCH / 2,
  sx: goal.width * INCH, sy: landingDepth * INCH, sz: goal.steps * goal.rise * INCH,
}
// Scale drags land on whole inches; a finger may leave the width a little off,
// and gets more room to set the stairs down.
const widthTolerance = { desktop: 0.5, mobile: 4 }
const placeTolerance = { desktop: 1.5, mobile: 4 }

// A length in inches as the UI shows it: 12 in or more in feet and inches (`2 ft 4 in`).
function feetInches(inches) {
  const n = +Math.abs(inches).toFixed(2)
  const ft = Math.floor(n / 12)
  const rest = +(n - ft * 12).toFixed(2)
  const text = ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`
  return inches < 0 ? `-${text}` : text
}

const isNear = (meters, inches, tolerance) => Number.isFinite(meters) && Math.abs(meters / INCH - inches) <= tolerance

/** The stairs the player has placed. */
function stairs(document) {
  return (document?.instances ?? []).filter((part) => part.kind === 'stairs' && !part.draft)
}

const hasSteps = ({ params }) => params.steps === goal.steps
const hasRise = ({ params }) => isNear(params.rise, goal.rise, 0.25)
const hasWidth = ({ params }, device) => isNear(params.width, goal.width, widthTolerance[device] ?? widthTolerance.desktop)

/** Stairs whose landing meets the deck, still facing it. */
function meetsDeck(document, part, device) {
  const pose = document?.poses?.find(({ id }) => id === part.id)
  if (!pose) return false
  const away = Math.hypot(...pose.pos.map((v, i) => v / INCH - goalPosition[i]))
  // Within 5° of unturned: the quaternion's w is the cosine of half the turn.
  return away <= (placeTolerance[device] ?? placeTolerance.desktop) && Math.abs(pose.quat[0]) >= Math.cos(2.5 * Math.PI / 180)
}

export function init() {
  return {
    message: '## One Step at a Time\nThere’s a telescope up on the lookout deck and no way to reach it. Let’s build some stairs.',
    options: { next: 'placeStairs' },
  }
}

export function placeStairs() {
  return {
    message: {
      desktop: 'A **generator** builds a whole part from a few numbers. Click **Stairs** in the toolbar, then click the grid in front of the deck to place a flight.',
      mobile: 'A **generator** builds a whole part from a few numbers. Tap **Stairs** (in **Generators**), then tap the grid in front of the deck to place a flight.',
    },
    options: {
      next: 'addSteps',
      highlight_pos: { tool: 'stairs' },
      highlight_outline: landingOutline,
      on: { type: 'documentChanged', where: ({ document }) => stairs(document).length > 0 },
    },
  }
}

export function addSteps() {
  return {
    message: {
      desktop: `The flight starts with two steps: one tread and a wide **landing** at the top. **Right-click** the stairs and press **+** until **Number of steps** reads **${goal.steps}**.`,
      mobile: `The flight starts with two steps: one tread and a wide **landing** at the top. **Hold a finger still** on the stairs, then tap **+** until **Number of steps** reads **${goal.steps}**.`,
    },
    options: {
      next: 'raiseSteps',
      highlight_outline: landingOutline,
      on: { type: 'documentChanged', where: ({ document }) => stairs(document).some(hasSteps) },
    },
  }
}

export function raiseSteps() {
  const rise = `Each step’s height is its **rise**. ${goal.steps} steps of ${feetInches(goal.rise)} reach the ${feetInches(goal.steps * goal.rise)} deck.`
  return {
    message: {
      desktop: `${rise} Turn on **Scale** in the toolbar and drag the stairs **up** until the rise reads **${feetInches(goal.rise)}**.`,
      mobile: `${rise} Pick **Scale** (in **Transform**) and drag the stairs **up** until the rise reads **${feetInches(goal.rise)}**.`,
    },
    options: {
      next: 'widenSteps',
      highlight_pos: { tool: 'scale' },
      highlight_outline: landingOutline,
      on: { type: 'documentChanged', where: ({ document }) => stairs(document).some((part) => hasSteps(part) && hasRise(part)) },
    },
  }
}

export function widenSteps() {
  return {
    message: {
      desktop: `Now fill the opening between the deck’s posts. With **Scale** still on, drag a side of the stairs **outward** until they are **${feetInches(goal.width)}** wide.`,
      mobile: `Now fill the opening between the deck’s posts. With **Scale** still on, drag a side of the stairs **outward** until they are about **${feetInches(goal.width)}** wide. Close is good enough.`,
    },
    options: {
      next: 'moveStairs',
      highlight_outline: landingOutline,
      on: {
        type: 'documentChanged',
        where: ({ document, device }) => stairs(document).some((part) => hasSteps(part) && hasRise(part) && hasWidth(part, device)),
      },
    },
  }
}

export function moveStairs() {
  return {
    message: {
      desktop: 'Turn on **Translate** in the toolbar and move the stairs until the landing fills the **green outline**. Drag an **arrow** to slide them along one direction, and keep them on the ground.',
      mobile: 'Pick **Translate** (in **Transform**) and drag the stairs until the landing fills the **green outline**. Orbit to look from the side and from above, and keep them on the ground.',
    },
    options: {
      next: 'finished',
      highlight_pos: { tool: 'translate' },
      highlight_outline: landingOutline,
      on: {
        type: 'documentChanged',
        where: ({ document, device }) => stairs(document).some((part) =>
          hasSteps(part) && hasRise(part) && hasWidth(part, device) && meetsDeck(document, part, device)),
      },
    },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nYour stairs climb all the way to the deck, and the telescope is yours.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
      mobile: '## Congratulations!\nYour stairs climb all the way to the deck, and the telescope is yours.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    },
    options: null,
  }
}
