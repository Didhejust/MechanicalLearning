// Pure pneumatics and air-brake calculations (no DOM). Pressures in psi (gauge) unless stated. Simplified teaching models.
export const ATM_BAR = 1.013;
export const PSI_PER_BAR = 14.504;

// ---------- Air vs oil ----------
/** Fraction of its starting volume that trapped air occupies at a gauge pressure (bar). Boyle's law. */
export const airVolumeFraction = (gaugeBar) => ATM_BAR / (ATM_BAR + gaugeBar);
/** Oil is almost incompressible: bulk modulus about 1.5 GPa. */
export const oilVolumeFraction = (gaugeBar) => 1 - (gaugeBar * 1e5) / 1.5e9;

// ---------- Compressor, governor and tank ----------
export const CUT_OUT = 125, CUT_IN = 100, LOW_AIR = 60, SPRING_START = 45, SPRING_FULL = 20, RELEASE_HOLD = 60;
/** Governor with hysteresis: unloads the compressor at cut-out, loads it again at cut-in. */
export function governor(loaded, psi) {
  if (psi >= CUT_OUT) return false;
  if (psi <= CUT_IN) return true;
  return loaded;
}
/** Compressor fill rate in psi per second (it pumps faster when the engine turns faster). */
export const fillRate = (rpm) => 0.45 * (rpm / 1000);
/** Advance tank pressure by dt seconds. leak is psi/s lost to leaks. */
export function stepTank(psi, { loaded, rpm, leak = 0, dt }) {
  const gain = loaded ? fillRate(rpm) : 0;
  return Math.max(0, Math.min(CUT_OUT + 5, psi + (gain - leak) * dt));
}
/** Time (s) to build from one pressure to another at a given rpm (compressor loaded all the way). */
export const timeToFill = (fromPsi, toPsi, rpm) => (toPsi > fromPsi ? (toPsi - fromPsi) / fillRate(rpm) : 0);
/** Each brake application uses this much air from the tank (psi, simplified). */
export const applicationDrop = (appliedPsi) => 0.12 * appliedPsi;
/** Straight-line tank pressure after t seconds at a steady net rate (psi/s). */
export const tankPressureOverTime = (p0, rate, t) => Math.max(0, p0 + rate * t);

// ---------- Service brakes ----------
export const CHAMBER_AREAS = [16, 20, 24, 30, 36]; // square inches (type numbers)
/** Treadle (foot) valve: delivers a share of supply pressure proportional to how far you press. */
export const treadlePressure = (pedal, supplyPsi) => Math.max(0, Math.min(1, pedal)) * supplyPsi;
/** Brake chamber pushrod force in pounds from air pressure and diaphragm area. */
export const chamberForce = (psi, areaSqIn) => psi * areaSqIn;
/** Force falls as the pushrod stroke grows. Past the limit the brake is out of adjustment. */
export function strokeDerate(strokeIn, limit = 2.0) {
  if (strokeIn <= 0.75) return 1;
  if (strokeIn <= limit) return 1 - 0.25 * (strokeIn - 0.75) / (limit - 0.75);
  return Math.max(0, 0.75 * (1 - (strokeIn - limit) / 0.5));
}
export const outOfAdjustment = (strokeIn, limit = 2.0) => strokeIn > limit;
/** Slack adjuster turns pushrod force into torque on the S-cam shaft (lb-in). */
export const slackTorque = (forceLbf, armIn = 5.5) => forceLbf * armIn;
/** S-cam spreads the shoes: shoe force from cam torque (effective cam radius in inches). */
export const shoeForce = (camTorqueLbIn, camRadiusIn = 0.6) => camTorqueLbIn / camRadiusIn;
/** Braking torque at one wheel in lb-ft. */
export const wheelBrakeTorque = (shoeForceLbf, mu = 0.4, drumRadiusIn = 8) => (shoeForceLbf * mu * drumRadiusIn) / 12;
/** Total braking torque for a chain from pedal to wheel. */
export function brakeChain({ pedal, supplyPsi, areaSqIn, strokeIn }) {
  const psi = treadlePressure(pedal, supplyPsi);
  const force = chamberForce(psi, areaSqIn) * strokeDerate(strokeIn);
  const torque = slackTorque(force);
  const shoe = shoeForce(torque);
  return { psi, force, torque, shoe, wheel: wheelBrakeTorque(shoe) };
}
/** Delay (s) between pressing the pedal and full pressure at the last chamber. Air needs time to travel. */
export const brakeLagS = (lengthM) => 0.1 + 0.012 * lengthM;
export const hydraulicLagS = (lengthM) => 0.03 + 0.0005 * lengthM;
/** Distance travelled during the lag at a speed in km/h. */
export const lagDistanceM = (kmh, lagS) => (kmh / 3.6) * lagS;

// ---------- Spring brakes (fail-safe) ----------
/** How hard the springs apply the brake (0 = fully released, 1 = fully applied) at chamber air pressure. */
export function springApply(psi) {
  if (psi >= SPRING_START) return 0;
  if (psi <= SPRING_FULL) return 1;
  return (SPRING_START - psi) / (SPRING_START - SPRING_FULL);
}
export const lowAirWarning = (psi) => psi < LOW_AIR;
export const SPRING_FORCE_LBF = 2500;
export const springBrakeForce = (psi) => SPRING_FORCE_LBF * springApply(psi);
/** Deceleration (m/s²) from spring brakes when they apply (an emergency, not a normal stop). */
export const springDecel = (psi, maxDecel = 4) => maxDecel * springApply(psi);
/** Parking brake knob: pulled out vents the spring chambers. Can only be pushed in with enough air. */
export const canReleaseParking = (tankPsi) => tankPsi >= RELEASE_HOLD;
export const leakStep = (psi, leakPsiPerS, dt) => Math.max(0, psi - leakPsiPerS * dt);
