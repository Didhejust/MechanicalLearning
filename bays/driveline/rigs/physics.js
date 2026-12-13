// Pure driveline calculations (no DOM). SI units unless noted. Simplified teaching models.
const RAD = Math.PI / 180;

// ---------- Universal joints ----------
/** Output angle (degrees) of a Cardan joint for an input angle (degrees), joint bent by alpha degrees. */
export function ujointOutAngle(alphaDeg, thetaDeg) {
  const a = alphaDeg * RAD, t = thetaDeg * RAD;
  return Math.atan2(Math.sin(t), Math.cos(a) * Math.cos(t)) / RAD;
}
/** Output speed divided by input speed for one joint at input angle theta (degrees). */
export function ujointRatio(alphaDeg, thetaDeg) {
  const a = alphaDeg * RAD, t = thetaDeg * RAD;
  return Math.cos(a) / (1 - Math.sin(a) ** 2 * Math.cos(t) ** 2);
}
/** Output speed (same units as input) of one joint. */
export const ujointOutputSpeed = (inputSpeed, alphaDeg, thetaDeg) => inputSpeed * ujointRatio(alphaDeg, thetaDeg);
/** Peak-to-peak speed variation of one joint as a percent of the input speed. */
export const speedVariationPct = (alphaDeg) => (1 / Math.cos(alphaDeg * RAD) - Math.cos(alphaDeg * RAD)) * 100;
/** Output angle after two joints in series with yokes aligned (phase 90° apart as in a normal driveshaft). */
export function pairedOutAngle(alpha1Deg, alpha2Deg, thetaDeg, phaseDeg = 90) {
  const mid = ujointOutAngle(alpha1Deg, thetaDeg);
  return ujointOutAngle(alpha2Deg, mid + phaseDeg) - phaseDeg;
}
/** Output speed ratio of two joints in series, found from the change in angle over a tiny step. */
export function pairedRatio(alpha1Deg, alpha2Deg, thetaDeg, phaseDeg = 90) {
  const h = 0.01;
  let d = pairedOutAngle(alpha1Deg, alpha2Deg, thetaDeg + h, phaseDeg) - pairedOutAngle(alpha1Deg, alpha2Deg, thetaDeg - h, phaseDeg);
  d = ((d + 540) % 360) - 180;
  return d / (2 * h);
}

// ---------- Final drive ----------
export const wheelRpmFromSpeed = (kmh, tireRadiusM = 0.33) => (kmh / 3.6 / (2 * Math.PI * tireRadiusM)) * 60;
/** Driveshaft rpm needed for a wheel rpm through the final drive (ring and pinion). */
export const driveshaftRpm = (wheelRpm, finalRatio) => wheelRpm * finalRatio;
export const finalDriveRpm = (driveshaftRpmIn, finalRatio) => driveshaftRpmIn / finalRatio;
export const wheelTorque = (driveshaftTorqueNm, finalRatio) => driveshaftTorqueNm * finalRatio;

// ---------- Differential ----------
/** Speeds of the left and right wheels (m/s) while turning. turnRadiusM is measured to the middle of the axle. */
export function wheelSpeeds({ speedMs, turnRadiusM, trackM = 1.6, turn = 'left' }) {
  if (!isFinite(turnRadiusM) || turnRadiusM <= 0) return { left: speedMs, right: speedMs, inner: speedMs, outer: speedMs };
  const inner = speedMs * (turnRadiusM - trackM / 2) / turnRadiusM, outer = speedMs * (turnRadiusM + trackM / 2) / turnRadiusM;
  return turn === 'left' ? { left: inner, right: outer, inner, outer } : { left: outer, right: inner, inner, outer };
}
/** Speed of the differential carrier (the part driven by the ring gear): the average of the two axles. */
export const diffCarrierSpeed = (leftSpeed, rightSpeed) => (leftSpeed + rightSpeed) / 2;
/** Spider gear spin relative to the carrier: half the difference between the two axle speeds. */
export const spiderSpeed = (leftSpeed, rightSpeed) => (leftSpeed - rightSpeed) / 2;
/** How much a locked differential forces the two wheels to share one speed, as a percent of average speed (tire scrub). */
export function scrubPct(type, left, right) {
  const avg = (left + right) / 2, diff = Math.abs(left - right) / (avg || 1) * 100;
  return type === 'locker' ? diff : type === 'lsd' ? diff * 0.25 : 0;
}
export const DIFF_TYPES = ['open', 'lsd', 'locker'];
/**
 * Torque each drive wheel can deliver. tractionL/tractionR are the most torque each wheel's grip can hold (N·m).
 * An open diff gives both wheels the same torque, so the low-grip wheel limits both.
 */
