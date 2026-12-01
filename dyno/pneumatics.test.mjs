import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../bays/pneumatics/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

test('air squeezes a lot, oil hardly at all', () => {
  assert.ok(P.airVolumeFraction(10) < 0.15); assert.ok(P.oilVolumeFraction(10) > 0.999);
  near(P.airVolumeFraction(0), 1);
});
test('Boyle: doubling absolute pressure halves the air volume', () => near(P.airVolumeFraction(P.ATM_BAR), 0.5));
test('governor has hysteresis', () => {
  assert.equal(P.governor(true, 125), false); assert.equal(P.governor(false, 100), true);
  assert.equal(P.governor(true, 110), true); assert.equal(P.governor(false, 110), false);
});
test('tank fills when loaded and stops at cut-out', () => {
  let p = 90, loaded = true;
  for (let i = 0; i < 2000; i++) { loaded = P.governor(loaded, p); p = P.stepTank(p, { loaded, rpm: 1000, dt: 1 }); }
  assert.ok(p <= 130 && p >= 100);
});
test('compressor cycles between cut-in and cut-out with a small leak', () => {
  let p = 110, loaded = false, min = 999, max = 0;
  for (let i = 0; i < 3000; i++) { loaded = P.governor(loaded, p); p = P.stepTank(p, { loaded, rpm: 1000, leak: 0.1, dt: 1 }); if (i > 500) { min = Math.min(min, p); max = Math.max(max, p); } }
  assert.ok(min >= 98 && max <= 130);
});
test('a big leak outruns the compressor', () => {
  let p = 120, loaded = true;
  for (let i = 0; i < 400; i++) { loaded = P.governor(loaded, p); p = P.stepTank(p, { loaded, rpm: 1000, leak: 1.5, dt: 1 }); }
  assert.ok(p < 60);
});
test('timeToFill', () => near(P.timeToFill(100, 125, 1000), 25 / 0.45));
test('faster engine fills faster', () => assert.ok(P.fillRate(2000) > P.fillRate(1000)));
test('chamber force = pressure × area', () => near(P.chamberForce(60, 30), 1800));
test('treadle pressure scales with pedal and caps at supply', () => { near(P.treadlePressure(0.5, 120), 60); near(P.treadlePressure(2, 120), 120); assert.equal(P.treadlePressure(-1, 120), 0); });
test('slack adjuster torque and cam multiply the force', () => {
  near(P.slackTorque(1000, 5.5), 5500); near(P.shoeForce(5500, 0.6), 9166.7, 0.001);
});
test('braking torque rises with air pressure', () => {
  const a = P.brakeChain({ pedal: 0.3, supplyPsi: 120, areaSqIn: 30, strokeIn: 1 }), b = P.brakeChain({ pedal: 0.8, supplyPsi: 120, areaSqIn: 30, strokeIn: 1 });
  assert.ok(b.wheel > a.wheel * 2);
});
test('bigger chamber gives more torque', () => assert.ok(P.brakeChain({ pedal: 0.5, supplyPsi: 120, areaSqIn: 36, strokeIn: 1 }).wheel > P.brakeChain({ pedal: 0.5, supplyPsi: 120, areaSqIn: 16, strokeIn: 1 }).wheel));
test('worn, out-of-adjustment brakes lose force', () => {
  near(P.strokeDerate(0.5), 1); assert.ok(P.strokeDerate(1.9) < 1);
  assert.ok(P.outOfAdjustment(2.2)); assert.equal(P.strokeDerate(2.6), 0);
  assert.ok(P.brakeChain({ pedal: 0.6, supplyPsi: 120, areaSqIn: 30, strokeIn: 2.3 }).wheel < P.brakeChain({ pedal: 0.6, supplyPsi: 120, areaSqIn: 30, strokeIn: 1 }).wheel / 2);
});
test('air brakes lag more than hydraulic, and more on longer vehicles', () => {
  assert.ok(P.brakeLagS(20) > P.hydraulicLagS(20)); assert.ok(P.brakeLagS(25) > P.brakeLagS(10));
  near(P.lagDistanceM(90, 0.4), 10);
});
test('spring brakes apply as air drops from 45 to 20 psi', () => {
  assert.equal(P.springApply(100), 0); assert.equal(P.springApply(10), 1); near(P.springApply(32.5), 0.5);
});
test('low-air warning comes before the springs start to apply', () => {
  assert.ok(P.lowAirWarning(59)); assert.ok(!P.lowAirWarning(61)); assert.ok(P.LOW_AIR > P.SPRING_START);
});
test('spring force and decel follow the apply fraction', () => { near(P.springBrakeForce(10), 2500); assert.equal(P.springDecel(100), 0); near(P.springDecel(10), 4); });
test('parking brake can only be released with enough air', () => { assert.ok(P.canReleaseParking(100)); assert.ok(!P.canReleaseParking(30)); });
test('leakStep never goes below zero', () => assert.equal(P.leakStep(1, 5, 1), 0));
test('tankPressureOverTime', () => { near(P.tankPressureOverTime(100, -2, 10), 80); assert.equal(P.tankPressureOverTime(5, -2, 10), 0); });
