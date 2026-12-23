// The pendulum is sized in inches, the UI's unit; the checks compare meters.
const INCH = 0.0254
const clockPivot = 'clock-pivot-connector'
const swingLimit = 20
const pendulumInches = { x: 6, y: 3, z: 24 }
/** Sizes a pendulum scaled by finger may take, in meters: every one clears the cabinet as it swings. */
export const pendulumRange = { sx: [0.08, 0.2], sy: [0.06, 0.2], sz: [0.5, 0.8] }
// A length in inches as the UI shows it: 12 in or more in feet and inches (`2 ft 4 in`).
function feetInches(inches) {
  const n = +Math.abs(inches).toFixed(2)
  const ft = Math.floor(n / 12)
  const rest = +(n - ft * 12).toFixed(2)
  const text = ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`
  return inches < 0 ? `-${text}` : text
}

// The outline: the pendulum hanging from the Clock Pivot, whose connector sits
// on the front of the brass pivot at (0, -0.01, 1.16) m. The pendulum's top
// face center meets it, so its center hangs half its height below.
const pivot = { x: 0, y: -0.01, z: 1.16 }
const pendulumOutline = {
  x: pivot.x, y: pivot.y, z: pivot.z - pendulumInches.z * INCH / 2,
  sx: pendulumInches.x * INCH, sy: pendulumInches.y * INCH, sz: pendulumInches.z * INCH,
}

const closeTo = (value, target, tolerance = 0.001) =>
  Number.isFinite(value) && Math.abs(value - target) < tolerance

function boxes(document) {
  return (document?.instances ?? []).filter(({ kind, draft, fixed, grounded }) =>
    kind === 'box' && !draft && !fixed && !grounded)
}

// A drag with Scale lands on whole inches, so desktop asks for the sizes; a
// finger is less exact, so on touch any long, thin box that swings clear will do.
const sizeTolerance = 0.005

function pendulums(document, device = 'desktop') {
  if (device === 'mobile') {
    return boxes(document).filter(({ params }) => Object.entries(pendulumRange)
      .every(([key, [min, max]]) => params?.[key] >= min && params[key] <= max))
  }
  return boxes(document).filter(({ params }) => closeTo(params?.sx, pendulumOutline.sx, sizeTolerance)
    && closeTo(params.sy, pendulumOutline.sy, sizeTolerance) && closeTo(params.sz, pendulumOutline.sz, sizeTolerance))
}

function topConnectors(document, device) {
  const heights = new Map(pendulums(document, device).map(({ id, params }) => [id, params.sz]))
  return (document?.mates ?? []).filter((mate) => {
    const origin = mate.origin
    return mate.type === 'create-mate' && mate.valid !== false
      && heights.has(origin?.instanceId)
      && origin.localPos?.length === 3
      && Math.hypot(origin.localPos[0], origin.localPos[1], origin.localPos[2] - heights.get(origin.instanceId) / 2) < 0.001
      && Math.abs(origin.localQuat?.[0]) > 0.9999
  })
}

function pendulumConnectors(document, device) {
  return topConnectors(document, device).filter((mate) => !mate.draft
    && mate.move && mate.rotation?.axis === 'x' && closeTo(mate.rotation.degrees, 90)
    && Math.hypot(mate.offset?.x ?? 0, mate.offset?.y ?? 0, mate.offset?.z ?? 0) < 0.001)
}

function findHinge(document, device, requireLimits = false) {
  const connectors = pendulumConnectors(document, device)
  for (const mate of document?.mates ?? []) {
    const [clock, moving] = mate.connectors ?? []
    if (mate.type !== 'revolute' || clock?.source !== 'feature' || clock.mateId !== clockPivot
      || moving?.source !== 'feature' || mate.alignFlip || (mate.alignReorient ?? 0) % 4 !== 0
      || mate.offsetEnabled) continue
    const connector = connectors.find(({ id }) => id === moving.mateId)
    if (!connector) continue
    if (requireLimits && (mate.draft || mate.valid !== true || !mate.limitsEnabled
      || !closeTo(mate.limitMin, -swingLimit) || !closeTo(mate.limitMax, swingLimit))) continue
    return { mate, pendulumId: connector.origin.instanceId }
  }
  return null
}

export function init() {
  return {
    message: '## Tick-tock\nThis clock is missing its pendulum. Let’s make one and hang it on a hinge so it swings.',
    options: { next: 'placeBox' },
  }
}

export function placeBox() {
  return {
    message: {
      desktop: 'Start with a block. Click :box: **Box** in the toolbar, then click an open spot beside the clock to place it.',
      mobile: 'Start with a block. Tap :box: **Box** (in **Shapes**), then tap an open spot beside the clock to place it.',
    },
    options: {
      next: 'sizePendulum',
      highlight_pos: { tool: 'box' },
      on: { type: 'documentChanged', where: ({ document }) => boxes(document).length > 0 },
    },
  }
}

export function sizePendulum() {
  return {
    message: {
      desktop: `Stretch the block into a long, thin **pendulum** the size of the **green outline** under the clock face. Turn on **Scale** in the toolbar and drag the block to **${feetInches(pendulumInches.x)}** wide (X), **${feetInches(pendulumInches.y)}** deep (Y) and **${feetInches(pendulumInches.z)}** tall (Z).`,
      mobile: `Stretch the block into a long, thin **pendulum** the size of the **green outline** under the clock face. Pick **Scale** (in **Transform**) and drag it to about **${feetInches(pendulumInches.x)}** wide (X), **${feetInches(pendulumInches.y)}** deep (Y) and **${feetInches(pendulumInches.z)}** tall (Z). Close is good enough.`,
    },
    options: {
      next: 'makePendulumConnector',
      highlight_pos: { tool: 'scale' },
      highlight_outline: pendulumOutline,
      on: { type: 'documentChanged', where: ({ document, device }) => pendulums(document, device).length > 0 },
    },
  }
}

export function makePendulumConnector() {
  return {
    message: {
      desktop: 'The pendulum hangs from its top. Click **Create Mate** in the toolbar, then click the center of the pendulum’s **top face** (**+Z center**). This point is a **mate connector**. Wrong spot? Click the X beside it and try again.',
      mobile: 'The pendulum hangs from its top. Tap **Create Mate** (in **Mates**), then tap the center of the pendulum’s **top face** (**+Z center**). This point is a **mate connector**. Wrong spot? Tap the X beside it and try again.',
    },
    options: {
      next: 'aimPendulumConnector',
      highlight_pos: { tool: 'create-mate' },
      highlight_outline: pendulumOutline,
      on: { type: 'documentChanged', where: ({ document, device }) => topConnectors(document, device).length > 0 },
    },
  }
}

export function aimPendulumConnector() {
  return {
    message: {
      desktop: 'In the mate dialog, turn on **Move**, choose **Rotate about X**, enter **90°**, and click the checkmark. Closed it? Reopen your connector in **Mate features**.',
      mobile: 'In the mate dialog, turn on **Move**, choose **Rotate about X**, enter **90°**, and tap the checkmark. Closed it? Reopen your connector in **Mate features**.',
    },
    options: {
      next: 'startHinge',
      highlight_outline: pendulumOutline,
      on: { type: 'documentChanged', where: ({ document, device }) => pendulumConnectors(document, device).length > 0 },
    },
  }
}

export function startHinge() {
  return {
    message: {
      desktop: 'A **Revolute mate** lets a part swing about one axis, like a hinge. Click **Revolute** in the toolbar.',
      mobile: 'A **Revolute mate** lets a part swing about one axis, like a hinge. Tap **Revolute** (in **Mates**).',
    },
    options: {
      next: 'attachPendulum',
      highlight_pos: { tool: 'revolute' },
      highlight_outline: pendulumOutline,
      on: { type: 'click', tool: 'revolute' },
    },
  }
}

export function attachPendulum() {
  return {
    message: {
      desktop: 'Click **Clock Pivot** first, then the connector you made on the pendulum. The pendulum swings into the green outline under the clock face.',
      mobile: 'Tap **Clock Pivot** first, then the connector you made on the pendulum. The pendulum swings into the green outline under the clock face.',
    },
    options: {
      next: 'enableLimits',
      highlight_pos: { tool: 'revolute' },
      highlight_outline: pendulumOutline,
      on: { type: 'documentChanged', where: ({ document, device }) => Boolean(findHinge(document, device)) },
    },
  }
}

export function enableLimits() {
  return {
    message: {
      desktop: 'Stops keep the pendulum from swinging too far. Turn on **Limits** in the Revolute dialog. Already saved it? Click it in **Mate features** to reopen it.',
      mobile: 'Stops keep the pendulum from swinging too far. Turn on **Limits** in the Revolute dialog. Already saved it? Tap it in **Mate features** to reopen it.',
    },
    options: {
      next: 'setLimits',
      on: { type: 'documentChanged', where: ({ document, device }) => Boolean(findHinge(document, device)?.mate.limitsEnabled) },
    },
  }
}

export function setLimits() {
  return {
    message: {
      desktop: `Set **Min** to **-${swingLimit}°** and **Max** to **${swingLimit}°**, one stop on each side. Click the checkmark to save the hinge.`,
      mobile: `Set **Min** to **-${swingLimit}°** and **Max** to **${swingLimit}°**, one stop on each side. Tap the checkmark to save the hinge.`,
    },
    options: {
      next: 'swingPendulum',
      on: { type: 'documentChanged', where: ({ document, device }) => Boolean(findHinge(document, device, true)) },
    },
  }
}

function observedStop({ document, transform, device }) {
  const hinge = findHinge(document, device, true)
  if (!hinge || transform?.type !== 'rotate' || transform.entityId !== hinge.pendulumId) return 0
  const pose = document.poses?.find(({ id }) => id === hinge.pendulumId)
  if (!pose?.quat) return 0
  const [w, x, y, z] = pose.quat
  const degrees = Math.atan2(2 * (x * z + w * y), 1 - 2 * (x * x + y * y)) * 180 / Math.PI
  return closeTo(Math.abs(degrees), swingLimit, 0.5) ? Math.sign(degrees) : 0
}

export function swingPendulum() {
  let firstStop = 0
  return {
    message: {
      desktop: 'Turn on **Rotate** in the toolbar, then drag the pendulum sideways until it stops.',
      mobile: 'Pick **Rotate** (in **Transform**), then drag the pendulum sideways until it stops.',
    },
    options: {
      next: () => swingBack(firstStop),
      highlight_pos: { tool: 'rotate' },
      on: {
        type: 'documentChanged',
        where: (event) => {
          firstStop = observedStop(event)
          return firstStop !== 0
        },
      },
    },
  }
}

function swingBack(firstStop) {
  return {
    message: 'First stop! Now drag the pendulum the other way until it stops again.',
    options: {
      next: 'finished',
      on: { type: 'documentChanged', where: (event) => observedStop(event) === -firstStop },
    },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nYou built a pendulum, hung it with a Revolute mate, and used **Rotate** to swing it to both stops.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
      mobile: '## Congratulations!\nYou built a pendulum, hung it with a Revolute mate, and used **Rotate** to swing it to both stops.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    },
    options: null,
  }
}
