import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from '../bays/diagnostics/rigs/physics.js';
import { CASES } from '../bays/diagnostics/specs/cases.js';
import { CODES, VEHICLES } from '../bays/diagnostics/specs/codes.js';
import { EXAMPLE, NODES, LOOP_ORDER } from '../bays/diagnostics/specs/loop.js';
import { BAYS } from '../toolbox/bay-board.js';

const bays = join(dirname(fileURLToPath(import.meta.url)), '..', 'bays');

test('valid and invalid code formats', () => {
  for (const c of ['P0420', 'p0171', 'C0035', 'B1318', 'U0100', 'P20EE', 'P0A80']) assert.ok(D.isValidCode(c), c);
  for (const c of ['X0420', 'P420', 'P04200', 'P4000', '', 'PZZZZ']) assert.ok(!D.isValidCode(c), c);
});
test('decode P0420', () => {
  const d = D.decodeCode('p0420'); assert.equal(d.system, 'P'); assert.equal(d.kind, 'generic'); assert.equal(d.subsystemDigit, '4'); assert.match(d.subsystem, /emission/i); assert.equal(d.faultNumber, '20');
  assert.equal(d.parts.map((p) => p.ch).join('|'), 'P|0|4|20');
});
test('generic versus manufacturer', () => {
  assert.equal(D.codeKind('P0300'), 'generic'); assert.equal(D.codeKind('P1000'), 'manufacturer'); assert.equal(D.codeKind('P2002'), 'generic');
  assert.equal(D.codeKind('B0001'), 'generic'); assert.equal(D.codeKind('B1000'), 'manufacturer'); assert.equal(D.codeKind('C0035'), 'generic'); assert.equal(D.codeKind('C1234'), 'manufacturer');
  assert.equal(D.codeKind('U0100'), 'generic'); assert.equal(D.codeKind('U1000'), 'manufacturer');
});
test('system letters', () => { assert.match(D.decodeCode('C0035').systemName, /Chassis/); assert.match(D.decodeCode('U0100').systemName, /Network/); assert.match(D.decodeCode('B1318').systemName, /Body/); assert.equal(D.decodeCode('nonsense'), null); });
test('every known code is valid and has a title, description and causes', () => {
  for (const [code, c] of Object.entries(CODES)) { assert.ok(D.isValidCode(code), code); assert.ok(c.title && c.desc && c.causes.length && c.link && c.label, code); }
});
test('every code and case link points to a real station page', () => {
  const files = [...Object.values(CODES).map((c) => c.link), ...CASES.flatMap((c) => c.learn.map((l) => l.file))];
  for (const f of files) assert.ok(existsSync(join(bays, f)), `missing ${f}`);
});
test('codes cover every open bay that has OBD-style faults, and all vehicle codes exist', () => {
  for (const v of VEHICLES) for (const [code] of v.codes) assert.ok(CODES[code], `${v.id} ${code}`);
  const bayIds = new Set(Object.values(CODES).map((c) => c.link.split('/')[0]));
  for (const b of ['engine', 'sensors', 'fuel-ignition', 'cooling', 'electrical', 'diesel', 'transmission', 'brakes', 'suspension', 'driveline', 'hydraulics', 'ev-hybrid', 'hvac', 'tires', 'lighting', 'maintenance', 'dynamics', 'safety', 'exhaust']) assert.ok(bayIds.has(b), `no code links to ${b}`);
  for (const id of bayIds) assert.ok(BAYS.some((b) => b.id === id), id);
});
test('there are several cases and each one is well formed', () => {
  assert.ok(CASES.length >= 4 && CASES.length <= 28);
  for (const c of CASES) { assert.deepEqual(D.validateCase(c), [], c.id); assert.ok(c.tests.length >= 6, c.id); assert.ok(c.diagnoses.length >= 4, c.id); assert.ok(D.keyTests(c).length >= 2, c.id); }
});
test('the planned scenarios are present', () => {
  const ids = CASES.map((c) => c.id).join(' ');
  for (const k of ['spongy', 'overheat', 'battery', 'air-leak', 'vacuum', 'thermostat', 'maf', 'misfire', 'ac-warm', 'foggy', 'tire-wear', 'rain-skate', 'dim-head', 'low-beams', 'milky', 'brake-fluid', 'lift-off', 'roof-load', 'airbag-light', 'adas-cal', 'cat-clog', 'egr-stuck']) assert.ok(ids.includes(k), k);
});
test('tests with prerequisites are locked until the prerequisites are done', () => {
  const c = CASES[0], bleed = D.testById(c, 'bleed');
  assert.ok(!D.canRun(bleed, [])); assert.deepEqual(D.lockedBy(c, bleed, []), [D.testById(c, 'pump').label]); assert.ok(D.canRun(bleed, ['pump']));
});
test('branching: later tests unlock down a chain', () => {
  const c = CASES.find((x) => x.id === 'dead-battery'), trace = D.testById(c, 'trace');
  assert.ok(!D.canRun(trace, ['draw'])); assert.ok(D.canRun(trace, ['draw', 'fuses']));
});
test('perfect play on every case scores 100', () => {
  for (const c of CASES) { const done = D.perfectPath(c), good = c.diagnoses.find((d) => d.correct).id, s = D.scoreCase(c, done, good); assert.equal(s.total, 100, c.id); assert.equal(s.wasted, 0); assert.equal(s.rating, 'Master tech'); }
});
test('every prerequisite of the perfect path is runnable in order', () => {
  for (const c of CASES) { const done = []; for (const id of D.perfectPath(c)) { assert.ok(D.canRun(D.testById(c, id), done), `${c.id} ${id}`); done.push(id); } }
});
test('wrong diagnosis earns at most 10 points', () => {
  for (const c of CASES) { const wrong = c.diagnoses.find((d) => !d.correct).id, s = D.scoreCase(c, D.perfectPath(c), wrong); assert.ok(!s.correct); assert.ok(s.total <= 10); assert.ok(s.explanation); }
});
test('a lucky guess without evidence earns only 30', () => {
  for (const c of CASES) { const s = D.scoreCase(c, [], c.diagnoses.find((d) => d.correct).id); assert.equal(s.total, 30); assert.ok(s.lucky); }
});
test('wasted time lowers the score', () => {
  const c = CASES[0], good = c.diagnoses.find((d) => d.correct).id, perfect = D.perfectPath(c);
  const waste = c.tests.filter((t) => !t.key && !t.useful).map((t) => t.id);
  const s = D.scoreCase(c, [...perfect, ...waste], good);
  assert.ok(s.total < 100); assert.ok(s.wasted > 0); assert.ok(s.total >= 60);
});
test('useful rule-out tests are not penalised', () => {
  const c = CASES[0], good = c.diagnoses.find((d) => d.correct).id, perfect = D.perfectPath(c);
  const rules = c.tests.filter((t) => t.useful).map((t) => t.id); assert.equal(D.scoreCase(c, [...perfect, ...rules], good).total, 100);
});
test('rating bands', () => { assert.equal(D.ratingFor(95), 'Master tech'); assert.equal(D.ratingFor(75), 'Solid tech'); assert.equal(D.ratingFor(55), 'Getting there'); assert.equal(D.ratingFor(10), 'Keep practising'); });
test('case 1 can be completed: spongy brake pedal', () => {
  const c = CASES.find((x) => x.id === 'spongy-brake'), done = [];
  for (const id of ['pump', 'bleed']) { assert.ok(D.canRun(D.testById(c, id), done)); done.push(id); }
  const s = D.scoreCase(c, done, 'air'); assert.ok(s.correct); assert.ok(s.total >= 90);
});
test('the loop example is consistent and every node has text', () => {
  assert.deepEqual(D.validateExample(EXAMPLE, LOOP_ORDER), []);
  for (const id of LOOP_ORDER) assert.ok(NODES[id].label && NODES[id].does && NODES[id].mistake, id);
});
test('validateExample catches problems', () => {
  assert.ok(D.validateExample({ start: 'a', steps: { a: { node: 'verify', next: 'zzz' } } }, LOOP_ORDER).length > 0);
  assert.ok(D.validateExample({ start: 'a', steps: { a: { node: 'verify', next: 'a' } } }, LOOP_ORDER).length > 0);
});
test('validateCase catches problems', () => {
  const c = structuredClone(CASES[0]); c.diagnoses.forEach((d) => { d.correct = false; });
  assert.ok(D.validateCase(c).length > 0);
  const d = structuredClone(CASES[0]); d.tests[1].requires = ['nope']; assert.ok(D.validateCase(d).length > 0);
});
