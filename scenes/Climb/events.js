export function init() {
  return {
    message: [
      'To move the robot, push the left joystick in different directions.',
      'To climb, move to the base of a step, then use the action buttons.',
    ].join('\n'),
    options: null,
  }
}
// Four-bar side views; robot forward is right in the 24 × 24 icon.
export function icon_A() { return 'M 17 20 L 7 20 L 5 12 L 7 4 L 17 4' }
export function icon_B() { return 'M 16 19 L 6 19 L 4 11 L 12 8 L 22 4' }
export function icon_Y() { return 'M 11 17 L 2 17 L 6 8 L 11 16 L 22 16' }
export function icon_X() { return 'M 20 19 L 7 19 L 5 5 L 8 15 L 21 15' }
