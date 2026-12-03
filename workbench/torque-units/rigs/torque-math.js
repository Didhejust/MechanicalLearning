// Pure math for the Torque & Unit Converter tool: unit conversion, a bolt torque estimate, and torque wrench extensions. No DOM.
const lin = (f) => ({ toBase: (v) => v * f, fromBase: (v) => v / f });
const inv = (k) => ({ toBase: (v) => k / v, fromBase: (v) => k / v }); // for fuel economy in distance per volume
export const CATEGORIES = [
  { id: 'torque', name: 'Torque', base: 'N·m', units: [{ id: 'Nm', label: 'newton metres (N·m)', ...lin(1) }, { id: 'lbft', label: 'pound-feet (lb·ft)', ...lin(1.3558179483) }, { id: 'lbin', label: 'pound-inches (lb·in)', ...lin(0.1129848290) }, { id: 'kgfm', label: 'kilogram-force metres (kgf·m)', ...lin(9.80665) }] },
  { id: 'pressure', name: 'Pressure', base: 'kPa', units: [{ id: 'kPa', label: 'kilopascals (kPa)', ...lin(1) }, { id: 'bar', label: 'bar', ...lin(100) }, { id: 'psi', label: 'pounds per square inch (psi)', ...lin(6.894757293) }, { id: 'MPa', label: 'megapascals (MPa)', ...lin(1000) }, { id: 'atm', label: 'atmospheres (atm)', ...lin(101.325) }, { id: 'inHg', label: 'inches of mercury (inHg)', ...lin(3.386389) }] },
  { id: 'length', name: 'Length', base: 'm', units: [{ id: 'mm', label: 'millimetres (mm)', ...lin(0.001) }, { id: 'cm', label: 'centimetres (cm)', ...lin(0.01) }, { id: 'm', label: 'metres (m)', ...lin(1) }, { id: 'km', label: 'kilometres (km)', ...lin(1000) }, { id: 'in', label: 'inches (in)', ...lin(0.0254) }, { id: 'ft', label: 'feet (ft)', ...lin(0.3048) }, { id: 'mi', label: 'miles (mi)', ...lin(1609.344) }] },
  { id: 'speed', name: 'Speed', base: 'm/s', units: [{ id: 'kmh', label: 'kilometres per hour (km/h)', ...lin(1 / 3.6) }, { id: 'mph', label: 'miles per hour (mph)', ...lin(0.44704) }, { id: 'ms', label: 'metres per second (m/s)', ...lin(1) }, { id: 'kn', label: 'knots', ...lin(0.514444) }] },
  { id: 'volume', name: 'Volume', base: 'L', units: [{ id: 'L', label: 'litres (L)', ...lin(1) }, { id: 'cc', label: 'millilitres or cc', ...lin(0.001) }, { id: 'usgal', label: 'US gallons', ...lin(3.785411784) }, { id: 'impgal', label: 'imperial gallons', ...lin(4.54609) }, { id: 'usqt', label: 'US quarts', ...lin(0.946352946) }, { id: 'usfloz', label: 'US fluid ounces', ...lin(0.0295735296) }, { id: 'ci', label: 'cubic inches', ...lin(0.016387064) }] },
  { id: 'mass', name: 'Mass', base: 'kg', units: [{ id: 'kg', label: 'kilograms (kg)', ...lin(1) }, { id: 'g', label: 'grams (g)', ...lin(0.001) }, { id: 'lb', label: 'pounds (lb)', ...lin(0.45359237) }, { id: 'oz', label: 'ounces (oz)', ...lin(0.028349523) }] },
  { id: 'force', name: 'Force', base: 'N', units: [{ id: 'N', label: 'newtons (N)', ...lin(1) }, { id: 'kN', label: 'kilonewtons (kN)', ...lin(1000) }, { id: 'kgf', label: 'kilogram-force (kgf)', ...lin(9.80665) }, { id: 'lbf', label: 'pound-force (lbf)', ...lin(4.4482216153) }] },
  { id: 'power', name: 'Power', base: 'kW', units: [{ id: 'kW', label: 'kilowatts (kW)', ...lin(1) }, { id: 'W', label: 'watts (W)', ...lin(0.001) }, { id: 'hp', label: 'horsepower (hp, mechanical)', ...lin(0.74569987) }, { id: 'ps', label: 'metric horsepower (PS)', ...lin(0.73549875) }] },
  { id: 'temperature', name: 'Temperature', base: '°C', units: [{ id: 'C', label: 'degrees Celsius (°C)', toBase: (v) => v, fromBase: (v) => v }, { id: 'F', label: 'degrees Fahrenheit (°F)', toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 }, { id: 'K', label: 'kelvin (K)', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 }] },
  { id: 'economy', name: 'Fuel economy', base: 'L/100 km', units: [{ id: 'l100', label: 'litres per 100 km (L/100 km)', ...lin(1) }, { id: 'mpgus', label: 'miles per US gallon (mpg)', ...inv(235.214583) }, { id: 'mpgimp', label: 'miles per imperial gallon', ...inv(282.480936) }, { id: 'kml', label: 'kilometres per litre (km/L)', ...inv(100) }] },
];
export const category = (id) => CATEGORIES.find((c) => c.id === id);
/** Convert a value in one unit to every unit of its category. Returns [{ id, label, value }]. */
export function convert(catId, value, fromId) {
  const cat = category(catId), from = cat?.units.find((u) => u.id === fromId);
  if (!cat || !from || !Number.isFinite(value)) return null;
  const base = from.toBase(value);
  return cat.units.map((u) => ({ id: u.id, label: u.label, value: u.fromBase(base) }));
}
/** Format with up to 6 significant digits and no trailing zeros. */
export function fmt(v) {
  if (!Number.isFinite(v)) return '–';
  if (v === 0) return '0';
  const a = Math.abs(v), s = a >= 1e6 || a < 1e-4 ? v.toExponential(4) : String(parseFloat(v.toPrecision(6)));
  return s.replace(/\.?0+e/, 'e');
}

