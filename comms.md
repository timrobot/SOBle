# SOBle BLE communication

This is the wire format for the SO101 Platform. Firmware, `uctrl_0.js`, and `soble/so101_platform.py` all follow this file.

## GATT

Nordic UART:

- Service: `6e400001-b5a3-f393-e0a9-e50e24dcca9e` (advertised)
- Command characteristic: `6e400002-b5a3-f393-e0a9-e50e24dcca9e` (write, write-without-response)
- Sensor characteristic: `6e400003-b5a3-f393-e0a9-e50e24dcca9e` (notify)

RX frames have no device-id byte. The longest notify is 168 bytes, so ATT MTU must be at least 171. Firmware requests 247. Roble requests 220.

All multi-byte integers are little-endian.

## Message ids

`msgid` is an `int8` / `uint8` integer.

| `msgid` | Direction | Frame |
| ---: | --- | --- |
| 0 | host → robot | `motor_control`, 13 bytes |
| 0 | robot → host | `sensor_data`, 35 + `ntags * 19` bytes |

There are no tag-family select commands. Each tag record carries `tag_family`. The Pi runs one AprilTag C detector with `tag16h5`, `tag25h9`, `tag36h11`, `tagStandard41h12`, and `tagStandard52h13`, and stamps each detection with that family.

## `motor_control` (`msgid` 0, 13 bytes)

`[msgid][enabled u8][left int8][right int8][arm packed 9]`

| Offset | Field |
| ---: | --- |
| 0 | `msgid` = 0 |
| 1 | enable mask |
| 2 | left wheel speed, `±125` full scale |
| 3 | right wheel speed, `±125` full scale |
| 4–12 | six arm joints as STS ticks, 12 bits each |

Enable bits:

| Bit | Field |
| ---: | --- |
| 0 | left wheel |
| 1 | right wheel |
| 2 | shoulder pan |
| 3 | shoulder lift |
| 4 | elbow flex |
| 5 | wrist flex |
| 6 | wrist roll |
| 7 | gripper |

A cleared wheel bit stops that wheel. A cleared arm bit releases that joint. Firmware clamps each wheel command to `±125`, then maps `speed * 27` onto the STS velocity command. The left wheel command is negated on receive because that STS mount is reversed.

`uctrl_0.js` converts arm degrees to ticks with the joint calibrations, then packs those ticks. The wire carries ticks.

## 12-bit packing

Each value uses 12 bits. Values are packed in joint order, alternating the nibble placement.

Arm, six values into 9 bytes:

- Even index `i`: low 8 bits in the next byte; high 4 bits in the low nibble of the following byte.
- Odd index `i`: low 4 bits in the high nibble of the current byte; high 8 bits in the next byte.

Wheel encoders, two values into 3 bytes:

```
out[0] = left & 0xFF
out[1] = ((left >> 8) & 0x0F) | ((right & 0x0F) << 4)
out[2] = (right >> 4) & 0xFF
```

`uctrl_0.js`, firmware, and the Python host use this same packing.

## `sensor_data` (`msgid` 0)

`[msgid][error u8][wheelEnc 3][arm 9][quat 8][gyro 6][accel 6][ntags][tags 0..133]`

| Offset | Field |
| ---: | --- |
| 0 | `msgid` = 0 |
| 1 | error, offline servo bits |
| 2–4 | left and right wheel encoders, 12-bit packed |
| 5–13 | six arm joints, 12-bit packed ticks |
| 14–21 | IMU quaternion in `w x y z` order (scalar first), four `int16`, `1.0 = 16384` |
| 22–27 | raw IMU gyro, `x y z`, three `int16` |
| 28–33 | IMU acceleration, `x y z`, three `int16`, 0.01 m/s² per count |
| 34 | `ntags` |
| 35… | `ntags` AprilTag records, 19 bytes each |

Minimum length is 35. Maximum length is 168 with 7 tags. `ntags` bits 0–4 are the tag count, at most 7. Bit 7 is the Pi-alive flag.

The Pi sends at most 7 tags. Firmware copies at most 7 into the notify.

### Error bits

Firmware scans servo IDs 1–8. If an ID does not answer, its error bit is 1. A clear bit means that servo is online.

| Bit | Servo ID |
| ---: | --- |
| 0 | 1 |
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |
| 4 | 5 |
| 5 | 6 |
| 6 | 7, left wheel |
| 7 | 8, right wheel |

Each tag record is:

