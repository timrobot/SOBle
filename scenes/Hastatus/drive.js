/**
 * Hastatus mobile drive — wheels only via the virtual gamepad.
 *
 *   -ly = forward (toward stairs), lx = yaw right (CW).
 * Linear actuators S1–S3 are not driven by this skill.
 */

const WHEEL_RPM = 75;
const WHEEL_RAD_S = (WHEEL_RPM * 2 * Math.PI) / 60;

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

function wheelsFromPad(gamepad) {
  if (!gamepad) {
    return {
      front_left_mecanum_wheel: 0,
      front_right_mecanum_wheel: 0,
      rear_left_mecanum_wheel: 0,
      rear_right_mecanum_wheel: 0,
    };
  }
  const lx = gamepad.lx ?? 0;
  const fwd = -(gamepad.ly ?? 0);
  const rightSide = clamp((fwd - lx) * WHEEL_RAD_S, -WHEEL_RAD_S, WHEEL_RAD_S);
  const leftSide = clamp((fwd + lx) * WHEEL_RAD_S, -WHEEL_RAD_S, WHEEL_RAD_S);
  return {
    front_left_mecanum_wheel: leftSide,
    front_right_mecanum_wheel: rightSide,
    rear_left_mecanum_wheel: leftSide,
    rear_right_mecanum_wheel: rightSide,
  };
}

export function step(_input_output, _input, _iface, gamepad) {
  return wheelsFromPad(gamepad);
}
