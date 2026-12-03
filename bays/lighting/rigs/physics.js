// Pure lighting physics: bulbs on a supply, beam range, and a lamp circuit with faults. No DOM.
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const NOMINAL_V = 13.2; // the voltage lamps are rated at (a running car)
export const LAMPS = {
  halogen: { name: 'Halogen', watts: 55, lumens: 1500, hours: 1000, kind: 'resistive' },
  hid: { name: 'HID (xenon)', watts: 35, lumens: 3200, hours: 2500, kind: 'regulated' },
  led: { name: 'LED', watts: 25, lumens: 2500, hours: 10000, kind: 'regulated' },
};
export const efficacy = (lamp) => LAMPS[lamp].lumens / LAMPS[lamp].watts;
export const WIRING = { direct: { name: 'Through the dash switch', ohms: 0.45 }, relay: { name: 'Through a relay', ohms: 0.06 } };

/** A lamp fed through some resistance in the wiring. Halogen is a resistor; HID and LED drivers hold power steady. */
export function lampState({ lamp = 'halogen', supplyV = 13.2, seriesOhms = 0.05 } = {}) {
  const L = LAMPS[lamp];
  let I, vL, flux;
  if (L.kind === 'resistive') {
    const R = (NOMINAL_V * NOMINAL_V) / L.watts;
    I = supplyV / (R + seriesOhms); vL = I * R;
    flux = L.lumens * Math.pow(vL / NOMINAL_V, 3.4);
  } else {
    const disc = supplyV * supplyV - 4 * seriesOhms * L.watts;
    I = disc < 0 ? supplyV / (2 * seriesOhms) : seriesOhms === 0 ? L.watts / supplyV : (supplyV - Math.sqrt(disc)) / (2 * seriesOhms);
    vL = supplyV - I * seriesOhms;
    flux = L.lumens * clamp((vL - 6) / 3, 0, 1);
  }
  return { current: I, lampV: vL, lumens: flux, brightness: flux / L.lumens, wastedW: I * I * seriesOhms, lampW: vL * I };
}
export const lifeYears = (lamp, hoursPerYear = 300) => LAMPS[lamp].hours / hoursPerYear;

// ---- beams and seeing distance ----
export const BEAMS = { low: { halogen: 12000, hid: 22000, led: 20000 }, high: { halogen: 30000, hid: 55000, led: 45000 } }; // candela toward the road
export const TARGETS = { pedestrian: { name: 'Pedestrian in dark clothes', rho: 0.05 }, car: { name: 'Unlit car', rho: 0.2 }, sign: { name: 'Road sign', rho: 0.5 } };
export const DETECT = 0.375; // illumination on a target (lux x reflectance) needed to notice it
export const aimFactor = (errDeg) => clamp(1 + 0.35 * errDeg, 0.3, 1.8); // positive error = aimed too high
export const glarePct = (errDeg, beam) => (beam === 'high' ? 100 : Math.round(clamp(10 + 45 * Math.max(0, errDeg), 10, 100)));
export const aimError = (aimDeg, rearLoadKg) => aimDeg + (0.4 * rearLoadKg) / 100;
export function seeingDistanceM({ lamp = 'halogen', beam = 'low', target = 'pedestrian', clarityPct = 100, errDeg = 0 } = {}) {
  const I = BEAMS[beam][lamp] * (clarityPct / 100) * aimFactor(errDeg);
  return Math.sqrt((I * TARGETS[target].rho) / DETECT);
}
export const stoppingDistanceM = (speedKmh, reactionS = 1.5, mu = 0.7) => { const v = speedKmh / 3.6; return v * reactionS + (v * v) / (2 * mu * 9.81); };
/** The fastest speed from which you can still stop inside the distance you can see. */
export function safeSpeedKmh(seeingM, reactionS = 1.5, mu = 0.7) {
  const a = 1 / (2 * mu * 9.81), b = reactionS, c = -seeingM;
  return ((-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a)) * 3.6;
}
export const overdriving = (speedKmh, seeingM) => stoppingDistanceM(speedKmh) > seeingM;

// ---- the lamp circuit and its faults ----
export const FAULTS = { none: 'No fault', fuse: 'Blown fuse', switch: 'Worn switch contacts', relay: 'Failed relay', connector: 'Corroded connector', ground: 'Corroded ground', bulb: 'Burnt-out bulb' };
export const POINTS = { B: 'Battery +', F: 'After the fuse', S: 'Relay coil feed (after the switch)', K: 'Relay output', L: 'Lamp +', G: 'Lamp ground side' };
/** Voltages at six test points, measured against the chassis, for a headlamp circuit with one fault. */
export function lampCircuit({ fault = 'none', battV = 12.6, watts = 55 } = {}) {
  const lampR = (NOMINAL_V * NOMINAL_V) / watts;
  const els = [
    { node: 'F', R: fault === 'fuse' ? Infinity : 0.01 },
    { node: 'K', R: fault === 'relay' || fault === 'switch' ? Infinity : 0.03 },
    { node: 'L', R: fault === 'connector' ? 1.0 : 0.02 },
    { node: 'G', R: fault === 'bulb' ? Infinity : lampR },
    { node: '0', R: fault === 'ground' ? 0.9 : 0.02 },
  ];
  const open = els.findIndex((e) => e.R === Infinity), v = { B: battV };
  let I = 0;
  if (open < 0) {
    const total = els.reduce((s, e) => s + e.R, 0); I = battV / total; let cum = 0;
    for (const e of els) { cum += e.R; v[e.node] = battV - I * cum; }
  } else els.forEach((e, i) => { v[e.node] = i < open ? battV - 0 : 0; });
  v.S = fault === 'fuse' || fault === 'switch' ? 0 : battV;
  v.G = Math.max(0, v.G); delete v['0'];
  const lampV = Math.max(0, v.L - v.G), flux = Math.pow(lampV / NOMINAL_V, 3.4), brightness = open >= 0 ? 0 : flux;
  const status = brightness < 0.05 ? 'off' : brightness < 0.7 ? 'dim' : 'on';
  return { ...v, current: I, lampV: open >= 0 ? (fault === 'bulb' ? v.L - v.G : 0) : lampV, brightness, status, fault };
}
/** True when a reading is within 0.3 V of 0 V or of the battery. */
export const reads = (volts, battV = 12.6) => (volts < 0.3 ? 'zero' : battV - volts < 0.3 ? 'battery' : 'partial');
