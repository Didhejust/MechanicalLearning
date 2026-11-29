// Station 1 rig: reaction + braking distance on dry / wet / icy roads.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const X0 = 50, X1 = 590, CAR_LEN_M = 4.5;
const niceStep = (m) => [5, 10, 20, 50, 100, 200, 500].find((s) => m / s <= 8) || 500;

export function mountStoppingRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 95 640 155', role: 'img', 'aria-label': 'A road showing how far a car travels while the driver reacts and then while the brakes slow it to a stop.' });
  host.append(svg);
  const st = { kmh: 80, mass: 1500, surface: 'dry', react: 1.0, t: -1 }; // t<0: idle, else seconds since hazard
  const road = el('rect', { x: 0, y: 150, width: 640, height: 50, fill: 'var(--surface-2)' });
  const ticks = el('g'); const zones = el('g');
  const car = el('g', {}, [
    el('rect', { x: -48, y: -30, width: 48, height: 22, rx: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }),
    el('rect', { x: -38, y: -42, width: 26, height: 14, rx: 4, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }),
    el('circle', { cx: -34, cy: -6, r: 7, fill: 'var(--text)' }), el('circle', { cx: -12, cy: -6, r: 7, fill: 'var(--text)' }),
  ]);
  const scaleNote = el('text', { x: 590, y: 240, 'text-anchor': 'end', 'font-size': 12 });
  svg.append(road, zones, ticks, car, scaleNote);

  const controls = document.createElement('div'); controls.className = 'controls';
  const sSpeed = createSlider({ label: 'Speed', min: 20, max: 130, step: 5, value: st.kmh, unit: 'km/h', valueText: (v) => `${v} kilometres per hour` });
  const sMass = createSlider({ label: 'Car mass', min: 800, max: 2500, step: 100, value: st.mass, unit: 'kg' });
  const sReact = createSlider({ label: 'Driver reaction time', min: 0.5, max: 2, step: 0.1, value: st.react, unit: 's', format: (v) => v.toFixed(1) });
  sSpeed.el.id = 'sl-speed'; sMass.el.id = 'sl-mass'; sReact.el.id = 'sl-react';
  const surf = document.createElement('div'); surf.setAttribute('role', 'group'); surf.setAttribute('aria-label', 'Road surface'); surf.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const sbtn = {};
  for (const [k, v] of Object.entries(P.SURFACES)) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'surf-' + k; b.textContent = v.label;
    b.addEventListener('click', () => { st.surface = k; st.t = -1; syncSurf(); render(); });
    sbtn[k] = b; surf.append(b);
  }
  const syncSurf = () => Object.entries(sbtn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.surface)));
  const brakeBtn = document.createElement('button'); brakeBtn.type = 'button'; brakeBtn.className = 'btn'; brakeBtn.id = 'brake-btn'; brakeBtn.textContent = 'Hazard! Brake!';
  const sl = document.createElement('p'); sl.style.cssText = 'margin:0;font-weight:600'; sl.textContent = 'Road surface';
  controls.append(sSpeed.el, sMass.el, sReact.el, sl, surf, brakeBtn);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['ke', 'Motion energy to remove'], ['heat', 'Rotor heating (4 wheels)'], ['rd', 'Reaction distance'], ['bd', 'Braking distance'], ['td', 'Total stopping distance']]
    .map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);
  syncSurf();

  let m = {};
  function calc() {
    const v = P.kmhToMs(st.kmh), mu = P.SURFACES[st.surface].peak;
    const e = P.kineticEnergy(st.mass, v), rd = P.reactionDistance(v, st.react), bd = P.brakingDistance(v, mu);
    m = { v, mu, e, rd, bd, total: rd + bd, tStop: P.stoppingTime(v, mu), heat: P.rotorTempRise(e / 4) };
  }
  function carX(metres, scale) { return X0 + metres * scale; }
  function position() {
    if (st.t === -1) return 0;
    if (st.t < -1) return m.total;
    if (st.t <= st.react) return m.v * st.t;
    const tb = Math.min(st.t - st.react, m.tStop);
    return m.rd + m.v * tb - 0.5 * m.mu * P.G * tb * tb;
  }
  function render() {
    calc();
    const span = Math.max(30, m.total * 1.08), scale = (X1 - X0) / span;
    zones.replaceChildren(
      el('rect', { x: carX(0, scale), y: 205, width: Math.max(1, m.rd * scale), height: 14, fill: 'var(--return)' }),
      el('rect', { x: carX(m.rd, scale), y: 205, width: Math.max(1, m.bd * scale), height: 14, fill: 'var(--pressure)' }),
      el('text', { x: carX(0, scale), y: 236, 'font-size': 12 }, ['Reaction (blue)']),
      el('text', { x: carX(m.rd, scale) + 6, y: 236, 'font-size': 12 }, ['Braking (orange)']),
      el('line', { x1: carX(m.total, scale), y1: 120, x2: carX(m.total, scale), y2: 205, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
      el('text', { x: carX(m.total, scale), y: 112, 'text-anchor': 'end', 'font-size': 13, 'font-weight': 700 }, [`Stops after ${m.total.toFixed(0)} m`]));
    ticks.replaceChildren();
    const step = niceStep(span);
    for (let d = 0; d <= span; d += step) ticks.append(el('line', { x1: carX(d, scale), y1: 195, x2: carX(d, scale), y2: 203, stroke: 'var(--text)', 'stroke-width': 2 }));
    scaleNote.textContent = `Distance ticks every ${step} m`;
    const x = position();
    car.setAttribute('transform', `translate(${carX(x, scale) + 0} 175)`);
    $('ke').textContent = `${Math.round(m.e / 1000).toLocaleString()} kJ`;
    $('heat').textContent = `+${m.heat.toFixed(0)} °C`;
    $('rd').textContent = `${m.rd.toFixed(0)} m`;
    $('bd').textContent = `${m.bd.toFixed(0)} m`;
    $('td').textContent = `${m.total.toFixed(0)} m (${(m.total / CAR_LEN_M).toFixed(0)} car lengths)`;
    msg.textContent = `At ${st.kmh} km/h on a ${P.SURFACES[st.surface].label.toLowerCase()}, the car needs ${m.bd.toFixed(0)} m just to brake. Try doubling the speed: the braking distance goes up four times.`;
    onUpdate && onUpdate({ ...st, ...m });
  }
  for (const [s, key] of [[sSpeed, 'kmh'], [sMass, 'mass'], [sReact, 'react']]) s.el.addEventListener('change', (e) => { st[key] = e.detail.value; st.t = -1; render(); });
  brakeBtn.addEventListener('click', () => { st.t = 0; announce('Hazard! Brakes applied after reaction time.'); });
  const motor = createMotor((dt) => {
    if (st.t < 0) return;
    const timeScale = Math.max(1, (st.react + m.tStop) / 5);
    st.t += dt * timeScale * (motor.reduced ? 1 : 1);
    if (st.t >= st.react + m.tStop) { st.t = -2; render(); announce(`Stopped after ${m.total.toFixed(0)} metres.`); return; }
    render();
  }, { host, label: 'animation' });
  render();
}
