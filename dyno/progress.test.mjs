import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize, percent, isProgressKey } from '../toolbox/tools/progress-summary.js';
import { BAYS, CATEGORIES } from '../toolbox/bay-board.js';

const mk = (done = {}, passed = {}) => summarize(BAYS, CATEGORIES, { done: (id) => done[id] || [], passed: (id) => passed[id] });
test('with no saved progress every open bay is new and nothing is passed', () => {
  const s = mk(); assert.equal(s.totals.done, 0); assert.equal(s.totals.passed, 0); assert.ok(s.rows.every((r) => r.state === 'new'));
  assert.equal(s.totals.bays, BAYS.filter((b) => b.status === 'open').length); assert.equal(s.next.id, s.rows[0].id);
});
test('started and passed bays are told apart, and the next bay is the first one in progress', () => {
  const s = mk({ engine: ['a', 'b'], safety: ['x', 'y', 'z', 'final'] }, { safety: true });
  assert.equal(s.rows.find((r) => r.id === 'engine').state, 'started'); assert.equal(s.rows.find((r) => r.id === 'safety').state, 'passed');
  assert.equal(s.totals.passed, 1); assert.equal(s.totals.started, 1); assert.equal(s.next.id, 'engine');
});
test('duplicate or surplus ids never push a bay past its station count', () => {
  const s = mk({ safety: ['a', 'a', 'b', 'c', 'd', 'e', 'f'] }); const r = s.rows.find((x) => x.id === 'safety'); assert.equal(r.done, r.total);
});
test('when everything is passed there is no next bay', () => {
  const passed = Object.fromEntries(BAYS.map((b) => [b.id, true])); assert.equal(mk({}, passed).next, null);
});
test('groups follow the category order and cover every open bay once', () => {
  const s = mk(); assert.equal(s.groups.reduce((n, g) => n + g.rows.length, 0), s.rows.length);
  const order = CATEGORIES.map((c) => c.id), ids = s.groups.map((g) => g.id); assert.deepEqual(ids, order.filter((i) => ids.includes(i)));
});
test('percent and progress keys', () => {
  assert.equal(percent(1, 4), 25); assert.equal(percent(0, 0), 0); assert.equal(percent(3, 3), 100);
  for (const k of ['ml:progress:engine', 'ml:passed:safety', 'ml:cases:diagnostics', 'ml:last']) assert.ok(isProgressKey(k), k);
  for (const k of ['ml:units', 'ml:theme', 'theme']) assert.ok(!isProgressKey(k), k);
});
