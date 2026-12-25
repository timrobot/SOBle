/**
 * The two-wheeled robot's microcontroller (slot 0, device 0). The app hands
 * over the wheel speeds in rad/s and takes the IMU back as a unit
 * quaternion; the wire scales live only here.
 */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v) => (Number.isFinite(v) ? v : 0)

const WHEELS = ['left_wheel', 'right_wheel']
/** Wheel speed (rad/s) whose int8 command is ±100. */
const WHEEL_FULL = 12.566
/** 1.0 of a quaternion component on the wire (BNO055 scale). */
const QUAT_ONE = 16384

/** [msgid][enabled u16, bit i = wheel i][left int8][right int8]. */
export function motor_control(c, { msgid, msgbytes, enabled }) {
  const out = new Uint8Array(msgbytes)
  const view = new DataView(out.buffer)
  out[0] = msgid
  view.setUint16(1, WHEELS.reduce((bits, name, i) => (enabled[name] ? bits | (1 << i) : bits), 0), true)
  WHEELS.forEach((name, i) => view.setInt8(3 + i, clamp(Math.round((num(c[name]) / WHEEL_FULL) * 100), -100, 100)))
  return out
}

/** [device 0][msgid][error u32][IMU 4 × int16, w x y z]: the `imu` framequat sensor. */
export function imu_feedback(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  return { imu: [0, 1, 2, 3].map((i) => view.getInt16(6 + 2 * i, true) / QUAT_ONE) }
}
