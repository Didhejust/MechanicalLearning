// Pure maths for the exhaust and emissions bay. No DOM. Everything is metric.
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export const STOICH_AFR = 14.7; // petrol: kg of air per kg of fuel for a complete burn
const AIR_DENSITY = 1.2, P_ATM = 101325, R_AIR = 287;

// ---------- Station 1: exhaust flow, back pressure, noise ----------
/** Intake air mass flow in g/s: displacement (L), speed (rpm), load 0..1 (throttle), volumetric efficiency. */
export const airMassGs = (displacementL, rpm, load, volEff = 0.85) => AIR_DENSITY * (displacementL / 1000) * (rpm / 120) * volEff * clamp(0.15 + 0.85 * load, 0, 1) * 1000;
/** Exhaust gas temperature in °C leaving the manifold. */
export const egtC = (load, rpm) => 250 + 550 * clamp(load, 0, 1) * (0.6 + 0.4 * clamp(rpm / 6500, 0, 1.2));
/** Gas density in kg/m³ at a temperature, treated as air at atmospheric pressure. */
export const gasDensity = (tempC) => P_ATM / (R_AIR * (tempC + 273.15));
/** Exhaust volume flow in m³/s. Burnt gas weighs air plus fuel. */
export const exhaustFlowM3s = (airGs, afr, tempC) => (airGs / 1000) * (1 + 1 / afr) / gasDensity(tempC);
export const pipeVelocityMs = (flowM3s, diameterMm) => flowM3s / (Math.PI * (diameterMm / 2000) ** 2);
export const MUFFLERS = {
  stock: { name: 'Stock muffler', K: 4, atten: 26 },
  sport: { name: 'Sport muffler', K: 2.5, atten: 15 },
  straight: { name: 'Straight-through', K: 1.2, atten: 6 },
};
export const CONVERTERS = {
  clean: { name: 'Healthy converter', K: 3 },
  clogged: { name: 'Clogged converter', K: 25 },
  removed: { name: 'Removed (illegal on the road)', K: 0.4 },
};
export const PIPE_K = 1.0;
/** Back pressure in kPa: the sum of each part's loss coefficient times the dynamic pressure of the gas in the pipe. */
export function backPressureKpa({ displacementL, rpm, load, diameterMm, muffler = 'stock', converter = 'clean', afr = STOICH_AFR }) {
  const T = egtC(load, rpm), Q = exhaustFlowM3s(airMassGs(displacementL, rpm, load), afr, T), v = pipeVelocityMs(Q, diameterMm);
  const K = PIPE_K + MUFFLERS[muffler].K + CONVERTERS[converter].K;
  return { kpa: K * 0.5 * gasDensity(T) * v * v / 1000, tempC: T, flowM3s: Q, velocityMs: v, K };
}
/** Rough share of engine power lost to pushing the exhaust out: 0.2 % per kPa. */
export const powerLossPct = (kpa) => clamp(0.2 * kpa, 0, 50);
export const NOISE_LIMIT_DB = 74;
/** Drive-by style noise in dB: an open pipe gets louder with speed and load, and the muffler takes some of it away. */
export const exhaustNoiseDb = (rpm, load, muffler = 'stock') => 86 + 20 * Math.log10(Math.max(rpm, 500) / 1000) + 5 * clamp(load, 0, 1) - MUFFLERS[muffler].atten;

// ---------- Station 2: air-fuel ratio, converter window, sensors, fuel trim ----------
export const lambdaFromAfr = (afr) => afr / STOICH_AFR;
export const afrFromLambda = (l) => l * STOICH_AFR;
/** Share of the exhaust that reaches the catalyst working temperature: half at 300 °C, 95 % by 375 °C. */
export const lightOff = (tempC) => 1 / (1 + Math.exp(-(tempC - 300) / 25));
/** Three-way converter efficiency 0..1 for each pollutant. Rich cleans NOx, lean cleans CO and HC, only the narrow middle does both. */
export function converterEfficiency({ lambda, tempC, health = 1 }) {
  const rich = lambda < 1 ? 1 : Math.exp(-(((lambda - 1) / 0.012) ** 2));
  const lean = lambda >= 1 ? 1 : Math.exp(-(((1 - lambda) / 0.02) ** 2));
  const hot = lightOff(tempC) * clamp(health, 0, 1);
  return { nox: rich * hot, co: lean * hot, hc: Math.min(1, lean * 1.02) * hot };
}
/** Engine-out emissions in g/km at an air-fuel ratio (lambda). */
export function engineOut(lambda) {
  const co = lambda < 1 ? 3 + 300 * (1 - lambda) : 3 * Math.exp(-(lambda - 1) * 20) + 0.5;
  const hc = 0.8 + (lambda < 1 ? 8 * (1 - lambda) : 0) + (lambda > 1.15 ? 6 * (lambda - 1.15) : 0);
  const nox = 6 * Math.exp(-(((lambda - 1.05) / 0.12) ** 2)) * 0.5 + 0.1;
  return { co, hc, nox };
}
export const LIMITS = { co: 1.0, hc: 0.1, nox: 0.06 }; // illustrative Euro 6 petrol limits in g/km
export function tailpipe({ lambda, tempC, health }) {
  const o = engineOut(lambda), e = converterEfficiency({ lambda, tempC, health });
  const out = { co: o.co * (1 - e.co), hc: o.hc * (1 - e.hc), nox: o.nox * (1 - e.nox) };
  return { engineOut: o, eff: e, out, pass: out.co <= LIMITS.co && out.hc <= LIMITS.hc && out.nox <= LIMITS.nox };
}
export const CONDITIONS = { new: ['New converter', 0.998], aged: ['Aged but healthy', 0.985], worn: ['Worn out', 0.9], dead: ['Dead', 0.3] };
/** Ratio of the swing of the rear sensor to the front sensor. A healthy converter keeps the rear one nearly flat. */
export const rearSwingRatio = (health) => clamp(0.08 + (1 - health) * 4.6, 0.05, 1);
export const P0420_RATIO = 0.5;
/** Narrowband oxygen sensor voltage: high when rich, low when lean, with a sharp step at lambda 1. */
export const narrowbandV = (lambda) => 0.1 + 0.8 / (1 + Math.exp((lambda - 1) / 0.004));
/** Misfires pass raw fuel into the converter where it burns and overheats it. */
export const catTempC = (baseC, misfirePct) => baseC + 30 * misfirePct;
export const CAT_DAMAGE_C = 950;
/** Closed-loop fuel trim. `errorPct` is how much leaner (+) or richer (−) the engine runs than the computer intends. */
export function fuelTrim({ errorPct, loop = 'closed' }) {
  const trim = loop === 'closed' ? clamp(errorPct, -25, 25) : 0, residual = errorPct - trim;
  const code = loop !== 'closed' ? null : trim >= 25 ? 'P0171' : trim <= -25 ? 'P0172' : null;
  return { trim, lambda: 1 + residual / 100, code, state: Math.abs(trim) >= 20 ? 'near the limit' : Math.abs(trim) >= 10 ? 'working hard' : 'normal' };
}

