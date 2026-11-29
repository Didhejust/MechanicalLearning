// Pure engine-cooling calculations (no DOM). Simplified teaching models in SI-ish units:
// power in kW, temperature in °C, heat capacity in kJ/K, time in seconds.

/** Where fuel energy goes, roughly: 30% shaft work, 30% coolant, 35% exhaust, 5% other. */
export const SPLIT = { shaft: 0.30, coolant: 0.30, exhaust: 0.35, other: 0.05 };

/** Fuel energy burned per second (kW) for a given load (0..1) and engine speed. */
export const fuelPowerKw = (loadFrac, rpm) => 5 + 130 * loadFrac * (0.4 + 0.6 * (rpm / 6000));
export function energySplit(fuelKw) {
  return { fuel: fuelKw, shaft: fuelKw * SPLIT.shaft, coolant: fuelKw * SPLIT.coolant, exhaust: fuelKw * SPLIT.exhaust, other: fuelKw * SPLIT.other };
}
export const coolantHeatKw = (loadFrac, rpm) => SPLIT.coolant * fuelPowerKw(loadFrac, rpm);

export const ENGINE = {
  capacityKjK: 30,        // thermal mass of block + coolant
  ambientLossKwK: 0.04,   // heat lost from the hot engine bay per K above air temp
  thermostatStart: 86, thermostatFull: 96,
  fanOn: 100, fanOff: 94,
  warnC: 110,
};

/** How open the thermostat is (0..1). It starts opening at `start` and is fully open at `full`. */
export function thermostatOpen(tempC, { start = ENGINE.thermostatStart, full = ENGINE.thermostatFull, fault } = {}) {
  if (fault === 'thermostat-closed') return 0;
  if (fault === 'thermostat-open') return 1;
  return Math.min(1, Math.max(0, (tempC - start) / (full - start)));
}

/** Radiator conductance in kW per K: depends on air flow (vehicle speed or the fan) and faults. */
export function radiatorUA({ speedKmh, fanOn, fault }) {
  const airflow = Math.max(speedKmh / 50, fanOn ? 1 : 0);
  let ua = 0.15 + 0.5 * Math.min(1.2, airflow);
  if (fault === 'low-coolant') ua *= 0.4;
  if (fault === 'clogged-radiator') ua *= 0.35;
  return ua;
}

/** Fan logic with hysteresis: auto switches on above fanOn and off below fanOff. */
export function fanState({ mode, tempC, wasOn, fault }) {
  if (fault === 'fan-failed') return false;
  if (mode === 'on') return true;
  if (mode === 'off') return false;
  if (tempC >= ENGINE.fanOn) return true;
  if (tempC <= ENGINE.fanOff) return false;
  return wasOn;
}

/**
 * Advance the coolant temperature by dt seconds.
 * Returns { tempC, open, heatInKw, heatOutKw, fanOn }.
 */
export function stepEngine({ tempC, airC = 20, loadFrac, rpm, speedKmh, fanMode = 'auto', fanWasOn = false, fault = 'none' }, dt, eng = ENGINE) {
  const fanOn = fanState({ mode: fanMode, tempC, wasOn: fanWasOn, fault });
  const open = thermostatOpen(tempC, { start: eng.thermostatStart, full: eng.thermostatFull, fault });
  const heatInKw = coolantHeatKw(loadFrac, rpm);
  const radKw = open * radiatorUA({ speedKmh, fanOn, fault }) * Math.max(0, tempC - airC);
  const lossKw = eng.ambientLossKwK * Math.max(0, tempC - airC);
  const heatOutKw = radKw + lossKw;
  const next = tempC + ((heatInKw - heatOutKw) / eng.capacityKjK) * dt;
  return { tempC: next, open, heatInKw, heatOutKw, radKw, fanOn };
}

/** Seconds for the coolant to climb from one temperature to another with no cooling at all. */
export const timeToHeat = (heatKw, fromC, toC, capacityKjK = ENGINE.capacityKjK) => (heatKw > 0 ? (capacityKjK * (toC - fromC)) / heatKw : Infinity);

// ---- coolant mix and pressure -------------------------------------------
const WATER_BP = [[0.5, 81.3], [1, 99.6], [1.5, 111.4], [2, 120.2], [2.5, 127.4], [3, 133.5]]; // [bar abs, °C]
const FREEZE = [[0, 0], [20, -8], [30, -15], [40, -24], [50, -37], [60, -52], [70, -55]];      // [% antifreeze, °C]
function lerpTable(t, x) {
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [x0, y0] = t[i - 1], [x1, y1] = t[i]; return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); }
  return t[t.length - 1][1];
}
/** Boiling point (°C) at an absolute pressure in bar, with an antifreeze share (%). */
export const boilingPointC = (barAbs, antifreezePct = 0) => lerpTable(WATER_BP, barAbs) + 0.15 * antifreezePct;
/** Freezing point (°C) for an antifreeze share (%), best protection near 60–70%. */
export const freezingPointC = (antifreezePct) => lerpTable(FREEZE, antifreezePct);
export const barGaugeToAbs = (gauge) => gauge + 1.013;
/** Rough rating: 1 bar of cap pressure is about 14.5 psi. */
export const barToPsi = (bar) => bar * 14.5038;
/** 'frozen' | 'liquid' | 'boiling' for coolant at a given temperature. */
export function coolantPhase(tempC, { antifreezePct, capBarGauge }) {
  if (tempC <= freezingPointC(antifreezePct)) return 'frozen';
  if (tempC >= boilingPointC(barGaugeToAbs(capBarGauge), antifreezePct)) return 'boiling';
  return 'liquid';
}
