/**
 * Monopod's microcontroller (slot 0, device 0): the frames its firmware reads
 * and writes. The app hands over model units (° for J1–J3, rad/s for the
 * wheels, inches for the stance); the encoder calibrations live only here.
 */

const DEG = 180 / Math.PI
const INT32_MIN = -2147483648
const INT32_MAX = 2147483647

/** A straight line through two points, `[x0, x1] → [y0, y1]`, past them too. */
const line = ([x0, x1], [y0, y1]) => (x) => y0 + ((x - x0) / (x1 - x0)) * (y1 - y0)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v) => (Number.isFinite(v) ? v : 0)

/**
 * AS5600 counts at each end of the actuator's ctrlrange (the Pygame
 * calibration in stair_climber): J1 985 → 2390 is −90° → 33.528°, J2 2331 →
 * 736 is 25° → 165.174°, J3 1066 → 2140 is 38° → 132.43°.
 */
const JOINTS = {
  J1: { degrees: [-1.5707963 * DEG, 0.58517399 * DEG], counts: [985, 2390] },
  J2: { degrees: [0.43633231 * DEG, 2.88283014 * DEG], counts: [2331, 736] },
  J3: { degrees: [0.66322512 * DEG, 2.31133953 * DEG], counts: [1066, 2140] },
}
const WHEELS = ['front_left_wheel', 'front_right_wheel', 'rear_left_wheel', 'rear_right_wheel']
/**
 * Wheel speed (rad/s, 75 rpm) whose int8 command is ±100, the firmware's full
 * speed. The simulated wheels go to 145 rpm; past 75 all four are scaled down
 * together, so the robot still turns the way the stick asks.
 */
const WHEEL_FULL = 7.854
/** The commanded stance (in) spans the whole int32 range. */
const STANCE = { height: [2.05, 10.4], forward: [1.07, 10.6] }
/** Enable bit i of the header is field i, in packet order. */
const FIELDS = [...WHEELS, 'J1', 'J2', 'J3', 'height', 'forward']

function counts(name, degrees) {
  const { degrees: range, counts: ends } = JOINTS[name]
  const raw = Math.round(clamp(line(range, ends)(degrees), Math.min(...ends), Math.max(...ends)))
  return clamp(raw, 0, 4095)
}

function stance(name, inches) {
  return clamp(Math.round(line(STANCE[name], [INT32_MIN, INT32_MAX])(inches)), INT32_MIN, INT32_MAX)
}

/** [msgid][enabled u16][4 × wheel int8][J1 J2 J3 uint16, 12 bits used][height int32][forward int32], little-endian. */
export function motor_control(c, { msgid, msgbytes, enabled }) {
  const out = new Uint8Array(msgbytes)
  const view = new DataView(out.buffer)
  out[0] = msgid
  view.setUint16(1, FIELDS.reduce((bits, name, i) => (enabled[name] ? bits | (1 << i) : bits), 0), true)
  const fastest = Math.max(WHEEL_FULL, ...WHEELS.map((name) => Math.abs(num(c[name]))))
  WHEELS.forEach((name, i) => view.setInt8(3 + i, Math.round((num(c[name]) / fastest) * 100)))
  view.setUint16(7, counts('J1', num(c.J1)), true)
  view.setUint16(9, counts('J2', num(c.J2)), true)
  view.setUint16(11, counts('J3', num(c.J3)), true)
  // Without the climb skill the stance reads as 0 in, below the range: INT32_MIN.
  view.setInt32(13, stance('height', num(c.height)), true)
  view.setInt32(17, stance('forward', num(c.forward)), true)
  return out
}

/**
 * [device 0][msgid][error u32][J1 J2 J3 uint16, 12 bits used][J1 J2 J3
 * secondary int32]: the joints in degrees. The error word and the
 * secondary readings have no model sensor, so they are not returned.
 */
export function joint_feedback(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const degrees = (name, offset) => line(JOINTS[name].counts, JOINTS[name].degrees)(view.getUint16(offset, true) & 0x0fff)
  return { J1: degrees('J1', 6), J2: degrees('J2', 8), J3: degrees('J3', 10) }
}
