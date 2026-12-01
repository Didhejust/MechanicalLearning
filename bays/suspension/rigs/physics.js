// Pure suspension and steering calculations (no DOM). SI units unless noted. Simplified teaching models.
export const G = 9.80665;

// ---------- Springs, shocks and body motion ----------
export const springForce = (kNPerM, xM) => kNPerM * xM;
/** Static sag: how far the spring compresses just holding the weight. */
export const staticSag = (massKg, kNPerM) => (massKg * G) / kNPerM;
export const naturalFreqRad = (kNPerM, massKg) => Math.sqrt(kNPerM / massKg);
export const naturalFreqHz = (kNPerM, massKg) => naturalFreqRad(kNPerM, massKg) / (2 * Math.PI);
export const criticalDamping = (kNPerM, massKg) => 2 * Math.sqrt(kNPerM * massKg);
export const dampingRatio = (cNsPerM, kNPerM, massKg) => cNsPerM / criticalDamping(kNPerM, massKg);
/** Plain-language label for a damping ratio. */
export function dampingLabel(zeta) {
  if (zeta < 0.15) return 'Bouncy';
  if (zeta < 0.55) return 'Well damped';
  if (zeta < 1.1) return 'Firm';
  return 'Sluggish';
}
/** Percent overshoot of a step response (0 when zeta >= 1). */
export const percentOvershoot = (zeta) => (zeta >= 1 ? 0 : 100 * Math.exp((-Math.PI * zeta) / Math.sqrt(1 - zeta * zeta)));
/** Rough 2% settling time in seconds. */
export const settleTimeS = (zeta, wn) => 4 / (Math.max(zeta, 0.02) * wn);
/** Exact step response of a mass-spring-damper (0..1) at time t, for any damping ratio. */
export function stepResponse(zeta, wn, t) {
  if (t <= 0) return 0;
  if (zeta < 1) {
    const wd = wn * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * wn * t) * (Math.cos(wd * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t));
  }
  if (zeta === 1) return 1 - Math.exp(-wn * t) * (1 + wn * t);
  const s = Math.sqrt(zeta * zeta - 1), r1 = -wn * (zeta - s), r2 = -wn * (zeta + s);
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}
/**
 * Simulate body displacement (m, upward) when the wheel follows a road profile. road(t) gives wheel height in metres.
 * Returns { t: [...], body: [...], road: [...] }.
 */
export function simulate({ massKg, kNPerM, cNsPerM, road, duration = 4, dt = 0.002 }) {
  let x = 0, v = 0, t = 0; const out = { t: [], body: [], road: [] }; const every = Math.round(0.01 / dt);
  for (let i = 0; t <= duration; i++, t = i * dt) {
    const y = road(t), yv = (road(t + dt) - road(t - dt)) / (2 * dt);
    const a = (-kNPerM * (x - y) - cNsPerM * (v - yv)) / massKg;
    v += a * dt; x += v * dt;
    if (i % every === 0) { out.t.push(t); out.body.push(x); out.road.push(y); }
  }
  return out;
}
/** A raised step (curb): rises to height h over rise seconds, starting at t0. Negative h makes a pothole edge. */
export const stepRoad = (h, t0 = 0.2, rise = 0.04) => (t) => (t <= t0 ? 0 : t >= t0 + rise ? h : (h * (t - t0)) / rise);
/** Peak body displacement above the starting position. */
export const peak = (arr) => Math.max(...arr);
/** Time (s) after which the body stays within tol (m) of its final value. */
export function settleTime(out, finalValue, tol) {
  for (let i = out.body.length - 1; i >= 0; i--) if (Math.abs(out.body[i] - finalValue) > tol) return out.t[Math.min(i + 1, out.t.length - 1)];
  return 0;
}

// ---------- Alignment ----------
/** Share of tire wear across the tread (inner, middle, outer), 1 = even wear. */
export function wearProfile(camberDeg, toeDeg) {
  const c = camberDeg * 0.35, extra = 0.5 * Math.abs(toeDeg);
  const clamp = (v) => Math.max(0.2, Math.min(2.5, v));
  return [clamp(1 - c + extra), clamp(1 + extra), clamp(1 + c + extra)];
}
export function wearPattern(camberDeg, toeDeg) {
  const [inner, , outer] = wearProfile(camberDeg, toeDeg);
  const edge = outer - inner > 0.25 ? 'outer' : inner - outer > 0.25 ? 'inner' : 'even';
  return { edge, feathered: Math.abs(toeDeg) > 0.15 };
}
/** Relative tire life (%) compared with perfect alignment. */
export const tireLifePercent = (camberDeg, toeDeg) => Math.round(100 * Math.exp(-0.3 * Math.abs(camberDeg) - 1.8 * Math.abs(toeDeg)));
/** Which way the car pulls. A car leans toward the side with more positive camber and less positive caster. */
export function pullDirection({ camberL, camberR, casterL, casterR }) {
  const score = (camberL - camberR) * 0.5 + (casterR - casterL) * 0.3; // positive = pull left
  const direction = Math.abs(score) < 0.15 ? 'none' : score > 0 ? 'left' : 'right';
  return { direction, strength: Math.abs(score) };
}
/** Caster makes the wheels want to return to straight: bigger caster, stronger self-centering. */
export const selfCentering = (casterDeg) => Math.max(0, Math.min(1, casterDeg / 8));
export const SPEC = { camber: 0, toe: 0, caster: 4 };

// ---------- Steering ----------
export const rackTravelMm = (handwheelDeg, pinionRadiusMm = 8) => (handwheelDeg * Math.PI / 180) * pinionRadiusMm;
export const roadWheelDeg = (rackMm, armMm = 110) => (rackMm / armMm) * 180 / Math.PI;
/** Overall steering ratio (handwheel degrees per road wheel degree) for a rack-and-pinion. */
export const steeringRatioFrom = (pinionRadiusMm, armMm = 110) => armMm / pinionRadiusMm;
export const roadWheelFromHandwheel = (handwheelDeg, ratio) => handwheelDeg / ratio;
/** Handwheel turns from full left to full right. */
export const turnsLockToLock = (ratio, maxRoadWheelDeg = 35) => (2 * ratio * maxRoadWheelDeg) / 360;
/** Turning radius (m) of the centre of the front axle, simple bicycle model. */
export const turningRadiusM = (wheelbaseM, roadWheelAngleDeg) => (Math.abs(roadWheelAngleDeg) < 0.01 ? Infinity : wheelbaseM / Math.tan(Math.abs(roadWheelAngleDeg) * Math.PI / 180));
/** Effort at the steering wheel (N·m). Unassisted effort is highest when stopped. */
export const manualEffortNm = (speedKmh) => Math.max(3, 12 - 0.09 * speedKmh);
export const ASSIST_TYPES = ['manual', 'hydraulic', 'electric'];
export function assistFraction({ type, speedKmh, powerOn = true }) {
  if (type === 'manual' || !powerOn) return 0;
  if (type === 'hydraulic') return 0.85 - 0.002 * speedKmh;       // fixed-valve assist fades slightly with speed
  return Math.max(0.35, 0.9 - 0.006 * speedKmh);                  // electric assist is tuned by vehicle speed
}
export const steeringEffortNm = ({ type, speedKmh, powerOn = true }) => manualEffortNm(speedKmh) * (1 - assistFraction({ type, speedKmh, powerOn }));
