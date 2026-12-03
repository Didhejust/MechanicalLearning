import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../bays/lighting/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('rated halogen lamp at the rated voltage gives rated light and about 4 amps', () => {
  const s = L.lampState({ lamp: 'halogen', supplyV: 13.2, seriesOhms: 0 });
  near(s.brightness, 1, 1e-9); near(s.current, 55 / 13.2, 1e-6); near(s.lampW, 55, 1e-6);
});
test('halogen light falls steeply with voltage: about 3.4 power', () => {
  const s = L.lampState({ lamp: 'halogen', supplyV: 12, seriesOhms: 0 });
  near(s.brightness, Math.pow(12 / 13.2, 3.4), 1e-9);
  assert.ok(s.brightness < 0.75);
});
test('a corroded connector dims halogen and wastes heat', () => {
  const good = L.lampState({ lamp: 'halogen', supplyV: 13.8, seriesOhms: 0.05 }), bad = L.lampState({ lamp: 'halogen', supplyV: 13.8, seriesOhms: 1.0 });
  assert.ok(bad.brightness < good.brightness * 0.55); assert.ok(bad.lampV < 11); assert.ok(bad.wastedW > 10 * good.wastedW);
});
test('LED and HID drivers hold their light until the voltage is very low, but draw more current', () => {
  const nom = L.lampState({ lamp: 'led', supplyV: 13.2, seriesOhms: 0.05 }), drop = L.lampState({ lamp: 'led', supplyV: 11, seriesOhms: 0.5 });
  assert.ok(nom.brightness === 1 && drop.brightness > 0.9); assert.ok(drop.current > nom.current);
  const starved = L.lampState({ lamp: 'led', supplyV: 9, seriesOhms: 0.5 }); assert.ok(starved.brightness < 1);
});
test('efficacy: halogen is the least efficient, LED and HID about three to four times better', () => {
  assert.ok(L.efficacy('halogen') < 30); assert.ok(L.efficacy('led') > 3 * L.efficacy('halogen')); assert.ok(L.efficacy('hid') > 3 * L.efficacy('halogen'));
  assert.ok(L.lifeYears('led') > L.lifeYears('halogen') * 5);
});
test('relay wiring has far less resistance than going through the dash switch', () => {
  assert.ok(L.WIRING.relay.ohms < L.WIRING.direct.ohms / 5);
  const d = L.lampState({ lamp: 'halogen', supplyV: 13.2, seriesOhms: L.WIRING.direct.ohms }), r = L.lampState({ lamp: 'halogen', supplyV: 13.2, seriesOhms: L.WIRING.relay.ohms });
  assert.ok(r.brightness > d.brightness * 1.15);
});
test('seeing distance: low beam about 40 m for a pedestrian in dark clothes, much farther for a sign', () => {
  near(L.seeingDistanceM({}), 40, 0.5); assert.ok(L.seeingDistanceM({ target: 'sign' }) > 3 * L.seeingDistanceM({}));
  assert.ok(L.seeingDistanceM({ beam: 'high' }) > L.seeingDistanceM({}) * 1.5);
  assert.ok(L.seeingDistanceM({ lamp: 'led' }) > L.seeingDistanceM({ lamp: 'halogen' }));
});
test('a dirty lens, a downward aim and a fully loaded boot all shorten or lengthen the view', () => {
  const base = L.seeingDistanceM({});
  assert.ok(L.seeingDistanceM({ clarityPct: 50 }) < base * 0.75); assert.ok(L.seeingDistanceM({ errDeg: -2 }) < base * 0.6);
  near(L.aimError(0, 200), 0.8, 1e-9); assert.ok(L.seeingDistanceM({ errDeg: L.aimError(0, 200) }) > base);
});
test('glare to oncoming drivers rises as the beam is aimed up, and high beam is full glare', () => {
  assert.equal(L.glarePct(0, 'low'), 10); assert.ok(L.glarePct(1.5, 'low') > 60); assert.equal(L.glarePct(-1, 'low'), 10); assert.equal(L.glarePct(0, 'high'), 100);
});
test('stopping distance and the safe speed are consistent inverses', () => {
  const d = L.stoppingDistanceM(80); near(d, 33.33 + 80 * 80 / 3.6 / 3.6 / (2 * 0.7 * 9.81) , 0.05);
  near(L.stoppingDistanceM(L.safeSpeedKmh(40)), 40, 0.01);
  assert.ok(L.overdriving(80, 40)); assert.ok(!L.overdriving(40, 40));
  assert.ok(L.safeSpeedKmh(40) < 60);
});
test('healthy circuit: battery voltage almost everywhere, near zero at the ground, bright lamp', () => {
  const c = L.lampCircuit({ fault: 'none' });
  for (const p of ['B', 'F', 'S', 'K']) assert.ok(c.B - c[p] < 0.4, p);
  assert.ok(c.L > 12 && c.G < 0.2); assert.equal(c.status, 'on');
});
test('blown fuse: voltage reaches the fuse but nothing past it', () => {
  const c = L.lampCircuit({ fault: 'fuse' }); near(c.B, 12.6); assert.equal(c.F, 0); assert.equal(c.S, 0); assert.equal(c.K, 0); assert.equal(c.L, 0); assert.equal(c.status, 'off');
});
test('worn switch: the fuse is fine but the relay coil gets nothing', () => {
  const c = L.lampCircuit({ fault: 'switch' }); near(c.F, 12.6, 0.05); assert.equal(c.S, 0); assert.equal(c.K, 0); assert.equal(c.status, 'off');
});
test('failed relay: the coil is fed but the output is dead', () => {
  const c = L.lampCircuit({ fault: 'relay' }); near(c.S, 12.6); assert.ok(c.F > 12.5); assert.equal(c.K, 0); assert.equal(c.L, 0); assert.equal(c.status, 'off');
});
test('corroded connector: good voltage up to the lamp then a big drop, and a dim lamp', () => {
  const c = L.lampCircuit({ fault: 'connector' }); assert.ok(c.K > 11.5); assert.ok(c.K - c.L > 1.5); assert.ok(c.G < 0.6); assert.equal(c.status, 'dim');
});
test('corroded ground: full voltage at the lamp but the ground side floats up, so the lamp is dim', () => {
  const c = L.lampCircuit({ fault: 'ground' }); assert.ok(c.L > 11.5); assert.ok(c.G > 1.5); assert.equal(c.status, 'dim');
});
test('burnt bulb: battery voltage reaches the lamp, ground side is at zero, no light', () => {
  const c = L.lampCircuit({ fault: 'bulb' }); near(c.L, 12.6, 0.05); assert.equal(c.G, 0); assert.equal(c.status, 'off'); assert.ok(c.lampV > 12);
});
test('voltage-drop rule: each fault leaves a different pattern of readings and lamp state', () => {
  const seen = new Set();
  for (const f of Object.keys(L.FAULTS)) { const c = L.lampCircuit({ fault: f }); seen.add(c.status + ':' + ['B', 'F', 'S', 'K', 'L', 'G'].map((p) => L.reads(c[p])).join('|')); }
  assert.equal(seen.size, Object.keys(L.FAULTS).length);
});
