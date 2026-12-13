import test from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../toolbox/tools/home-filter.js';
import { BAYS, CATEGORIES } from '../toolbox/bay-board.js';
import { TOOLS } from '../toolbox/workbench-board.js';

const data = { bays: BAYS, tools: TOOLS, categories: CATEGORIES };
const none = () => 'new', run = (f, st = none) => H.applyFilters(data, f, st), ids = (r) => r.bays.map((b) => b.id);

test('no filters shows everything', () => { const r = run({}); assert.equal(r.bays.length, BAYS.length); assert.equal(r.tools.length, TOOLS.length); });
test('every bay has search tags', () => { for (const b of BAYS) assert.ok(typeof b.tags === 'string' && b.tags.length > 10, b.id); });
test('search finds bays by title, tag and blurb, ignoring case and accents', () => {
  assert.ok(ids(run({ q: 'BRAKES' })).includes('brakes')); assert.ok(ids(run({ q: 'airbag' })).includes('safety')); assert.ok(ids(run({ q: 'turbo' })).includes('diesel'));
  assert.ok(ids(run({ q: 'muffler' })).includes('exhaust')); assert.ok(ids(run({ q: 'Café' })).length === 0);
});
test('every typed word must match, in any order', () => {
  assert.ok(ids(run({ q: 'oxygen sensor' })).includes('exhaust')); assert.ok(ids(run({ q: 'sensor oxygen' })).includes('exhaust')); assert.equal(ids(run({ q: 'airbag turbo' })).length, 0);
});
test('search also finds the workbench tools', () => {
  assert.ok(run({ q: 'gear ratio' }).tools.some((t) => t.id === 'gear-ratio')); assert.ok(run({ q: 'tire size' }).tools.some((t) => t.id === 'tire-size'));
});
test('the area filter limits bays and tools', () => {
  const chassis = run({ area: 'chassis' }); assert.ok(chassis.bays.length >= 4 && chassis.bays.every((b) => b.category === 'chassis')); assert.equal(chassis.tools.length, 0);
  const tools = run({ area: 'tools' }); assert.equal(tools.bays.length, 0); assert.equal(tools.tools.length, TOOLS.length);
});
test('the progress filter uses the saved state and hides tools', () => {
  const st = (b) => ({ safety: 'passed', engine: 'started' }[b.id] || 'new');
  assert.deepEqual(ids(run({ status: 'passed' }, st)), ['safety']); assert.deepEqual(ids(run({ status: 'started' }, st)), ['engine']);
  assert.equal(run({ status: 'new' }, st).bays.length, BAYS.length - 2); assert.equal(run({ status: 'passed' }, st).tools.length, 0);
});
test('filters combine', () => { const r = run({ q: 'brake', area: 'chassis' }); assert.ok(ids(r).includes('brakes')); assert.ok(r.bays.every((b) => b.category === 'chassis')); });
test('state helper and counts', () => {
  assert.equal(H.stateOf(true, 0), 'passed'); assert.equal(H.stateOf(false, 2), 'started'); assert.equal(H.stateOf(false, 0), 'new');
  assert.equal(H.countText(0, 0), 'No matches'); assert.equal(H.countText(1, 0), 'Showing 1 bay'); assert.equal(H.countText(3, 2), 'Showing 3 bays and 2 tools');
});
test('the address round-trips and bad values are ignored', () => {
  const f = { q: 'brake pads', area: 'chassis', status: 'started' }; assert.deepEqual(H.parseParams(H.buildParams(f), CATEGORIES), f);
  assert.equal(H.buildParams({}), ''); assert.deepEqual(H.parseParams('?area=nonsense&show=zzz', CATEGORIES), { q: '', area: 'all', status: 'all' });
});
