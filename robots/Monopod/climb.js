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
 * Runs at the 10 Hz (`LIFT_DT = 0.1 s`) motor_control plan rate (matching
 * stair_climber/env.py and hardware transmission). Position targets are
 * linearly ramped between 10 Hz packets at the physics / firmware rate.
 * An action immediately switches the active target (no settle tolerance
 * or latch wait), holding the other axis at its current commanded value.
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

/** 10 Hz plan interval; J1/J2/J3 all capped at 15 rpm (matching env.py). */
const LIFT_DT = 0.1;
const LEG_MAX_RPM = [15, 15, 15];
const LEG_MAX_OMEGA = LEG_MAX_RPM.map((rpm) => (rpm * 2 * Math.PI) / 60);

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

function readNum(map, name, fallback = 0) {
  const v = Number(map?.[name]);
  return Number.isFinite(v) ? v : fallback;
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

/** Map relative rates to rad/s so the peak |rate| hits that joint's RPM cap. */
function scaleJointRates(dTheta) {
  let peak = 0;
  for (const delta of dTheta) peak = Math.max(peak, Math.abs(delta));
  if (peak < 1e-12) return [0, 0, 0];
  return dTheta.map((delta, i) => (delta / peak) * LEG_MAX_OMEGA[i]);
}

/**
 * Joint rates (rad/s) for the next LIFT_DT of a straight ankle move.
 * Exact port of env.py:_path_rates — inverse-Jacobian rates scaled to the RPM
 * cap, then slowed if the remaining Cartesian step finishes sooner than LIFT_DT.
 */
function pathRatesRad(q1, q2, q3, targetH, targetF) {
  const { x, z } = anklePosRad(q1, q2);
  const xGoal = -targetF * INCH;
  const zGoal = -ankleDropIn(targetH) * INCH;
  // model.md +y is drop (down), so y = -z.
  const dx = xGoal - x;
  const dy = (-zGoal) - (-z);
  if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) return [0, 0, 0];
  const dTheta = jacobianJointRates(q1, q2, q3, dx, dy);
  const omega = scaleJointRates(dTheta);
  const finish = dTheta.map((delta) => delta / LIFT_DT);
  let scale = 1;
  for (let i = 0; i < omega.length; i += 1) {
    if (Math.abs(omega[i]) > Math.abs(finish[i]) && Math.abs(finish[i]) > 1e-12) {
      scale = Math.min(scale, Math.abs(finish[i]) / Math.abs(omega[i]));
    }
  }
  return omega.map((rate) => rate * scale);
}

/**
 * Advance commanded joints by one LIFT_DT using closed-form path rates.
 * Returns degrees (model units).
 */
function pathStepDeg(j1Deg, j2Deg, j3Deg, targetH, targetF) {
  const q1 = j1Deg * RAD;
  const q2 = j2Deg * RAD;
  const q3 = j3Deg * RAD;
  const [w1, w2, w3] = pathRatesRad(q1, q2, q3, targetH, targetF);
  const n1 = clamp(q1 + w1 * LIFT_DT, J1_MIN_RAD, J1_MAX_RAD);
  const n2 = clamp(q2 + w2 * LIFT_DT, J2_MIN_RAD, J2_MAX_RAD);
  const n3 = clamp(q3 + w3 * LIFT_DT, J3_MIN_RAD, J3_MAX_RAD);
  return { j1: n1 * DEG, j2: n2 * DEG, j3: n3 * DEG };
}