// ---------- Station 3: EGR, DPF, SCR ----------
/** Exhaust gas recirculation the computer asks for, in % of the intake charge. None when cold, idling or at full load. */
export function egrDemandPct({ load, coolantC }) {
  if (coolantC < 60 || load < 0.12 || load > 0.85) return 0;
  return Math.round(22 * Math.max(0, 1 - ((load - 0.45) / 0.4) ** 2));
}
export const EGR_VALVES = { ok: 'Working', closed: 'Stuck closed', open: 'Stuck open', clogged: 'Clogged with carbon' };
export function egrActualPct(demand, valve) {
  return valve === 'closed' ? 0 : valve === 'open' ? Math.max(demand, 25) : valve === 'clogged' ? Math.min(demand, 6) : demand;
}
export const noxRelative = (egrPct) => Math.exp(-0.07 * egrPct);
export const peakFlameC = (load, egrPct) => 1700 + 700 * clamp(load, 0, 1) - 14 * egrPct;
export function idleQuality(egrPct, load) {
  if (load >= 0.15) return { id: 'ok', label: 'Smooth' };
  const r = clamp((egrPct - 3) / 12, 0, 1);
  return r < 0.05 ? { id: 'ok', label: 'Smooth' } : r < 0.4 ? { id: 'rough', label: 'Slightly rough' } : r < 0.9 ? { id: 'bad', label: 'Rough' } : { id: 'stall', label: 'Stalls' };
}
export function egrCode(demand, actual) {
  if (demand > 8 && actual < demand * 0.5) return 'P0401';
  if (demand <= 2 && actual > 8) return 'P0402';
  return null;
}
export const DPF_TRIGGER = 60, DPF_WARN = 75, DPF_LIMP = 100;
/** Simulate a diesel particulate filter day by day. Loads are % of the filter's soot capacity. */
export function dpfSimulate({ days, tripKm, tripsPerDay = 1, avgExhaustC, sootPctPerKm = 0.15 }) {
  const passive = Math.max(0, (avgExhaustC - 300) / 50) * 0.12;
  let load = 5; const loads = [load], events = []; let warnDay = null, limpDay = null;
  for (let d = 1; d <= days; d++) {
    const km = tripKm * tripsPerDay;
    load = Math.max(0, load + (sootPctPerKm - passive) * km);
    if (load >= DPF_TRIGGER && tripKm >= 25 && limpDay === null) { events.push({ day: d, type: 'regen' }); load = 5; }
    if (load >= DPF_WARN && warnDay === null) warnDay = d;
    if (load >= DPF_LIMP && limpDay === null) limpDay = d;
    loads.push(Math.min(load, 120));
  }
  return { loads, events, warnDay, limpDay, passivePctPerKm: passive, netPctPerKm: sootPctPerKm - passive };
}
export const dpfBackPressureKpa = (loadPct) => 5 + 0.3 * loadPct;
export const NOX_LIMIT_GKWH = 0.46; // illustrative heavy-duty limit
export const defQualityFactor = (c) => c >= 31 && c <= 34 ? 1 : c < 31 ? clamp((c / 31) ** 2, 0, 1) : clamp(1 - (c - 34) / 11, 0, 1);
/** SCR NOx conversion 0..1: needs heat, the right strength of DEF, and a healthy catalyst. */
export function scrConversion({ tempC, defConcPct, health = 1, defLevelPct = 100 }) {
  if (defLevelPct <= 0) return 0;
  const heat = tempC <= 150 ? 0 : tempC < 250 ? (tempC - 150) / 100 : tempC <= 450 ? 1 : clamp(1 - (tempC - 450) * 0.0015, 0.5, 1);
  return clamp(0.95 * heat * defQualityFactor(defConcPct) * clamp(health, 0, 1), 0, 0.95);
}
export const SCR_ENGINE_OUT = 4.0; // g/kWh of NOx before the SCR
export const defConsumptionLPer100km = (dieselLPer100km) => 0.04 * dieselLPer100km;
export const defRangeKm = (levelPct, tankL, dieselLPer100km) => (levelPct / 100) * tankL / defConsumptionLPer100km(dieselLPer100km) * 100;
export function defState(levelPct) { return levelPct <= 0 ? { id: 'empty', label: 'Empty: the engine power is cut' } : levelPct <= 10 ? { id: 'low', label: 'Low: refill soon' } : { id: 'ok', label: 'OK' }; }
