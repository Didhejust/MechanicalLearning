// Pure vehicle-dynamics physics: weight transfer, a steady-state cornering (bicycle) model, and rollover. No DOM.
export const G = 9.81;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const SURFACES = { dry: { name: 'Dry road', mu: 1.0 }, wet: { name: 'Wet road', mu: 0.7 }, snow: { name: 'Snow', mu: 0.3 }, ice: { name: 'Ice', mu: 0.1 } };

// ---- weight transfer ----
/** Static loads in newtons on the front and rear axles. */
export const axleLoadsN = ({ mass, frontPct }) => ({ front: mass * G * (frontPct / 100), rear: mass * G * (1 - frontPct / 100) });
/** Weight moved to the rear (positive) or the front (negative) when accelerating at ax (g, positive = speeding up). */
export const longTransferN = ({ mass, axG, cgHeight, wheelbase }) => (mass * axG * G * cgHeight) / wheelbase;
/** Total weight moved from the inside to the outside wheels in a turn at ay (g). */
export const lateralTransferN = ({ mass, ayG, cgHeight, track }) => (mass * Math.abs(ayG) * G * cgHeight) / track;
/**
 * Load on each tire in newtons. axG positive = accelerating, negative = braking. ayG positive = turning left, so the right tires are on the outside.
 * rollFrontPct is the share of the lateral transfer carried by the front axle (set by the anti-roll bars and springs).
 */
export function wheelLoads({ mass, frontPct, axG = 0, ayG = 0, cgHeight, wheelbase, track, rollFrontPct = 50 }) {
  const s = axleLoadsN({ mass, frontPct }), lt = longTransferN({ mass, axG, cgHeight, wheelbase });
  const front = s.front - lt, rear = s.rear + lt, lat = lateralTransferN({ mass, ayG, cgHeight, track }), latF = lat * (rollFrontPct / 100), latR = lat - latF, dir = ayG >= 0 ? 1 : -1;
  const raw = { fl: front / 2 - dir * latF, fr: front / 2 + dir * latF, rl: rear / 2 - dir * latR, rr: rear / 2 + dir * latR };
  const loads = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, Math.max(0, v)]));
  const lifted = Object.entries(raw).filter(([, v]) => v <= 0).map(([k]) => k);
  return { ...loads, front, rear, lifted, totalLateralN: lat, longN: lt };
}
/** Static stability factor: track divided by twice the centre of gravity height. It equals the lateral g at which a rigid vehicle begins to tip. */
export const ssf = (cgHeight, track) => track / (2 * cgHeight);
export function stabilityBand(f) {
  if (f >= 1.5) return { id: 'high', label: 'Very stable: low and wide' };
  if (f >= 1.3) return { id: 'good', label: 'Stable for normal driving' };
  if (f >= 1.15) return { id: 'moderate', label: 'Moderate: tall for its width, so sudden moves matter' };
  return { id: 'low', label: 'Tall and narrow: the highest risk of tipping' };
}
/** Centre of gravity height after adding a load (for example on a roof rack). */
export const cgWithLoad = ({ mass, cgHeight, loadKg, loadHeight }) => (mass * cgHeight + loadKg * loadHeight) / (mass + loadKg);

// ---- steady-state cornering: the bicycle model ----
const C0 = 15, W_REF = 4000;
/** Cornering stiffness of an axle in N per radian. It grows slower than the load (load sensitivity). */
export const axleStiffness = (loadN, gripFactor = 1) => gripFactor * C0 * Math.pow(W_REF, 0.2) * Math.pow(Math.max(loadN, 1), 0.8);
/**
 * Steady-state cornering at speed V (km/h) on a path of intended radius R (m).
 * grip factors scale each axle's tires (worn tires or low pressure on one end change the balance).
 */
