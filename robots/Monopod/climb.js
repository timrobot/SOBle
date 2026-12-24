/**
 * Climb + omnidrive — one skill for Monopod's wheels and leg.
 *
 * Sticks:
 *   generic / steam: lx / ly / rx → four 45° omni wheels.
 *   mobile:          -ly forward, lx yaw right → differential drive.
 *   The wheels ease up to speed and to a stop.
 * Moves (climb.py 1–4), in climbing order:
 *   Raise    → height 10.4 in   Lunge   → forward 10.6 in (+60 rpm wheels if height > 5 in)
 *   Lift leg → height 2.05 in   Retract → forward 1.07 in (−60 rpm wheels if height > 5 in)
 * Step up runs the four in that order; Step down undoes them, last one first.
 *
 * Each tick is 0.1 s (matching stair_climber/env.py and hardware
 * transmission); position targets are linearly ramped between ticks at the
 * physics / firmware rate. A new action or a moved height / forward slider
 * takes over at once, from wherever the leg is commanded.
 *
 * Height and forward paths use the closed-form inverse Jacobian from
 * stair_climber/model.md (`jacobian_joint_rates` + `scale_joint_rates`).
 */

const INCH = 0.0254;
const L1 = 7.5 * INCH;
const L2 = 8.5 * INCH;
const VERTICAL_OFFSET_IN = 1.75;
const REACH_LIMIT_IN = 14.8;

const CLIMB_HEIGHT_IN = 10.4;
const KEY3_HEIGHT_IN = 2.05;
const KEY2_FORWARD_IN = 10.6;
const HOME_FORWARD_IN = 1.07;
const WHEEL_ROLL_MIN_HEIGHT_IN = 5.0;

/** Drive wheels: ±112.5 rpm → rad/s, and ±80 rpm turning on the spot; Lunge / Retract roll at ±60 rpm (matching climb.py). */
const WHEEL_RPM = 112.5;
const WHEEL_RAD_S = (WHEEL_RPM * 2 * Math.PI) / 60;
const TURN_RPM = 80;
const TURN_RAD_S = (TURN_RPM * 2 * Math.PI) / 60;
/** Most a driven wheel's speed changes per tick: full speed in 0.3 s, and to a stop in 0.2 s. */
const SPEED_UP = WHEEL_RAD_S / 2.5;
const SLOW_DOWN = WHEEL_RAD_S / 1.5;
const KEY2_WHEEL = (60 * 2 * Math.PI) / 60;
const KEY4_WHEEL = (-60 * 2 * Math.PI) / 60;

/** J1/J2/J3 are all capped at 15 rpm (matching env.py): this many ° a tick. */
const LEG_MAX_STEP = 15 * 6 * 0.1;

const J1_MIN_DEG = -90;
const J1_MAX_DEG = 90;
const J2_MIN_DEG = 0;
const J2_MAX_DEG = 165;
const J3_MIN_DEG = 0;
const J3_MAX_DEG = 155;

const DEG = 180 / Math.PI;
const RAD = Math.PI / 180;

const J1_MIN_RAD = J1_MIN_DEG * RAD;
const J1_MAX_RAD = J1_MAX_DEG * RAD;
const J2_MIN_RAD = J2_MIN_DEG * RAD;
const J2_MAX_RAD = J2_MAX_DEG * RAD;
const J3_MIN_RAD = J3_MIN_DEG * RAD;
const J3_MAX_RAD = J3_MAX_DEG * RAD;

const LEG_LIMITS = { J1: [J1_MIN_DEG, J1_MAX_DEG], J2: [J2_MIN_DEG, J2_MAX_DEG], J3: [J3_MIN_DEG, J3_MAX_DEG] };

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

function ankleDropIn(heightIn) {
  return heightIn;
}

