# SO101 BLE scene

`scene.xml` is Plugboard’s active model. It combines a differential-drive platform and an SO-101 arm. The front wheels are velocity actuated. The two rear omni wheels use passive ball joints. The arm uses rotary position actuators. The bundled Plugboard describes BLE control and feedback, with optional serial Leader settings.

The folder also contains arm-model and URDF source files. `so101_new_calib.xml` is a standalone calibrated arm reference. The bundled scene contains its own robot bodies and actuator defaults.

## Joint calibration

A servo turn is 4096 ticks, on the arm and on the leader arm. A joint's 0° is the middle of its calibrated travel. The gripper's travel in the model is not centred on 0° (−10° to 100°), so its closed end is −10°. The calibrated ends also limit what is sent to the robot. They are in `uctrl_0.js` for the arm and in `plugboard.json` for the leader arm.

A servo's travel must not cross from 4095 to 0, and the app does not unwrap one that does. Zero calibration (SOBle) drives a servo to 2048 before the joint is screwed on, which keeps the travel clear of the crossing. The leader arm calibration in `plugboard.json` crosses it at the shoulder lift and the wrist roll: that arm has to be fixed and recalibrated before those joints follow it correctly.

## Claw camera

`claw_camera` is the IMX708 camera on its mount above the claw, which reports [AprilTags](../../docs/scene.md#apriltags). Its position and direction are the `camera_lens_focus` site of SOBle's `so101_new_calib.xml`, and its field of view is the focal length SOBle's Python host uses (940.48 px at 1280 × 720). The top of its image is away from the jaws. The mount is drawn only: it does not collide, and its mass is not in the model.

The tags' black square is 12 in (0.3048 m) wide, like the `tag36h11` home tag in SimpleSim's kitchen, whose board is 15 in with the white margin. For tags of another size, change `claw_camera__tag_size` in `scene.xml`.

## Servo model

The arm position class in the active scene uses `kp=22` and `kv=1.5`. The wheel velocity class uses `kv=2.731`. MuJoCo applies the force limits declared on the actuators. These modeled gains approximate a physical servo response, and the physical STS3215 uses firmware register coefficients.

Keep position and velocity defaults in separate classes. MuJoCo actuator shortcuts share the default actuator definition. Declaring both shortcuts in one class can replace the position parameters with velocity defaults.

The gripper in the active model is a hinge. Its scene controls and feedback use degrees. A normalized gripper value from another software stack needs an explicit conversion.

See [the scene guide](../../docs/scene.md) and [the Plugboard schema](../../docs/plugboard.md).
