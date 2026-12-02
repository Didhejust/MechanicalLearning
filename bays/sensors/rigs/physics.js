// Pure sensor and engine-computer calculations (no DOM). Simplified teaching models.

// ---------- Sensors: input -> voltage -> what the computer thinks ----------
export const V_REF = 5, V_LOW = 0.2, V_HIGH = 4.8; // the computer treats anything outside this window as a wiring fault
const R25 = 2252, BETA = 3500, R_PULLUP = 2490;
export const thermistorOhms = (tempC) => R25 * Math.exp(BETA * (1 / (tempC + 273.15) - 1 / 298.15));
export const ectVoltage = (tempC, extraOhms = 0) => (V_REF * (thermistorOhms(tempC) + extraOhms)) / (thermistorOhms(tempC) + extraOhms + R_PULLUP);
export const ectFromVoltage = (v) => 1 / (1 / 298.15 + Math.log((R_PULLUP * v) / (V_REF - v) / R25) / BETA) - 273.15;
export const tpsVoltage = (pct) => 0.5 + 4 * (pct / 100);
export const tpsFromVoltage = (v) => ((v - 0.5) / 4) * 100;
export const mapVoltage = (kpa) => 0.5 + (4 * (kpa - 20)) / 85;
export const mapFromVoltage = (v) => 20 + ((v - 0.5) / 4) * 85;
export const mafVoltage = (gps) => 0.8 + 3.7 * Math.sqrt(gps / 250);
export const mafFromVoltage = (v) => 250 * ((v - 0.8) / 3.7) ** 2;

export const SENSORS = {
  ect: { label: 'Coolant temperature sensor (ECT)', short: 'Coolant temperature', unit: '°C', min: -30, max: 120, def: 90, toV: ectVoltage, fromV: ectFromVoltage, low: 'P0117', high: 'P0118', how: 'A thermistor: its resistance falls as it gets hot, so the voltage falls.' },
  tps: { label: 'Throttle position sensor (TPS)', short: 'Throttle position', unit: '%', min: 0, max: 100, def: 15, toV: tpsVoltage, fromV: tpsFromVoltage, low: 'P0122', high: 'P0123', how: 'A potentiometer on the throttle shaft: the wiper moves, so the voltage rises as the throttle opens.' },
  map: { label: 'Manifold pressure sensor (MAP)', short: 'Manifold pressure', unit: 'kPa', min: 20, max: 105, def: 35, toV: mapVoltage, fromV: mapFromVoltage, low: 'P0107', high: 'P0108', how: 'A small chip that bends with pressure. Higher pressure (less vacuum) gives higher voltage.' },
  maf: { label: 'Mass airflow sensor (MAF)', short: 'Airflow', unit: 'g/s', min: 2, max: 250, def: 4.5, toV: mafVoltage, fromV: mafFromVoltage, low: 'P0102', high: 'P0103', how: 'A heated wire in the intake. More air cools it faster, so more current is needed, which is turned into a voltage.' },
};
export const FAULTS = ['ok', 'open', 'ground', 'drift'];
/** What the sensor sends and what the computer concludes. fault: ok | open (pulled up to 5 V) | ground (shorted to 0 V) | drift (a corroded connector adds resistance). */
export function sensorState(id, input, fault = 'ok') {
  const s = SENSORS[id];
  let volts;
  if (fault === 'open') volts = V_REF;
  else if (fault === 'ground') volts = 0;
  else if (fault === 'drift') volts = id === 'ect' ? ectVoltage(input, 1200) : s.toV(input) * 0.88;
  else volts = s.toV(input);
  volts = Math.min(V_REF, Math.max(0, volts));
  const status = volts < V_LOW ? 'low' : volts > V_HIGH ? 'high' : 'ok';
  const ecuValue = status === 'ok' ? s.fromV(volts) : null;
  const code = status === 'low' ? s.low : status === 'high' ? s.high : null;
  return { volts, status, ecuValue, code, error: ecuValue == null ? null : ecuValue - input };
}