/** Hip / knee / ankle radians for level body + level foot. */
function legJointsRad(heightIn, forwardIn) {
  const drop = ankleDropIn(heightIn) * INCH;
  const forward = forwardIn * INCH;
  const reach = Math.hypot(forward, drop);
  if (reach < 1e-8) return [0, 0, Math.PI];
  const cosQ2 = clamp((reach * reach - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1);
  const q2 = Math.acos(cosQ2);
  const cosHip = clamp((L1 * L1 + reach * reach - L2 * L2) / (2 * L1 * reach), -1, 1);
  const hip = Math.acos(cosHip);
  const slope = Math.atan2(drop, forward);
  const q1 = slope - hip;
  const q3 = Math.PI - q1 - q2;
  return [q1, q2, q3];
}

function jointsInLimitsRad(q1, q2, q3) {
  return (
    q1 >= J1_MIN_RAD - 1e-9 && q1 <= J1_MAX_RAD + 1e-9
    && q2 >= J2_MIN_RAD - 1e-9 && q2 <= J2_MAX_RAD + 1e-9
    && q3 >= J3_MIN_RAD - 1e-9 && q3 <= J3_MAX_RAD + 1e-9
  );
}

function withinReach(heightIn, forwardIn) {
  const vertical = heightIn - VERTICAL_OFFSET_IN;
  const disk = forwardIn * forwardIn + vertical * vertical;
  const span = Math.hypot(forwardIn, ankleDropIn(heightIn));
  const linkLimit = (L1 + L2) / INCH;
  if (!(disk < REACH_LIMIT_IN * REACH_LIMIT_IN && span <= linkLimit + 1e-9)) {
    return false;
  }
  const [q1, q2, q3] = legJointsRad(heightIn, forwardIn);
  return jointsInLimitsRad(q1, q2, q3);
}

/** Farthest reachable point along the line from (startH, startF) to (targetH, targetF). */
function approach(targetH, targetF, startH, startF) {
  if (withinReach(targetH, targetF)) return [targetH, targetF];
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 32; i += 1) {
    const mid = 0.5 * (lo + hi);
    const h = startH + (targetH - startH) * mid;
    const f = startF + (targetF - startF) * mid;
    if (withinReach(h, f)) lo = mid;
    else hi = mid;
  }
  return [
    startH + (targetH - startH) * lo,
    startF + (targetF - startF) * lo,
  ];
}

/** Ankle position in the hip frame (m): +x is forward, +z is up. */
function anklePosRad(q1, q2) {
  return {
    x: -L1 * Math.cos(q1) - L2 * Math.cos(q1 + q2),
    z: -L1 * Math.sin(q1) - L2 * Math.sin(q1 + q2),
  };
}

function stanceFromJointsDeg(j1Deg, j2Deg) {
  const { x, z } = anklePosRad(j1Deg * RAD, j2Deg * RAD);
  return {
    height: -z / INCH,
    forward: -x / INCH,
  };
}

function planarJ3Deg(j1Deg, j2Deg) {
  return clamp(180 - j1Deg - j2Deg, J3_MIN_DEG, J3_MAX_DEG);
}

/**
 * Relative joint rates from ankle velocity in the model.md frame.
 * Frame: +x forward, +y down (drop). Joints are θ₀₁, θ₁₂, θ₂₃ = q1, q2, q3.
 * Exact port of env.py:jacobian_joint_rates.
 */
function jacobianJointRates(q1, q2, q3, dx, dy) {
  const s12 = Math.sin(q2);
  if (Math.abs(s12) < 1e-9) return [0, 0, 0];
  const bCs = L1 * L2 * s12;
  const dTheta12 = (
    -(L2 * Math.cos(q3) + L1 * Math.cos(q2 + q3)) / bCs * dx
    - (L2 * Math.sin(q3) + L1 * Math.sin(q2 + q3)) / bCs * dy
  );
  const dTheta23 = (
    Math.cos(q2 + q3) / (L2 * s12) * dx
    + Math.sin(q2 + q3) / (L2 * s12) * dy
  );
  const dTheta01 = -dTheta12 - dTheta23;
  return [dTheta01, dTheta12, dTheta23];
}

