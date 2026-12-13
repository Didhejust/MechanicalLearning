// Browser smoke test. Usage: node dyno/road-test.mjs   (starts its own static server)
// Env: BASE=http://localhost:8000/ to use an existing server; SHOTS=dir for screenshots.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import * as P from '../bays/hydraulics/rigs/physics.js';
import * as B from '../bays/brakes/rigs/physics.js';
import * as FI from '../bays/fuel-ignition/rigs/physics.js';
import * as DI from '../bays/diesel/rigs/physics.js';
import * as PN from '../bays/pneumatics/rigs/physics.js';
import * as SU from '../bays/suspension/rigs/physics.js';
import * as DL from '../bays/driveline/rigs/physics.js';
import * as EV from '../bays/ev-hybrid/rigs/physics.js';
import * as DG from '../bays/diagnostics/rigs/physics.js';
import { CASES as DCASES } from '../bays/diagnostics/specs/cases.js';
import * as SN from '../bays/sensors/rigs/physics.js';
import * as SF from '../bays/safety/rigs/physics.js';
import * as EX from '../bays/exhaust/rigs/physics.js';
import * as HH from '../bays/heavy-hydraulics/rigs/physics.js';
import * as DY from '../bays/dynamics/rigs/physics.js';
import * as MT from '../bays/maintenance/rigs/physics.js';
import * as TQ from '../workbench/torque-units/rigs/torque-math.js';
import * as DM from '../workbench/displacement/rigs/displacement-math.js';
import * as GM from '../workbench/gear-ratio/rigs/gear-math.js';
import * as TM from '../workbench/tire-size/rigs/tire-math.js';
import * as LT from '../bays/lighting/rigs/physics.js';
import * as TR from '../bays/tires/rigs/physics.js';
import * as HV from '../bays/hvac/rigs/physics.js';
import * as EN from '../bays/engine/rigs/physics.js';

import { BAYS, CATEGORIES } from '../toolbox/bay-board.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.env.SHOTS || mkdtempSync(join(tmpdir(), 'road-test-'));

let server, BASE = process.env.BASE;
if (!BASE) {
  const port = 8100 + Math.floor(Math.random() * 800);
  server = spawn('python3', ['-m', 'http.server', String(port)], { cwd: root, stdio: 'ignore' });
  BASE = `http://localhost:${port}/`;
  await new Promise((r) => setTimeout(r, 1000));
}

const PAGES = ['index.html', 'bays/hydraulics/index.html', 'bays/hydraulics/stations/01-why-liquids.html',
  'bays/hydraulics/stations/02-pascals-law.html', 'bays/hydraulics/stations/03-the-circuit.html',
  'bays/hydraulics/stations/04-real-world.html', 'bays/hydraulics/stations/05-final-inspection.html',
  // phase 2 bays
  'bays/engine/index.html', 'bays/engine/stations/01-four-strokes.html', 'bays/engine/stations/02-compression-and-displacement.html',
  'bays/engine/stations/03-torque-and-horsepower.html', 'bays/engine/stations/04-final-inspection.html',
  'bays/fuel-ignition/index.html', 'bays/fuel-ignition/stations/01-air-fuel-ratio.html', 'bays/fuel-ignition/stations/02-spark-and-injection.html',
  'bays/fuel-ignition/stations/03-emissions-and-check-engine.html', 'bays/fuel-ignition/stations/04-final-inspection.html',
  'bays/diesel/index.html', 'bays/diesel/stations/01-compression-ignition.html', 'bays/diesel/stations/02-turbocharger.html',
  'bays/diesel/stations/03-heavy-duty-systems.html', 'bays/diesel/stations/04-final-inspection.html',
  'bays/pneumatics/index.html', 'bays/pneumatics/stations/01-air-vs-oil.html', 'bays/pneumatics/stations/02-service-brakes.html',
  'bays/pneumatics/stations/03-spring-brakes-fail-safe.html', 'bays/pneumatics/stations/04-final-inspection.html',
  'bays/suspension/index.html', 'bays/suspension/stations/01-springs-and-shocks.html', 'bays/suspension/stations/02-alignment.html',
  'bays/suspension/stations/03-steering-systems.html', 'bays/suspension/stations/04-final-inspection.html',
  'bays/driveline/index.html', 'bays/driveline/stations/01-driveshafts-and-u-joints.html', 'bays/driveline/stations/02-the-differential.html',
  'bays/driveline/stations/03-4wd-and-awd.html', 'bays/driveline/stations/04-final-inspection.html',
  'bays/ev-hybrid/index.html', 'bays/ev-hybrid/stations/01-battery-pack.html', 'bays/ev-hybrid/stations/02-electric-motor.html',
  'bays/ev-hybrid/stations/03-regen-and-hybrids.html', 'bays/ev-hybrid/stations/04-final-inspection.html',
  'bays/diagnostics/index.html', 'bays/diagnostics/stations/01-thinking-like-a-tech.html', 'bays/diagnostics/stations/02-reading-codes.html',
  'bays/diagnostics/stations/03-case-files.html', 'bays/diagnostics/stations/04-final-inspection.html',
  'bays/sensors/index.html', 'bays/sensors/stations/01-sensors-and-signals.html', 'bays/sensors/stations/02-closed-loop-fuel.html',
  'bays/sensors/stations/03-live-data-detective.html', 'bays/sensors/stations/04-final-inspection.html',
  'bays/hvac/index.html', 'bays/hvac/stations/01-refrigeration-cycle.html', 'bays/hvac/stations/02-gauges-and-faults.html',
  'bays/hvac/stations/03-heat-and-defrost.html', 'bays/hvac/stations/04-final-inspection.html',
  'bays/tires/index.html', 'bays/tires/stations/01-grip-and-the-friction-circle.html', 'bays/tires/stations/02-pressure-tread-and-wet-roads.html',
  'bays/tires/stations/03-reading-the-sidewall.html', 'bays/tires/stations/04-final-inspection.html',
  'bays/lighting/index.html', 'bays/lighting/stations/01-lamps-wiring-and-relays.html', 'bays/lighting/stations/02-beams-aim-and-seeing-distance.html',
  'bays/lighting/stations/03-finding-the-fault.html', 'bays/lighting/stations/04-final-inspection.html',
  'workbench/index.html', 'workbench/tire-size/index.html', 'workbench/gear-ratio/index.html', 'workbench/displacement/index.html', 'workbench/torque-units/index.html',
  'bays/maintenance/index.html', 'bays/maintenance/stations/01-oil-and-lubrication.html', 'bays/maintenance/stations/02-filters-and-service-intervals.html',
  'bays/maintenance/stations/03-reading-your-fluids.html', 'bays/maintenance/stations/04-final-inspection.html',
  'bays/dynamics/index.html', 'bays/dynamics/stations/01-weight-transfer.html', 'bays/dynamics/stations/02-understeer-and-oversteer.html',
  'bays/dynamics/stations/03-sliding-tipping-and-stability-control.html', 'bays/dynamics/stations/04-final-inspection.html',
  'bays/heavy-hydraulics/index.html', 'bays/heavy-hydraulics/stations/01-pumps-and-system-types.html', 'bays/heavy-hydraulics/stations/02-valves-and-proportional-control.html',
  'bays/heavy-hydraulics/stations/03-hydrostatic-drives.html', 'bays/heavy-hydraulics/stations/04-reading-schematics.html', 'bays/heavy-hydraulics/stations/05-maintenance-failures-safety.html', 'bays/heavy-hydraulics/stations/06-final-inspection.html',
  'workbench/hydraulic-calc/index.html',
  'bays/safety/index.html', 'bays/safety/stations/01-crash-energy-and-crumple-zones.html', 'bays/safety/stations/02-seatbelts-and-airbags.html',
  'bays/safety/stations/03-collision-avoidance-and-stability-control.html', 'bays/safety/stations/04-final-inspection.html',
  'bays/exhaust/index.html', 'bays/exhaust/stations/01-exhaust-flow-back-pressure-and-noise.html', 'bays/exhaust/stations/02-converter-oxygen-sensors-and-fuel-trim.html',
  'bays/exhaust/stations/03-egr-evap-particulate-filters-and-scr.html', 'bays/exhaust/stations/04-final-inspection.html', 'progress/index.html'];

