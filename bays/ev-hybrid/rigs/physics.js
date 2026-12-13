// Pure EV and hybrid calculations (no DOM). SI units unless noted. Simplified teaching models.
export const G = 9.80665;
const RHO = 1.2; // air density, kg/m³

// ---------- Battery pack ----------
export const CELL_V = 3.7, CELL_AH = 5, CELL_KG = 0.07;
export const cellCount = (series, parallel) => series * parallel;
export const packVoltage = (series, cellV = CELL_V) => series * cellV;
export const packCapacityAh = (parallel, cellAh = CELL_AH) => parallel * cellAh;
/** Energy stored in the pack in kilowatt-hours. */
export const packKwh = (series, parallel, cellV = CELL_V, cellAh = CELL_AH) => (series * parallel * cellV * cellAh) / 1000;
/** Pack mass including cooling, wiring and case (35% on top of the cells). */
export const packMassKg = (series, parallel) => series * parallel * CELL_KG * 1.35;
/** Voltage above which the system is treated as high voltage and can seriously injure or kill. */
export const HV_THRESHOLD = 60;
export const isHighVoltage = (volts) => volts > HV_THRESHOLD;
export const BODY_KG = 1200;
export const vehicleMassKg = (series, parallel) => BODY_KG + packMassKg(series, parallel);
/** Energy used per km at a steady speed (Wh/km): rolling resistance, air drag, drivetrain loss and accessories. */
export function consumptionWhPerKm({ massKg, speedKmh, cdA = 0.7, crr = 0.011, eff = 0.85, auxW = 800 }) {
  const v = speedKmh / 3.6;
  const force = crr * massKg * G + 0.5 * RHO * cdA * v * v;
  const perKm = (force * 1000) / 3600 / eff;
  return perKm + (v > 0 ? auxW / speedKmh : 0);
}
/** Range in km from stored energy, using 90% of the pack. */
export const rangeKm = (kwh, whPerKm, usable = 0.9) => (kwh * 1000 * usable) / whPerKm;
export const chargeTimeMin = (kwh, chargerKw, fromSoc = 0.1, toSoc = 0.8, eff = 0.92) => ((kwh * (toSoc - fromSoc)) / (chargerKw * eff)) * 60;

// ---------- Electric motor ----------
export const motorPowerKw = (torqueNm, rpm) => (torqueNm * rpm * 2 * Math.PI) / 60 / 1000;
export const MOTOR = { peakNm: 320, peakKw: 150, maxRpm: 12000 };
/** Torque available: constant up to the base speed, then constant power so torque falls as 1/speed. */
export function motorTorque(rpm, m = MOTOR) {
  if (rpm <= 0) return m.peakNm;
  const maxByPower = (m.peakKw * 1000) / ((rpm * 2 * Math.PI) / 60);
  return Math.min(m.peakNm, maxByPower);
}
export const motorBaseRpm = (m = MOTOR) => (m.peakKw * 1000 * 60) / (2 * Math.PI * m.peakNm);
/** Speed of the rotating magnetic field in rpm for a supply frequency (Hz) and number of poles. */
export const syncRpm = (freqHz, poles = 4) => (120 * freqHz) / poles;
export const supplyFreqHz = (rpm, poles = 4) => (rpm * poles) / 120;
/** Three-phase currents (each −1..1) at an electrical angle in degrees. They always add up to zero. */
export function threePhase(angleDeg) {
  const r = Math.PI / 180;
  return [Math.cos(angleDeg * r), Math.cos((angleDeg - 120) * r), Math.cos((angleDeg + 120) * r)];
}
export const REDUCTION = 9; // fixed gear reduction between motor and wheels
export const roadSpeedKmh = (motorRpm, ratio = REDUCTION, tireRadiusM = 0.33) => ((motorRpm / ratio) * 2 * Math.PI * tireRadiusM * 60) / 1000;

// ---------- Regenerative braking ----------
export const kineticKwh = (massKg, kmh) => (0.5 * massKg * (kmh / 3.6) ** 2) / 3.6e6;
/** Energy recovered when slowing from v1 to v2 (kWh). The round trip through motor, inverter and battery is about 70% efficient. */
export const regenEnergyKwh = (massKg, v1Kmh, v2Kmh, eff = 0.7) => kineticKwh(massKg, v1Kmh) * eff - kineticKwh(massKg, v2Kmh) * eff;
export const REGEN = { maxForceN: 4000, maxKw: 60 };
/** Share of the driver's braking request that regeneration can handle. */
export function blendBraking({ demandN, speedKmh, soc = 0.5, regenOn = true, regen = REGEN }) {
  if (!regenOn || demandN <= 0) return { regenN: 0, frictionN: Math.max(0, demandN) };
  const v = Math.max(speedKmh / 3.6, 0.01);
  const powerLimit = (regen.maxKw * 1000) / v;
  const lowSpeed = Math.min(1, speedKmh / 12);                 // regen fades away near a stop
  const socFactor = soc >= 0.98 ? 0 : soc > 0.9 ? (0.98 - soc) / 0.08 : 1; // a full battery cannot take charge
  const regenN = Math.max(0, Math.min(demandN, regen.maxForceN, powerLimit) * lowSpeed * socFactor);
  return { regenN, frictionN: demandN - regenN };
}
export const CAR = { massKg: 1600, capacityKwh: 60, driveMaxN: 6000, maxKw: 150, brakeMaxN: 10000, cdA: 0.7, crr: 0.011, eff: 0.9 };
/**
 * One time step of a simple EV. throttle and brake are 0..1. Returns the new state and the power flows (kW, positive = out of the battery).
 */
