// Pure drivetrain calculations (SI units, no DOM). Simplified teaching models.
export const G = 9.80665;
export const TAU = 2 * Math.PI;

export const rpmToRadS = (rpm) => (rpm * TAU) / 60;
export const radSToRpm = (w) => (w * 60) / TAU;
export const msToKmh = (v) => v * 3.6;
export const kmhToMs = (k) => k / 3.6;

// ---- gears -------------------------------------------------------------
/** Ratio of a gear pair = driven teeth / driver teeth. > 1 slows down and multiplies torque. */
export const gearRatio = (driverTeeth, drivenTeeth) => drivenTeeth / driverTeeth;
export const outputRpm = (inRpm, ratio) => inRpm / ratio;
export const outputTorque = (inTorque, ratio, efficiency = 0.97) => inTorque * ratio * efficiency;
/** Several gear pairs in a row: ratios multiply. */
export const overallRatio = (ratios) => ratios.reduce((a, r) => a * r, 1);
/** Power = torque × angular speed (W). */
export const power = (torqueNm, rpm) => torqueNm * rpmToRadS(rpm);

// ---- gearbox + car -----------------------------------------------------
export const CAR = {
  gears: [3.6, 2.1, 1.4, 1.0, 0.8],
  finalDrive: 3.9,
  tireRadiusM: 0.3,
  massKg: 1300,
  redlineRpm: 6500,
  idleRpm: 800,
  driveEfficiency: 0.9,
  cdA: 0.8,            // drag coefficient × frontal area (m²)
  rollingCoeff: 0.012,
};

/** Engine torque (N·m) at a given rpm: peaks near 3500 rpm and falls off either side. */
export function engineTorque(rpm) {
  const x = (rpm - 3500) / 3500;
  return Math.max(40, 200 * (1 - 0.6 * x * x));
}
export const speedFromRpm = (rpm, gear, car = CAR) =>
  (rpmToRadS(rpm) / (gear * car.finalDrive)) * car.tireRadiusM;
export const rpmFromSpeed = (speedMs, gear, car = CAR) =>
  radSToRpm((speedMs / car.tireRadiusM) * gear * car.finalDrive);
export const wheelForce = (engTorque, gear, car = CAR) =>
  (engTorque * gear * car.finalDrive * car.driveEfficiency) / car.tireRadiusM;
export const resistance = (speedMs, car = CAR) =>
  0.5 * 1.2 * car.cdA * speedMs * speedMs + car.rollingCoeff * car.massKg * G;

/**
 * One time step of full-throttle (or coasting) driving in a fixed gear with the clutch engaged.
 * Returns { v, rpm, torque, force, limiter, lugging }.
 */
export function driveStep({ v, gearIndex, throttle }, dt, car = CAR) {
  const gear = car.gears[gearIndex];
  const rpmRaw = rpmFromSpeed(v, gear, car);
  const rpm = Math.max(car.idleRpm, rpmRaw);
  const limiter = rpm >= car.redlineRpm;
  const lugging = rpmRaw < 1200 && v > 0.5;
  let torque = throttle ? engineTorque(rpm) : -20 - rpm * 0.01; // engine braking when off throttle
  if (limiter && throttle) torque = 0;
  if (lugging && throttle) torque *= 0.5;
  const force = wheelForce(torque, gear, car);
  const a = (force - resistance(v, car)) / car.massKg;
  const vNew = Math.max(0, v + a * dt);
  return { v: vNew, rpm, torque, force, accel: a, limiter, lugging };
}

// ---- clutch + torque converter ----------------------------------------
/** Max torque a clutch can pass before it slips: friction × clamp × mean radius × friction faces. */
export const clutchCapacity = ({ mu = 0.35, clampN, radiusM = 0.1, faces = 2 }) => mu * clampN * radiusM * faces;
/**
 * Snapshot of a friction clutch between the engine and the gearbox input.
 * engagement 0..1 scales clamp force (0 = pedal down, 1 = pedal up).
 */
export function clutchState({ engineRpm, plateRpm, engagement, maxClampN = 4000 }) {
  const capacity = clutchCapacity({ clampN: maxClampN * engagement });
  const engT = engineTorque(engineRpm);
  const slipRpm = Math.max(0, engineRpm - plateRpm);
  const locked = slipRpm < 30 && capacity >= engT;
  const passed = Math.min(capacity, engT);
  const heatW = locked ? 0 : passed * rpmToRadS(slipRpm);
  const stalls = engagement > 0.9 && plateRpm < 300 && engineRpm < 1000;
  return { capacity, engineTorque: engT, slipRpm, locked, passed, heatW, stalls };
}
/** Torque converter torque ratio vs speed ratio (turbine rpm / pump rpm): 2× at stall, 1× at coupling. */
export const converterTorqueRatio = (sr) => (sr >= 0.85 ? 1 : 2 - (sr / 0.85));
export const converterEfficiency = (sr) => Math.min(1, sr * converterTorqueRatio(sr));
