import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { BAYS } from '../toolbox/bay-board.js';
import { GLOSSARY } from '../bays/heavy-hydraulics/specs/glossary.js';
import { INSPECTION } from '../bays/heavy-hydraulics/specs/inspections.js';
import { PARTS } from '../bays/heavy-hydraulics/specs/parts.js';
import { SYMBOLS } from '../bays/heavy-hydraulics/specs/symbols.js';
import { CASES } from '../bays/diagnostics/specs/cases.js';

test('the bay is registered, related both ways and has all its pages', () => {
  const b = BAYS.find((x) => x.id === 'heavy-hydraulics'); assert.ok(b); assert.equal(b.category, 'fluid-power'); assert.equal(b.status, 'open');
  assert.deepEqual(b.related, ['hydraulics', 'pneumatics', 'diesel', 'maintenance']); assert.ok(BAYS.find((x) => x.id === 'hydraulics').related.includes('heavy-hydraulics'));
  const files = readdirSync('bays/heavy-hydraulics/stations'); assert.equal(files.length, 6); assert.ok(files.includes('06-final-inspection.html')); assert.equal(b.stations, 6);
});
test('every glossary term on the station pages exists', () => {
  for (const f of readdirSync('bays/heavy-hydraulics/stations')) for (const m of readFileSync(`bays/heavy-hydraulics/stations/${f}`, 'utf8').matchAll(/data-term="([^"]+)"/g)) assert.ok(GLOSSARY[m[1]], `${f} ${m[1]}`);
});
test('the final inspection has ten questions that point back to real stations', () => {
  assert.equal(INSPECTION.final.length, 10); const ids = new Set(['pumps', 'valves', 'hydrostatic', 'schematics', 'failures']);
  for (const q of INSPECTION.final) { assert.ok(ids.has(q.station), q.q); assert.ok(q.answer >= 0 && q.answer < q.choices.length); assert.ok(q.explain); }
  for (const k of ids) assert.ok(INSPECTION[k].length >= 5, k);
});
test('parts carry the safety notes', () => { assert.match(PARTS.tensioner.wrong, /inject/); assert.match(PARTS.counterbalance.wrong, /Never remove/); for (const p of Object.values(PARTS)) assert.ok(p.name && p.does && p.analogy && p.wrong); });
test('the symbol library has the symbols the plan asks for', () => {
  const ids = SYMBOLS.map((s) => s.id).join(' '); for (const k of ['pump-fixed', 'pump-variable', 'motor', 'cyl-single', 'cyl-double', 'relief', 'check', 'dir', 'pilot', 'accumulator', 'filter', 'tank', 'cross']) assert.ok(ids.includes(k), k);
  for (const s of SYMBOLS) assert.ok(s.name && s.spot && s.means && s.shapes.length);
});
test('the three heavy-equipment case files are well formed and link to real stations', () => {
  const ids = ['boom-slow-hot', 'skid-steer-weak', 'whine-foam']; for (const id of ids) { const c = CASES.find((x) => x.id === id); assert.ok(c, id); assert.equal(c.diagnoses.filter((d) => d.correct).length, 1); for (const l of c.learn) assert.ok(existsSync(`bays/${l.file}`), l.file); }
});
