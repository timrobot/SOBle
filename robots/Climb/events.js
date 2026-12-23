export function init() {
  return {
    message: [
      'To move the robot, push the left joystick in different directions.',
      'To climb, move to the base of a step, then use the action buttons.',
    ].join('\n'),
    options: null,
  }
}
// Side views of the robot in each button's pose, forward to the right. The
// bars run foot tip, ankle, knee, hip, body front, with the inch lengths from
// scene.xml, so their proportions match the robot. Each pose is where its
// button leaves the leg in the climbing order X, A, B, Y (see climb.js):
// height is the ankle's drop below the hip, forward is how far behind it.
const BAR_IN = { body: 6.5, l1: 7.5, l2: 8.5, foot: 7 }
const POSE_IN = {
  a: { height: 10.4, forward: 1.07 },
  b: { height: 10.4, forward: 10.6 },
  y: { height: 2.05, forward: 10.6 },
  x: { height: 2.05, forward: 1.07 },
}
const VIEW = 24
const MARGIN = 2

/** Joint points (in, +x forward, +z up) for a level body and level foot. */
function posePoints({ height, forward }) {
  const { body, l1, l2, foot } = BAR_IN
  const reach = Math.hypot(forward, height)
  const hipToReach = Math.acos((l1 * l1 + reach * reach - l2 * l2) / (2 * l1 * reach))
  const q1 = Math.atan2(height, forward) - hipToReach
  const knee = [-l1 * Math.cos(q1), -l1 * Math.sin(q1)]
  const ankle = [-forward, -height]
  return [[ankle[0] + foot, ankle[1]], ankle, knee, [0, 0], [body, 0]]
}

// One scale for every icon keeps the robot the same size on each button.
const POSES = Object.fromEntries(Object.entries(POSE_IN).map(([button, pose]) => [button, posePoints(pose)]))
const span = (points, axis) => {
  const values = points.map((point) => point[axis])
  return [Math.min(...values), Math.max(...values)]
}
const SCALE = (VIEW - 2 * MARGIN) / Math.max(...Object.values(POSES).flatMap((points) => (
  [0, 1].map((axis) => span(points, axis)).map(([low, high]) => high - low)
)))

function poseIcon(button) {
  const points = POSES[button]
  const [[left, right], [bottom, top]] = [span(points, 0), span(points, 1)]
  const dx = VIEW / 2 - SCALE * (left + right) / 2
  const dy = VIEW / 2 + SCALE * (bottom + top) / 2
  const round = (value) => Math.round(value * 100) / 100
  return points
    .map(([x, z], i) => `${i ? 'L' : 'M'} ${round(dx + SCALE * x)} ${round(dy - SCALE * z)}`)
    .join(' ')
}

export function icon_A() { return poseIcon('a') }
export function icon_B() { return poseIcon('b') }
export function icon_Y() { return poseIcon('y') }
export function icon_X() { return poseIcon('x') }