export function evStep(s, { throttle = 0, brake = 0, regenOn = true }, dt, car = CAR) {
  const v = Math.max(0, s.v), drag = car.crr * car.massKg * G * (v > 0.1 ? 1 : 0) + 0.5 * RHO * car.cdA * v * v;
  const driveN = Math.min(throttle * car.driveMaxN, (car.maxKw * 1000) / Math.max(v, 1)), demandN = brake * car.brakeMaxN;
  const b = blendBraking({ demandN: v > 0.05 ? demandN : 0, speedKmh: v * 3.6, soc: s.soc, regenOn });
  const net = driveN - b.regenN - b.frictionN - drag;
  let nv = v + (net / car.massKg) * dt; if (nv < 0) nv = 0;
  const batteryKw = driveN > 0 ? (driveN * v) / 1000 / car.eff : -(b.regenN * v) / 1000 * car.eff;
  const soc = Math.min(1, Math.max(0, s.soc - (batteryKw * dt) / 3600 / car.capacityKwh));
  const recovered = b.regenN > 0 ? (b.regenN * v * dt * car.eff) / 3.6e6 : 0;
  return { v: nv, soc, dist: s.dist + nv * dt, regenN: b.regenN, frictionN: b.frictionN, batteryKw, recoveredKwh: s.recoveredKwh + recovered, usedKwh: s.usedKwh + Math.max(0, (batteryKw * dt) / 3600), drag };
}
export const initialState = (soc = 0.6) => ({ v: 0, soc, dist: 0, regenN: 0, frictionN: 0, batteryKw: 0, recoveredKwh: 0, usedKwh: 0, drag: 0 });

// ---------- Hybrids ----------
export const HYBRID_TYPES = ['series', 'parallel'];
export const HYBRID_MODES = [
  { id: 'launch', label: 'Pulling away', demandKw: 15 },
  { id: 'cruise', label: 'Highway cruise', demandKw: 25 },
  { id: 'accelerate', label: 'Hard acceleration', demandKw: 90 },
  { id: 'brake', label: 'Braking', demandKw: -30 },
];
const EF = 0.9; // each electrical conversion step
/**
 * Power flows (kW) for a hybrid type in a driving mode.
 * engineKw: engine output. mechKw: engine power sent straight to the wheels. genKw: electrical power from the generator.
 * motorKw: electrical power into (positive) or out of (negative) the motor. batteryKw: positive discharges, negative charges.
 */
export function hybridFlows(type, modeId) {
  const demand = HYBRID_MODES.find((m) => m.id === modeId).demandKw;
  const f = { demand, engineKw: 0, mechKw: 0, genKw: 0, motorKw: 0, batteryKw: 0 };
  if (modeId === 'brake') { f.motorKw = demand * EF; f.batteryKw = f.motorKw; return f; } // motor acts as generator: electrical power out = mechanical power in x efficiency
  if (type === 'series') {
    f.motorKw = demand / EF;                                  // the motor always drives the wheels
    if (modeId === 'launch') { f.batteryKw = f.motorKw; }                       // battery only, engine off
    if (modeId === 'cruise') { f.engineKw = 40; f.genKw = f.engineKw * EF; f.batteryKw = f.motorKw - f.genKw; }   // engine runs at its best point and tops up the battery
    if (modeId === 'accelerate') { f.engineKw = 55; f.genKw = f.engineKw * EF; f.batteryKw = f.motorKw - f.genKw; }
    return f;
  }
  if (modeId === 'launch') { f.motorKw = demand / EF; f.batteryKw = f.motorKw; return f; }     // parallel: electric launch
  if (modeId === 'cruise') { f.engineKw = demand; f.mechKw = demand; return f; }               // engine drives the wheels directly
  f.engineKw = 60; f.mechKw = 60; const rest = demand - 60; f.motorKw = rest / EF; f.batteryKw = f.motorKw; return f; // engine + motor together
}
/** Check that power in equals power out: wheels = mechanical + motor × efficiency when driving; when braking the generator output is the wheel power × efficiency, so wheels = motor ÷ efficiency. */
export const wheelPowerKw = (f) => (f.demand < 0 ? f.motorKw / EF : f.mechKw + f.motorKw * EF);
