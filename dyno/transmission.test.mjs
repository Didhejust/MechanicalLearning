import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../bays/transmission/rigs/physics.js';

const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

test('12 teeth driving 36 teeth gives ratio 3', () => near(T.gearRatio(12, 36), 3));
test('ratio slows output and multiplies torque', () => {
  near(T.outputRpm(900, 3), 300); near(T.outputTorque(50, 3, 1), 150);
});
test('power in is about power out (minus losses)', () => {
  const pin = T.power(50, 900), pout = T.power(T.outputTorque(50, 3, 0.97), T.outputRpm(900, 3));
  near(pout, pin * 0.97);
});
test('compound ratios multiply', () => near(T.overallRatio([3, 2, 1.5]), 9));
test('speed and rpm round-trip', () => near(T.rpmFromSpeed(T.speedFromRpm(3000, 1.4), 1.4), 3000));
test('lower gear gives more wheel force and lower road speed at the same rpm', () => {
  assert.ok(T.wheelForce(150, 3.6) > T.wheelForce(150, 0.8));
  assert.ok(T.speedFromRpm(4000, 3.6) < T.speedFromRpm(4000, 0.8));
});
test('1st gear accelerates faster than 5th from 20 km/h', () => {
  const v = T.kmhToMs(20);
  const a1 = T.driveStep({ v, gearIndex: 0, throttle: true }, 0.01).accel;
  const a5 = T.driveStep({ v, gearIndex: 4, throttle: true }, 0.01).accel;
  assert.ok(a1 > a5, `${a1} vs ${a5}`);
});
test('rev limiter cuts torque at the redline', () => {
  const v = T.speedFromRpm(6600, T.CAR.gears[0]);
  const s = T.driveStep({ v, gearIndex: 0, throttle: true }, 0.01);
  assert.equal(s.limiter, true); assert.equal(s.torque, 0);
});
test('coasting slows the car', () => {
  assert.ok(T.driveStep({ v: 20, gearIndex: 3, throttle: false }, 0.1).v < 20);
});
test('engine torque peaks mid-range', () => {
  assert.ok(T.engineTorque(3500) > T.engineTorque(1000)); assert.ok(T.engineTorque(3500) > T.engineTorque(6500));
});
test('clutch: slipping clutch makes heat, locked one does not', () => {
  const slip = T.clutchState({ engineRpm: 3000, plateRpm: 500, engagement: 0.4 });
  assert.ok(slip.heatW > 0 && !slip.locked);
  const lock = T.clutchState({ engineRpm: 3000, plateRpm: 3000, engagement: 1 });
  assert.ok(lock.locked); assert.equal(lock.heatW, 0);
});
test('clutch: more engagement passes more torque until engine torque', () => {
  const a = T.clutchState({ engineRpm: 3000, plateRpm: 500, engagement: 0.1 });
  const b = T.clutchState({ engineRpm: 3000, plateRpm: 500, engagement: 0.5 });
  assert.ok(b.passed > a.passed);
});
test('clutch: stall when engaging fully at standstill with low revs', () => {
  assert.equal(T.clutchState({ engineRpm: 800, plateRpm: 0, engagement: 1 }).stalls, true);
});
test('torque converter multiplies torque at stall, coupling at speed', () => {
  near(T.converterTorqueRatio(0), 2); near(T.converterTorqueRatio(0.9), 1);
  assert.ok(T.converterEfficiency(0) === 0); assert.ok(T.converterEfficiency(0.9) > 0.85);
});
