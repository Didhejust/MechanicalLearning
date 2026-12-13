import test from 'node:test';
import assert from 'node:assert/strict';
import { makeLast, readLast, relPath } from '../toolbox/tools/resume.js';
import { BAYS } from '../toolbox/bay-board.js';
import { TOOLS } from '../toolbox/workbench-board.js';

const good = { kind: 'station', id: 'safety', rel: 'bays/safety/stations/02-seatbelts-and-airbags.html', title: 'Station 2: Seatbelts', station: 2 };
test('a normal station page is accepted and read back with its bay', () => {
  const r = readLast(JSON.stringify(makeLast(good)), BAYS, TOOLS); assert.equal(r.parent, 'Safety Systems'); assert.equal(r.overview, 'bays/safety/index.html'); assert.equal(r.station, 2);
});
test('tool pages work too', () => { const r = readLast(makeLast({ kind: 'tool', id: 'gear-ratio', rel: 'workbench/gear-ratio/index.html', title: 'Gear Ratio Calculator' }), BAYS, TOOLS); assert.equal(r.parent, 'Workbench'); });
test('anything that is not an ordinary site page is rejected', () => {
  for (const rel of ['https://evil.example/x.html', '//evil.example/a/b.html', 'javascript:alert(1)', '../secret.html', 'bays/safety/../x.html', 'bays/safety/stations/a b.html', 'index.html', 'bays/safety/stations/x.js']) assert.equal(makeLast({ ...good, rel }), null, rel);
});
test('stale or malformed saved data is ignored', () => {
  assert.equal(readLast('not json', BAYS, TOOLS), null); assert.equal(readLast(null, BAYS, TOOLS), null); assert.equal(readLast(JSON.stringify({ ...good, id: 'gone' }), BAYS, TOOLS), null);
  assert.equal(readLast(JSON.stringify({ ...good, rel: 'bays/engine/stations/01-x.html' }), BAYS, TOOLS), null);
});
test('titles are tidied and shortened', () => { assert.equal(makeLast({ ...good, title: '  A\n  B  ' }).title, 'A B'); assert.equal(makeLast({ ...good, title: 'x'.repeat(500) }).title.length, 120); });
test('relative path from the site root', () => { assert.equal(relPath('/MechanicalLearning/bays/a/index.html', '/MechanicalLearning/'), 'bays/a/index.html'); assert.equal(relPath('/other/x.html', '/MechanicalLearning/'), null); assert.equal(relPath('/bays/a/b.html', '/'), 'bays/a/b.html'); });
