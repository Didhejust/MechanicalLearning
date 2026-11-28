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

/** Default open-center circuit used by station 3. */
export const CIRCUIT_DEFAULTS = {
  displacementM3: 20e-6,   // pump: 20 cc per revolution
  boreM: 0.08, rodM: 0.04, // cylinder bore and rod diameters
  strokeM: 0.5,
  reliefPa: 20e6,          // 200 bar
};

/**
 * One snapshot of the circuit.
 * lever: 'retract' | 'hold' | 'extend'; position: 0 (retracted) .. 1 (extended); loadN resists motion.
 * Returns flow (m³/s), pressure (Pa), signed speed (m/s, + = extending), and why things are as they are.
 */
export function circuitState({ pumpOn, rpm, lever, loadN, position }, params = {}) {
  const p = { ...CIRCUIT_DEFAULTS, ...params };
  const aPiston = areaFromDiameter(p.boreM);
  const aRod = areaFromDiameter(p.rodM);
  const aAnnulus = aPiston - aRod;
  const flow = pumpOn ? pumpFlow(p.displacementM3, rpm) : 0;
  const out = { flow, pressurePa: 0, speed: 0, moving: false, reliefOpen: false, reason: null,
    tankFlow: 0, returnFlow: 0, aPiston, aRod, aAnnulus };
  if (flow <= 0) { out.reason = 'pump-off'; return out; }
  if (lever === 'hold') {
    out.pressurePa = 3e5 + 4e5 * Math.min(1, flow / pumpFlow(p.displacementM3, 3000));
    out.tankFlow = flow; out.reason = 'hold';
    return out;
  }
  const extending = lever === 'extend';
  const area = extending ? aPiston : aAnnulus;
  const atEnd = extending ? position >= 1 : position <= 0;
  const sp = systemPressure({ loadForceN: loadN, pistonAreaM2: area, reliefSettingPa: p.reliefPa });
  if (atEnd) {
    out.pressurePa = p.reliefPa; out.reliefOpen = true; out.reason = 'end-of-stroke'; out.tankFlow = flow;
  } else if (sp.reliefOpen) {
    out.pressurePa = p.reliefPa; out.reliefOpen = true; out.reason = 'overload'; out.tankFlow = flow;
  } else {
    const v = cylinderSpeed(flow, area);
    out.pressurePa = sp.pressurePa; out.moving = true; out.reason = 'moving';
    out.speed = extending ? v : -v;
    out.returnFlow = v * (extending ? aAnnulus : aPiston);
  }
  return out;
}