/**
 * The joint changes (°) of a straight ankle path to the target stance (in), by
 * the inverse Jacobian; null when there. J3 also levels the foot, which may
 * have been turned by hand.
 */
function towardStance({ J1, J2, J3 }, targetH, targetF) {
  const level = planarJ3Deg(J1, J2);
  const [q1, q2, q3] = [J1 * RAD, J2 * RAD, level * RAD];
  const { x, z } = anklePosRad(q1, q2);
  const dx = -targetF * INCH - x;
  // model.md +y is drop (down), so y = -z.
  const dy = ankleDropIn(targetH) * INCH + z;
  if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4 && Math.abs(level - J3) < 0.01) return null;
  const [d1, d2, d3] = jacobianJointRates(q1, q2, q3, dx, dy);
  return { J1: d1 * DEG, J2: d2 * DEG, J3: d3 * DEG + level - J3 };
}

/** Wheel speeds (rad/s) for a mix of -1 to 1 per wheel: its turning part has its own, lower top speed. */
function wheelSpeeds(frontLeft, frontRight, rearLeft, rearRight) {
  const turn = (frontLeft - frontRight + rearLeft - rearRight) / 4;
  const extra = turn * (TURN_RAD_S - WHEEL_RAD_S);
  const speed = (mix, side) => clamp(mix * WHEEL_RAD_S + side * extra, -WHEEL_RAD_S, WHEEL_RAD_S);
  return {
    front_left_wheel: speed(frontLeft, 1),
    front_right_wheel: speed(frontRight, -1),
    rear_left_wheel: speed(rearLeft, 1),
    rear_right_wheel: speed(rearRight, -1),
  };
}

function omniWheels(gamepad) {
  if (!gamepad) return wheelSpeeds(0, 0, 0, 0);
  const lx = clamp(gamepad.lx ?? 0, -1, 1);
  const fwd = clamp(-(gamepad.ly ?? 0), -1, 1);
  // Virtual mobile gamepad (no right stick): -ly = forward, lx = yaw turn (right = CW).
  // The stick is a square limit, so each mixed side clips to [-1, 1] before scaling:
  // full forward + full right gives left = 1, right = 0.
  if ('screenx' in gamepad && !('rx' in gamepad)) {
    const leftSide = clamp(fwd + lx, -1, 1);
    const rightSide = clamp(fwd - lx, -1, 1);
    return wheelSpeeds(leftSide, rightSide, leftSide, rightSide);
  }
  const rx = clamp(gamepad.rx ?? 0, -1, 1);
  return wheelSpeeds(
    clamp(lx + fwd + rx, -1, 1),
    clamp(-lx + fwd - rx, -1, 1),
    clamp(-lx + fwd + rx, -1, 1),
    clamp(lx + fwd - rx, -1, 1),
  );
}

/** The wheels all at one speed (rad/s). */
function tankWheels(speed) {
  return { front_left_wheel: speed, front_right_wheel: speed, rear_left_wheel: speed, rear_right_wheel: speed };
}

/**
 * The wheels a tick closer to what the stick asks for. Jumping to full speed
 * would rear the robot up, most of all from full reverse. A wheel changing
 * direction stops first.
 */
function driveWheels(gamepad, commands) {
  return Object.fromEntries(Object.entries(omniWheels(gamepad)).map(([name, wanted]) => {
    const from = commands[name] ?? 0;
    const goal = from * wanted < 0 ? 0 : wanted;
    const limit = Math.abs(goal) > Math.abs(from) ? SPEED_UP : SLOW_DOWN;
    const change = goal - from;
    return [name, Math.abs(change) <= limit + 1e-9 ? goal : from + Math.sign(change) * limit];
  }));
}

const stickActive = (gamepad) => ['lx', 'ly', 'rx'].some((axis) => Math.abs(gamepad?.[axis] ?? 0) > 0.05);

/** Action icons: the bars' lengths (in) from scene.xml, so they match the robot. */
const BAR_IN = { body: 6.5, l1: 7.5, l2: 8.5, foot: 7 };
const VIEW = 24;
const MARGIN = 2;

