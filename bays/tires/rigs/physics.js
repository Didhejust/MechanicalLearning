// Pure tire and traction physics. No DOM. All numbers are simplified teaching models.
import { parseSize } from '../../../workbench/tire-size/rigs/tire-math.js';
export const G = 9.81;
export const SURFACES = { dry: 'Dry road', wet: 'Wet road', snow: 'Snow', ice: 'Ice' };
export const TIRES = { summer: 'Summer', allseason: 'All-season', winter: 'Winter' };
// Peak friction coefficient (new tire, mild weather).
const MU = {
  summer: { dry: 1.05, wet: 0.72, snow: 0.15, ice: 0.07 },
  allseason: { dry: 1.0, wet: 0.65, snow: 0.3, ice: 0.1 },
  winter: { dry: 0.92, wet: 0.6, snow: 0.5, ice: 0.18 },
};
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
/** Tread depth (mm) of a new tire. */
export const NEW_TREAD_MM = 8;
/** Wet and snow grip fall as the tread wears, because the grooves move the water and snow out of the way. */
export const treadFactor = (treadMm) => 0.5 + 0.5 * clamp(treadMm / NEW_TREAD_MM, 0, 1);
/** Summer rubber stiffens in the cold and loses grip below about 7 °C. */
export function coldFactor(tire, tempC) {
  if (tire === 'winter' || tempC >= 7) return 1;
  const loss = clamp((7 - tempC) / 20, 0, 1) * (tire === 'summer' ? 0.35 : 0.15);
  return 1 - loss;
}
export function friction({ surface = 'dry', tire = 'allseason', tempC = 20, treadMm = NEW_TREAD_MM } = {}) {
  let mu = MU[tire][surface];
  if (surface === 'dry' || surface === 'wet') mu *= coldFactor(tire, tempC);
  if (surface === 'wet' || surface === 'snow') mu *= treadFactor(treadMm);
  return mu;
}
export const maxDecel = (mu) => mu * G;
/** Braking distance in metres from speed in km/h, with the tire at its grip limit (no ABS fade, no reaction time). */
export const stoppingDistanceM = (speedKmh, mu) => { const v = speedKmh / 3.6; return (v * v) / (2 * mu * G); };
export const maxCornerSpeedKmh = (radiusM, mu) => Math.sqrt(mu * G * radiusM) * 3.6;
/** Friction circle: combine cornering and braking demand against what the tires can give. */
export function frictionCircle({ speedKmh, radiusM, brakeMs2, mu }) {
  const v = speedKmh / 3.6, lat = (v * v) / radiusM, lon = brakeMs2, avail = mu * G;
  const used = Math.hypot(lat, lon) / avail;
  return { lat, lon, avail, used, state: used > 1 ? 'sliding' : used > 0.85 ? 'limit' : 'grip', latG: lat / G, lonG: lon / G };
}
/** How much brake you can use while still cornering at this speed, in m/s². */
export const brakeLeftMs2 = ({ speedKmh, radiusM, mu }) => { const v = speedKmh / 3.6, lat = (v * v) / radiusM, a = mu * G; return lat >= a ? 0 : Math.sqrt(a * a - lat * lat); };

