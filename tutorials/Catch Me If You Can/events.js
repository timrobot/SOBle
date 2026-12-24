// Lengths are in inches, the UI's unit; the checks compare meters.
const INCH = 0.0254

// The can on the Study table (objects/Scenes/study.xml): its origin is the
// middle of its bottom, the only point it offers a connector at.
const CAN = 'can_of_cola'

// Half of the can's height, to the half inch, and what counts as near it.
const upInches = 2.5
const nearInches = 1

// Where the open moving jaw is as the lesson starts.
const jaw = { x: 0.322, y: -0.004, z: 1.159 }

/** `v` turned by the quaternion [w, x, y, z]. */
function turn([w, x, y, z], v) {
  const cross = ([ax, ay, az], [bx, by, bz]) => [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]
  const t = cross([x, y, z], v).map((n) => 2 * n)
  const u = cross([x, y, z], t)
  return v.map((n, i) => n + w * t[i] + u[i])
}

/** The mate connectors on the can, also the one still open in its dialog. */
function connectorsOnCan(document) {
  return (document?.mates || []).filter(({ type, origin }) => type === 'create-mate' && origin?.instanceId === CAN)
}

/** A point on the can, in its own frame, is near `upInches` up its middle. */
function inMiddle([x, y, z]) {
  return Math.hypot(x, y, z - upInches * INCH) <= nearInches * INCH
}

/** Where a mate connector is on its part. */
function pointOf({ origin, move, offset }) {
  if (!move || !offset) return origin.localPos
  const moved = turn(origin.localQuat, [offset.x, offset.y, offset.z])
  return origin.localPos.map((v, i) => v + moved[i])
}

/** An accepted mate connector at the can's middle. */
export function connectorInMiddle(document) {
  return connectorsOnCan(document).some((mate) => !mate.draft && inMiddle(pointOf(mate)))
}

/** Grab target went to the middle of the can, with the jaws on either side of it. */
export function clawAroundCan({ claw, target, roll }) {
  return /between_jaws/.test(claw.name) && target.instance === CAN && inMiddle(target.local.pos) && roll === 'Turned 90°'
}

// Lift raises the can about 2.2 in: its weight pulls the arm down. The claw
// alone goes up 4 in, so one that is this far ahead of the can has lost it.
const liftedInches = 1.5
const lostInches = 1
/** The can stays up this many checks (one a frame) before the lesson says so: about a second. */
const HELD_CHECKS = 60

/**
 * Watches the can from where it stands now: 'up' once it has been off the
 * table for a while, 'lost' once the claw went up without it, else null.
 */
export function watchLift() {
  let from = null
  let held = 0
  return ({ follower, parts }) => {
    const claw = follower.position('gripper')?.[2]
    const can = parts.position(CAN)?.[2]
    if (claw === undefined || can === undefined) return null
    from ??= { claw, can }
    const [clawUp, canUp] = [claw - from.claw, can - from.can].map((v) => v / INCH)
    held = canUp > liftedInches ? held + 1 : 0
    if (held >= HELD_CHECKS) return 'up'
    return clawUp - canUp > lostInches && clawUp > liftedInches ? 'lost' : null
  }
}

export function init() {
  return {
    message: '## Catch Me If You Can\nThis is **SO101**, a robot arm on wheels, and that’s a can of coke on its table. Let’s have it pick up the can. Its claw is already open, so first show it where to reach.',
    options: { next: 'connectorOnCan' },
  }
}

export function connectorOnCan() {
  const what = 'A **mate connector** marks a point on a part, and which way it faces. The robot can aim for one.'
  return {
    message: {
      desktop: `${what}\n\nClick **Create Mate** in the toolbar, then click the **can**.`,
      mobile: `${what}\n\nTap **Create Mate** (in **Mates**), then tap the **can**. Pinch with two fingers to zoom in on it first.`,
    },
    options: {
      next: 'raiseConnector',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) => connectorsOnCan(document).length > 0 },
    },
  }
}

