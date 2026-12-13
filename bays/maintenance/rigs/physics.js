// Pure maintenance physics: oil viscosity, filters, service schedules, fluid levels and brake fluid. No DOM.
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ---- engine oil: viscosity against temperature (Walther / ASTM D341: ln ln(v + 0.7) is linear in ln T) ----
export const GRADES = {
  '0W-20': { kv40: 36, kv100: 8.6, crankC: -35, pumpC: -40 },
  '5W-30': { kv40: 62, kv100: 10.4, crankC: -30, pumpC: -35 },
  '10W-40': { kv40: 90, kv100: 14.2, crankC: -25, pumpC: -30 },
  '15W-40': { kv40: 106, kv100: 14.3, crankC: -20, pumpC: -25 },
  '20W-50': { kv40: 165, kv100: 18.4, crankC: -15, pumpC: -20 },
};
const fit = (g) => {
  const T1 = 313.15, T2 = 373.15, a = Math.log(Math.log(g.kv40 + 0.7)), b = Math.log(Math.log(g.kv100 + 0.7));
  const B = (a - b) / (Math.log(T2) - Math.log(T1)); return { A: a + B * Math.log(T1), B };
};
/** Kinematic viscosity in cSt (mm²/s) at a temperature in °C. */
export function viscosityCst(grade, tempC) {
  const { A, B } = fit(GRADES[grade]), T = tempC + 273.15;
  return Math.exp(Math.exp(A - B * Math.log(T))) - 0.7;
}
export const OPERATING_C = 100;
/** Rough seconds before oil reaches the top of a cold engine: it grows with the log of the viscosity. */
export const coldFlowSeconds = (grade, tempC) => 0.5 + 0.7 * Math.log10(Math.max(viscosityCst(grade, tempC), 10) / 10);
/** Hot oil film strength relative to 5W-30 at 100 °C. The film scales with viscosity to about the 0.67 power. */
export const hotFilmIndex = (grade, tempC) => Math.pow(viscosityCst(grade, tempC) / viscosityCst('5W-30', OPERATING_C), 0.67);
export function oilStartState(grade, ambientC) {
  const g = GRADES[grade];
  if (ambientC < g.pumpC) return { id: 'nopump', label: 'Too thick to pump: the oil pump cannot draw it up' };
  if (ambientC < g.crankC) return { id: 'nocrank', label: 'Too thick for easy cranking: the starter struggles' };
  if (coldFlowSeconds(grade, ambientC) > 3) return { id: 'slow', label: 'Slow to circulate: most engine wear happens in these first seconds' };
  return { id: 'ok', label: 'Flows quickly and protects from the first second' };
}
export function hotFilmState(index) {
  if (index < 0.7) return { id: 'thin', label: 'Thin film: metal parts may touch under load' };
  if (index > 1.4) return { id: 'thick', label: 'Thick film: strong protection but more drag and slower circulation' };
  return { id: 'ok', label: 'A healthy film at running temperature' };
}

// ---- filters ----
export const FILTERS = { oil: 'Oil filter', air: 'Engine air filter', fuel: 'Fuel filter', cabin: 'Cabin air filter' };
export const BYPASS_KPA = 90;
/** Effects of a filter that is `loadPct` percent clogged with dirt. */
export function filterEffect(type, loadPct, oilTempC = 90) {
  const l = clamp(loadPct, 0, 100) / 100;
  if (type === 'oil') {
    const visc = viscosityCst('5W-30', oilTempC) / viscosityCst('5W-30', 100), dp = 20 * visc * (1 + 9 * l * l), bypass = clamp((dp - BYPASS_KPA) / 60, 0, 1);
    return { type, dpKpa: dp, bypassPct: bypass * 100, dirtyToBearingsPct: bypass * 100, symptom: bypass > 0 ? 'The bypass valve is open, so unfiltered oil reaches the bearings.' : 'All the oil is filtered.' };
  }
  if (type === 'air') return { type, flowPct: 100 - 35 * l * l, powerLossPct: 4 * l * l, symptom: l > 0.7 ? 'Less power at full throttle, and older engines run rich and waste fuel.' : 'No noticeable effect.' };
  if (type === 'fuel') return { type, pressurePct: 100 - 40 * l * l, symptom: l > 0.6 ? 'Hesitation and loss of power under load because the engine is starved of fuel.' : 'No noticeable effect.' };
  return { type, flowPct: 100 - 70 * l, symptom: l > 0.5 ? 'Weak airflow from the vents, a musty smell and fogging windows.' : 'Good airflow.' };
}

