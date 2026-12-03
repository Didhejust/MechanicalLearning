// Station 1 rig: quarter-car mass-spring-damper over a curb or pothole, with a plot of body motion vs time.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const PX = 600;       // pixels per metre of motion in the car view
const DUR = 4, H = 0.05, T0 = 0.2;
const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);

export function mountRideRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 420', role: 'group', 'aria-label': 'Side view of one corner of a car: a wheel, a coil spring and a shock absorber holding up the car body. Below it, a chart plots the road height (dashed) and the body height (solid) over four seconds after the wheel hits a curb or drops into a pothole.' });
  host.append(svg);
  const st = { k: 25, c: 2200, m: 400, kind: 'curb', out: null, t: DUR };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sK = createSlider({ label: 'Spring rate (stiffness)', min: 10, max: 60, step: 1, value: st.k, unit: 'N/mm' });
  const sC = createSlider({ label: 'Shock absorber damping', min: 200, max: 6000, step: 100, value: st.c, unit: 'N·s/m', format: (v) => v.toLocaleString() });
  const sM = createSlider({ label: 'Weight on this wheel (car body)', min: 300, max: 600, step: 25, value: st.m, unit: 'kg' });
  sK.el.id = 'sl-k'; sC.el.id = 'sl-c'; sM.el.id = 'sl-mass';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, t, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.id = id; b.textContent = t; b.addEventListener('click', fn); row.append(b); return b; };
  mk('curb', 'Hit a curb (up 50 mm)', 'btn', () => run('curb'));
  mk('pothole', 'Drop into a pothole (down 50 mm)', 'btn secondary', () => run('pothole'));
  const animHost = document.createElement('div'); row.append(animHost);
  controls.append(sK.el, sC.el, sM.el, row);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['hz', 'Bounce frequency'], ['zeta', 'Damping ratio'], ['feel', 'Feel'], ['over', 'Overshoot of the body'], ['settle', 'Time to settle']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'ride-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const hint = document.createElement('p'); hint.style.cssText = 'margin:.3rem 0;font-size:.9rem'; hint.textContent = 'Click or tab to the spring, shock absorber, tire or body in the diagram to learn about it.';
  host.append(controls, ro, msg, hint, panelEl);

  const params = () => ({ massKg: st.m, kNPerM: st.k * 1000, cNsPerM: st.c });
  function solve() {
    const h = st.kind === 'curb' ? H : -H;
    st.h = h; st.out = P.simulate({ ...params(), road: P.stepRoad(h, T0, 0.04), duration: DUR });
  }
  function run(kind) { st.kind = kind; solve(); st.t = motor.reduced ? DUR : 0; announce(kind === 'curb' ? 'Hit a curb' : 'Dropped into a pothole'); render(); }

  let lastLabel = '';
  function render() {
    const out = st.out, idx = Math.min(out.t.length - 1, Math.round(st.t / 0.01)), body = out.body[idx], road = out.road[idx];
    const groundY = 196, wheelR = 26, wheelCy = groundY - wheelR - road * PX, wheelTop = wheelCy - wheelR;
    const bodyBottom = 96 - body * PX, bodyTop = bodyBottom - 50;
    const kids = [];
    kids.push(el('rect', { x: 0, y: groundY, width: 640, height: 6, fill: 'var(--text-soft)' }), el('rect', { x: 150, y: groundY - Math.max(0, road * PX), width: 100, height: Math.max(0, road * PX) + 2, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
    // wheel/tire
    const tire = el('g', {}, [el('circle', { cx: 200, cy: wheelCy, r: wheelR, fill: 'var(--text)' }), el('circle', { cx: 200, cy: wheelCy, r: 12, fill: 'var(--surface-2)' }), lbl(200, wheelCy + 4, 'Tire', 'middle', 10)]);
    // spring zigzag
    const n = 8, pts = []; for (let i = 0; i <= n; i++) pts.push(`${i % 2 ? 170 + 12 : 170 - 12},${wheelTop + ((bodyBottom - wheelTop) * i) / n}`);
    pts.unshift(`170,${wheelTop}`); pts.push(`170,${bodyBottom}`);
    const spring = el('g', {}, [el('polyline', { points: pts.join(' '), fill: 'none', stroke: 'var(--text)', 'stroke-width': 4, 'stroke-linejoin': 'round' }), lbl(150, (wheelTop + bodyBottom) / 2, 'Spring', 'end', 11)]);
    // damper: cylinder fixed to wheel, rod to body
    const mid = wheelTop + (bodyBottom - wheelTop) * 0.55;
    const shock = el('g', {}, [el('line', { x1: 231, y1: bodyBottom, x2: 231, y2: mid, stroke: 'var(--text)', 'stroke-width': 5 }), el('rect', { x: 224, y: mid, width: 14, height: Math.max(8, wheelTop - mid), fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(246, mid + 6, 'Shock absorber', 'start', 11)]);
    const bodyG = el('g', {}, [el('rect', { x: 120, y: bodyTop, width: 170, height: 50, rx: 8, fill: 'var(--accent)', 'fill-opacity': 0.35, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(205, bodyTop + 30, `Car body ${st.m} kg`, 'middle', 13)]);
    kids.push(tire, shock, spring, bodyG);
    // plot
    const X0 = 60, X1 = 620, Y0 = 395, Y1 = 235, ymax = 0.1, sx = (t) => X0 + (t / DUR) * (X1 - X0), sy = (v) => (Y0 + Y1) / 2 - (v / ymax) * ((Y0 - Y1) / 2);
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: sy(0), x2: X1, y2: sy(0), stroke: 'var(--border)' }),
      lbl(X0 - 6, sy(0.05) + 4, '+50', 'end', 11, false), lbl(X0 - 6, sy(0) + 4, '0', 'end', 11, false), lbl(X0 - 6, sy(-0.05) + 4, '−50', 'end', 11, false), lbl(X0 - 6, Y1 - 6, 'mm', 'end', 11, false));
    for (let t = 0; t <= DUR; t++) kids.push(lbl(sx(t), Y0 + 16, `${t} s`, 'middle', 11, false));
    kids.push(lbl(320, 228, 'Road (dashed) and car body (solid) height over time', 'middle', 12, false));
    const path = (arr) => arr.slice(0, idx + 1).map((v, i) => `${i ? 'L' : 'M'}${sx(out.t[i]).toFixed(1)} ${sy(v).toFixed(1)}`).join('');
    kids.push(el('path', { d: path(out.road), fill: 'none', stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '8 5' }), el('path', { d: path(out.body), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }));
    svg.replaceChildren(...kids);
    panel.bind(spring, 'spring'); panel.bind(shock, 'shock'); panel.bind(tire, 'tire'); panel.bind(bodyG, 'body');
    renderReadouts();
  }
  function renderReadouts() {
    const k = st.k * 1000, z = P.dampingRatio(st.c, k, st.m), hz = P.naturalFreqHz(k, st.m), out = st.out, h = st.h;
    const pk = st.kind === 'curb' ? P.peak(out.body) : -Math.min(...out.body), over = (pk / Math.abs(h) - 1) * 100;
    const settle = P.settleTime(out, h, 0.05 * Math.abs(h)) - T0;
    $('hz').textContent = `${hz.toFixed(2)} Hz`; $('zeta').textContent = z.toFixed(2); $('feel').textContent = P.dampingLabel(z);
    $('over').textContent = `${Math.max(0, over).toFixed(0)}% (${(Math.max(0, pk - Math.abs(h)) * 1000).toFixed(0)} mm past the new level)`; $('settle').textContent = `${Math.max(0, settle).toFixed(1)} s`;
    const label = P.dampingLabel(z);
    const text = label === 'Bouncy' ? 'Very little damping. The body keeps bouncing up and down after the bump, like a car with worn shocks.'
      : label === 'Well damped' ? 'A good balance: the body overshoots a little, then settles quickly. This is what most cars aim for.'
      : label === 'Firm' ? 'Firm damping: little bounce, but sharp bumps pass more of their jolt into the body.'
      : 'Very heavy damping. The body barely bounces but feels harsh over bumps, and the wheel can struggle to follow the road.';
    if (msg.textContent !== text) msg.textContent = text;
    if (label !== lastLabel) { lastLabel = label; announce(label); }
    onUpdate && onUpdate({ ...st, zeta: z, hz, over, settle });
  }
  const resolve = () => { solve(); st.t = motor.reduced ? DUR : 0; render(); };
  sK.el.addEventListener('change', (e) => { st.k = e.detail.value; resolve(); });
  sC.el.addEventListener('change', (e) => { st.c = e.detail.value; resolve(); });
  sM.el.addEventListener('change', (e) => { st.m = e.detail.value; resolve(); });
  const motor = createMotor((dt) => { if (st.t < DUR) { st.t = Math.min(DUR, st.t + dt); render(); } }, { host: animHost, label: 'animation' });
  solve(); render();
}
