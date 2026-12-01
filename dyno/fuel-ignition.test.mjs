import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../bays/fuel-ignition/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

test('lambda is 1 at 14.7:1', () => { near(F.lambda(14.7), 1); near(F.afrFromLambda(1), 14.7); });
test('zones', () => { assert.equal(F.zone(0.8), 'rich'); assert.equal(F.zone(1.0), 'stoich'); assert.equal(F.zone(1.2), 'lean'); assert.equal(F.zone(1.6), 'misfire'); assert.equal(F.zone(0.5), 'misfire'); });
test('best power is rich of stoich, best economy is lean of stoich', () => {
  let bp = 0, be = 0, lp = 0, le = 0;
  for (let l = 0.7; l <= 1.4; l += 0.01) { if (F.relativePower(l) > bp) { bp = F.relativePower(l); lp = l; } if (F.relativeEconomy(l) > be) { be = F.relativeEconomy(l); le = l; } }
  assert.ok(lp < 1 && le > 1, `${lp} ${le}`);
});
test('no power or economy when mixture will not burn', () => { assert.equal(F.relativePower(1.6), 0); assert.equal(F.relativeEconomy(0.5), 0); });
test('rich makes more CO, lean-ish makes more NOx', () => {
  assert.ok(F.emissions(0.8).co > F.emissions(1).co);
  assert.ok(F.emissions(1.07).nox > F.emissions(0.8).nox);
});
test('injector pulse width scales with load', () => {
  const pw = (load) => F.pulseWidthMs(F.fuelPerCycleMg(F.airPerCycleMg(500, load), 14.7));
  near(pw(1), 2 * pw(0.5)); assert.ok(pw(1) > 9 && pw(1) < 13, String(pw(1)));
});
test('injector duty rises with rpm', () => assert.ok(F.injectorDuty(5, 6000) > F.injectorDuty(5, 3000)));
test('cycle time at 6000 rpm is 20 ms', () => near(F.cycleMs(6000), 20));
test('timing: best at MBT, loses torque either side', () => {
  near(F.timingTorque(F.MBT), 1); assert.ok(F.timingTorque(15) < 1 && F.timingTorque(42) < 1);
});
test('knock limit rises with octane; late timing never knocks', () => {
  assert.ok(F.knockLimit(93) > F.knockLimit(87));
  assert.ok(F.timingKnocks(34, 87) && !F.timingKnocks(34, 93) && !F.timingKnocks(10, 87));
});
test('later spark moves the pressure peak later', () => assert.ok(F.peakPressureAngle(10) > F.peakPressureAngle(30)));
test('healthy system has no codes and a clean tailpipe', () => {
  const s = F.systemState(); assert.equal(s.mil, false); assert.equal(s.codes.length, 0); assert.ok(s.tailpipe.co < 0.01);
});
test('each fault sets the check-engine light with the right code', () => {
  assert.deepEqual(F.systemState({ vacuumLeak: true }).codes.map((c) => c.code), ['P0171']);
  assert.deepEqual(F.systemState({ badO2: true }).codes.map((c) => c.code), ['P0133']);
  assert.deepEqual(F.systemState({ failingCat: true }).codes.map((c) => c.code), ['P0420']);
  assert.ok(F.systemState({ failingCat: true }).mil);
});
test('failing cat leaves more pollution at the tailpipe', () => {
  assert.ok(F.systemState({ failingCat: true, badO2: true }).tailpipe.hc > F.systemState().tailpipe.hc);
});
test('O2 traces', () => {
  const sw = []; for (let t = 0; t < 1; t += 0.02) sw.push(F.o2Voltage('switching', t));
  assert.ok(Math.max(...sw) > 0.8 && Math.min(...sw) < 0.1);
  assert.ok(F.o2Voltage('lean', 0.3) < 0.2);
  const st = []; for (let t = 0; t < 3; t += 0.1) st.push(F.o2Voltage('steady', t));
  assert.ok(Math.max(...st) - Math.min(...st) < 0.1);
});
