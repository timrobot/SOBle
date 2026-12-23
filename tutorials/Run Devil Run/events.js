/** The green pad (scene.xml `green_pad`): its center and half size, in meters. */
const PAD = { x: 1.4, y: 0.9, half: 0.2 }

// The outline: the rover (scene.xml `robot`, wheels included) parked over the
// pad's center. Any heading counts, as long as its center is over the pad.
const roverOutline = { x: PAD.x, y: PAD.y, z: 0.048, sx: 0.24, sy: 0.215, sz: 0.095 }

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

Park the rover in the **green outline** on the pad. Any direction counts.`,
      mobile: `Drive with the **joystick** in the lower left:

* push up or down to drive forward or back
* push left or right to turn on the spot

Park the rover in the **green outline** on the pad. Any direction counts.`,
    },
    options: {
      next: 'parked',
      highlight_outline: roverOutline,
      on: onGreenPad,
    },
  }
}

const parkedSummary = `## Congratulations!
You parked the rover on the green pad. The tank drive skill turned the joystick into a speed for each wheel: the same on both to go straight, opposite to turn.

The rover’s only sensor is an **IMU**, which reports which way the chassis is facing. Next, in **Is the cake a lie?**, you’ll drive a real robot the same way.`

export function parked() {
  return {
    message: {
      desktop: `${parkedSummary}

Click the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.`,
      mobile: `${parkedSummary}

Tap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.`,
    },
    options: null,
  }
}