| Offset | Field | Type |
| ---: | --- | --- |
| 0 | `tag_family` | `uint8` |
| 1–2 | `tag_id` | `uint16` |
| 3–18 | eight corner `int16`s in `lb, rb, rt, lt` order | `int16` × 8 |

`tag_family` is:

| Value | Family | Valid ID range |
| ---: | --- | --- |
| 0 | `tag16h5` | 0–29 |
| 1 | `tag25h7` | 0–241 |
| 2 | `tag25h9` | 0–34 |
| 3 | `tag36h10` | 0–2319 |
| 4 | `tag36h11` | 0–586 |
| 5 | `tagCircle21h7` | 0–37 |
| 6 | `tagCircle49h12` | 0–65697 |
| 7 | `tagStandard41h12` | 0–2114 |
| 8 | `tagStandard52h13` | 0–48713 |
| 9 | `tagCustom48h12` | 0–42210 |

`tag_id` is always `uint16`. When the selected family is `tagCircle49h12`, the Pi rejects any detection whose ID is outside `0…65535`.

The Pi sends corners. Tag pose is a host-side estimate from those corners.

A receiver accepts the frame only when `msgid` is 0, length is at least 35, `ntags <= 7`, and `length == 35 + ntags * 19`.

## IMU quaternion

The QMI8658 path is 6-DOF Madgwick: accelerometer gravity fixes pitch and roll. Yaw has no magnetometer reference.

Firmware waits until gravity has been observed and a startup pose is captured. After that, notifies carry the orientation relative to that startup pose, packed as `×16384`. Before that capture, the quaternion is not yet a valid pose for the host.

The order on the wire is `w x y z`, scalar first, not `x y z w`:

| Offset | Component |
| ---: | --- |
| 14–15 | `w` |
| 16–17 | `x` |
| 18–19 | `y` |
| 20–21 | `z` |

No rotation is `16384 0 0 0`. A library that expects `x y z w` (SciPy, ROS, three.js) needs the components reordered.

## IMU gyro

The latest QMI8658 gyroscope sample, as the sensor's raw `int16` counts. Firmware sets the gyro to ±512 dps, so one count is `512 / 32768` dps (`1/64` dps). Degrees per second are `count * 512 / 32768`. Radians per second are:

```text
rad/s = count * (π / 180) / 64
      = count * π / 11520
```

A count of `64` is `1` deg/s, which is `π/180` rad/s.

The axes are the IMU's own, the same frame as the accelerometer.

## IMU acceleration

The latest QMI8658 accelerometer sample, gravity included. Each `int16` count is `0.01` m/s²:

```text
m/s² = count * 0.01
```

A level robot at rest reads about `0 0 +981` counts, which is `0 0 +9.81` m/s². The sensor's range is ±4 g, so a component stops at about ±3923 counts.

The axes are the IMU's own, now: the frame the quaternion turns into the startup frame. Rotating the acceleration by the quaternion gives it in the startup frame. Gravity is `+z` there only if the robot started level, because the startup tilt is not sent.

## Raspberry Pi serial link

The Pi sends its AprilTags to the ESP32 over USB serial (`raspi/detect_atags.py` to `HostSerial.cpp`) at 460800 baud, 8N1. BLE does not use this framing.

`COBS([message][crc u16])[0x00]`

- `message`: `ntags`, then `ntags` tag records, as in `sensor_data` from offset 34. `ntags` is at most 7. The Pi leaves bit 7 of `ntags` 0; the firmware sets it.
- `crc`: CRC-16/CCITT-FALSE of `message` (polynomial `0x1021`, initial value `0xFFFF`), little-endian.
- COBS takes every zero byte out of the frame, so `0x00` only ever ends one.

The ESP32 drops a frame that is not COBS, fails its CRC, or holds a message over 256 bytes, and reads on after the next `0x00`. The Pi sends a frame for every image, also without tags. After 1 s without a valid one, the firmware reports no tags and clears the Pi-alive flag. An empty message only says the Pi is alive.

`HostSerial::writeBytes` frames messages to the Pi the same way, with the device id as the message's first byte. Nothing sends any yet.

The Pi and the ESP32 must be updated together: an older one reads nothing from a newer one.

## Hosts

`uctrl_0.js` encodes and decodes these frames. Model units stay in the app: arm degrees, wheel rad/s, unit quaternion, dps, m/s². Wheel rad/s maps onto `±125`.

`soble/so101_platform.py` uses the same GATT, message ids, packing, `±125` wheels, `×16384` quaternion, raw gyro counts, and 0.01 m/s² acceleration.
