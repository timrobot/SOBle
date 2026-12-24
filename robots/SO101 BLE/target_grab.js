/**
 * Target grab — moves the SO101's claw onto a target mate connector, closes
 * it on what is there, lifts it and opens it again: four actions.
 *
 * Grab target's dialog asks for the claw's mate connector and the target's. Then:
 *   1. Yaw: the shoulder pan turns the arm at the target. Out of its range,
 *      there is no solution.
 *   2. Pitch: the angle the claw comes in at, 90° from straight above, 0°
 *      level, down to -45° from below. It is the target's Z axis (which way
 *      the surface faces), or with "Ideal" the pitch that keeps the joints
 *      farthest from their limits: a sweep of the range, then an 8-round
 *      three-point search around the best one.
 *   3. Roll: the jaws close along the target's X axis.
 * `solve` is all of it: the joints, or why there are none.
 *
 * The claw first stops 8 cm short of the target, already at its pitch and
 * roll, then goes straight in. The stop and the way in must be in reach too,
 * and "Ideal" picks the pitch with the most room on all of it.
 *
 * The move goes like Monopod's lift and lunge: the
 * inverse Jacobian of a straight claw path gives the joint rates, scaled so
 * the fastest joint runs at the arm speed. Nothing here knows about obstacles.
 *
 * Grab pushes the jaw closed with a steady torque, also after it ended and
 * while the arm moves, until Release opens it.
 */

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

/** The arm from scene.xml: each joint's body in its parent's frame (quat w x y z). Every joint turns about its body's z. */
export const JOINTS = [
  { name: 'shoulder_pan', pos: [0.0388353, 0, 0.0624], quat: [0, 0, -1, 0], range: [-1.91986, 1.91986] },
  { name: 'shoulder_lift', pos: [-0.0303992, -0.0182778, -0.0542], quat: [0.5, -0.5, -0.5, -0.5], range: [-1.74533, 1.74533] },
  { name: 'elbow_flex', pos: [-0.11257, -0.028, 0], quat: [Math.SQRT1_2, 0, 0, Math.SQRT1_2], range: [-1.69, 1.69] },
  { name: 'wrist_flex', pos: [-0.1349, 0.0052, 0], quat: [Math.SQRT1_2, 0, 0, -Math.SQRT1_2], range: [-1.65806, 1.65806] },
  { name: 'wrist_roll', pos: [0, -0.0611, 0.0181], quat: [0.0172091, -0.0172091, 0.706897, 0.706897], range: [-2.74385, 2.84121] },
];
/** The part that carries the claw. Its -z points out of the claw, and the jaws close along its x. */
const CLAW_PART = 'leader/gripper';

const PITCH_MIN = -45;
const PITCH_MAX = 90;
const PITCH_SWEEP = 15;
const SEARCH_ROUNDS = 8;
/** The claw first stops this far (m) short of the target, then goes straight in. For a can (radius 33 mm) that is 47 mm clear of it. */
const APPROACH = 0.08;
/** The way in is checked at this many points. */
const APPROACH_CHECKS = 4;
/** No joint turns more than this (rad) between two of them, unless the arm would have to flip over. */
const FLIP = 45 * RAD;
/** An elbow straighter than this (the sine of its bend) cannot keep the claw on a straight path. */
const STRAIGHT_ELBOW = 0.05;
const FROM_MATE = 'From the mate';
const IDEAL = 'Ideal';
const TURNED = 'Turned 90°';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const add = (a, b) => a.map((v, i) => v + b[i]);
const sub = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const wrap = (angle) => angle - 2 * Math.PI * Math.round(angle / (2 * Math.PI));

/** `v` turned by a unit quaternion (w x y z). */
function turn([w, ...u], v) {
  const t = cross(u, v).map((c) => 2 * c);
  return add(add(v, t.map((c) => w * c)), cross(u, t));
}

