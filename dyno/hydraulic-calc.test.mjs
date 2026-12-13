import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import * as H from '../bays/heavy-hydraulics/rigs/physics.js';
import { TOOLS } from '../toolbox/workbench-board.js';
import { BAYS } from '../toolbox/bay-board.js';
import { GLOSSARY } from '../workbench/hydraulic-calc/specs/glossary.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} vs ${b}`);

test('cylinder tab: a 100 mm bore at 200 bar pushes about 157 kN and pulls about 118 kN with a 50 mm rod', () => {
  near(H.cylinderForceKn(200, 100, 50), 157.08, 0.01); near(H.cylinderForceKn(200, 100, 50, true), 117.81, 0.01);
});
test('cylinder tab: speed and cycle time for 100 L/min on a 600 mm stroke', () => {
  const aE = H.cylinderAreaMm2(100, 50), aR = H.cylinderAreaMm2(100, 50, true), vE = H.cylinderSpeedMs(100, aE), vR = H.cylinderSpeedMs(100, aR);
  near(vE * 1000, 212.2, 0.2); near(vR * 1000, 283.0, 0.3); near(H.strokeTimeS(600, vE) + H.strokeTimeS(600, vR), 2.83 + 2.12, 0.05);
});
test('pump tab: 100 cc/rev at 1,800 rpm and 95 percent makes 171 L/min and needs about 67 kW at 200 bar and 85 percent', () => {
  const q = H.pumpFlowLpm(100, 1800, 0.95); near(q, 171, 1e-9); near(H.hydraulicPowerKw(200, q), 57, 0.01); near(H.pumpInputKw(200, q, 0.85), 67.06, 0.05); near(H.kwToHp(67.06), 89.9, 0.1);
});
test('motor tab: 100 cc/rev at 50 L/min and 200 bar gives about 500 rpm and 318 N·m before losses', () => {
  near(H.motorSpeedRpm(50, 100), 500, 1e-9); near(H.motorTorqueNm(200, 100), 318.3, 0.1);
});
test('line tab: 100 L/min in a 25 mm line is 3.4 m/s and suits a pressure line but not a suction line', () => {
  near(H.lineVelocityMs(100, 25), 3.39, 0.01); assert.equal(H.lineStatus('pressure', 3.39).id, 'ok'); assert.equal(H.lineStatus('suction', 3.39).id, 'high');
  const need = H.minLineIdMm(100, 1.2); assert.ok(need > 40); near(H.lineVelocityMs(100, need), 1.2, 1e-9);
});
test('the tool is registered on the Workbench and its page exists', () => {
  const t = TOOLS.find((x) => x.id === 'hydraulic-calc'); assert.ok(t && t.status === 'open'); assert.ok(existsSync(`${t.path}index.html`)); assert.ok(existsSync(t.decal));
  for (const id of t.related) assert.ok(BAYS.some((b) => b.id === id), id);
});
test('every glossary term used on the calculator page exists', () => {
  const html = readFileSync('workbench/hydraulic-calc/index.html', 'utf8'), rig = readFileSync('workbench/hydraulic-calc/rigs/hydraulic-rig.js', 'utf8');
  for (const m of (html + rig).matchAll(/data-term="([^"]+)"/g)) assert.ok(GLOSSARY[m[1]], m[1]);
});
