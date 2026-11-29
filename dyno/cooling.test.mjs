import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../bays/cooling/rigs/physics.js';

const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

function run(opts, seconds = 4000, t0 = 20, dt = 0.5) {
  let s = { tempC: t0, fanWasOn: false, ...opts }, peak = t0;
  for (let t = 0; t < seconds; t += dt) {
    const r = C.stepEngine(s, dt);
    s = { ...s, tempC: r.tempC, fanWasOn: r.fanOn }; peak = Math.max(peak, s.tempC);
  }
  return { temp: s.tempC, peak };
}

test('energy split adds up', () => {
  const s = C.energySplit(100);
  near(s.shaft + s.coolant + s.exhaust + s.other, 100);
});
test('more load means more heat to the coolant', () => assert.ok(C.coolantHeatKw(0.9, 3000) > C.coolantHeatKw(0.1, 3000)));
test('thermostat: closed cold, open hot, partly open between', () => {
  assert.equal(C.thermostatOpen(60), 0); assert.equal(C.thermostatOpen(100), 1);
  const m = C.thermostatOpen(91); assert.ok(m > 0.4 && m < 0.6);
  assert.equal(C.thermostatOpen(60, { fault: 'thermostat-open' }), 1);
  assert.equal(C.thermostatOpen(120, { fault: 'thermostat-closed' }), 0);
});
test('faster car or running fan gives a bigger radiator conductance', () => {
  assert.ok(C.radiatorUA({ speedKmh: 100, fanOn: false }) > C.radiatorUA({ speedKmh: 0, fanOn: false }));
  assert.ok(C.radiatorUA({ speedKmh: 0, fanOn: true }) > C.radiatorUA({ speedKmh: 0, fanOn: false }));
});
test('fan hysteresis', () => {
  assert.equal(C.fanState({ mode: 'auto', tempC: 101, wasOn: false }), true);
  assert.equal(C.fanState({ mode: 'auto', tempC: 97, wasOn: true }), true);
  assert.equal(C.fanState({ mode: 'auto', tempC: 97, wasOn: false }), false);
  assert.equal(C.fanState({ mode: 'on', tempC: 20, wasOn: false, fault: 'fan-failed' }), false);
});
test('a healthy engine warms up and settles near the thermostat range', () => {
  const r = run({ loadFrac: 0.3, rpm: 2000, speedKmh: 60 });
  assert.ok(r.temp > 84 && r.temp < 105, String(r.temp));
});
test('idling in traffic with a working fan stays under the warning', () => {
  const r = run({ loadFrac: 0.1, rpm: 800, speedKmh: 0 });
  assert.ok(r.peak < C.ENGINE.warnC, String(r.peak));
});
test('towing uphill at a standstill with no fan overheats', () => {
  assert.ok(run({ loadFrac: 0.9, rpm: 3000, speedKmh: 0, fanMode: 'off' }).peak > C.ENGINE.warnC);
});
test('stuck-closed thermostat overheats; stuck-open runs cold', () => {
  assert.ok(run({ loadFrac: 0.5, rpm: 2500, speedKmh: 80, fault: 'thermostat-closed' }).peak > C.ENGINE.warnC);
  assert.ok(run({ loadFrac: 0.1, rpm: 1500, speedKmh: 40, fault: 'thermostat-open' }, 4000, 20).temp < 80);
});
test('failed fan overheats when stopped but not at highway speed', () => {
  assert.ok(run({ loadFrac: 0.7, rpm: 2500, speedKmh: 0, fault: 'fan-failed' }).peak > C.ENGINE.warnC);
  assert.ok(run({ loadFrac: 0.4, rpm: 3000, speedKmh: 100, fault: 'fan-failed' }).peak < C.ENGINE.warnC);
});
test('time to heat with no cooling', () => near(C.timeToHeat(30, 90, 120), 30));
test('boiling point rises with pressure and antifreeze', () => {
  near(C.boilingPointC(1), 99.6);
  assert.ok(C.boilingPointC(2) > C.boilingPointC(1)); assert.ok(C.boilingPointC(1, 50) > C.boilingPointC(1, 0));
});
test('freezing point falls with antifreeze', () => {
  assert.equal(C.freezingPointC(0), 0); assert.ok(C.freezingPointC(50) < -30);
});
test('coolant phase', () => {
  const o = { antifreezePct: 0, capBarGauge: 1 };
  assert.equal(C.coolantPhase(-5, o), 'frozen'); assert.equal(C.coolantPhase(90, o), 'liquid'); assert.equal(C.coolantPhase(125, o), 'boiling');
  assert.equal(C.coolantPhase(125, { antifreezePct: 50, capBarGauge: 1 }), 'liquid');
});
