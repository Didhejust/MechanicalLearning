import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../bays/safety/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('kinetic energy: a 1,500 kg car at 50 km/h carries about 145 kJ, and doubling the speed quadruples it', () => {
  near(S.kineticEnergyKj(1500, 50), 144.7, 0.1); near(S.kineticEnergyKj(1500, 100) / S.kineticEnergyKj(1500, 50), 4, 1e-9);
});
test('crash deceleration: 50 km/h into a 0.6 m crumple zone is about 16 g and lasts about 86 ms', () => {
  near(S.crashDecelG(50, 0.6), 16.4, 0.1); near(S.crashDurationMs(50, 0.6), 86.4, 0.2);
});
test('a longer crumple zone lowers the deceleration in proportion, and a rigid car is far worse', () => {
  near(S.crashDecelG(50, 1.2), S.crashDecelG(50, 0.6) / 2, 1e-9); assert.ok(S.crashDecelG(50, 0.05) > 10 * S.crashDecelG(50, 0.6));
  near(S.crumpleForDecelM(50, 16.4), 0.6, 0.01); near(S.crashDecelG(100, 0.6), 4 * S.crashDecelG(50, 0.6), 1e-9);
});
test('crash force and the equivalent fall: 50 km/h is like a drop of about 10 m', () => {
  near(S.crashForceKn(1500, 50, 0.6), 241, 2); near(S.equivalentFallM(50), 9.83, 0.02); near(S.equivalentFallM(100) / S.equivalentFallM(50), 4, 1e-9);
});
test('occupant stopping distance grows with each restraint', () => {
  const d = (r) => S.occupantStopM({ crumpleM: 0.6, restraint: r }); assert.ok(d('none') < d('bag_only')); assert.ok(d('bag_only') < d('belt')); assert.ok(d('belt') < d('belt_pre')); assert.ok(d('belt_pre') < d('belt_pre_bag')); near(d('belt'), 0.57, 1e-9);
});
test('an unbelted occupant sees a deceleration an order of magnitude higher than a belted one', () => {
  const o = { speedKmh: 50, crumpleM: 0.6 }, none = S.occupantPeakG({ ...o, restraint: 'none' }), belt = S.occupantPeakG({ ...o, restraint: 'belt' }), full = S.occupantPeakG({ ...o, restraint: 'belt_pre_bag' });
  assert.ok(none > 8 * belt); near(belt, 17.3, 0.2); assert.ok(full < belt); near(full, 13.9, 0.3); assert.ok(S.occupantPeakG({ ...o, restraint: 'bag_only' }) > 3 * belt); assert.ok(S.occupantPeakG({ ...o, restraint: 'bag_only' }) < none);
});
test('injury bands rise with the deceleration', () => { assert.equal(S.injuryBand(15).id, 'low'); assert.equal(S.injuryBand(30).id, 'moderate'); assert.equal(S.injuryBand(60).id, 'severe'); assert.equal(S.injuryBand(150).id, 'fatal'); });
test('head travel: unbelted heads travel the furthest, belted heads are held, and the head strike rule follows', () => {
  const o = { speedKmh: 50, crumpleM: 0.6, tMs: 80 }; assert.ok(S.headTravelM({ ...o, restraint: 'none' }) > S.headTravelM({ ...o, restraint: 'belt' })); assert.ok(S.headTravelM({ ...o, restraint: 'belt' }) >= S.headTravelM({ ...o, restraint: 'belt_pre' }));
  assert.equal(S.headStrike({ speedKmh: 50, crumpleM: 0.6, restraint: 'none' }), true); assert.equal(S.headStrike({ speedKmh: 50, crumpleM: 0.6, restraint: 'belt_pre_bag' }), false);
  assert.equal(S.headStrike({ speedKmh: 20, crumpleM: 0.1, restraint: 'none' }), false);
});
test('restraint timing numbers are in the right order', () => { assert.ok(S.SENSOR_MS < S.PRETENSIONER_MS && S.PRETENSIONER_MS < S.AIRBAG_FULL_MS); });
test('time to collision and braking distance', () => { near(S.ttcS(30, 15), 2, 1e-9); assert.equal(S.ttcS(30, 0), Infinity); near(S.brakingDistanceM(13.89), 12.06, 0.01); });
test('without AEB a driver who reacts in 1.5 s hits a stopped car 30 m away at about 24 km/h from 50 km/h', () => {
  const r = S.collisionRun({ speedKmh: 50, gapM: 30 }); assert.equal(r.collision, true); near(r.impactKmh, 24, 1.5);
});
test('with AEB the same situation is avoided and the brakes are applied automatically', () => {
  const r = S.collisionRun({ speedKmh: 50, gapM: 30, aeb: true }); assert.equal(r.collision, false); assert.equal(r.byAeb, true); assert.ok(r.brakeStartS < 1);
});
test('AEB reduces the impact speed when a crash is unavoidable', () => {
  const o = { speedKmh: 90, gapM: 40 }, off = S.collisionRun(o), on = S.collisionRun({ ...o, aeb: true }); assert.equal(off.collision, true); assert.equal(on.collision, true); assert.ok(on.impactKmh < off.impactKmh - 20);
});
test('fog and a dirty lens shorten the detection range and AEB works less well', () => {
  const o = { speedKmh: 120, gapM: 70, aeb: true }, clear = S.collisionRun(o), fog = S.collisionRun({ ...o, detection: 'fog' }), dirty = S.collisionRun({ ...o, detection: 'fog', lensDirty: true });
  assert.ok(S.collisionRun({ ...o, aeb: false }).impactKmh > clear.impactKmh + 20); assert.ok(fog.impactKmh > clear.impactKmh); assert.ok(dirty.impactKmh >= fog.impactKmh);
  assert.ok(S.DETECTION_M.fog < S.DETECTION_M.rain && S.DETECTION_M.rain < S.DETECTION_M.clear);
});
test('a moving target is easier to avoid than a stopped one', () => {
  const a = S.collisionRun({ speedKmh: 90, gapM: 40, targetKmh: 0 }), b = S.collisionRun({ speedKmh: 90, gapM: 40, targetKmh: 70 }); assert.ok(b.impactKmh < a.impactKmh);
});
test('an alert driver who brakes early needs no help', () => { assert.equal(S.collisionRun({ speedKmh: 50, gapM: 30, reactionS: 0.7 }).collision, false); });
test('yaw: the driver gets what they ask for at low speed and an understeering car turns less at high speed', () => {
  const lo = S.escDecision({ speedKmh: 20, steerDeg: 5 }), hi = S.escDecision({ speedKmh: 120, steerDeg: 5 }); assert.equal(lo.state, 'ok'); assert.ok(Math.abs(hi.have) < Math.abs(hi.want));
  near(S.intendedYawDegS({ speedKmh: 36, steerDeg: 5 }), (10 * 5 / 2.7), 0.01);
});
test('on ice the yaw rate is capped by the grip and stability control sees understeer', () => {
  const d = S.escDecision({ speedKmh: 60, steerDeg: 6, mu: 0.1 }); assert.equal(d.state, 'under'); assert.ok(Math.abs(d.have) < 4);
});
test('an oversteering car turns more than asked and ESC decides to brake the outside front wheel', () => {
  const d = S.escDecision({ speedKmh: 80, steerDeg: 2, understeerK: -0.012 }); assert.equal(d.state, 'over'); assert.match(d.label, /outside front/);
});
test('limit speed from the radius and grip', () => { near(S.limitSpeedKmh(100, 1), 112.8, 0.2); assert.ok(S.limitSpeedKmh(100, 0.1) < 40); });
