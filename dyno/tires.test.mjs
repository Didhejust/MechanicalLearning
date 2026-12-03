import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../bays/tires/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('friction by surface is ordered dry > wet > snow > ice for every tire', () => {
  for (const tire of Object.keys(T.TIRES)) { const m = ['dry', 'wet', 'snow', 'ice'].map((s) => T.friction({ surface: s, tire })); for (let i = 1; i < 4; i++) assert.ok(m[i] < m[i - 1], tire); }
});
test('winter tires beat summer tires on snow and ice, summer wins on dry and wet', () => {
  for (const s of ['snow', 'ice']) assert.ok(T.friction({ surface: s, tire: 'winter' }) > T.friction({ surface: s, tire: 'summer' }) * 2);
  for (const s of ['dry', 'wet']) assert.ok(T.friction({ surface: s, tire: 'summer' }) > T.friction({ surface: s, tire: 'winter' }));
});
test('summer tires lose grip in the cold; winter tires do not', () => {
  assert.ok(T.friction({ surface: 'dry', tire: 'summer', tempC: -5 }) < T.friction({ surface: 'dry', tire: 'summer', tempC: 20 }) * 0.8);
  near(T.friction({ surface: 'dry', tire: 'winter', tempC: -5 }), T.friction({ surface: 'dry', tire: 'winter', tempC: 20 }));
});
test('worn tread hurts wet and snow grip but not dry grip', () => {
  assert.equal(T.friction({ surface: 'dry', treadMm: 1.6 }), T.friction({ surface: 'dry', treadMm: 8 }));
  assert.ok(T.friction({ surface: 'wet', treadMm: 1.6 }) < T.friction({ surface: 'wet', treadMm: 8 }) * 0.7);
  assert.ok(T.friction({ surface: 'snow', treadMm: 2 }) < T.friction({ surface: 'snow', treadMm: 8 }));
});
test('stopping distance: 100 km/h at mu 1 is about 39 m and quadruples when speed doubles', () => {
  near(T.stoppingDistanceM(100, 1), 39.3, 0.2);
  near(T.stoppingDistanceM(100, 1) / T.stoppingDistanceM(50, 1), 4, 1e-9);
  assert.ok(T.stoppingDistanceM(50, 0.1) > T.stoppingDistanceM(50, 1) * 9.9);
});
test('maximum cornering speed rises with the square root of the radius', () => {
  near(T.maxCornerSpeedKmh(100, 1), 112.8, 0.3);
  near(T.maxCornerSpeedKmh(400, 1) / T.maxCornerSpeedKmh(100, 1), 2, 1e-9);
});
test('friction circle: braking and cornering share the same grip', () => {
  const mu = 1, base = T.frictionCircle({ speedKmh: 60, radiusM: 100, brakeMs2: 0, mu });
  assert.equal(base.state, 'grip');
  const braking = T.frictionCircle({ speedKmh: 60, radiusM: 100, brakeMs2: 9.5, mu });
  assert.ok(braking.used > base.used); assert.equal(braking.state, 'sliding');
  const left = T.brakeLeftMs2({ speedKmh: 60, radiusM: 100, mu });
  assert.ok(left < T.G * mu); near(T.frictionCircle({ speedKmh: 60, radiusM: 100, brakeMs2: left, mu }).used, 1, 1e-9);
  assert.equal(T.brakeLeftMs2({ speedKmh: 200, radiusM: 50, mu }), 0);
});
test('contact patch is load divided by pressure', () => {
  near(T.patchAreaCm2(400, 220), 178.4, 0.2);
  near(T.patchAreaCm2(400, 110) / T.patchAreaCm2(400, 220), 2, 1e-9);
});
test('pressure rises about 1 kPa per degree and returns to the set value at the set temperature', () => {
  near(T.pressureAtTempKpa(220, 20), 220, 1e-9);
  near(T.pressureAtTempKpa(220, -10) - 220, -30 * 321.3 / 293.15, 0.05);
  assert.ok(T.pressureAtTempKpa(220, 40) > 220);
});
test('wear: over-inflation wears the centre, under-inflation the edges, correct is even', () => {
  const over = T.wearProfile(300), under = T.wearProfile(150), ok = T.wearProfile(220);
  assert.ok(over[1] > over[0] && over[1] > over[2]); assert.ok(under[0] > under[1] && under[2] > under[1]); assert.deepEqual(ok, [1, 1, 1]);
  assert.equal(T.wearPattern(300), 'centre'); assert.equal(T.wearPattern(150), 'edges'); assert.equal(T.wearPattern(225), 'even');
  assert.equal(T.lifeAtPressurePct(220), 100); assert.ok(T.lifeAtPressurePct(150) < 80);
});
test('rolling resistance and fuel penalty increase as pressure falls', () => {
  assert.equal(T.fuelPenaltyPct(220), 0);
  assert.ok(T.fuelPenaltyPct(150) > 2 && T.fuelPenaltyPct(150) < 8);
  assert.ok(T.fuelPenaltyPct(300) < 0);
});
test('hydroplaning: about 94 km/h at 220 kPa in deep water, lower with worn tread, none without standing water', () => {
  near(T.hydroplaneSpeedKmh({ pressureKpa: 220, treadMm: 8, waterMm: 1.5 }), 94.1, 0.5);
  assert.ok(T.hydroplaneSpeedKmh({ pressureKpa: 220, treadMm: 2, waterMm: 4 }) < T.hydroplaneSpeedKmh({ pressureKpa: 220, treadMm: 8, waterMm: 4 }) * 0.75);
  assert.ok(T.hydroplaneSpeedKmh({ pressureKpa: 150, treadMm: 8, waterMm: 4 }) < T.hydroplaneSpeedKmh({ pressureKpa: 220, treadMm: 8, waterMm: 4 }));
  assert.equal(T.hydroplaneSpeedKmh({ pressureKpa: 220, waterMm: 0 }), null);
  assert.ok(T.hydroplaning(120, { pressureKpa: 220, treadMm: 8, waterMm: 4 })); assert.ok(!T.hydroplaning(60, { pressureKpa: 220, treadMm: 8, waterMm: 4 }));
});
test('tread status thresholds', () => {
  assert.equal(T.treadStatus(8).id, 'good'); assert.equal(T.treadStatus(3.5).id, 'winter'); assert.equal(T.treadStatus(2.5).id, 'replace'); assert.equal(T.treadStatus(1.5).id, 'illegal');
});
test('size code parsing and geometry: 205/55R16', () => {
  const t = T.parseTireSize('205/55R16'); assert.deepEqual(t, { width: 205, aspect: 55, rim: 16 });
  near(T.sidewallMm(t), 112.75, 1e-9); near(T.diameterMm(t), 631.9, 0.1); near(T.circumferenceMm(t), 1985, 1);
  assert.equal(T.parseTireSize('bad'), null);
});
test('speedometer error for other sizes', () => {
  const o = T.parseTireSize('205/55R16'), same = T.parseTireSize('205/55R16'), tall = T.parseTireSize('225/60R16'), plus1 = T.parseTireSize('225/45R17');
  near(T.speedoErrorPct(o, same), 0, 1e-9);
  assert.ok(T.speedoErrorPct(o, tall) > 4); assert.ok(Math.abs(T.speedoErrorPct(o, plus1)) < 1);
  near(T.trueSpeedKmh(100, o, tall), 100 * T.diameterMm(tall) / T.diameterMm(o), 1e-9);
});
test('decoding a full code with load index and speed rating', () => {
  const d = T.decodeTire('225/45R17 91V'); assert.equal(d.loadKg, 615); assert.equal(d.maxKmh, 240); assert.equal(d.rim, 17);
  assert.equal(T.decodeTire('225/45R17'), null);
});
test('tire age from the DOT code', () => {
  near(T.tireAgeYears('2318', 2026, 23), 8, 1e-9); near(T.tireAgeYears('0120', 2026, 1), 6, 1e-9); assert.equal(T.tireAgeYears('xx', 2026), null);
  assert.equal(T.ageStatus(11).id, 'replace'); assert.equal(T.ageStatus(7).id, 'inspect'); assert.equal(T.ageStatus(2).id, 'ok');
});