/** Joint points (in, +x forward, +z up) for a level body and level foot: foot tip, ankle, knee, hip, body front. */
function posePoints({ height, forward }) {
  const [q1] = legJointsRad(height, forward);
  const knee = [-BAR_IN.l1 * Math.cos(q1), -BAR_IN.l1 * Math.sin(q1)];
  return [[BAR_IN.foot - forward, -height], [-forward, -height], knee, [0, 0], [BAR_IN.body, 0]];
}

/** Side views (SVG path data, 24 × 24) of the robot in each pose, forward to the right, all at one scale. */
function poseIcons(poses) {
  const drawings = poses.map((pose) => {
    const points = posePoints(pose);
    const [x, z] = [0, 1].map((axis) => {
      const values = points.map((point) => point[axis]);
      return { min: Math.min(...values), max: Math.max(...values) };
    });
    return { points, x, z };
  });
  const scale = (VIEW - 2 * MARGIN) / Math.max(...drawings.flatMap(({ x, z }) => [x.max - x.min, z.max - z.min]));
  const round = (value) => Math.round(value * 100) / 100;
  return drawings.map(({ points, x, z }) => {
    const dx = VIEW / 2 - (scale * (x.min + x.max)) / 2;
    const dy = VIEW / 2 + (scale * (z.min + z.max)) / 2;
    return points
      .map(([px, pz], i) => `${i ? 'L' : 'M'} ${round(dx + scale * px)} ${round(dy - scale * pz)}`)
      .join(' ');
  });
}

/** The leg is there when J1 and J2 read this close (°) to their command. The foot on the ground turns J3 a little further off its own. */
const ARRIVED_DEG = 3;
/** A joint that moved less than this (°) since the last tick stands still. */
const STILL_DEG = 0.2;
/** A move gives up after its joints stand still this many ticks short of their commands (disabled, blocked). */
const STUCK_TICKS = 20;

/**
 * Moves the foot in a straight line to a stance (in), holding the axis left
 * out, and ends once the measured leg is there and still. Height is the
 * ankle's drop below the hip, forward how far behind it. `wheels` roll along
 * while the body is up, unless the user steers. Without `giveUp` it keeps
 * pushing a leg that does not follow.
 */
function* moveLeg(robot, { height, forward, wheels = 0, giveUp = true }) {
  if (!['J1', 'J2', 'J3'].every((name) => Number.isFinite(robot.commands[name]))) throw new Error('no leg readings yet');
  const now = stanceFromJointsDeg(robot.commands.J1, robot.commands.J2);
  const [targetH, targetF] = approach(height ?? now.height, forward ?? now.forward, now.height, now.forward);
  let last = robot.readings;
  let stuck = 0;
  for (;;) {
    const { commands, readings } = robot;
    const furthest = (from) => Math.max(...['J1', 'J2'].map((name) => Math.abs((readings[name] ?? commands[name]) - (from[name] ?? commands[name]))));
    const still = furthest(last) <= STILL_DEG;
    const behind = furthest(commands) > ARRIVED_DEG;
    last = readings;
    const change = towardStance(commands, targetH, targetF);
    if (!change && !behind && still) return;
    stuck = behind && still ? stuck + 1 : 0;
    if (giveUp && stuck > STUCK_TICKS) throw new Error('the leg did not follow');
    if (!change) {
      yield {};
      continue;
    }
    // The fastest joint turns at its limit, the others in step with it.
    const scale = Math.min(1, LEG_MAX_STEP / Math.max(...Object.values(change).map(Math.abs), 1e-9));
    const next = Object.fromEntries(Object.entries(change).map(([name, delta]) => [name, clamp(commands[name] + delta * scale, ...LEG_LIMITS[name])]));
    const moves = ['J1', 'J2'].some((name) => Math.abs(next[name] - commands[name]) > 1e-4);
    const up = stanceFromJointsDeg(next.J1, next.J2).height > WHEEL_ROLL_MIN_HEIGHT_IN + 1e-9;
    yield { ...next, ...(wheels && moves && up && !stickActive(robot.gamepad) ? tankWheels(wheels) : {}) };
  }
}

