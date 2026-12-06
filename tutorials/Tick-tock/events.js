const clockPivot = 'clock-pivot-connector'
const swingLimit = 20
const pendulumSize = { sx: 0.14, sy: 0.12, sz: 0.64 }

const closeTo = (value, target, tolerance = 0.001) =>
  Number.isFinite(value) && Math.abs(value - target) < tolerance

function boxes(document) {
  return (document?.instances ?? []).filter(({ kind, draft, fixed, grounded }) =>
    kind === 'box' && !draft && !fixed && !grounded)
}

function sizedBoxes(document, dimensions) {
  return boxes(document).filter(({ params }) =>
    dimensions.every((key) => closeTo(params?.[key], pendulumSize[key])))
}

function topConnectors(document) {
  const pendulumIds = new Set(sizedBoxes(document, Object.keys(pendulumSize)).map(({ id }) => id))
  return (document?.mates ?? []).filter((mate) => {
    const origin = mate.origin
    return mate.type === 'create-mate' && mate.valid !== false
      && pendulumIds.has(origin?.instanceId)
      && origin.localPos?.length === 3
      && Math.hypot(origin.localPos[0], origin.localPos[1], origin.localPos[2] - pendulumSize.sz / 2) < 0.001
      && Math.abs(origin.localQuat?.[0]) > 0.9999
  })
}

function pendulumConnectors(document) {
  return topConnectors(document).filter((mate) => !mate.draft
    && mate.move && mate.rotation?.axis === 'x' && closeTo(mate.rotation.degrees, 90)
    && Math.hypot(mate.offset?.x ?? 0, mate.offset?.y ?? 0, mate.offset?.z ?? 0) < 0.001)
}

function findHinge(document, requireLimits = false) {
  const connectors = pendulumConnectors(document)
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
    message: '## Tick-tock\nWe have a clock which is missing its pendulum.\n\nClick :box: **Box** in the top toolbar, then click an open spot beside the clock to place it.',
    options: {
      next: 'sizePendulum',
      highlight_pos: { tool: 'box' },
      on: { type: 'documentChanged', where: ({ document }) => boxes(document).length > 0 },
    },
  }
}

export function sizePendulum() {
  return {
    message: 'Click the box to show its three arrows. This control is called the **triad**. Click the small square that controls the box’s **width**. Type **0.14 m** and press Enter.',
    options: {
      next: 'sizeDepth',
      on: { type: 'documentChanged', where: ({ document }) => sizedBoxes(document, ['sx']).length > 0 },
    },
  }
}

export function sizeDepth() {
  return {
    message: 'Click the small square that controls the box’s **depth**, from front to back. Type **0.12 m** and press Enter.',
    options: {
      next: 'sizeHeight',
      on: { type: 'documentChanged', where: ({ document }) => sizedBoxes(document, ['sx', 'sy']).length > 0 },
    },
  }
}

export function sizeHeight() {
  return {
    message: 'Click the small square that controls the box’s **height**. Type **0.64 m** and press Enter. This long piece will be our **pendulum**.',
    options: {
      next: 'makePendulumConnector',
      on: { type: 'documentChanged', where: ({ document }) => sizedBoxes(document, Object.keys(pendulumSize)).length > 0 },
    },
  }
}

export function makePendulumConnector() {
  return {
    message: 'The pendulum will hang from its top. Click **Create Mate**, then click the center of its flat **top face**. The dialog should show **+Z center**. This point is called a **mate connector**. If you picked the wrong spot, click the small X beside it and try again.',
    options: {
      next: 'aimPendulumConnector',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) => topConnectors(document).length > 0 },
    },
  }
}

export function aimPendulumConnector() {
  return {
    message: 'Keep the mate dialog open. If you closed the dialog, reopen your connector in **Mate features**.\n\nIn the mate dialog, turn on **Move**, choose **Rotate about X**, and type **90°** in the angle field. Click the checkmark to save.',
    options: {
      next: 'startHinge',
      on: { type: 'documentChanged', where: ({ document }) => pendulumConnectors(document).length > 0 },
    },
  }
}

export function startHinge() {
  return {
    message: 'Let’s hang the pendulum on a hinge so it can swing. Click **Revolute** in the top toolbar to start the hinge.',
    options: {
      next: 'attachPendulum',
      highlight_pos: { tool: 'revolute' },
      on: { type: 'click', tool: 'revolute' },
    },
  }
}

export function attachPendulum() {
  return {
    message: 'In the revolute dialog, we have to select two joints. Click on **Clock Pivot** first, then click the connector you made for the pendulum. The pendulum should hang below the clock face.',
    options: {
      next: 'enableLimits',
      highlight_pos: { tool: 'revolute' },
      on: { type: 'documentChanged', where: ({ document }) => Boolean(findHinge(document)) },
    },
  }
}

export function enableLimits() {
  return {
    message: 'The clock needs stops to keep the pendulum from swinging too far. Turn on **Limits** in the Revolute dialog. If you already saved the hinge, click it in **Mate features** to reopen it.',
    options: {
      next: 'setLimits',
      on: { type: 'documentChanged', where: ({ document }) => Boolean(findHinge(document)?.mate.limitsEnabled) },
    },
  }
}

export function setLimits() {
  return {
    message: `Set **Min** to **-${swingLimit}°** and **Max** to **${swingLimit}°**. The two numbers set a stop on each side. Click the checkmark to save the hinge.`,
    options: {
      next: 'swingPendulum',
      on: { type: 'documentChanged', where: ({ document }) => Boolean(findHinge(document, true)) },
    },
  }
}

function observedStop({ document, transform }) {
  const hinge = findHinge(document, true)
  if (!hinge || transform?.type !== 'rotate' || transform.axis !== 'y'
    || transform.entityId !== hinge.pendulumId) return 0
  const pose = document.poses?.find(({ id }) => id === hinge.pendulumId)
  if (!pose?.quat) return 0
  const [w, x, y, z] = pose.quat
  const degrees = Math.atan2(2 * (x * z + w * y), 1 - 2 * (x * x + y * y)) * 180 / Math.PI
  return closeTo(Math.abs(degrees), swingLimit, 0.5) ? Math.sign(degrees) : 0
}

export function swingPendulum() {
  let firstStop = 0
  return {
    message: 'Select the pendulum to show its triad. Hold the **round handle above its center**. Drag sideways until the pendulum stops, then release.',
    options: {
      next: () => swingBack(firstStop),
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
    message: 'You reached the first stop. Drag the same round handle the other way until the pendulum stops again, then release.',
    options: {
      next: 'finished',
      on: { type: 'documentChanged', where: (event) => observedStop(event) === -firstStop },
    },
  }
}

export function finished() {
  return {
    message: '## Congratulations!\nYou built a pendulum, attached it with a Revolute mate, and used the triad to swing it to both angular stops.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    options: null,
  }
}
