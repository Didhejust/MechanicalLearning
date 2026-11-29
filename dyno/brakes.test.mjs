import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../bays/brakes/rigs/physics.js';

const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-12, `${a} vs ${b}`);

test('kinetic energy', () => near(B.kineticEnergy(1000, 20), 200000));
test('doubling speed quadruples braking distance', () => near(B.brakingDistance(40, 0.8), 4 * B.brakingDistance(20, 0.8)));
test('braking distance 100 km/h on dry road is about 45 m', () => {
  const d = B.brakingDistance(B.kmhToMs(100), 0.9);
  assert.ok(d > 40 && d < 50, String(d));
});
test('stopping time and reaction distance', () => { near(B.stoppingTime(20, 0.8), 20 / (0.8 * B.G)); near(B.reactionDistance(20, 1.5), 30); });
test('rotor temperature rise', () => near(B.rotorTempRise(36800), 10));
test('disc torque', () => near(B.discTorque({ mu: 0.4, clampN: 10000, effRadiusM: 0.12 }), 960));
test('drum brake factor beats disc at same mu (self-energizing)', () => {
  assert.ok(B.drumBrakeFactor(0.4) > B.discBrakeFactor(0.4));
});
test('drum loses a bigger share of its braking when mu falls', () => {
  const dropDrum = 1 - B.drumBrakeFactor(0.25) / B.drumBrakeFactor(0.4);
  const dropDisc = 1 - B.discBrakeFactor(0.25) / B.discBrakeFactor(0.4);
  assert.ok(dropDrum > dropDisc);
});
test('pad fade', () => {
  near(B.padMuAtTemp(100), 0.4); near(B.padMuAtTemp(700), 0.2);
  const mid = B.padMuAtTemp(475); assert.ok(mid < 0.4 && mid > 0.2);
});
test('tire mu peaks near 15% slip and drops when locked', () => {
  for (const s of Object.keys(B.SURFACES)) assert.ok(B.tireMu(0.15, s) > B.tireMu(1, s));
  assert.equal(B.tireMu(0, 'dry'), 0);
});
test('ABS stops shorter than locked wheels on ice and wet', () => {
  for (const surface of ['ice', 'wet']) {
    const a = B.simulateStop({ speedMs: B.kmhToMs(80), surface, abs: true });
    const l = B.simulateStop({ speedMs: B.kmhToMs(80), surface, abs: false });
    assert.ok(a.distance < l.distance, `${surface}: abs ${a.distance} vs locked ${l.distance}`);
  }
});
test('simulated dry ABS stop is close to the ideal braking distance', () => {
  const v = B.kmhToMs(100), s = B.simulateStop({ speedMs: v, surface: 'dry', abs: true });
  const ideal = B.brakingDistance(v, 0.9);
  assert.ok(s.distance > ideal * 0.95 && s.distance < ideal * 1.25, `${s.distance} vs ${ideal}`);
});