export function cornering({ mass, frontPct, wheelbase, speedKmh, radiusM, mu, axG = 0, cgHeight = 0.55, frontGrip = 1, rearGrip = 1 }) {
  const v = speedKmh / 3.6, ay = (v * v) / radiusM, ayG = ay / G, s = axleLoadsN({ mass, frontPct }), lt = longTransferN({ mass, axG, cgHeight, wheelbase });
  const wf = s.front - lt, wr = s.rear + lt, caf = axleStiffness(wf, frontGrip), car = axleStiffness(wr, rearGrip);
  const K = s.front / caf - s.rear / car; // understeer gradient, radians per g (static axle loads)
  const neutralRad = wheelbase / radiusM, steerRad = neutralRad + K * ayG;
  const capF = mu * frontGrip * wf, capR = mu * rearGrip * wr, needF = (s.front / G) * ay, needR = (s.rear / G) * ay;
  const useF = needF / capF, useR = needR / capR, used = Math.max(useF, useR);
  // When the tires let go, the axle with the larger slip angle goes first: the front for an understeerer, the rear for an oversteerer.
  const state = used > 1 ? (K > 0 ? 'plow' : 'slide') : used > 0.85 ? 'limit' : 'grip';
  return { ayG, K, Kdeg: (K * 180) / Math.PI, neutralDeg: (neutralRad * 180) / Math.PI, steerDeg: (steerRad * 180) / Math.PI, character: character(K), useF, useR, state, frontLoadN: wf, rearLoadN: wr,
    pathRadiusM: neutralRad > 0 ? (wheelbase + (K * v * v) / G) / neutralRad : radiusM };
}
export function character(K) {
  const deg = (K * 180) / Math.PI;
  if (deg > 0.3) return { id: 'under', label: 'Understeer: it needs more steering as the speed rises' };
  if (deg < -0.3) return { id: 'over', label: 'Oversteer: it needs less steering as the speed rises' };
  return { id: 'neutral', label: 'Close to neutral' };
}
/** Speed (km/h) at which an understeering car needs double the neutral steering angle. Returns Infinity when it does not understeer. */
export const characteristicSpeedKmh = (K, wheelbase) => (K > 1e-9 ? Math.sqrt((wheelbase * G) / K) * 3.6 : Infinity);
/** Speed (km/h) above which an oversteering car becomes unstable. Returns Infinity when it does not oversteer. */
export const criticalSpeedKmh = (K, wheelbase) => (K < -1e-9 ? Math.sqrt((-wheelbase * G) / K) * 3.6 : Infinity);

// ---- rollover and sliding ----
export const ROLL_GRADIENT_DEG_PER_G = { car: 4, tall: 7 };
/** What happens when a vehicle corners at a speed and radius. Without ESC it slides if the road lets go first and tips if it can grip more than it can stay upright for. */
export function cornerOutcome({ speedKmh, radiusM, mu, cgHeight, track, esc = false }) {
  const v = speedKmh / 3.6, ayG = (v * v) / radiusM / G, slide = mu, tip = ssf(cgHeight, track), limit = Math.min(slide, tip), first = slide <= tip ? 'slide' : 'tip';
  let outcome = ayG < limit * 0.95 ? 'stable' : first, speedUsed = speedKmh, ayUsed = ayG;
  if (esc && ayG >= limit * 0.9) { const capG = limit * 0.9; ayUsed = Math.min(ayG, capG); speedUsed = Math.sqrt(capG * G * radiusM) * 3.6; if (ayG < limit) outcome = 'stable'; else outcome = 'esc'; }
  return { ayG, slideG: slide, tipG: tip, first, outcome, speedUsedKmh: Math.min(speedUsed, speedKmh), ayUsedG: ayUsed };
}
export const rollAngleDeg = (ayG, cgHeight) => ayG * (cgHeight > 0.7 ? ROLL_GRADIENT_DEG_PER_G.tall : ROLL_GRADIENT_DEG_PER_G.car);
/** Fastest speed (km/h) through a turn before the vehicle either slides or tips. */
export const maxCornerSpeedKmh = ({ radiusM, mu, cgHeight, track }) => Math.sqrt(Math.min(mu, ssf(cgHeight, track)) * G * radiusM) * 3.6;
