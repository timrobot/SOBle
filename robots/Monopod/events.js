export function init() {
  return {
    message: [
      'To move the robot, push the left joystick in different directions.',
      'To climb, move to the base of a step, then pick Step up in the magic wand.',
    ].join('\n'),
    options: null,
  }
}
