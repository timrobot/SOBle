# SO101 BLE scene

`scene.xml` is Plugboard’s active model. It combines a differential-drive platform and an SO-101 arm. The front wheels are velocity actuated. The two rear omni wheels use passive ball joints. The arm uses rotary position actuators. The bundled Plugboard describes BLE control and feedback, with optional serial Leader settings.

The folder also contains arm-model and URDF source files. `so101_new_calib.xml` is a standalone calibrated arm reference. The bundled scene contains its own robot bodies and actuator defaults.

## Servo model

The arm position class in the active scene uses `kp=22` and `kv=1.5`. The wheel velocity class uses `kv=2.731`. MuJoCo applies the force limits declared on the actuators. These modeled gains approximate a physical servo response, and the physical STS3215 uses firmware register coefficients.

Keep position and velocity defaults in separate classes. MuJoCo actuator shortcuts share the default actuator definition. Declaring both shortcuts in one class can replace the position parameters with velocity defaults.

The gripper in the active model is a hinge. Its scene controls and feedback use degrees. A normalized gripper value from another software stack needs an explicit conversion.

See [the scene guide](../../docs/scene.md) and [the Plugboard schema](../../docs/plugboard.md).
