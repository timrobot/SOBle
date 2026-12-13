/** The green pad (scene.xml `green_pad`): its center and half size, in meters. */
const PAD = { x: 1.4, y: 0.9, half: 0.2 }

/** True when the rover's center is over the green pad. */
export function onGreenPad(scene) {
  const position = scene?.follower?.position('robot')
  if (!position) return false
  const [x, y] = position
  return Math.abs(x - PAD.x) <= PAD.half && Math.abs(y - PAD.y) <= PAD.half
}

export function init() {
  return {
    message: '## Run Devil Run\nThis little rover has two motors, one for each front wheel. The back wheels just roll along. Let’s park it on the **green pad**.',
    options: { next: 'drive' },
  }
}

export function drive() {
  return {
    message: {
      desktop: `Drive with the **joystick** in the lower left, or with **W A S D**:

* up and down drive forward and back
* left and right turn on the spot

Park with the middle of the rover over the green pad.`,
      mobile: `Drive with the **joystick** in the lower left:

* push up or down to drive forward or back
* push left or right to turn on the spot

Park with the middle of the rover over the green pad.`,
    },
    options: {
      next: 'parked',
      highlight_sphere: { x: PAD.x, y: PAD.y, z: 0, radius: PAD.half },
      on: onGreenPad,
    },
  }
}

const parkedSummary = `## Parked!
The tank drive skill turned the joystick into a speed for each wheel: the same on both to go straight, opposite to turn.

The rover’s only sensor is an **IMU**, which reports which way the chassis is facing. Next, in **Is the cake a lie?**, you’ll drive a real robot the same way.`

export function parked() {
  return {
    message: {
      desktop: `${parkedSummary}

Click the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.`,
      mobile: `${parkedSummary}

Tap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.`,
    },
    options: null,
  }
}
