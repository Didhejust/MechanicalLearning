// Station 3 rig: pictorial open-center hydraulic circuit. Behavior comes from physics.circuitState.
import { el, flowingPath } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import * as P from './physics.js';
import { PARTS } from '../specs/parts.js';

const SHOW_ISO_SYMBOLS = false; // stretch goal flag: ISO schematic symbols toggle (not built yet)

// Cylinder geometry (SVG units). Head travels HEAD_MIN..HEAD_MAX; rod tip = head + ROD_LEN.
const HEAD_MIN = 262, HEAD_MAX = 398, ROD_LEN = 208;
const LEVERS = [['retract', 'Retract'], ['hold', 'Hold'], ['extend', 'Extend']];
const LINE_STYLE = {
  idle: { stroke: 'var(--idle)', width: 4, dash: 'none' },
  pressure: { stroke: 'var(--pressure)', width: 7, dash: '16 5' },
  low: { stroke: 'var(--return)', width: 5, dash: '8 8' },
  return: { stroke: 'var(--return)', width: 5, dash: '3 9' },
};
const LABEL = { idle: 'IDLE', pressure: 'PRESSURE', low: 'LOW PRESSURE', return: 'RETURN' };

export function mountCircuitRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 650 430', role: 'group', 'aria-label': 'Hydraulic circuit diagram. Select any part for details.' });
  host.append(svg);
  const panelEl = document.createElement('div');
  const panel = mountPartsPanel(panelEl, PARTS);

  // ---- lines -----------------------------------------------------------
  const defs = {
    suction: 'M130 350 H370', pressure: 'M400 320 V220', gaugeLine: 'M400 268 H514',
    reliefIn: 'M400 300 H330', reliefOut: 'M290 300 H130', tank: 'M260 220 V250 H130',
    lineA: 'M250 170 V90', lineB: 'M410 170 V90',
  };
  const lines = {};
  for (const [name, d] of Object.entries(defs)) {
    const path = el('path', { d, fill: 'none', 'stroke-linecap': 'butt', 'stroke-linejoin': 'round' });
    const arrow = el('path', { d: 'M-7 -7 L7 0 L-7 7 Z', fill: 'var(--text)', stroke: 'var(--surface)', 'stroke-width': 1 });
    lines[name] = { path, arrow, flow: flowingPath(path), style: 'idle', dir: 1, len: 0 };
  }
  const gaugeLine = lines.gaugeLine; // always shows pressure, no flow
  svg.append(...Object.values(lines).map((l) => l.path));

  const txt = (x, y, s, o = {}) => el('text', { x, y, 'font-size': 13, ...o }, [s]);
  const labelPressure = txt(392, 245, 'IDLE', { 'text-anchor': 'end', 'font-weight': 700 });
  const labelReturn = txt(195, 243, 'IDLE', { 'text-anchor': 'middle', 'font-weight': 700 });
  const labelSuction = txt(290, 341, 'IDLE', { 'text-anchor': 'middle', 'font-weight': 700 });
  svg.append(labelPressure, labelReturn, labelSuction);

  // ---- components ------------------------------------------------------
  const part = (id, children, hit) => {
    const g = el('g', {}, children);
    svg.append(g);
    panel.bind(g, id);
    return g;
  };
  const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
  // reservoir
  part('reservoir', [
    el('rect', { x: 30, y: 200, width: 100, height: 200, rx: 6, fill: 'var(--surface-2)', ...stroke }),
    el('rect', { x: 33, y: 240, width: 94, height: 157, fill: 'var(--oil)', 'fill-opacity': 0.55 }),
    txt(80, 222, 'Reservoir', { 'text-anchor': 'middle', 'font-weight': 700 }),
  ]);
  // filter
  part('filter', [
    el('rect', { x: 180, y: 334, width: 40, height: 32, fill: 'var(--surface)', ...stroke }),
    el('path', { d: 'M186 366 L200 334 M200 366 L214 334 M194 366 L208 334', stroke: 'var(--text-soft)', 'stroke-width': 2 }),
    txt(200, 386, 'Filter', { 'text-anchor': 'middle', 'font-weight': 700 }),
  ]);
  // relief valve
  const reliefBox = el('rect', { x: 290, y: 285, width: 40, height: 30, fill: 'var(--surface)', ...stroke });
  part('relief', [
    reliefBox,
    el('path', { d: 'M296 300 l6 -8 l8 16 l8 -16 l6 8', fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 }),
    txt(310, 277, 'Relief valve', { 'text-anchor': 'middle', 'font-weight': 700 }),
  ]);
  // pump + engine
  const spokes = el('g', { transform: 'translate(400 350)' }, [
    el('path', { d: 'M-20 0 H20 M0 -20 V20', stroke: 'var(--text)', 'stroke-width': 4 }),
  ]);
  part('pump', [
    el('circle', { cx: 400, cy: 350, r: 30, fill: 'var(--surface)', ...stroke }), spokes,
    el('path', { d: 'M400 322 l-8 -10 h16 z', fill: 'var(--text)' }),
    txt(400, 404, 'Pump', { 'text-anchor': 'middle', 'font-weight': 700 }),
  ]);
  const rpmText = txt(515, 355, '', { 'text-anchor': 'middle', 'font-size': 12 });
  svg.append(el('path', { d: 'M430 350 H470', stroke: 'var(--text)', 'stroke-width': 5 }),
    el('rect', { x: 470, y: 322, width: 90, height: 56, rx: 6, fill: 'var(--surface-2)', ...stroke }),
    txt(515, 342, 'Engine', { 'text-anchor': 'middle', 'font-weight': 700 }), rpmText);
  // directional control valve with three positions and a lever
  const boxes = LEVERS.map(([id, name], i) => ({ id, rect: el('rect', { x: 230 + i * 66.7, y: 170, width: 66.7, height: 50, ...{ stroke: 'var(--text)', 'stroke-width': 3 } }),
    t: txt(230 + i * 66.7 + 33, 200, name, { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }) }));
  const lever = el('g', { transform: 'translate(430 195)' }, [
    el('line', { x1: 0, y1: 0, x2: 55, y2: 0, stroke: 'var(--text)', 'stroke-width': 6, 'stroke-linecap': 'round' }),
    el('circle', { cx: 55, cy: 0, r: 8, fill: 'var(--accent)' }),
  ]);
  part('valve', [...boxes.flatMap((b) => [b.rect, b.t]), lever, txt(440, 240, 'Control valve', { 'font-weight': 700 })]);
  // cylinder
  const fluidA = el('rect', { x: 230, y: 40, height: 50 }), fluidB = el('rect', { y: 40, height: 50 });
  const head = el('rect', { y: 40, width: 10, height: 50, fill: 'var(--text)' });
  const rod = el('rect', { y: 59, height: 12, fill: 'var(--text-soft)' });
  const loadBox = el('g');
  const loadRect = el('rect', { y: 44, width: 28, height: 42, rx: 4, fill: 'var(--text-soft)', stroke: 'var(--text)', 'stroke-width': 2 });
  const loadLabel = txt(0, 70, 'LOAD', { 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700 });
  loadLabel.style.fill = 'var(--surface)';
  loadBox.append(loadRect, loadLabel);
  part('cylinder', [fluidA, fluidB, el('rect', { x: 230, y: 40, width: 200, height: 50, fill: 'none', ...stroke }), head, rod, loadBox,
    txt(330, 30, 'Double-acting cylinder', { 'text-anchor': 'middle', 'font-weight': 700 })]);
  // gauge
  const needle = el('line', { x1: 0, y1: 0, x2: 0, y2: -19, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-linecap': 'round' });
  const gaugeTxt = txt(540, 313, '', { 'text-anchor': 'middle', 'font-weight': 700 });
  part('gauge', [
    el('circle', { cx: 540, cy: 268, r: 26, fill: 'var(--surface)', ...stroke }),
    el('g', { transform: 'translate(540 268)' }, [needle]), el('circle', { cx: 540, cy: 268, r: 3, fill: 'var(--text)' }),
    gaugeTxt,
  ]);
  const reliefGlow = el('rect', { x: 284, y: 279, width: 52, height: 42, rx: 6, fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 5, visibility: 'hidden' });
  svg.append(reliefGlow, ...Object.values(lines).map((l) => l.arrow));
  for (const l of Object.values(lines)) l.len = l.path.getTotalLength();

  // ---- controls --------------------------------------------------------
  const st = { pumpOn: false, rpm: 1200, lever: 'hold', loadKN: 20, position: 0.3 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const pumpBtn = document.createElement('button');
  pumpBtn.type = 'button'; pumpBtn.className = 'toggle'; pumpBtn.id = 'pump-btn'; pumpBtn.setAttribute('aria-pressed', 'false'); pumpBtn.textContent = 'Pump ON';
  pumpBtn.addEventListener('click', () => {
    st.pumpOn = !st.pumpOn;
    pumpBtn.setAttribute('aria-pressed', String(st.pumpOn));
    announce(st.pumpOn ? 'Pump on.' : 'Pump off. No flow. The cylinder holds its position.');
  });
  const rpmS = createSlider({ label: 'Engine speed', min: 500, max: 3000, step: 100, value: st.rpm, unit: 'RPM', valueText: (v) => `${v} revolutions per minute` });
  const loadS = createSlider({ label: 'Load on cylinder', min: 0, max: 120, step: 5, value: st.loadKN, unit: 'kN', valueText: (v) => `${v} kilonewtons, about ${Math.round(v * 102)} kilograms` });
  rpmS.el.id = 'sl-rpm'; loadS.el.id = 'sl-load';
  rpmS.el.addEventListener('change', (e) => { st.rpm = e.detail.value; });
  loadS.el.addEventListener('change', (e) => { st.loadKN = e.detail.value; });
  const group = document.createElement('div');
  group.setAttribute('role', 'radiogroup'); group.setAttribute('aria-label', 'Valve lever'); group.className = 'lever-group';
  group.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const leverBtns = LEVERS.map(([id, name]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'lever-' + id;
    b.setAttribute('role', 'radio'); b.textContent = name; b.dataset.lever = id;
    b.addEventListener('click', () => setLever(id, true));
    group.append(b); return b;
  });
  group.addEventListener('keydown', (e) => {
    const keys = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const i = Math.max(0, Math.min(2, LEVERS.findIndex(([id]) => id === st.lever) + keys[e.key]));
    setLever(LEVERS[i][0], true);
    leverBtns[i].focus();
  });
  function setLever(id, say) {
    st.lever = id;
    leverBtns.forEach((b) => { const on = b.dataset.lever === id; b.setAttribute('aria-checked', String(on)); b.setAttribute('aria-pressed', String(on)); b.tabIndex = on ? 0 : -1; });
    if (say) announce(`Lever: ${LEVERS.find(([l]) => l === id)[1]}.`);
  }
  const lbl = document.createElement('p'); lbl.style.cssText = 'margin:0;font-weight:600'; lbl.textContent = 'Valve lever (arrow keys change it)';
  controls.append(pumpBtn, rpmS.el, lbl, group, loadS.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = ['pressure|Pressure', 'flow|Pump flow', 'speed|Cylinder speed', 'pos|Cylinder extended']
    .map((s) => { const [k, n] = s.split('|'); return `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`; }).join('');
  const msg = document.createElement('p'); msg.className = 'callout'; msg.id = 'circuit-msg'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg, panelEl);
  setLever('hold', false);
  const $ = (k) => readouts.querySelector('#ro-' + k);

  // ---- per-frame update ------------------------------------------------
  let lastReason = null, lastRelief = false;
  const flowMax = P.pumpFlow(P.CIRCUIT_DEFAULTS.displacementM3, 3000);
  function setLine(l, style, dir = 1, flowFrac = 0) {
    l.style = style; l.dir = dir;
    const s = LINE_STYLE[style];
    l.path.setAttribute('stroke', s.stroke); l.path.setAttribute('stroke-width', s.width);
    l.path.setAttribute('stroke-dasharray', s.dash);
    if (style === 'idle') l.path.removeAttribute('stroke-dashoffset');
    l.flow.set(style === 'idle' ? 0 : 25 + 140 * flowFrac, dir);
    // Static arrow at mid-line: stays visible when animation is paused or reduced.
    const show = style !== 'idle';
    l.arrow.setAttribute('visibility', show ? 'visible' : 'hidden');
    if (show) {
      const mid = l.len / 2, a = l.path.getPointAtLength(mid - 1), b = l.path.getPointAtLength(mid + 1);
      let ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      if (dir < 0) ang += 180;
      l.arrow.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(0)})`);
    }
  }

  function step(dt) {
    const s = P.circuitState({ pumpOn: st.pumpOn, rpm: st.rpm, lever: st.lever, loadN: st.loadKN * 1000, position: st.position });
    if (s.moving) st.position = Math.min(1, Math.max(0, st.position + (s.speed / P.CIRCUIT_DEFAULTS.strokeM) * dt * (motor.reduced ? 1 : 1)));
    // after moving, re-evaluate end of stroke next frame
    const frac = s.flow / flowMax;
    const pBar = P.paToBar(s.pressurePa);
    const high = pBar > 20;
    const active = s.flow > 0;
    const extending = st.lever === 'extend', retracting = st.lever === 'retract';
    setLine(lines.suction, active ? 'low' : 'idle', 1, frac);
    setLine(lines.pressure, active ? (high ? 'pressure' : 'low') : 'idle', 1, frac);
    setLine(lines.gaugeLine, active ? (high ? 'pressure' : 'low') : 'idle', 1, 0);
    lines.gaugeLine.flow.set(0);
    lines.gaugeLine.arrow.setAttribute('visibility', 'hidden');
    setLine(lines.reliefIn, active ? (high ? 'pressure' : 'low') : 'idle', -1, 0);
    lines.reliefIn.flow.set(0); lines.reliefIn.arrow.setAttribute('visibility', 'hidden');
    setLine(lines.reliefOut, s.reliefOpen ? 'return' : 'idle', 1, frac);
    // Open center / relief: oil goes back via tank line. In hold all flow returns; when moving, the cylinder's far side returns.
    const toTank = s.tankFlow > 0 && !s.reliefOpen;
    const returning = toTank || s.returnFlow > 0;
    setLine(lines.tank, returning ? 'return' : 'idle', 1, (toTank ? s.tankFlow : s.returnFlow) / flowMax);
    if (s.reliefOpen) lines.tank.arrow.setAttribute('visibility', 'hidden'), setLine(lines.tank, 'idle');
    const moving = s.moving;
    setLine(lines.lineA, moving ? (extending ? 'pressure' : 'return') : 'idle', extending ? 1 : -1, frac);
    setLine(lines.lineB, moving ? (retracting ? 'pressure' : 'return') : 'idle', retracting ? 1 : -1, frac);
    if (!moving && s.reason === 'hold') { /* trapped oil holds the cylinder */ }
    // labels
    labelPressure.textContent = LABEL[lines.pressure.style];
    labelReturn.textContent = s.reliefOpen || returning ? LABEL.return : LABEL.idle;
    labelSuction.textContent = active ? 'SUCTION' : LABEL.idle;
    // cylinder
    const hx = HEAD_MIN + (HEAD_MAX - HEAD_MIN) * st.position;
    fluidA.setAttribute('x', 230); fluidA.setAttribute('width', hx - 230);
    fluidB.setAttribute('x', hx + 10); fluidB.setAttribute('width', 430 - hx - 10);
    const paintA = moving && extending ? 'var(--pressure)' : 'var(--oil)';
    const paintB = moving && retracting ? 'var(--pressure)' : 'var(--oil)';
    fluidA.setAttribute('fill', paintA); fluidB.setAttribute('fill', paintB);
    fluidA.setAttribute('fill-opacity', paintA === 'var(--oil)' ? 0.4 : 0.55); fluidB.setAttribute('fill-opacity', paintB === 'var(--oil)' ? 0.4 : 0.55);
    head.setAttribute('x', hx);
    rod.setAttribute('x', hx + 10); rod.setAttribute('width', ROD_LEN - 10);
    loadBox.setAttribute('transform', `translate(${hx + ROD_LEN} 0)`);
    loadRect.setAttribute('x', 0); loadLabel.setAttribute('x', 14);
    // valve
    boxes.forEach((b) => { const on = b.id === st.lever; b.rect.setAttribute('fill', on ? 'var(--accent)' : 'var(--surface)'); b.t.style.fill = on ? 'var(--accent-text)' : 'var(--text)'; });
    lever.setAttribute('transform', `translate(430 195) rotate(${{ retract: 30, hold: 0, extend: -30 }[st.lever]})`);
    // pump spokes + relief glow + gauge
    if (st.pumpOn && !motor.reduced) spin = (spin + st.rpm / 60 * 360 * dt * 0.1) % 360;
    spokes.setAttribute('transform', `translate(400 350) rotate(${spin})`);
    rpmText.textContent = st.pumpOn ? `${st.rpm} RPM` : 'stopped';
    reliefGlow.setAttribute('visibility', s.reliefOpen ? 'visible' : 'hidden');
    reliefBox.setAttribute('fill', s.reliefOpen ? 'var(--warn-bg)' : 'var(--surface)');
    needle.setAttribute('transform', `rotate(${-120 + 240 * Math.min(1, pBar / 250)})`);
    gaugeTxt.textContent = `${pBar.toFixed(0)} bar`;
    loadLabel.textContent = 'LOAD';
    // readouts
    $('pressure').textContent = `${pBar.toFixed(0)} bar (${P.paToPsi(s.pressurePa).toFixed(0)} psi)`;
    $('flow').textContent = `${P.m3sToLpm(s.flow).toFixed(0)} L/min`;
    $('speed').textContent = `${(Math.abs(s.speed) * 100).toFixed(1)} cm/s`;
    $('pos').textContent = `${Math.round(st.position * 100)}%`;
    // explanation
    const text = {
      'pump-off': 'Pump is off: no flow, no movement. The cylinder holds its position.',
      hold: 'Valve in Hold: oil takes the easy path straight back to the tank through the open center, at low pressure. The cylinder stays put.',
      moving: `Cylinder ${extending ? 'extending' : 'retracting'}. Pressure (${pBar.toFixed(0)} bar) comes from the load. Flow decides the speed.`,
      overload: 'Relief valve open – load too heavy. Pressure hit the safety limit, so the pump oil pops off back to the tank and the cylinder stalls.',
      'end-of-stroke': 'Cylinder reached the end of its stroke. Pressure rose to the relief setting and pump oil is flowing back to the tank.',
    }[s.reason];
    if (msg.textContent !== text) msg.textContent = text;
    if (s.reason !== lastReason) {
      if (s.reliefOpen && !lastRelief) announce(s.reason === 'overload' ? 'Relief valve open – load too heavy.' : 'End of stroke – relief valve open.');
      lastReason = s.reason; lastRelief = s.reliefOpen;
    }
    onUpdate && onUpdate({ ...s, position: st.position });
  }
  let spin = 0;
  const motor = createMotor((dt) => {
    step(dt);
    for (const l of Object.values(lines)) { l.flow.setAnimate(!motor.reduced); l.flow.tick(dt); }
  }, { host, label: 'animation' });
  step(0);
  return { state: st };
}
