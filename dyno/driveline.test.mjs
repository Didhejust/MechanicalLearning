import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../bays/driveline/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-6, `${a} vs ${b}`);

test('a straight joint has constant speed', () => { for (const t of [0, 45, 90, 200]) near(D.ujointRatio(0, t), 1); });
test('a bent joint is fastest at 0° and slowest at 90°', () => { near(D.ujointRatio(20, 0), 1 / Math.cos(20 * Math.PI / 180)); near(D.ujointRatio(20, 90), Math.cos(20 * Math.PI / 180)); });
test('speed variation grows with angle', () => { assert.ok(D.speedVariationPct(25) > D.speedVariationPct(10)); assert.equal(D.speedVariationPct(0), 0); near(D.speedVariationPct(20), 12.45, 0.01); });
test('output speed formula', () => near(D.ujointOutputSpeed(3000, 15, 0), 3000 / Math.cos(15 * Math.PI / 180)));
test('average speed over a turn is the input speed', () => {
  let sum = 0, n = 0; for (let t = 0; t < 360; t += 1) { sum += D.ujointRatio(25, t); n++; } near(sum / n, 1, 0.002);
});
test('output angle matches input angle at 0 and 180 degrees', () => { near(D.ujointOutAngle(30, 0), 0 + 1e-9, 1); near(Math.abs(D.ujointOutAngle(30, 180)), 180, 0.001); });
test('two equal joints cancel the speed variation', () => {
  for (const t of [0, 30, 77, 120, 200, 300]) near(D.pairedRatio(20, 20, t), 1, 0.001);
});
test('unequal angles leave some variation', () => {
  let min = 9, max = 0; for (let t = 0; t < 360; t += 5) { const r = D.pairedRatio(20, 10, t); min = Math.min(min, r); max = Math.max(max, r); }
  assert.ok(max - min > 0.02);
});
test('out-of-phase joints add variation instead of cancelling', () => {
  let min = 9, max = 0; for (let t = 0; t < 360; t += 5) { const r = D.pairedRatio(20, 20, t, 0); min = Math.min(min, r); max = Math.max(max, r); }
  assert.ok(max - min > 0.2);
});
test('final drive', () => {
  near(D.wheelRpmFromSpeed(100, 0.33), 803.4, 0.01); near(D.driveshaftRpm(800, 3.5), 2800); near(D.finalDriveRpm(2800, 3.5), 800); near(D.wheelTorque(100, 3.5), 350);
});
test('outer wheel is faster than inner in a turn', () => {
  const s = D.wheelSpeeds({ speedMs: 10, turnRadiusM: 10, turn: 'left' }); assert.ok(s.right > s.left); near(s.left, 10 * (10 - 0.8) / 10); near(s.right, 10 * 10.8 / 10);
  const r = D.wheelSpeeds({ speedMs: 10, turnRadiusM: 10, turn: 'right' }); assert.ok(r.left > r.right);
});
test('straight line gives equal wheel speeds', () => { const s = D.wheelSpeeds({ speedMs: 10, turnRadiusM: Infinity }); assert.equal(s.left, s.right); });
test('carrier speed is the average and spiders spin by half the difference', () => {
  near(D.diffCarrierSpeed(9.2, 10.8), 10); near(D.spiderSpeed(9.2, 10.8), -0.8); assert.equal(D.spiderSpeed(5, 5), 0);
});
test('a locker scrubs the tires in a turn, an open diff does not', () => {
  assert.equal(D.scrubPct('open', 9, 11), 0); assert.ok(D.scrubPct('locker', 9, 11) > 15); assert.ok(D.scrubPct('lsd', 9, 11) < D.scrubPct('locker', 9, 11));
});
test('open diff: the icy wheel limits both wheels', () => {
  const t = D.driveTorques({ type: 'open', inputTorque: 400, tractionL: 50, tractionR: 600 });
  near(t.left, 50); near(t.right, 50); near(t.total, 100); assert.ok(!D.moves(t.total));
});
test('limited-slip lets the grippy wheel pull more', () => {
  const t = D.driveTorques({ type: 'lsd', inputTorque: 400, tractionL: 50, tractionR: 600, bias: 3 });
  near(t.left, 50); near(t.right, 150); assert.ok(D.moves(t.total));
});
test('locker delivers everything the grippy wheel can take', () => {
  const t = D.driveTorques({ type: 'locker', inputTorque: 400, tractionL: 50, tractionR: 600 });
  near(t.total, 400); assert.ok(D.moves(t.total));
});
test('all types are equal with good grip on both wheels', () => {
  for (const type of D.DIFF_TYPES) near(D.driveTorques({ type, inputTorque: 300, tractionL: 600, tractionR: 600 }).total, 300);
});
test('torque never exceeds the input', () => {
  for (const type of D.DIFF_TYPES) { const t = D.driveTorques({ type, inputTorque: 200, tractionL: 500, tractionR: 500 }); assert.ok(t.total <= 200.0001); }
});
test('stuck open diff: ice wheel spins twice carrier speed, the other stops', () => {
  assert.deepEqual(D.iceWheelRatios({ type: 'open', moving: false }), { slow: 0, fast: 2 });
  assert.deepEqual(D.iceWheelRatios({ type: 'locker', moving: false }), { slow: 1, fast: 1 });
});
test('torque split by layout', () => {
  assert.deepEqual(D.torqueSplit('fwd'), [1, 0]); assert.deepEqual(D.torqueSplit('rwd'), [0, 1]); assert.deepEqual(D.torqueSplit('4wd'), [0.5, 0.5]);
});
test('AWD sends more torque to the axle with more grip', () => {
  const [f, r] = D.torqueSplit('awd', { frontGrip: 0.2, rearGrip: 0.9 }); assert.ok(r > f); near(f + r, 1);
});
test('axle mismatch is larger in tighter turns', () => { assert.ok(D.axleMismatchPct(6) > D.axleMismatchPct(20)); assert.equal(D.axleMismatchPct(Infinity), 0); });
test('part-time 4WD binds on grippy ground in a tight turn', () => {
  const m = D.axleMismatchPct(10);
  assert.equal(D.bindState(D.bindLevel('4wd', m, D.SURFACES.pavement.grip)), 'binding');
  assert.equal(D.bindState(D.bindLevel('4wd', m, D.SURFACES.snow.grip)), 'fine');
  assert.equal(D.bindLevel('awd', m, 0.9), 0);
});
