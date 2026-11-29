// Station 1 rig: two meshing gears. Teeth counts, input rpm and torque set the output.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import * as P from './physics.js';

const MOD = 5; // largest pixels of pitch radius per tooth (shrinks to fit)
const SLOW = 0.08; // the animation runs this much slower than the real rpm
const stroke = { stroke: 'var(--text)', 'stroke-width': 2.5 };

function gearPath(n, r, phase) {
  const root = r - 5, tip = r + 4, step = (Math.PI * 2) / n, pts = [];
  for (let i = 0; i < n; i++) {
    const a = phase + i * step;
    for (const [da, rad] of [[-0.9, root], [-0.5, tip], [0.5, tip], [0.9, root]]) {
      const ang = a + da * step / 2 * 1; // spread teeth within their slot
      pts.push(`${(Math.cos(ang) * rad).toFixed(1)},${(Math.sin(ang) * rad).toFixed(1)}`);
    }
  }
  return `M${pts.join('L')}Z`;
}

export function mountGearRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'Two meshing gears. The left gear is the driver and the right gear is driven. Teeth counts decide the output speed and torque.' });
  host.append(svg);
  const st = { n1: 12, n2: 24, rpm: 120, torque: 40, th1: 0 };
  const g1 = el('path', { fill: 'var(--accent)', 'fill-opacity': 0.55, ...stroke });
  const g2 = el('path', { fill: 'var(--oil)', 'fill-opacity': 0.7, ...stroke });
  const m1 = el('line', { stroke: 'var(--text)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  const m2 = el('line', { stroke: 'var(--text)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  const hub1 = el('circle', { r: 8, fill: 'var(--text)' }), hub2 = el('circle', { r: 8, fill: 'var(--text)' });
  const t1 = el('text', { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }), t2 = el('text', { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 });
  const arrow1 = el('text', { 'font-size': 12, 'text-anchor': 'middle' }), arrow2 = el('text', { 'font-size': 12, 'text-anchor': 'middle' });
  svg.append(g1, g2, m1, m2, hub1, hub2, t1, t2, arrow1, arrow2);

  const controls = document.createElement('div'); controls.className = 'controls';
  const mk = (id, o) => { const s = createSlider(o); s.el.id = id; controls.append(s.el); return s; };
  const s1 = mk('sl-n1', { label: 'Driver gear (turned by the engine)', min: 8, max: 40, step: 1, value: st.n1, unit: 'teeth' });
  const s2 = mk('sl-n2', { label: 'Driven gear (turns the wheels)', min: 8, max: 60, step: 1, value: st.n2, unit: 'teeth' });
  const s3 = mk('sl-rpm', { label: 'Input speed', min: 30, max: 600, step: 10, value: st.rpm, unit: 'rpm' });
  const s4 = mk('sl-torque', { label: 'Input torque', min: 10, max: 100, step: 5, value: st.torque, unit: 'N·m' });
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['ratio', 'Gear ratio'], ['rpm', 'Output speed'], ['tq', 'Output torque'], ['pw', 'Power in → out']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);

  function geometry() {
    const mod = Math.min(MOD, 600 / (2 * (st.n1 + st.n2)), 125 / Math.max(st.n1, st.n2));
    const r1 = st.n1 * mod, r2 = st.n2 * mod;
    const left = 320 - (r1 * 2 + r2 * 2) / 2 + r1; // center the pair
    return { r1, r2, x1: left, x2: left + r1 + r2, y: 160 };
  }
  function draw() {
    const { r1, r2, x1, x2, y } = geometry();
    const ph1 = st.th1, ph2 = Math.PI + Math.PI / st.n2 - st.th1 * st.n1 / st.n2;
    g1.setAttribute('d', gearPath(st.n1, r1, ph1)); g1.setAttribute('transform', `translate(${x1} ${y})`);
    g2.setAttribute('d', gearPath(st.n2, r2, ph2)); g2.setAttribute('transform', `translate(${x2} ${y})`);
    const mark = (ln, cx, r, ang) => { ln.setAttribute('x1', cx); ln.setAttribute('y1', y); ln.setAttribute('x2', cx + Math.cos(ang) * (r - 8)); ln.setAttribute('y2', y + Math.sin(ang) * (r - 8)); };
    mark(m1, x1, r1, ph1 + Math.PI / 2); mark(m2, x2, r2, ph2 + Math.PI / 2 + Math.PI / st.n2 * 0);
    for (const [h, cx] of [[hub1, x1], [hub2, x2]]) { h.setAttribute('cx', cx); h.setAttribute('cy', y); }
    t1.setAttribute('x', x1); t1.setAttribute('y', y + r1 + 34); t1.textContent = `${st.n1} teeth`;
    t2.setAttribute('x', x2); t2.setAttribute('y', y + r2 + 34); t2.textContent = `${st.n2} teeth`;
    arrow1.setAttribute('x', x1); arrow1.setAttribute('y', y - r1 - 10); arrow1.textContent = '↻ driver';
    arrow2.setAttribute('x', x2); arrow2.setAttribute('y', y - r2 - 10); arrow2.textContent = '↺ driven';
  }
  function update() {
    const ratio = P.gearRatio(st.n1, st.n2), out = P.outputRpm(st.rpm, ratio), tq = P.outputTorque(st.torque, ratio);
    $('ratio').textContent = `${ratio.toFixed(2)} : 1`; $('rpm').textContent = `${out.toFixed(0)} rpm`; $('tq').textContent = `${tq.toFixed(0)} N·m`;
    const pin = P.power(st.torque, st.rpm), pout = P.power(tq, out);
    $('pw').textContent = `${(pin / 1000).toFixed(1)} → ${(pout / 1000).toFixed(1)} kW`;
    msg.textContent = ratio > 1.05 ? `The driven gear is bigger, so it turns ${ratio.toFixed(1)} times slower but pushes about ${ratio.toFixed(1)} times harder. Good for climbing and pulling away.`
      : ratio < 0.95 ? `The driven gear is smaller, so it turns ${(1 / ratio).toFixed(1)} times faster with less torque. Good for cruising at speed.` : 'Same size gears: same speed, same torque.';
    draw();
    onUpdate && onUpdate({ ...st, ratio, out, tq, pin, pout });
  }
  for (const [s, k] of [[s1, 'n1'], [s2, 'n2'], [s3, 'rpm'], [s4, 'torque']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; update(); });
  const motor = createMotor((dt) => {
    if (motor.reduced) return; // static under reduced motion: marker lines still show the layout
    st.th1 += (st.rpm / 60) * Math.PI * 2 * dt * SLOW;
    draw();
  }, { host, label: 'animation' });
  const note = document.createElement('p'); note.style.cssText = 'font-size:.85rem;margin:.4rem 0 0'; note.textContent = 'The spinning is slowed down so you can watch it.';
  host.append(note);
  update();
}
