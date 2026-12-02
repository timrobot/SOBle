/**
 * SO101 BLE differential drive — front wheels via the virtual gamepad.
 *
 *   -ly = forward (+X), lx = yaw right (CW).
 * Arm joints are not driven by this skill (leader / direct control).
 */

const WHEEL_RPM = 50
const WHEEL_RAD_S = (WHEEL_RPM * 2 * Math.PI) / 60

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v))
}

function wheelsFromPad(gamepad) {
  if (!gamepad) {
    return { wheel_left: 0, wheel_right: 0 }
  }
  const lx = gamepad.lx ?? 0
  const fwd = -(gamepad.ly ?? 0)
  const right = clamp((fwd - lx) * WHEEL_RAD_S, -WHEEL_RAD_S, WHEEL_RAD_S)
  const left = clamp((fwd + lx) * WHEEL_RAD_S, -WHEEL_RAD_S, WHEEL_RAD_S)
  return { wheel_left: left, wheel_right: right }
}

export function step(_input_output, _input, _iface, gamepad) {
  return wheelsFromPad(gamepad)
}
