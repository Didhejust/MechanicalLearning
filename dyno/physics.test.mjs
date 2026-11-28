import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../bays/hydraulics/rigs/physics.js';

const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-12, `${a} vs ${b}`);

test('100 N on 1 cm² into 10 cm² gives 1000 N', () => {
  near(P.outputForce(100, 1e-4, 10e-4), 1000);
});
test('pressure = F / A', () => near(P.pressure(100, 1e-4), 1e6));
test('distance ratio is inverse of force ratio', () => {
  const d2 = P.outputDistance(0.10, 1e-4, 10e-4);
  near(d2, 0.01);
  // work in = work out
  near(100 * 0.10, P.outputForce(100, 1e-4, 10e-4) * d2);
});
test('areaFromDiameter', () => near(P.areaFromDiameter(0.1), Math.PI * 0.0025));
test('cylinderSpeed = Q / A', () => near(P.cylinderSpeed(1e-4, 1e-3), 0.1));
test('cylinder retract uses annulus area', () => {
  const ext = P.cylinderForce(1e7, 1e-3, { rodAreaM2: 4e-4 });
  const ret = P.cylinderForce(1e7, 1e-3, { rodAreaM2: 4e-4, retracting: true });
  near(ext, 10000); near(ret, 6000);
});
test('relief valve caps pressure and sets reliefOpen', () => {
  const ok = P.systemPressure({ loadForceN: 5000, pistonAreaM2: 1e-3, reliefSettingPa: 1e7 });
  assert.equal(ok.reliefOpen, false); near(ok.pressurePa, 5e6);
  const over = P.systemPressure({ loadForceN: 20000, pistonAreaM2: 1e-3, reliefSettingPa: 1e7 });
  assert.equal(over.reliefOpen, true); near(over.pressurePa, 1e7);
});
test('pumpFlow', () => near(P.pumpFlow(10e-6, 1200), 2e-4));
test('conversions', () => {
  near(P.paToBar(1e5), 1); near(P.paToPsi(6894.757), 1);
  near(P.nToKgf(9.80665), 1); near(P.lpmToM3s(60), 0.001);
  near(P.m3sToLpm(0.001), 60);
});

test('circuit: pump off means no flow and the cylinder holds', () => {
  const s = P.circuitState({ pumpOn: false, rpm: 1500, lever: 'extend', loadN: 1000, position: 0.5 });
  assert.equal(s.flow, 0); assert.equal(s.speed, 0); assert.equal(s.moving, false);
});
test('circuit: hold sends flow to tank at low pressure', () => {
  const s = P.circuitState({ pumpOn: true, rpm: 1500, lever: 'hold', loadN: 50000, position: 0.5 });
  assert.equal(s.speed, 0); assert.ok(P.paToBar(s.pressurePa) < 10); assert.equal(s.tankFlow, s.flow);
});
test('circuit: more rpm is faster, not stronger', () => {
  const a = P.circuitState({ pumpOn: true, rpm: 1000, lever: 'extend', loadN: 20000, position: 0.2 });
  const b = P.circuitState({ pumpOn: true, rpm: 2000, lever: 'extend', loadN: 20000, position: 0.2 });
  near(b.speed, a.speed * 2); near(b.pressurePa, a.pressurePa);
  near(a.pressurePa, 20000 / a.aPiston);
});
test('circuit: overload trips the relief valve and stalls', () => {
  const s = P.circuitState({ pumpOn: true, rpm: 1500, lever: 'extend', loadN: 120000, position: 0.2 });
  assert.equal(s.reliefOpen, true); assert.equal(s.reason, 'overload'); assert.equal(s.speed, 0);
});
test('circuit: retracting is faster (smaller annulus) than extending', () => {
  const e = P.circuitState({ pumpOn: true, rpm: 1500, lever: 'extend', loadN: 1000, position: 0.5 });
  const r = P.circuitState({ pumpOn: true, rpm: 1500, lever: 'retract', loadN: 1000, position: 0.5 });
  assert.ok(-r.speed > e.speed);
});
test('circuit: end of stroke opens relief', () => {
  const s = P.circuitState({ pumpOn: true, rpm: 1500, lever: 'extend', loadN: 1000, position: 1 });
  assert.equal(s.reliefOpen, true); assert.equal(s.reason, 'end-of-stroke');
});
