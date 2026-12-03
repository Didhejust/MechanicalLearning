import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as S from '../bays/sensors/rigs/physics.js';
import { PIDS } from '../bays/sensors/specs/pids.js';
import { SCENARIOS } from '../bays/sensors/specs/scenarios.js';
const bays = join(dirname(fileURLToPath(import.meta.url)), '..', 'bays');
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-6, `${a} vs ${b}`);

test('a hot engine gives a low thermistor voltage', () => { assert.ok(S.ectVoltage(90) < S.ectVoltage(20)); assert.ok(S.ectVoltage(90) < 1); near(S.ectVoltage(90), 0.495, 0.02); });
test('every sensor round-trips input -> volts -> input across its range', () => {
  for (const [id, s] of Object.entries(S.SENSORS)) for (let i = 0; i <= 10; i++) { const x = s.min + ((s.max - s.min) * i) / 10; near(s.fromV(s.toV(x)), x, 0.001); }
});
test('healthy readings are inside the valid voltage window over the whole range', () => {
  for (const [id, s] of Object.entries(S.SENSORS)) for (let i = 0; i <= 20; i++) { const x = s.min + ((s.max - s.min) * i) / 20, r = S.sensorState(id, x); assert.equal(r.status, 'ok', `${id} ${x} -> ${r.volts}`); near(r.ecuValue, x, 0.001); assert.equal(r.code, null); }
});
test('throttle sensor: closed 0.5 V, wide open 4.5 V', () => { near(S.tpsVoltage(0), 0.5); near(S.tpsVoltage(100), 4.5); });
test('open circuit reads 5 V and sets the high-input code', () => {
  for (const [id, s] of Object.entries(S.SENSORS)) { const r = S.sensorState(id, s.def, 'open'); assert.equal(r.volts, 5); assert.equal(r.status, 'high'); assert.equal(r.code, s.high); assert.equal(r.ecuValue, null); }
});
test('short to ground reads 0 V and sets the low-input code', () => {
  for (const [id, s] of Object.entries(S.SENSORS)) { const r = S.sensorState(id, s.def, 'ground'); assert.equal(r.volts, 0); assert.equal(r.status, 'low'); assert.equal(r.code, s.low); }
});
test('a corroded connector gives a wrong but plausible reading with no code', () => {
  const r = S.sensorState('ect', 90, 'drift'); assert.equal(r.status, 'ok'); assert.equal(r.code, null); assert.ok(Math.abs(r.error) > 10, String(r.error));
  const t = S.sensorState('tps', 50, 'drift'); assert.equal(t.code, null); assert.ok(t.ecuValue < 50);
});
test('the DTC codes are the standard ones', () => { assert.equal(S.SENSORS.ect.low, 'P0117'); assert.equal(S.SENSORS.tps.high, 'P0123'); assert.equal(S.SENSORS.map.low, 'P0107'); assert.equal(S.SENSORS.maf.high, 'P0103'); });
test('airflow rises with rpm and load', () => { assert.ok(S.airFlowGps(2500, 0.35) > S.airFlowGps(800, 0.22)); near(S.airFlowGps(800, 0.22), 2.99, 0.02); });
test('no fault needs no trim', () => near(S.requiredTrimPct({ rpm: 800, load: 0.22 }), 0, 1e-6 + 0.001));
test('a vacuum leak matters most at idle and fades at higher airflow', () => {
  const idle = S.requiredTrimPct({ rpm: 800, load: 0.22, fault: 'vacuum' }), cruise = S.requiredTrimPct({ rpm: 2500, load: 0.35, fault: 'vacuum' });
  assert.ok(idle > 3 * cruise, `${idle} ${cruise}`); assert.ok(idle > 15 && cruise < 8);
});
test('a dirty airflow sensor needs the same trim at every speed', () => {
  const a = S.requiredTrimPct({ rpm: 800, load: 0.22, fault: 'maf' }), b = S.requiredTrimPct({ rpm: 3500, load: 0.65, fault: 'maf' }); near(a, b); near(a, (1 / 0.85 - 1) * 100, 0.001);
});
test('a leaking injector needs negative trim', () => assert.ok(S.requiredTrimPct({ rpm: 2500, load: 0.35, fault: 'injector' }) < -5));
test('a weak fuel pump needs positive trim', () => assert.ok(S.requiredTrimPct({ rpm: 2500, load: 0.35, fault: 'pump' }) > 10));
test('trims settle on the required value and the long-term trim learns it', () => {
  const t = S.settleTrims(15); near(S.totalTrim(t), 15, 0.01); assert.ok(t.ltft > 10 && Math.abs(t.stft) < 4, JSON.stringify(t));
});
test('short-term trim reacts faster than long-term trim', () => {
  let t = S.initialTrims(); for (let i = 0; i < 10; i++) t = S.stepTrims(t, 15, 0.5); assert.ok(t.stft > t.ltft);
});
test('trims saturate at the limit and the mixture stays out of range', () => {
  const req = S.requiredTrimPct({ rpm: 800, load: 0.22, fault: 'vacuum', leakGps: 1.5 }), t = S.settleTrims(req); assert.ok(req > 25); near(S.totalTrim(t), 25, 0.01);
  const st = S.trimStatus(t, req); assert.equal(st.state, 'code'); assert.equal(st.code, 'P0171');
});
test('status: healthy, working hard, and code', () => {
  assert.equal(S.trimStatus(S.settleTrims(2), 2).state, 'ok'); assert.equal(S.trimStatus(S.settleTrims(17), 17).state, 'working');
  const rich = -40, t = S.settleTrims(rich); assert.equal(S.trimStatus(t, rich).code, 'P0172');
});
test('oxygen sensor switches when healthy and sticks lean or rich otherwise', () => {
  const v = []; for (let t = 0; t < 2; t += 0.02) v.push(S.o2Volts(0, t)); assert.ok(Math.max(...v) > 0.8 && Math.min(...v) < 0.1);
  assert.ok(S.o2Volts(20, 1) < 0.2); assert.ok(S.o2Volts(-20, 1) > 0.75);
});
test('live data flags: low, high, ok and text', () => {
  const pid = { id: 'x', normal: { idle: [10, 20], cruise: [30, 40] } };
  assert.equal(S.flagPid(pid, 'idle', 5), 'low'); assert.equal(S.flagPid(pid, 'idle', 15), 'ok'); assert.equal(S.flagPid(pid, 'cruise', 50), 'high');
  assert.equal(S.flagPid({ id: 'l', text: 'Closed' }, 'idle', 'Open'), 'wrong'); assert.equal(S.flagPid({ id: 'l', text: 'Closed' }, 'idle', 'Closed'), 'ok');
  assert.deepEqual(S.abnormal({ a: 'ok', b: 'high', c: 'wrong' }), ['b', 'c']);
});

