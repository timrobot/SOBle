export function init() {
  return {
    message: '## Is the cake a lie?\nIn **Run Devil Run** the rover was a simulation. This time it’s the real thing: switch on your robot and keep it nearby.',
    options: { next: 'connect' },
  }
}

export function connect() {
  return {
    message: {
      desktop: 'Click **Bluetooth** in the top bar and pick your robot. When it connects, the button lights up and the robot starts sending its **IMU** readings.',
      mobile: 'Tap **Bluetooth** in the top bar and pick your robot. When it connects, the button lights up and the robot starts sending its **IMU** readings.',
    },
    options: { next: 'tilt' },
  }
}

export function tilt() {
  return {
    message: 'Pick the robot up and tilt it. The rover on screen follows: the IMU tells the app which way the chassis is facing.\n\nPut the robot back on the floor when you’re done.',
    options: { next: 'drive' },
  }
}

export function drive() {
  return {
    message: {
      desktop: `Click **Enable** in the top bar, then drive with the **joystick** in the lower left, or with **W A S D**:

* up and down drive forward and back
* left and right turn on the spot

Click **Disable** to stop the motors at any time.`,
      mobile: `Tap **Enable** in the top bar, then drive with the **joystick** in the lower left:

* push up or down to drive forward or back
* push left or right to turn on the spot

Tap **Disable** to stop the motors at any time.`,
    },
    options: { next: 'finished' },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nThe cake is real: you drove a real robot with the same tank drive skill as the simulation, and watched it report back through its IMU.\n\nClick the **Plugboard icon** in the upper-left corner to disconnect and exit.',
      mobile: '## Congratulations!\nThe cake is real: you drove a real robot with the same tank drive skill as the simulation, and watched it report back through its IMU.\n\nTap the **Plugboard icon** in the upper-left corner to disconnect and exit.',
    },
    options: null,
  }
}
