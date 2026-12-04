import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../bays/dynamics/rigs/physics.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);
const car = { mass: 1500, frontPct: 55, cgHeight: 0.55, wheelbase: 2.7, track: 1.55 };

test('static axle loads add up to the weight', () => { const s = D.axleLoadsN(car); near(s.front + s.rear, 1500 * D.G, 1e-6); near(s.front / (s.front + s.rear), 0.55, 1e-9); });
test('braking at 1 g moves about 3,000 N to the front of a 1,500 kg car', () => {
  near(D.longTransferN({ mass: 1500, axG: -1, cgHeight: 0.55, wheelbase: 2.7 }), -2997, 1); const w = D.wheelLoads({ ...car, axG: -1 }); near(w.front, 0.55 * 1500 * D.G + 2997, 1); near(w.front + w.rear, 1500 * D.G, 1e-6);
});
test('accelerating moves weight to the rear, and a taller or shorter wheelbase changes it', () => {
  const a = D.wheelLoads({ ...car, axG: 0.5 }); assert.ok(a.rear > D.axleLoadsN(car).rear); assert.ok(D.longTransferN({ mass: 1500, axG: 1, cgHeight: 0.8, wheelbase: 2.7 }) > D.longTransferN({ mass: 1500, axG: 1, cgHeight: 0.5, wheelbase: 2.7 }));
  assert.ok(D.longTransferN({ mass: 1500, axG: 1, cgHeight: 0.5, wheelbase: 3.2 }) < D.longTransferN({ mass: 1500, axG: 1, cgHeight: 0.5, wheelbase: 2.5 }));
});
test('cornering at 0.8 g shifts about 4,200 N to the outside wheels', () => { near(D.lateralTransferN({ mass: 1500, ayG: 0.8, cgHeight: 0.55, track: 1.55 }), 4177, 2); });
test('in a left turn the right tires carry more, and the left tires carry less', () => {
  const w = D.wheelLoads({ ...car, ayG: 0.6 }); assert.ok(w.fr > w.fl); assert.ok(w.rr > w.rl); const r = D.wheelLoads({ ...car, ayG: -0.6 }); assert.ok(r.fl > r.fr);
  near(w.fl + w.fr + w.rl + w.rr, 1500 * D.G, 1e-6);
});
test('a stiffer front roll share loads the front outside tire more', () => {
  const a = D.wheelLoads({ ...car, ayG: 0.6, rollFrontPct: 70 }), b = D.wheelLoads({ ...car, ayG: 0.6, rollFrontPct: 30 }); assert.ok(a.fr > b.fr); assert.ok(a.rr < b.rr);
});
test('an extreme corner lifts the inside wheel and never gives a negative load', () => {
  const w = D.wheelLoads({ mass: 1800, frontPct: 50, ayG: 1.1, cgHeight: 0.85, wheelbase: 2.8, track: 1.5, rollFrontPct: 70 }); assert.ok(w.lifted.length >= 1); for (const k of ['fl', 'fr', 'rl', 'rr']) assert.ok(w[k] >= 0);
});
test('static stability factor and its bands', () => {
  near(D.ssf(0.55, 1.55), 1.409, 0.001); assert.equal(D.stabilityBand(1.6).id, 'high'); assert.equal(D.stabilityBand(1.4).id, 'good'); assert.equal(D.stabilityBand(1.2).id, 'moderate'); assert.equal(D.stabilityBand(1.05).id, 'low');
  assert.ok(D.ssf(0.78, 1.6) < D.ssf(0.5, 1.55));
});
test('a roof load raises the centre of gravity', () => { const h = D.cgWithLoad({ mass: 1900, cgHeight: 0.75, loadKg: 100, loadHeight: 1.9 }); assert.ok(h > 0.75 && h < 0.9); near(D.cgWithLoad({ mass: 1900, cgHeight: 0.75, loadKg: 0, loadHeight: 1.9 }), 0.75, 1e-12); });
test('cornering stiffness grows with load but slower than the load', () => {
  const a = D.axleStiffness(4000), b = D.axleStiffness(8000); assert.ok(b > a && b < 2 * a); near(a / 4000, 15, 0.01); near(D.axleStiffness(4000, 0.5), a / 2, 1e-6);
});
test('a front-heavy car with equal tires understeers; a rear-heavy one oversteers; an even one is close to neutral', () => {
  const base = { mass: 1500, wheelbase: 2.7, speedKmh: 60, radiusM: 100, mu: 1 };
  assert.equal(D.cornering({ ...base, frontPct: 62 }).character.id, 'under'); assert.equal(D.cornering({ ...base, frontPct: 40 }).character.id, 'over'); assert.notEqual(D.cornering({ ...base, frontPct: 50 }).character.id, 'over');
});
test('worn rear tires turn a neutral car into an oversteerer, and worn front tires into an understeerer', () => {
  const base = { mass: 1500, wheelbase: 2.7, speedKmh: 60, radiusM: 100, mu: 1, frontPct: 50 }, neutral = D.cornering(base).K;
  assert.ok(D.cornering({ ...base, rearGrip: 0.7 }).K < neutral - 0.01); assert.ok(D.cornering({ ...base, frontGrip: 0.7 }).K > neutral + 0.01);
});
test('required steering angle rises with speed for an understeering car and falls for an oversteering one', () => {
  const o = { mass: 1500, wheelbase: 2.7, radiusM: 100, mu: 1 }, f = (p, v) => D.cornering({ ...o, frontPct: p, speedKmh: v }).steerDeg;
  assert.ok(f(62, 80) > f(62, 30)); assert.ok(f(40, 80) < f(40, 30)); near(D.cornering({ ...o, frontPct: 62, speedKmh: 5 }).steerDeg, D.cornering({ ...o, frontPct: 62, speedKmh: 5 }).neutralDeg, 0.01);
});
test('characteristic and critical speeds', () => {
  const K = 0.02; near(D.characteristicSpeedKmh(K, 2.7), Math.sqrt(2.7 * D.G / K) * 3.6, 1e-9); assert.equal(D.characteristicSpeedKmh(-0.01, 2.7), Infinity); assert.ok(Number.isFinite(D.criticalSpeedKmh(-0.01, 2.7))); assert.equal(D.criticalSpeedKmh(0.01, 2.7), Infinity);
});
test('on ice an ordinary corner exceeds the grip, and the front saturates first in a front-heavy car', () => {
  const o = { mass: 1500, wheelbase: 2.7, speedKmh: 50, radiusM: 60, mu: 0.1 }; assert.equal(D.cornering({ ...o, frontPct: 62 }).state, 'plow'); assert.equal(D.cornering({ ...o, frontPct: 40 }).state, 'slide');
  assert.equal(D.cornering({ ...o, frontPct: 50, mu: 1, speedKmh: 30 }).state, 'grip');
});
test('lifting off or braking mid-corner moves weight forward and can make a car oversteer', () => {
  const o = { mass: 1500, wheelbase: 2.7, speedKmh: 90, radiusM: 100, mu: 1, frontPct: 50, cgHeight: 0.6 }, steady = D.cornering(o), lift = D.cornering({ ...o, axG: -0.4 });
  assert.ok(lift.useR > steady.useR); assert.ok(lift.frontLoadN > steady.frontLoadN);
});
test('slide or tip: a normal car slides first, a tall one on a grippy road tips first', () => {
  const o = { radiusM: 80, mu: 0.8, cgHeight: 0.55, track: 1.55, speedKmh: 100 }; assert.equal(D.cornerOutcome(o).first, 'slide'); assert.equal(D.cornerOutcome(o).outcome, 'slide');
  const suv = D.cornerOutcome({ ...o, cgHeight: 0.95, track: 1.55, mu: 1.1 }); assert.equal(suv.first, 'tip');
  assert.equal(D.cornerOutcome({ ...o, speedKmh: 40 }).outcome, 'stable');
});
test('ESC slows the vehicle to stay under the limit', () => {
  const o = { speedKmh: 110, radiusM: 80, mu: 0.8, cgHeight: 0.55, track: 1.55 }, off = D.cornerOutcome(o), on = D.cornerOutcome({ ...o, esc: true });
  assert.equal(off.outcome, 'slide'); assert.equal(on.outcome, 'esc'); assert.ok(on.speedUsedKmh < 110); near(on.ayUsedG, 0.72, 0.001);
});
test('max cornering speed uses whichever limit is lower', () => {
  const a = D.maxCornerSpeedKmh({ radiusM: 100, mu: 1, cgHeight: 0.55, track: 1.55 }), b = D.maxCornerSpeedKmh({ radiusM: 100, mu: 1, cgHeight: 0.95, track: 1.5 }); assert.ok(b < a);
  near(D.maxCornerSpeedKmh({ radiusM: 100, mu: 0.1, cgHeight: 0.55, track: 1.55 }), Math.sqrt(0.1 * D.G * 100) * 3.6, 1e-9);
});
test('roll angle grows with lateral g and is larger for a tall vehicle', () => { assert.ok(D.rollAngleDeg(0.5, 0.8) > D.rollAngleDeg(0.5, 0.5)); near(D.rollAngleDeg(0.5, 0.5), 2, 1e-9); });
