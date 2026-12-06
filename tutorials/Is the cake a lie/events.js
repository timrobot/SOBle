export function init() {
  return {
    message: '## Is the cake a lie?\nIn **Run Devil Run** the rover was a simulation. This time it’s the real thing: switch on your robot and keep it nearby.',
    options: { next: 'connect' },
  }
}

export function connect() {
  return {
    message: 'Click the **Bluetooth** button in the top bar and pick your robot from the list. When it connects, the button lights up and the robot starts sending its **IMU** readings.',
    options: { next: 'tilt' },
  }
}

export function tilt() {
  return {
    message: 'Pick the robot up and tilt it. The rover on screen tilts and turns with it: the IMU is the only thing the robot tells the app, and it says which way the chassis is facing.\n\nPut the robot back on the floor when you’re done.',
    options: { next: 'drive' },
  }
}

export function drive() {
  return {
    message: `Click **Enable** in the top bar to switch on the motors, then drive with the **joystick** in the lower left, or with **W A S D**:

* push up to drive forward, down to back up
* push left or right to turn on the spot

Each push sends a speed to the left and right motors. Click **Disable** to stop them at any time.`,
    options: { next: 'finished' },
  }
}

export function finished() {
  return {
    message: '## The cake is real\nYou drove a real robot with the same tank drive skill as the simulation, and watched it report back through its IMU.\n\nClick the **Plugboard icon** in the upper-left corner to disconnect and exit.',
    options: null,
  }
}
