const forearmAngle = 60
const shieldOffset = -0.20
const centerTolerance = 0.001
const angleTolerance = 0.1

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

function shapedShields(document) {
  return cylinders(document).filter(({ params }) =>
    isNear(params?.h, 0.05, 0.005)
      && isNear(params.topRx, 0.34, 0.005) && isNear(params.botRx, 0.34, 0.005)
      && isNear(params.topRy, 0.22, 0.005) && isNear(params.botRy, 0.22, 0.005),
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
    message: '## Together Forever\nThis statue needs a shield to protect them from arrows. Let’s make an oval shield and attach it to their raised arm.',
    options: { next: 'placeCylinder' },
  }
}

export function placeCylinder() {
  return {
    message: 'Start with a cylinder. Click **Cylinder** in the toolbar, then click the grid beside the statue to place it.',
    options: {
      next: 'shapeShield',
      highlight_pos: { tool: 'cylinder' },
      on: { type: 'documentChanged', where: ({ document }) => cylinders(document).length > 0 },
    },
  }
}

export function shapeShield() {
  return {
    message: 'Let’s flatten the cylinder into an oval.\n\nDrag a **square handle** to open its size field. Set the **width (X)** to **0.68 m**, the **depth (Y)** to **0.44 m**, and the **height (Z)** to **0.05 m**. Press Enter after each value.',
    options: {
      next: 'makeForearmConnector',
      on: { type: 'documentChanged', where: ({ document }) => shapedShields(document).length > 0 },
    },
  }
}

export function makeForearmConnector() {
  return {
    message: 'A **mate connector** marks where two parts will join. Click **Create Mate**, then click the **curved middle of the raised gold forearm**. Look for **center · +Z** in the dialog.\n\nTurn on **Move**, choose **Rotate about X**, and enter **60°**. Click the checkmark to save.',
    options: {
      next: 'makeShieldConnector',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) => forearmConnectors(document).length > 0 },
    },
  }
}

export function makeShieldConnector() {
  return {
    message: 'Click **Create Mate** again. This time click the center of the shield’s **flat top face**. Look for **+Z center** in the dialog.\n\nTurn on **Move** and enter **-0.20 m** in **Offset Z** to leave room for the arm. Click the checkmark to save.',
    options: {
      next: 'fastenShield',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) =>
        shapedShields(document).some((shield) => shieldConnectors(document, shield).length > 0) },
    },
  }
}

export function shieldIsFastened(document) {
  const forearm = part(document, 'left_forearm')
  const armPose = document?.poses.find((pose) => pose.id === forearm?.id)
  if (!armPose) return false
  const forearmIds = new Set(forearmConnectors(document).map((mate) => mate.id))
  return shapedShields(document).some((shield) => {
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
    message: 'A **Fastened mate** holds two parts together. Click **Fastened** in the toolbar. In **Mate features** on the left, click the **forearm connector** first, then the **shield connector**.\n\nThe shield should stand upright **in front of** the forearm. Use **Flip** if it sits behind the arm, or **Reorient** if it’s sideways. Click the checkmark to save. To make a correction, reopen the Fastened mate from **Mate features**.',
    options: {
      next: 'finished',
      highlight_pos: { tool: 'fastened' },
      on: { type: 'documentChanged', where: ({ document }) => shieldIsFastened(document) },
    },
  }
}

export function finished() {
  return {
    message: '## Congratulations!\nYou made an oval shield and fastened it to the statue’s arm.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    options: null,
  }
}
