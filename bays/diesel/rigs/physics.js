// Pure diesel, turbo and heavy-duty calculations (no DOM). Simplified teaching models.
const K = 273.15;
export const GAMMA_HOT = 0.354; // exponent (gamma - 1) for a warm engine; heat loss to cold walls lowers it
/** Air temperature (°C) at the end of compression. Cold engine walls steal heat, so the rise is smaller. */
export function compressionTempC({ intakeC = 25, ratio, blockC = 90 }) {
  const exp = 0.30 + 0.0006 * blockC; // 0.354 at 90 °C block
  return (intakeC + K) * Math.pow(ratio, exp) - K;
}
/** Temperature at an instant when the air has been squeezed to 1/squeeze of its starting volume (squeeze runs 1..ratio). */
export function tempAtSqueeze({ intakeC = 25, squeeze, blockC = 90 }) {
  const exp = 0.30 + 0.0006 * blockC;
  return (intakeC + K) * Math.pow(Math.max(1, squeeze), exp) - K;
}
export const DIESEL_IGNITES_C = 350;  // air this hot lights sprayed diesel by itself (including ignition delay)
export const GAS_KNOCK_C = 490;       // rough model value: premixed gasoline starts to knock above about this air temperature (about 14:1 on a warm engine); real limits depend on fuel, pressure and engine design
export const GLOW_PLUG_BOOST_C = 90;
export const dieselIgnites = (tempC, glow = false) => tempC + (glow ? GLOW_PLUG_BOOST_C : 0) >= DIESEL_IGNITES_C;
export const gasKnocks = (tempC) => tempC >= GAS_KNOCK_C;
/** Ideal (air-standard) efficiency and a rough real-world figure. */
export const idealEfficiency = (ratio, gamma = 1.4) => 1 - Math.pow(ratio, 1 - gamma);
export const realEfficiency = (ratio) => 0.65 * idealEfficiency(ratio);

// ---------- Turbocharger ----------
export const MAX_PR = 2.6;          // pressure ratio at full turbo speed (about 1.6 bar of boost)
export const BAR = 1.013;           // atmospheric pressure in bar
/** Exhaust energy fraction (0..1) from engine speed and load. */
export const exhaustEnergy = (rpm, load, maxRpm = 4000) => Math.min(1, (rpm / maxRpm) * load);
/** Turbo speed fraction (0..1) the exhaust could sustain. Little happens at low exhaust energy. */
export const turboTarget = (energy) => Math.min(1, Math.max(0, (energy - 0.15) / 0.65));
/** Turbo speed lags behind: first-order response with time constant tau seconds. */
export const stepTurbo = (n, target, dt, tau = 0.9) => n + (target - n) * (1 - Math.exp(-dt / tau));
/** Pressure ratio from turbo speed, capped by the wastegate (limit in bar of boost). */
export function boostPressureRatio(n, wastegateBar = Infinity) {
  const pr = 1 + (MAX_PR - 1) * n * n;
  return Math.min(pr, 1 + wastegateBar / BAR);
}
export const boostBar = (pr) => (pr - 1) * BAR;
/** Compressor outlet temperature (°C) with 70% efficient compressor. */
export const compressorOutC = (pr, intakeC = 25) => (intakeC + K) * (1 + (Math.pow(pr, 0.2857) - 1) / 0.7) - K;
/** Air mass per cycle compared with a naturally aspirated engine (density ratio). */
export const airMassGain = (pr, intakeC = 25, chargeC = intakeC) => pr * ((intakeC + K) / (chargeC + K));
/** Charge temperature after an optional intercooler (cools to 15 °C above ambient). */
export const chargeTempC = (pr, intakeC = 25, intercooler = false) => (intercooler ? Math.min(compressorOutC(pr, intakeC), intakeC + 15) : compressorOutC(pr, intakeC));

// ---------- Heavy-duty exhaust ----------
/** SCR catalyst: works in a temperature window and only with DEF fluid. Returns NOx reduction 0..0.95. */
export function scrReduction(exhaustC, defLevel) {
  if (defLevel <= 0) return 0;
  const lo = 200, hi = 450;
  if (exhaustC < lo) return Math.max(0, 0.95 * (exhaustC - 150) / (lo - 150) * 0.3);
  if (exhaustC <= hi) return 0.95;
  return Math.max(0.4, 0.95 - (exhaustC - hi) * 0.003);
}
/** DEF used is about 3–5% of diesel burned. */
export const defLitres = (dieselLitres, ratio = 0.04) => dieselLitres * ratio;
export const defStatus = (level) => (level <= 0 ? 'empty' : level < 0.1 ? 'low' : 'ok');

/** DPF soot load 0..1: soot builds up while driving, and burns off when the exhaust is hot enough. */
export const SOOT_BURN_C = 550;
export function stepDpf(soot, { exhaustC, load = 0.5, dt = 1, activeRegen = false }) {
  const build = 0.004 * (0.3 + load) * dt;
  const hot = exhaustC >= SOOT_BURN_C || activeRegen;
  const burn = hot ? 0.03 * dt : 0;
  return Math.min(1, Math.max(0, soot + build - burn));
}
export const dpfBackpressureKpa = (soot) => 5 + 35 * soot * soot;
export function dpfStatus(soot) {
  if (soot >= 0.95) return 'derate';
  if (soot >= 0.8) return 'warning';
  if (soot >= 0.6) return 'regen-soon';
  return 'ok';
}

// ---------- PTO and hydraulic pump ----------
/** Pump flow in litres per minute from displacement (cc per rev) and shaft rpm. */
export const pumpFlowLpm = (ccPerRev, rpm, volEff = 0.92) => (ccPerRev * rpm * volEff) / 1000;
/** Hydraulic power in kW from pressure (bar) and flow (L/min). */
export const hydraulicKw = (bar, lpm) => (bar * lpm) / 600;
/** Torque in N·m needed at the PTO shaft to deliver this power at this rpm. */
export const ptoTorqueNm = (kw, rpm, efficiency = 0.88) => (kw / efficiency) * 9549 / rpm;
/** Engine rpm to pump rpm through the PTO gearing (ratio 1.0 means same speed). */
export const pumpRpm = (engineRpm, ptoRatio = 1) => engineRpm * ptoRatio;