function pathArrived(j1Deg, j2Deg, targetH, targetF) {
  const { x, z } = anklePosRad(j1Deg * RAD, j2Deg * RAD);
  const xGoal = -targetF * INCH;
  const zGoal = -ankleDropIn(targetH) * INCH;
  return Math.abs(x - xGoal) < 1e-4 && Math.abs(z - zGoal) < 1e-4;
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

/** Drive wheel speeds (rad/s) last commanded by the stick. */
let driven = {};

/**
 * The wheels a tick closer to what the stick asks for. Jumping to full speed
 * would rear the robot up, most of all from full reverse. A wheel changing
 * direction stops first.
 */
function driveWheels(gamepad) {
  driven = Object.fromEntries(Object.entries(omniWheels(gamepad)).map(([name, wanted]) => {
    const from = driven[name] ?? 0;
    const goal = from * wanted < 0 ? 0 : wanted;
    const limit = Math.abs(goal) > Math.abs(from) ? SPEED_UP : SLOW_DOWN;
    const change = goal - from;
    return [name, Math.abs(change) <= limit + 1e-9 ? goal : from + Math.sign(change) * limit];
  }));
  return driven;
}

function tankWheels(cmd) {
  const v = clamp(cmd, -WHEEL_RAD_S, WHEEL_RAD_S);
  return {
    front_left_wheel: v,
    front_right_wheel: v,
    rear_left_wheel: v,
    rear_right_wheel: v,
  };
}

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

let mode = 'neutral';
let targetHeight = null;
let targetForward = null;
let previousUi = null;
/** Last commanded joints (seeded from sensors; planned open-loop so contact noise doesn't shake the foot). */
let cmdJ1 = null;
let cmdJ2 = null;
let cmdJ3 = null;
/**
 * At rest the leg holds its command. A measured J1/J2 further than this (°)
 * from it was moved by something else (a Leader edit, a stall), so the
 * command follows the measurement until it settles. Closer is load sag, which
 * the command must not copy: copying it walks the leg down a little each tick.
 */
const ADOPT_MEASURED_DEG = 3;
/** A joint that moved less than this (°) since the last tick has settled. */
const SETTLED_DEG = 0.2;
let adopting = false;
let lastSensJ1 = null;
let lastSensJ2 = null;

function startCommand(nextMode, nextH, nextF, curH, curF) {
  const [clampedH, clampedF] = approach(nextH, nextF, curH, curF);
  mode = nextMode;
  targetHeight = clampedH;
  targetForward = clampedF;
}

/** At rest between a stair step's moves: the joints (°) read this close to their command. */
const ARRIVED_DEG = 3;
/** A stair step gives up after its leg stands still this many ticks short of its command (disabled, blocked). */
const STUCK_TICKS = 20;
/** The stair step running: the moves left, and how many ticks the leg has been stuck. Null for none. */
let stairStep = null;

/**
 * The leg's four moves, in climbing order. `target` is the stance (in) each
 * goes to, holding the axis it leaves out; `pose` is where it leaves the leg
 * when they run in order, which its icon draws. Height is the ankle's drop
 * below the hip, forward how far behind it.
 */
const MOVES = {
  Raise: {
    description: 'Push the foot down to lift the body above the step.',
    target: { height: CLIMB_HEIGHT_IN },
    pose: { height: CLIMB_HEIGHT_IN, forward: HOME_FORWARD_IN },
  },
  Lunge: {
    description: 'Push off the foot to roll the body forward onto the step.',
    target: { forward: KEY2_FORWARD_IN },
    pose: { height: CLIMB_HEIGHT_IN, forward: KEY2_FORWARD_IN },
    wheels: KEY2_WHEEL,
  },
  'Lift leg': {
    description: 'Pull the foot up off the step below.',
    target: { height: KEY3_HEIGHT_IN },
    pose: { height: KEY3_HEIGHT_IN, forward: KEY2_FORWARD_IN },
  },
  Retract: {
    description: 'Bring the leg in under the body, ready for the next step.',
    target: { forward: HOME_FORWARD_IN },
    pose: { height: KEY3_HEIGHT_IN, forward: HOME_FORWARD_IN },
    wheels: KEY4_WHEEL,
  },
};

/** Brings the leg in from wherever single moves left it; already there, it takes no time. */
const TIDY = ['Lift leg', 'Retract'];
const STAIRS_ICON = 'M 6 21 L 11 21 L 11 15.5 L 16 15.5 L 16 10 L 21 10';

/**
 * Whole stair steps. Going down backs off the step: each climbing move is
 * undone by going to the stance it started from, so the leg reaches back
 * (undoing Retract), the foot goes down to the step below (Lift leg), the
 * body rolls back over it (Lunge) and comes down (Raise).
 */
const STAIR_STEPS = {
  'Step up': {
    description: 'Climb one step. Stop within 2 in of it first.',
    moves: [...TIDY, 'Raise', 'Lunge', 'Lift leg', 'Retract'],
    icon: `${STAIRS_ICON} M 6 14 L 6 4 M 2.5 7.5 L 6 4 L 9.5 7.5`,
  },
  'Step down': {
    description: 'Back down one step. Line the rear wheels up with its edge first.',
    moves: [...TIDY, 'Lunge', 'Raise', 'Retract', 'Lift leg'],
    icon: `${STAIRS_ICON} M 6 4 L 6 14 M 2.5 10.5 L 6 14 L 9.5 10.5`,
  },
};

/** The actions the magic wand lists. */
export function metadata() {
  const icons = poseIcons(Object.values(MOVES).map(({ pose }) => pose));
  return [
    ...Object.entries(STAIR_STEPS).map(([name, { description, icon }]) => ({ name, description, icon })),
    ...Object.entries(MOVES).map(([name, { description }], i) => ({ name, description, icon: icons[i] })),
  ];
}

function startMove(name, curH, curF) {
  const { height = curH, forward = curF } = MOVES[name].target;
  startCommand(name, height, forward, curH, curF);
}

/**
 * Starts a stair step's next move once the last one is done: commanded, and
 * the measured leg there and still (`moved`: ° since the last tick, `behind`:
 * ° from the command). A leg that cannot follow ends the step where it is,
 * so enabling the motors again does not carry on with it.
 */
function advanceStairStep({ behind, moved, curH, curF }) {
  const still = moved <= SETTLED_DEG;
  if (behind <= ARRIVED_DEG) {
    stairStep.stuck = 0;
    if (!still || !pathArrived(cmdJ1, cmdJ2, targetHeight, targetForward)) return;
    const next = stairStep.moves.shift();
    if (next) startMove(next, curH, curF);
    else stairStep = null;
    return;
  }
  stairStep.stuck = still ? stairStep.stuck + 1 : 0;
  if (stairStep.stuck > STUCK_TICKS) {
    stairStep = null;
    mode = 'neutral';
  }
}

export function step(outputs, input, ui, gamepad, action) {
  const readings = Object.hasOwn(input ?? {}, 'J1') ? input : outputs;
  if (![readings?.J1, readings?.J2, readings?.J3].every(Number.isFinite)) return driveWheels(gamepad);
  const sensJ1 = readNum(readings, 'J1', -45.4);
  const sensJ2 = readNum(readings, 'J2', 165);
  const sensJ3 = readNum(readings, 'J3', 60.5);

  if (cmdJ1 == null) {
    cmdJ1 = sensJ1;
    cmdJ2 = sensJ2;
    cmdJ3 = sensJ3;
  }

  if (mode === 'neutral') {
    const moving = lastSensJ1 != null
      && (Math.abs(sensJ1 - lastSensJ1) > SETTLED_DEG || Math.abs(sensJ2 - lastSensJ2) > SETTLED_DEG);
    const away = Math.abs(sensJ1 - cmdJ1) > ADOPT_MEASURED_DEG || Math.abs(sensJ2 - cmdJ2) > ADOPT_MEASURED_DEG;
    if (away) adopting = true;
    if (adopting) {
      cmdJ1 = sensJ1;
      cmdJ2 = sensJ2;
      if (!moving && !away) adopting = false;
    }
  }
  const moved = Math.max(Math.abs(sensJ1 - (lastSensJ1 ?? sensJ1)), Math.abs(sensJ2 - (lastSensJ2 ?? sensJ2)));
  lastSensJ1 = sensJ1;
  lastSensJ2 = sensJ2;

  const { height: curH, forward: curF } = stanceFromJointsDeg(cmdJ1, cmdJ2);
  if (Number.isFinite(ui?.height) && Number.isFinite(ui?.forward)) {
    const heightChanged = previousUi && ui.height !== previousUi.height;
    const forwardChanged = previousUi && ui.forward !== previousUi.forward;
    if (heightChanged || forwardChanged) {
      stairStep = null;
      startCommand('ui', heightChanged ? ui.height : (targetHeight ?? curH),
        forwardChanged ? ui.forward : (targetForward ?? curF), curH, curF);
    }
    previousUi = { height: ui.height, forward: ui.forward };
  }

  // Immediate state switching on an action — no settle tolerance or latch lock.
  // A new one, or a Skill Variable, replaces a stair step under way.
  if (Object.hasOwn(STAIR_STEPS, action ?? '')) {
    const [first, ...moves] = STAIR_STEPS[action].moves;
    stairStep = { moves, stuck: 0 };
    startMove(first, curH, curF);
  } else if (Object.hasOwn(MOVES, action ?? '')) {
    stairStep = null;
    startMove(action, curH, curF);
  } else if (stairStep) {
    const behind = Math.max(Math.abs(sensJ1 - cmdJ1), Math.abs(sensJ2 - cmdJ2));
    advanceStairStep({ behind, moved, curH, curF });
  }

  let legMoving = false;
  if (mode !== 'neutral') {
    if (!pathArrived(cmdJ1, cmdJ2, targetHeight, targetForward)) {
      const prevJ1 = cmdJ1;
      const prevJ2 = cmdJ2;
      const planned = pathStepDeg(cmdJ1, cmdJ2, cmdJ3, targetHeight, targetForward);
      cmdJ1 = planned.j1;
      cmdJ2 = planned.j2;
      cmdJ3 = planned.j3;
      legMoving = Math.abs(cmdJ1 - prevJ1) > 1e-4 || Math.abs(cmdJ2 - prevJ2) > 1e-4;
    } else {
      // Arrived: hold J1/J2 and keep foot level on the parallel-body constraint.
      cmdJ3 = planarJ3Deg(cmdJ1, cmdJ2);
    }
  } else {
    // Neutral: hold J1/J2 (see ADOPT_MEASURED_DEG) and keep the foot level.
    cmdJ3 = planarJ3Deg(cmdJ1, cmdJ2);
  }

  const stickActive = Math.abs(gamepad?.lx ?? 0) > 0.05
    || Math.abs(gamepad?.ly ?? 0) > 0.05
    || Math.abs(gamepad?.rx ?? 0) > 0.05;

  const J1 = clamp(cmdJ1, J1_MIN_DEG, J1_MAX_DEG);
  const J2 = clamp(cmdJ2, J2_MIN_DEG, J2_MAX_DEG);
  const { height, forward } = stanceFromJointsDeg(J1, J2);
  const roll = MOVES[mode]?.wheels;
  const rolling = roll && height > WHEEL_ROLL_MIN_HEIGHT_IN + 1e-9 && legMoving;
  // A stair step has the wheels to itself: driving off its foot midway would tip the robot.
  const legRolls = rolling && (stairStep || !stickActive);
  if (legRolls) driven = {};
  const wheels = legRolls ? tankWheels(roll) : driveWheels(stairStep ? null : gamepad);

  return {
    ...wheels,
    J1,
    J2,
    J3: clamp(cmdJ3, J3_MIN_DEG, J3_MAX_DEG),
    height,
    forward,
  };
}

export function update(outputs, input) {
  const readings = Object.hasOwn(input ?? {}, 'J1') ? input : outputs;
  if (!Number.isFinite(readings?.J1) || !Number.isFinite(readings?.J2)) return {};
  const curJ1 = readings.J1;
  const curJ2 = readings.J2;
  const { height, forward } = stanceFromJointsDeg(curJ1, curJ2);
  return { height, forward };
}
