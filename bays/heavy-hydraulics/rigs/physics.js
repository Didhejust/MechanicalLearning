// Pure heavy-equipment hydraulics physics. Units: bar, L/min, cc/rev, mm, kW, N·m. No DOM.
export const G = 9.81;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const OIL_DENSITY = 860; // kg/m³

// ---- basic power, flow and force ----
/** Hydraulic power in kW: pressure (bar) × flow (L/min) ÷ 600. */
export const hydraulicPowerKw = (pBar, qLpm) => (pBar * qLpm) / 600;
/** Flow of a pump in L/min from displacement (cc/rev), speed (rpm) and volumetric efficiency. */
export const pumpFlowLpm = (ccRev, rpm, volEff = 1) => (ccRev * rpm * volEff) / 1000;
/** Shaft power needed to drive a pump delivering pBar at qLpm, with overall efficiency. */
export const pumpInputKw = (pBar, qLpm, overallEff = 0.85) => hydraulicPowerKw(pBar, qLpm) / overallEff;
export const kwToHp = (kw) => kw * 1.341022;
/** Motor speed in rpm from the flow it receives (L/min), displacement (cc/rev) and volumetric efficiency. */
export const motorSpeedRpm = (qLpm, ccRev, volEff = 1) => (qLpm * 1000 * volEff) / ccRev;
/** Motor torque in N·m from the pressure drop (bar) across it and its displacement (cc/rev): Δp × V ÷ (20π). */
export const motorTorqueNm = (dpBar, ccRev, mechEff = 1) => ((dpBar * ccRev) / (20 * Math.PI)) * mechEff;
const area = (d) => (Math.PI / 4) * d * d;
/** Cylinder area in mm²: the full bore, or the annulus (bore minus rod) when retracting. */
export const cylinderAreaMm2 = (boreMm, rodMm, retract = false) => (retract ? area(boreMm) - area(rodMm) : area(boreMm));
/** Cylinder force in kN: pressure (bar) × area (mm²) ÷ 10,000. */
export const cylinderForceKn = (pBar, boreMm, rodMm, retract = false) => (pBar * cylinderAreaMm2(boreMm, rodMm, retract)) / 10000;
/** Piston speed in m/s from the flow (L/min) into the cylinder and its area (mm²). */
export const cylinderSpeedMs = (qLpm, areaMm2) => (qLpm / 60000) / (areaMm2 * 1e-6);
export const strokeTimeS = (strokeMm, speedMs) => (speedMs > 0 ? strokeMm / 1000 / speedMs : Infinity);
/** Pressure (bar) needed to hold a mass (kg) on a cylinder of the given area (mm²). */
export const holdingPressureBar = (massKg, areaMm2) => (massKg * G) / (areaMm2 * 1e-6) / 1e5;

// ---- system types: open center, closed center (pressure compensated) and load sensing ----
export const SYSTEMS = { open: 'Open center (fixed pump)', closed: 'Closed center (pressure compensated)', ls: 'Load sensing' };
/**
 * Pump pressure, flow and losses for functions that each ask for a pressure (bar) and a flow (L/min).
 * open: a fixed pump always delivers pumpMax and the spare flow is dumped at the highest load pressure.
 * closed: a pump holds a constant pressure (setBar) and varies its flow to match demand.
 * ls: the pump holds the highest load pressure plus a margin and varies its flow to match demand.
 */
export function systemModes({ loads, mode, margin = 20, setBar = 280, reliefBar = 350, pumpMax = 160, overallEff = 0.85 }) {
  const active = loads.filter((l) => l.q > 0), demand = active.reduce((s, l) => s + l.q, 0), pLoad = active.length ? Math.max(...active.map((l) => l.p)) : 0;
  const delivered = Math.min(demand, pumpMax), scale = demand > 0 ? delivered / demand : 1, starved = demand > pumpMax;
  const usefulKw = active.reduce((s, l) => s + hydraulicPowerKw(l.p, l.q * scale), 0);
  let p, q;
  if (mode === 'open') { q = pumpMax; p = active.length ? Math.min(pLoad, reliefBar) : 5; }
  else if (mode === 'closed') { q = delivered; p = active.length ? Math.max(setBar, pLoad) : setBar; }
  else { q = delivered; p = active.length ? Math.min(pLoad + margin, reliefBar) : margin; }
  p = Math.min(p, reliefBar);
  const hydKw = hydraulicPowerKw(p, q), inputKw = pumpInputKw(p, q, overallEff), wastedKw = Math.max(0, hydKw - usefulKw), heatKw = Math.max(0, inputKw - usefulKw);
  return { pumpBar: p, pumpLpm: q, demandLpm: demand, deliveredLpm: delivered, starved, hydKw, usefulKw, wastedKw, inputKw, heatKw, efficiencyPct: inputKw > 0 ? (usefulKw / inputKw) * 100 : 0 };
}
/** Oil temperature (°C) after a number of minutes with a steady heat load: a simple lumped model. */
export function oilTempC({ heatKw, minutes, ambientC = 25, startC, coolKwPerK = 0.9, capKjPerK = 500 }) {
  const t0 = startC ?? ambientC, tInf = ambientC + heatKw / coolKwPerK, tau = capKjPerK / coolKwPerK / 60;
  return tInf + (t0 - tInf) * Math.exp(-minutes / tau);
}
export const OIL_LIMIT_C = 80; // above this oil ages quickly and seals suffer

