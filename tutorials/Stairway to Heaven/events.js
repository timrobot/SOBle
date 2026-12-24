/**
 * Monopod in the Stairs scene (objects/Scenes/stairs.xml), with a second can
 * under the stairs (scene.xml). Lengths are meters: x runs up the stairs and
 * Monopod starts at the origin, facing them.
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

/** The cans: on the pink pad at the top, and on the round beige pad on the floor. */
const TOP_CAN = [4.42595, 0, GROUND + STEPS * RISE + 0.06]
const TOP_STEP = [2.39395, 0, GROUND + STEPS * RISE]
const FLOOR_PAD = { x: 2, y: 0 }
/** Monopod's middle is this near the middle of the beige pad when it gets to the can. */
const AT_CAN = 0.15

// The outlines: around the beige pad; Monopod (wheels included) at the foot of
// the stairs, then an inch from the first step, then on the goal pad.
const overFloorPad = { shape: 'cylinder', x: FLOOR_PAD.x, y: FLOOR_PAD.y, z: GROUND + 0.1, sx: 0.508, sy: 0.508, sz: 0.2 }
const monopod = { sx: 0.267, sy: 0.457, sz: 0.14 }
const atFirstStep = { ...monopod, x: 0.076, y: 0, z: GROUND + monopod.sz / 2 }
const atFoot = { ...atFirstStep, x: -0.3 }
const onGoalPad = { ...monopod, x: TOP_CAN[0], y: 0, z: GROUND + STEPS * RISE + monopod.sz / 2 }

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

/** Both front wheels stand within reach of the first step, between the guardrails, which also keeps Monopod straight. */
export function atStairs(scene) {
  return stepOf(scene) === 0 && positions(scene, FRONT_WHEELS)
    .every(([x, y]) => x < FIRST_RISER && FIRST_RISER - x - WHEEL <= REACH && Math.abs(y) < 0.42)
}

/** Monopod is on the beige pad, at the can. */
export function onFloorPad(scene) {
  const at = scene?.follower?.position('robot')
  return Boolean(at) && stepOf(scene) === 0 && Math.hypot(at[0] - FLOOR_PAD.x, at[1] - FLOOR_PAD.y) <= AT_CAN
}

/** Monopod is in front of the stairs, facing them to within about 30°. */
export function atFootOfStairs(scene) {
  if (stepOf(scene) !== 0) return false
  const [front, rear] = [WHEELS[0], WHEELS[2]].map((name) => scene.follower.position(name))
  const [x, y] = scene.follower.position('robot')
  return x < 0.15 && Math.abs(y) < 0.25 && (front[0] - rear[0]) / Math.hypot(front[0] - rear[0], front[1] - rear[1]) > 0.86
}

/** The camera looks across the stairs from the open side: on the other, the dresser hides Monopod. */
export function fromTheSide(camera) {
  const [x, y] = camera.direction
  return y > 2 * Math.abs(x)
}

/** `point` is on screen, at most `reach` (1: the edge) from the middle. */
const inView = (camera, point, reach) => camera.at(point).every((v) => Math.abs(v) <= reach)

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
 * says: `[condition, next step]` pairs. A tipped robot always gets help, and
 * Reset goes to `restart`, not back to the welcome.
 */
function whichever(restart, ...outcomes) {
  let reached
  return {
    reset: restart,
    on: (scene) => {
      reached = [[tipped, () => tippedOver(restart)], ...outcomes].find(([condition]) => condition(scene))?.[1]
      return Boolean(reached)
    },
    next: () => reached(),
  }
}

export function init() {
  return {
    message: '## Welcome to Plugboard\nThis is **Monopod**, a robot with four wheels and one leg. There’s a can of coke at the top of the stairs. Let’s drive up and get it.',
    options: { next: 'zoomOut' },
  }
}

export function zoomOut() {
  return {
    message: {
      desktop: 'First, a look around. **Scroll down** to **zoom out** until you see the top of the stairs.',
      mobile: 'First, a look around. Pinch **two fingers** together to **zoom out** until you see the top of the stairs.',
    },
    options: {
      next: 'panToCan',
      on: {
        type: 'cameraChanged',
        where: ({ control, direction, camera }) => control === 'zoom' && direction === 'out' && inView(camera, TOP_STEP, 0.95),
      },
    },
  }
}