/** `v` turned by `angle` about the unit `axis`. */
function about(axis, angle, v) {
  return turn([Math.cos(angle / 2), ...axis.map((c) => c * Math.sin(angle / 2))], v);
}

/** Joint frames in the robot's frame at joint angles `q` (rad): each one's origin, axis, and a map from its body's directions. */
function forward(q) {
  let origin = [0, 0, 0];
  let toRobot = (v) => v;
  return JOINTS.map(({ pos, quat }, i) => {
    const parent = toRobot;
    origin = add(origin, parent(pos));
    toRobot = (v) => parent(turn(quat, about([0, 0, 1], q[i], v)));
    return { origin, axis: toRobot([0, 0, 1]), direction: toRobot };
  });
}

/** A point of the claw's body in the robot's frame. */
function clawAt(q, point) {
  const claw = forward(q).at(-1);
  return add(claw.origin, claw.direction(point));
}

const UP = [0, 0, 1];
/** Turning about +y lowers a direction in the arm's plane; about -y raises it. */
const RAISE = [0, -1, 0];

/**
 * The arm at zero angles, where its plane is x (outward) and z (up). `sign`:
 * which way each joint turns against the plane's angles. A link's `rise` is
 * its angle above level there. The claw points along x.
 */
const ARM = (() => {
  const [pan, lift, elbow, wrist, roll] = forward([0, 0, 0, 0, 0]);
  const link = (from, to) => {
    const [x, , z] = sub(to.origin, from.origin);
    return { length: Math.hypot(x, z), rise: Math.atan2(z, x) };
  };
  const out = roll.direction([0, 0, -1]);
  return {
    pan: pan.origin,
    lift: sub(lift.origin, pan.origin),
    wrist: wrist.origin,
    upper: link(lift, elbow),
    fore: link(elbow, wrist),
    clawRise: Math.atan2(out[2], out[0]),
    jaws: roll.direction([1, 0, 0]),
    sign: [Math.sign(pan.axis[2]), ...[lift, elbow, wrist].map(({ axis }) => Math.sign(dot(axis, RAISE))), Math.sign(dot(roll.axis, out))],
    out,
  };
})();

/** The plane angles above level of the upper arm, forearm and claw. */
function rises(q) {
  const upper = ARM.sign[1] * q[1];
  const fore = upper + ARM.sign[2] * q[2];
  return [ARM.upper.rise + upper, ARM.fore.rise + fore, ARM.clawRise + fore + ARM.sign[3] * q[3]];
}

/** The angle above level a direction points at. */
const elevation = (v) => Math.asin(clamp(v[2], -1, 1));

/**
 * The jaws' closing direction for a claw coming in at `pitch` on `heading`:
 * the target's X axis, carried along as its Z axis is turned to face the claw.
 */
function jawDirection(target, heading, pitch) {
  const flat = Math.hypot(target.z[0], target.z[1]);
  const face = flat > 1e-3 ? heading + Math.PI - Math.atan2(target.z[1], target.z[0]) : 0;
  const faced = about(UP, face, target.x);
  // Raises what faces the arm, as `pitch` counts.
  const axis = [-Math.sin(heading), Math.cos(heading), 0];
  return about(axis, pitch - elevation(target.z), faced);
}

/** How far `q` is inside its joints' limits: 1 in the middle, 0 at a limit, negative past one. */
const room = (q) => Math.min(...JOINTS.map(({ range: [lo, hi] }, i) => (2 * Math.min(q[i] - lo, hi - q[i])) / (hi - lo)));

const spread = (q, from) => Math.max(...q.map((v, i) => Math.abs(v - from[i])));

/**
 * The joints that put the claw's `point` on the target at `pitch`, with how
 * much room they leave (negative: out of reach or past a limit). Of several
 * ways, the one with room that is nearest to the joints now.
 */
