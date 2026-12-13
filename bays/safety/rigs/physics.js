// Pure safety-systems physics: crash energy and ride-down, restraint timing, collision avoidance and stability-control yaw. No DOM.
export const G = 9.81;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const kmhToMs = (v) => v / 3.6;

// ---- crash energy and crumple zones ----
/** Kinetic energy in kJ of a vehicle of massKg at speedKmh. */
export const kineticEnergyKj = (massKg, speedKmh) => (0.5 * massKg * kmhToMs(speedKmh) ** 2) / 1000;
/** Average deceleration of the vehicle in g, stopping over the crumple distance (m) from speedKmh. */
export const crashDecelG = (speedKmh, crumpleM) => kmhToMs(speedKmh) ** 2 / (2 * crumpleM) / G;
/** How long the crash lasts in milliseconds at constant deceleration: 2d ÷ v. */
export const crashDurationMs = (speedKmh, crumpleM) => ((2 * crumpleM) / kmhToMs(speedKmh)) * 1000;
/** Average force on the vehicle in kN. */
export const crashForceKn = (massKg, speedKmh, crumpleM) => (massKg * crashDecelG(speedKmh, crumpleM) * G) / 1000;
/** The height (m) you would have to fall from to hit the ground at this speed. */
export const equivalentFallM = (speedKmh) => kmhToMs(speedKmh) ** 2 / (2 * G);
/** Crumple distance needed to keep the average deceleration at a target g. */
export const crumpleForDecelM = (speedKmh, targetG) => kmhToMs(speedKmh) ** 2 / (2 * targetG * G);

// ---- the occupant: ride-down distance sets the peak deceleration ----
export const RESTRAINTS = {
  none: 'No seatbelt',
  belt: 'Seatbelt',
  belt_pre: 'Seatbelt with pretensioner and load limiter',
  belt_pre_bag: 'Seatbelt, pretensioner, load limiter and airbag',
  bag_only: 'Airbag only (no seatbelt)',
};
/**
 * Distance (m) over which the occupant is brought to rest, relative to the ground.
 * A belted occupant is coupled to the car and shares most of the crumple zone, plus the stretch and the forward travel of the torso.
 * An unbelted occupant keeps going until hitting the interior, which gives a very short stopping distance.
 */
export function occupantStopM({ crumpleM, restraint }) {
  switch (restraint) {
    case 'belt': return 0.7 * crumpleM + 0.15;
    case 'belt_pre': return 0.7 * crumpleM + 0.15 + 0.05;
    case 'belt_pre_bag': return 0.7 * crumpleM + 0.15 + 0.05 + 0.08;
    case 'bag_only': return 0.04 + 0.1;
    default: return 0.04;
  }
}
export const occupantPeakG = ({ speedKmh, crumpleM, restraint }) => kmhToMs(speedKmh) ** 2 / (2 * occupantStopM({ crumpleM, restraint })) / G;
/** A rough guide only: duration, body part and restraint all matter in real injuries. */
export function injuryBand(g) {
  if (g < 25) return { id: 'low', label: 'Usually survivable with minor injuries' };
  if (g < 45) return { id: 'moderate', label: 'Serious injuries are likely' };
  if (g < 80) return { id: 'severe', label: 'Life-threatening injuries are likely' };
  return { id: 'fatal', label: 'Very unlikely to be survivable' };
}

// ---- restraint timing and head travel ----
export const SENSOR_MS = 15, PRETENSIONER_MS = 20, AIRBAG_FULL_MS = 40;
export const DASH_DISTANCE_M = 0.35;
/** How far the head moves forward relative to the car after t milliseconds. */
export function headTravelM({ speedKmh, crumpleM, restraint, tMs }) {
  const a = crashDecelG(speedKmh, crumpleM) * G, t = tMs / 1000, free = 0.5 * a * t * t;
  const stopT = (kmhToMs(speedKmh) / a) * 1000;
  const limit = { none: Infinity, belt: 0.3, belt_pre: 0.2, belt_pre_bag: 0.2, bag_only: Infinity }[restraint];
  return Math.min(free, limit, t > stopT / 1000 ? free : free);
}
/** Does the head strike the interior (dash, wheel or windshield)? */
export function headStrike({ speedKmh, crumpleM, restraint }) {
  const stopMs = crashDurationMs(speedKmh, crumpleM);
  const travel = headTravelM({ speedKmh, crumpleM, restraint, tMs: stopMs });
  const cushion = restraint === 'belt_pre_bag' || restraint === 'bag_only' ? 0.12 : 0;
  return travel + (restraint === 'belt' ? 0.1 : 0) > DASH_DISTANCE_M + cushion;
}

