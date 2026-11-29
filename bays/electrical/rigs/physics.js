// Pure electrical calculations for a 12 V car system (no DOM). Simplified teaching models.

// ---- Ohm's law ---------------------------------------------------------
export const current = (volts, ohms) => volts / ohms;
export const voltage = (amps, ohms) => amps * ohms;
export const resistance = (volts, amps) => volts / amps;
export const power = (volts, amps) => volts * amps;
export const powerFromResistance = (amps, ohms) => amps * amps * ohms;

export const seriesR = (rs) => rs.reduce((a, r) => a + r, 0);
export const parallelR = (rs) => 1 / rs.reduce((a, r) => a + 1 / r, 0);

/** A real battery sags under load: terminal voltage = EMF − current × internal resistance. */
export const terminalVoltage = (emf, amps, rInternal) => emf - amps * rInternal;

// ---- small circuit: battery, fuse, lamps, optional short ---------------
export const LAMP_OHMS = 2.6;      // ≈ a 55 W headlight bulb at 12 V
export const SHORT_OHMS = 0.01;
export const BATTERY = { emf: 12.6, rInternal: 0.02 };

/**
 * Solve the circuit. mode: 'series' | 'parallel'. lamps: [{on:boolean}] (the switch in each lamp's branch).
 * short: a wire straight across the battery. fuseA: rating. blown: fuse already open.
 * Returns { rTotal, current, terminalV, lamps:[{on, v, i, p}], blown, open }.
 */
export function solveCircuit({ mode, lamps, short = false, fuseA = 15, blown = false, lampOhms = LAMP_OHMS, battery = BATTERY }) {
  const closed = lamps.filter((l) => l.on);
  let rLoad;
  if (mode === 'series') rLoad = lamps.every((l) => l.on) ? lamps.length * lampOhms : Infinity;
  else rLoad = closed.length ? lampOhms / closed.length : Infinity;
  let rTotal = rLoad;
  if (short) rTotal = Number.isFinite(rLoad) ? 1 / (1 / rLoad + 1 / SHORT_OHMS) : SHORT_OHMS;
  let amps = blown ? 0 : Number.isFinite(rTotal) ? battery.emf / (rTotal + battery.rInternal) : 0;
  const nowBlown = blown || amps > fuseA;
  if (nowBlown) amps = 0;
  const vt = terminalVoltage(battery.emf, amps, battery.rInternal);
  const per = lamps.map((l) => {
    if (nowBlown || !Number.isFinite(rLoad) || !l.on && mode === 'series') return { on: l.on, v: 0, i: 0, p: 0 };
    if (!l.on) return { on: false, v: 0, i: 0, p: 0 };
    const v = mode === 'series' ? (short ? 0 : (vt * lampOhms) / (lamps.length * lampOhms)) : (short ? 0 : vt);
    const i = v / lampOhms;
    return { on: true, v, i, p: v * i };
  });
  // Attempted current (before the fuse opens) is what blows it
  const attempted = blown ? 0 : Number.isFinite(rTotal) ? battery.emf / (rTotal + battery.rInternal) : 0;
  return { rTotal, current: amps, attempted, terminalV: vt, lamps: per, blown: nowBlown, open: !Number.isFinite(rTotal) };
}

// ---- charging system ---------------------------------------------------
export const CHARGING = {
  capacityAh: 60, altMaxA: 100, cutInRpm: 600, pulleyRatio: 2.5, regulatedV: 14.4,
  loads: { base: 12, headlights: 8, heater: 12, defrost: 15, stereo: 5 }, // amps
};

/** Alternator output current: zero below cut-in, rising and then levelling off near its rating. */
export function alternatorCurrent(engineRpm, { running = true, fault = 'none' } = {}, c = CHARGING) {
  if (!running || fault === 'broken-belt' || engineRpm < c.cutInRpm) return 0;
  return c.altMaxA * (1 - Math.exp(-(engineRpm - c.cutInRpm) / 1200));
}
export const batteryRestVoltage = (soc) => 11.8 + 0.9 * Math.min(1, Math.max(0, soc));

/**
 * Advance the battery state of charge by dt seconds.
 * Returns { soc, netA (+ charging, − discharging), altA, loadA, busV }.
 */
export function stepBattery({ soc, altA, loadA, capacityAh = CHARGING.capacityAh }, dt, c = CHARGING) {
  const surplus = altA - loadA;
  let net;
  if (surplus >= 0) net = Math.min(surplus, 40 * (1 - soc) + 1);  // regulator tapers charging as the battery fills
  else net = surplus;                                            // the battery covers the shortfall
  const next = Math.min(1, Math.max(0, soc + (net * dt) / (3600 * capacityAh)));
  const busV = altA > 0 && surplus >= 0 ? c.regulatedV : Math.max(10.5, batteryRestVoltage(next) - Math.max(0, -net) * 0.01);
  return { soc: next, netA: next <= 0 && net < 0 ? 0 : net, altA, loadA, busV };
}
export const hoursToFlat = (soc, deficitA, capacityAh = CHARGING.capacityAh) => (deficitA > 0 ? (soc * capacityAh) / deficitA : Infinity);