function reach(target, point, pitch, from) {
  const at = sub(target.pos, ARM.pan);
  const ways = [0, Math.PI].map((flip) => {
    let heading = Math.atan2(at[1], at[0]);
    let roll = 0;
    let wrist;
    // The claw's point is a little off the roll axis, so heading and roll depend on each other: this settles in a few rounds.
    for (let i = 0; i < 12; i += 1) {
      const lay = (v) => about(UP, heading, about(RAISE, -pitch - ARM.clawRise, v));
      const lift = (v) => about(RAISE, pitch + ARM.clawRise, about(UP, -heading, v));
      const jaws = lift(jawDirection(target, heading, pitch));
      const angle = Math.atan2(dot(ARM.out, cross(ARM.jaws, jaws)), dot(ARM.jaws, jaws));
      roll = wrap(ARM.sign[4] * angle + flip);
      const claw = clawAt([0, 0, 0, 0, roll], point);
      wrist = sub(at, lay(sub(claw, ARM.wrist)));
      const flat = Math.hypot(at[0], at[1]);
      heading = Math.atan2(at[1], at[0]) - Math.asin(clamp((claw[1] - ARM.pan[1]) / Math.max(flat, 1e-9), -1, 1));
    }
    const x = wrist[0] * Math.cos(heading) + wrist[1] * Math.sin(heading) - ARM.lift[0];
    const z = wrist[2] - ARM.lift[2];
    const { upper: { length: a }, fore: { length: b } } = ARM;
    const far = Math.hypot(x, z);
    const slack = Math.min(a + b - far, far - Math.abs(a - b)) / (a + b);
    const corner = Math.acos(clamp((a * a + far * far - b * b) / (2 * a * Math.max(far, 1e-9)), -1, 1));
    return [corner, -corner].map((bend) => {
      const upper = Math.atan2(z, x) + bend;
      const fore = Math.atan2(z - a * Math.sin(upper), x - a * Math.cos(upper));
      const q = [
        ARM.sign[0] * wrap(heading),
        ARM.sign[1] * wrap(upper - ARM.upper.rise),
        ARM.sign[2] * wrap(fore - ARM.fore.rise - (upper - ARM.upper.rise)),
        ARM.sign[3] * wrap(-pitch - ARM.clawRise - (fore - ARM.fore.rise)),
        roll,
      ];
      return { q, room: slack < 0 ? slack : Math.min(room(q), 4 * slack) };
    });
  }).flat();
  const reachable = ways.filter((way) => way.room >= 0);
  if (reachable.length) return reachable.reduce((best, way) => (spread(way.q, from) < spread(best.q, from) ? way : best));
  return ways.reduce((best, way) => (way.room > best.room ? way : best));
}

/**
 * `reach`, with the straight way in to it: `approach` are the joints
 * `APPROACH` short of the target, and `wayIn` the least room on the way from
 * there (negative: some of it is out of reach).
 */
function reachIn(target, point, pitch, from) {
  const there = reach(target, point, pitch, from);
  const out = forward(there.q).at(-1).direction([0, 0, -1]);
  let { q } = there;
  let wayIn = Infinity;
  for (let i = 0; i <= APPROACH_CHECKS; i += 1) {
    const pos = sub(target.pos, out.map((v) => (v * APPROACH * i) / APPROACH_CHECKS));
    const next = reach({ ...target, pos }, point, pitch, q);
    const [upper, fore] = rises(next.q);
    const straight = Math.abs(Math.sin(fore - upper)) - STRAIGHT_ELBOW;
    wayIn = Math.min(wayIn, next.room, straight, spread(next.q, q) > FLIP ? -1 : Infinity);
    ({ q } = next);
  }
  return { ...there, approach: q, wayIn };
}

/** The pitch with the most room: a sweep, then a three-point search that halves the span each round. */
function idealPitch(roomAt) {
  let best = PITCH_MIN;
  let most = -Infinity;
  const consider = (pitch) => {
    const here = roomAt(pitch * RAD);
    if (here > most) [best, most] = [pitch, here];
  };
  for (let pitch = PITCH_MIN; pitch <= PITCH_MAX; pitch += PITCH_SWEEP) consider(pitch);
  for (let i = 0, half = PITCH_SWEEP / 2; i < SEARCH_ROUNDS; i += 1, half /= 2) {
    const middle = best;
    for (const side of [middle - half, middle + half]) consider(clamp(side, PITCH_MIN, PITCH_MAX));
  }
  return best * RAD;
}

