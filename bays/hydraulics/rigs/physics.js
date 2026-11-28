// Pure hydraulics calculations. SI units internally (N, m, m², Pa, m³/s). No DOM.
export const G = 9.80665;

export const pressure = (forceN, areaM2) => forceN / areaM2;
export const outputForce = (f1, a1, a2) => (f1 * a2) / a1;
export const outputDistance = (d1, a1, a2) => (d1 * a1) / a2;
export const areaFromDiameter = (d) => (Math.PI * d * d) / 4;
export const cylinderSpeed = (flowM3s, areaM2) => flowM3s / areaM2;

/** Force a cylinder can push (extend) or pull (retract, rod takes up space: annulus area). */
export function cylinderForce(pressurePa, areaM2, { rodAreaM2 = 0, retracting = false } = {}) {
  return pressurePa * (retracting ? areaM2 - rodAreaM2 : areaM2);
}

/** Pressure the load asks for, capped by the relief valve. */
export function systemPressure({ loadForceN, pistonAreaM2, reliefSettingPa }) {
  const needed = loadForceN / pistonAreaM2;
  const reliefOpen = needed > reliefSettingPa;
  return { pressurePa: reliefOpen ? reliefSettingPa : needed, neededPa: needed, reliefOpen };
}

/** displacement in m³/rev, rpm → m³/s */
export const pumpFlow = (displacementM3, rpm) => (displacementM3 * rpm) / 60;

export const paToBar = (pa) => pa / 1e5;
export const paToPsi = (pa) => pa / 6894.757;
export const nToKgf = (n) => n / G;
export const lpmToM3s = (lpm) => lpm / 60000;
export const m3sToLpm = (m3s) => m3s * 60000;
export const cm2ToM2 = (cm2) => cm2 / 1e4;
