// Pure fuel, ignition and emissions calculations (no DOM). Simplified teaching models.
export const STOICH = 14.7; // air-fuel ratio for gasoline that burns every molecule cleanly
export const afr = (airMass, fuelMass) => airMass / fuelMass;
export const lambda = (a) => a / STOICH;
export const afrFromLambda = (l) => l * STOICH;
/** Mixture will not burn reliably outside this lambda window. */
export const MISFIRE_RICH = 0.65, MISFIRE_LEAN = 1.45;
export const burns = (l) => l >= MISFIRE_RICH && l <= MISFIRE_LEAN;
export const zone = (l) => (!burns(l) ? 'misfire' : l < 0.97 ? 'rich' : l > 1.03 ? 'lean' : 'stoich');

/** Relative power (1 = best). Best power is a little rich of stoichiometric. */
export function relativePower(l) {
  if (!burns(l)) return 0;
  const d = l - 0.87;
  return Math.max(0, 1 - (d < 0 ? 3 : 2.2) * d * d);
}
/** Relative fuel economy (1 = best). Best economy is a little lean. */
export function relativeEconomy(l) {
  if (!burns(l)) return 0;
  return Math.max(0, 1 - 3 * (l - 1.1) * (l - 1.1));
}
/** Engine-out pollutants, each 0..1 (relative). CO and HC from rich, NOx from hot lean-ish burn. */
export function emissions(l) {
  if (!burns(l)) return { co: 0.1, hc: 1, nox: 0 };
  const co = l < 1 ? Math.min(1, (1 - l) * 4) : 0.02;
  const nox = Math.exp(-(((l - 1.07) / 0.12) ** 2));
  const hc = Math.min(1, 0.05 + (l < 1 ? (1 - l) * 2.5 : 0) + (l > 1.3 ? (l - 1.3) * 5 : 0));
  return { co, hc, nox };
}

// ---------- Injection ----------
/** Air drawn into one cylinder per cycle in milligrams (air is about 1.2 mg per cc). */
export const airPerCycleMg = (sweptCc, load, volEff = 0.85) => 1.2 * sweptCc * volEff * load;
export const fuelPerCycleMg = (airMg, a) => airMg / a;
/** Injector pulse width (ms) for a given fuel amount and injector flow (mg per ms). */
export const pulseWidthMs = (fuelMg, flowMgPerMs = 3.1) => fuelMg / flowMgPerMs;
/** Time for one four-stroke cycle in ms. */
export const cycleMs = (rpm) => 120000 / rpm;
export const injectorDuty = (pwMs, rpm) => pwMs / cycleMs(rpm);

// ---------- Ignition timing (degrees before top dead centre) ----------
export const MBT = 30; // timing for maximum brake torque in this model
export const knockLimit = (octane) => 30 + (octane - 87);
export const timingKnocks = (adv, octane) => adv > knockLimit(octane);
/** Torque relative to best (1). Too early or too late both lose torque. */
export const timingTorque = (adv) => Math.max(0.15, 1 - 0.0009 * (adv - MBT) * (adv - MBT));
/** Crank angle (degrees after TDC) where cylinder pressure peaks: later spark means later peak. */
export const peakPressureAngle = (adv) => 12 + (MBT - adv) * 0.9;

// ---------- Exhaust system and faults ----------
/** Oxygen sensor voltage trace. Modes: switching (healthy upstream), lean, lazy, steady (healthy downstream), mirror (failing cat). */
export function o2Voltage(mode, t) {
  switch (mode) {
    case 'switching': return 0.45 + 0.4 * Math.tanh(4 * Math.sin(2 * Math.PI * t));
    case 'mirror': return 0.45 + 0.4 * Math.tanh(4 * Math.sin(2 * Math.PI * (t - 0.12)));
    case 'lean': return 0.12 + 0.03 * Math.sin(2 * Math.PI * t);
    case 'lazy': return 0.45 + 0.04 * Math.sin(2 * Math.PI * t * 0.3);
    default: return 0.68 + 0.02 * Math.sin(2 * Math.PI * t * 0.3);
  }
}
export const CODES = {
  P0171: { code: 'P0171', title: 'System too lean (bank 1)', meaning: 'The computer is adding the maximum extra fuel and the mixture is still lean. Often a vacuum leak, dirty airflow sensor or weak fuel pump.' },
  P0133: { code: 'P0133', title: 'O2 sensor circuit slow response (bank 1, sensor 1)', meaning: 'The front oxygen sensor reacts too slowly, so the computer cannot fine-tune the mixture.' },
  P0420: { code: 'P0420', title: 'Catalyst efficiency below threshold (bank 1)', meaning: 'The rear oxygen sensor sees almost the same signal as the front one, so the catalytic converter is not cleaning the exhaust well.' },
};
/** Overall state of the emissions system for a set of faults. */
export function systemState({ vacuumLeak = false, badO2 = false, failingCat = false } = {}) {
  const lam = vacuumLeak ? 1.18 : 1.0;
  const trim = vacuumLeak ? 25 : 0; // percent extra fuel the computer is asking for
  const upstream = vacuumLeak ? 'lean' : badO2 ? 'lazy' : 'switching';
  const downstream = failingCat ? 'mirror' : 'steady';
  const catEff = failingCat ? 0.4 : 0.95;
  const raw = emissions(badO2 ? 0.95 : lam);
  const leanPenalty = vacuumLeak ? 0.5 : 0; // a catalyst cannot remove NOx from lean exhaust
  const tail = { co: raw.co * (1 - catEff), hc: raw.hc * (1 - catEff), nox: raw.nox * (1 - Math.max(0, catEff - leanPenalty)) };
  const codes = [];
  if (vacuumLeak) codes.push(CODES.P0171);
  if (badO2 && !vacuumLeak) codes.push(CODES.P0133);
  if (failingCat) codes.push(CODES.P0420);
  return { lambda: lam, trim, upstream, downstream, catEff, engineOut: raw, tailpipe: tail, codes, mil: codes.length > 0 };
}