/** The inputs as the solver uses them, or `{ problem }`. */
function readInputs(inputs) {
  const { claw, target, pitch, roll } = inputs;
  if (claw.instance !== CLAW_PART) return { problem: 'Pick the claw on the robot' };
  const z = turn(target.quat, [0, 0, 1]);
  const x = turn(target.quat, roll === TURNED ? [0, 1, 0] : [1, 0, 0]);
  return { point: claw.local.pos, target: { pos: target.pos, x, z }, ideal: pitch === IDEAL };
}

/**
 * How to put the claw on the target, starting from the joint angles `from`
 * (rad): the angles short of it, where it goes straight in from
 * (`approach`), the angles there (`joints`) and the `pitch` (°). Or
 * `{ problem }`: the target, the stop short of it or the way between is out
 * of reach.
 */
export function solve(inputs, from) {
  const { problem, point, target, ideal } = readInputs(inputs);
  if (problem) return { problem };
  const pitch = ideal ? idealPitch((angle) => {
    const { room: there, wayIn } = reachIn(target, point, angle, from);
    // Where it cannot get in at all, the pitch that at least reaches the target tells what is wrong.
    return there < 0 ? there - 10 : Math.min(there, wayIn);
  }) : elevation(target.z);
  const shown = Math.round(pitch * DEG);
  if (!ideal && (pitch < PITCH_MIN * RAD - 1e-6)) return { problem: `The target faces down too steeply (${shown}°). Try pitch Ideal` };
  const { q: joints, room: there, approach, wayIn } = reachIn(target, point, pitch, from);
  if (there < 0) {
    if (Math.abs(joints[0]) > JOINTS[0].range[1]) return { problem: 'The arm cannot turn that far around' };
    return { problem: ideal ? 'Out of reach at every angle' : `Out of reach at ${shown}°. Try pitch Ideal, or move closer` };
  }
  if (wayIn < 0) return { problem: ideal ? 'No room to come straight in at any angle' : `No room to come straight in at ${shown}°. Try pitch Ideal` };
  return { approach, joints, pitch: pitch * DEG };
}

/**
 * Joint rates (rad/s) of a straight claw path to `goal`, by the arm's
 * inverse Jacobian, up to scale. In the arm's plane the claw's velocity is
 * the sum of each link's turning; pan and roll have axes of their own. Null
 * where the elbow is straight and the Jacobian has no inverse.
 */
function jacobianRates(q, goal, point) {
  const plane = (angles) => {
    const [x, , z] = clawAt([0, ...angles.slice(1)], point);
    return [x, z];
  };
  const [upper, fore, claw] = rises(q);
  const [x, z] = plane(q);
  const [goalX, goalZ] = plane(goal);
  const clawRate = rises(goal)[2] - claw;
  const { origin } = forward([0, ...q.slice(1)])[3];
  // The wrist's velocity: the claw's, less what the claw's own turning adds.
  const vx = goalX - x + clawRate * (z - origin[2]);
  const vz = goalZ - z - clawRate * (x - origin[0]);
  const { upper: { length: a }, fore: { length: b } } = ARM;
  const det = a * b * Math.sin(fore - upper);
  if (Math.abs(det) < STRAIGHT_ELBOW * a * b) return null;
  const upperRate = (b * (vx * Math.cos(fore) + vz * Math.sin(fore))) / det;
  const foreRate = -(a * (vx * Math.cos(upper) + vz * Math.sin(upper))) / det;
  return [
    goal[0] - q[0],
    ARM.sign[1] * upperRate,
    ARM.sign[2] * (foreRate - upperRate),
    ARM.sign[3] * (clawRate - foreRate),
    goal[4] - q[4],
  ];
}