// ---- valves ----
/** Flow through an orifice in L/min: Cd × A × √(2Δp ÷ ρ). */
export const orificeFlowLpm = (cd, areaMm2, dpBar, density = OIL_DENSITY) => cd * (areaMm2 * 1e-6) * Math.sqrt((2 * Math.max(dpBar, 0) * 1e5) / density) * 60000;
/** Spool opening area (mm²) for a joystick position 0 to 1, with a small dead band. */
export const spoolAreaMm2 = (pos, maxMm2, deadband = 0.08) => (pos <= deadband ? 0 : maxMm2 * ((pos - deadband) / (1 - deadband)));
/** Flow to an actuator through a spool. Without a compensator the pressure drop across the spool is supply minus load. With one it stays at dpSetBar. */
export function spoolFlowLpm({ pos, maxAreaMm2 = 60, cd = 0.62, supplyBar, loadBar, compensated = false, dpSetBar = 10 }) {
  const a = spoolAreaMm2(pos, maxAreaMm2), dp = compensated ? Math.min(dpSetBar, Math.max(supplyBar - loadBar, 0)) : Math.max(supplyBar - loadBar, 0);
  return orificeFlowLpm(cd, a, dp);
}
/** Split limited flow between functions in proportion to demand. */
export function shareFlow(demands, available) {
  const total = demands.reduce((s, d) => s + d, 0);
  return total <= available || total === 0 ? demands.slice() : demands.map((d) => (d * available) / total);
}
/** Steering priority: the steering function takes what it needs first and the others share the rest. */
export function priorityFlow({ steering, others, available }) {
  const s = Math.min(steering, available), rest = shareFlow(others, available - s);
  return { steering: s, others: rest };
}
/** Speed (m/s) at which a held load sinks when the line to the cylinder is cut and no load-holding valve is fitted. The escape is an orifice of holeMm2 at the holding pressure. */
export function loadDropSpeedMs({ massKg, boreMm, holeMm2 = 50, counterbalance = false }) {
  if (counterbalance) return 0;
  const a = area(boreMm), p = holdingPressureBar(massKg, a);
  return cylinderSpeedMs(orificeFlowLpm(0.62, holeMm2, p), a);
}
/** Height lost (m) in a given time as the load sinks and the pressure falls with the load held. A counterbalance valve keeps this at zero. */
export function loadDropM({ massKg, boreMm, holeMm2 = 50, counterbalance = false, seconds, strokeM = 1.2 }) {
  if (counterbalance) return 0;
  let h = 0; const dt = 0.01;
  for (let t = 0; t < seconds && h < strokeM; t += dt) h += loadDropSpeedMs({ massKg, boreMm, holeMm2 }) * dt;
  return Math.min(h, strokeM);
}

// ---- hydrostatic drive ----
/** A closed-loop drive: a variable pump (swash −1 to 1) feeding a motor. loadNm is the torque the motor must supply. */
export function hydrostatic({ swash, pumpCc = 60, engineRpm = 2000, motorCc = 80, loadNm = 0, pumpVolEff = 0.95, motorVolEff = 0.95, mechEff = 0.92, maxBar = 350, chargeBar = 25 }) {
  const flow = pumpFlowLpm(pumpCc, engineRpm, 1) * swash * pumpVolEff, speed = motorSpeedRpm(Math.abs(flow), motorCc, motorVolEff) * Math.sign(swash || 0);
  const need = (Math.abs(loadNm) * 20 * Math.PI) / (motorCc * mechEff), loopBar = Math.min(need, maxBar), maxNm = (maxBar * motorCc * mechEff) / (20 * Math.PI), stalled = Math.abs(loadNm) > maxNm && Math.abs(swash) > 0.02;
  const chargeLpm = pumpFlowLpm(pumpCc, engineRpm, 1) * 0.2, flushLpm = 8;
  return { flowLpm: flow, motorRpm: stalled ? 0 : speed, loopBar: stalled ? maxBar : loopBar, lowSideBar: chargeBar, torqueAvailNm: maxNm, stalled, chargeLpm, flushLpm, powerKw: hydraulicPowerKw(loopBar, Math.abs(flow)) };
}
/** Ground speed in km/h from the motor speed, the final drive ratio and the sprocket or wheel radius (m). */
export const groundSpeedKmh = (motorRpm, finalDrive, radiusM) => ((motorRpm / finalDrive) * 2 * Math.PI * radiusM * 60) / 1000;