/** The leg's four moves, in climbing order: what each passes to `moveLeg`. */
const RAISE = { height: CLIMB_HEIGHT_IN };
const LUNGE = { forward: KEY2_FORWARD_IN, wheels: KEY2_WHEEL };
const LIFT_LEG = { height: KEY3_HEIGHT_IN };
const RETRACT = { forward: HOME_FORWARD_IN, wheels: KEY4_WHEEL };

function* inOrder(robot, moves) {
  for (const move of moves) yield* moveLeg(robot, move);
}

/** Brings the leg in from wherever single moves left it; already there, it takes no time. */
const TIDY = [LIFT_LEG, RETRACT];

/**
 * Going down backs off the step: each climbing move is undone by going to
 * the stance it started from, so the leg reaches back (undoing Retract), the
 * foot goes down to the step below (Lift leg), the body rolls back over it
 * (Lunge) and comes down (Raise).
 */
const stepUp = (robot) => inOrder(robot, [...TIDY, RAISE, LUNGE, LIFT_LEG, RETRACT]);
const stepDown = (robot) => inOrder(robot, [...TIDY, LUNGE, RAISE, RETRACT, LIFT_LEG]);

const STAIRS_ICON = 'M 6 21 L 11 21 L 11 15.5 L 16 15.5 L 16 10 L 21 10';
/** The pose each move leaves the leg in when they run in order. */
const [raiseIcon, lungeIcon, liftLegIcon, retractIcon] = poseIcons([
  { height: CLIMB_HEIGHT_IN, forward: HOME_FORWARD_IN },
  { height: CLIMB_HEIGHT_IN, forward: KEY2_FORWARD_IN },
  { height: KEY3_HEIGHT_IN, forward: KEY2_FORWARD_IN },
  { height: KEY3_HEIGHT_IN, forward: HOME_FORWARD_IN },
]);

/** One move on its own: the user may drive meanwhile, and it keeps pushing when the leg is held back. */
const single = (move) => ({ steer: true, run: (robot) => moveLeg(robot, { ...move, giveUp: false }) });

export default {
  /** The wheels follow the stick. */
  drive: ({ gamepad, commands }) => driveWheels(gamepad, commands),

  actions: {
    // A stair step has the wheels to itself: driving off its foot midway would tip the robot.
    step_up: {
      name: 'Step up',
      description: 'Climb one step. Stop within 2 in of it first.',
      icon: `${STAIRS_ICON} M 6 14 L 6 4 M 2.5 7.5 L 6 4 L 9.5 7.5`,
      run: stepUp,
    },
    step_down: {
      name: 'Step down',
      description: 'Back down one step. Line the rear wheels up with its edge first.',
      icon: `${STAIRS_ICON} M 6 4 L 6 14 M 2.5 10.5 L 6 14 L 9.5 10.5`,
      run: stepDown,
    },
    raise: {
      name: 'Raise',
      description: 'Push the foot down to lift the body above the step.',
      icon: raiseIcon,
      ...single(RAISE),
    },
    lunge: {
      name: 'Lunge',
      description: 'Push off the foot to roll the body forward onto the step.',
      icon: lungeIcon,
      ...single(LUNGE),
    },
    lift_leg: {
      name: 'Lift leg',
      description: 'Pull the foot up off the step below.',
      icon: liftLegIcon,
      ...single(LIFT_LEG),
    },
    retract: {
      name: 'Retract',
      description: 'Bring the leg in under the body, ready for the next step.',
      icon: retractIcon,
      ...single(RETRACT),
    },
  },

  /** The height and forward sliders move the leg. */
  adjust: (robot, _scene, stance) => moveLeg(robot, { ...stance, giveUp: false }),

  gauges({ readings }) {
    if (!Number.isFinite(readings.J1) || !Number.isFinite(readings.J2)) return {};
    return stanceFromJointsDeg(readings.J1, readings.J2);
  },
};
