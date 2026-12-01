import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../bays/suspension/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

test('spring force and sag', () => { near(S.springForce(25000, 0.04), 1000); near(S.staticSag(400, 25000), 400 * S.G / 25000); });
test('natural frequency of 400 kg on 25 kN/m is about 1.26 Hz', () => near(S.naturalFreqHz(25000, 400), 1.258, 0.01));
test('stiffer spring means higher frequency', () => assert.ok(S.naturalFreqHz(40000, 400) > S.naturalFreqHz(20000, 400)));
test('damping ratio is 1 at critical damping', () => near(S.dampingRatio(S.criticalDamping(25000, 400), 25000, 400), 1));
test('damping labels', () => { assert.equal(S.dampingLabel(0.05), 'Bouncy'); assert.equal(S.dampingLabel(0.35), 'Well damped'); assert.equal(S.dampingLabel(2), 'Sluggish'); });
test('overshoot falls as damping rises', () => { assert.ok(S.percentOvershoot(0.1) > S.percentOvershoot(0.5)); assert.equal(S.percentOvershoot(1.2), 0); near(S.percentOvershoot(0.5), 16.3, 0.01); });
test('step response starts at 0 and ends at 1', () => {
  for (const z of [0.2, 1, 1.8]) { near(S.stepResponse(z, 8, 0), 0.0 + 1e-12, 1); assert.ok(Math.abs(S.stepResponse(z, 8, 20) - 1) < 1e-3, String(z)); }
});
test('underdamped step response overshoots, overdamped does not', () => {
  let maxU = 0, maxO = 0; for (let t = 0; t < 3; t += 0.01) { maxU = Math.max(maxU, S.stepResponse(0.2, 8, t)); maxO = Math.max(maxO, S.stepResponse(1.5, 8, t)); }
  assert.ok(maxU > 1.4); assert.ok(maxO <= 1.0001);
});
test('simulated overshoot matches the textbook value when damping is light', () => {
  const m = 400, k = 25000, c = 300, h = 0.05, z = S.dampingRatio(c, k, m);
  const out = S.simulate({ massKg: m, kNPerM: k, cNsPerM: c, road: S.stepRoad(h, 0.2, 0.04), duration: 5 });
  near((S.peak(out.body) / h - 1) * 100, S.percentOvershoot(z), 0.03);
});
test('a damper tied to the road passes extra shock to the body (overshoot above the textbook value)', () => {
  const m = 400, k = 25000, c = 4000, h = 0.05, z = S.dampingRatio(c, k, m);
  const out = S.simulate({ massKg: m, kNPerM: k, cNsPerM: c, road: S.stepRoad(h, 0.2, 0.04), duration: 5 });
  assert.ok((S.peak(out.body) / h - 1) * 100 > S.percentOvershoot(z));
});
test('body settles to the new road height', () => {
  const out = S.simulate({ massKg: 400, kNPerM: 25000, cNsPerM: 2200, road: S.stepRoad(0.05), duration: 6 });
  near(out.body.at(-1), 0.05, 0.02);
});
test('less damping gives more overshoot in simulation', () => {
  const run = (c) => S.peak(S.simulate({ massKg: 400, kNPerM: 25000, cNsPerM: c, road: S.stepRoad(0.05), duration: 3 }).body);
  assert.ok(run(300) > run(2500));
});
test('tire wear: positive camber wears the outer edge, negative the inner', () => {
  assert.equal(S.wearPattern(2, 0).edge, 'outer'); assert.equal(S.wearPattern(-2, 0).edge, 'inner'); assert.equal(S.wearPattern(0, 0).edge, 'even');
});
test('toe causes feathering and cuts tire life', () => { assert.ok(S.wearPattern(0, 0.4).feathered); assert.ok(!S.wearPattern(0, 0).feathered); assert.ok(S.tireLifePercent(0, 0.5) < S.tireLifePercent(0, 0)); assert.equal(S.tireLifePercent(0, 0), 100); });
test('car pulls toward the side with more positive camber', () => {
  assert.equal(S.pullDirection({ camberL: 1.5, camberR: 0, casterL: 4, casterR: 4 }).direction, 'left');
  assert.equal(S.pullDirection({ camberL: 0, camberR: 1.5, casterL: 4, casterR: 4 }).direction, 'right');
  assert.equal(S.pullDirection({ camberL: 0.2, camberR: 0.2, casterL: 4, casterR: 4 }).direction, 'none');
});
test('car pulls toward the side with less caster', () => assert.equal(S.pullDirection({ camberL: 0, camberR: 0, casterL: 2, casterR: 5 }).direction, 'left'));
test('self-centering rises with caster', () => assert.ok(S.selfCentering(6) > S.selfCentering(2)));
test('rack travel and steering ratio agree', () => {
  const ratio = S.steeringRatioFrom(8, 110); near(ratio, 13.75);
  near(S.roadWheelDeg(S.rackTravelMm(360, 8), 110), 360 / ratio);
});
test('lock to lock turns', () => near(S.turnsLockToLock(16, 35), 3.11, 0.01));
test('turning radius shrinks with more steering angle', () => { assert.ok(S.turningRadiusM(2.7, 30) < S.turningRadiusM(2.7, 10)); assert.equal(S.turningRadiusM(2.7, 0), Infinity); near(S.turningRadiusM(2.7, 45), 2.7); });
test('assisted steering takes less effort, most when stopped', () => {
  const man = S.steeringEffortNm({ type: 'manual', speedKmh: 0 }), hyd = S.steeringEffortNm({ type: 'hydraulic', speedKmh: 0 });
  assert.ok(hyd < man / 4); assert.ok(S.manualEffortNm(0) > S.manualEffortNm(100));
});
test('assist off (engine off) is as heavy as manual', () => near(S.steeringEffortNm({ type: 'hydraulic', speedKmh: 0, powerOn: false }), S.steeringEffortNm({ type: 'manual', speedKmh: 0 })));
test('electric assist fades with speed', () => assert.ok(S.assistFraction({ type: 'electric', speedKmh: 120 }) < S.assistFraction({ type: 'electric', speedKmh: 10 })));
