// Station 3 rig: heavy-duty systems on tabs: DEF / SCR, DPF soot filter, PTO driving a hydraulic pump.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 13, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const pipe = (d) => el('path', { d, stroke: 'var(--text)', 'stroke-width': 9, fill: 'none', 'stroke-linejoin': 'round' });
function readoutBox(items) {
  const d = document.createElement('div'); d.className = 'readouts';
  d.innerHTML = items.map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  return { root: d, set: (k, v) => { d.querySelector('#ro-' + k).textContent = v; } };
}
const callout = (id) => { const p = document.createElement('p'); p.className = 'callout'; p.id = id; p.setAttribute('role', 'status'); return p; };
const bar = (x, y, w, v, name, c = 'var(--accent)') => [lbl(x, y - 4, name, 'start', 12, false), el('rect', { x, y, width: w, height: 14, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x, y, width: w * Math.max(0, Math.min(1, v)), height: 14, fill: c, 'fill-opacity': 0.85 }), lbl(x + w + 6, y + 12, `${Math.round(v * 100)}%`, 'start', 13)];
const setText = (node, t) => { if (node.textContent !== t) node.textContent = t; };

// ------------------------------------------------ SCR + DEF
function scrPanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 260', role: 'img', 'aria-label': 'Diesel exhaust pipe with a DEF fluid tank and injector feeding the SCR catalyst, with bars showing nitrogen oxides before and after.' });
  const st = { egt: 350, def: 0.6 };
  const sE = createSlider({ label: 'Exhaust temperature', min: 100, max: 600, step: 10, value: st.egt, unit: '°C' });
  const sD = createSlider({ label: 'DEF tank level', min: 0, max: 100, step: 5, value: st.def * 100, unit: '%' });
  sE.el.id = 'sl-egt'; sD.el.id = 'sl-def';
  const ro = readoutBox([['red', 'NOx removed'], ['out', 'NOx leaving the tailpipe'], ['defs', 'DEF status'], ['use', 'DEF per 100 L diesel']]);
  const msg = callout('scr-msg');
  root.append(svg, sE.el, sD.el, ro.root, msg);
  function render() {
    const red = P.scrReduction(st.egt, st.def), out = 1 - red, status = P.defStatus(st.def);
    svg.replaceChildren(
      lbl(50, 30, 'Engine', 'middle', 15), el('rect', { x: 10, y: 40, width: 80, height: 60, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      pipe('M90 70H620'),
      el('rect', { x: 210, y: 130, width: 80, height: 70, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: 214, y: 200 - 66 * st.def, width: 72, height: 66 * st.def, fill: 'var(--return)', 'fill-opacity': 0.7 }),
      lbl(250, 222, 'DEF tank', 'middle', 13), lbl(250, 240, `${Math.round(st.def * 100)}% full`, 'middle', 12, false),
      el('path', { d: 'M250 130V90', stroke: 'var(--text)', 'stroke-width': 4, 'stroke-dasharray': st.def > 0 ? '4 4' : '' }), lbl(250, 112, 'DEF spray', 'start', 12, false),
      el('rect', { x: 340, y: 40, width: 150, height: 60, rx: 10, fill: red > 0.5 ? 'var(--good)' : 'var(--surface)', 'fill-opacity': red > 0.5 ? 0.5 : 1, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': red > 0.5 ? '' : '6 4' }),
      lbl(415, 66, 'SCR catalyst', 'middle', 14), lbl(415, 86, red > 0.5 ? 'working' : 'not working', 'middle', 12, false),
      ...bar(500, 130, 100, 1, 'NOx before'), ...bar(500, 175, 100, out, 'NOx after', 'var(--bad)'));
    ro.set('red', `${Math.round(red * 100)}%`); ro.set('out', `${Math.round(out * 100)}%`); ro.set('defs', status === 'ok' ? 'OK' : status === 'low' ? 'LOW' : 'EMPTY'); ro.set('use', `${P.defLitres(100).toFixed(0)} L`);
    setText(msg, st.def <= 0 ? 'DEF is empty. The SCR cannot clean the NOx, so the dash warns the driver, and then power is cut and speed is limited until the tank is refilled. This is a legal requirement, not a fault.'
      : st.egt < 200 ? 'The exhaust is too cold for the catalyst. It needs about 200 °C or more. Short, cold trips pollute more.'
      : st.egt > 450 ? 'Very hot exhaust reduces how well the catalyst works.'
      : 'In the working window (200 to 450 °C) with DEF, the SCR removes about 95% of the NOx by turning it into nitrogen and water.');
  }
  sE.el.addEventListener('change', (e) => { st.egt = e.detail.value; render(); });
  sD.el.addEventListener('change', (e) => { st.def = e.detail.value / 100; render(); });
  return { root, render, tick() {} };
}

// ------------------------------------------------ DPF
function dpfPanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 230', role: 'img', 'aria-label': 'Diesel particulate filter filling with soot, with a gauge of soot load and back-pressure.' });
  const st = { egt: 300, load: 0.6, soot: 0.45, active: false };
  const SCALE = 20; // one real second = 20 seconds of driving
  const sE = createSlider({ label: 'Exhaust temperature', min: 150, max: 650, step: 10, value: st.egt, unit: '°C' });
  const sL = createSlider({ label: 'Engine load', min: 0.1, max: 1, step: 0.1, value: st.load, format: (v) => Math.round(v * 100) + '%' });
  sE.el.id = 'sl-dpf-egt'; sL.el.id = 'sl-dpf-load';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const bRegen = document.createElement('button'); bRegen.type = 'button'; bRegen.className = 'btn'; bRegen.id = 'regen'; bRegen.textContent = 'Start parked regeneration';
  bRegen.addEventListener('click', () => { st.active = true; announce('Regeneration started'); render(); });
  const bSoot = document.createElement('button'); bSoot.type = 'button'; bSoot.className = 'btn secondary'; bSoot.id = 'dpf-fill'; bSoot.textContent = 'Fill to 75% soot';
  bSoot.addEventListener('click', () => { st.soot = 0.75; st.active = false; render(); });
  const animHost = document.createElement('div'); row.append(bRegen, bSoot, animHost);
  const ro = readoutBox([['soot', 'Soot load'], ['bp', 'Back-pressure'], ['status', 'Dash status'], ['mode', 'Regeneration']]);
  const msg = callout('dpf-msg');
  const note = document.createElement('p'); note.style.cssText = 'margin:.3rem 0;font-size:.9rem'; note.textContent = 'Time runs fast: 1 second here is 20 seconds of driving.';
  root.append(svg, sE.el, sL.el, row, note, ro.root, msg);
  const STATUS = { ok: 'OK', 'regen-soon': 'Regen soon', warning: 'WARNING lamp', derate: 'POWER CUT' };
  let lastS = 'ok';
  function render() {
    const s = P.dpfStatus(st.soot), hot = st.egt >= P.SOOT_BURN_C || st.active;
    svg.replaceChildren(
      pipe('M20 80H120'), pipe('M300 80H620'),
      el('rect', { x: 120, y: 40, width: 180, height: 80, rx: 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: 124, y: 120 - 76 * st.soot, width: 172, height: 76 * st.soot, fill: 'var(--text)', 'fill-opacity': 0.55 }),
      ...[0, 1, 2, 3, 4].map((i) => el('line', { x1: 150 + i * 32, y1: 44, x2: 150 + i * 32, y2: 116, stroke: 'var(--text)', 'stroke-width': 2, 'stroke-dasharray': '3 3' })),
      lbl(210, 30, 'Diesel particulate filter (DPF)', 'middle', 13), lbl(210, 140, hot ? '🔥 Burning soot off (regeneration)' : 'Trapping soot', 'middle', 13),
      ...bar(340, 170, 260, st.soot, 'Soot load', st.soot >= 0.8 ? 'var(--bad)' : 'var(--accent)'),
      el('line', { x1: 340 + 260 * 0.8, y1: 164, x2: 340 + 260 * 0.8, y2: 190, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(340 + 260 * 0.8, 206, 'Warning at 80%', 'middle', 11, false));
    ro.set('soot', `${Math.round(st.soot * 100)}%`); ro.set('bp', `${P.dpfBackpressureKpa(st.soot).toFixed(0)} kPa`); ro.set('status', STATUS[s]); ro.set('mode', hot ? (st.active ? 'Active (parked)' : 'Passive (hot exhaust)') : 'Off');
    setText(msg, s === 'derate' ? 'The filter is nearly full. The engine is cut back to protect it, and it needs a service regeneration or a cleaning at the shop.'
      : s === 'warning' ? 'Dash warning: the filter is full of soot. Park safely and run a parked regeneration, or drive at highway speed so the exhaust gets hot enough.'
      : st.egt < P.SOOT_BURN_C && !st.active ? 'The exhaust is below about 550 °C, so soot cannot burn off. Short, slow trips fill the filter. Highway driving cleans it.'
      : 'The exhaust is hot enough that soot is burning off into harmless ash and gas. This is called regeneration.');
    if (s !== lastS) { lastS = s; announce(STATUS[s]); }
  }
  sE.el.addEventListener('change', (e) => { st.egt = e.detail.value; render(); });
  sL.el.addEventListener('change', (e) => { st.load = e.detail.value; render(); });
  return { root, render, animHost, tick(dt) {
    st.soot = P.stepDpf(st.soot, { exhaustC: st.egt, load: st.load, dt: dt * SCALE, activeRegen: st.active });
    if (st.active && st.soot <= 0.03) st.active = false;
    render();
  } };
}

// ------------------------------------------------ PTO + hydraulic pump
function ptoPanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 250', role: 'img', 'aria-label': 'Truck engine driving a hydraulic pump through a power take-off, with hoses to a cylinder that raises a dump bed.' });
  const st = { on: false, rpm: 1400, bar: 150, cc: 50, bed: 0 };
  const sR = createSlider({ label: 'Engine speed', min: 700, max: 2200, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  const sB = createSlider({ label: 'Hydraulic pressure (load)', min: 0, max: 250, step: 10, value: st.bar, unit: 'bar' });
  const sC = createSlider({ label: 'Pump size', min: 20, max: 100, step: 5, value: st.cc, unit: 'cc per rev' });
  sR.el.id = 'sl-pto-rpm'; sB.el.id = 'sl-pto-bar'; sC.el.id = 'sl-pto-cc';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const bOn = document.createElement('button'); bOn.type = 'button'; bOn.className = 'toggle'; bOn.id = 'pto-engage'; bOn.textContent = 'PTO engaged';
  bOn.addEventListener('click', () => { st.on = !st.on; render(); });
  const bLow = document.createElement('button'); bLow.type = 'button'; bLow.className = 'btn secondary'; bLow.id = 'bed-lower'; bLow.textContent = 'Lower the bed';
  bLow.addEventListener('click', () => { st.bed = 0; render(); });
  const animHost = document.createElement('div'); row.append(bOn, bLow, animHost);
  const ro = readoutBox([['flow', 'Pump flow'], ['kw', 'Hydraulic power'], ['tq', 'Torque at the PTO'], ['bed', 'Bed angle']]);
  const msg = callout('pto-msg');
  const link = document.createElement('p'); link.innerHTML = 'See how the pump, valve and cylinder fit together in <a href="../../hydraulics/stations/03-the-circuit.html">Hydraulics, station 3: The circuit</a>.';
  root.append(svg, sR.el, sB.el, sC.el, row, ro.root, msg, link);
  const calc = () => { const rpm = st.on ? P.pumpRpm(st.rpm) : 0, flow = P.pumpFlowLpm(st.cc, rpm), kw = P.hydraulicKw(st.bar, flow), tq = rpm ? P.ptoTorqueNm(kw, rpm) : 0; return { rpm, flow, kw, tq }; };
  function render() {
    const c = calc(), a = st.bed;
    svg.replaceChildren(
      el('rect', { x: 10, y: 120, width: 100, height: 70, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(60, 160, 'Engine', 'middle', 15),
      el('rect', { x: 130, y: 135, width: 50, height: 40, rx: 6, fill: st.on ? 'var(--good)' : 'var(--surface)', 'fill-opacity': st.on ? 0.55 : 1, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': st.on ? '' : '5 4' }), lbl(155, 195, 'PTO', 'middle', 13), lbl(155, 210, st.on ? 'engaged' : 'disengaged', 'middle', 12, false),
      el('line', { x1: 110, y1: 155, x2: 130, y2: 155, stroke: 'var(--text)', 'stroke-width': 6 }),
      el('circle', { cx: 230, cy: 155, r: 28, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(230, 160, 'Pump', 'middle', 13),
      el('line', { x1: 180, y1: 155, x2: 202, y2: 155, stroke: 'var(--text)', 'stroke-width': 6, 'stroke-dasharray': st.on ? '6 4' : '' }),
      pipe('M258 150H340V90H360'),
      el('g', { transform: `translate(480 190) rotate(${-a})` }, [el('rect', { x: -110, y: -50, width: 130, height: 40, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(-45, -26, 'Dump bed', 'middle', 13)]),
      el('rect', { x: 360, y: 80, width: 110, height: 16, fill: 'var(--oil)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(415, 72, 'Lift cylinder', 'middle', 12, false),
      el('rect', { x: 360, y: 196, width: 220, height: 20, fill: 'var(--text)' }), lbl(470, 238, 'Truck frame', 'middle', 12, false),
      lbl(320, 28, st.on ? `Pump turning at ${c.rpm.toLocaleString()} rpm` : 'Pump not turning (PTO disengaged)', 'middle', 15));
    bOn.setAttribute('aria-pressed', String(st.on));
    ro.set('flow', `${c.flow.toFixed(0)} L/min`); ro.set('kw', `${c.kw.toFixed(1)} kW`); ro.set('tq', `${c.tq.toFixed(0)} N·m`); ro.set('bed', `${Math.round(a)}°`);
    setText(msg, !st.on ? 'The power take-off (PTO) is a gearbox output that borrows engine power. Disengaged, the pump does not turn and nothing lifts. Engage it to use the engine to run the hydraulics.'
      : `The engine is now driving the pump: ${c.flow.toFixed(0)} L/min at ${st.bar} bar is ${c.kw.toFixed(1)} kW of hydraulic power, which takes ${c.tq.toFixed(0)} N·m of torque from the engine. Raise the pressure and the engine works harder.`);
  }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  sB.el.addEventListener('change', (e) => { st.bar = e.detail.value; render(); });
  sC.el.addEventListener('change', (e) => { st.cc = e.detail.value; render(); });
  return { root, render, animHost, tick(dt) { const c = calc(); if (c.flow > 0 && st.bar > 0) { st.bed = Math.min(50, st.bed + c.flow * 0.04 * dt); } render(); } };
}

export function mountHeavyRig(host) {
  host.classList.add('rig');
  const panels = { scr: scrPanel(), dpf: dpfPanel(), pto: ptoPanel() };
  const tabs = mountTabs(host, { label: 'Heavy-duty systems', tabs: [
    { id: 'scr', label: 'DEF and SCR', root: panels.scr.root, onShow: () => panels.scr.render() },
    { id: 'dpf', label: 'Soot filter (DPF)', root: panels.dpf.root, onShow: () => panels.dpf.render() },
    { id: 'pto', label: 'PTO and pump', root: panels.pto.root, onShow: () => panels.pto.render() },
  ] });
  const order = ['scr', 'dpf', 'pto'];
  const motorHost = document.createElement('div'); host.append(motorHost);
  const motor = createMotor((dt) => { const p = panels[order[tabs.current]]; p.tick && p.tick(dt); }, { host: motorHost, label: 'animation' });
  if (motor.reduced) motor.pause();
}
