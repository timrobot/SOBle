// The shield is sized in inches, the UI's unit; the checks compare meters.
const INCH = 0.0254
const shieldInches = { x: 27, y: 17, z: 2 }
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

// A drag with Scale lands on whole inches, so desktop asks for the sizes; a
// finger is less exact, so on touch the shield only has to be close: a flat
// oval, wider than deep.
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

// The shield's target pose: upright in front of the raised forearm, 7 in of
// air between the arm's center and the shield's back. Whole inches and right
// angles, so snapped drags (whole inches, 5° steps) land on it exactly.
const ghostInches = { x: 11, y: -24, z: 46 }
// [w, x, y, z]: the 27 in side (local X) stands along world Z, the flat face
// (local Z) looks along world -Y, the statue's front.
const ghostQuat = [0.5, 0.5, -0.5, 0.5]
const shieldGhost = {
  shape: 'cylinder',
  x: ghostInches.x * INCH, y: ghostInches.y * INCH, z: ghostInches.z * INCH,
  sx: shieldInches.x * INCH, sy: shieldInches.y * INCH, sz: shieldInches.z * INCH,
  quat: ghostQuat,
}
const poseDistance = 1 * INCH
const poseDegrees = 5

// [w, x, y, z] quaternion product a·b.
function quatMultiply([aw, ax, ay, az], [bw, bx, by, bz]) {
  return [
    aw * bw - ax * bx - ay * by - az * bz,
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
  ]
}

// An oval shield looks the same spun a half turn about its face normal (its
// local Z) and the same facing backwards (a half turn about its local X or
// Y), so four orientations fill the ghost: the ghost's q times 1, X, Y or Z
// half turns. q and -q are one orientation, hence |dot|.
const ghostQuats = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]].map((half) => quatMultiply(ghostQuat, half))

/** Degrees between `quat` [w, x, y, z] and the nearest orientation that fills the ghost. */
export function degreesFromGhost(quat) {
  const length = Math.hypot(...(quat || []))
  if (quat?.length !== 4 || !(length > 0)) return Infinity
  const dot = Math.max(...ghostQuats.map((target) =>
    Math.abs(target.reduce((sum, value, i) => sum + value * quat[i], 0)) / length))
  return 2 * Math.acos(Math.min(1, dot)) * 180 / Math.PI
}

/** A shaped shield standing in the ghost: near its center, turned like it. */
function inGhost(document, shield) {
  const pose = document?.poses?.find((candidate) => candidate.id === shield.id)
  if (!pose) return false
  const [x, y, z] = pose.pos
  return Math.hypot(x - shieldGhost.x, y - shieldGhost.y, z - shieldGhost.z) <= poseDistance
    && degreesFromGhost(pose.quat) <= poseDegrees
}

function posedShields(document, device) {
  return shapedShields(document, device).filter((shield) => inGhost(document, shield))
}

// A connector's part: an implicit pick names it, a mate connector's Origin does.
function connectorPart(document, connector) {
  if (connector?.source !== 'feature') return connector?.instanceId
  return document.mates.find((mate) => mate.id === connector.mateId)?.origin?.instanceId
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
      desktop: `Flatten the cylinder into an oval shield the size of the **green ghost** by the statue’s raised arm. Turn on **Scale** in the toolbar and drag the cylinder to **${feetInches(shieldInches.x)}** wide (X), **${feetInches(shieldInches.y)}** deep (Y) and **${feetInches(shieldInches.z)}** thick.`,
      mobile: `Flatten the cylinder into an oval shield the size of the **green ghost** by the statue’s raised arm. Pick **Scale** (in **Transform**) and drag it to about **${feetInches(shieldInches.x)}** wide (X), **${feetInches(shieldInches.y)}** deep (Y) and **${feetInches(shieldInches.z)}** thick. Close is good enough.`,
    },
    options: {
      next: 'poseShield',
      highlight_pos: { tool: 'scale' },
      highlight_ghost: shieldGhost,
      on: { type: 'documentChanged', where: ({ document, device }) => shapedShields(document, device).length > 0 },
    },
  }
}

export function poseShield() {
  return {
    message: {
      desktop: 'Now stand the shield in the ghost. Turn on **Rotate** in the toolbar and drag the shield to spin it like a ball until it stands upright, facing out like the ghost. Then turn on **Translate** and drag the shield into the ghost.',
      mobile: 'Now stand the shield in the ghost. Pick **Rotate** (in **Transform**) and drag the shield to spin it like a ball until it stands upright, facing out like the ghost. Then pick **Translate** and drag the shield into the ghost.',
    },
    options: {
      next: 'fastenShield',
      highlight_pos: { tool: 'rotate' },
      highlight_ghost: shieldGhost,
      on: { type: 'documentChanged', where: ({ document, device }) => posedShields(document, device).length > 0 },
    },
  }
}

/** A shield in the ghost, held to the forearm by an accepted Fastened mate. */
export function shieldIsFastened(document, device = 'desktop') {
  const forearm = part(document, 'left_forearm')
  if (!forearm) return false
  return posedShields(document, device).some((shield) => document.mates.some((mate) => {
    if (mate.type !== 'fastened' || mate.draft || mate.valid !== true) return false
    const parts = (mate.connectors || []).map((connector) => connectorPart(document, connector))
    return parts.includes(forearm.id) && parts.includes(shield.id)
  }))
}

export function fastenShield() {
  return {
    message: {
      desktop: 'A **Fastened mate** holds two parts together. Click **Fastened** in the toolbar, click the **raised gold forearm**, then the **shield**. Fastened keeps them where they stand, so click the checkmark.',
      mobile: 'A **Fastened mate** holds two parts together. Tap **Fastened** (in **Mates**), tap the **raised gold forearm**, then the **shield**. Fastened keeps them where they stand, so tap the checkmark.',
    },
    options: {
      next: 'finished',
      highlight_pos: { tool: 'fastened' },
      highlight_ghost: shieldGhost,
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
