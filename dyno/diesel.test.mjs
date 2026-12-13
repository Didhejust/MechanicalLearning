import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../bays/diesel/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

test('compressing air heats it', () => assert.ok(D.compressionTempC({ ratio: 16 }) > D.compressionTempC({ ratio: 8 })));
test('diesel at 16:1 warm lights itself, gasoline at 10:1 does not knock', () => {
  assert.ok(D.dieselIgnites(D.compressionTempC({ ratio: 16 })));
  assert.ok(!D.gasKnocks(D.compressionTempC({ ratio: 10 })));
});
test('gasoline at 16:1 would self-ignite (knock) but modern 12:1 engines do not', () => { assert.ok(D.gasKnocks(D.compressionTempC({ ratio: 16 }))); assert.ok(!D.gasKnocks(D.compressionTempC({ ratio: 12 }))); });
test('deep cold start needs the glow plug', () => {
  const t = D.compressionTempC({ intakeC: -20, blockC: -20, ratio: 16 });
  assert.ok(!D.dieselIgnites(t)); assert.ok(D.dieselIgnites(t, true));
});
test('temp when fully squeezed matches end-of-compression temp', () => near(D.tempAtSqueeze({ squeeze: 16 }), D.compressionTempC({ ratio: 16 })));
test('temperature rises as the air is squeezed', () => assert.ok(D.tempAtSqueeze({ squeeze: 8 }) > D.tempAtSqueeze({ squeeze: 2 })));
test('higher compression is more efficient', () => assert.ok(D.realEfficiency(18) > D.realEfficiency(10)));
test('turbo makes no boost at low exhaust energy', () => assert.equal(D.turboTarget(D.exhaustEnergy(1200, 0.2)), 0));
test('turbo spools up with a lag', () => {
  let n = 0; const target = D.turboTarget(D.exhaustEnergy(3500, 1));
  n = D.stepTurbo(n, target, 0.2); assert.ok(n > 0 && n < target * 0.4);
  for (let i = 0; i < 100; i++) n = D.stepTurbo(n, target, 0.1);
  near(n, target, 0.001);
});
test('boost pressure ratio rises with turbo speed and is capped by wastegate', () => {
  assert.equal(D.boostPressureRatio(0), 1);
  near(D.boostPressureRatio(1), D.MAX_PR);
  near(D.boostBar(D.boostPressureRatio(1, 0.6)), 0.6);
});
test('intercooler gives denser air than no intercooler', () => {
  const pr = 2.2;
  assert.ok(D.airMassGain(pr, 25, D.chargeTempC(pr, 25, true)) > D.airMassGain(pr, 25, D.chargeTempC(pr, 25, false)));
});
test('compressor outlet is hotter than intake', () => assert.ok(D.compressorOutC(2) > 25));
test('SCR works in its window and not without DEF', () => {
  near(D.scrReduction(300, 0.5), 0.95); assert.equal(D.scrReduction(300, 0), 0);
  assert.ok(D.scrReduction(120, 0.5) < 0.1);
});
test('DEF status', () => { assert.equal(D.defStatus(0), 'empty'); assert.equal(D.defStatus(0.05), 'low'); assert.equal(D.defStatus(0.5), 'ok'); });
test('DPF fills at low exhaust temperature and burns off when hot', () => {
  let s = 0.5; for (let i = 0; i < 20; i++) s = D.stepDpf(s, { exhaustC: 250, dt: 1 });
  assert.ok(s > 0.5);
  let h = 0.9; for (let i = 0; i < 20; i++) h = D.stepDpf(h, { exhaustC: 600, dt: 1 });
  assert.ok(h < 0.9);
});
test('DPF status thresholds and back-pressure', () => {
  assert.equal(D.dpfStatus(0.1), 'ok'); assert.equal(D.dpfStatus(0.7), 'regen-soon'); assert.equal(D.dpfStatus(0.85), 'warning'); assert.equal(D.dpfStatus(1), 'derate');
  assert.ok(D.dpfBackpressureKpa(1) > D.dpfBackpressureKpa(0));
});
test('hydraulic power and PTO torque', () => {
  near(D.hydraulicKw(200, 60), 20); near(D.pumpFlowLpm(50, 1500, 1), 75);
  const kw = 20, rpm = 1500; near(D.ptoTorqueNm(kw, rpm, 1), 20 * 9549 / 1500);
});
