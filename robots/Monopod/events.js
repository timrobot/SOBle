export function init() {
  return {
    message: [
      'To move the robot, push the left joystick in different directions.',
      'To climb, move to the base of a step, then run the magic wand’s actions from top to bottom.',
    ].join('\n'),
    options: null,
  }
}