test('every scenario covers every PID in every condition', () => {
  for (const sc of SCENARIOS) for (const c of ['idle', 'cruise', 'accel']) for (const p of PIDS) assert.ok(sc.data[c][p.id] !== undefined, `${sc.id} ${c} ${p.id}`);
});
test('the flags match what each scenario is meant to teach', () => {
  for (const sc of SCENARIOS) for (const c of ['idle', 'cruise', 'accel']) assert.deepEqual(S.abnormal(S.flagsFor(PIDS, sc, c)).sort(), [...sc.expect[c]].sort(), `${sc.id} ${c}`);
});
test('the healthy reference has no flags, and each faulty car has exactly one correct option', () => {
  const ref = SCENARIOS.find((s) => s.reference); for (const c of ['idle', 'cruise', 'accel']) assert.deepEqual(S.abnormal(S.flagsFor(PIDS, ref, c)), []);
  for (const sc of SCENARIOS.filter((s) => !s.reference)) { assert.equal(sc.options.filter((o) => o.id === sc.answer).length, 1, sc.id); assert.ok(sc.options.length >= 4); }
});
test('the vacuum-leak car is only abnormal at idle, the airflow-sensor car at every speed', () => {
  const vac = SCENARIOS.find((s) => s.id === 'vacuum'), maf = SCENARIOS.find((s) => s.id === 'maf');
  assert.ok(S.abnormal(S.flagsFor(PIDS, vac, 'idle')).length > 0 && S.abnormal(S.flagsFor(PIDS, vac, 'cruise')).length === 0);
  for (const c of ['idle', 'cruise', 'accel']) assert.ok(S.abnormal(S.flagsFor(PIDS, maf, c)).includes('stft'));
});
test('scenario review links point to real station pages', () => {
  for (const sc of SCENARIOS) for (const l of sc.learn) assert.ok(existsSync(join(bays, l.file)), l.file);
});
