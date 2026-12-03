// Pure gear-ratio math for the Workbench calculator. No DOM. Engine speed follows from road speed, tire size and the gear ratios.
export const KMH_PER_MPH = 1.609344;
export const PRESETS = {
  manual5: { name: '5-speed manual', gears: [3.62, 2.05, 1.37, 1.0, 0.8] },
  manual6: { name: '6-speed manual', gears: [3.82, 2.2, 1.52, 1.22, 1.0, 0.76] },
  auto4: { name: '4-speed automatic', gears: [2.84, 1.55, 1.0, 0.7] },
  auto6: { name: '6-speed automatic', gears: [4.17, 2.34, 1.52, 1.14, 0.87, 0.69] },
  auto8: { name: '8-speed automatic', gears: [4.7, 3.14, 2.11, 1.67, 1.29, 1.0, 0.84, 0.67] },
};
export const AXLES = [3.08, 3.42, 3.73, 4.1, 4.56];

/** Parse "3.62, 2.05, 1.37 1.00" into a list of gear ratios (largest first is expected but not required). Returns { ok, gears, error }. */
export function parseRatios(text) {
  const parts = String(text ?? '').split(/[\s,;]+/).filter(Boolean), gears = parts.map(Number);
  if (!parts.length) return { ok: false, error: 'Enter the gear ratios, first gear first, separated by commas.' };
  if (gears.some((g) => !Number.isFinite(g))) return { ok: false, error: 'Use plain numbers separated by commas, for example 3.62, 2.05, 1.37, 1.00, 0.80.' };
  if (gears.some((g) => g <= 0.2 || g > 12)) return { ok: false, error: 'Those ratios do not look right. Gear ratios are usually between about 0.5 and 6.' };
  if (gears.length > 12) return { ok: false, error: 'That is more gears than a road vehicle usually has. Enter up to 12.' };
  return { ok: true, gears };
}
export const axleFromTeeth = (ring, pinion) => ring / pinion;
export const overallRatio = (gear, finalDrive) => gear * finalDrive;
/** Engine rpm at a road speed (km/h) for a tire circumference (mm). Ignores torque converter slip. */
export const rpmAt = ({ speedKmh, circumferenceMm, gear, finalDrive }) => ((speedKmh * 1e6) / 60 / circumferenceMm) * gear * finalDrive;
/** Road speed (km/h) at an engine speed. */
export const speedAt = ({ rpm, circumferenceMm, gear, finalDrive }) => (rpm * circumferenceMm * 60) / 1e6 / (gear * finalDrive);
/** What rpm you land on after upshifting from `rpm` in gear index i to the next gear. */
export const upshiftRpm = (rpm, gears, i) => (i + 1 < gears.length ? (rpm * gears[i + 1]) / gears[i] : null);
/** One row per gear. */
export function gearTable({ gears, finalDrive, circumferenceMm, speedKmh, redline }) {
  return gears.map((g, i) => ({ gear: i + 1, ratio: g, overall: overallRatio(g, finalDrive), rpmAtSpeed: rpmAt({ speedKmh, circumferenceMm, gear: g, finalDrive }), topKmh: speedAt({ rpm: redline, circumferenceMm, gear: g, finalDrive }), upshiftRpm: upshiftRpm(redline, gears, i) }));
}
/** Effective gearing change of switching to another axle ratio and/or tire diameter (mm). Positive = shorter gearing: more rpm and more pulling power at the wheels. */
export const gearingChangePct = (axleA, diaA, axleB, diaB) => ((axleB / diaB) / (axleA / diaA) - 1) * 100;
/** The axle ratio that keeps the original engine speed after a tire diameter change. */
export const axleToRestore = (axle, diaOld, diaNew) => (axle * diaNew) / diaOld;
/** Plain-language band for highway engine speed. A rough guide for petrol cars. */
export function cruiseBand(rpm) {
  if (rpm < 1300) return { id: 'low', label: 'Very low: the engine may lug and struggle on hills' };
  if (rpm < 2000) return { id: 'relaxed', label: 'Relaxed, good for economy' };
  if (rpm < 3000) return { id: 'typical', label: 'Typical highway speed' };
  if (rpm < 3800) return { id: 'busy', label: 'Busy: noisy and thirsty' };
  return { id: 'high', label: 'Very high' };
}
