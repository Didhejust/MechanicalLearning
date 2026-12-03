import test from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../bays/hvac/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-6, `${a} vs ${b}`);

test('refrigerant pressure rises with temperature', () => { for (let t = -30; t < 80; t += 5) assert.ok(H.satPressureKpa(t + 5) > H.satPressureKpa(t)); });
test('pressure and temperature round-trip', () => { for (const t of [-10, 3, 25, 45, 60]) near(H.satTempC(H.satPressureKpa(t)), t, 0.001); });
test('known R-134a points', () => { near(H.satPressureKpa(0), 293, 0.001); near(H.satPressureKpa(40), 1017, 0.001); near(H.satPressureKpa(25), 664, 0.02); });
test('gauge pressure conversion', () => { near(H.gaugePsi(H.ATM_KPA), 0, 1e-6 + 0.001); near(H.absFromGaugePsi(H.gaugePsi(500)), 500); });
test('condenser runs hotter with less airflow', () => { assert.ok(H.condenserDeltaT(0) > H.condenserDeltaT(0.5) && H.condenserDeltaT(0.5) > H.condenserDeltaT(1)); near(H.condenserDeltaT(1), 12); });
test('vehicle speed and the fan both add airflow', () => { assert.ok(H.condenserAirflow({ fanOn: true, speedKmh: 0 }) > H.condenserAirflow({ fanOn: false, speedKmh: 0 })); assert.ok(H.condenserAirflow({ fanOn: false, speedKmh: 90 }) > 0.5); assert.equal(H.condenserAirflow({ fanOn: true, speedKmh: 200 }), 1); });
test('a healthy system at 30 °C reads about 30 psi low and 140 psi high', () => {
  const c = H.cycle({ ambientC: 30, speedKmh: 60, fanOn: true }); assert.ok(c.lowPsi > 25 && c.lowPsi < 40, String(c.lowPsi)); assert.ok(c.highPsi > 125 && c.highPsi < 175, String(c.highPsi)); assert.equal(c.evapC, 3);
});
test('the refrigerant states follow the loop: hot gas > liquid > cool gas > cold mist', () => {
  const c = H.cycle({ ambientC: 30, speedKmh: 60 }); assert.ok(c.hotGasC > c.liquidC && c.liquidC > c.coolGasC && c.coolGasC > c.mistC);
});
test('with the compressor off the pressures equalise at the ambient value', () => { const c = H.cycle({ ambientC: 30, compressorOn: false }); near(c.lowKpa, c.highKpa); near(c.lowKpa, H.satPressureKpa(30)); });
test('high pressure rises on a hot day with no airflow, and trips the cut-out', () => {
  const cool = H.cycle({ ambientC: 25, speedKmh: 90 }), hot = H.cycle({ ambientC: 42, speedKmh: 0, fanOn: false }); assert.ok(hot.highKpa > cool.highKpa * 1.8); assert.ok(hot.cutout); assert.equal(hot.on, false); assert.ok(!cool.cutout);
});
test('efficiency falls when the condenser is hotter', () => assert.ok(H.cycle({ ambientC: 25, speedKmh: 90 }).cop > H.cycle({ ambientC: 38, speedKmh: 0, fanOn: true }).cop));
test('each fault leaves its own gauge pattern', () => {
  const read = (fault) => H.gaugeReadings({ ambientC: 30, fault, speedKmh: 60 });
  for (const f of ['restriction', 'weak', 'blocked', 'air']) assert.equal(H.gaugePattern(read(f), 30, 60), f);
  assert.equal(H.gaugePattern(read('none'), 30, 60), 'normal');
});
test('a weak compressor makes the pressures converge', () => { const w = H.gaugeReadings({ ambientC: 30, fault: 'weak', speedKmh: 60 }), n = H.gaugeReadings({ ambientC: 30, speedKmh: 60 }); assert.ok(w.lowPsi > n.lowPsi && w.highPsi < n.highPsi); });
test('a blocked condenser raises the high side', () => assert.ok(H.gaugeReadings({ ambientC: 30, fault: 'blocked', speedKmh: 60 }).highPsi > 1.4 * H.gaugeReadings({ ambientC: 30, speedKmh: 60 }).highPsi));
test('a restriction pulls the low side into a vacuum', () => assert.ok(H.gaugeReadings({ ambientC: 30, fault: 'restriction', speedKmh: 60 }).lowPsi < 3));
test('low charge drops both pressures and warms the vents; overcharge raises both', () => {
  const lowC = H.gaugeReadings({ ambientC: 30, chargePct: 50, speedKmh: 60 }), ok = H.gaugeReadings({ ambientC: 30, speedKmh: 60 }), over = H.gaugeReadings({ ambientC: 30, chargePct: 130, speedKmh: 60 });
  assert.ok(lowC.lowPsi < ok.lowPsi && lowC.highPsi < ok.highPsi && lowC.ventC > ok.ventC); assert.ok(over.lowPsi > ok.lowPsi && over.highPsi > ok.highPsi);
  assert.equal(H.gaugePattern(lowC, 30, 60), 'undercharged'); assert.equal(H.gaugePattern(over, 30, 60), 'overcharged');
});
test('vent temperature is never above the outside air', () => { for (const f of Object.keys(H.FAULTS)) assert.ok(H.gaugeReadings({ ambientC: 30, fault: f, speedKmh: 60 }).ventC <= 30); });
test('dew point: 18 °C at 85% humidity is about 15.4 °C', () => near(H.dewPointC(18, 85), 15.4, 0.01));
test('dew point equals the air temperature at 100% humidity', () => near(H.dewPointC(10, 100), 10, 0.001));
test('moisture content and relative humidity are consistent', () => { const w = H.moistureGperKg(20, 60); near(H.relativeHumidity(20, w), 60, 0.001); assert.ok(H.relativeHumidity(25, w) < 60); });
test('heater output falls as the blower speeds up and needs warm coolant', () => {
  assert.ok(H.heaterEff(5) < H.heaterEff(1)); assert.ok(H.heaterOutC({ airC: 3, coolantC: 90, blower: 2 }) > 50); assert.equal(H.heaterOutC({ airC: 20, coolantC: 25, blower: 2 }) < 30, true);
});
test('blend door mixes hot and cold air', () => { near(H.ventTempC({ blend: 0, coldC: 5, hotC: 55 }), 5); near(H.ventTempC({ blend: 1, coldC: 5, hotC: 55 }), 55); near(H.ventTempC({ blend: 0.5, coldC: 5, hotC: 55 }), 30); });
const wet = { outsideC: 3, outsideRH: 85, dial: 0.5, mode: 'feet', acOn: false, recirc: true, blower: 3, occupants: 2, coolantC: 90 };
test('cold wet day: recirculating without AC fogs or mists the windshield', () => assert.notEqual(H.climate(wet).fog, 'clear'));
test('turning on the defrost mode clears it', () => assert.equal(H.climate({ ...wet, mode: 'defrost' }).fog, 'clear'));
test('fresh air clears it', () => assert.equal(H.climate({ ...wet, recirc: false }).fog, 'clear'));
test('the AC dries recirculating air so it no longer fogs', () => { assert.equal(H.climate({ ...wet, acOn: true }).fog, 'clear'); assert.ok(H.climate({ ...wet, acOn: true }).dewC < H.climate(wet).dewC); });
test('recirculation and passengers raise the dew point', () => { assert.ok(H.climate(wet).dewC > H.climate({ ...wet, recirc: false }).dewC); assert.ok(H.climate({ ...wet, occupants: 4 }).dewC > H.climate({ ...wet, occupants: 1 }).dewC); });
test('a cold engine means no heat and a foggy cabin', () => { const r = H.climate({ ...wet, coolantC: 25 }); assert.ok(r.ventC < H.climate(wet).ventC - 10); assert.notEqual(r.fog, 'clear'); });
test('on a hot day the AC cools the vents to about 5 °C', () => { const r = H.climate({ outsideC: 35, outsideRH: 50, dial: 0, mode: 'face', acOn: true, recirc: true, blower: 3, occupants: 2, coolantC: 90 }); assert.ok(r.ventC <= 6); assert.ok(r.cabinC < 25); });
test('fog status thresholds', () => { assert.equal(H.fogStatus(5, 10), 'fogged'); assert.equal(H.fogStatus(10, 10), 'misting'); assert.equal(H.fogStatus(14, 10), 'clear'); });
