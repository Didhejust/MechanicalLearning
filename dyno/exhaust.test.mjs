import test from 'node:test';
import assert from 'node:assert/strict';
import * as X from '../bays/exhaust/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);
const base = { displacementL: 2, rpm: 6000, load: 1, diameterMm: 55 };

test('air flow and gas density follow the engine and the temperature', () => {
  near(X.airMassGs(2, 6000, 1), 102, 0.5); assert.ok(X.airMassGs(2, 3000, 1) < X.airMassGs(2, 6000, 1)); near(X.airMassGs(4, 3000, 1) / X.airMassGs(2, 3000, 1), 2, 1e-9);
  near(X.gasDensity(20), 1.2, 0.01); assert.ok(X.gasDensity(700) < X.gasDensity(300));
});
test('exhaust temperature rises with load and speed', () => {
  assert.ok(X.egtC(1, 6000) > X.egtC(0.3, 3000)); assert.ok(X.egtC(0.1, 800) < 350); assert.ok(X.egtC(1, 6000) > 700);
});
test('back pressure falls with a wider pipe and rises with a clogged converter', () => {
  const a = X.backPressureKpa(base), b = X.backPressureKpa({ ...base, diameterMm: 70 }), c = X.backPressureKpa({ ...base, converter: 'clogged' });
  assert.ok(a.kpa > 10 && a.kpa < 40); assert.ok(b.kpa < a.kpa * 0.7); assert.ok(c.kpa > 3 * a.kpa);
  assert.ok(X.backPressureKpa({ ...base, muffler: 'straight' }).kpa < a.kpa);
  near(a.kpa / X.backPressureKpa({ ...base, rpm: 3000 }).kpa > 2 ? 1 : 0, 1);
});
test('back pressure scales with the square of the flow for the same gas', () => {
  const p1 = X.backPressureKpa({ ...base, load: 0.5, rpm: 3000 }), p2 = X.backPressureKpa({ ...base, load: 0.5, rpm: 6000 });
  assert.ok(p2.kpa / p1.kpa > 3);
});
test('power loss and noise', () => {
  near(X.powerLossPct(20), 4, 1e-9); assert.equal(X.powerLossPct(500), 50);
  assert.ok(X.exhaustNoiseDb(3000, 0.5, 'stock') < X.NOISE_LIMIT_DB); assert.ok(X.exhaustNoiseDb(3000, 0.5, 'straight') > X.NOISE_LIMIT_DB); assert.ok(X.exhaustNoiseDb(6000, 1, 'stock') > X.exhaustNoiseDb(2000, 0.2, 'stock'));
});
test('lambda and the converter window', () => {
  near(X.lambdaFromAfr(14.7), 1); near(X.afrFromLambda(1.02), 14.994, 1e-9);
  const w = (l) => X.converterEfficiency({ lambda: l, tempC: 500, health: 0.998 });
  assert.ok(w(1).nox > 0.95 && w(1).co > 0.95 && w(1).hc > 0.95);
  assert.ok(w(0.95).nox > 0.9 && w(0.95).co < 0.2); assert.ok(w(1.05).co > 0.9 && w(1.05).nox < 0.05);
});
test('a cold converter does almost nothing and a dead one fails', () => {
  assert.ok(X.lightOff(100) < 0.01); near(X.lightOff(300), 0.5, 1e-9); assert.ok(X.lightOff(400) > 0.97);
  assert.equal(X.tailpipe({ lambda: 1, tempC: 120, health: 0.998 }).pass, false);
  assert.equal(X.tailpipe({ lambda: 1, tempC: 500, health: 0.998 }).pass, true);
  assert.equal(X.tailpipe({ lambda: 1, tempC: 500, health: X.CONDITIONS.aged[1] }).pass, true);
  assert.equal(X.tailpipe({ lambda: 1, tempC: 500, health: X.CONDITIONS.worn[1] }).pass, false);
  assert.equal(X.tailpipe({ lambda: 1, tempC: 500, health: X.CONDITIONS.dead[1] }).pass, false);
});
test('running rich or lean breaks the window even with a good converter', () => {
  assert.equal(X.tailpipe({ lambda: 0.94, tempC: 500, health: 0.998 }).pass, false); assert.equal(X.tailpipe({ lambda: 1.06, tempC: 500, health: 0.998 }).pass, false);
  assert.ok(X.engineOut(0.9).co > 10 * X.engineOut(1).co * 0.5);
});
test('the rear sensor tells a healthy converter from a worn one', () => {
  assert.ok(X.rearSwingRatio(0.998) < 0.15); assert.ok(X.rearSwingRatio(X.CONDITIONS.aged[1]) < X.P0420_RATIO); assert.ok(X.rearSwingRatio(X.CONDITIONS.worn[1]) > X.P0420_RATIO); assert.equal(X.rearSwingRatio(0.3), 1);
});
test('narrowband sensor steps at lambda 1', () => {
  assert.ok(X.narrowbandV(0.97) > 0.85); assert.ok(X.narrowbandV(1.03) < 0.15); near(X.narrowbandV(1), 0.5, 1e-9);
});
test('misfire overheats the converter', () => { near(X.catTempC(600, 10), 900); assert.ok(X.catTempC(750, 10) > X.CAT_DAMAGE_C); });
test('fuel trim covers a lean error until it runs out of range', () => {
  const a = X.fuelTrim({ errorPct: 8 }); near(a.lambda, 1); assert.equal(a.code, null); assert.equal(a.state, 'normal');
  const b = X.fuelTrim({ errorPct: 22 }); near(b.lambda, 1); assert.equal(b.state, 'near the limit'); assert.equal(b.code, null);
  const c = X.fuelTrim({ errorPct: 30 }); assert.equal(c.code, 'P0171'); near(c.trim, 25); near(c.lambda, 1.05, 1e-9);
  assert.equal(X.fuelTrim({ errorPct: -30 }).code, 'P0172'); const o = X.fuelTrim({ errorPct: 10, loop: 'open' }); near(o.lambda, 1.1, 1e-9); assert.equal(o.code, null);
});
test('EGR demand is zero cold, at idle and at full load, and the valve condition changes what flows', () => {
  assert.equal(X.egrDemandPct({ load: 0.45, coolantC: 30 }), 0); assert.equal(X.egrDemandPct({ load: 0.05, coolantC: 90 }), 0); assert.equal(X.egrDemandPct({ load: 0.95, coolantC: 90 }), 0);
  assert.equal(X.egrDemandPct({ load: 0.45, coolantC: 90 }), 22);
  assert.equal(X.egrActualPct(20, 'ok'), 20); assert.equal(X.egrActualPct(20, 'closed'), 0); assert.equal(X.egrActualPct(0, 'open'), 25); assert.equal(X.egrActualPct(20, 'clogged'), 6);
});
test('EGR cuts NOx and flame temperature, and a stuck-open valve ruins the idle', () => {
  near(X.noxRelative(0), 1); assert.ok(X.noxRelative(20) < 0.3); assert.ok(X.peakFlameC(0.5, 20) < X.peakFlameC(0.5, 0));
  assert.equal(X.idleQuality(0, 0.05).id, 'ok'); assert.equal(X.idleQuality(25, 0.05).id, 'stall'); assert.equal(X.idleQuality(25, 0.5).id, 'ok');
});
test('EGR fault codes', () => { assert.equal(X.egrCode(20, 0), 'P0401'); assert.equal(X.egrCode(0, 25), 'P0402'); assert.equal(X.egrCode(20, 20), null); assert.equal(X.egrCode(20, 6), 'P0401'); });
test('DPF: short trips load it up, long hot trips clean it', () => {
  const city = X.dpfSimulate({ days: 90, tripKm: 8, avgExhaustC: 200 }), hw = X.dpfSimulate({ days: 60, tripKm: 60, avgExhaustC: 450 });
  assert.ok(city.limpDay !== null && city.warnDay !== null && city.warnDay <= city.limpDay); assert.equal(city.events.length, 0); assert.ok(hw.loads.at(-1) < 10); assert.equal(hw.limpDay, null);
  assert.ok(hw.passivePctPerKm > 0.15); assert.equal(city.passivePctPerKm, 0);
});
test('DPF: a trip of 25 km or more lets the forced regeneration finish', () => {
  const mixed = X.dpfSimulate({ days: 60, tripKm: 30, avgExhaustC: 300 }); assert.ok(mixed.events.length >= 1); assert.equal(mixed.limpDay, null);
  assert.ok(X.dpfBackPressureKpa(80) > X.dpfBackPressureKpa(10));
});
test('SCR: heat, DEF strength and level decide the conversion', () => {
  const ok = X.scrConversion({ tempC: 350, defConcPct: 32.5 }); near(ok, 0.95); assert.ok(X.SCR_ENGINE_OUT * (1 - ok) < X.NOX_LIMIT_GKWH);
  assert.ok(X.scrConversion({ tempC: 150, defConcPct: 32.5 }) === 0); assert.ok(X.SCR_ENGINE_OUT * (1 - X.scrConversion({ tempC: 180, defConcPct: 32.5 })) > X.NOX_LIMIT_GKWH);
  assert.equal(X.scrConversion({ tempC: 350, defConcPct: 32.5, defLevelPct: 0 }), 0); assert.equal(X.scrConversion({ tempC: 350, defConcPct: 0 }), 0);
  assert.ok(X.scrConversion({ tempC: 350, defConcPct: 20 }) < 0.5); assert.ok(X.scrConversion({ tempC: 600, defConcPct: 32.5 }) < ok);
  assert.equal(X.defQualityFactor(32.5), 1);
});
test('DEF use and range', () => {
  near(X.defConsumptionLPer100km(30), 1.2, 1e-9); near(X.defRangeKm(100, 20, 30), 1666.7, 0.1); assert.equal(X.defState(0).id, 'empty'); assert.equal(X.defState(8).id, 'low'); assert.equal(X.defState(50).id, 'ok');
});