export function panToCan() {
  return {
    message: {
      desktop: 'Now find the can of coke, on the **pink pad** at the top. Hold the **middle mouse button** (the scroll wheel) and drag to **pan** the view until it’s near the middle.',
      mobile: 'Now find the can of coke, on the **pink pad** at the top. Drag with **two fingers** together to **pan** the view until it’s near the middle.',
    },
    options: {
      next: 'driveToFloorCan',
      highlight_sphere: { x: TOP_CAN[0], y: TOP_CAN[1], z: TOP_CAN[2], radius: 0.2 },
      on: { type: 'cameraChanged', where: ({ control, camera }) => control === 'pan' && inView(camera, TOP_CAN, 0.4) },
    },
  }
}

export function driveToFloorCan() {
  const route = 'There’s an easier can to start with, on the round **beige pad** under the stairs.'
  const way = 'Go around the side of the stairs and onto the pad. The camera swings in behind Monopod when you drive.'
  return {
    message: {
      desktop: `${route} Drive there with the **joystick** in the lower left, or with **W A S D**: up and down drive, left and right turn.\n\n${way}`,
      mobile: `${route} Drive there with the **joystick** in the lower left: up and down drive, left and right turn.\n\n${way}`,
    },
    options: {
      highlight_outline: overFloorPad,
      ...whichever('driveToFloorCan', [onFloorPad, driveBack]),
    },
  }
}

export function driveBack() {
  return {
    message: 'Got one! Now for the can at the top. Drive back out and around to the bottom of the stairs, and stop in the **green outline**, facing the steps.',
    options: {
      highlight_outline: atFoot,
      ...whichever('lineUp', [atRest(atFootOfStairs), lineUp]),
    },
  }
}

export function lineUp() {
  return {
    message: {
      desktop: 'Nudge the **joystick** in the lower left up, or press **W** for a moment, to drive up to the first step. Stop in the **green outline**, with the front wheels within **2 in** of the step.\n\nToo far, or not straight? Back up with **S** and try again.',
      mobile: 'Nudge the **joystick** in the lower left up to drive up to the first step. Let go in the **green outline**, with the front wheels within **2 in** of the step.\n\nToo far, or not straight? Back up and try again.',
    },
    options: {
      highlight_outline: atFirstStep,
      ...whichever('lineUp', [atRest((scene) => stepOf(scene) > 0), keepClimbing], [atRest(atStairs), lookFromSide]),
    },
  }
}

export function lookFromSide() {
  return {
    message: {
      desktop: 'Monopod is lined up, so leave the joystick alone now. To watch it climb, hold the **right mouse button** and drag **left** to **rotate** the camera until you see the stairs from the open side. Zoom out if the top is out of view.',
      mobile: 'Monopod is lined up, so leave the joystick alone now. To watch it climb, drag the background **left** with **one finger** to **rotate** the camera until you see the stairs from the open side. Zoom out if the top is out of view.',
    },
    options: {
      next: 'stepUp',
      reset: 'lineUp',
      highlight_outline: atFirstStep,
      on: { type: 'cameraChanged', where: ({ control, camera }) => control === 'orbit' && fromTheSide(camera) },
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
      ...whichever(
        'lineUp',
        [atRest((scene) => stepOf(scene) > 0), keepClimbing],
        [atRest((scene) => stepOf(scene) === 0 && !atStairs(scene)), lineUp],
      ),
    },
  }
}

export function keepClimbing() {
  return {
    message: 'One step done, eight to go. Each time Monopod stops, pick **Step up** again.\n\nNo need to drive in between: it already stands close enough to the next step. The camera stays where you left it, so pan the view to keep up with Monopod.',
    options: {
      highlight_pos: { tool: 'magic-wand' },
      ...whichever('lineUp', [atRest((scene) => stepOf(scene) === STEPS), driveToCan], [atRest((scene) => stepOf(scene) === 0), lineUp]),
    },
  }
}

export function driveToCan() {
  return {
    message: {
      desktop: 'You’re at the top! Drive down the hallway with the **joystick** or **W**, onto the **pink pad** with the can of coke.',
      mobile: 'You’re at the top! Drive down the hallway with the **joystick**, onto the **pink pad** with the can of coke.',
    },
    options: {
      next: 'finished',
      reset: 'lineUp',
      highlight_outline: onGoalPad,
      on: { type: 'sensorTouched', where: ({ sensor }) => sensor === 'goal_pad' },
    },
  }
}

export function tippedOver(restart = 'lineUp') {
  return {
    message: {
      desktop: 'Monopod tipped over. Click **Reset** in the top bar to stand it back at the start, and try again.',
      mobile: 'Monopod tipped over. Tap **Reset** (the two round arrows in the top bar) to stand it back at the start, and try again.',
    },
    options: { next: restart, reset: restart, on: (scene) => scene?.follower?.tilt('robot') < 10 },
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