// ---- lines and hoses ----
export const LINE_LIMITS = { suction: [0.6, 1.2], return: [1.5, 3], pressure: [3, 6] }; // m/s: rules of thumb
/** Fluid velocity in a line (m/s) from the flow (L/min) and the inner diameter (mm). */
export const lineVelocityMs = (qLpm, idMm) => (qLpm / 60000) / (area(idMm) * 1e-6);
export function lineStatus(kind, v) {
  const [lo, hi] = LINE_LIMITS[kind];
  if (v > hi * 1.25) return { id: 'high', label: 'Too fast: large losses, heat and noise' };
  if (v > hi) return { id: 'marginal', label: 'A little fast for this kind of line' };
  if (v < lo * 0.5) return { id: 'low', label: 'Very slow: the line is larger than it needs to be' };
  return { id: 'ok', label: 'Within the usual guideline' };
}
/** The smallest inner diameter (mm) that keeps the velocity at or below a limit. */
export const minLineIdMm = (qLpm, vMax) => Math.sqrt(((qLpm / 60000) / vMax) * 4 / Math.PI) * 1000;

// ---- contamination and failures ----
/** ISO 4406 code number for a particle count per mL. */
export const isoCode = (perMl) => (perMl <= 0.01 ? 1 : Math.max(1, Math.ceil(Math.log2(perMl / 0.01))));
export const isoString = ({ c4, c6, c14 }) => `${isoCode(c4)}/${isoCode(c6)}/${isoCode(c14)}`;
export const TARGETS = { servo: '16/14/11', piston: '18/16/13', gear: '19/17/14', cylinder: '20/18/15' };
/** Filter efficiency (percent) from a beta ratio: 1 − 1/β. */
export const filterEfficiencyPct = (beta) => (1 - 1 / Math.max(beta, 1)) * 100;
/** Particle count downstream of a filter. */
export const downstreamCount = (upstream, beta) => upstream / Math.max(beta, 1);
/** Vacuum (bar) at a pump inlet: lifting the oil plus friction in the suction line plus a strainer. */
export function suctionVacuumBar({ qLpm, idMm, lengthM, liftM = 0, viscosityCst = 46, strainerBar = 0.03 }) {
  const v = lineVelocityMs(qLpm, idMm), d = idMm / 1000, re = (v * d) / (viscosityCst * 1e-6), f = re < 2300 ? 64 / Math.max(re, 1) : 0.316 / Math.pow(re, 0.25);
  const friction = (f * (lengthM / d) * OIL_DENSITY * v * v) / 2 / 1e5, lift = (OIL_DENSITY * G * liftM) / 1e5;
  return friction + lift + strainerBar;
}
export const INLET_LIMIT_BAR = 0.2;
/** What a noisy pump is telling you. */
export function noiseDiagnosis({ vacuumBar, airLeakPct = 0, oilLevelPct = 100 }) {
  const cav = vacuumBar > INLET_LIMIT_BAR, aer = airLeakPct > 1 || oilLevelPct < 30;
  if (cav && aer) return { id: 'both', label: 'Cavitation and aeration together: gravel noise, foam and rapid damage' };
  if (cav) return { id: 'cavitation', label: 'Cavitation: a loud rattle like gravel or marbles. Vapour bubbles collapse and erode the pump.' };
  if (aer) return { id: 'aeration', label: 'Aeration: a whine or a moan, milky foamy oil and spongy, jerky movement. Air is being drawn in or mixed in.' };
  return { id: 'ok', label: 'Quiet running' };
}
/** Diagnose a slow function from a stall pressure test and a flow test. */
export function diagnoseSlow({ stallBar, reliefBar, flowNoLoad, flowAtPressure, ratedFlow, driftMmMin = 0 }) {
  const out = [], volEff = flowNoLoad > 0 ? flowAtPressure / flowNoLoad : 0;
  if (flowNoLoad < 0.9 * ratedFlow) out.push({ id: 'supply', label: 'Flow is low even with no load: check the oil level, the suction line, the strainer and the engine speed, and then pump wear' });
  if (volEff < 0.88) out.push({ id: 'pump', label: 'Flow falls a lot under pressure: the pump is worn and leaking internally' });
  if (stallBar < 0.93 * reliefBar) out.push({ id: 'relief', label: 'Pressure will not reach the relief setting: the relief valve is leaking or set low, or the pump is worn' });
  if (driftMmMin > 5) out.push({ id: 'cylinder', label: 'The cylinder drifts under load: leaking piston seals or a leaking valve' });
  if (!out.length) out.push({ id: 'ok', label: 'The pump and relief valve test well: look at the valve, the control and the load' });
  return { findings: out, volEffPct: volEff * 100 };
}
