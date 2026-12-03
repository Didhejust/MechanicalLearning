import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../workbench/torque-units/rigs/torque-math.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);
const get = (r, id) => r.find((x) => x.id === id).value;

test('torque conversions: 100 N·m is 73.76 lb·ft and 885 lb·in', () => {
  const r = M.convert('torque', 100, 'Nm'); near(get(r, 'lbft'), 73.756, 0.001); near(get(r, 'lbin'), 885.07, 0.01); near(get(r, 'kgfm'), 10.197, 0.001);
  near(get(M.convert('torque', 12, 'lbin'), 'lbft'), 1, 1e-9);
});
test('pressure: 220 kPa is 31.9 psi and 2.2 bar; 14.7 psi is about one atmosphere', () => {
  const r = M.convert('pressure', 220, 'kPa'); near(get(r, 'psi'), 31.908, 0.001); near(get(r, 'bar'), 2.2, 1e-9);
  near(get(M.convert('pressure', 14.696, 'psi'), 'atm'), 1, 0.0005);
});
test('length and speed', () => {
  near(get(M.convert('length', 25.4, 'mm'), 'in'), 1, 1e-9); near(get(M.convert('length', 1, 'mi'), 'km'), 1.609344, 1e-9);
  near(get(M.convert('speed', 100, 'kmh'), 'mph'), 62.137, 0.001); near(get(M.convert('speed', 60, 'mph'), 'kmh'), 96.56, 0.01);
});
test('volume and mass', () => {
  near(get(M.convert('volume', 1, 'usgal'), 'L'), 3.78541, 1e-5); near(get(M.convert('volume', 5.7, 'L'), 'ci'), 347.8, 0.1); near(get(M.convert('mass', 1, 'kg'), 'lb'), 2.20462, 1e-4);
});
test('power: 100 kW is 134 hp and 136 PS', () => {
  const r = M.convert('power', 100, 'kW'); near(get(r, 'hp'), 134.1, 0.1); near(get(r, 'ps'), 135.96, 0.01);
});
test('temperature has offsets', () => {
  near(get(M.convert('temperature', 0, 'C'), 'F'), 32, 1e-9); near(get(M.convert('temperature', 100, 'C'), 'F'), 212, 1e-9); near(get(M.convert('temperature', -40, 'F'), 'C'), -40, 1e-9); near(get(M.convert('temperature', 0, 'C'), 'K'), 273.15, 1e-9);
});
test('fuel economy runs both ways: 8 L/100 km is 29.4 mpg (US) and 35.3 mpg (imperial)', () => {
  const r = M.convert('economy', 8, 'l100'); near(get(r, 'mpgus'), 29.4, 0.01); near(get(r, 'mpgimp'), 35.31, 0.01); near(get(r, 'kml'), 12.5, 1e-9);
  near(get(M.convert('economy', 30, 'mpgus'), 'l100'), 7.84, 0.01);
});
test('round trips return the same value for every category', () => {
  for (const c of M.CATEGORIES) for (const a of c.units) for (const b of c.units) { const mid = get(M.convert(c.id, 37.5, a.id), b.id), back = get(M.convert(c.id, mid, b.id), a.id); near(back, 37.5, 1e-9); }
});
test('bad input gives null', () => { assert.equal(M.convert('torque', NaN, 'Nm'), null); assert.equal(M.convert('nope', 1, 'Nm'), null); assert.equal(M.convert('torque', 1, 'zz'), null); });
test('number formatting keeps six significant digits without trailing zeros', () => {
  assert.equal(M.fmt(73.7562149), '73.7562'); assert.equal(M.fmt(100), '100'); assert.equal(M.fmt(0.5), '0.5'); assert.equal(M.fmt(0), '0'); assert.equal(M.fmt(NaN), '–'); assert.match(M.fmt(0.00001234), /e-5$/);
});
test('bolt torque: an M10 class 8.8 bolt dry is about 50 N·m, close to published charts', () => {
  const s = M.METRIC_SIZES.find((x) => x.id === 'M10'), t = M.boltTorque({ diameterMm: s.d, stressAreaMm2: s.as, proofMPa: M.METRIC_CLASSES['8.8'].proofMPa, k: M.LUBE.dry.k });
  near(t.torqueNm, 50, 3); near(t.preloadN, 0.75 * 580 * 58, 1e-6); near(t.torqueLbFt, t.torqueNm / 1.3558179483, 1e-9);
});
test('lubricant lowers the torque needed, and stronger bolts need more', () => {
  const s = M.METRIC_SIZES[2], f = (cls, k) => M.boltTorque({ diameterMm: s.d, stressAreaMm2: s.as, proofMPa: M.METRIC_CLASSES[cls].proofMPa, k }).torqueNm;
  assert.ok(f('8.8', M.LUBE.oiled.k) < f('8.8', M.LUBE.dry.k)); assert.ok(f('8.8', M.LUBE.antiseize.k) < f('8.8', M.LUBE.oiled.k)); assert.ok(f('10.9', 0.2) > f('8.8', 0.2)); assert.ok(f('12.9', 0.2) > f('10.9', 0.2));
  near(f('8.8', 0.15) / f('8.8', 0.2), 0.75, 1e-9);
});
test('torque rises with size and the size tables line up with common charts', () => {
  for (const sys of [['metric', '8.8'], ['sae', '5'], ['sae', '8']]) { const t = M.sizeTable(sys[0], sys[1], 0.2); for (let i = 1; i < t.length; i++) assert.ok(t[i].torqueNm > t[i - 1].torqueNm); }
  const g5 = M.sizeTable('sae', '5', 0.2), half = g5.find((x) => x.id === '1/2-13'); near(half.torqueLbFt, 75, 8); const g8 = M.sizeTable('sae', '8', 0.2).find((x) => x.id === '3/8-16'); near(g8.torqueLbFt, 45, 6);
  near(M.sizeTable('metric', '8.8', 0.2).find((x) => x.id === 'M12').torqueNm, 86, 10);
});
test('torque wrench extension: a 30 cm wrench with a 10 cm extension is set to 75 percent', () => {
  near(M.extensionSetting(100, 300, 100), 75, 1e-9); near(M.extensionActual(75, 300, 100), 100, 1e-9); near(M.extensionSetting(100, 300, 0), 100, 1e-9);
  assert.ok(M.extensionSetting(100, 250, 50) < 100);
});
