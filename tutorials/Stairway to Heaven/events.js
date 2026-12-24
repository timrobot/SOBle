/**
 * Monopod in the Stairs scene (objects/Scenes/stairs.xml). Lengths are
 * meters: x runs up the stairs and Monopod starts at the origin.
 */
const GROUND = 0.0508
const FIRST_RISER = 0.23495
const RISE = 0.2032
const STEPS = 9
const WHEEL = 0.0508 // radius: a wheel's center is this high over what it stands on
/** Step up reaches a step this far ahead of the front wheels: 2 in, and a little for rounding. */
const REACH = 0.053
const FRONT_WHEELS = ['front_left_wheel', 'front_right_wheel']
const WHEELS = [...FRONT_WHEELS, 'rear_left_wheel', 'rear_right_wheel']
/** Frames Monopod must stay put to count as stopped: longer than it pauses between two leg moves. */
const STILL_FRAMES = 30

// The outlines: Monopod (wheels included) an inch from the first step, and on the goal pad.
const monopod = { sx: 0.267, sy: 0.457, sz: 0.14 }
const atFirstStep = { ...monopod, x: 0.076, y: 0, z: GROUND + monopod.sz / 2 }
const onGoalPad = { ...monopod, x: 2.9, y: 0, z: GROUND + STEPS * RISE + monopod.sz / 2 }

const positions = (scene, names) => {
  const all = names.map((name) => scene?.follower?.position(name))
  return all.every(Boolean) ? all : null
}

/** The step Monopod stands on with all four wheels: 0 for the ground, null for none. */
export function stepOf(scene) {
  const wheels = positions(scene, WHEELS)
  if (!wheels) return null
  const step = Math.round((wheels[0][2] - WHEEL - GROUND) / RISE)
  return wheels.every(([, , z]) => Math.abs(z - WHEEL - GROUND - step * RISE) < 0.02) ? step : null
}

/** Both front wheels stand within reach of the first step, which also keeps Monopod straight. */
export function atStairs(scene) {
  return stepOf(scene) === 0 && positions(scene, FRONT_WHEELS)
    .every(([x]) => x < FIRST_RISER && FIRST_RISER - x - WHEEL <= REACH)
}

/** Monopod lies on its back or side. Riding up a step it tilts about 60°, and driving back frees it. */
export function tipped(scene) {
  return scene?.follower?.tilt('robot') > 80
}

/** `condition`, once Monopod has also come to rest, leg included. */
function atRest(condition) {
  let last = null
  let still = 0
  return (scene) => {
    const now = condition(scene) ? positions(scene, ['robot', 'foot'])?.flat() : null
    still = now && last && now.every((value, i) => Math.abs(value - last[i]) < 0.0005) ? still + 1 : 0
    last = now
    return still >= STILL_FRAMES
  }
}

/**
 * The `on` and `next` of a step that ends where the first true condition
 * says: `[condition, next step]` pairs. A tipped robot always gets help.
 */
function whichever(...outcomes) {
  let reached
  return {
    on: (scene) => {
      reached = [[tipped, tippedOver], ...outcomes].find(([condition]) => condition(scene))?.[1]
      return Boolean(reached)
    },
    next: () => reached(),
  }
}

export function init() {
  return {
    message: '## Stairway to Heaven\nThis is **Monopod**, a robot with four wheels and one leg. There’s a can of coke at the top of the stairs. Let’s drive up and get it.',
    options: { next: 'lineUp' },
  }
}

export function lineUp() {
  return {
    message: {
      desktop: 'Nudge the **joystick** in the lower left up, or press **W** for a moment, to drive to the first step. Stop in the **green outline**, with the front wheels within **2 in** of the step.\n\nToo far? Pull back, or press **S**.',
      mobile: 'Nudge the **joystick** in the lower left up to drive to the first step. Let go in the **green outline**, with the front wheels within **2 in** of the step.\n\nToo far? Pull back.',
    },
    options: {
      highlight_outline: atFirstStep,
      ...whichever([atRest((scene) => stepOf(scene) > 0), keepClimbing], [atRest(atStairs), stepUp]),
    },
  }
}

export function stepUp() {
  const what = 'Monopod pushes itself up with its leg and pulls the leg in after it. That takes about 4 seconds, and the joystick does nothing until it’s done.'
  return {
    message: {
      desktop: `Click the **magic wand** in the lower right. It lists what a robot can do. Pick **Step up**.\n\n${what}`,
      mobile: `Tap the **magic wand** in the lower right. It lists what a robot can do. Pick **Step up**.\n\n${what}`,
    },
    options: {
      highlight_pos: { tool: 'magic-wand' },
      highlight_outline: atFirstStep,
      ...whichever([atRest((scene) => stepOf(scene) > 0), keepClimbing]),
    },
  }
}

export function keepClimbing() {
  return {
    message: 'One step done, eight to go. Each time Monopod stops, pick **Step up** again.\n\nNo need to drive in between: it already stands close enough to the next step.',
    options: {
      highlight_pos: { tool: 'magic-wand' },
      ...whichever([atRest((scene) => stepOf(scene) === STEPS), driveToCan], [atRest((scene) => stepOf(scene) === 0), lineUp]),
    },
  }
}

export function driveToCan() {
  return {
    message: {
      desktop: 'You’re at the top! Drive forward with the **joystick** or **W**, onto the **pink pad** with the can of coke.',
      mobile: 'You’re at the top! Drive forward with the **joystick**, onto the **pink pad** with the can of coke.',
    },
    options: {
      next: 'finished',
      highlight_outline: onGoalPad,
      on: { type: 'sensorTouched', where: ({ sensor }) => sensor === 'goal_pad' },
    },
  }
}

export function tippedOver() {
  return {
    message: {
      desktop: 'Monopod tipped over. Click **Reset** in the top bar to stand it back at the start, and try again.',
      mobile: 'Monopod tipped over. Tap **Reset** (the two round arrows in the top bar) to stand it back at the start, and try again.',
    },
    options: { next: 'lineUp', on: (scene) => scene?.follower?.tilt('robot') < 10 },
  }
}

export function finished() {
  const summary = '## Congratulations!\nYou drove a robot up a flight of stairs, one **Step up** at a time. **Step down** in the same list brings it back down.'
  return {
    message: {
      desktop: `${summary}\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.`,
      mobile: `${summary}\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.`,
    },
    options: null,
  }
}