export function driveTorques({ type, inputTorque, tractionL, tractionR, bias = 3 }) {
  const lowIsLeft = tractionL <= tractionR, tLow = Math.min(tractionL, tractionR), tHigh = Math.max(tractionL, tractionR);
  let low, high;
  if (type === 'open') { low = Math.min(inputTorque / 2, tLow); high = low; }
  else if (type === 'lsd') { low = Math.min(tLow, inputTorque / (1 + bias)); high = Math.min(tHigh, bias * low, inputTorque - low); }
  else { low = Math.min(tLow, inputTorque); high = Math.min(tHigh, inputTorque - low); }
  high = Math.max(0, high);
  return lowIsLeft ? { left: low, right: high, total: low + high } : { left: high, right: low, total: low + high };
}
/** Torque needed to get a stuck car moving in this simple model. */
export const BREAKAWAY_NM = 150;
export const moves = (total) => total >= BREAKAWAY_NM;
/** Rough wheel speeds when one wheel is on ice, as multiples of the carrier speed. */
export function iceWheelRatios({ type, moving }) {
  if (moving || type !== 'open') return { slow: 1, fast: 1 };
  return { slow: 0, fast: 2 }; // open diff: the wheel with grip stops, the icy one spins twice as fast
}

// ---------- 4WD and AWD ----------
export const LAYOUTS = ['fwd', 'rwd', '4wd', 'awd'];
export const SURFACES = { pavement: { label: 'Dry pavement', grip: 0.9 }, gravel: { label: 'Gravel', grip: 0.5 }, snow: { label: 'Snow', grip: 0.25 } };
/** Share of engine torque sent to [front, rear]. frontGrip and rearGrip are 0..1 and only matter for AWD.
 * Idealised: a locked 4WD centre really forces equal axle speeds, not equal torque (torque follows grip), and real AWD couplings react to speed difference. */
export function torqueSplit(layout, { frontGrip = 1, rearGrip = 1 } = {}) {
  if (layout === 'fwd') return [1, 0];
  if (layout === 'rwd') return [0, 1];
  if (layout === '4wd') return [0.5, 0.5];
  const f = frontGrip / (frontGrip + rearGrip || 1);        // AWD sends more to the axle with more grip
  const front = Math.min(0.9, Math.max(0.1, f));
  return [front, 1 - front];
}
/** Percentage the front axle has to travel farther than the rear axle in a turn (front axle follows a bigger circle). */
export function axleMismatchPct(rearTurnRadiusM, wheelbaseM = 2.7) {
  if (!isFinite(rearTurnRadiusM) || rearTurnRadiusM <= 0) return 0;
  return (Math.sqrt(rearTurnRadiusM ** 2 + wheelbaseM ** 2) / rearTurnRadiusM - 1) * 100;
}
/** How hard the driveline is wound up. A locked center (part-time 4WD) cannot absorb the mismatch, so grippy ground makes it bind. */
export const bindLevel = (layout, mismatchPct, grip) => (layout === '4wd' ? mismatchPct * grip : 0);
export function bindState(level) {
  if (level >= 2) return 'binding';
  if (level >= 1) return 'noticeable';
  return 'fine';
}
export const drivenWheels = (layout) => (layout === 'fwd' ? 2 : layout === 'rwd' ? 2 : 4);