const readJoints = (joints) => {
  const q = JOINTS.map(({ name }) => (Number.isFinite(joints[name]) ? joints[name] * RAD : NaN));
  return q.every(Number.isFinite) ? q : null;
};

/** The arm's own weight pulls its joints up to this far (°) off their commands. */
const SAG_DEG = 6;
/** A joint that moved less than this (°) since the last tick stands still. */
const STILL_DEG = 0.2;
/** A move gives up after its joints stand still this many ticks short of their commands (disabled, blocked). */
const STUCK_TICKS = 20;
/** How far (m) Lift raises the claw. */
const LIFT = 0.1;
/** The claw's point Lift keeps on a straight line: the middle of what it holds. */
const HELD = [0.0271, 0, -0.0981];
/** The jaw (°): closed, and as wide as Release opens it. */
const JAW_CLOSED = -10;
const JAW_OPEN = 90;
/** What Grab pushes the jaw closed with (N·m). */
const GRIP_TORQUE = 0.4;
/** The jaw has met something once it stands still this many ticks. */
const GRIPPED_TICKS = 5;
/** Jacobian steps in a tick: at 50 rpm a joint turns 30° in one, too far for a straight path in a single step. */
const STEPS = 10;

/** The joint changes (rad) of one step, the fastest joint turning `most`. `path.straight` clears where the claw's path cannot stay straight. */
function changeToward(path, q, most) {
  const scaled = (rates, peak) => rates.map((rate) => rate * Math.min(1, most / peak));
  const left = sub(path.goal, q);
  const far = spread(path.goal, q);
  if (path.straight && far > most) {
    const rates = jacobianRates(q, path.goal, path.point);
    const peak = rates ? Math.max(...rates.map(Math.abs)) : 0;
    // A shorter path than a step, with joints still far off, has ended early.
    if (peak > most && room(add(q, scaled(rates, peak))) >= Math.min(0, room(q))) return scaled(rates, peak);
    path.straight = false;
  }
  return scaled(left, Math.max(far, 1e-12));
}

/**
 * Moves the claw's `point` to the joints `goal` along a straight path, and
 * ends once the measured arm is there and still. A path that meets a joint
 * limit or a straight elbow goes on joint by joint, which always arrives.
 */
function* moveClaw(robot, goal, point) {
  const most = perTick(robot.variables);
  const path = { goal, point, straight: true };
  let last = readJoints(robot.readings);
  let stuck = 0;
  for (;;) {
    const q = readJoints(robot.commands);
    const measured = readJoints(robot.readings) ?? q;
    const still = spread(measured, last ?? measured) * DEG <= STILL_DEG;
    const behind = spread(measured, q) * DEG > SAG_DEG;
    last = measured;
    const arrived = spread(goal, q) < 1e-9;
    if (arrived && !behind && still) return;
    stuck = behind && still ? stuck + 1 : 0;
    if (stuck > STUCK_TICKS) throw new Error('the arm did not follow');
    let next = q;
    for (let i = 0; i < STEPS && !arrived; i += 1) next = add(next, changeToward(path, next, most / STEPS));
    yield Object.fromEntries(JOINTS.map(({ name }, i) => [name, next[i] * DEG]));
  }
}

/** The most (rad) a joint turns in a tick at `arm_speed`. */
const perTick = ({ arm_speed: rpm }) => ((Number.isFinite(rpm) ? rpm : 15) * 2 * Math.PI) / 60 * 0.1;

/** The joints with the claw `LIFT` higher, at the pitch and roll it has at `q`; or `{ problem }`. */
function lifted(q) {
  const { direction } = forward(q).at(-1);
  const [x, y, z] = clawAt(q, HELD);
  const facing = direction([0, 0, 1]);
  const { q: joints, room: there } = reach({ pos: [x, y, z + LIFT], x: direction([1, 0, 0]), z: facing }, HELD, elevation(facing), q);
  return there < 0 || spread(joints, q) > 2 * FLIP ? { problem: 'The arm cannot reach any higher from here' } : { joints };
}

