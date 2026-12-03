import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../workbench/displacement/rigs/displacement-math.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('one cylinder of 86 x 86 mm is about 500 cc and four make 2.0 L', () => {
  near(D.cylinderVolumeCc(86, 86), 499.6, 0.1); near(D.displacementCc(86, 86, 4), 1998.4, 0.5); near(D.ccToLitres(D.displacementCc(86, 86, 4)), 2.0, 0.01);
});
test('cubic inches: a 5.7 L V8 is about 350 cubic inches', () => {
  near(D.ccToCi(D.displacementCc(99.2, 92, 8)), 350, 3);
  near(D.ccToCi(16.387064), 1, 1e-9);
});
test('displacement grows with the square of the bore and linearly with stroke and cylinders', () => {
  near(D.displacementCc(172, 86, 4) / D.displacementCc(86, 86, 4), 4, 1e-9); near(D.displacementCc(86, 172, 4) / D.displacementCc(86, 86, 4), 2, 1e-9); near(D.displacementCc(86, 86, 8) / D.displacementCc(86, 86, 4), 2, 1e-9);
});
test('classification of bore to stroke ratio', () => {
  assert.equal(D.squareness(D.boreStrokeRatio(99.2, 92)).id, 'oversquare'); assert.equal(D.squareness(D.boreStrokeRatio(86, 86)).id, 'square'); assert.equal(D.squareness(D.boreStrokeRatio(80, 95)).id, 'undersquare');
});
test('mean piston speed: 86 mm stroke at 6500 rpm is about 18.6 m/s', () => {
  near(D.meanPistonSpeedMs(86, 6500), 18.63, 0.01); assert.equal(D.pistonSpeedBand(18.6).id, 'normal'); assert.equal(D.pistonSpeedBand(12).id, 'relaxed'); assert.equal(D.pistonSpeedBand(22).id, 'high'); assert.equal(D.pistonSpeedBand(27).id, 'extreme');
  near(D.rpmForPistonSpeed(86, D.meanPistonSpeedMs(86, 6500)), 6500, 1e-6);
});
test('clearance volume adds chamber, dish, gasket and deck', () => {
  const c = D.clearanceVolumeCc({ boreMm: 86, chamberCc: 40, dishCc: 6, gasketBoreMm: 87, gasketThicknessMm: 0.9, deckMm: 0.3 });
  near(c.gasketCc, (Math.PI / 4) * 87 * 87 * 0.9 / 1000, 1e-9); near(c.deckCc, (Math.PI / 4) * 86 * 86 * 0.3 / 1000, 1e-9); near(c.totalCc, 40 + 6 + c.gasketCc + c.deckCc, 1e-9); near(c.totalCc, 53.1, 0.1);
});
test('a dome (negative dish) reduces the clearance volume and raises compression', () => {
  const base = { boreMm: 86, chamberCc: 40 }, flat = D.clearanceVolumeCc({ ...base, dishCc: 0 }).totalCc, dome = D.clearanceVolumeCc({ ...base, dishCc: -8 }).totalCc, sw = D.cylinderVolumeCc(86, 86);
  assert.ok(dome < flat); assert.ok(D.compressionRatio(sw, dome) > D.compressionRatio(sw, flat));
});
test('compression ratio: 500 cc swept over 55.5 cc is 10 to 1', () => { near(D.compressionRatio(499.5, 55.5), 10, 1e-9); });
test('the clearance volume needed for a target ratio is the inverse', () => {
  const sw = D.cylinderVolumeCc(86, 86); near(D.compressionRatio(sw, D.clearanceForRatio(sw, 10.5)), 10.5, 1e-9);
});
test('the chamber needed in the head hits the target ratio exactly', () => {
  const o = { boreMm: 86, strokeMm: 86, dishCc: 6, gasketBoreMm: 87, gasketThicknessMm: 0.9, deckMm: 0.3 }, ch = D.chamberForRatio({ ...o, targetRatio: 11 });
  const cl = D.clearanceVolumeCc({ boreMm: 86, chamberCc: ch, dishCc: 6, gasketBoreMm: 87, gasketThicknessMm: 0.9, deckMm: 0.3 }).totalCc;
  near(D.compressionRatio(D.cylinderVolumeCc(86, 86), cl), 11, 1e-9); assert.ok(ch > 0);
});
test('a thicker gasket lowers the compression ratio', () => {
  const sw = D.cylinderVolumeCc(86, 86), c = (t) => D.compressionRatio(sw, D.clearanceVolumeCc({ boreMm: 86, chamberCc: 40, dishCc: 6, gasketThicknessMm: t }).totalCc);
  assert.ok(c(1.6) < c(0.8));
});
test('octane guide thresholds', () => { assert.equal(D.octaneGuide(8.5).id, 'regular'); assert.equal(D.octaneGuide(10).id, 'mid'); assert.equal(D.octaneGuide(11).id, 'premium'); assert.equal(D.octaneGuide(13).id, 'high'); });
test('presets are believable sizes', () => {
  const sizes = D.PRESETS.map((p) => D.ccToLitres(D.displacementCc(p.boreMm, p.strokeMm, p.cylinders)));
  near(sizes[0], 1.6, 0.05); near(sizes[1], 2.0, 0.05); near(sizes[2], 3.5, 0.05); near(sizes[3], 5.7, 0.05); near(sizes[4], 6.2, 0.05);
});