// ---- service schedule ----
export const ITEMS = [
  { id: 'oil', name: 'Engine oil and filter', km: 10000, months: 12 },
  { id: 'rotate', name: 'Tire rotation', km: 10000, months: 6 },
  { id: 'cabin', name: 'Cabin air filter', km: 20000, months: 12 },
  { id: 'air', name: 'Engine air filter', km: 30000, months: 36 },
  { id: 'brakefluid', name: 'Brake fluid', km: null, months: 24 },
  { id: 'atf', name: 'Transmission fluid', km: 80000, months: 72 },
  { id: 'coolant', name: 'Coolant', km: 100000, months: 60 },
  { id: 'plugs', name: 'Spark plugs (long-life)', km: 100000, months: 96 },
];
export const CONDITIONS = {
  normal: { name: 'Normal driving', factors: {} },
  short: { name: 'Mostly short trips', factors: { oil: 0.6, plugs: 0.8, coolant: 0.9 } },
  towing: { name: 'Towing or heavy loads', factors: { oil: 0.6, atf: 0.5, rotate: 0.8, brakefluid: 0.75 } },
  dusty: { name: 'Dusty or dirt roads', factors: { air: 0.35, cabin: 0.5, oil: 0.8, rotate: 0.8 } },
};
const factor = (item, cond) => CONDITIONS[cond].factors[item.id] ?? 1;
/** Interval for an item after allowing for the driving conditions. */
export function adjustedInterval(item, cond) {
  const f = factor(item, cond);
  return { km: item.km == null ? null : Math.round(item.km * f), months: Math.round(item.months * Math.max(0.5, f)), factor: f };
}
/** When the next service falls, assuming it has been done on schedule since new. */
export function nextDue(item, cond, odometerKm, kmPerYear) {
  const iv = adjustedInterval(item, cond), perMonth = kmPerYear / 12, monthsNow = odometerKm / perMonth;
  const byKm = iv.km == null ? Infinity : (Math.floor(odometerKm / iv.km) + 1) * iv.km - odometerKm;
  const byMonths = (Math.floor(monthsNow / iv.months) + 1) * iv.months - monthsNow;
  const monthsLeft = Math.min(byKm == Infinity ? Infinity : byKm / perMonth, byMonths);
  const kmLeft = monthsLeft * perMonth;
  return { ...iv, kmLeft, monthsLeft, byKm: byKm !== Infinity && byKm / perMonth <= byMonths };
}
export function dueState(next) {
  const frac = next.kmLeft / Math.max(1, (next.km ?? next.months * 1000)); void frac;
  if (next.monthsLeft < 1) return { id: 'now', label: 'Due now' };
  if (next.monthsLeft < 3) return { id: 'soon', label: 'Due soon' };
  return { id: 'ok', label: 'Later' };
}

// ---- fluid level (dipstick) and brake fluid ----
export const MIN_MARK = 25, MAX_MARK = 75;
export function levelStatus(levelPct) {
  if (levelPct < 10) return { id: 'danger', label: 'Dangerously low: do not drive' };
  if (levelPct < MIN_MARK) return { id: 'low', label: 'Below the minimum mark: top up' };
  if (levelPct <= MAX_MARK) return { id: 'ok', label: 'In the correct range' };
  if (levelPct <= 90) return { id: 'high', label: 'Above the maximum mark: too much' };
  return { id: 'overfull', label: 'Overfull: the crankshaft can whip the oil into foam' };
}
export const BRAKE_FLUIDS = { DOT3: { dry: 205, wet: 140 }, DOT4: { dry: 230, wet: 155 }, 'DOT5.1': { dry: 260, wet: 180 } };
export const WET_WATER_PCT = 3.7;
/** Boiling point (°C) of brake fluid with a percentage of water. */
export const brakeFluidBoilingC = (type, waterPct) => { const f = BRAKE_FLUIDS[type]; return f.dry - ((f.dry - f.wet) / WET_WATER_PCT) * waterPct; };
/** Brake fluid soaks up roughly 2 percent water a year through hoses and seals (1 to 3 percent depending on climate). */
export const waterAfterYears = (years) => Math.min(5, 2 * years);
export function brakeFluidState(boilC) {
  if (boilC < 145) return { id: 'bad', label: 'Replace now: it can boil in hard braking and the pedal fades' };
  if (boilC < 165) return { id: 'old', label: 'Due for replacement: the safety margin is shrinking' };
  return { id: 'good', label: 'Good' };
}
