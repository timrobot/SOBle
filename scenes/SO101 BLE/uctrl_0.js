/**
 * SO101 BLE's microcontroller (slot 0, device 0): the frames its firmware
 * reads and writes. The app hands over model units (° for the arm and the
 * wheel encoders, rad/s for the wheels, a unit quaternion for the IMU); the
 * servo calibrations live only here.
 */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v) => (Number.isFinite(v) ? v : 0)

/** STS3215 ticks at −180° and +180° for each arm joint, in packet order. */
const ARM = {
  shoulder_pan: [671, 3387],
  shoulder_lift: [831, 3180],
  elbow_flex: [861, 3064],
  wrist_flex: [913, 3202],
  wrist_roll: [78, 3906],
  gripper: [1974, 3417],
}
const WHEELS = ['wheel_left', 'wheel_right']
/** Wheel speed (rad/s) whose int8 command is ±100. */
const WHEEL_FULL = 5.236
/** Enable bit i of the header is field i, in packet order. */
const FIELDS = [...WHEELS, ...Object.keys(ARM)]
/** 1.0 of a quaternion component on the wire (BNO055 scale). */
const QUAT_ONE = 16384

/** Whole degrees onto the joint's tick span, as the firmware has always received them. */
function ticks(name, degrees) {
  const [lo, hi] = ARM[name]
  return clamp(Math.round(lo + ((Math.round(degrees) + 180) / 360) * (hi - lo)), 0, 4095)
}

function degrees([lo, hi], raw) {
  return -180 + ((raw - lo) / (hi - lo)) * 360
}

/** [msgid][enabled u16][2 × wheel int8][6 × arm uint16, 12 bits used], little-endian. */
export function motor_control(c, { msgid, bytes, enabled }) {
  const out = new Uint8Array(bytes)
  const view = new DataView(out.buffer)
  out[0] = msgid
  view.setUint16(1, FIELDS.reduce((bits, name, i) => (enabled[name] ? bits | (1 << i) : bits), 0), true)
  WHEELS.forEach((name, i) => view.setInt8(3 + i, clamp(Math.round((num(c[name]) / WHEEL_FULL) * 100), -100, 100)))
  Object.keys(ARM).forEach((name, i) => view.setUint16(5 + 2 * i, ticks(name, num(c[name])), true))
  return out
}

/**
 * [device 0][msgid][error u32][6 × arm uint16][2 × wheel encoder uint16]
 * (12 bits used)[IMU 4 × int16, w x y z]: the arm and the wheel encoders in
 * degrees, the platform IMU as a quaternion.
 */
export function sensor_data(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const raw = (offset) => view.getUint16(offset, true) & 0x0fff
  const readings = {}
  Object.entries(ARM).forEach(([name, span], i) => { readings[name] = degrees(span, raw(6 + 2 * i)) })
  readings.wheel_left_pos = degrees([0, 4095], raw(18))
  readings.wheel_right_pos = degrees([0, 4095], raw(20))
  readings.platform_quat = [0, 1, 2, 3].map((i) => view.getInt16(22 + 2 * i, true) / QUAT_ONE)
  return readings
}
