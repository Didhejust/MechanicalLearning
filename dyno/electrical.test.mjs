import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../bays/electrical/rigs/physics.js';

const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);
const lamps = (...on) => on.map((o) => ({ on: o }));

test("Ohm's law and power", () => {
  near(E.current(12, 4), 3); near(E.voltage(3, 4), 12); near(E.resistance(12, 3), 4);
  near(E.power(12, 3), 36); near(E.powerFromResistance(3, 4), 36);
});
test('series and parallel resistance', () => { near(E.seriesR([2, 3, 5]), 10); near(E.parallelR([6, 3]), 2); });
test('battery voltage sags under load', () => near(E.terminalVoltage(12.6, 100, 0.02), 10.6));
test('three lamps in parallel each get nearly full voltage and the currents add', () => {
  const r = E.solveCircuit({ mode: 'parallel', lamps: lamps(true, true, true), fuseA: 30 });
  assert.ok(r.lamps.every((l) => l.v > 12 && l.p > 50));
  near(r.current, r.lamps.reduce((a, l) => a + l.i, 0), 0.01);
});
test('three lamps in series share the voltage and are dim', () => {
  const r = E.solveCircuit({ mode: 'series', lamps: lamps(true, true, true) });
  assert.ok(r.lamps.every((l) => l.v < 4.3 && l.p < 8));
});
test('one open switch breaks a series circuit but not a parallel one', () => {
  assert.equal(E.solveCircuit({ mode: 'series', lamps: lamps(true, false, true) }).current, 0);
  assert.ok(E.solveCircuit({ mode: 'parallel', lamps: lamps(true, false, true) }).current > 0);
});
test('a short circuit draws a huge current and blows the fuse', () => {
  const r = E.solveCircuit({ mode: 'parallel', lamps: lamps(true, true, true), short: true, fuseA: 15 });
  assert.equal(r.blown, true); assert.ok(r.attempted > 100); assert.equal(r.current, 0);
});
test('too many lamps on a small fuse blows it; a bigger fuse survives', () => {
  const small = E.solveCircuit({ mode: 'parallel', lamps: lamps(true, true, true), fuseA: 10 });
  const big = E.solveCircuit({ mode: 'parallel', lamps: lamps(true, true, true), fuseA: 20 });
  assert.equal(small.blown, true); assert.equal(big.blown, false);
});
test('a blown fuse stays blown until reset', () => {
  const r = E.solveCircuit({ mode: 'parallel', lamps: lamps(true), fuseA: 15, blown: true });
  assert.equal(r.current, 0); assert.equal(r.blown, true);
});
test('alternator makes nothing below cut-in, more at higher rpm, levels off', () => {
  assert.equal(E.alternatorCurrent(300), 0);
  assert.ok(E.alternatorCurrent(2000) > E.alternatorCurrent(800));
  assert.ok(E.alternatorCurrent(6000) < E.CHARGING.altMaxA + 0.01);
  assert.equal(E.alternatorCurrent(3000, { fault: 'broken-belt' }), 0);
  assert.equal(E.alternatorCurrent(3000, { running: false }), 0);
});
test('battery charges when the alternator exceeds the load and drains otherwise', () => {
  const up = E.stepBattery({ soc: 0.5, altA: 60, loadA: 20 }, 3600);
  const down = E.stepBattery({ soc: 0.5, altA: 10, loadA: 40 }, 600);
  assert.ok(up.soc > 0.5 && up.netA > 0 && up.busV > 14);
  assert.ok(down.soc < 0.5 && down.netA < 0);
});
test('battery state of charge stays between 0 and 1', () => {
  assert.equal(E.stepBattery({ soc: 0.001, altA: 0, loadA: 60 }, 3600).soc, 0);
  assert.ok(E.stepBattery({ soc: 0.999, altA: 100, loadA: 10 }, 36000).soc <= 1);
});
test('hours to flat', () => near(E.hoursToFlat(1, 30), 2));
