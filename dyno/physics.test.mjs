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
