const forearmAngle = 60
// The shield is sized in inches, the UI's unit; the checks compare meters.
const INCH = 0.0254
const shieldInches = { x: 27, y: 17, z: 2 }
const shieldOffsetInches = -8
const shieldOffset = shieldOffsetInches * INCH
const centerTolerance = 0.001
const angleTolerance = 0.1
// A length in inches as the UI shows it: 12 in or more in feet and inches (`2 ft 4 in`).
function feetInches(inches) {
  const n = +Math.abs(inches).toFixed(2)
  const ft = Math.floor(n / 12)
  const rest = +(n - ft * 12).toFixed(2)
  const text = ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`
  return inches < 0 ? `-${text}` : text
}

const isNear = (a, b, tolerance) => Number.isFinite(a) && Math.abs(a - b) < tolerance

function part(document, name) {
  return document?.instances.find((instance) =>
    instance.id === name || instance.name?.toLowerCase().replace(/ <\d+>$/, '').replaceAll(' ', '_') === name,
  )
}

function cylinders(document) {
  return (document?.instances || []).filter((instance) =>
    instance.kind === 'cylinder' && !instance.fixed && !instance.draft,
  )
}

// Desktop types the sizes; touch has no size field, so a shield shaped by
// dragging with Scale only has to be close: a flat oval, wider than deep.
const shieldTolerance = {
  desktop: { h: 0.005, rx: 0.005, ry: 0.005 },
  mobile: { h: 0.03, rx: 0.06, ry: 0.05 },
}

function shapedShields(document, device = 'desktop') {
  const tolerance = shieldTolerance[device] ?? shieldTolerance.desktop
  return cylinders(document).filter(({ params }) =>
    isNear(params?.h, shieldInches.z * INCH, tolerance.h)
      && isNear(params.topRx, shieldInches.x * INCH / 2, tolerance.rx) && isNear(params.botRx, shieldInches.x * INCH / 2, tolerance.rx)
      && isNear(params.topRy, shieldInches.y * INCH / 2, tolerance.ry) && isNear(params.botRy, shieldInches.y * INCH / 2, tolerance.ry)
      && params.topRx > params.topRy,
  )
}

function connectors(document, instance) {
  if (!instance) return []
  return (document?.mates || []).filter((mate) =>
    mate.type === 'create-mate' && !mate.draft && mate.valid !== false
      && mate.origin?.instanceId === instance.id && mate.move,
  )
}

function isCenteredOrigin(origin, z) {
  const position = origin.localPos
  return position?.length === 3
    && Math.hypot(position[0], position[1], position[2] - z) < centerTolerance
    && Math.abs(origin.localQuat?.[0]) > 0.9999
}

function forearmConnectors(document) {
  return connectors(document, part(document, 'left_forearm')).filter((mate) =>
    isCenteredOrigin(mate.origin, 0)
      && mate.rotation?.axis === 'x'
      && isNear(mate.rotation.degrees, forearmAngle, angleTolerance),
  )
}

function shieldConnectors(document, shield) {
  return connectors(document, shield).filter((mate) =>
    isCenteredOrigin(mate.origin, shield.params.h / 2)
      && isNear(mate.offset?.z, shieldOffset, centerTolerance),
  )
}

export function init() {
  return {
    message: '## Together Forever\nThis statue needs a shield against arrows. Let’s make an oval shield and attach it to their raised arm.',
    options: { next: 'placeCylinder' },
  }
}

export function placeCylinder() {
  return {
    message: {
      desktop: 'Start with a cylinder. Click **Cylinder** in the toolbar, then click the grid beside the statue to place it.',
      mobile: 'Start with a cylinder. Tap **Cylinder** (in **Shapes**), then tap beside the statue to place it.',
    },
    options: {
      next: 'shapeShield',
      highlight_pos: { tool: 'cylinder' },
      on: { type: 'documentChanged', where: ({ document }) => cylinders(document).length > 0 },
    },
  }
}

export function shapeShield() {
  return {
    message: {
      desktop: `Flatten the cylinder into an oval. Drag a **square handle** to open its size field, then set **X** to **${feetInches(shieldInches.x)}**, **Y** to **${feetInches(shieldInches.y)}**, and **Z** to **${feetInches(shieldInches.z)}**, pressing Enter after each.`,
      mobile: `Flatten the cylinder into an oval shield. Pick **Scale** (in **Transform**) and drag it to about **${feetInches(shieldInches.x)}** wide (X), **${feetInches(shieldInches.y)}** deep (Y) and **${feetInches(shieldInches.z)}** thick. Close is good enough.`,
    },
    options: {
      next: 'makeForearmConnector',
      // Touch picks Scale from the Transform menu; desktop drags the triad's square handles.
      highlight_pos: { mobile: { tool: 'scale' } },
      on: { type: 'documentChanged', where: ({ document, device }) => shapedShields(document, device).length > 0 },
    },
  }
}

export function makeForearmConnector() {
  return {
    message: {
      desktop: 'A **mate connector** marks where two parts join. Click **Create Mate**, then click the **curved middle of the raised gold forearm** (**center · +Z**).\n\nTurn on **Move**, choose **Rotate about X**, enter **60°**, and click the checkmark.',
      mobile: 'A **mate connector** marks where two parts join. Tap **Create Mate** (in **Mates**), then tap the **curved middle of the raised gold forearm** (**center · +Z**).\n\nTurn on **Move**, choose **Rotate about X**, enter **60°**, and tap the checkmark.',
    },
    options: {
      next: 'makeShieldConnector',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) => forearmConnectors(document).length > 0 },
    },
  }
}

export function makeShieldConnector() {
  return {
    message: {
      desktop: `Click **Create Mate** again, then the center of the shield’s **flat top face** (**+Z center**).\n\nTurn on **Move**, enter **${feetInches(shieldOffsetInches)}** in **Offset Z** to leave room for the arm, and click the checkmark.`,
      mobile: `Tap **Create Mate** again, then the center of the shield’s **flat top face** (**+Z center**).\n\nTurn on **Move**, enter **${feetInches(shieldOffsetInches)}** in **Offset Z** to leave room for the arm, and tap the checkmark.`,
    },
    options: {
      next: 'fastenShield',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document, device }) =>
        shapedShields(document, device).some((shield) => shieldConnectors(document, shield).length > 0) },
    },
  }
}

export function shieldIsFastened(document, device = 'desktop') {
  const forearm = part(document, 'left_forearm')
  const armPose = document?.poses.find((pose) => pose.id === forearm?.id)
  if (!armPose) return false
  const forearmIds = new Set(forearmConnectors(document).map((mate) => mate.id))
  return shapedShields(document, device).some((shield) => {
    const shieldIds = new Set(shieldConnectors(document, shield).map((mate) => mate.id))
    const fastened = document.mates.some((mate) => {
      if (mate.type !== 'fastened' || mate.draft || mate.valid !== true) return false
      const ids = (mate.connectors || []).filter((connector) => connector.source === 'feature').map((connector) => connector.mateId)
      return ids.some((id) => forearmIds.has(id)) && ids.some((id) => shieldIds.has(id))
    })
    const shieldPose = document.poses.find((pose) => pose.id === shield.id)
    if (!fastened || !shieldPose) return false
    const [w, x, y, z] = shieldPose.quat
    const forward = 2 * (w * x - y * z)
    const upright = Math.abs(2 * (x * z - w * y))
    const clearance = armPose.pos[1] - shieldPose.pos[1]
    return forward > 0.99 && upright > 0.99 && isNear(clearance, -shieldOffset - shield.params.h / 2, 0.01)
  })
}

export function fastenShield() {
  return {
    message: {
      desktop: 'A **Fastened mate** holds two parts together. Click **Fastened** in the toolbar. In **Mate features** on the left, click the **forearm connector**, then the **shield connector**.\n\nThe shield should stand upright **in front of** the forearm. Use **Flip** if it’s behind, **Reorient** if it’s sideways, then click the checkmark.',
      mobile: 'A **Fastened mate** holds two parts together. Tap **Fastened** (in **Mates**). In **Mate features**, tap the **forearm connector**, then the **shield connector**.\n\nThe shield should stand upright **in front of** the forearm. Use **Flip** if it’s behind, **Reorient** if it’s sideways, then tap the checkmark.',
    },
    options: {
      next: 'finished',
      highlight_pos: { tool: 'fastened' },
      on: { type: 'documentChanged', where: ({ document, device }) => shieldIsFastened(document, device) },
    },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nYou made an oval shield and fastened it to the statue’s arm.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
      mobile: '## Congratulations!\nYou made an oval shield and fastened it to the statue’s arm.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    },
    options: null,
  }
}