// ---------- Closed-loop fuel control ----------
/** Air through a 2.0 L engine in g/s for engine speed (rpm) and load (0..1). */
export const airFlowGps = (rpm, load) => (rpm / 120) * 2.0 * 1.2 * 0.85 * load;
export const STOICH = 14.7;
export const TRIM_LIMIT = 25;
export const FUEL_FAULTS = {
  none: { label: 'No fault' },
  vacuum: { label: 'Vacuum leak' },
  maf: { label: 'Dirty airflow sensor (reads low)' },
  injector: { label: 'Leaking injector (extra fuel)' },
  pump: { label: 'Weak fuel pump (low pressure)' },
};
export const MAF_READS = 0.85, INJECTOR_EXTRA = 0.08, PUMP_DELIVERY = 0.87;
/** The trim (percent) the computer must add (+) or remove (−) to bring the mixture back to ideal. */
export function requiredTrimPct({ rpm, load, fault = 'none', leakGps = 0.7 }) {
  const metered = airFlowGps(rpm, load);
  let air = metered, measured = metered, delivery = 1, extra = 1;
  if (fault === 'vacuum') air = metered + leakGps;       // unmetered air sneaks in at a steady rate
  if (fault === 'maf') measured = metered * MAF_READS;   // the computer thinks there is less air
  if (fault === 'injector') extra = 1 + INJECTOR_EXTRA;
  if (fault === 'pump') delivery = PUMP_DELIVERY;
  return (air / (measured * delivery * extra) - 1) * 100;
}
export const clampTrim = (v) => Math.max(-TRIM_LIMIT, Math.min(TRIM_LIMIT, v));
export const initialTrims = () => ({ stft: 0, ltft: 0 });
/** One step: short-term trim reacts quickly to the oxygen sensor, long-term trim slowly learns the average. */
export function stepTrims(t, required, dt) {
  const error = required - (t.stft + t.ltft);
  let stft = t.stft + error * 0.9 * dt, ltft = t.ltft;
  const move = stft * 0.08 * dt; stft -= move; ltft += move;
  ltft = clampTrim(ltft); stft = Math.max(-TRIM_LIMIT - ltft, Math.min(TRIM_LIMIT - ltft, stft));
  return { stft, ltft };
}
export const totalTrim = (t) => t.stft + t.ltft;
/** Mixture error left after the trims have done what they can (positive = still lean). */
export const residualPct = (t, required) => required - totalTrim(t);
export function trimStatus(t, required) {
  const total = totalTrim(t), res = residualPct(t, required);
  if (Math.abs(res) > 3) return { state: 'code', code: res > 0 ? 'P0171' : 'P0172', text: res > 0 ? 'Out of range: the mixture stays LEAN. Code P0171.' : 'Out of range: the mixture stays RICH. Code P0172.' };
  if (Math.abs(total) > 10) return { state: 'working', code: null, text: 'Working hard: the computer is compensating for a fault. No code yet, but the trims are a clue.' };
  return { state: 'ok', code: null, text: 'Healthy: the trims are small and the mixture is ideal.' };
}
/** Front oxygen sensor voltage: it switches when the mixture is near ideal, and sticks lean or rich when it is not. */
export function o2Volts(residual, t) {
  if (residual > 3) return 0.12 + 0.03 * Math.sin(t * 5);
  if (residual < -3) return 0.82 + 0.03 * Math.sin(t * 5);
  return 0.45 + 0.4 * Math.tanh(4 * Math.sin(2 * Math.PI * t * 0.9 + residual * 0.4));
}
/** Run the trims to a steady state (for tests and quick answers). */
export function settleTrims(required, seconds = 600, dt = 0.5) {
  let t = initialTrims(); for (let s = 0; s < seconds; s += dt) t = stepTrims(t, required, dt); return t;
}

// ---------- Live data ----------
export const CONDITIONS = [{ id: 'idle', label: 'Idle' }, { id: 'cruise', label: 'Cruise 2,500 rpm' }, { id: 'accel', label: 'Accelerating' }];
/** pid: { normal: [lo, hi] } or { normal: { idle: [lo, hi], ... } } or { text: 'Closed' } */
export function normalRange(pid, cond) {
  if (pid.text) return null;
  return Array.isArray(pid.normal) ? pid.normal : pid.normal[cond];
}
export function flagPid(pid, cond, value) {
  if (pid.text) return value === pid.text ? 'ok' : 'wrong';
  const [lo, hi] = normalRange(pid, cond);
  return value < lo ? 'low' : value > hi ? 'high' : 'ok';
}
export function flagsFor(pids, scenario, cond) {
  const out = {};
  for (const p of pids) out[p.id] = flagPid(p, cond, scenario.data[cond][p.id]);
  return out;
}
export const abnormal = (flags) => Object.entries(flags).filter(([, f]) => f !== 'ok').map(([id]) => id);