/** Pushes the jaw closed until it stands still. The push goes on after that. */
function* closeJaw(robot) {
  for (let last = robot.readings.gripper, still = 0; still < GRIPPED_TICKS;) {
    yield { gripper: { toward: JAW_CLOSED, torque: GRIP_TORQUE } };
    const { gripper } = robot.readings;
    still = Math.abs(gripper - last) <= STILL_DEG ? still + 1 : 0;
    last = gripper;
  }
  if (robot.readings.gripper < JAW_CLOSED + 2) throw new Error('there is nothing between the jaws');
}

/** Opens the jaw at the arm speed, from where it is. */
function* openJaw(robot) {
  let goal = robot.readings.gripper;
  for (let late = 0; Math.abs(robot.readings.gripper - JAW_OPEN) > SAG_DEG || goal !== JAW_OPEN;) {
    const most = perTick(robot.variables) * DEG;
    if (goal === JAW_OPEN && (late += 1) > STUCK_TICKS) throw new Error('the claw did not open');
    goal += clamp(JAW_OPEN - goal, -most, most);
    yield { gripper: goal };
  }
}

const jawIsRead = ({ readings }) => Number.isFinite(readings.gripper) || { problem: 'No claw reading yet' };

export default {
  sag: SAG_DEG,

  actions: {
    grab_target: {
      name: 'Grab target',
      description: 'Move the claw to a mate connector you pick.',
      icon: 'M 12 21 L 12 14 M 7 14 L 17 14 M 7 14 L 4 8 L 8 3 M 17 14 L 20 8 L 16 3 M 11 7 L 13 7 M 12 6 L 12 8',
      inputs: {
        claw: { pick: 'connector', from: 'robot', label: 'SO101 mate connector' },
        target: { pick: 'connector', from: 'scene', label: 'Target mate connector' },
        pitch: { label: 'Pitch', options: [FROM_MATE, IDEAL] },
        roll: { label: 'Roll', options: [FROM_MATE, TURNED] },
      },
      check({ commands }, _scene, inputs) {
        const from = readJoints(commands);
        return from ? solve(inputs, from) : { problem: 'No arm readings yet' };
      },
      *run(robot, _scene, { claw }, { approach, joints }) {
        yield* moveClaw(robot, approach, claw.local.pos);
        yield* moveClaw(robot, joints, claw.local.pos);
      },
    },
    grab: {
      name: 'Grab',
      description: 'Close the claw and keep pushing at 0.4 N·m until Release.',
      icon: 'M 12 21 L 12 15 M 8 15 L 16 15 M 8 15 L 6 9 L 9 4 M 16 15 L 18 9 L 15 4 M 1 8 L 4 8 M 23 8 L 20 8 M 10 8 L 14 8 L 14 12 L 10 12 Z',
      check: jawIsRead,
      run: closeJaw,
    },
    lift: {
      name: 'Lift',
      description: 'Raise the claw straight up, with what it holds.',
      icon: 'M 12 21 L 12 4 M 6 10 L 12 4 L 18 10 M 5 21 L 19 21',
      check({ commands }) {
        const from = readJoints(commands);
        return from ? lifted(from) : { problem: 'No arm readings yet' };
      },
      *run(robot, _scene, _inputs, { joints }) {
        yield* moveClaw(robot, joints, HELD);
      },
    },
    release: {
      name: 'Release',
      description: 'Open the claw.',
      icon: 'M 12 21 L 12 15 M 7 15 L 17 15 M 7 15 L 4 9 L 5 3 M 17 15 L 20 9 L 19 3 M 10 8 L 14 8 L 14 12 L 10 12 Z',
      check: jawIsRead,
      run: openJaw,
    },
  },
};
