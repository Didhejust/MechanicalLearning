import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../bays/engine/rigs/physics.js';
const near = (a, b, tol = 0.001) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} vs ${b}`);

test('displacement of a 86 x 86 mm four is about 2.0 L', () => near(E.displacement(86, 86, 4), 1998, 0.01));
test('cylinder volume formula', () => near(E.cylinderVolumeCc(100, 100), 785.4, 0.001));
test('compression ratio', () => { near(E.compressionRatio(500, 50), 11); near(E.compressionRatio(400, 50), 9); });
test('clearanceForRatio inverts compressionRatio', () => near(E.compressionRatio(500, E.clearanceForRatio(500, 10)), 10));
test('knock depends on octane', () => { assert.ok(E.knocks(11, 87)); assert.ok(!E.knocks(11, 93)); });
test('piston at TDC is 0 deep, at BDC one stroke deep', () => {
  near(E.pistonDepth(0, 80, 140) + 1e-9, 1e-9, 1);
  near(E.pistonDepth(180, 80, 140), 80);
});
test('piston depth is symmetric about TDC', () => near(E.pistonDepth(60, 80, 140), E.pistonDepth(300, 80, 140)));
test('strokes cycle in order over 720 degrees', () => {
  assert.deepEqual([0, 180, 360, 540].map(E.strokeName), E.STROKES);
  assert.equal(E.strokeName(720), 'Intake');
});
test('valves are closed during compression and power', () => {
  for (const a of [250, 300, 400, 500]) { assert.ok(!E.intakeOpen(a) && !E.exhaustOpen(a), String(a)); }
  assert.ok(E.intakeOpen(90)); assert.ok(E.exhaustOpen(600));
});
test('torque and horsepower cross at 5252 rpm', () => near(E.horsepower(250, E.CROSSOVER_RPM), 250));
test('horsepower from torque and rpm', () => near(E.horsepower(300, 3000), 171.4, 0.001));
test('kW matches hp conversion', () => near(E.kw(E.lbFtToNm(300), 3000), E.hpToKw(E.horsepower(300, 3000)), 0.002));
test('torque curve peaks at peakRpm', () => {
  const c = { peak: 200, peakRpm: 4000, spread: 3800 };
  near(E.torqueCurve(4000, c), 200);
  assert.ok(E.torqueCurve(1500, c) < 200 && E.torqueCurve(7000, c) < 200);
});
test('sports engine peak power comes at higher rpm than the truck', () => {
  const peakRpm = (k) => { let best = 0, br = 0; for (let r = 1000; r <= E.ENGINES[k].redline; r += 100) { const h = E.horsepower(E.torqueFor(k, r), r); if (h > best) { best = h; br = r; } } return br; };
  assert.ok(peakRpm('sport') > peakRpm('truck'));
});
