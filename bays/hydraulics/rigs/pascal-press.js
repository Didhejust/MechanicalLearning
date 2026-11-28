// Station 2 rig: U-shaped vessel with small and large pistons. Uses physics.js.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const STROKE_CM = 10, CAR_KG = 1500, VISUAL_PX = 50;
const wpx = (dCm) => 10 + dCm * 9;

export function mountPascalPress(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 620 380', role: 'img', 'aria-label': 'A U-shaped vessel of oil. A small piston on the left pushes down; a large piston on the right carrying a car rises.' });
  host.append(svg);
  const state = { f1: 200, d1: 2, d2: 10, t: 0, dir: 0 };
  const gauge = buildGauge(); 
  const fluidL = el('rect'), fluidR = el('rect'), channel = el('rect', { x: 60, y: 320, width: 500, height: 30 });
  const wallL = el('rect', { fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 }), wallR = el('rect', { fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 });
  const pistonL = el('g'), pistonR = el('g');
  const base = el('rect', { x: 50, y: 310, width: 520, height: 50, rx: 8, fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 });
  const car = el('g', {}, [
    el('path', { d: 'M-70 0 L-62 -26 Q-50 -48 -20 -48 H25 Q50 -48 62 -26 L70 0 Z', fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }),
    el('circle', { cx: -38, cy: 2, r: 12, fill: 'var(--text)' }), el('circle', { cx: 38, cy: 2, r: 12, fill: 'var(--text)' }),
  ]);
  svg.append(channel, fluidL, fluidR, base, wallL, wallR, pistonL, pistonR, gauge.g);
  const labelL = el('text', { 'font-size': 15, 'text-anchor': 'middle' }, ['Small piston']);
  const labelR = el('text', { 'font-size': 15, 'text-anchor': 'middle' }, ['Large piston']);
  svg.append(labelL, labelR);

  function buildGauge() {
    const g = el('g', { transform: 'translate(310 110)' });
    g.append(el('path', { d: 'M-60 0 A60 60 0 0 1 60 0', fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }));
    for (let i = 0; i <= 4; i++) {
      const a = Math.PI * (1 - i / 4);
      g.append(el('line', { x1: Math.cos(a) * 52, y1: -Math.sin(a) * 52, x2: Math.cos(a) * 60, y2: -Math.sin(a) * 60, stroke: 'var(--text)', 'stroke-width': 2 }));
    }
    const needle = el('line', { x1: 0, y1: 0, x2: 0, y2: -48, stroke: 'var(--bad)', 'stroke-width': 4, 'stroke-linecap': 'round' });
    const txt = el('text', { y: 22, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700 });
    g.append(needle, el('circle', { r: 5, fill: 'var(--text)' }), txt);
    return { g, needle, txt };
  }

  const MAX_BAR = 90;
  function render() {
    const a1 = P.areaFromDiameter(state.d1 / 100), a2 = P.areaFromDiameter(state.d2 / 100);
    const pa = P.pressure(state.f1, a1);
    const f2 = P.outputForce(state.f1, a1, a2);
    const bar = P.paToBar(pa);
    const w1 = wpx(state.d1), w2 = wpx(state.d2);
    const cxL = 120, cxR = 420, top = 160;
    const dl = state.t * VISUAL_PX, dr = state.t * VISUAL_PX * (a1 / a2);
    const yL = top + 50 + dl, yR = top + 50 + 50 - dr;
    const intensity = Math.min(1, 0.3 + bar / MAX_BAR);
    for (const f of [fluidL, fluidR, channel]) { f.setAttribute('fill', 'var(--oil)'); f.setAttribute('fill-opacity', intensity.toFixed(2)); }
    set(fluidL, { x: cxL - w1 / 2, y: yL, width: w1, height: 320 - yL });
    set(fluidR, { x: cxR - w2 / 2, y: yR, width: w2, height: 320 - yR });
    set(wallL, { x: cxL - w1 / 2 - 4, y: top + 10, width: w1 + 8, height: 310 - top - 10 });
    set(wallR, { x: cxR - w2 / 2 - 4, y: top + 10, width: w2 + 8, height: 310 - top - 10 });
    pistonL.replaceChildren(el('rect', { x: cxL - w1 / 2, y: yL - 10, width: w1, height: 10, fill: 'var(--text)' }), el('rect', { x: cxL - 3, y: yL - 60, width: 6, height: 50, fill: 'var(--text-soft)' }), el('path', { d: `M${cxL} ${yL - 90} v28 m-8 -8 l8 8 l8 -8`, stroke: 'var(--accent)', 'stroke-width': 4, fill: 'none' }));
    pistonR.replaceChildren(el('rect', { x: cxR - w2 / 2, y: yR - 10, width: w2, height: 10, fill: 'var(--text)' }));
    car.setAttribute('transform', `translate(${cxR} ${yR - 22})`);
    pistonR.append(car);
    set(labelL, { x: cxL, y: 345 + 28 }); set(labelR, { x: cxR, y: 373 });
    gauge.needle.setAttribute('transform', `rotate(${-90 + 180 * Math.min(1, bar / MAX_BAR)})`);
    gauge.txt.textContent = bar.toFixed(0) + ' bar';
    const smallMove = STROKE_CM, bigMove = P.outputDistance(STROKE_CM, a1, a2);
    const kg = P.nToKgf(f2);
    ro.p.textContent = `${bar.toFixed(1)} bar`; ro.pS.textContent = `${P.paToPsi(pa).toFixed(0)} psi`;
    ro.f.textContent = `${Math.round(f2).toLocaleString()} N`; ro.fS.textContent = `≈ ${Math.round(kg).toLocaleString()} kg pushing up`;
    ro.m.textContent = `${smallMove} cm → ${bigMove.toFixed(2)} cm`;
    verdict.textContent = kg >= CAR_KG ? `Strong enough to lift a ${CAR_KG} kg car!` : `Only ≈ ${Math.round(kg)} kg. A ${CAR_KG} kg car needs more force or a bigger large piston.`;
    onUpdate && onUpdate({ f1: state.f1, a1, a2, pa, f2, bigMove, smallMove, kg });
  }
  function set(n, a) { for (const k in a) n.setAttribute(k, a[k]); }

  const controls = document.createElement('div'); controls.className = 'controls';
  const s1 = createSlider({ label: 'Push on small piston', min: 10, max: 600, step: 10, value: state.f1, unit: 'N', valueText: (v) => `${v} newtons, about ${Math.round(v / 9.81)} kilograms of push` });
  const s2 = createSlider({ label: 'Small piston width', min: 1, max: 4, step: 0.5, value: state.d1, unit: 'cm', valueText: (v) => `${v} centimetres across` });
  const s3 = createSlider({ label: 'Large piston width', min: 6, max: 20, step: 1, value: state.d2, unit: 'cm', valueText: (v) => `${v} centimetres across` });
  s1.el.id = 'sl-force'; s2.el.id = 'sl-d1'; s3.el.id = 'sl-d2';
  s1.el.addEventListener('change', (e) => { state.f1 = e.detail.value; render(); });
  s2.el.addEventListener('change', (e) => { state.d1 = e.detail.value; render(); });
  s3.el.addEventListener('change', (e) => { state.d2 = e.detail.value; render(); });
  const push = document.createElement('button'); push.type = 'button'; push.className = 'btn'; push.id = 'push-btn'; push.textContent = 'Push';
  controls.append(s1.el, s2.el, s3.el, push);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = `<div class="readout"><b id="ro-p"></b><span id="ro-ps"></span></div>
    <div class="readout"><b id="ro-f"></b><span id="ro-fs"></span></div>
    <div class="readout"><b id="ro-m"></b><span>Small piston moves → big piston moves</span></div>`;
  const ro = { p: readouts.querySelector('#ro-p'), pS: readouts.querySelector('#ro-ps'), f: readouts.querySelector('#ro-f'), fS: readouts.querySelector('#ro-fs'), m: readouts.querySelector('#ro-m') };
  const verdict = document.createElement('p'); verdict.className = 'callout'; verdict.id = 'verdict';
  host.append(controls, readouts, verdict);

  push.addEventListener('click', () => {
    state.dir = state.t < 0.5 ? 1 : -1;
    push.textContent = state.dir > 0 ? 'Release' : 'Push';
    announce(state.dir > 0 ? 'Pushing the small piston down. The large piston rises.' : 'Releasing. Pistons return.');
  });
  createMotor((dt) => {
    if (!state.dir) return;
    state.t = Math.min(1, Math.max(0, state.t + state.dir * dt / 1.5 * (motorRef.reduced ? 4 : 1)));
    if (state.t === 0 || state.t === 1) state.dir = 0;
    render();
  }, { host, label: 'animation' });
  const motorRef = { get reduced() { return matchMedia('(prefers-reduced-motion: reduce)').matches; } };
  render();
}
