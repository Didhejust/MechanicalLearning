import test from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../bays/heavy-hydraulics/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('hydraulic power: 200 bar at 100 L/min is 33.3 kW', () => { near(H.hydraulicPowerKw(200, 100), 33.33, 0.01); });
test('pump flow and input power', () => {
  near(H.pumpFlowLpm(100, 1800), 180, 1e-9); near(H.pumpFlowLpm(100, 1800, 0.95), 171, 1e-9); near(H.pumpInputKw(200, 100, 0.85), 39.2, 0.05); near(H.kwToHp(100), 134.1, 0.1);
});
test('motor: 100 cc/rev at 50 L/min turns 500 rpm and at 200 bar gives 318 N·m', () => {
  near(H.motorSpeedRpm(50, 100), 500, 1e-9); near(H.motorTorqueNm(200, 100), 318.3, 0.1); near(H.motorTorqueNm(200, 100, 0.9), 286.5, 0.1); near(H.motorSpeedRpm(50, 100, 0.95), 475, 1e-9);
});
test('cylinder: 100 mm bore at 200 bar pushes 157 kN, and less when retracting', () => {
  near(H.cylinderForceKn(200, 100, 50), 157.1, 0.1); near(H.cylinderForceKn(200, 100, 50, true), 117.8, 0.1); assert.ok(H.cylinderForceKn(200, 100, 50, true) < H.cylinderForceKn(200, 100, 50));
});
test('cylinder speed: 100 L/min into a 100 mm bore is 0.21 m/s and the retract stroke is faster', () => {
  const ext = H.cylinderSpeedMs(100, H.cylinderAreaMm2(100, 50)), ret = H.cylinderSpeedMs(100, H.cylinderAreaMm2(100, 50, true)); near(ext, 0.2122, 0.001); assert.ok(ret > ext); near(H.strokeTimeS(600, ext), 2.83, 0.01);
  assert.equal(H.strokeTimeS(600, 0), Infinity);
});
test('holding a 5 tonne load on a 100 mm cylinder needs about 62 bar', () => { near(H.holdingPressureBar(5000, H.cylinderAreaMm2(100, 50)), 62.4, 0.1); });
test('system modes: with a partial load, load sensing wastes the least and open center the most', () => {
  const loads = [{ p: 150, q: 60 }], o = { loads, pumpMax: 150 };
  const open = H.systemModes({ ...o, mode: 'open' }), closed = H.systemModes({ ...o, mode: 'closed' }), ls = H.systemModes({ ...o, mode: 'ls' });
  assert.ok(ls.wastedKw < closed.wastedKw); assert.ok(closed.wastedKw < open.wastedKw); near(open.usefulKw, 15, 1e-9); near(ls.usefulKw, 15, 1e-9); near(ls.pumpBar, 170, 1e-9); near(ls.pumpLpm, 60, 1e-9); near(open.pumpLpm, 150, 1e-9);
  assert.ok(ls.inputKw < closed.inputKw && closed.inputKw < open.inputKw);
});
test('with two functions, the pump pressure follows the highest load plus the margin', () => {
  const r = H.systemModes({ loads: [{ p: 120, q: 40 }, { p: 220, q: 50 }], mode: 'ls', margin: 20 }); near(r.pumpBar, 240, 1e-9); near(r.pumpLpm, 90, 1e-9); near(r.usefulKw, (120 * 40 + 220 * 50) / 600, 1e-9);
  assert.ok(r.wastedKw > 0);
});
test('nothing running: load sensing idles near the margin, open center near tank pressure', () => {
  const none = [{ p: 100, q: 0 }]; assert.ok(H.systemModes({ loads: none, mode: 'ls' }).pumpBar <= 20); assert.ok(H.systemModes({ loads: none, mode: 'open' }).pumpBar <= 5); assert.equal(H.systemModes({ loads: none, mode: 'closed' }).pumpBar, 280);
  assert.equal(H.systemModes({ loads: none, mode: 'ls' }).pumpLpm, 0);
});
test('demand beyond the pump flow starves the functions', () => {
  const r = H.systemModes({ loads: [{ p: 100, q: 120 }, { p: 100, q: 120 }], mode: 'ls', pumpMax: 160 }); assert.equal(r.starved, true); near(r.deliveredLpm, 160, 1e-9); near(r.usefulKw, hydraulicKw(100, 160), 1e-9);
  function hydraulicKw(p, q) { return H.hydraulicPowerKw(p, q); }
});
test('the relief valve caps the pressure', () => { assert.ok(H.systemModes({ loads: [{ p: 500, q: 10 }], mode: 'ls', reliefBar: 350 }).pumpBar <= 350); });
test('oil temperature rises toward a steady value that depends on the heat', () => {
  const t = (heat, m) => H.oilTempC({ heatKw: heat, minutes: m }); assert.ok(t(10, 30) > t(10, 5)); assert.ok(t(20, 30) > t(10, 30)); near(t(0, 30), 25, 1e-9); near(t(9, 1e6), 25 + 9 / 0.9, 1e-6); assert.ok(t(60, 120) > H.OIL_LIMIT_C); assert.ok(H.oilTempC({ heatKw: 30, minutes: 120, coolKwPerK: 0.45, ambientC: 35 }) > H.OIL_LIMIT_C);
});
test('orifice flow: Cd 0.62, 20 mm² and 10 bar is about 36 L/min and rises with the square root of the pressure drop', () => {
  near(H.orificeFlowLpm(0.62, 20, 10), 35.9, 0.3); near(H.orificeFlowLpm(0.62, 20, 40) / H.orificeFlowLpm(0.62, 20, 10), 2, 1e-9); assert.equal(H.orificeFlowLpm(0.62, 20, 0), 0);
});
test('a spool has a dead band and opens in proportion to the joystick', () => {
  assert.equal(H.spoolAreaMm2(0.05, 60), 0); near(H.spoolAreaMm2(1, 60), 60, 1e-9); near(H.spoolAreaMm2(0.54, 60), 30, 1e-9);
});
test('a pressure compensator keeps the speed the same whatever the load', () => {
  const o = { pos: 0.6, supplyBar: 250 }; const un = (l) => H.spoolFlowLpm({ ...o, loadBar: l }), co = (l) => H.spoolFlowLpm({ ...o, loadBar: l, compensated: true });
  assert.ok(un(50) > un(200) * 1.5); near(co(50), co(200), 1e-9); assert.ok(co(50) > 0);
});
test('flow sharing and steering priority', () => {
  const s = H.shareFlow([60, 60], 80); near(s[0], 40, 1e-9); near(s[1], 40, 1e-9); assert.deepEqual(H.shareFlow([30, 20], 80), [30, 20]);
  const p = H.priorityFlow({ steering: 50, others: [60, 60], available: 100 }); near(p.steering, 50, 1e-9); near(p.others[0], 25, 1e-9);
  near(H.priorityFlow({ steering: 120, others: [30], available: 100 }).steering, 100, 1e-9);
});
test('a burst hose drops the load fast without a counterbalance valve and not at all with one', () => {
  const o = { massKg: 5000, boreMm: 100 }; assert.ok(H.loadDropSpeedMs(o) > 0.3); assert.equal(H.loadDropSpeedMs({ ...o, counterbalance: true }), 0);
  assert.ok(H.loadDropM({ ...o, seconds: 2 }) > 0.5); assert.equal(H.loadDropM({ ...o, seconds: 5, counterbalance: true }), 0); assert.ok(H.loadDropM({ ...o, seconds: 100 }) <= 1.2);
});
test('hydrostatic drive: swash at zero means the motor stops and reversing the swash reverses the motor', () => {
  const z = H.hydrostatic({ swash: 0 }); assert.equal(z.flowLpm, 0); assert.equal(Math.abs(z.motorRpm), 0);
  const f = H.hydrostatic({ swash: 0.5 }), r = H.hydrostatic({ swash: -0.5 }); assert.ok(f.motorRpm > 0); near(r.motorRpm, -f.motorRpm, 1e-9);
  near(H.hydrostatic({ swash: 1, pumpCc: 60, engineRpm: 2000, motorCc: 80 }).motorRpm, (60 * 2000 / 1000) * 0.95 * 1000 / 80 * 0.95, 0.01);
});
test('a bigger motor gives more torque at lower speed', () => {
  const lo = H.hydrostatic({ swash: 1, motorCc: 160 }), hi = H.hydrostatic({ swash: 1, motorCc: 80 }); assert.ok(lo.motorRpm < hi.motorRpm); assert.ok(lo.torqueAvailNm > hi.torqueAvailNm * 1.9);
});
test('a load beyond the available torque stalls the drive and pins the pressure at the maximum', () => {
  const s = H.hydrostatic({ swash: 1, motorCc: 80, loadNm: 900 }); assert.equal(s.stalled, true); assert.equal(s.motorRpm, 0); assert.equal(s.loopBar, 350);
  const ok = H.hydrostatic({ swash: 1, motorCc: 80, loadNm: 200 }); assert.equal(ok.stalled, false); assert.ok(ok.loopBar < 350);
});
test('a stalled drive with the swash at zero is not flagged as a stall', () => { assert.equal(H.hydrostatic({ swash: 0, loadNm: 900 }).stalled, false); });
test('ground speed from the motor speed', () => { near(H.groundSpeedKmh(2000, 20, 0.25), 9.42, 0.01); });
test('line velocity: 100 L/min in a 25 mm line is 3.4 m/s, and the guideline limits depend on the line', () => {
  near(H.lineVelocityMs(100, 25), 3.395, 0.01); assert.equal(H.lineStatus('pressure', 3.4).id, 'ok'); assert.equal(H.lineStatus('suction', 3.4).id, 'high'); assert.equal(H.lineStatus('return', 3.4).id, 'marginal'); assert.equal(H.lineStatus('pressure', 0.5).id, 'low');
  near(H.lineVelocityMs(H.lineVelocityMs(1, 10) * 0 + 60, H.minLineIdMm(60, 1.2)), 1.2, 1e-9);
});
test('ISO 4406 code numbers follow the standard table', () => {
  assert.equal(H.isoCode(100), 14); assert.equal(H.isoCode(80), 13); assert.equal(H.isoCode(41), 13); assert.equal(H.isoCode(1500), 18); assert.equal(H.isoCode(2.0), 8); assert.equal(H.isoCode(5), 9);
  assert.equal(H.isoString({ c4: 1500, c6: 400, c14: 60 }), '18/16/13');
});
test('filter beta ratio: 200 is 99.5 percent', () => { near(H.filterEfficiencyPct(200), 99.5, 1e-9); near(H.filterEfficiencyPct(2), 50, 1e-9); near(H.downstreamCount(10000, 200), 50, 1e-9); });
test('suction vacuum grows with lift, flow and cold oil, and a long thin line cavitates the pump', () => {
  const o = { qLpm: 60, idMm: 38, lengthM: 1.5, liftM: 0.3 }, base = H.suctionVacuumBar(o);
  assert.ok(base < H.INLET_LIMIT_BAR); assert.ok(H.suctionVacuumBar({ ...o, liftM: 1 }) > base); assert.ok(H.suctionVacuumBar({ ...o, viscosityCst: 800 }) > base * 2); assert.ok(H.suctionVacuumBar({ ...o, idMm: 20 }) > H.INLET_LIMIT_BAR);
});
test('noise diagnosis separates cavitation from aeration', () => {
  assert.equal(H.noiseDiagnosis({ vacuumBar: 0.1 }).id, 'ok'); assert.equal(H.noiseDiagnosis({ vacuumBar: 0.4 }).id, 'cavitation'); assert.equal(H.noiseDiagnosis({ vacuumBar: 0.1, airLeakPct: 4 }).id, 'aeration'); assert.equal(H.noiseDiagnosis({ vacuumBar: 0.1, oilLevelPct: 20 }).id, 'aeration'); assert.equal(H.noiseDiagnosis({ vacuumBar: 0.4, airLeakPct: 4 }).id, 'both');
});
test('slow function diagnosis from a pressure and flow test', () => {
  const healthy = H.diagnoseSlow({ stallBar: 350, reliefBar: 350, flowNoLoad: 100, flowAtPressure: 95, ratedFlow: 100 }); assert.equal(healthy.findings[0].id, 'ok');
  const worn = H.diagnoseSlow({ stallBar: 300, reliefBar: 350, flowNoLoad: 100, flowAtPressure: 70, ratedFlow: 100 }).findings.map((f) => f.id); assert.ok(worn.includes('pump') && worn.includes('relief'));
  assert.ok(H.diagnoseSlow({ stallBar: 350, reliefBar: 350, flowNoLoad: 60, flowAtPressure: 58, ratedFlow: 100 }).findings.map((f) => f.id).includes('supply'));
  assert.ok(H.diagnoseSlow({ stallBar: 350, reliefBar: 350, flowNoLoad: 100, flowAtPressure: 96, ratedFlow: 100, driftMmMin: 30 }).findings.map((f) => f.id).includes('cylinder'));
});
