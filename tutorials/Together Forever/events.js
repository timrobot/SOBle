// Positions are in inches, the UI's unit; the checks compare meters.
const INCH = 0.0254

// The scutum library object (objects/Decor & Media/scutum.xml): an imported
// GLB object whose collider is the box its .xml gives, half sizes in meters.
// Its frame is the middle of the shield's bounding box, upright with the boss
// toward -Y and the board curving back toward +Y, as it arrives from the
// Import window.
const shieldCollider = [0.3129, 0.1053, 0.512]

const isNear = (a, b, tolerance) => Number.isFinite(a) && Math.abs(a - b) < tolerance

/** Scuta the player imported (not resized: a scaled copy is no fit). */
function shields(document) {
  return (document?.instances || []).filter(({ kind, fixed, draft, params }) =>
    kind === 'glb' && !fixed && !draft && params?.collider?.type === 'box'
      && shieldCollider.every((half, i) => isNear(params.collider.size?.[i], half, 0.0005))
      && isNear(params.r, Math.max(...shieldCollider), 0.0005))
}

// The shield's target pose: upright in front of the bronze forearm guard,
// the left fist inside the board's curve with a couple of inches of air.
// Whole inches and no turn, so snapped drags (whole inches, 15° steps) land
// on it exactly. The outline is the scutum's bounding box.
const outlineInches = { x: 7, y: -21, z: 43 }
const shieldOutline = {
  x: outlineInches.x * INCH, y: outlineInches.y * INCH, z: outlineInches.z * INCH,
  sx: 2 * shieldCollider[0], sy: 2 * shieldCollider[1], sz: 2 * shieldCollider[2],
}
const poseDistance = 1 * INCH
const poseDegrees = 5

/**
 * Degrees between `quat` [w, x, y, z] and the nearest orientation that fills
 * the outline: no turn (upright, boss toward -Y), or a half turn about Y
 * (upside down), which a scutum, symmetric top to bottom and side to side,
 * fills just the same. Facing backwards puts the curve the wrong way and
 * does not fit. q and -q are one orientation, hence the absolute values.
 */
export function degreesFromOutline(quat) {
  const length = Math.hypot(...(quat || []))
  if (quat?.length !== 4 || !(length > 0)) return Infinity
  const nearest = Math.max(Math.abs(quat[0]), Math.abs(quat[2])) / length
  return 2 * Math.acos(Math.min(1, nearest)) * 180 / Math.PI
}

/** A shield standing in the outline: near its center, turned like it. */
function inOutline(document, shield) {
  const pose = document?.poses?.find((candidate) => candidate.id === shield.id)
  if (!pose) return false
  const [x, y, z] = pose.pos
  return Math.hypot(x - shieldOutline.x, y - shieldOutline.y, z - shieldOutline.z) <= poseDistance
    && degreesFromOutline(pose.quat) <= poseDegrees
}

function posedShields(document) {
  return shields(document).filter((shield) => inOutline(document, shield))
}

// A connector's part: an implicit pick names it, a mate connector's Origin does.
function connectorPart(document, connector) {
  if (connector?.source !== 'feature') return connector?.instanceId
  return document.mates.find((mate) => mate.id === connector.mateId)?.origin?.instanceId
}

export function init() {
  return {
    message: '## Together Forever\nThis legionary needs a shield against arrows. Let’s bring in a scutum and fasten it to the bronze guard on their left forearm.',
    options: { next: 'importShield' },
  }
}

export function importShield() {
  return {
    message: {
      desktop: 'Click **Import** in the toolbar, search for **Scutum**, pick the one named just **Scutum** and click the checkmark. It lands beside the legionary.',
      mobile: 'Tap **Import**, search for **Scutum**, pick the one named just **Scutum** and tap the checkmark. It lands beside the legionary.',
    },
    options: {
      next: 'poseShield',
      highlight_pos: { tool: 'import-part' },
      on: { type: 'documentChanged', where: ({ document }) => shields(document).length > 0 },
    },
  }
}

export function poseShield() {
  return {
    message: {
      desktop: 'Now stand the shield in the **green outline** in front of the legionary’s bronze forearm guard. Turn on **Translate** in the toolbar and drag the shield into the outline. If it got turned, use **Rotate** to stand it upright with the boss facing out.',
      mobile: 'Now stand the shield in the **green outline** in front of the legionary’s bronze forearm guard. Pick **Translate** (in **Transform**) and drag the shield into the outline. If it got turned, pick **Rotate** to stand it upright with the boss facing out.',
    },
    options: {
      next: 'fastenShield',
      highlight_pos: { tool: 'translate' },
      highlight_outline: shieldOutline,
      on: { type: 'documentChanged', where: ({ document }) => posedShields(document).length > 0 },
    },
  }
}

/**
 * A shield in the outline, held to the legionary by an accepted Fastened mate.
 * The lesson points at the forearm guard, but whichever legionary part the
 * player picks counts: the outline already says where the shield is.
 */
export function shieldIsFastened(document) {
  // The legionary's parts are the scene's fixed solids (Ground is no solid).
  const legionary = new Set((document?.instances || [])
    .filter((instance) => instance.fixed && instance.kind !== 'ground' && instance.kind !== 'plane').map(({ id }) => id))
  return posedShields(document).some((shield) => document.mates.some((mate) => {
    if (mate.type !== 'fastened' || mate.draft || mate.valid !== true) return false
    const parts = (mate.connectors || []).map((connector) => connectorPart(document, connector))
    return parts.includes(shield.id) && parts.some((id) => legionary.has(id))
  }))
}

export function fastenShield() {
  return {
    message: {
      desktop: 'A **Fastened mate** holds two parts together. Click **Fastened** in the toolbar, click the legionary’s **bronze forearm guard** (it’s behind the shield, so orbit to the side to reach it), then the **shield**. Fastened keeps them where they stand, so click the checkmark.',
      mobile: 'A **Fastened mate** holds two parts together. Tap **Fastened** (in **Mates**), tap the legionary’s **bronze forearm guard** (it’s behind the shield, so orbit to the side to reach it), then the **shield**. Fastened keeps them where they stand, so tap the checkmark.',
    },
    options: {
      next: 'finished',
      highlight_pos: { tool: 'fastened' },
      highlight_outline: shieldOutline,
      on: { type: 'documentChanged', where: ({ document }) => shieldIsFastened(document) },
    },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nYou fastened a scutum to the legionary’s arm.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
      mobile: '## Congratulations!\nYou fastened a scutum to the legionary’s arm.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    },
    options: null,
  }
}
