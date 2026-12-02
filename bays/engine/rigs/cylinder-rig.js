// Station 1 rig: animated single-cylinder cutaway with crank-angle slider, stepping and valve timing.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const CX = 320, CY = 300, STROKE = 68, ROD = 120, CR = STROKE / 2, HEAD = 100, LIFT = 14;
const FILL = { Intake: ['var(--return)', 'Fresh air + fuel'], Compression: ['var(--oil)', 'Squeezed mixture'], Power: ['var(--pressure)', 'Burning gas'], Exhaust: ['var(--idle)', 'Burned gas'] };
const lift = (a, open0, open1) => { const n = P.normCycle(a); return n >= open0 && n < open1 ? LIFT * Math.sin(Math.PI * (n - open0) / (open1 - open0)) : 0; };

export function mountCylinderRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 370', role: 'group', 'aria-label': 'Cutaway of one engine cylinder with piston, connecting rod, crankshaft, two valves, camshafts and a spark plug. The animation shows the four strokes.' });
  const gas = el('rect', { x: CX - 70, y: HEAD, width: 140, height: 40, stroke: 'none' });
  const wall = el('path', { d: `M${CX - 70} ${HEAD - 10} V250 M${CX + 70} ${HEAD - 10} V250 M${CX - 70} ${HEAD} H${CX + 70}`, stroke: 'var(--text)', 'stroke-width': 4, fill: 'none' });
  const pistonBody = el('rect', { x: CX - 68, y: 0, width: 136, height: 34, rx: 3, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 });
  const rings = el('path', { d: '', stroke: 'var(--text)', 'stroke-width': 2 });
  const rod = el('line', { stroke: 'var(--text)', 'stroke-width': 8, 'stroke-linecap': 'round' });
  const crankCircle = el('circle', { cx: CX, cy: CY, r: CR + 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 });
  const crankArm = el('line', { x1: CX, y1: CY, stroke: 'var(--text)', 'stroke-width': 6, 'stroke-linecap': 'round' });
  const crankPin = el('circle', { r: 7, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 });
  const hub = el('circle', { cx: CX, cy: CY, r: 5, fill: 'var(--text)' });
  const mkValve = (x) => el('g', {}, [el('line', { x1: x, y1: 40, x2: x, y2: HEAD, stroke: 'var(--text)', 'stroke-width': 4 }), el('rect', { x: x - 16, y: HEAD - 3, width: 32, height: 6, fill: 'var(--text)' })]);
  const iv = mkValve(CX - 34), ev = mkValve(CX + 34);
  const mkCam = (x) => { const g = el('g'); const lobe = el('ellipse', { cx: 0, cy: 8, rx: 11, ry: 19, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2.5 }); g.append(lobe, el('circle', { r: 3, fill: 'var(--text)' })); g.dataset.x = x; return g; };
  const camI = mkCam(CX - 34), camE = mkCam(CX + 34);
  const plug = el('g', {}, [el('rect', { x: CX - 6, y: 62, width: 12, height: 30, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2.5 }), el('line', { x1: CX, y1: 92, x2: CX, y2: HEAD + 8, stroke: 'var(--text)', 'stroke-width': 3 })]);
  const spark = el('path', { d: `M${CX - 8} ${HEAD + 12} l8 -10 l-4 12 l12 -6 l-10 14`, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 2 });
  const stkLabel = el('text', { x: 20, y: 40, 'font-size': 26, 'font-weight': 700, fill: 'var(--text)' });
  const gasLabel = el('text', { x: 20, y: 66, 'font-size': 15, fill: 'var(--text)' });
  const ivLabel = el('text', { x: 20, y: 130, 'font-size': 14, fill: 'var(--text)' });
  const evLabel = el('text', { x: 620, y: 130, 'font-size': 14, 'text-anchor': 'end', fill: 'var(--text)' });
  const tdcLabel = el('text', { x: 400, y: HEAD + 4, 'font-size': 12, fill: 'var(--text-soft)' }, ['Top (TDC)']);
  const bdcLabel = el('text', { x: 400, y: 245, 'font-size': 12, fill: 'var(--text-soft)' }, ['Bottom (BDC)']);
  const intakeLbl = el('text', { x: CX - 34, y: 34, 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--text)' }, ['Intake']);
  const exhLbl = el('text', { x: CX + 34, y: 34, 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--text)' }, ['Exhaust']);
  svg.append(gas, wall, el('g', {}, [iv, ev]), camI, camE, plug, spark, rod, pistonBody, rings, crankCircle, crankArm, crankPin, hub, stkLabel, gasLabel, ivLabel, evLabel, tdcLabel, bdcLabel, intakeLbl, exhLbl);
  host.append(svg);

  const panelEl = document.createElement('div');
  const panel = mountPartsPanel(panelEl, PARTS);
  panel.bind(pistonBody, 'piston'); panel.bind(crankCircle, 'crank'); panel.bind(camI, 'cam'); panel.bind(camE, 'cam');
  panel.bind(iv, 'intake'); panel.bind(ev, 'exhaust'); panel.bind(plug, 'plug');

  let angle = 0;
  const controls = document.createElement('div'); controls.className = 'controls';
  const sAngle = createSlider({ label: 'Crank position (one cycle = 720°)', min: 0, max: 719, step: 1, value: 0, unit: '°', valueText: (v) => `${v} degrees, ${P.strokeName(v)} stroke` });
  sAngle.el.id = 'sl-angle';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const mkBtn = (id, t, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = t; b.addEventListener('click', () => { motor.pause(); fn(); }); row.append(b); };
  mkBtn('prev-stroke', '◀ Previous stroke', () => set(Math.ceil(angle / 180 - 1) * 180));
  mkBtn('next-stroke', 'Next stroke ▶', () => set((Math.floor(angle / 180) + 1) * 180));
  controls.append(sAngle.el, row);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['stroke', 'Stroke'], ['iv', 'Intake valve'], ['ev', 'Exhaust valve'], ['spark', 'Spark plug'], ['turns', 'Crank turns so far']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const hint = document.createElement('p'); hint.className = 'callout'; hint.textContent = 'Click or tab to a part (piston, crankshaft, camshaft, valves, spark plug) to learn what it does.';
  host.append(controls, readouts, hint, panelEl);

  let lastStroke = '';
  function render() {
    const a = P.normCycle(angle), ca = P.crankAngle(a), th = (ca * Math.PI) / 180;
    const stroke = P.strokeName(a), height = P.pistonHeight(ca, STROKE, ROD), pinY = CY - height;
    const crankX = CX + CR * Math.sin(th), crankY = CY - CR * Math.cos(th);
    pistonBody.setAttribute('y', pinY - 20);
    rings.setAttribute('d', `M${CX - 68} ${pinY - 14}h136M${CX - 68} ${pinY - 8}h136`);
    rod.setAttribute('x1', CX); rod.setAttribute('y1', pinY); rod.setAttribute('x2', crankX); rod.setAttribute('y2', crankY);
    crankArm.setAttribute('x2', crankX); crankArm.setAttribute('y2', crankY);
    crankPin.setAttribute('cx', crankX); crankPin.setAttribute('cy', crankY);
    const topY = pinY - 20;
    gas.setAttribute('height', Math.max(2, topY - HEAD)); gas.setAttribute('fill', FILL[stroke][0]);
    gas.setAttribute('fill-opacity', stroke === 'Compression' ? 0.85 : 0.6);
    gas.setAttribute('stroke', stroke === 'Exhaust' ? 'var(--text-soft)' : 'none'); gas.setAttribute('stroke-dasharray', stroke === 'Exhaust' ? '6 4' : '');
    const li = lift(a, 0, 200), le = lift(a, 520, 720);
    iv.setAttribute('transform', `translate(0 ${li})`); ev.setAttribute('transform', `translate(0 ${le})`);
    camI.setAttribute('transform', `translate(${camI.dataset.x} 62) rotate(${a - 100})`);
    camE.setAttribute('transform', `translate(${camE.dataset.x} 62) rotate(${a - 620})`);
    const sp = P.sparkAt(a); spark.setAttribute('visibility', sp ? 'visible' : 'hidden');
    stkLabel.textContent = `${stroke} stroke`; gasLabel.textContent = FILL[stroke][1];
    ivLabel.textContent = `Intake valve: ${P.intakeOpen(a) ? 'OPEN' : 'closed'}`; evLabel.textContent = `Exhaust valve: ${P.exhaustOpen(a) ? 'OPEN' : 'closed'}`;
    $('stroke').textContent = stroke; $('iv').textContent = P.intakeOpen(a) ? 'Open' : 'Closed'; $('ev').textContent = P.exhaustOpen(a) ? 'Open' : 'Closed';
    $('spark').textContent = sp ? 'Firing' : 'Off'; $('turns').textContent = (angle / 360).toFixed(2);
    sAngle.set(Math.round(a) % 720, true);
    if (stroke !== lastStroke) { lastStroke = stroke; announce(`${stroke} stroke`); }
    onUpdate && onUpdate({ angle: a, stroke });
  }
  function set(a) { angle = P.normCycle(a); render(); }
  sAngle.el.addEventListener('change', (e) => { motor.pause(); angle = e.detail.value; render(); });
  const motor = createMotor((dt) => { angle += dt * 90; render(); }, { host: row, label: 'engine' });
  if (motor.reduced) motor.pause();
  render();
}
