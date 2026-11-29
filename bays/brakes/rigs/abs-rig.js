// Station 3 rig: the same emergency stop with and without ABS, side by side.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const X0 = 40, X1 = 600;
const LANES = [{ key: 'abs', label: 'With ABS', color: 'var(--accent)', y: 60 }, { key: 'locked', label: 'Without ABS (wheels lock)', color: 'var(--pressure)', y: 150 }];
const car = (color) => el('g', {}, [
  el('rect', { x: -48, y: -30, width: 48, height: 22, rx: 6, fill: color, stroke: 'var(--text)', 'stroke-width': 2 }),
  el('rect', { x: -38, y: -42, width: 26, height: 14, rx: 4, fill: color, stroke: 'var(--text)', 'stroke-width': 2 }),
  el('circle', { cx: -34, cy: -6, r: 7, fill: 'var(--text)' }), el('circle', { cx: -12, cy: -6, r: 7, fill: 'var(--text)' }),
]);

export function mountAbsRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 375', role: 'img', 'aria-label': 'Two cars braking hard at the same speed. The car with ABS stops in a shorter distance than the car with locked wheels. A chart below shows tire slip.' });
  host.append(svg);
  const st = { kmh: 80, surface: 'ice' };
  let runs = null, t = -1, tEnd = 0, scale = 1;
  const lanes = LANES.map((l) => {
    const g = el('g');
    g.append(el('rect', { x: 0, y: l.y + 5, width: 640, height: 40, fill: 'var(--surface-2)' }),
      el('text', { x: 8, y: l.y - 28, 'font-size': 13, 'font-weight': 700 }, [l.label]));
    const c = car(l.color); const stopLine = el('line', { y1: l.y - 15, y2: l.y + 45, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-dasharray': '6 4', visibility: 'hidden' });
    const note = el('text', { x: 632, y: l.y - 28, 'font-size': 12, 'text-anchor': 'end' });
    g.append(stopLine, c, note); svg.append(g);
    return { ...l, c, stopLine, note };
  });
  const chart = el('g', { transform: 'translate(40 240)' });
  svg.append(chart);

  const controls = document.createElement('div'); controls.className = 'controls';
  const sSpeed = createSlider({ label: 'Starting speed', min: 40, max: 120, step: 10, value: st.kmh, unit: 'km/h', valueText: (v) => `${v} kilometres per hour` });
  sSpeed.el.id = 'sl-speed';
  sSpeed.el.addEventListener('change', (e) => { st.kmh = e.detail.value; reset(); });
  const surf = document.createElement('div'); surf.setAttribute('role', 'group'); surf.setAttribute('aria-label', 'Road surface'); surf.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const sb = {};
  for (const [k, v] of Object.entries(P.SURFACES)) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'surf-' + k; b.textContent = v.label;
    b.addEventListener('click', () => { st.surface = k; reset(); }); sb[k] = b; surf.append(b);
  }
  const go = document.createElement('button'); go.type = 'button'; go.className = 'btn'; go.id = 'slam-btn'; go.textContent = 'Slam the brakes';
  go.addEventListener('click', start);
  const lbl = document.createElement('p'); lbl.style.cssText = 'margin:0;font-weight:600'; lbl.textContent = 'Road surface';
  controls.append(sSpeed.el, lbl, surf, go);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['a', 'Stopping distance with ABS'], ['l', 'Stopping distance, wheels locked'], ['d', 'Difference']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);

  function sample(trace, time) {
    if (time >= trace[trace.length - 1].t) return trace[trace.length - 1];
    let i = Math.min(trace.length - 2, Math.floor(time / 0.05));
    while (i > 0 && trace[i].t > time) i--;
    const a = trace[i], b = trace[i + 1], f = (time - a.t) / ((b.t - a.t) || 1);
    return { t: time, v: a.v + (b.v - a.v) * f, slip: a.slip + (b.slip - a.slip) * f, x: a.x + (b.x - a.x) * f };
  }
  function compute() {
    const speedMs = P.kmhToMs(st.kmh);
    runs = { abs: P.simulateStop({ speedMs, surface: st.surface, abs: true }), locked: P.simulateStop({ speedMs, surface: st.surface, abs: false }) };
    tEnd = Math.max(runs.abs.time, runs.locked.time);
    scale = (X1 - X0) / (Math.max(runs.abs.distance, runs.locked.distance) * 1.03);
    drawChart();
    $('a').textContent = `${runs.abs.distance.toFixed(0)} m`; $('l').textContent = `${runs.locked.distance.toFixed(0)} m`;
    $('d').textContent = `${(runs.locked.distance - runs.abs.distance).toFixed(0)} m shorter with ABS`;
  }
  function drawChart() {
    chart.replaceChildren();
    const W = 560, H = 85;
    chart.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: 'var(--surface)', stroke: 'var(--border)', 'stroke-width': 2 }),
      el('text', { x: 0, y: -8, 'font-size': 12, 'font-weight': 700 }, ['Tire slip over time (0% = rolling, 100% = locked)']),
      el('line', { x1: 0, x2: W, y1: H - H * P.PEAK_SLIP, y2: H - H * P.PEAK_SLIP, stroke: 'var(--good)', 'stroke-width': 2, 'stroke-dasharray': '2 4' }),
      el('text', { x: W - 4, y: H - H * P.PEAK_SLIP - 4, 'font-size': 10, 'text-anchor': 'end' }, ['best grip: about 15%']),
      el('text', { x: 4, y: H + 14, 'font-size': 10 }, ['0 s']), el('text', { x: W, y: H + 14, 'font-size': 10, 'text-anchor': 'end' }, [`${tEnd.toFixed(1)} s`]));
    for (const [key, dash, color] of [['abs', 'none', 'var(--accent)'], ['locked', '8 5', 'var(--pressure)']]) {
      const pts = runs[key].trace.map((p) => `${(p.t / tEnd * W).toFixed(1)},${(H - Math.min(1, p.slip) * H).toFixed(1)}`).join(' ');
      chart.append(el('polyline', { points: pts, fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-dasharray': dash }));
    }
    chart.append(el('text', { x: 0, y: H + 30, 'font-size': 11 }, ['Solid line: with ABS. Dashed line: wheels locked.']));
  }
  function draw(time) {
    for (const l of lanes) {
      const run = runs[l.key];
      const s = time < 0 ? { x: 0, slip: 0, v: P.kmhToMs(st.kmh) } : sample(run.trace, time);
      l.c.setAttribute('transform', `translate(${X0 + s.x * scale + 48} ${l.y + 40})`);
      const done = time >= run.time;
      l.stopLine.setAttribute('visibility', done ? 'visible' : 'hidden');
      l.stopLine.setAttribute('x1', X0 + run.distance * scale + 48); l.stopLine.setAttribute('x2', X0 + run.distance * scale + 48);
      l.note.textContent = time < 0 ? '' : done ? `Stopped: ${run.distance.toFixed(0)} m` : (s.slip > 0.5 ? 'Skidding: cannot steer' : 'Tires gripping: steering works');
    }
  }
  function reset() {
    t = -1; compute(); draw(-1);
    for (const [k, b] of Object.entries(sb)) b.setAttribute('aria-pressed', String(k === st.surface));
    msg.textContent = `Press "Slam the brakes" to compare the two cars on a ${P.SURFACES[st.surface].label.toLowerCase()} from ${st.kmh} km/h.`;
    onUpdate && onUpdate({ ...st, runs });
  }
  function start() { t = 0; announce('Brakes slammed. Both cars brake at the same time.'); }
  const motor = createMotor((dt) => {
    if (t < 0) return;
    t += dt * Math.max(1, tEnd / 8);
    if (t >= tEnd) {
      t = -1; draw(tEnd + 1);
      const gain = runs.locked.distance - runs.abs.distance;
      msg.textContent = `The ABS car stopped ${gain.toFixed(0)} m shorter, and its tires kept rolling so the driver could still steer. The locked car skidded with less grip.`;
      announce(`ABS stopped ${gain.toFixed(0)} metres shorter.`); return;
    }
    draw(t);
  }, { host, label: 'animation' });
  reset();
}
