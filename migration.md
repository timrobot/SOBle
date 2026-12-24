# BLE GATT migration

SOBle currently uses a private GATT profile:

- Service: `4fafc201-1fb5-459e-8fcc-c5c9c331d914`
- Characteristic: `beb5483e-36e1-4688-b7f2-e6a6a6d74324` (read, write, write-without-response, notify)

That profile works with the Python host on Linux, Mac, and Windows. Roble-frontend and the other Plugboard robots use Nordic UART instead.

Migrate SOBle to Nordic UART so the same robot link works for the Python host and roble-frontend:

- Service: `6e400001-b5a3-f393-e0a9-e50e24dcca9e`
- Command characteristic: `6e400002-b5a3-f393-e0a9-e50e24dcca9e` (write, write-without-response)
- Sensor characteristic: `6e400003-b5a3-f393-e0a9-e50e24dcca9e` (notify)

Firmware, `soble/so101_platform.py`, and any other BLE client must switch together. After the move, host writes go to the command characteristic and robot state arrives as notifications on the sensor characteristic.

## Roble Plugboard message length

`plugboard.json` currently stores only the complete frame length as `"bytes"`. The controller script in `uctrl_0.js` decides how many enable bytes to write. Existing robots write a 2-byte enable mask, and nothing in the JSON states that width.

Update the Roble engine and docs so a TX format declares the enable width and the message length:

```json
{
  "name": "motor_control",
  "type": "tx",
  "enable_bytes": 1,
  "msgbytes": 13,
  "msgid": 0
}
```

- `"enable_bytes"`: integer width of the enable mask. If the field is omitted, use 2.
- `"msgbytes"`: complete message length. Rename `"bytes"` to `"msgbytes"` and stop reading `"bytes"`.

## Packed SO101 command

With one enable byte and a 9-byte packed arm, the command frame is 13 bytes:

`[msgid u8][enabled u8][left int8][right int8][arm packed 9]`

| Offset | Field | Bytes |
| ---: | --- | ---: |
| 0 | `msgid` | 1 |
| 1 | enable mask, bit `i` = field `i` | 1 |
| 2 | left wheel | 1 |
| 3 | right wheel | 1 |
| 4–12 | six arm joints, 12 bits each | 9 |

Firmware, `uctrl_0.js`, and the Python host must use this length and layout. Current SOBle `RobotCommand` is also 13 bytes, with a different order: `cmd`, wheels, packed arm, then enable.

`uctrl_0.js` maps wheel speed in rad/s onto the SOBle full scale `±125`. `WHEEL_FULL` stays the model speed that means full travel. Firmware keeps clamping each wheel command to `±125`.

## Roble RX device id, error width, and length

Roble currently treats RX byte 0 as `device_id` and requires an exact `"bytes"` length. SOBle notifies have no device id, and the AprilTag payload is variable length.

Update the Roble engine, configurator, and docs:

- Configurator checkbox: receive `device_id` as part of the RX frame.
- Plugboard field `"hasDeviceId": true|false`. If omitted, use `true` so existing robots keep the current header.
- RX formats use `"error_bytes"` and `"msgbytes"`. Stop reading `"bytes"`.
- When `"hasDeviceId"` is `false`, match the microcontroller from the connection and match the format by `msgid`. Do not require `packet[0] == device_id`.

Existing robots keep `"hasDeviceId": true`, `"error_bytes": 4`, and a fixed `"msgbytes"`.

## Packed SO101 sensor frame

SO101 BLE RX has `"hasDeviceId": false`, `"error_bytes": 1`, and `"msgbytes": 23`. `"msgbytes"` is the minimum length, with `ntags = 0`. Each tag adds 18 bytes, up to 10 tags.

```json
{
  "device_id": 0,
  "hasDeviceId": false,
  "formats": [
    {
      "name": "sensor_data",
      "type": "rx",
      "error_bytes": 1,
      "msgbytes": 23,
      "msgid": 0
    }
  ]
}
```

`[msgid][error u8][wheelEnc 3][arm 9][quat 8][ntags][tags 0..180]`

| Offset | Field | Bytes |
| ---: | --- | ---: |
| 0 | `msgid` | 1 |
| 1 | error | 1 |
| 2–4 | two wheel encoders, 12 bits each | 3 |
| 5–13 | six arm joints, 12 bits each | 9 |
| 14–21 | IMU quaternion, `4 × int16`, `1.0 = 16384` | 8 |
| 22 | `ntags` | 1 |
| 23… | `ntags` AprilTag records | `0..180` |

Each tag record is `tag_id u16` plus eight `int16` corners (`lb, rb, rt, lt`). The Pi sends corners, not a quaternion. Tag pose stays a host-side estimate from those corners.

The engine accepts a notify whose length is at least `"msgbytes"`, then calls `sensor_data()` in `uctrl_0.js`. That function checks `msgid`, `length >= 23`, `ntags <= 10`, and `length == 23 + ntags * 18`. A mismatch returns no readings.

Firmware packs the Madgwick quaternion as `×16384`. `soble/so101_platform.py` divides by `16384`. Keep `ntags` bits 0–4 as the tag count; bit 7 stays the Pi-alive flag. Firmware currently pads unused tag slots to a fixed 201-byte `RobotState`; the new notify sends only the tags that are present.

The shared wire format is [`comms.md`](comms.md). Firmware, `uctrl_0.js`, and the Python host all follow that file.

## Remaining firmware, uctrl, and host work

1. Firmware accepts teleop when `msgid` is integer `0`.
2. Firmware uses the enable mask in `comms.md`: bit 0 left wheel, bit 1 right wheel, bits 2–7 arm joints. Document that mask in `comms.md`.
3. `uctrl_0.js` uses the same 12-bit packing as firmware. Document that packing in `comms.md`.
4. `uctrl_0.js` sends arm ticks, after converting model degrees with the joint calibrations.
5. Firmware waits until gravity is found, then sends the quaternion. This IMU path is 6-DOF Madgwick, so the pose after that capture is orientation relative to the startup pose. Absolute yaw is unavailable without a magnetometer.
6. AprilTag family commands become integer `msgid` values `1`, `2`, and `3`, sent as one-shot writes. Roble’s 10 Hz TX loop is the wrong path for those commands. A Roble UI or API action can send them; that control is still unspecified.
7. `soble/so101_platform.py` conforms to `comms.md`.
8. Firmware advertises the Nordic UART service. ATT MTU covers the 203-byte maximum notify.
