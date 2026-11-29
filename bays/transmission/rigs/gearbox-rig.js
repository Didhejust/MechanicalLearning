// Station 2 rig: drive a five-speed car at full throttle and shift gears yourself.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
const pol = (cx, cy, r, deg) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
const arcD = (cx, cy, r, a0, a1) => { const [x0, y0] = pol(cx, cy, r, a0), [x1, y1] = pol(cx, cy, r, a1); return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`; };

function gauge(cx, cy, label, max, redFrom, unit, majorStep) {
  const g = el('g');
  g.append(el('circle', { cx, cy, r: 78, fill: 'var(--surface)', ...stroke }));
  if (redFrom) g.append(el('path', { d: arcD(cx, cy, 68, -120 + 240 * redFrom / max, 120), fill: 'none', stroke: 'var(--bad)', 'stroke-width': 7 }));
  for (let v = 0; v <= max; v += majorStep) {
    const a = -120 + (240 * v) / max, [x0, y0] = pol(cx, cy, 62, a), [x1, y1] = pol(cx, cy, 72, a), [xt, yt] = pol(cx, cy, 50, a);
    g.append(el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: 'var(--text)', 'stroke-width': 2 }), el('text', { x: xt, y: yt + 4, 'text-anchor': 'middle', 'font-size': 10 }, [String(unit === 'rpm' ? v / 1000 : v)]));
  }
  const needle = el('line', { x1: cx, y1: cy, x2: cx, y2: cy - 60, stroke: 'var(--bad)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  const val = el('text', { x: cx, y: cy + 38, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 });
  g.append(needle, el('circle', { cx, cy, r: 5, fill: 'var(--text)' }), el('text', { x: cx, y: cy + 56, 'text-anchor': 'middle', 'font-size': 11 }, [label]), val);
  return { g, set(v, text) { needle.setAttribute('transform', `rotate(${-120 + 240 * Math.min(1, v / max)} ${cx} ${cy})`); val.textContent = text; } };
}

export function mountGearboxRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'Car dashboard with an engine rpm gauge, a speedometer, the current gear, and a chart of engine rpm against road speed for each gear.' });
  host.append(svg);
  const car = P.CAR;
  const tach = gauge(100, 100, 'Engine rpm ×1000', 8000, car.redlineRpm, 'rpm', 1000);
  const speedo = gauge(270, 100, 'km/h', 240, 0, 'kmh', 40);
  const gearText = el('text', { x: 450, y: 118, 'font-size': 64, 'font-weight': 800, 'text-anchor': 'middle' });
  svg.append(tach.g, speedo.g, el('text', { x: 450, y: 50, 'font-size': 14, 'text-anchor': 'middle', 'font-weight': 700 }, ['GEAR']), gearText);
  const flag = el('text', { x: 450, y: 150, 'font-size': 13, 'text-anchor': 'middle', 'font-weight': 700 });
  svg.append(flag);
  // chart
  const CX = 50, CY = 230, W = 560, H = 85, VMAX = 240, RMAX = 7500;
  const chart = el('g', { transform: `translate(${CX} ${CY})` });
  chart.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: 'var(--surface)', stroke: 'var(--border)', 'stroke-width': 2 }),
    el('text', { x: 0, y: -6, 'font-size': 12, 'font-weight': 700 }, ['Engine rpm against road speed, one line per gear']),
    el('line', { x1: 0, x2: W, y1: H - H * car.redlineRpm / RMAX, y2: H - H * car.redlineRpm / RMAX, stroke: 'var(--bad)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }),
    el('text', { x: W - 3, y: H - H * car.redlineRpm / RMAX - 3, 'font-size': 10, 'text-anchor': 'end' }, ['redline']),
    el('text', { x: 0, y: H + 14, 'font-size': 10 }, ['0 km/h']), el('text', { x: W, y: H + 14, 'font-size': 10, 'text-anchor': 'end' }, [`${VMAX} km/h`]));
  const lines = car.gears.map((g, i) => {
    const vmax = P.msToKmh(P.speedFromRpm(car.redlineRpm, g));
    const ln = el('line', { x1: 0, y1: H, x2: Math.min(W, vmax / VMAX * W), y2: H - H * car.redlineRpm / RMAX, stroke: 'var(--text-soft)', 'stroke-width': 2 });
    chart.append(ln, el('text', { x: Math.min(W, vmax / VMAX * W) - 2, y: H - H * car.redlineRpm / RMAX + 12, 'font-size': 10, 'text-anchor': 'end' }, [String(i + 1)]));
    return ln;
  });
  const dot = el('circle', { r: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 });
  chart.append(dot); svg.append(chart);

  const st = { v: 0, gear: 0, throttle: false, cut: 0, t: 0, timing: false, t100: null };
  const controls = document.createElement('div'); controls.className = 'controls';
  const thr = document.createElement('button'); thr.type = 'button'; thr.className = 'toggle'; thr.id = 'throttle-btn'; thr.setAttribute('aria-pressed', 'false'); thr.textContent = 'Floor it (throttle)';
  thr.addEventListener('click', () => { st.throttle = !st.throttle; thr.setAttribute('aria-pressed', String(st.throttle)); announce(st.throttle ? 'Full throttle.' : 'Off the throttle.'); });
  const reset = document.createElement('button'); reset.type = 'button'; reset.className = 'btn secondary'; reset.id = 'reset-btn'; reset.textContent = 'Back to a standstill';
  reset.addEventListener('click', () => { st.v = 0; st.t = 0; st.timing = false; st.t100 = null; setGear(0, false); });
  const group = document.createElement('div'); group.setAttribute('role', 'radiogroup'); group.setAttribute('aria-label', 'Gear'); group.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const gbtn = car.gears.map((_, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'gear-' + (i + 1); b.setAttribute('role', 'radio'); b.textContent = String(i + 1); b.setAttribute('aria-label', `Gear ${i + 1}`);
    b.addEventListener('click', () => setGear(i, true)); group.append(b); return b;
  });
  group.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const n = Math.max(0, Math.min(car.gears.length - 1, st.gear + d)); setGear(n, true); gbtn[n].focus();
  });
  function setGear(i, say) {
    if (say && i !== st.gear) st.cut = 0.25; // short torque cut while the gears change
    st.gear = i;
    gbtn.forEach((b, n) => { b.setAttribute('aria-checked', String(n === i)); b.setAttribute('aria-pressed', String(n === i)); b.tabIndex = n === i ? 0 : -1; });
    if (say) announce(`Gear ${i + 1}.`);
  }
  const lbl = document.createElement('p'); lbl.style.cssText = 'margin:0;font-weight:600'; lbl.textContent = 'Gear (arrow keys change it)';
  controls.append(thr, lbl, group, reset);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['spd', 'Road speed'], ['rpm', 'Engine speed'], ['tq', 'Engine torque'], ['f', 'Force at the wheels'], ['t', '0–100 km/h time']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);
  setGear(0, false);

  let lastFlag = '';
  function step(dt) {
    const cutting = st.cut > 0; st.cut = Math.max(0, st.cut - dt);
    const throttle = st.throttle && !cutting;
    const r = P.driveStep({ v: st.v, gearIndex: st.gear, throttle }, dt);
    st.v = r.v;
    if (st.throttle && st.v < 0.5 && !st.timing && st.t100 === null) { st.timing = true; st.t = 0; }
    if (st.timing) { st.t += dt; if (P.msToKmh(st.v) >= 100) { st.timing = false; st.t100 = st.t; announce(`0 to 100 in ${st.t.toFixed(1)} seconds.`); } }
    const kmh = P.msToKmh(st.v), rpm = r.rpm;
    tach.set(rpm, `${Math.round(rpm / 10) * 10}`); speedo.set(kmh, `${kmh.toFixed(0)}`);
    gearText.textContent = String(st.gear + 1);
    dot.setAttribute('cx', Math.min(W, kmh / VMAX * W)); dot.setAttribute('cy', H - H * Math.min(rpm, RMAX) / RMAX);
    lines.forEach((l, i) => l.setAttribute('stroke-width', i === st.gear ? 5 : 2));
    lines.forEach((l, i) => l.setAttribute('stroke', i === st.gear ? 'var(--accent)' : 'var(--text-soft)'));
    $('spd').textContent = `${kmh.toFixed(0)} km/h`; $('rpm').textContent = `${Math.round(rpm / 10) * 10} rpm`;
    $('tq').textContent = `${Math.round(r.torque)} N·m`; $('f').textContent = `${Math.round(r.force).toLocaleString()} N`;
    $('t').textContent = st.t100 !== null ? `${st.t100.toFixed(1)} s` : st.timing ? `${st.t.toFixed(1)} s…` : 'press Floor it from rest';
    let f = '', text;
    if (r.limiter && st.throttle) { f = 'REV LIMITER'; text = 'Rev limiter: the engine is at its redline and power is cut. Shift up!'; }
    else if (r.lugging && st.throttle) { f = 'LUGGING'; text = 'Engine lugging: the gear is too tall for this speed, so power is weak. Shift down.'; }
    else if (cutting) text = 'Changing gear…';
    else if (rpm > 3000 && rpm < 6000) text = 'In the engine\'s sweet spot: good torque and room to rev.';
    else text = 'Floor it from a standstill, shift up before the redline, and see how quickly you reach 100 km/h. Try starting in 5th gear!';
    flag.textContent = f; if (f !== lastFlag) { lastFlag = f; if (f) announce(f === 'REV LIMITER' ? 'Rev limiter. Shift up.' : 'Engine lugging. Shift down.'); }
    if (msg.textContent !== text) msg.textContent = text;
    onUpdate && onUpdate({ ...r, kmh, gear: st.gear });
  }
  createMotor((dt) => step(dt), { host, label: 'animation' });
  step(0);
}