export function raiseConnector() {
  let removed = false
  const where = `The connector sits at the bottom of the can. Raise it to the middle: turn on **Move** and type **${upInches}** in the **Z** field, the third one.`
  return {
    message: {
      desktop: `${where} Then click the checkmark.`,
      mobile: `${where} Then tap the checkmark.`,
    },
    options: {
      // Cancelled or deleted: back to making one.
      next: () => (removed ? connectorOnCan() : grabTarget()),
      on: {
        type: 'documentChanged',
        where: ({ document }) => {
          removed = connectorsOnCan(document).length === 0
          return removed || connectorInMiddle(document)
        },
      },
    },
  }
}

/** The step Grab target ends: with the claw around the can, or somewhere else. */
const grabTargetEnds = () => {
  let around = false
  return {
    highlight_pos: { tool: 'magic-wand' },
    next: () => (around ? grab() : tryAgain()),
    on: {
      type: 'actionEnded',
      where: ({ action, done, inputs }) => {
        if (action !== 'grab_target' || !done) return false
        around = clawAroundCan(inputs)
        return true
      },
    },
  }
}

export function grabTarget() {
  return {
    message: {
      desktop: 'Click the **magic wand** in the lower right and pick **Grab target**. It asks for two points:\n\n1. Click the **moving jaw** of the claw.\n2. Click your **mate connector**, halfway up the can.\n3. Set **Pitch** to **Ideal** and **Roll** to **Turned 90°**.\n4. Click the checkmark, and watch the arm go.',
      mobile: 'Tap the **magic wand** in the lower right and pick **Grab target**. It asks for two points:\n\n1. Pinch to zoom in on the claw, then tap its **moving jaw**.\n2. Tap your **mate connector**, halfway up the can.\n3. Set **Pitch** to **Ideal** and **Roll** to **Turned 90°**.\n4. Tap the checkmark, and watch the arm go.',
    },
    options: { ...grabTargetEnds(), highlight_sphere: { ...jaw, radius: 0.02 } },
  }
}

export function tryAgain() {
  const missed = 'The claw doesn’t have the can. Pick **Release** in the **magic wand** to open it, then **Grab target** again.'
  const choices = 'Then set **Pitch** to **Ideal** and **Roll** to **Turned 90°**.\n\nIf the can fell over, leave with the **Plugboard icon** in the upper-left corner and open this tutorial again.'
  return {
    message: {
      desktop: `${missed} Click the **moving jaw**, then the **mate connector** you made: the one halfway up the can, not at its bottom. ${choices}`,
      mobile: `${missed} Tap the **moving jaw**, then the **mate connector** you made: the one halfway up the can, not at its bottom. ${choices}`,
    },
    options: grabTargetEnds(),
  }
}

export function grab() {
  let holds = false
  return {
    message: 'The open claw is around the can. Pick **Grab** in the **magic wand** to close it. That takes a few seconds, and the claw keeps squeezing after that.',
    options: {
      highlight_pos: { tool: 'magic-wand' },
      next: () => (holds ? lift() : tryAgain()),
      on: {
        type: 'actionEnded',
        where: ({ action, done }) => {
          holds = done
          return action === 'grab'
        },
      },
    },
  }
}

export function lift() {
  const watch = watchLift()
  let seen = null
  return {
    message: 'Got it! Now pick **Lift** in the **magic wand** to raise the can off the table.',
    options: {
      highlight_pos: { tool: 'magic-wand' },
      next: () => (seen === 'up' ? finished() : tryAgain()),
      on: (scene) => {
        seen = watch(scene)
        return seen !== null
      },
    },
  }
}

export function finished() {
  const summary = '## Congratulations!\nYou marked a point on the can, and the arm reached it, grabbed the can and picked it up. **Release** in the magic wand lets go of it.'
  return {
    message: {
      desktop: `${summary}\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.`,
      mobile: `${summary}\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.`,
    },
    options: null,
  }
}
