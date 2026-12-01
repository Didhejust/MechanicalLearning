// Station 3 rig: torque and horsepower curves vs rpm with a draggable cursor.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import * as P from './physics.js';

const X0 = 60, X1 = 610, Y0 = 280, Y1 = 30, RMAX = 8500, VMAX = 400;
const sx = (r) => X0 + (r / RMAX) * (X1 - X0), sy = (v) => Y0 - (v / VMAX) * (Y0 - Y1);

export function mountPowerRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'Chart of engine torque (solid line) and horsepower (dashed line) against rpm. A vertical cursor shows the values at the chosen rpm. The lines cross at 5252 rpm.' });
  host.append(svg);
  const st = { engine: 'truck', rpm: 3000 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Engine type'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const ebtn = {};
  for (const [k, v] of Object.entries(P.ENGINES)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'eng-' + k; b.textContent = v.label; b.addEventListener('click', () => { st.engine = k; sync(); render(); }); ebtn[k] = b; grp.append(b); }
  const sync = () => Object.entries(ebtn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.engine)));
  const sR = createSlider({ label: 'Engine speed (cursor)', min: 1000, max: 8000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  sR.el.id = 'sl-rpm';
  controls.append(grp, sR.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['rpm', 'Engine speed'], ['tq', 'Torque'], ['hp', 'Horsepower'], ['kw', 'Power in kilowatts'], ['pk', 'Peak power']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  host.append(controls, readouts);
  sync();

  function path(fn, max) { let d = ''; for (let r = 1000; r <= max; r += 100) d += `${d ? 'L' : 'M'}${sx(r).toFixed(1)} ${sy(fn(r)).toFixed(1)}`; return d; }
  function render() {
    const e = P.ENGINES[st.engine], tq = (r) => P.torqueFor(st.engine, r), hp = (r) => P.horsepower(tq(r), r);
    const T = tq(st.rpm), H = hp(st.rpm), KW = P.hpToKw(H);
    let pk = 0, pkR = 0; for (let r = 1000; r <= e.redline; r += 100) if (hp(r) > pk) { pk = hp(r); pkR = r; }
    const kids = [];
    for (let v = 0; v <= VMAX; v += 100) kids.push(el('line', { x1: X0, y1: sy(v), x2: X1, y2: sy(v), stroke: 'var(--border)' }), el('text', { x: X0 - 8, y: sy(v) + 4, 'text-anchor': 'end', 'font-size': 12, fill: 'var(--text)' }, [String(v)]));
    for (let r = 0; r <= RMAX; r += 1000) kids.push(el('text', { x: sx(r), y: Y0 + 18, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text)' }, [String(r / 1000)]));
    kids.push(el('text', { x: (X0 + X1) / 2, y: Y0 + 38, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--text)' }, ['Engine speed (thousands of rpm)']),
      el('text', { x: 14, y: 20, 'font-size': 13, fill: 'var(--text)' }, ['lb-ft (torque) and hp (power)']),
      el('rect', { x: sx(e.redline), y: Y1, width: sx(RMAX) - sx(e.redline), height: Y0 - Y1, fill: 'var(--bad)', 'fill-opacity': 0.12 }),
      el('text', { x: sx(e.redline) + 4, y: Y1 + 14, 'font-size': 12, fill: 'var(--text)' }, ['Past redline']),
      el('line', { x1: sx(P.CROSSOVER_RPM), y1: Y1, x2: sx(P.CROSSOVER_RPM), y2: Y0, stroke: 'var(--text-soft)', 'stroke-dasharray': '2 5' }),
      el('text', { x: sx(P.CROSSOVER_RPM) + 4, y: Y0 - 6, 'font-size': 11, fill: 'var(--text)' }, ['5252: lines cross']),
      el('path', { d: path(tq, 8000), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }),
      el('path', { d: path(hp, 8000), fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 4, 'stroke-dasharray': '10 6' }),
      el('text', { x: sx(1200), y: sy(tq(1200)) - 8, 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, ['Torque (solid)']),
      el('text', { x: sx(7300), y: Math.min(sy(hp(7300)) - 8, Y0 - 30), 'font-size': 14, 'font-weight': 700, fill: 'var(--text)', 'text-anchor': 'middle' }, ['Power (dashed)']),
      el('line', { x1: sx(st.rpm), y1: Y1, x2: sx(st.rpm), y2: Y0, stroke: 'var(--text)', 'stroke-width': 3 }),
      el('circle', { cx: sx(st.rpm), cy: sy(T), r: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }),
      el('circle', { cx: sx(st.rpm), cy: sy(H), r: 6, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }));
    svg.replaceChildren(...kids);
    $('rpm').textContent = st.rpm.toLocaleString(); $('tq').textContent = `${T.toFixed(0)} lb-ft`; $('hp').textContent = `${H.toFixed(0)} hp`;
    $('kw').textContent = `${KW.toFixed(0)} kW`; $('pk').textContent = `${pk.toFixed(0)} hp at ${pkR.toLocaleString()} rpm`;
    onUpdate && onUpdate({ ...st, T, H, KW, pk, pkR });
  }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  const drag = (ev) => { const r = svg.getBoundingClientRect(), x = ((ev.clientX - r.left) / r.width) * 640; sR.set(Math.max(1000, Math.min(8000, Math.round(((x - X0) / (X1 - X0)) * RMAX / 100) * 100))); };
  svg.addEventListener('pointerdown', (ev) => { svg.setPointerCapture(ev.pointerId); drag(ev); });
  svg.addEventListener('pointermove', (ev) => { if (svg.hasPointerCapture(ev.pointerId)) drag(ev); });
  svg.style.touchAction = 'pan-y';
  render();
}
