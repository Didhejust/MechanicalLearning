import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../workbench/tire-size/rigs/tire-math.js';
import { parseTireSize } from '../bays/tires/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);
const P = (s) => T.parseSize(s);

test('metric sizes in all the usual spellings', () => {
  for (const s of ['265/70R17', 'P265/70R17', '265/70-17', '265 / 70 R 17', '265/70R17 115S', 'p265/70r17']) { const t = P(s); assert.ok(t, s); assert.equal(t.widthMm, 265); assert.equal(t.aspect, 70); assert.equal(t.rimIn, 17); }
  assert.equal(P('LT265/75R16').prefix, 'LT'); assert.equal(P('225/45ZR17').rimIn, 17); assert.equal(P('225/45ZR17').widthMm, 225);
});
test('flotation sizes', () => {
  const t = P('33x12.50R15'); assert.equal(t.system, 'flotation'); near(T.diameterMm(t), 838.2, 0.01); near(t.widthMm, 317.5, 0.01); assert.equal(t.rimIn, 15);
  const l = P('35X12.50R20LT'); assert.equal(l.prefix, 'LT'); near(T.diameterMm(l), 889, 0.01); assert.equal(l.rimIn, 20);
  assert.ok(P('31x10.50R15'));
});
test('nonsense is rejected with a friendly message', () => {
  for (const s of ['abc', '', '12/34R56', '999/70R17', '265/70R5', '33x99R15', null]) assert.equal(P(s), null, String(s));
  assert.match(T.explainParseError('abc'), /does not look like/i); assert.match(T.explainParseError(''), /Type the size/); assert.match(T.explainParseError('33x'), /flotation/i);
});
test('geometry of 265/70R17', () => {
  const t = P('265/70R17'); near(T.sidewallMm(t), 185.5, 1e-9); near(T.diameterMm(t), 802.8, 0.05); near(T.diameterMm(t) / 25.4, 31.61, 0.01);
  near(T.circumferenceMm(t), Math.PI * 802.8, 0.2); near(T.revsPerMile(t), 1609344 / T.circumferenceMm(t), 1e-9); near(T.revsPerKm(t) * 1.609344, T.revsPerMile(t), 1e-6);
});
test('225/45R17 and 225/40R18 are within 1 percent', () => {
  const c = T.compare(P('225/45R17'), P('225/40R18')); assert.ok(Math.abs(c.dDiaPct) < 1);
});
test('compare reports differences and the effect on ride height and gearing', () => {
  const a = P('205/55R16'), b = P('225/60R16'), c = T.compare(a, b);
  assert.ok(c.dDiaPct > 4); near(c.rideHeightMm, c.dDiaMm / 2, 1e-9); assert.ok(c.gearingPct < 0); assert.ok(c.dWidthMm === 20); near(c.dSideMm, 225 * 0.6 - 205 * 0.55, 1e-9);
});
test('speedometer: a tire 3 percent bigger makes 60 really about 61.8', () => {
  const a = P('265/70R17'); const bigger = { ...a, widthMm: a.widthMm, aspect: a.aspect, rimIn: a.rimIn }; // build a tire exactly 3% taller by scaling the diameter in flotation form
  const b = { system: 'flotation', prefix: '', widthMm: 265, aspect: 70, rimIn: 17, diameterMm: T.diameterMm(a) * 1.03, sectionIn: 10.43, diameterIn: 0 };
  near(T.speedoActual(60, a, b), 61.8, 1e-9); near(T.speedoActual(60, a, bigger), 60, 1e-9);
});
test('rim width range is about 70 to 90 percent of the section width in half inches', () => {
  assert.deepEqual(T.rimWidthRangeIn(225), [6, 8]); assert.deepEqual(T.rimWidthRangeIn(265), [7.5, 9.5]);
});
test('equivalents for 225/45R17 include 225/40R18 and 245/40R18 and nothing beyond tolerance, nearest first', () => {
  const eq = T.findEquivalents(P('225/45R17'), { tolerancePct: 3 }), labels = eq.map((e) => e.label);
  assert.ok(labels.includes('225/40R18')); assert.ok(labels.includes('245/40R18'));
  assert.ok(!labels.includes('225/45R17'));
  for (const e of eq) assert.ok(Math.abs(e.diffPct) <= 3 + 1e-9);
  for (let i = 1; i < eq.length; i++) assert.ok(Math.abs(eq[i].diffPct) >= Math.abs(eq[i - 1].diffPct) - 1e-9);
  assert.ok(eq.every((e) => e.rim >= 15 && e.rim <= 20));
});
test('a tighter tolerance gives fewer results, and the width filter works', () => {
  const s = P('225/45R17'), wide = T.findEquivalents(s, { tolerancePct: 3 }), tight = T.findEquivalents(s, { tolerancePct: 1 });
  assert.ok(tight.length < wide.length); assert.ok(tight.length > 0);
  const same = T.findEquivalents(s, { tolerancePct: 3, maxWidthDiffMm: 20 }); assert.ok(same.length < wide.length); for (const e of same) assert.ok(Math.abs(e.size.widthMm - 225) <= 20);
  const oneRim = T.findEquivalents(s, { tolerancePct: 3, rimRange: [18, 18] }); assert.ok(oneRim.every((e) => e.rim === 18));
});
test('equivalents carry the speedometer reading and the rim width', () => {
  const e = T.findEquivalents(P('225/45R17'), { tolerancePct: 3 })[0]; near(e.trueKmhAt100, 100 * (1 + e.diffPct / 100), 1e-6); near(e.trueMphAt60, 60 * (1 + e.diffPct / 100), 1e-6); assert.equal(e.rimWidthIn.length, 2);
});
test('flotation sizes find flotation equivalents', () => {
  const eq = T.findEquivalents(P('33x12.50R15'), { tolerancePct: 3 }); assert.ok(eq.length > 0); assert.ok(eq.every((e) => e.size.system === 'flotation'));
  assert.ok(eq.every((e) => e.label.startsWith('33')));
  const wide = T.findEquivalents(P('33x12.50R15'), { tolerancePct: 4 }); assert.ok(wide.some((e) => e.label.startsWith('32')) && wide.some((e) => e.label.startsWith('34')));
});
test('grade labels match the thresholds', () => {
  assert.equal(T.grade(1.2).id, 'close'); assert.equal(T.grade(-2.5).id, 'ok'); assert.equal(T.grade(3.4).id, 'far'); assert.match(T.grade(0).label, /close/i);
});
test('wheel fit: a higher offset pulls the wheel in toward the suspension and tucks it away from the fender', () => {
  const f = T.wheelFit({ oldWidthIn: 7, oldOffsetMm: 35, newWidthIn: 7, newOffsetMm: 45, oldTireWidthMm: 225, newTireWidthMm: 225 });
  near(f.wheel.inwardMm, 10, 1e-9); near(f.wheel.outwardMm, -10, 1e-9); assert.ok(f.flags.includes('inner-closer')); assert.ok(!f.flags.includes('poke'));
  near(f.backspacingNewIn - f.backspacingOldIn, 10 / 25.4, 1e-9);
});
test('wheel fit: a lower offset pushes the wheel out and a wider wheel grows both ways', () => {
  const f = T.wheelFit({ oldWidthIn: 7, oldOffsetMm: 35, newWidthIn: 8, newOffsetMm: 25, oldTireWidthMm: 225, newTireWidthMm: 245 });
  near(f.wheel.inwardMm, 12.7 - 10, 1e-9); near(f.wheel.outwardMm, 12.7 + 10, 1e-9); near(f.tire.outwardMm, 10 + 10, 1e-9); assert.ok(f.flags.includes('poke'));
});
test('no change means no flags', () => {
  const f = T.wheelFit({ oldWidthIn: 7, oldOffsetMm: 35, newWidthIn: 7, newOffsetMm: 35, oldTireWidthMm: 225, newTireWidthMm: 225 }); assert.deepEqual(f.flags, []);
});
test('the Tires bay parser delegates to the same parser', () => {
  assert.deepEqual(parseTireSize('205/55R16'), { width: 205, aspect: 55, rim: 16 }); assert.equal(parseTireSize('bad'), null);
});