// ---- pressure, patch and wear ----
export const RECOMMENDED_KPA = 220;
/** Contact patch area in cm²: the load divided by the pressure. */
export const patchAreaCm2 = (loadKg, pressureKpa) => (loadKg * G) / (pressureKpa * 1000) * 1e4;
/** Pressure set cold at 20 °C changes by about 1 kPa per °C because the air in the tire expands and contracts. */
export const pressureAtTempKpa = (setKpa, tempC, setC = 20) => (setKpa + 101.3) * (tempC + 273.15) / (setC + 273.15) - 101.3;
/** Wear across the tread (outer edge, centre, other edge), where 1 = even. */
export function wearProfile(pressureKpa, recommendedKpa = RECOMMENDED_KPA) {
  const r = pressureKpa / recommendedKpa, k = 3;
  if (r >= 1) { const c = 1 + k * (r - 1); return [Math.max(0.3, 1 - 0.5 * k * (r - 1)), c, Math.max(0.3, 1 - 0.5 * k * (r - 1))]; }
  const e = 1 + k * (1 - r); return [e, Math.max(0.3, 1 - 0.5 * k * (1 - r)), e];
}
export function wearPattern(pressureKpa, recommendedKpa = RECOMMENDED_KPA) {
  const r = pressureKpa / recommendedKpa;
  return r > 1.12 ? 'centre' : r < 0.88 ? 'edges' : 'even';
}
export const rollingCoeff = (pressureKpa, recommendedKpa = RECOMMENDED_KPA) => 0.010 * Math.pow(recommendedKpa / pressureKpa, 0.4);
/** Extra fuel use in percent compared with correct pressure; rolling resistance is about a quarter of highway energy. */
export const fuelPenaltyPct = (pressureKpa, recommendedKpa = RECOMMENDED_KPA) => 100 * (rollingCoeff(pressureKpa, recommendedKpa) / rollingCoeff(recommendedKpa, recommendedKpa) - 1) * 0.25;
/** Relative tire life (%) at this pressure compared with correct pressure. */
export const lifeAtPressurePct = (pressureKpa, recommendedKpa = RECOMMENDED_KPA) => { const w = wearProfile(pressureKpa, recommendedKpa); return Math.round(100 / Math.max(...w)); };
/** Speed at which a tire starts to ride up on standing water, km/h (NASA rule 10.35 x sqrt(psi) in mph). Null when there is no standing water. */
export function hydroplaneSpeedKmh({ pressureKpa, treadMm = NEW_TREAD_MM, waterMm = 3 }) {
  if (waterMm < 1) return null;
  const psi = pressureKpa / 6.895, base = 10.35 * Math.sqrt(psi) * 1.609;
  return base * (0.55 + 0.45 * clamp(treadMm / NEW_TREAD_MM, 0, 1)) * (waterMm >= 3 ? 0.92 : 1);
}
export const hydroplaning = (speedKmh, o) => { const t = hydroplaneSpeedKmh(o); return t !== null && speedKmh >= t; };
/** Tread depth guidance in mm. */
export function treadStatus(mm) {
  if (mm < 1.6) return { id: 'illegal', label: 'Below the legal minimum: replace now' };
  if (mm < 3) return { id: 'replace', label: 'Replace soon: poor in rain' };
  if (mm < 4) return { id: 'winter', label: 'Fine in dry weather: poor in snow' };
  return { id: 'good', label: 'Good' };
}

// ---- reading the sidewall ----
export function parseTireSize(text) {
  const t = parseSize(text);
  return t && t.system === 'metric' ? { width: t.widthMm, aspect: t.aspect, rim: t.rimIn } : null;
}
export const sidewallMm = ({ width, aspect }) => (width * aspect) / 100;
export const diameterMm = (t) => t.rim * 25.4 + 2 * sidewallMm(t);
export const circumferenceMm = (t) => Math.PI * diameterMm(t);
/** What the speedometer shows when a different size is fitted: positive means the true speed is higher than shown. */
export const speedoErrorPct = (original, fitted) => 100 * (diameterMm(fitted) / diameterMm(original) - 1);
export const trueSpeedKmh = (indicated, original, fitted) => indicated * diameterMm(fitted) / diameterMm(original);
export const LOAD_INDEX_KG = { 80: 450, 82: 475, 84: 500, 86: 530, 88: 560, 91: 615, 94: 670, 95: 690, 97: 730, 99: 775, 102: 850, 105: 925 };
export const SPEED_RATING_KMH = { Q: 160, R: 170, S: 180, T: 190, H: 210, V: 240, W: 270, Y: 300 };
export function decodeTire(code) {
  const m = /^\s*(\d{3}\/\d{2}\s*R\s*\d{2})\s+(\d{2,3})([A-Z])\s*$/i.exec(String(code));
  if (!m) return null;
  const size = parseTireSize(m[1]), li = +m[2], sr = m[3].toUpperCase();
  return { ...size, loadIndex: li, loadKg: LOAD_INDEX_KG[li] ?? null, speedRating: sr, maxKmh: SPEED_RATING_KMH[sr] ?? null };
}
/** Age in years from a DOT week/year code such as 2318 (week 23 of 2018). */
export function tireAgeYears(dot, nowYear, nowWeek = 1) {
  const m = /^(\d{2})(\d{2})$/.exec(String(dot)); if (!m) return null;
  return nowYear - (2000 + +m[2]) + (nowWeek - +m[1]) / 52;
}
export const ageStatus = (years) => (years >= 10 ? { id: 'replace', label: 'Replace: rubber has aged, even if the tread looks good' } : years >= 6 ? { id: 'inspect', label: 'Have it inspected every year' } : { id: 'ok', label: 'Fine' });