// ---- collision avoidance ----
/** Time to collision in seconds: the gap divided by how fast it is closing. */
export const ttcS = (gapM, closingMs) => (closingMs > 0 ? gapM / closingMs : Infinity);
export const brakingDistanceM = (speedMs, decel = 8) => (speedMs * speedMs) / (2 * decel);
export const REACTION_S = 1.5, AEB_TTC_S = 1.5, AEB_LATENCY_S = 0.15, FULL_DECEL = 8;
export const DETECTION_M = { clear: 120, rain: 80, fog: 40 };
/**
 * Drive toward a target (stopped, or moving at targetKmh) starting `gapM` away. The driver brakes after the reaction time.
 * Automatic emergency braking (if on) brakes when the time to collision falls below the threshold and the target is within the sensor range.
 * Returns whether there is a collision and the closing speed at impact.
 */
export function collisionRun({ speedKmh, gapM, targetKmh = 0, reactionS = REACTION_S, decel = FULL_DECEL, aeb = false, detection = 'clear', lensDirty = false }) {
  const v0 = kmhToMs(speedKmh), vt = kmhToMs(targetKmh), range = DETECTION_M[detection] * (lensDirty ? 0.5 : 1), dt = 0.001;
  let t = 0, v = v0, gap = gapM, brakeAt = reactionS, aebAt = Infinity, braking = false;
  while (t < 60) {
    const closing = v - vt;
    if (aeb && aebAt === Infinity && gap <= range && ttcS(gap, closing) <= AEB_TTC_S) aebAt = t + AEB_LATENCY_S;
    if (!braking && (t >= brakeAt || t >= aebAt)) braking = true;
    if (braking) v = Math.max(0, v - decel * dt);
    gap -= (v - vt) * dt; t += dt;
    if (gap <= 0) return { collision: true, impactKmh: Math.max(0, (v - vt) * 3.6), brakeStartS: Math.min(brakeAt, aebAt), byAeb: aebAt < brakeAt, timeS: t };
    if (v <= vt + 1e-9) break;
  }
  return { collision: false, impactKmh: 0, brakeStartS: Math.min(brakeAt, aebAt), byAeb: aebAt < brakeAt, gapLeftM: gap, timeS: t };
}

// ---- stability control (yaw) ----
/** Yaw rate in degrees per second that the driver is asking for: v × steering angle ÷ wheelbase (neutral steering). */
export const intendedYawDegS = ({ speedKmh, steerDeg, wheelbase = 2.7 }) => ((kmhToMs(speedKmh) * (steerDeg * Math.PI / 180)) / wheelbase) * 180 / Math.PI;
/** Yaw rate the car actually achieves: reduced by understeer, and capped by the grip (ay ≤ μ g). */
export function actualYawDegS({ speedKmh, steerDeg, wheelbase = 2.7, understeerK = 0.02, mu = 1 }) {
  const v = kmhToMs(speedKmh), delta = steerDeg * Math.PI / 180, raw = (v * delta) / (wheelbase + (understeerK * v * v) / G), cap = (mu * G) / Math.max(v, 0.1);
  return (Math.sign(raw) * Math.min(Math.abs(raw), cap) * 180) / Math.PI;
}
export const ESC_THRESHOLD_DEGS = 4;
/** Compare the yaw rate the driver wants with the one the car has, and say what stability control would do. */
export function escDecision({ speedKmh, steerDeg, wheelbase = 2.7, understeerK = 0.02, mu = 1 }) {
  const want = intendedYawDegS({ speedKmh, steerDeg, wheelbase }), have = actualYawDegS({ speedKmh, steerDeg, wheelbase, understeerK, mu }), error = want - have;
  if (Math.abs(error) < ESC_THRESHOLD_DEGS) return { state: 'ok', want, have, error, label: 'The car is doing what the driver asks: no action' };
  if (Math.abs(have) < Math.abs(want)) return { state: 'under', want, have, error, label: 'The car is turning less than asked (understeer): brake the inside rear wheel to help it turn in, and reduce the power' };
  return { state: 'over', want, have, error, label: 'The car is turning more than asked (oversteer): brake the outside front wheel to straighten it, and reduce the power' };
}
/** Speed (km/h) at which a corner of the given radius reaches the grip limit. */
export const limitSpeedKmh = (radiusM, mu) => Math.sqrt(mu * G * radiusM) * 3.6;
