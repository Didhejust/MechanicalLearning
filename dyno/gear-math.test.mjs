import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../workbench/gear-ratio/rigs/gear-math.js';
import { parseSize, circumferenceMm } from '../workbench/tire-size/rigs/tire-math.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);
const circ = circumferenceMm(parseSize('265/70R17'));

test('rpm at speed: 100 km/h in a 1.00 gear with a 3.73 axle on 265/70R17 is about 2,470 rpm', () => {
  near(G.rpmAt({ speedKmh: 100, circumferenceMm: circ, gear: 1, finalDrive: 3.73 }), 2465, 15);
});
test('rpm is proportional to speed, gear ratio and axle ratio', () => {
  const base = G.rpmAt({ speedKmh: 80, circumferenceMm: circ, gear: 1, finalDrive: 3.5 });
  near(G.rpmAt({ speedKmh: 160, circumferenceMm: circ, gear: 1, finalDrive: 3.5 }), base * 2, 1e-6);
  near(G.rpmAt({ speedKmh: 80, circumferenceMm: circ, gear: 0.5, finalDrive: 3.5 }), base / 2, 1e-6);
  near(G.rpmAt({ speedKmh: 80, circumferenceMm: circ, gear: 1, finalDrive: 4.2 }), base * 1.2, 1e-6);
});
test('speed and rpm are inverses', () => {
  const o = { circumferenceMm: circ, gear: 0.87, finalDrive: 3.73 };
  near(G.speedAt({ ...o, rpm: G.rpmAt({ ...o, speedKmh: 117 }) }), 117, 1e-9);
});
test('a taller tire lowers the rpm in proportion to its circumference', () => {
  const big = circumferenceMm(parseSize('285/70R17')), o = { speedKmh: 100, gear: 1, finalDrive: 3.73 };
  near(G.rpmAt({ ...o, circumferenceMm: big }) / G.rpmAt({ ...o, circumferenceMm: circ }), circ / big, 1e-9);
});
test('gear table has one row per gear with sensible values', () => {
  const rows = G.gearTable({ gears: G.PRESETS.auto6.gears, finalDrive: 3.73, circumferenceMm: circ, speedKmh: 100, redline: 6000 });
  assert.equal(rows.length, 6); assert.equal(rows[0].gear, 1);
  for (let i = 1; i < rows.length; i++) { assert.ok(rows[i].rpmAtSpeed < rows[i - 1].rpmAtSpeed); assert.ok(rows[i].topKmh > rows[i - 1].topKmh); }
  near(rows[5].overall, 0.69 * 3.73, 1e-9); assert.equal(rows[5].upshiftRpm, null);
  near(rows[0].upshiftRpm, 6000 * 2.34 / 4.17, 1e-9);
});
test('upshift lands lower in the rpm range', () => {
  near(G.upshiftRpm(6000, [3, 2, 1], 0), 4000, 1e-9); near(G.upshiftRpm(6000, [3, 2, 1], 1), 3000, 1e-9); assert.equal(G.upshiftRpm(6000, [3, 2, 1], 2), null);
});
test('axle ratio from teeth: 41 over 11 is 3.73', () => { near(G.axleFromTeeth(41, 11), 3.727, 0.001); });
test('gearing change: a bigger axle number gives shorter gearing, a bigger tire gives taller', () => {
  assert.ok(G.gearingChangePct(3.73, 800, 4.1, 800) > 9); assert.ok(G.gearingChangePct(3.73, 800, 3.73, 830) < -3);
  near(G.gearingChangePct(3.73, 800, 3.73, 800), 0, 1e-12);
});
test('the axle needed to restore stock rpm cancels the tire change exactly', () => {
  const a = G.axleToRestore(3.73, 802.8, 830.8); assert.ok(a > 3.73); near(G.gearingChangePct(3.73, 802.8, a, 830.8), 0, 1e-9);
});
test('ratio parsing: friendly errors and flexible separators', () => {
  assert.deepEqual(G.parseRatios('3.62, 2.05 1.37; 1.00').gears, [3.62, 2.05, 1.37, 1]);
  for (const bad of ['', 'abc', '3.6, x', '0, 1', '99, 2']) { const r = G.parseRatios(bad); assert.equal(r.ok, false, bad); assert.ok(r.error.length > 10); }
  assert.equal(G.parseRatios('1 1 1 1 1 1 1 1 1 1 1 1 1').ok, false);
});
test('presets are descending and the top gear is the lowest number', () => {
  for (const p of Object.values(G.PRESETS)) { for (let i = 1; i < p.gears.length; i++) assert.ok(p.gears[i] < p.gears[i - 1], p.name); assert.ok(p.gears.at(-1) <= 1); }
});
test('cruise band labels', () => {
  assert.equal(G.cruiseBand(1100).id, 'low'); assert.equal(G.cruiseBand(1800).id, 'relaxed'); assert.equal(G.cruiseBand(2500).id, 'typical'); assert.equal(G.cruiseBand(3400).id, 'busy'); assert.equal(G.cruiseBand(4500).id, 'high');
});