async function run(reducedMotion) {
  const tag = reducedMotion === 'reduce' ? 'reduced' : 'normal';
  const browser = await chromium.launch();
  const failures = [];
  for (const width of [375, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') failures.push(`console: ${m.text()}`); });
    page.on('pageerror', (e) => failures.push(`pageerror: ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 400) failures.push(`${r.status()} ${r.url()}`); });
    for (const p of PAGES) {
      await page.goto(BASE + p);
      await page.waitForSelector('.site-header');
      await page.screenshot({ path: join(shots, `${tag}-${width}-${p.replace(/[/.]/g, '_')}.png`), fullPage: true });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 1) failures.push(`horizontal overflow ${overflow}px at ${width}px on ${p}`);
      assert.equal(await page.locator('h1').count(), 1, `one h1 on ${p}`);
    }
    if (width === 1280) await scenarios(page, failures);
    await ctx.close();
  }
  await browser.close();
  console.log(`[${tag}] ${failures.length ? 'FAIL\n  ' + failures.join('\n  ') : 'ok'}`);
  return failures.length === 0;
}

async function scenarios(page, failures) {
  const check = (cond, msg) => { if (!cond) failures.push(msg); };
  // Home: coming-soon cards are not links
  await page.goto(BASE + 'index.html');
  const nOpen = BAYS.filter((b) => b.status === 'open').length;
  check((await page.locator('section.category:not(.workbench-band) a.card').count()) === nOpen, `${nOpen} open bays are links on the home page`);
  check((await page.locator('section.category:not(.workbench-band) .coming-soon').count()) === BAYS.length - nOpen, 'coming-soon cards match registry');
  check((await page.locator('section.category:not(.workbench-band)').count()) === CATEGORIES.filter((c) => BAYS.some((b) => b.category === c.id)).length, 'one section per category');
  await page.goto(BASE + 'bays/brakes/index.html');
  check((await page.locator('.related-bays .card').count()) >= 1, 'brakes overview has related bays');

  // Station 2: slider values match physics readout
  await page.goto(BASE + 'bays/hydraulics/stations/02-pascals-law.html');
  await page.fill('#sl-force input', '300'); await page.fill('#sl-d1 input', '2'); await page.fill('#sl-d2 input', '10');
  const expected = Math.round(P.outputForce(300, P.areaFromDiameter(0.02), P.areaFromDiameter(0.10)));
  const shown = Number((await page.textContent('.readouts .readout:nth-child(2) b')).replace(/[^\d]/g, ''));
  check(shown === expected, `station 2 output force ${shown} should equal ${expected}`);
  await page.click('#push-btn');
  await page.click('.inspection .choice >> nth=2');
  check(await page.locator('.inspection .feedback').isVisible(), 'inspection feedback visible');

  // Station 3: pump + extend moves cylinder; max load shows relief message; keyboard works
  await page.goto(BASE + 'bays/hydraulics/stations/03-the-circuit.html');
  const pos = async () => Number((await page.textContent('#ro-pos')).replace('%', ''));
  const p0 = await pos();
  await page.click('#pump-btn'); await page.click('#lever-extend');
  await page.waitForTimeout(1800);
  check((await pos()) > p0, 'cylinder extends when pump on and lever on Extend');
  await page.fill('#sl-load input', '120');
  await page.waitForTimeout(500);
  check((await page.textContent('#circuit-msg')).includes('Relief valve open'), 'relief valve message at max load');
  await page.fill('#sl-load input', '20');
  // keyboard: arrow keys move the lever
  await page.focus('#lever-extend'); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft');
  check((await page.getAttribute('#lever-retract', 'aria-checked')) === 'true', 'arrow keys change lever');
  await page.click('.rig [role=button][aria-label^="Pump"]');
  check(await page.locator('.parts-panel').isVisible(), 'parts panel opens');
  // keyboard-only: part opens with Enter
  await page.focus('.rig svg [role=button][aria-label^="Filter"]'); await page.keyboard.press('Enter');
  check((await page.textContent('.parts-panel h2')).includes('Filter'), 'part opens via keyboard');

  // Station 4: tabs
  await page.goto(BASE + 'bays/hydraulics/stations/04-real-world.html');
  for (const t of ['brakes', 'excavator', 'dump']) {
    await page.click('#tab-' + t);
    check(await page.locator('#panel-' + t).isVisible(), `tab ${t} shows`);
  }
  // Brakes bay: stopping distance readout matches physics, discs/drums fade, ABS beats locked wheels on ice
  await page.goto(BASE + 'bays/brakes/stations/01-stopping-power.html');
  await page.fill('#sl-speed input', '100'); await page.click('#surf-dry');
  const bd = Number((await page.textContent('#ro-bd')).replace(/[^\d]/g, ''));
  check(bd === Math.round(B.brakingDistance(B.kmhToMs(100), 0.9)), `braking distance ${bd} matches physics`);
  await page.click('#brake-btn'); await page.waitForTimeout(800);
  await page.goto(BASE + 'bays/brakes/stations/02-discs-and-drums.html');
  await page.fill('#sl-temp input', '600');
  check((await page.textContent('.callout')).includes('Brake fade'), 'fade message when hot');
  await page.goto(BASE + 'bays/brakes/stations/03-abs.html');
  await page.click('#surf-ice'); await page.click('#slam-btn'); await page.waitForTimeout(9500);
  check((await page.textContent('.callout')).includes('shorter'), 'ABS result shown after the stop');
  // Transmission bay: gear ratio readout, driving, clutch stall + converter
  await page.goto(BASE + 'bays/transmission/stations/01-gears-and-ratios.html');
  await page.fill('#sl-n1 input', '10'); await page.fill('#sl-n2 input', '40'); await page.fill('#sl-rpm input', '200');
  check((await page.textContent('#ro-ratio')).startsWith('4.00'), 'gear ratio readout 4.00');
  check((await page.textContent('#ro-rpm')).startsWith('50 '), 'output speed 50 rpm');
  await page.goto(BASE + 'bays/transmission/stations/02-the-gearbox.html');
  await page.click('#throttle-btn'); await page.waitForTimeout(1500);
  check(Number((await page.textContent('#ro-spd')).replace(/[^\d]/g, '')) > 5, 'car accelerates at full throttle');
  await page.goto(BASE + 'bays/transmission/stations/03-clutch-and-converter.html');
  await page.fill('#sl-rpm input', '700'); await page.fill('#sl-engage input', '100');
  check((await page.textContent('.callout')).includes('stall'), 'engine stalls when clutch dumped at idle');
  await page.click('#mode-converter');
  check(!(await page.locator('#sl-engage').isVisible()), 'clutch slider hidden in converter mode');
  // Cooling bay: cooling off overheats, hill climb with no fan overheats, antifreeze changes the freezing point
  await page.goto(BASE + 'bays/cooling/stations/01-heat-and-cooling.html');
  await page.fill('#sl-load input', '90'); await page.click('#cool-btn'); await page.waitForTimeout(7000);
  check((await page.textContent('#rig svg')).includes('BOILING') || (await page.textContent('#rig svg')).includes('overheating'), 'overheating shown with cooling off');
  await page.goto(BASE + 'bays/cooling/stations/02-the-coolant-loop.html');
  await page.fill('#sl-load input', '90'); await page.click('#fan-off'); await page.waitForTimeout(10000);
  check(Number((await page.textContent('#ro-temp')).replace(/[^\d]/g, '')) >= 110, 'engine overheats with no fan at a standstill');
  await page.selectOption('#fault-select', 'thermostat-closed');
  await page.goto(BASE + 'bays/cooling/stations/03-coolant-and-pressure.html');
  await page.fill('#sl-pct input', '0');
  check((await page.textContent('#ro-fz')).startsWith('0 '), 'plain water freezes at 0');
  await page.fill('#sl-pct input', '50');
  check((await page.textContent('#ro-fz')).startsWith('-37'), '50% antifreeze freezes at -37');
  // Electrical bay: Ohm's law readout, short blows the fuse, idling with loads drains the battery
  await page.goto(BASE + 'bays/electrical/stations/01-volts-amps-ohms.html');
  await page.fill('#sl-v input', '12'); await page.fill('#sl-r input', '4');
  check((await page.textContent('#ro-i')).startsWith('3.00'), 'I = 12 V / 4 ohm = 3 A');
  await page.goto(BASE + 'bays/electrical/stations/02-circuits-and-fuses.html');
  await page.click('#mode-series');
  check((await page.textContent('#circuit-msg')).includes('Series'), 'series message');
  await page.click('#mode-parallel'); await page.click('#short-btn');
  check((await page.textContent('#ro-f')) === 'BLOWN', 'short circuit blows the fuse');
  await page.click('#short-btn'); await page.click('#fuse-reset');
  check((await page.textContent('#ro-f')).startsWith('OK'), 'fuse can be replaced');
  await page.goto(BASE + 'bays/electrical/stations/03-charging-system.html');
  await page.click('#load-headlights'); await page.click('#load-heater'); await page.click('#load-defrost'); await page.waitForTimeout(1500);
  check((await page.textContent('#ro-net')).startsWith('-'), 'battery drains at idle with heavy loads');
  await page.fill('#sl-rpm input', '5000'); await page.waitForTimeout(500);
  check(!(await page.textContent('#ro-net')).startsWith('-'), 'battery stops draining at high rpm');
  // Engine bay: strokes step in order with valves closed during power; displacement + hp match physics
  await page.goto(BASE + 'bays/engine/stations/01-four-strokes.html');
  await page.click('#next-stroke');
  check((await page.textContent('#ro-stroke')) === 'Compression', 'next stroke goes Intake -> Compression');
  await page.click('#next-stroke');
  check((await page.textContent('#ro-stroke')) === 'Power' && (await page.textContent('#ro-iv')) === 'Closed' && (await page.textContent('#ro-ev')) === 'Closed', 'power stroke has both valves closed');
  await page.click('#next-stroke'); await page.click('#next-stroke');
  check((await page.textContent('#ro-stroke')) === 'Intake', 'strokes wrap around after exhaust');
  await page.goto(BASE + 'bays/engine/stations/02-compression-and-displacement.html');
  await page.fill('#sl-bore input', '100'); await page.fill('#sl-stroke input', '90'); await page.fill('#sl-cyl input', '6'); await page.fill('#sl-clear input', '60');
  const dispShown = Number((await page.textContent('#ro-disp')).match(/\((\d+) cc\)/)[1]);
  check(dispShown === Math.round(EN.displacement(100, 90, 6)), `engine displacement ${dispShown} matches physics`);
  check((await page.textContent('#ro-cr')).startsWith(EN.compressionRatio(EN.cylinderVolumeCc(100, 90), 60).toFixed(1)), 'compression ratio matches physics');
  await page.fill('#sl-clear input', '35'); await page.click('#oct-87');
  check((await page.textContent('#knock-msg')).includes('Knock risk'), 'knock warning at high compression on 87');
  await page.goto(BASE + 'bays/engine/stations/03-torque-and-horsepower.html');
  await page.click('#eng-sport'); await page.fill('#sl-rpm input', '6000');
  const hpShown = Number((await page.textContent('#ro-hp')).replace(/[^\d]/g, ''));
  check(hpShown === Math.round(EN.horsepower(EN.torqueFor('sport', 6000), 6000)), `hp readout ${hpShown} matches physics`);
  // Fuel & ignition bay: zone text, pulse width matches physics, fault -> check engine light + code
  await page.goto(BASE + 'bays/fuel-ignition/stations/01-air-fuel-ratio.html');
  await page.click('#p-ideal');
  check((await page.textContent('#ro-lambda')) === '1.00' && (await page.textContent('#ro-zone')).includes('Ideal'), 'AFR 14.7 is lambda 1.00, ideal');
  await page.fill('#sl-afr input', '11');
  check((await page.textContent('#ro-zone')) === 'Rich', 'AFR 11 is rich');
  await page.fill('#sl-afr input', '20');
  check((await page.textContent('#ro-zone')) === 'Lean', 'AFR 20 is lean');
  await page.goto(BASE + 'bays/fuel-ignition/stations/02-spark-and-injection.html');
  await page.fill('#sl-load input', '1'); await page.fill('#sl-rpm input', '3000');
  const pwShown = Number((await page.textContent('#ro-pw')).replace(' ms', ''));
  const pwExp = FI.pulseWidthMs(FI.fuelPerCycleMg(FI.airPerCycleMg(500, 1), FI.STOICH));
  check(Math.abs(pwShown - pwExp) < 0.06, `pulse width ${pwShown} matches physics ${pwExp.toFixed(1)}`);
  await page.fill('#sl-timing input', '35'); await page.click('#oct-87');
  check((await page.textContent('#ro-knock')) === 'KNOCKING', 'knock at 35 BTDC on 87');
  await page.click('#oct-93');
  check((await page.textContent('#ro-knock')) === 'None', 'no knock at 35 BTDC on 93');
  await page.goto(BASE + 'bays/fuel-ignition/stations/03-emissions-and-check-engine.html');
  check((await page.textContent('#mil')).includes('off'), 'check engine light starts off');
  await page.click('#fault-failingCat');
  check((await page.textContent('#mil')).includes('P0420') && (await page.textContent('#codes')).includes('Catalyst'), 'failing converter sets P0420');
  await page.click('#fault-failingCat'); await page.click('#fault-vacuumLeak');
  check((await page.textContent('#codes')).includes('P0171'), 'vacuum leak sets P0171');
  // Diesel bay: compression ignition vs glow plug, turbo lag + boost, SCR/DPF/PTO tabs
  await page.goto(BASE + 'bays/diesel/stations/01-compression-ignition.html');
  check((await page.textContent('#ro-result')) === 'Ignites', 'warm diesel at 16:1 ignites');
  await page.click('#blk-cold'); await page.fill('#sl-air input', '-20');
  check((await page.textContent('#ro-result')) === 'No ignition', 'deep-cold diesel does not ignite');
  await page.click('#glow');
  check((await page.textContent('#ro-result')) === 'Ignites', 'glow plug fixes the cold start');
  await page.fill('#sl-cr-gas input', '14');
  const tgShown = Number((await page.textContent('#ro-tg')).replace(/[^\d-]/g, ''));
  check(tgShown === Math.round(DI.compressionTempC({ intakeC: -20, ratio: 14, blockC: -20 })), `gasoline end temp ${tgShown} matches physics`);
  await page.goto(BASE + 'bays/diesel/stations/02-turbocharger.html');
  await page.fill('#sl-rpm input', '3500'); await page.click('#floor');
  await page.waitForTimeout(8000);
  const boost = Number((await page.textContent('#ro-boost')).replace(' bar', ''));
  check(boost > 0.6 && boost <= 0.81, `turbo boost ${boost} reaches the wastegate limit`);
  check(/\d/.test(await page.textContent('#ro-lag')) && (await page.textContent('#ro-lag')).endsWith('s'), 'turbo lag time is reported');
  await page.goto(BASE + 'bays/diesel/stations/03-heavy-duty-systems.html');
  await page.fill('#sl-def input', '0');
  check((await page.textContent('#ro-defs')) === 'EMPTY', 'DEF empty shows EMPTY');
  await page.click('#tab-dpf'); await page.fill('#sl-dpf-egt input', '250'); await page.click('#dpf-fill');
  const mb = page.locator('.motion-btn'); if ((await mb.textContent()).startsWith('Play')) await mb.click();
  await page.waitForTimeout(2500);
  const soot1 = Number((await page.textContent('#panel-dpf #ro-soot')).replace('%', ''));
  check(soot1 > 75, `soot builds up when the exhaust is cold (${soot1}%)`);
  await page.fill('#sl-dpf-egt input', '650'); await page.waitForTimeout(2500);
  const soot2 = Number((await page.textContent('#panel-dpf #ro-soot')).replace('%', ''));
  check(soot2 < soot1, `soot burns off when hot (${soot2}% < ${soot1}%)`);
  await page.click('#tab-pto'); await page.click('#pto-engage');
  check((await page.textContent('#panel-pto #ro-flow')) === `${DI.pumpFlowLpm(50, 1400).toFixed(0)} L/min`, 'PTO pump flow matches physics');
  // Pneumatics bay: air squeezes, governor cycle, brake chain matches physics, spring brakes stop a leaking truck
  await page.goto(BASE + 'bays/pneumatics/stations/01-air-vs-oil.html');
  await page.fill('#sl-push input', '10');
  check((await page.textContent('#ro-air')) === `${(PN.airVolumeFraction(10) * 100).toFixed(0)}%`, 'air volume left matches physics');
  check(Number((await page.textContent('#ro-oil')).replace('%', '')) > 99.9, 'oil barely compresses');
  await page.click('#tab-tank');
  const mbp = page.locator('.motion-btn'); if ((await mbp.textContent()).startsWith('Play')) await mbp.click();
  await page.click('#drain');
  check((await page.textContent('#panel-tank #ro-comp')) === 'PUMPING', 'compressor pumps when tank is drained');
  await page.waitForTimeout(6000);
  check(Number((await page.textContent('#panel-tank #ro-psi')).replace(/[^\d]/g, '')) > 95, 'tank refills toward cut-out');
  await page.goto(BASE + 'bays/pneumatics/stations/02-service-brakes.html');
  await page.fill('#sl-pedal input', '50'); await page.click('#chamber-30');
  const fShown = Number((await page.textContent('#ro-force')).replace(/[^\d]/g, ''));
  check(fShown === Math.round(PN.brakeChain({ pedal: 0.5, supplyPsi: 120, areaSqIn: 30, strokeIn: 1 }).force), `chamber force ${fShown} matches physics`);
  await page.fill('#sl-stroke input', '2.4');
  check((await page.textContent('#ro-adj')) === 'OUT OF ADJUSTMENT', 'long pushrod stroke is out of adjustment');
  await page.goto(BASE + 'bays/pneumatics/stations/03-spring-brakes-fail-safe.html');
  await page.fill('#sl-leak input', '2');
  await page.waitForTimeout(15000);
  check((await page.textContent('#ro-springs')) !== '0%' && (await page.textContent('#ro-warn')) === 'LOW AIR', 'springs apply and low-air warning shows after a big leak');
  check((await page.textContent('#ro-state')) === 'Stopped', 'spring brakes stop the truck');
  await page.click('#reset'); await page.fill('#sl-leak input', '0'); await page.click('#park');
  check((await page.textContent('#spring-msg')).includes('hiss'), 'parking knob explains the hiss');
  // Suspension bay: ride numbers match physics, alignment symptoms, steering ratio and assist
  await page.goto(BASE + 'bays/suspension/stations/01-springs-and-shocks.html');
  await page.fill('#sl-k input', '25'); await page.fill('#sl-c input', '300'); await page.fill('#sl-mass input', '400');
  check((await page.textContent('#ro-hz')) === `${SU.naturalFreqHz(25000, 400).toFixed(2)} Hz`, 'bounce frequency matches physics');
  check((await page.textContent('#ro-feel')) === 'Bouncy', 'low damping feels bouncy');
  await page.fill('#sl-c input', '2200');
  check((await page.textContent('#ro-feel')) === 'Well damped', 'moderate damping is well damped');
  await page.click('#curb'); await page.waitForTimeout(500);
  await page.goto(BASE + 'bays/suspension/stations/02-alignment.html');
  await page.click('#p-curb');
  check((await page.textContent('#ro-pull')) === 'To the left', 'curb hit pulls left');
  check((await page.textContent('#ro-wearL')).includes('outer'), 'positive camber wears the outer edge');
  await page.click('#p-toe');
  check((await page.textContent('#ro-wearL')).includes('feathered'), 'toe causes feathered wear');
  await page.click('#p-spec');
  check((await page.textContent('#ro-pull')) === 'Straight' && (await page.textContent('#ro-life')) === '100%', 'factory settings track straight with full tire life');
  await page.goto(BASE + 'bays/suspension/stations/03-steering-systems.html');
  await page.fill('#sl-ratio input', '16'); await page.fill('#sl-hw input', '320');
  check((await page.textContent('#ro-road')) === '20.0°', 'road wheel angle is steering wheel angle over ratio');
  await page.click('#tab-assist'); await page.click('#as-hydraulic');
  const effOn = Number((await page.textContent('#panel-assist #ro-effort')).replace(/[^\d.]/g, ''));
  await page.click('#power');
  const effOff = Number((await page.textContent('#panel-assist #ro-effort')).replace(/[^\d.]/g, ''));
  check(effOff > effOn * 4, `engine off makes hydraulic steering much heavier (${effOn} -> ${effOff})`);
  // Driveline bay: u-joint variation, paired joints, diff speeds and ice, 4WD binding
  await page.goto(BASE + 'bays/driveline/stations/01-driveshafts-and-u-joints.html');
  await page.fill('#sl-angle input', '20');
  const varShown = Number((await page.textContent('#ro-var')).replace('%', ''));
  check(Math.abs(varShown - DL.speedVariationPct(20)) < 0.6, `u-joint variation ${varShown}% matches physics`);
  await page.click('#second');
  check(Number((await page.textContent('#ro-var')).replace('%', '')) < 0.5, 'a second aligned joint cancels the variation');
  await page.click('#phase-bad');
  check(Number((await page.textContent('#ro-var')).replace('%', '')) > varShown, 'twisted yokes make it worse');
  await page.fill('#sl-speed input', '100'); await page.fill('#sl-ratio input', '3.5');
  check((await page.textContent('#ro-shaft')).replace(/[^\d]/g, '') === String(Math.round(DL.driveshaftRpm(DL.wheelRpmFromSpeed(100), 3.5))), 'driveshaft rpm matches physics');
  await page.goto(BASE + 'bays/driveline/stations/02-the-differential.html');
  await page.fill('#sl-radius input', '10');
  const lw = Number((await page.textContent('#ro-left')).replace(/[^\d]/g, '')), rw = Number((await page.textContent('#ro-right')).replace(/[^\d]/g, ''));
  check(rw > lw, `outer (right) wheel ${rw} rpm is faster than inner ${lw} rpm in a left turn`);
  await page.click('#dt-locker');
  check((await page.textContent('#ro-left')) === (await page.textContent('#ro-right')), 'locker forces equal wheel speeds');
  await page.click('#sc-ice'); await page.click('#dt-open');
  check((await page.textContent('#ro-go')) === 'STUCK', 'open diff with one wheel on ice is stuck');
  await page.click('#dt-lsd');
  check((await page.textContent('#ro-go')) === 'Moves', 'limited-slip pulls away from ice');
  await page.goto(BASE + 'bays/driveline/stations/03-4wd-and-awd.html');
  await page.click('#lay-4wd'); await page.click('#sf-pavement'); await page.fill('#sl-radius input', '8');
  check((await page.textContent('#ro-bind')) === 'BINDING', 'part-time 4WD binds on pavement in a tight turn');
  await page.click('#sf-snow'); await page.fill('#sl-radius input', '20');
  check((await page.textContent('#ro-bind')) === 'Fine', 'part-time 4WD is fine on snow in a gentle turn');
  await page.click('#lay-awd'); await page.click('#ice-front');
  const split = (await page.textContent('#ro-split')).split('/').map((x) => Number(x.replace(/[^\d]/g, '')));
  check(split[1] > split[0], 'AWD sends more torque to the rear when the front is on ice');
  // EV & hybrid bay: pack numbers match physics, motor torque from zero rpm, regen and hybrid flows
  await page.goto(BASE + 'bays/ev-hybrid/stations/01-battery-pack.html');
  await page.fill('#sl-series input', '108'); await page.fill('#sl-parallel input', '36'); await page.fill('#sl-speed input', '90');
  check((await page.textContent('#ro-kwh')) === `${EV.packKwh(108, 36).toFixed(1)} kWh`, 'pack energy matches physics');
  check((await page.textContent('#ro-volts')) === `${Math.round(EV.packVoltage(108))} V` && (await page.textContent('#ro-hv')) === 'HIGH VOLTAGE', 'pack voltage and HV label');
  const rng = (t) => Number(t.replace(/[^\d]/g, ''));
  const r1 = rng(await page.textContent('#ro-range')); await page.fill('#sl-parallel input', '70');
  check(rng(await page.textContent('#ro-range')) > r1, 'more parallel cells gives more range');
  await page.goto(BASE + 'bays/ev-hybrid/stations/02-electric-motor.html');
  await page.fill('#sl-rpm input', '0');
  check((await page.textContent('#ro-mtq')) === '320 N·m' && (await page.textContent('#ro-etq')).includes('Idling'), 'motor torque is full at zero rpm while the engine idles');
  await page.fill('#sl-rpm input', '9000');
  check(rng(await page.textContent('#ro-mtq')) < 160, 'motor torque falls above base speed');
  await page.goto(BASE + 'bays/ev-hybrid/stations/03-regen-and-hybrids.html');
  await page.click('#p-reset'); await page.click('#p-accel'); await page.waitForTimeout(4500);
  check(rng(await page.textContent('#panel-drive #ro-speed')) > 5, 'EV accelerates');
  await page.click('#p-gentle'); await page.waitForTimeout(1500);
  check(rng(await page.textContent('#panel-drive #ro-regen')) > 0, 'regen force while braking');
  await page.click('#regen'); await page.waitForTimeout(600);
  check((await page.textContent('#panel-drive #ro-regen')) === '0 N', 'no regen when it is turned off');
  await page.click('#tab-hybrid'); await page.click('#hy-series'); await page.click('#hm-launch');
  check((await page.textContent('#panel-hybrid #ro-eng')) === 'OFF', 'series hybrid launches electric with the engine off');
  await page.click('#hm-cruise');
  check((await page.textContent('#panel-hybrid #ro-bat')).includes('charging'), 'series hybrid engine charges the battery at cruise');
  await page.click('#hy-parallel');
  check((await page.textContent('#panel-hybrid #ro-path')) === 'Engine only', 'parallel hybrid cruises on the engine');
  await page.click('#hm-brake');
  check((await page.textContent('#panel-hybrid #ro-bat')).includes('charging'), 'braking charges the battery');
  // Diagnostics bay: loop flowchart and example, scan tool decode + links, case 1 completes with the physics score
  await page.goto(BASE + 'bays/diagnostics/stations/01-thinking-like-a-tech.html');
  await page.click('[data-node="test"]');
  check((await page.textContent('#loop-detail')).includes('Test the theory'), 'clicking a loop step explains it');
  await page.click('#example-next'); await page.click('#example-next');
  await page.click('#example-choice-1');
  check((await page.textContent('#example-text')).includes('not a test'), 'replacing a part is called out as a bad test');
  await page.click('#example-next');
  for (let i = 0; i < 4; i++) await page.click('#example-choice-0');
  await page.click('#example-next'); await page.click('#example-next');
  check((await page.textContent('#example-text')).includes('Loop complete'), 'the worked example reaches the end');
  await page.goto(BASE + 'bays/diagnostics/stations/02-reading-codes.html');
  await page.click('#code-P0420');
  check((await page.textContent('#decoded')).includes('Catalyst') && (await page.textContent('#decoded')).includes('Generic'), 'P0420 decodes as a generic catalyst code');
  check((await page.getAttribute('#learn-link', 'href')) === '../../fuel-ignition/stations/03-emissions-and-check-engine.html', 'the code links to its station');
  await page.fill('#code-input', 'P1000'); await page.click('#decode');
  check((await page.textContent('#decoded')).includes('Manufacturer'), 'P1000 is manufacturer-specific');
  await page.fill('#code-input', 'ZZ'); await page.click('#decode');
  check((await page.textContent('#decoded')).includes('not a valid'), 'an invalid code is rejected politely');
  await page.click('#clear');
  check((await page.textContent('#code-list')).includes('No codes stored'), 'clearing codes empties the list');
  await page.click('#rescan');
  check((await page.locator('#code-P0420').count()) === 1, 'codes return after driving');
  await page.goto(BASE + 'bays/diagnostics/stations/03-case-files.html');
  await page.click('#case-spongy-brake');
  check(await page.locator('#test-bleed').isDisabled(), 'bleeding is locked until the pedal is pumped');
  await page.click('#test-pump');
  check(!(await page.locator('#test-bleed').isDisabled()), 'bleeding unlocks after pumping');
  await page.click('#test-bleed');
  await page.check('#dx-air'); await page.click('#submit');
  const dc = DCASES.find((c) => c.id === 'spongy-brake'), want = DG.scoreCase(dc, ['pump', 'bleed'], 'air').total;
  check((await page.textContent('#score')).includes(`Score: ${want} out of 100`), `case 1 score matches the scoring logic (${want})`);
  check((await page.locator('#result a[href$="hydraulics/stations/01-why-liquids.html"]').count()) === 1, 'the result links back to the matching station');
  // Sensors bay: sensor voltages and faults, closed-loop trims, live-data detective
  await page.goto(BASE + 'bays/sensors/stations/01-sensors-and-signals.html');
  await page.fill('#sl-input input', '90');
  check((await page.textContent('#ro-volts')) === `${SN.ectVoltage(90).toFixed(2)} V`, 'coolant sensor voltage matches physics');
  await page.click('#f-open');
  check((await page.textContent('#ro-code')) === 'P0118' && (await page.textContent('#ro-ecu')).includes('No valid'), 'open circuit sets P0118');
  await page.click('#f-ground');
  check((await page.textContent('#ro-code')) === 'P0117', 'short to ground sets P0117');
  await page.click('#f-drift');
  check((await page.textContent('#ro-code')) === 'None' && (await page.textContent('#ro-status')) === 'In range', 'a corroded connector gives a wrong reading with no code');
  await page.click('#sn-tps'); await page.click('#f-ok');
  check((await page.textContent('#ro-code')) === 'None', 'throttle sensor healthy');
  await page.goto(BASE + 'bays/sensors/stations/02-closed-loop-fuel.html');
  await page.click('#ff-vacuum'); await page.click('#p-idle'); await page.click('#settle');
  const needIdle = Number((await page.textContent('#ro-need')).replace(/[^\d.-]/g, ''));
  check(needIdle === Math.round(SN.requiredTrimPct({ rpm: 800, load: 0.22, fault: 'vacuum', leakGps: 0.7 })), `vacuum leak trim at idle (${needIdle}%) matches physics`);
  await page.click('#p-cruise'); await page.click('#settle');
  const needCruise = Number((await page.textContent('#ro-need')).replace(/[^\d.-]/g, ''));
  check(needCruise < needIdle / 3, `the same leak needs far less correction at cruise (${needCruise}% vs ${needIdle}%)`);
  await page.click('#ff-maf'); await page.click('#p-idle'); await page.click('#settle');
  const mIdle = (await page.textContent('#ro-need')); await page.click('#p-cruise'); await page.click('#settle');
  check(mIdle === (await page.textContent('#ro-need')), 'a dirty airflow sensor needs the same trim at every speed');
  await page.click('#ff-injector'); await page.click('#settle');
  check((await page.textContent('#ro-total')).startsWith('-') || (await page.textContent('#ro-total')).startsWith('−'), 'a leaking injector gives negative trim');
  await page.click('#ff-vacuum'); await page.fill('#sl-leak input', '1.5'); await page.click('#p-idle'); await page.click('#settle');
  check((await page.textContent('#ro-status')).includes('P0171'), 'a big vacuum leak at idle sets P0171');
  await page.goto(BASE + 'bays/sensors/stations/03-live-data-detective.html');
  await page.click('#sc-vacuum');
  check((await page.textContent('#pid-stft .flag')).includes('HIGH'), 'idle fuel trim is flagged high for the vacuum-leak car');
  await page.click('#cond-cruise');
  check((await page.textContent('#pid-stft .flag')) === 'OK', 'cruise trim is normal for the vacuum-leak car');
  await page.click('#cond-idle'); await page.check('#dx-vacuum'); await page.click('#submit');
  check((await page.textContent('#score')).includes('Well done'), 'correct live-data diagnosis is rewarded');
  // Air conditioning bay: cycle, gauge faults, fog
  await page.goto(BASE + 'bays/hvac/stations/01-refrigeration-cycle.html');
  const cy = HV.cycle({ ambientC: 30, speedKmh: 0, fanOn: true, compressorOn: true });
  check(Math.abs(Number((await page.textContent('#ro-low')).replace(/[^\d.-]/g, '')) - cy.lowPsi) <= 1.5, 'cycle low-side gauge matches physics');
  await page.click('#comp');
  check(!(await page.textContent('#ro-state')).toLowerCase().includes('cut'), 'compressor off is not a cut-out');
  await page.goto(BASE + 'bays/hvac/stations/02-gauges-and-faults.html');
  await page.click('#fl-blocked');
  check((await page.textContent('#ro-pattern')).length > 3, 'a blocked condenser airflow fault gives a gauge pattern');
  await page.click('#fl-none');
  await page.goto(BASE + 'bays/hvac/stations/03-heat-and-defrost.html');
  await page.click('#p-wet');
  const wetFog = HV.climate({ outsideC: 3, outsideRH: 85, dial: 0.5, mode: 'feet', acOn: false, recirc: true, blower: 3, occupants: 2, coolantC: 90 }).fog;
  const fogName = { clear: 'Clear', misting: 'Misting up', fogged: 'FOGGED' };
  check((await page.textContent('#ro-fog')) === fogName[wetFog], `cold wet morning windshield state matches physics (${wetFog})`);
  await page.click('#md-defrost'); await page.click('#ac'); await page.click('#recirc');
  check((await page.textContent('#ro-fog')) === 'Clear', 'defrost with A/C on and fresh air clears the glass');
  await page.click('#p-cold-engine');
  check(Number((await page.textContent('#ro-vent')).replace(/[^\d.-]/g, '')) < 10, 'a cold engine start gives cold air from the heater vents');
  // Tires bay: grip, pressure and wear, sidewall decoding
  await page.goto(BASE + 'bays/tires/stations/01-grip-and-the-friction-circle.html');
  const num = async (id) => Number((await page.textContent(id)).replace(/[^\d.-]/g, ''));
  await page.click('#sf-ice'); await page.click('#ti-allseason');
  check((await num('#ro-mu')) === Number(TR.friction({ surface: 'ice', tire: 'allseason', tempC: 20 }).toFixed(2)), 'ice grip matches physics');
  await page.click('#sf-dry');
  const dryStop = await num('#ro-stop'); await page.click('#sf-ice'); const iceStop = await num('#ro-stop');
  check(iceStop > dryStop * 8, `ice stopping distance (${iceStop} m) is many times the dry one (${dryStop} m)`);
  await page.click('#p-wet');
  check((await page.textContent('#ro-state')) !== 'Gripping', 'braking hard in a wet bend is close to the limit or sliding');
  await page.click('#p-cold');
  const coldMu = await num('#ro-mu'); await page.click('#ti-winter');
  check(coldMu < 0.9 && coldMu < TR.friction({ surface: 'dry', tire: 'summer', tempC: 20 }) - 0.15, 'summer tires lose grip on a frosty morning');
  await page.click('#p-dry');
  check((await page.textContent('#ro-state')) === 'Gripping', 'a gentle dry bend is well within grip');
  await page.goto(BASE + 'bays/tires/stations/02-pressure-tread-and-wet-roads.html');
  await page.click('#p-over');
  check((await page.textContent('#ro-wear')) === 'Down the centre', 'over-inflation wears the centre');
  await page.click('#p-low');
  check((await page.textContent('#ro-wear')) === 'Both edges', 'under-inflation wears both edges');
  await page.click('#p-storm');
  const hs = TR.hydroplaneSpeedKmh({ pressureKpa: TR.pressureAtTempKpa(180, 10), treadMm: 2, waterMm: 4 });
  check(Math.abs((await num('#ro-hydro')) - Math.round(hs)) <= 1, `hydroplaning speed matches physics (${Math.round(hs)} km/h)`);
  await page.click('#p-frost');
  check(Math.abs((await num('#ro-now')) - Math.round(TR.pressureAtTempKpa(220, -15))) <= 1, 'a frosty morning lowers the pressure as predicted');
  await page.goto(BASE + 'bays/tires/stations/03-reading-the-sidewall.html');
  check((await page.textContent('#ro-err')).startsWith('0.0') || (await page.textContent('#ro-err')) === '0.0%', 'the original size has no speedometer error');
  await page.click('#p-tall');
  check((await page.textContent('#ro-code')).startsWith('225/60R16'), 'taller preset shows the new code');
  const te = TR.speedoErrorPct({ width: 205, aspect: 55, rim: 16 }, { width: 225, aspect: 60, rim: 16 });
  check(Math.abs((await num('#ro-err')) - Number(te.toFixed(1))) < 0.15, `speedometer error matches physics (${te.toFixed(1)}%)`);
  // Unit toggle: metric by default, imperial converts slider values and readouts, remembered across reloads
  await page.goto(BASE + 'bays/tires/stations/01-grip-and-the-friction-circle.html');
  check((await page.textContent('#sl-speed output')).includes('km/h') && (await page.getAttribute('#units-toggle', 'aria-pressed')) === 'false', 'metric is the default');
  await page.click('#units-toggle');
  check((await page.textContent('#sl-speed output')).includes('mph') && (await page.textContent('#ro-stop')).endsWith('ft'), 'imperial shows mph and feet');
  check((await page.getAttribute('#sl-speed input', 'aria-valuetext')).includes('mph'), 'the slider announces miles per hour');
  check(Math.abs((await num('#sl-temp output')) - 68) < 0.5, '20 °C reads 68 °F');
  await page.click('#p-ice');
  check((await page.textContent('#ro-stop')).endsWith('ft') && (await page.textContent('#sl-temp output')).includes('°F'), 'readouts stay imperial after the rig re-renders');
  await page.reload();
  check((await page.textContent('#sl-speed output')).includes('mph'), 'the choice is remembered after a reload');
  await page.click('#units-toggle');
  check((await page.textContent('#sl-speed output')).includes('km/h') && (await page.textContent('#ro-stop')).endsWith('m'), 'switching back restores metric');
  await page.evaluate(() => localStorage.removeItem('ml:units'));
  // Lighting bay: lamp circuit, beams, fault finding
  await page.goto(BASE + 'bays/lighting/stations/01-lamps-wiring-and-relays.html');
  await page.click('#p-old');
  const old = LT.lampState({ lamp: 'halogen', supplyV: 13.2, seriesOhms: LT.WIRING.direct.ohms + 0.5 });
  check(Math.abs((await num('#ro-volts')) - Number(old.lampV.toFixed(1))) < 0.11, `lamp voltage in the old-car preset matches physics (${old.lampV.toFixed(1)} V)`);
  check(Math.abs((await num('#ro-bright')) - Math.round(old.brightness * 100)) <= 1, 'brightness matches physics');
  await page.click('#wr-relay'); await page.fill('#sl-extra input', '0');
  check((await num('#ro-bright')) > Math.round(old.brightness * 100) + 20, 'a relay and a clean connector bring the light back');
  await page.click('#lp-led');
  check((await num('#ro-eff')) > 80, 'LED efficiency is far above halogen');
  await page.goto(BASE + 'bays/lighting/stations/02-beams-aim-and-seeing-distance.html');
  await page.click('#p-fast');
  check((await page.textContent('#ro-verdict')) === 'Overdriving', 'fast on a dark road with low beams is overdriving');
  const seeW = LT.seeingDistanceM({ lamp: 'halogen', beam: 'low', target: 'pedestrian', clarityPct: 100, errDeg: 0 });
  check(Math.abs((await num('#ro-see')) - Math.round(seeW)) <= 1, `seeing distance matches physics (${Math.round(seeW)} m)`);
  await page.click('#bm-high');
  check((await num('#ro-see')) > seeW + 15, 'high beam sees farther');
  await page.click('#p-good');
  check((await page.textContent('#ro-verdict')) === 'Can stop in time', 'a modest speed lets you stop in time');
  await page.click('#p-loaded');
  check((await num('#ro-glare')) > 10, 'a loaded boot raises glare');
  await page.goto(BASE + 'bays/lighting/stations/03-finding-the-fault.html');
  await page.click('#reveal');
  const FNAME = Object.fromEntries(Object.entries(LT.FAULTS).map(([k, v]) => [v, k]));
  const fk = FNAME[await page.textContent('#ro-fault')], cc = LT.lampCircuit({ fault: fk });
  check(!!fk, 'the revealed fault is a known fault');
  for (const pt of ['F', 'K', 'L', 'G']) { await page.click('#pt-' + pt); check(Math.abs((await num('#ro-meter')) - Number(cc[pt].toFixed(1))) < 0.11, `probe ${pt} reads ${cc[pt].toFixed(1)} V for ${fk}`); }
  await page.click('#new-fault');
  check((await page.textContent('#ro-fault')) === 'Hidden', 'a new mystery fault is hidden again');
  // Workbench: landing page, header link, tire size calculator
  await page.goto(BASE + 'index.html');
  check((await page.locator('header a.header-link[href$="workbench/index.html"]').count()) === 1, 'the header has a Workbench link');
  check((await page.locator('.workbench-band a.card[href$="workbench/tire-size/index.html"]').count()) === 1, 'the home page has a Workbench band with the calculator');
  await page.goto(BASE + 'workbench/index.html');
  check((await page.locator('#tool-cards a.card[href$="workbench/tire-size/index.html"]').count()) === 1, 'the Workbench landing page lists the calculator');
  await page.click('#tool-cards a.card[href$="workbench/tire-size/index.html"]');
  check((await page.locator('.breadcrumb').textContent()).includes('Workbench'), 'breadcrumb shows Shop > Workbench > the tool');
  await page.fill('#ts-size', '265/70R17');
  check((await page.textContent('#ts-status')).includes(TM.diameterMm(TM.parseSize('265/70R17')).toFixed(1)), 'entering 265/70R17 shows its diameter');
  check((await page.locator('#ts-results tbody tr').count()) > 5, 'equivalents list is not empty');
  await page.fill('#ts-size', 'abc');
  check((await page.getAttribute('#ts-size', 'aria-invalid')) === 'true' && (await page.textContent('#ts-status')).length > 20, 'a bad size shows a friendly message');
  await page.goto(BASE + 'workbench/tire-size/index.html?size=265/70R17&compare=285/70R17');
  const wbPct = TM.compare(TM.parseSize('265/70R17'), TM.parseSize('285/70R17')).dDiaPct;
  check((await page.inputValue('#ts-size')) === '265/70R17' && (await page.inputValue('#ts-compare')) === '285/70R17', 'the link pre-fills both sizes');
  check((await page.textContent('#ts-summary')).includes(Math.abs(wbPct).toFixed(1) + '%'), `the summary shows the difference (${wbPct.toFixed(1)}%)`);
  await page.click('#units-toggle');
  check((await page.textContent('#ts-summary')).includes('mph'), 'imperial units show mph in the summary');
  await page.click('#units-toggle'); await page.evaluate(() => localStorage.removeItem('ml:units'));
  await page.goto(BASE + 'bays/tires/stations/03-reading-the-sidewall.html');
  check((await page.locator('a[href*="workbench/tire-size/index.html?size="]').count()) === 1, 'the Tires bay links to the calculator with a size pre-filled');
  // Workbench: gear ratio calculator
  await page.goto(BASE + 'workbench/gear-ratio/index.html?size=265/70R17&axle=3.73');
  const grCirc = TM.circumferenceMm(TM.parseSize('265/70R17')), grTop = GM.PRESETS.auto6.gears.at(-1);
  const grRpm = Math.round(GM.rpmAt({ speedKmh: 100, circumferenceMm: grCirc, gear: grTop, finalDrive: 3.73 }));
  check((await page.locator('#gr-out tbody tr').count()) === 6, 'the gear table has a row for each of the six gears');
  check((await page.textContent('#gr-summary')).includes(`${grRpm} rpm`), `top gear at 100 km/h is ${grRpm} rpm`);
  await page.selectOption('#gr-trans', 'manual5');
  check((await page.locator('#gr-out tbody tr').count()) === 5, 'choosing a 5-speed shows five gears');
  await page.selectOption('#gr-trans', 'custom'); await page.fill('#gr-custom', 'oops');
  check((await page.getAttribute('#gr-custom', 'aria-invalid')) === 'true', 'bad custom ratios are flagged');
  await page.fill('#gr-custom', '3.5, 2, 1.2, 0.8');
  check((await page.locator('#gr-out tbody tr').count()) === 4, 'custom ratios give four gears');
  await page.fill('#gr-axle2', '4.10'); await page.fill('#gr-size2', '285/70R17');
  const grCh = GM.gearingChangePct(3.73, TM.diameterMm(TM.parseSize('265/70R17')), 4.1, TM.diameterMm(TM.parseSize('285/70R17')));
  check((await page.textContent('#gr-out')).includes(`${grCh > 0 ? '+' : '−'}${Math.abs(grCh).toFixed(1)}%`), `the what-if shows the gearing change (${grCh.toFixed(1)}%)`);
  await page.click('summary:has-text("gear teeth")'); await page.fill('#gr-ring', '41'); await page.fill('#gr-pinion', '11');
  check((await page.inputValue('#gr-axle')) === '3.73', '41 over 11 teeth gives a 3.73 axle');
  await page.click('#units-toggle');
  check((await page.textContent('#gr-summary')).includes('mph'), 'imperial shows mph');
  await page.click('#units-toggle'); await page.evaluate(() => localStorage.removeItem('ml:units'));
  await page.goto(BASE + 'workbench/index.html');
  check((await page.locator('#tool-cards a.card[href$="workbench/gear-ratio/index.html"]').count()) === 1, 'the Workbench lists the gear ratio calculator');
  // Workbench: engine displacement calculator
  await page.goto(BASE + 'workbench/displacement/index.html?bore=86&stroke=86&cyl=4&rpm=6500');
  const deTot = DM.displacementCc(86, 86, 4);
  check((await page.textContent('#de-summary')).includes(Math.round(deTot).toLocaleString('en-US') + ' cc'), `2.0 L engine shows ${Math.round(deTot)} cc`);
  await page.click('#pre-v8-57');
  check((await page.inputValue('#de-cyl')) === '8' && (await page.textContent('#de-summary')).includes('cc'), 'the V8 preset fills the inputs and recalculates');
  await page.fill('#de-bore', '5'); 
  check((await page.getAttribute('#de-bore', 'aria-invalid')) === 'true', 'an impossible bore is flagged');
  await page.fill('#de-bore', '86'); await page.fill('#de-stroke', '86'); await page.fill('#de-cyl', '4');
  await page.fill('#de-bore2', '87'); 
  const deNew = DM.displacementCc(87, 86, 4), deChg = (deNew / deTot - 1) * 100;
  check((await page.textContent('#de-out')).includes(`+${deChg.toFixed(1)}%`), `a 1 mm overbore adds ${deChg.toFixed(1)}%`);
  await page.fill('#de-chamber', '40'); await page.fill('#de-dish', '6'); await page.fill('#de-gasket', '0.9'); await page.fill('#de-deck', '0.3');
  const deClear = DM.clearanceVolumeCc({ boreMm: 86, chamberCc: 40, dishCc: 6, gasketBoreMm: 87, gasketThicknessMm: 0.9, deckMm: 0.3 }).totalCc;
  const deCr = DM.compressionRatio(DM.cylinderVolumeCc(86, 86), deClear);
  check((await page.textContent('#de-out')).includes(`${deCr.toFixed(1)} : 1`), `compression ratio is ${deCr.toFixed(1)} : 1`);
  await page.click('#units-toggle');
  check((await page.textContent('#de-summary')).includes('cubic inches') && (await page.inputValue('#de-bore')) === (86 / 25.4).toFixed(3).replace(/0+$/, '').replace(/\.$/, ''), 'imperial shows cubic inches and converts the inputs to inches');
  await page.click('#units-toggle'); await page.evaluate(() => localStorage.removeItem('ml:units'));
  await page.goto(BASE + 'bays/engine/stations/02-compression-and-displacement.html');
  check((await page.locator('a[href*="workbench/displacement/index.html"]').count()) === 1, 'the Engine bay links to the displacement calculator');
  // Workbench: torque specs and unit converter
  await page.goto(BASE + 'workbench/torque-units/index.html?cat=torque&unit=Nm&value=100');
  const tqLb = TQ.convert('torque', 100, 'Nm').find((x) => x.id === 'lbft').value;
  check((await page.textContent('#tu-out')).includes(TQ.fmt(tqLb)), `100 N·m converts to ${TQ.fmt(tqLb)} lb·ft`);
  await page.selectOption('#tu-cat', 'temperature'); await page.fill('#tu-value', '100');
  check((await page.textContent('#tu-out')).includes('212'), '100 °C converts to 212 °F');
  await page.selectOption('#tu-cat', 'economy'); await page.selectOption('#tu-from', 'mpgus'); await page.fill('#tu-value', '30');
  check((await page.textContent('#tu-out')).includes(TQ.fmt(TQ.convert('economy', 30, 'mpgus').find((x) => x.id === 'l100').value)), 'fuel economy converts both ways');
  await page.fill('#tu-value', '');
  check((await page.getAttribute('#tu-value', 'aria-invalid')) === 'true', 'an empty value is flagged');
  await page.click('#tab-bolt');
  const tqM10 = TQ.boltTorque({ diameterMm: 10, stressAreaMm2: 58, proofMPa: 580, k: 0.2 }).torqueNm;
  await page.selectOption('#bt-size', 'M10'); await page.selectOption('#bt-cls', '8.8'); await page.selectOption('#bt-lube', 'dry');
  check((await page.textContent('#bt-out')).includes(`${tqM10.toFixed(0)} N·m`), `M10 class 8.8 dry is about ${tqM10.toFixed(0)} N·m`);
  await page.selectOption('#bt-lube', 'oiled');
  check((await page.textContent('#bt-out')).includes('over-tighten'), 'oiled threads warn about using the dry figure');
  await page.click('#sys-sae');
  check((await page.locator('#bt-size option').count()) === TQ.SAE_SIZES.length, 'inch bolts list the inch sizes');
  await page.click('#tab-ext'); await page.fill('#ex-want', '100'); await page.fill('#ex-wl', '300'); await page.fill('#ex-el', '100');
  check((await page.textContent('#ex-out')).includes('75 N·m'), 'a 100 mm extension on a 300 mm wrench sets 75 N·m for 100 N·m');
  await page.click('#units-toggle');
  check((await page.textContent('#panel-ext')).includes('lb·ft'), 'imperial shows lb·ft in the extension helper');
  await page.click('#units-toggle'); await page.evaluate(() => localStorage.removeItem('ml:units'));
  await page.goto(BASE + 'bays/engine/stations/03-torque-and-horsepower.html');
  check((await page.locator('a[href*="workbench/torque-units/index.html"]').count()) === 1, 'the Engine bay links to the unit converter');
  // Maintenance bay: oil, filters and planner, fluids
  await page.goto(BASE + 'bays/maintenance/stations/01-oil-and-lubrication.html');
  await page.click('#p-arctic');
  check((await page.textContent('#ro-start')) === 'Hard to crank', '20W-50 at minus 20 is hard to crank');
  check(Math.abs((await num('#ro-vcold')) - Math.round(MT.viscosityCst('20W-50', -20))) <= 1, `20W-50 at -20 °C is ${Math.round(MT.viscosityCst('20W-50', -20))} cSt`);
  await page.click('#p-arctic0');
  check((await page.textContent('#ro-start')) !== 'Cannot pump' && (await num('#ro-delay')) < MT.coldFlowSeconds('20W-50', -20), '0W-20 flows sooner in the cold');
  await page.click('#p-towing');
  check((await page.textContent('#ro-hotstate')) === 'Too thin', '0W-20 at 150 °C is too thin');
  await page.goto(BASE + 'bays/maintenance/stations/02-filters-and-service-intervals.html');
  await page.fill('#sl-load input', '100');
  const mfe = MT.filterEffect('oil', 100, 90);
  check(Math.abs((await num('#ro-bp')) - Math.round(mfe.bypassPct)) <= 1 && (await num('#ro-bp')) > 0, `a fully clogged oil filter opens the bypass (${Math.round(mfe.bypassPct)}%)`);
  await page.click('#tab-plan'); await page.click('#cd-short');
  const mOil = MT.nextDue(MT.ITEMS[0], 'short', 23000, 15000);
  check((await page.textContent('#plan-out')).includes(`${mOil.monthsLeft.toFixed(1)} months`), 'the planner shows the oil due date for short trips');
  check((await page.locator('#plan-out tbody tr').count()) === MT.ITEMS.length, 'the planner lists every job');
  await page.goto(BASE + 'bays/maintenance/stations/03-reading-your-fluids.html');
  await page.click('#cd-milky');
  check((await page.textContent('#ro-sev')) === 'Stop driving', 'milky oil says stop driving');
  await page.click('#fl-brake'); await page.fill('#sl-years input', '5');
  const mtBp = Math.round(MT.brakeFluidBoilingC('DOT4', MT.waterAfterYears(5)));
  check(Math.abs((await num('#ro-bp')) - mtBp) <= 1, `5-year-old DOT4 boils at ${mtBp} °C`);
  await page.click('#fl-oil'); await page.fill('#sl-level input', '95');
  check((await page.textContent('#ro-lvl')).includes('Overfull'), 'an overfull dipstick is flagged');
  // Dynamics bay: weight transfer, balance, rollover
  await page.goto(BASE + 'bays/dynamics/stations/01-weight-transfer.html');
  await page.click('#p-suv');
  const dySsf = DY.ssf(0.85, 1.6);
  check(Math.abs((await num('#ro-tip')) - Number(dySsf.toFixed(2))) < 0.011, `SUV tip-over limit is ${dySsf.toFixed(2)} g`);
  check((await page.textContent('#ro-lift')) !== 'None', 'a tall SUV in a fast corner lifts an inside tire');
  await page.click('#p-sports');
  check((await page.textContent('#ro-lift')) === 'None', 'a low sports car keeps all four tires down');
  await page.click('#p-brake');
  const dyW = DY.wheelLoads({ mass: 1500, frontPct: 52, axG: -1, ayG: 0, cgHeight: 0.55, wheelbase: 2.7, track: 1.55, rollFrontPct: 55 });
  check(Math.abs((await num('#ro-front')) - Math.round(dyW.front / DY.G)) <= 1, `braking at 1 g puts ${Math.round(dyW.front / DY.G)} kg on the front axle`);
  await page.goto(BASE + 'bays/dynamics/stations/02-understeer-and-oversteer.html');
  await page.click('#p-fwd');
  check((await page.textContent('#ro-char')) === 'Understeer', 'a front-heavy car understeers');
  await page.click('#p-worn');
  check((await page.textContent('#ro-char')) === 'Oversteer', 'worn rear tires make the car oversteer');
  await page.click('#p-ice');
  check((await page.textContent('#ro-state')).includes('sliding'), 'a bend on ice exceeds the grip');
  await page.click('#p-neutral');
  const dyC = DY.cornering({ mass: 1500, frontPct: 50, wheelbase: 2.7, speedKmh: 90, radiusM: 100, mu: 1, axG: 0, cgHeight: 0.55, frontGrip: 1, rearGrip: 1 });
  check(Math.abs((await num('#ro-ay')) - Number(dyC.ayG.toFixed(2))) < 0.011, `lateral g matches physics (${dyC.ayG.toFixed(2)})`);
  await page.goto(BASE + 'bays/dynamics/stations/03-sliding-tipping-and-stability-control.html');
  await page.click('#p-suv');
  check((await page.textContent('#ro-result')) === 'Slides', 'a tall SUV at speed on a dry road slides first');
  await page.click('#p-rack');
  check((await page.textContent('#ro-result')) === 'Tips over', 'a loaded SUV on a dry road tips before it slides');
  await page.click('#p-wet');
  check((await page.textContent('#ro-result')) === 'Slides', 'a sedan too fast on a wet bend slides');
  await page.click('#p-esc');
  check((await page.textContent('#ro-result')) === 'ESC steps in', 'ESC steps in on the same bend');
  await page.click('#vh-van'); await page.click('#sf-dry'); await page.click('#esc');
  check((await num('#ro-ssf')) < 1.0, 'a tall van has a stability factor below 1');
  // Heavy hydraulics bay: system types, valves, hydrostatic drive, schematics, failures; and the calculator
  await page.goto(BASE + 'bays/heavy-hydraulics/stations/01-pumps-and-system-types.html');
  await page.click('#p-fine');
  const hhLs = HH.systemModes({ loads: [{ p: 120, q: 40 }, { p: 80, q: 0 }], mode: 'ls' }), hhOpen = HH.systemModes({ loads: [{ p: 120, q: 40 }, { p: 80, q: 0 }], mode: 'open' });
  await page.click('#tab-ls'); const lsWaste = await num('#ro-waste');
  await page.click('#tab-open'); const openWaste = await num('#ro-waste');
  check(lsWaste < openWaste && Math.abs(lsWaste - Number(hhLs.wastedKw.toFixed(1))) < 0.11 && Math.abs(openWaste - Number(hhOpen.wastedKw.toFixed(1))) < 0.11, `load sensing wastes ${lsWaste} kW, open center ${openWaste} kW (matches physics)`);
  await page.click('#p-hot');
  check((await num('#ro-temp')) > 0, 'the hot-day preset shows an oil temperature');
  await page.goto(BASE + 'bays/heavy-hydraulics/stations/02-valves-and-proportional-control.html');
  await page.click('#tab-hold'); await page.click('#burst'); await page.fill('#sl-t input', '2');
  const dropNo = await num('#ro-drop');
  await page.click('#cb');
  const dropCb = await num('#ro-drop');
  check(dropNo > 0.3 && dropCb === 0, `a burst hose drops the boom ${dropNo} m without a counterbalance valve and 0 m with one`);
  await page.click('#tab-prop'); await page.click('#comp');
  check((await page.getAttribute('#comp', 'aria-pressed')) === 'false', 'the compensator toggle works');
  await page.goto(BASE + 'bays/heavy-hydraulics/stations/03-hydrostatic-drives.html');
  await page.click('#p-neutral');
  check((await num('#ro-rpm')) === 0, 'swash plate at zero: the motor does not turn');
  await page.click('#p-travel');
  const hsF = HH.hydrostatic({ swash: 1, engineRpm: 2000, motorCc: 80, loadNm: 80 });
  check(Math.abs((await num('#ro-rpm')) - Math.round(hsF.motorRpm)) <= 1, `full swash turns the motor at ${Math.round(hsF.motorRpm)} rpm`);
  await page.click('#p-stall');
  check((await page.textContent('#hs-msg')).includes('stalls'), 'an overloaded drive stalls');
  await page.goto(BASE + 'bays/heavy-hydraulics/stations/04-reading-schematics.html');
  check((await page.locator('svg [role="button"]').count()) >= 10, 'the symbol library has clickable symbols');
  await page.click('#tab-circuit'); await page.click('#bm-up');
  check((await page.textContent('#sch-msg')).includes('cap end'), 'raising the boom sends oil to the cap end');
  await page.click('#pictorial');
  check((await page.getAttribute('#pictorial', 'aria-pressed')) === 'true', 'the picture view toggle works');
  await page.click('#tab-fault'); await page.click('#fc-relief');
  check((await page.textContent('#sch-msg')).startsWith('Correct'), 'the relief valve is the right answer for the first fault case');
  await page.goto(BASE + 'bays/heavy-hydraulics/stations/05-maintenance-failures-safety.html');
  await page.fill('#sl-count input', '1500');
  check((await page.textContent('#ro-iso')) === HH.isoString({ c4: 1500, c6: 1500 / 3.4, c14: 1500 / 15 }), 'the ISO 4406 code matches the physics');
  await page.click('#tab-noise'); await page.fill('#sl-id input', '16');
  check((await page.textContent('#ro-diag')) === 'Cavitation', 'a thin suction line causes cavitation');
  await page.goto(BASE + 'workbench/hydraulic-calc/index.html?bore=100&rod=50&p=200&q=100');
  check((await page.textContent('#hc-cyl-out')).includes('157'), 'the calculator shows about 157 kN for a 100 mm bore at 200 bar');
  await page.click('#tab-pump');
  check((await page.textContent('#hc-pump-out')).includes('171'), 'the pump tab shows 171 L/min for 100 cc at 1,800 rpm');
  await page.click('#units-toggle');
  check((await page.textContent('#hc-pump-out')).includes('gpm'), 'imperial shows gpm');
  await page.click('#units-toggle'); await page.evaluate(() => localStorage.removeItem('ml:units'));
  await page.goto(BASE + 'workbench/index.html');
  check((await page.locator('#tool-cards a.card[href$="workbench/hydraulic-calc/index.html"]').count()) === 1, 'the Workbench lists the hydraulic calculator');
  await page.goto(BASE + 'bays/hydraulics/index.html');
  check((await page.locator('.related-bays a[href$="heavy-hydraulics/index.html"]').count()) === 1, 'the Hydraulics bay overview shows Heavy Equipment Hydraulics as related');
  // Safety bay: crash energy, restraints, assistance
  await page.goto(BASE + 'bays/safety/stations/01-crash-energy-and-crumple-zones.html');
  const sfA = SF.crashDecelG(50, 0.6);
  check(Math.abs((await num('#ro-decel')) - Math.round(sfA)) <= 1, `50 km/h into 0.6 m is about ${Math.round(sfA)} g`);
  await page.click('#p-rigid');
  check((await num('#ro-decel')) > 150, 'a rigid car feels a far higher deceleration');
  await page.click('#p-long');
  check((await num('#ro-decel')) < 12, 'a long crumple zone gives a low deceleration');
  check((await num('#ro-none')) > 5 * (await num('#ro-belt')), 'an unbelted occupant feels many times more than a belted one');
  await page.goto(BASE + 'bays/safety/stations/02-seatbelts-and-airbags.html');
  await page.click('#rs-none');
  check((await page.textContent('#ro-strike')) === 'Yes', 'an unbelted occupant hits the interior');
  const sfBelt = SF.occupantPeakG({ speedKmh: 50, crumpleM: 0.6, restraint: 'belt_pre_bag' });
  await page.click('#rs-belt_pre_bag');
  check((await page.textContent('#ro-strike')) === 'No' && Math.abs((await num('#ro-peak')) - Math.round(sfBelt)) <= 1, `belt, pretensioner and airbag keep the head clear at ${Math.round(sfBelt)} g`);
  await page.fill('#sl-time input', '60');
  check((await page.locator('svg [role="button"]').count()) >= 5, 'the restraint parts are selectable');
  await page.goto(BASE + 'bays/safety/stations/03-collision-avoidance-and-stability-control.html');
  await page.click('#p-city');
  const sfNo = SF.collisionRun({ speedKmh: 50, gapM: 30 }), sfYes = SF.collisionRun({ speedKmh: 50, gapM: 30, aeb: true });
  check((await page.textContent('#ro-without')).includes(String(Math.round(sfNo.impactKmh))) && (await page.textContent('#ro-with')) === 'No crash' && sfYes.collision === false, `driver alone crashes at ${Math.round(sfNo.impactKmh)} km/h, AEB avoids it`);
  await page.click('#p-dirty');
  check((await page.textContent('#ro-with')).startsWith('Crash'), 'fog and a dirty sensor stop AEB from saving it');
  await page.click('#tab-esc'); await page.click('#p-push');
  check((await page.textContent('#ro-dec')) === 'Understeer', 'a wet bend with an understeering car shows understeer');
  await page.click('#p-snap');
  check((await page.textContent('#ro-dec')) === 'Oversteer', 'an oversteering car shows oversteer');
  // Exhaust bay: flow and back pressure, converter window and trim, EGR, filter and SCR
  await page.goto(BASE + 'bays/exhaust/stations/01-exhaust-flow-back-pressure-and-noise.html');
  const exWot = EX.backPressureKpa({ displacementL: 2, rpm: 6000, load: 1, diameterMm: 55 }).kpa;
  await page.click('#p-wot');
  check(Math.abs((await num('#ro-bp')) - Math.round(exWot)) <= 1, `full throttle gives about ${Math.round(exWot)} kPa of back pressure`);
  await page.click('#p-clog');
  check((await num('#ro-bp')) > 3 * exWot, 'a clogged converter raises the back pressure several times');
  await page.click('#p-wide');
  check((await num('#ro-bp')) < exWot && (await num('#ro-noise')) > 74, 'a wide straight-through system lowers the back pressure and breaks the noise limit');
  check((await page.locator('svg [role="button"]').count()) >= 5, 'the exhaust parts are selectable');
  await page.goto(BASE + 'bays/exhaust/stations/02-converter-oxygen-sensors-and-fuel-trim.html');
  check((await page.textContent('#ro-result')) === 'Pass', 'an ideal mixture with a healthy hot converter passes');
  await page.click('#p-rich');
  check((await page.textContent('#ro-result')) === 'Fail', 'a rich mixture fails');
  await page.click('#p-cold');
  check((await page.textContent('#ro-result')) === 'Fail', 'a cold converter fails');
  await page.click('#p-worn');
  check((await num('#ro-ratio')) >= 50, 'a worn converter lets the rear sensor copy the front one');
  await page.click('#tab-trim'); await page.click('#p-big');
  check((await page.textContent('#ro-tcode')) === 'P0171', 'a big vacuum leak sets P0171');
  await page.click('#p-richer');
  check((await page.textContent('#ro-tcode')) === 'P0172', 'a leaking injector sets P0172');
  await page.click('#p-open');
  check((await page.textContent('#ro-tcode')) === 'None', 'with no feedback no trim code is set');
  await page.goto(BASE + 'bays/exhaust/stations/03-egr-evap-particulate-filters-and-scr.html');
  check((await num('#ro-act')) === EX.egrDemandPct({ load: 0.45, coolantC: 90 }), 'steady cruise lets the computer ask for exhaust gas');
  await page.click('#p-open');
  check((await page.textContent('#ro-idle')) === 'Stalls' && (await page.textContent('#ro-code')) === 'P0402', 'a stuck-open EGR valve at idle stalls and sets P0402');
  await page.click('#p-shut');
  check((await page.textContent('#ro-code')) === 'P0401', 'a stuck-closed EGR valve sets P0401');
  await page.click('#tab-dpf'); await page.click('#pt-city');
  check((await page.textContent('#ro-dlimp')) !== 'Never', 'short city trips fill the filter');
  await page.click('#pt-highway');
  check((await page.textContent('#ro-dlimp')) === 'Never', 'motorway runs keep the filter clean');
  await page.click('#tab-scr');
  check((await page.textContent('#ro-ncheck')) === 'Pass', 'warm SCR with correct DEF passes');
  await page.click('#p-empty');
  check((await page.textContent('#ro-ncheck')) === 'Fail', 'an empty DEF tank fails');
  // Progress page: totals follow the saved progress, the next bay is suggested, and reset clears it
  await page.goto(BASE + 'progress/index.html');
  await page.evaluate(() => { localStorage.setItem('ml:progress:engine', JSON.stringify(['a', 'b'])); localStorage.setItem('ml:progress:safety', JSON.stringify(['a', 'b', 'c', 'final'])); localStorage.setItem('ml:passed:safety', '1'); });
  await page.reload();
  check((await page.textContent('.stat-grid li')).startsWith('6 of'), 'the progress page counts finished stations');
  check((await page.textContent('.next-up')).includes('Engine Basics'), 'the progress page suggests the bay already in progress');
  check((await page.locator('.progress-table .tag.done').count()) === 1, 'one bay shows as passed');
  check((await page.locator('progress[aria-label]').count()) >= 20, 'every bay has a labelled progress bar');
  await page.click('#reset-ask'); await page.click('#reset-yes');
  check((await page.textContent('.stat-grid li')).startsWith('0 of') && (await page.evaluate(() => document.activeElement.id)) === 'reset-ask', 'clearing progress resets the totals and returns focus');
  check((await page.evaluate(() => localStorage.getItem('ml:progress:engine'))) === null, 'clearing progress removes the saved data');
  await page.goto(BASE + 'index.html');
  check((await page.locator('.header-link', { hasText: 'Progress' }).count()) === 1, 'the header links to the progress page');
  // Home page: search, filters, URL, and "continue where you left off"
  await page.goto(BASE + 'index.html');
  const hmAll = await page.locator('section.category:not(.workbench-band) a.card').count();
  check(hmAll === BAYS.filter((b) => b.status === 'open').length && (await page.textContent('#home-count')).startsWith('Showing'), 'the home page lists every bay with a count');
  check((await page.locator('#resume:not([hidden])').count()) === 0, 'a new visitor sees no continue panel');
  await page.fill('#home-q', 'brake');
  await page.waitForFunction(() => document.querySelectorAll('section.category:not(.workbench-band) a.card').length < 6);
  check((await page.locator('a.card[href$="brakes/index.html"]').count()) === 1, 'searching for brake finds the Braking bay');
  check((await page.url()).includes('q=brake'), 'the search is kept in the address');
  await page.fill('#home-q', 'zzzzqq');
  await page.waitForSelector('#empty-clear');
  check((await page.textContent('#home-count')) === 'No matches', 'a search with no results says so');
  await page.click('#empty-clear');
  check((await page.locator('section.category:not(.workbench-band) a.card').count()) === hmAll && (await page.inputValue('#home-q')) === '', 'clearing restores every bay');
  await page.click('#area-chips .chip[data-value="chassis"]');
  check((await page.locator('section.category:not(.workbench-band)').count()) === 1 && (await page.locator('.workbench-band').count()) === 0, 'the area chip shows one area and hides the calculators');
  check((await page.locator('#area-chips .chip[aria-pressed="true"]').count()) === 1 && (await page.url()).includes('area=chassis'), 'one area chip is pressed and the address follows');
  await page.click('#area-chips .chip[data-value="tools"]');
  check((await page.locator('.workbench-band a.card').count()) >= 5 && (await page.locator('section.category:not(.workbench-band)').count()) === 0, 'the tools chip shows only the calculators');
  await page.click('#area-chips .chip[data-value="all"]');
  await page.goto(BASE + 'bays/safety/stations/02-seatbelts-and-airbags.html');
  await page.evaluate(() => { localStorage.setItem('ml:progress:safety', JSON.stringify(['crash', 'restraints'])); localStorage.setItem('ml:passed:engine', '1'); });
  await page.goto(BASE + 'index.html');
  check((await page.getAttribute('#resume a.btn', 'href')).endsWith('bays/safety/stations/02-seatbelts-and-airbags.html'), 'the home page offers to continue the last station');
  check((await page.textContent('#resume')).includes('2 of 4 stations done'), 'the continue panel shows the bay progress');
  await page.click('#status-chips .chip[data-value="passed"]');
  check((await page.locator('section.category:not(.workbench-band) a.card').count()) === 1, 'the Passed filter shows the one passed bay');
  await page.click('#status-chips .chip[data-value="started"]');
  check((await page.locator('a.card[href$="safety/index.html"]').count()) === 1, 'the In progress filter shows the started bay');
  await page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/^ml:(progress|passed|last)/.test(k)) localStorage.removeItem(k); });
  // <<scenarios>>
  // Progress: finishing an inspection marks the station complete
  await page.goto(BASE + 'bays/hydraulics/stations/01-why-liquids.html');
  for (let i = 0; i < 3; i++) { await page.click('.inspection .choice >> nth=1'); await page.click('.inspection .btn'); }
  await page.goto(BASE + 'bays/hydraulics/index.html');
  check((await page.locator('.tag.done').count()) >= 1, 'completed station shows on overview');
  await page.goto(BASE + 'index.html');
  check((await page.textContent('a.card[href$="hydraulics/index.html"]')).includes('1 of 5 stations done'), 'home card shows station progress');
  check((await page.locator('svg[role="img"] a, [role="img"] [tabindex]').count()) === 0, 'no focusable controls inside role=img');
}

let ok = await run(undefined);
ok = (await run('reduce')) && ok;
console.log(`Screenshots: ${shots}`);
server?.kill();
process.exit(ok ? 0 : 1);
