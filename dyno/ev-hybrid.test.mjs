import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../bays/ev-hybrid/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-6, `${a} vs ${b}`);

test('pack voltage and energy', () => { near(E.packVoltage(108), 399.6); near(E.packKwh(108, 36), 108 * 36 * 3.7 * 5 / 1000); near(E.packCapacityAh(36), 180); });
test('a 12 V car battery is not high voltage, a 400 V pack is', () => { assert.ok(!E.isHighVoltage(12.6)); assert.ok(E.isHighVoltage(399.6)); });
test('more parallel strings means more energy but the same voltage', () => { assert.equal(E.packVoltage(100), E.packVoltage(100)); assert.ok(E.packKwh(100, 60) > E.packKwh(100, 30)); });
test('pack mass rises with cell count', () => assert.ok(E.packMassKg(108, 40) > E.packMassKg(108, 20)));
test('consumption rises with speed', () => {
  const c = (kmh) => E.consumptionWhPerKm({ massKg: 1600, speedKmh: kmh });
  assert.ok(c(120) > c(90) && c(90) > c(50)); assert.ok(c(90) > 100 && c(90) < 200, String(c(90)));
});
test('a heavier car uses more energy', () => assert.ok(E.consumptionWhPerKm({ massKg: 2000, speedKmh: 90 }) > E.consumptionWhPerKm({ massKg: 1400, speedKmh: 90 })));
test('range', () => near(E.rangeKm(72, 150), 72 * 1000 * 0.9 / 150));
test('a bigger pack gives more range even though it is heavier', () => {
  const r = (p) => E.rangeKm(E.packKwh(108, p), E.consumptionWhPerKm({ massKg: E.vehicleMassKg(108, p), speedKmh: 90 }));
  assert.ok(r(50) > r(25));
});
test('charge time', () => assert.ok(E.chargeTimeMin(72, 150) < E.chargeTimeMin(72, 50)));
test('motor power', () => near(E.motorPowerKw(300, 5000), 157.1, 0.01));
test('motor torque is flat up to base speed, then falls', () => {
  near(E.motorTorque(0), 320); near(E.motorTorque(2000), 320); assert.ok(E.motorTorque(9000) < 160);
  near(E.motorPowerKw(E.motorTorque(9000), 9000), 150, 0.01);
});
test('base speed', () => near(E.motorBaseRpm(), 150000 * 60 / (2 * Math.PI * 320), 0.001));
test('field speed from frequency and poles', () => { near(E.syncRpm(100, 4), 3000); near(E.supplyFreqHz(3000, 4), 100); });
test('three-phase currents always sum to zero', () => { for (const a of [0, 33, 90, 200, 301]) near(E.threePhase(a).reduce((x, y) => x + y, 0) + 1, 1, 1e-9); });
test('road speed', () => near(E.roadSpeedKmh(6000), (6000 / 9) * 2 * Math.PI * 0.33 * 60 / 1000, 0.001));
test('kinetic energy of a 1600 kg car at 100 km/h is about 0.17 kWh', () => near(E.kineticKwh(1600, 100), 0.1715, 0.01));
test('regen recovers part of the energy', () => { const e = E.regenEnergyKwh(1600, 100, 0); assert.ok(e > 0.1 && e < E.kineticKwh(1600, 100)); });
test('blending: regen plus friction equals the request', () => {
  for (const sp of [5, 30, 80, 120]) { const b = E.blendBraking({ demandN: 3000, speedKmh: sp, soc: 0.5 }); near(b.regenN + b.frictionN, 3000); }
});
test('regen fades near a stop and with a full battery', () => {
  assert.ok(E.blendBraking({ demandN: 2000, speedKmh: 4, soc: 0.5 }).regenN < E.blendBraking({ demandN: 2000, speedKmh: 40, soc: 0.5 }).regenN);
  assert.equal(E.blendBraking({ demandN: 2000, speedKmh: 60, soc: 0.99 }).regenN, 0);
});
test('hard braking needs friction brakes', () => { const b = E.blendBraking({ demandN: 9000, speedKmh: 80 }); assert.ok(b.frictionN > b.regenN); });
test('regen off means all friction', () => { const b = E.blendBraking({ demandN: 2000, speedKmh: 60, regenOn: false }); assert.equal(b.regenN, 0); assert.equal(b.frictionN, 2000); });
test('regen is limited by power at high speed', () => assert.ok(E.blendBraking({ demandN: 9000, speedKmh: 150 }).regenN < E.blendBraking({ demandN: 9000, speedKmh: 40 }).regenN));
test('driving speeds the car up and uses battery', () => {
  let s = E.initialState(0.6); for (let i = 0; i < 100; i++) s = E.evStep(s, { throttle: 0.6 }, 0.1);
  assert.ok(s.v > 10); assert.ok(s.soc < 0.6); assert.ok(s.usedKwh > 0);
});
test('braking with regen puts energy back and slows the car', () => {
  let s = { ...E.initialState(0.6), v: 25 }; const soc0 = s.soc; for (let i = 0; i < 40; i++) s = E.evStep(s, { brake: 0.3 }, 0.1);
  assert.ok(s.v < 25); assert.ok(s.soc > soc0); assert.ok(s.recoveredKwh > 0);
});
test('with regen off the battery is not recharged', () => {
  let s = { ...E.initialState(0.6), v: 25 }; for (let i = 0; i < 40; i++) s = E.evStep(s, { brake: 0.3 }, 0.1, E.CAR);
  const a = s.soc; let t = { ...E.initialState(0.6), v: 25 }; for (let i = 0; i < 40; i++) t = E.evStep(t, { brake: 0.3, regenOn: false }, 0.1);
  assert.ok(a > t.soc);
});
test('coasting slows the car through drag but costs no battery', () => {
  let s = { ...E.initialState(0.6), v: 25 }; for (let i = 0; i < 50; i++) s = E.evStep(s, {}, 0.1); assert.ok(s.v < 25); near(s.soc, 0.6);
});
test('hybrid flows balance for every type and mode', () => {
  for (const type of E.HYBRID_TYPES) for (const m of E.HYBRID_MODES) { const f = E.hybridFlows(type, m.id); near(E.wheelPowerKw(f), f.demand, 0.01); }
});
test('series hybrid: the motor always drives the wheels and the engine never does directly', () => {
  for (const m of ['launch', 'cruise', 'accelerate']) { const f = E.hybridFlows('series', m); assert.equal(f.mechKw, 0); assert.ok(f.motorKw > 0); }
});
test('parallel hybrid cruises on the engine alone', () => { const f = E.hybridFlows('parallel', 'cruise'); assert.equal(f.motorKw, 0); assert.equal(f.mechKw, 25); });
test('both hybrids charge the battery when braking', () => { for (const t of E.HYBRID_TYPES) assert.ok(E.hybridFlows(t, 'brake').batteryKw < 0); });
test('hard acceleration uses engine and battery together', () => { for (const t of E.HYBRID_TYPES) { const f = E.hybridFlows(t, 'accelerate'); assert.ok(f.engineKw > 0 && f.batteryKw > 0); } });
test('the series hybrid engine recharges the battery at cruise', () => assert.ok(E.hybridFlows('series', 'cruise').batteryKw < 0));

test('regeneration never makes more electrical power than the mechanical power absorbed', () => {
  for (const t of E.HYBRID_TYPES) {
    const f = E.hybridFlows(t, 'brake');
    assert.ok(Math.abs(f.batteryKw) < Math.abs(f.demand));
    assert.ok(Math.abs(E.wheelPowerKw(f) - f.demand) < 1e-9);
  }
});
