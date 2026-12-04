import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../bays/maintenance/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('the viscosity model reproduces the 40 and 100 degree values of every grade', () => {
  for (const [g, v] of Object.entries(M.GRADES)) { near(M.viscosityCst(g, 40), v.kv40, 1e-6); near(M.viscosityCst(g, 100), v.kv100, 1e-6); }
});
test('oil thins as it warms and thickens enormously when cold', () => {
  for (const g of Object.keys(M.GRADES)) { assert.ok(M.viscosityCst(g, 100) < M.viscosityCst(g, 40)); assert.ok(M.viscosityCst(g, -20) > 10 * M.viscosityCst(g, 40)); }
  near(M.viscosityCst('5W-30', -20), 3000, 700);
});
test('heavier grades are thicker everywhere in the range', () => {
  const order = ['0W-20', '5W-30', '10W-40', '15W-40', '20W-50'];
  for (const t of [-20, 0, 40, 100]) for (let i = 1; i < order.length; i++) assert.ok(M.viscosityCst(order[i], t) > M.viscosityCst(order[i - 1], t) * 0.999, `${order[i]} at ${t}`);
});
test('a lower winter number flows sooner in the cold', () => {
  assert.ok(M.coldFlowSeconds('0W-20', -20) < M.coldFlowSeconds('5W-30', -20)); assert.ok(M.coldFlowSeconds('5W-30', -20) < M.coldFlowSeconds('20W-50', -20));
  assert.ok(M.coldFlowSeconds('5W-30', 20) < M.coldFlowSeconds('5W-30', -20));
});
test('start state: 20W-50 cannot be pumped at minus 25 but 0W-20 can', () => {
  assert.equal(M.oilStartState('20W-50', -25).id, 'nopump'); assert.notEqual(M.oilStartState('0W-20', -25).id, 'nopump'); assert.equal(M.oilStartState('5W-30', 20).id, 'ok'); assert.equal(M.oilStartState('20W-50', -17).id, 'nocrank');
});
test('hot film: 5W-30 at 100 degrees is the reference, thin oil is below it and hot thin oil is thinner still', () => {
  near(M.hotFilmIndex('5W-30', 100), 1, 1e-9); assert.ok(M.hotFilmIndex('0W-20', 100) < 1); assert.ok(M.hotFilmIndex('20W-50', 100) > 1.3); assert.ok(M.hotFilmIndex('5W-30', 150) < 0.6);
  assert.equal(M.hotFilmState(0.5).id, 'thin'); assert.equal(M.hotFilmState(1).id, 'ok'); assert.equal(M.hotFilmState(1.6).id, 'thick');
});
test('a clogged oil filter opens the bypass and sends dirty oil to the bearings', () => {
  const clean = M.filterEffect('oil', 0, 90), dirty = M.filterEffect('oil', 100, 90); assert.equal(clean.bypassPct, 0); assert.ok(dirty.bypassPct > 0); assert.ok(dirty.dpKpa > clean.dpKpa * 5);
  assert.ok(M.filterEffect('oil', 60, -10).dpKpa > M.filterEffect('oil', 60, 90).dpKpa);
});
test('other filters lose flow as they clog', () => {
  assert.equal(M.filterEffect('air', 0).powerLossPct, 0); assert.ok(M.filterEffect('air', 100).powerLossPct > 3); assert.ok(M.filterEffect('fuel', 100).pressurePct < 70); near(M.filterEffect('cabin', 100).flowPct, 30, 1e-9);
});
test('adjusted intervals shorten with hard use and brake fluid has no distance interval', () => {
  const oil = M.ITEMS.find((i) => i.id === 'oil'), bf = M.ITEMS.find((i) => i.id === 'brakefluid'), air = M.ITEMS.find((i) => i.id === 'air');
  assert.equal(M.adjustedInterval(oil, 'normal').km, 10000); assert.equal(M.adjustedInterval(oil, 'short').km, 6000); assert.equal(M.adjustedInterval(air, 'dusty').km, 10500); assert.equal(M.adjustedInterval(bf, 'normal').km, null);
  assert.ok(M.adjustedInterval(oil, 'towing').months < 12);
});
test('next due: 23,000 km on the odometer means oil is due in 7,000 km on a 10,000 km schedule', () => {
  const oil = M.ITEMS[0], n = M.nextDue(oil, 'normal', 23000, 15000); near(n.kmLeft, 7000, 1); near(n.monthsLeft, 5.6, 0.01); assert.equal(n.byKm, true);
});
test('next due by time: at a low yearly distance the months limit comes first', () => {
  const oil = M.ITEMS[0], n = M.nextDue(oil, 'normal', 3000, 4000); assert.equal(n.byKm, false); assert.ok(n.monthsLeft <= 12); near(n.monthsLeft, 12 - 9, 1e-9);
  const bf = M.nextDue(M.ITEMS.find((i) => i.id === 'brakefluid'), 'normal', 30000, 15000); assert.ok(Number.isFinite(bf.monthsLeft)); near(bf.monthsLeft, 24 - (30000 / 1250) % 24, 1e-9);
});
test('due state thresholds', () => { assert.equal(M.dueState({ monthsLeft: 0.5, kmLeft: 100 }).id, 'now'); assert.equal(M.dueState({ monthsLeft: 2, kmLeft: 100 }).id, 'soon'); assert.equal(M.dueState({ monthsLeft: 8, kmLeft: 100 }).id, 'ok'); });
test('dipstick level bands', () => {
  assert.equal(M.levelStatus(5).id, 'danger'); assert.equal(M.levelStatus(20).id, 'low'); assert.equal(M.levelStatus(50).id, 'ok'); assert.equal(M.levelStatus(85).id, 'high'); assert.equal(M.levelStatus(95).id, 'overfull');
});
test('brake fluid: dry and wet boiling points, and water gain over the years', () => {
  near(M.brakeFluidBoilingC('DOT4', 0), 230, 1e-9); near(M.brakeFluidBoilingC('DOT4', 3.7), 155, 1e-9); near(M.brakeFluidBoilingC('DOT3', 3.7), 140, 1e-9); assert.ok(M.brakeFluidBoilingC('DOT4', 2) < M.brakeFluidBoilingC('DOT4', 1));
  near(M.waterAfterYears(5), 3.5, 1e-9); assert.equal(M.waterAfterYears(20), 6);
  assert.equal(M.brakeFluidState(M.brakeFluidBoilingC('DOT3', 3.7)).id, 'bad'); assert.equal(M.brakeFluidState(230).id, 'good'); assert.equal(M.brakeFluidState(150).id, 'old');
});
