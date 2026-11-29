// Pure braking calculations (SI units, no DOM). Simplified teaching models, not engineering-grade.
export const G = 9.80665;

export const kmhToMs = (kmh) => kmh / 3.6;
export const msToKmh = (ms) => ms * 3.6;
export const kineticEnergy = (massKg, speedMs) => 0.5 * massKg * speedMs * speedMs;
export const reactionDistance = (speedMs, reactionS) => speedMs * reactionS;
/** Distance to stop with constant friction coefficient mu (tire grip). */
export const brakingDistance = (speedMs, mu) => (speedMs * speedMs) / (2 * mu * G);
export const stoppingTime = (speedMs, mu) => speedMs / (mu * G);
/** Temperature rise of steel rotors soaking up energyJ. */
export const rotorTempRise = (energyJ, rotorMassKg = 8, specificHeat = 460) => energyJ / (rotorMassKg * specificHeat);

/** Disc brake: two pads clamp the disc. torque = 2 · mu · clamp · effective radius */
export const discTorque = ({ mu, clampN, effRadiusM }) => 2 * mu * clampN * effRadiusM;
/** Disc brake factor: friction produced per unit clamp force (not self-energizing). */
export const discBrakeFactor = (mu) => 2 * mu;
/**
 * Drum brake factor with one leading and one trailing shoe (simplified).
 * The leading shoe is dragged into the drum ("self-energizing"), the trailing shoe is pushed away.
 * g is a geometry constant (~1.2). Valid while mu·g < 1.
 */
export function drumBrakeFactor(mu, g = 1.2) {
  const k = mu * g;
  return k / (1 - k) + k / (1 + k);
}
export const drumTorque = ({ mu, actuationN, drumRadiusM, g }) => drumBrakeFactor(mu, g) * actuationN * drumRadiusM;

/** Friction coefficient of the pads as they heat up: constant until fadeStart, then falls linearly to muMin at fadeEnd. */
export function padMuAtTemp(tempC, { mu0 = 0.4, muMin = 0.2, fadeStart = 300, fadeEnd = 650 } = {}) {
  if (tempC <= fadeStart) return mu0;
  if (tempC >= fadeEnd) return muMin;
  return mu0 - (mu0 - muMin) * ((tempC - fadeStart) / (fadeEnd - fadeStart));
}

export const SURFACES = {
  dry: { label: 'Dry road', peak: 0.9, lockFrac: 0.75 },
  wet: { label: 'Wet road', peak: 0.6, lockFrac: 0.7 },
  ice: { label: 'Icy road', peak: 0.15, lockFrac: 0.8 },
};
export const PEAK_SLIP = 0.15;

/** Tire-road friction vs slip (0 = rolling freely, 1 = fully locked). Peaks near 15% slip. */
export function tireMu(slip, surface) {
  const { peak, lockFrac } = SURFACES[surface];
  const s = Math.min(1, Math.max(0, slip));
  if (s <= PEAK_SLIP) return peak * Math.sin((Math.PI / 2) * (s / PEAK_SLIP));
  return peak * (1 - (1 - lockFrac) * ((s - PEAK_SLIP) / (1 - PEAK_SLIP)));
}

/**
 * Quarter-car emergency stop with the pedal fully pressed.
 * Returns { distance, time, trace:[{t, v, slip, x}] } sampled every ~0.05 s.
 */
export function simulateStop({ speedMs, surface, abs, quarterMassKg = 400, wheelRadiusM = 0.3, wheelInertia = 1.2, maxTorque = 1800, dt = 0.002 }) {
  const fz = quarterMassKg * G;
  let v = speedMs, w = speedMs / wheelRadiusM, x = 0, t = 0, tb = 0, slip = 0, nextSample = 0, releasing = false;
  const trace = [];
  while (v > 0.2 && t < 60) {
    slip = v > 0.05 ? Math.max(0, (v - w * wheelRadiusM) / v) : 0;
    // ABS: release when slip passes 20%, reapply once it falls back under 12% (hysteresis)
    if (abs) { if (slip > 0.2) releasing = true; else if (slip < 0.12) releasing = false; }
    const cmd = abs && releasing ? 0 : maxTorque;
    const rate = 30000; // brake torque slew limit (Nm/s) so ABS is not instantaneous
    tb += Math.max(-rate * dt, Math.min(rate * dt, cmd - tb));
    const fx = tireMu(slip, surface) * fz;
    v -= (fx / quarterMassKg) * dt;
    w += ((fx * wheelRadiusM - tb) / wheelInertia) * dt;
    if (w < 0) w = 0;
    x += v * dt; t += dt;
    if (t >= nextSample) { trace.push({ t, v, slip, x }); nextSample += 0.05; }
  }
  trace.push({ t, v: 0, slip, x });
  return { distance: x, time: t, trace };
}