// ---- bolt torque estimate: T = K x d x F, with F a fraction of the proof load ----
export const NM_PER_LBFT = 1.3558179483;
export const LUBE = { dry: { name: 'Dry, plain steel threads', k: 0.2 }, oiled: { name: 'Lightly oiled threads', k: 0.15 }, antiseize: { name: 'Anti-seize compound', k: 0.12 } };
export const METRIC_CLASSES = { '4.8': { proofMPa: 310 }, '8.8': { proofMPa: 580 }, '10.9': { proofMPa: 830 }, '12.9': { proofMPa: 970 } };
export const SAE_GRADES = { '2': { proofMPa: 379 }, '5': { proofMPa: 586 }, '8': { proofMPa: 827 } };
export const METRIC_SIZES = [{ id: 'M6', d: 6, pitch: 1.0, as: 20.1 }, { id: 'M8', d: 8, pitch: 1.25, as: 36.6 }, { id: 'M10', d: 10, pitch: 1.5, as: 58.0 }, { id: 'M12', d: 12, pitch: 1.75, as: 84.3 }, { id: 'M14', d: 14, pitch: 2.0, as: 115 }, { id: 'M16', d: 16, pitch: 2.0, as: 157 }, { id: 'M20', d: 20, pitch: 2.5, as: 245 }];
export const SAE_SIZES = [{ id: '1/4-20', d: 6.35, as: 20.5 }, { id: '5/16-18', d: 7.9375, as: 33.8 }, { id: '3/8-16', d: 9.525, as: 50.0 }, { id: '7/16-14', d: 11.1125, as: 68.6 }, { id: '1/2-13', d: 12.7, as: 91.5 }, { id: '9/16-12', d: 14.2875, as: 117.4 }, { id: '5/8-11', d: 15.875, as: 145.8 }, { id: '3/4-10', d: 19.05, as: 215.5 }];
/** Estimated tightening torque for a general-purpose bolt. The vehicle maker's figure always wins. */
export function boltTorque({ diameterMm, stressAreaMm2, proofMPa, k, preloadFraction = 0.75 }) {
  const proofLoadN = proofMPa * stressAreaMm2, preloadN = preloadFraction * proofLoadN, torqueNm = k * (diameterMm / 1000) * preloadN;
  return { proofLoadN, preloadN, torqueNm, torqueLbFt: torqueNm / NM_PER_LBFT, preloadFraction };
}
export const sizeTable = (system, cls, k) => (system === 'metric' ? METRIC_SIZES : SAE_SIZES).map((s) => ({ ...s, ...boltTorque({ diameterMm: s.d, stressAreaMm2: s.as, proofMPa: (system === 'metric' ? METRIC_CLASSES : SAE_GRADES)[cls].proofMPa, k }) }));

// ---- torque wrench with an extension or crowfoot in line with the wrench ----
/** What to set the wrench to so the fastener gets `desired`: desired x L / (L + E). */
export const extensionSetting = (desired, wrenchLength, extensionLength) => (desired * wrenchLength) / (wrenchLength + extensionLength);
/** The torque the fastener actually receives for a wrench setting. */
export const extensionActual = (setting, wrenchLength, extensionLength) => (setting * (wrenchLength + extensionLength)) / wrenchLength;
