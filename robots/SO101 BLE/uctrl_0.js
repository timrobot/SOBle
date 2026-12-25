/**
 * SO101 BLE's microcontroller (slot 0): the frames its firmware reads and
 * writes, as SOBle's comms.md defines them. The app hands over model units (°
 * for the arm and the wheel encoders, rad/s for the wheels, a unit quaternion,
 * rad/s and m/s² for the IMU, pixels for AprilTags); the servo calibrations
 * live only here.
 */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v) => (Number.isFinite(v) ? v : 0)

/** STS3215 ticks at the ends of each arm joint's calibrated travel, in packet order: they place 0° and limit commands. */
const ARM = {
  shoulder_pan: [671, 3387],
  shoulder_lift: [831, 3180],
  elbow_flex: [861, 3064],
  wrist_flex: [913, 3202],
  wrist_roll: [78, 3906],
  gripper: [1974, 3417],
}
/** A servo turn is 4096 ticks. */
const TICKS_PER_DEGREE = 4096 / 360
/** The model's gripper angle at its closed end. */
const GRIPPER_CLOSED = -10
/** The tick at 0°: the middle of a joint's calibrated travel. The gripper's travel is not centred on 0°, so its closed ends line up. */
const ZERO = {
  ...Object.fromEntries(Object.entries(ARM).map(([name, [lo, hi]]) => [name, (lo + hi) / 2])),
  gripper: ARM.gripper[0] - GRIPPER_CLOSED * TICKS_PER_DEGREE,
}
const WHEEL_ZERO = 2048
const WHEELS = ['wheel_left', 'wheel_right']
/** Wheel speed (rad/s) whose int8 command is ±WHEEL_WIRE_FULL. */
const WHEEL_FULL = 5.236
const WHEEL_WIRE_FULL = 125
/** Enable bit i of the header is field i, in packet order. */
const FIELDS = [...WHEELS, ...Object.keys(ARM)]
/** Bit i of the error byte is servo ID i + 1, set while the servo does not answer. */
const SERVOS = [...Object.keys(ARM), ...WHEELS]
/** 1.0 of a quaternion component on the wire. */
const QUAT_ONE = 16384
/** Gyro counts per rad/s on the wire: raw counts of 1/64 °/s. */
const GYRO_ONE = 11520 / Math.PI
/** Acceleration counts per m/s² on the wire. */
const ACCEL_ONE = 100
/** Bytes of sensor_data before its AprilTag records, and of one record. */
const SENSOR_HEADER = 35
const TAG_RECORD = 19
const MAX_TAGS = 7
/** AprilTag families by their number on the wire. */
const TAG_FAMILIES = [
  'tag16h5', 'tag25h7', 'tag25h9', 'tag36h10', 'tag36h11',
  'tagCircle21h7', 'tagCircle49h12', 'tagStandard41h12', 'tagStandard52h13', 'tagCustom48h12',
]
/** Tag corners on the wire: 1/25 pixel from the center of the 1280 × 720 image. */
const CORNER_SCALE = 25
const IMAGE_CENTER = [640, 360]

/** The tick at a joint angle, within the joint's calibrated travel. */
function ticks(name, degrees) {
  return clamp(Math.round(ZERO[name] + degrees * TICKS_PER_DEGREE), ...ARM[name])
}

function degrees(tick, zero) {
  return (tick - zero) / TICKS_PER_DEGREE
}

/** Values of 12 bits each, packed little-endian from byte `offset`: two values take three bytes. */
function pack12(out, offset, values) {
  values.forEach((value, i) => {
    const at = offset + Math.floor(i * 1.5)
    if (i % 2 === 0) {
      out[at] = value & 0xff
      out[at + 1] = value >> 8
    } else {
      out[at] |= (value & 0x0f) << 4
      out[at + 1] = value >> 4
    }
  })
}

/** Value `i` of those packed from byte `offset`. */
function unpack12(bytes, offset, i) {
  const at = offset + Math.floor(i * 1.5)
  return i % 2 === 0 ? bytes[at] | ((bytes[at + 1] & 0x0f) << 8) : (bytes[at] >> 4) | (bytes[at + 1] << 4)
}

/** [msgid][enabled, enable_bytes wide][2 × wheel int8][6 × arm ticks, 12 bits each]. */
export function motor_control(c, { msgid, enable_bytes, msgbytes, enabled }) {
  const out = new Uint8Array(msgbytes)
  const wheels = 1 + enable_bytes
  out[0] = msgid
  FIELDS.forEach((name, i) => { if (enabled[name]) out[1 + (i >> 3)] |= 1 << (i & 7) })
  WHEELS.forEach((name, i) => {
    const speed = Math.round((num(c[name]) / WHEEL_FULL) * WHEEL_WIRE_FULL)
    out[wheels + i] = clamp(speed, -WHEEL_WIRE_FULL, WHEEL_WIRE_FULL)
  })
  pack12(out, wheels + WHEELS.length, Object.keys(ARM).map((name) => ticks(name, num(c[name]))))
  return out
}

/** AprilTag record `i`: [family u8][id u16][4 corners × (x, y) int16], corners lb, rb, rt, lt. */
function tag(view, i) {
  const at = SENSOR_HEADER + i * TAG_RECORD
  const pixel = (corner, axis) => view.getInt16(at + 3 + 4 * corner + 2 * axis, true) / CORNER_SCALE + IMAGE_CENTER[axis]
  return {
    family: TAG_FAMILIES[view.getUint8(at)],
    id: view.getUint16(at + 1, true),
    corners: [0, 1, 2, 3].map((corner) => [pixel(corner, 0), pixel(corner, 1)]),
  }
}

/**
 * [msgid][error u8][2 × wheel encoder][6 × arm ticks] (12 bits each)
 * [IMU 4 × int16, w x y z][gyro 3 × int16, x y z][acceleration 3 × int16,
 * x y z][ntags][ntags × AprilTag record]: the arm and the wheel encoders in
 * degrees, the platform IMU as a quaternion, a turning speed and an
 * acceleration with gravity in it, and the tags the claw camera sees now,
 * corners in its image's pixels. Bits 0–4 of `ntags` count the tags; bit 7
 * says the Pi is alive. A tag of an unknown family is left out; a frame of
 * another length has no readings. The error byte names the servos that do not
 * answer.
 */
export function sensor_data(bytes) {
  const tags = bytes[SENSOR_HEADER - 1] & 0x1f
  if (tags > MAX_TAGS || bytes.length !== SENSOR_HEADER + tags * TAG_RECORD) return null
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const readings = {}
  WHEELS.forEach((name, i) => { readings[`${name}_pos`] = degrees(unpack12(bytes, 2, i), WHEEL_ZERO) })
  Object.keys(ARM).forEach((name, i) => { readings[name] = degrees(unpack12(bytes, 5, i), ZERO[name]) })
  readings.offline_servos = SERVOS.map((name, i) => ({ id: i + 1, name })).filter((_, i) => bytes[1] & (1 << i))
  readings.platform_quat = [0, 1, 2, 3].map((i) => view.getInt16(14 + 2 * i, true) / QUAT_ONE)
  readings.platform_gyro = [0, 1, 2].map((i) => view.getInt16(22 + 2 * i, true) / GYRO_ONE)
  readings.platform_accel = [0, 1, 2].map((i) => view.getInt16(28 + 2 * i, true) / ACCEL_ONE)
  readings.claw_camera = Array.from({ length: tags }, (_, i) => tag(view, i)).filter(({ family }) => family)
  return readings
}
