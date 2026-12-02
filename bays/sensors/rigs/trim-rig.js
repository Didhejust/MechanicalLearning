// Station 2 rig: closed-loop fuel control. Add a fault and watch the short- and long-term fuel trims compensate.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const SCALE = 10, HIST = 300;
export function mountTrimRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 410', role: 'img', 'aria-label': 'Top: the engine with airflow sensor, injectors, exhaust and oxygen sensor, and a feedback loop to the computer. Bottom: a chart of short-term and long-term fuel trim over time, with the 10 percent and 25 percent limits marked.' });
  host.append(svg);
  const st = { fault: 'none', rpm: 800, load: 0.22, leak: 0.7, trims: P.initialTrims(), t: 0, hist: [] };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Fault'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Fault:'; l0.style.fontWeight = 600; grp.append(l0);
  const fb = {}; for (const [k, v] of Object.entries(P.FUEL_FAULTS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'ff-' + k; b.textContent = v.label; b.addEventListener('click', () => { st.fault = k; st.hist = []; render(); }); fb[k] = b; grp.append(b); }
  const sR = createSlider({ label: 'Engine speed', min: 800, max: 4000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  const sL = createSlider({ label: 'Engine load', min: 0.15, max: 0.8, step: 0.01, value: st.load, format: (v) => `${Math.round(v * 100)}%`, valueText: (v) => `${Math.round(v * 100)} percent load` });
  const sK = createSlider({ label: 'Vacuum leak size', min: 0, max: 1.6, step: 0.1, value: st.leak, unit: 'g/s', format: (v) => v.toFixed(1) });
  sR.el.id = 'sl-rpm'; sL.el.id = 'sl-load'; sK.el.id = 'sl-leak';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, text, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.id = id; b.textContent = text; b.addEventListener('click', fn); row.append(b); };
  mk('p-idle', 'Go to idle', 'btn secondary', () => { sR.set(800); sL.set(0.22); });
  mk('p-cruise', 'Go to 2,500 rpm cruise', 'btn secondary', () => { sR.set(2500); sL.set(0.35); });
  mk('settle', 'Skip ahead: let the trims settle', 'btn secondary', () => { st.trims = P.settleTrims(req()); render(); });
  mk('clear', 'Reset the trims', 'btn secondary', () => { st.trims = P.initialTrims(); st.hist = []; render(); });
  const animHost = document.createElement('div'); row.append(animHost);
  controls.append(grp, sR.el, sL.el, sK.el, row);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['stft', 'Short-term trim'], ['ltft', 'Long-term trim'], ['total', 'Total trim'], ['need', 'Fuel correction needed'], ['o2', 'Front oxygen sensor'], ['status', 'Status']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const note = document.createElement('p'); note.style.cssText = 'margin:.3rem 0;font-size:.9rem'; note.textContent = 'Time runs fast: 1 second here is 10 seconds of driving.';
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'trim-msg';
  host.append(controls, note, ro, msg);

  const req = () => P.requiredTrimPct({ rpm: st.rpm, load: st.load, fault: st.fault, leakGps: st.leak });
  let lastState = '';
  function render() {
    const need = req(), sts = P.trimStatus(st.trims, need), o2 = P.o2Volts(P.residualPct(st.trims, need), st.t / SCALE), kids = [];
    const sig = (x, y, t) => lbl(x, y, t, 'middle', 11, false);
    const box = (x, y, w, h, name, hot) => [el('rect', { x, y, width: w, height: h, rx: 8, fill: hot ? 'var(--warn-bg)' : 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x + w / 2, y + h / 2 + 4, name, 'middle', 12)];
    kids.push(...box(20, 20, 100, 40, 'Airflow sensor', st.fault === 'maf'), ...box(150, 20, 110, 40, 'Engine', false), ...box(290, 20, 100, 40, 'Exhaust', false), ...box(290, 90, 100, 36, 'Front O₂ sensor', false), ...box(20, 90, 130, 36, 'Engine computer', false), ...box(170, 90, 90, 36, 'Injectors', st.fault === 'injector' || st.fault === 'pump'));
    kids.push(el('line', { x1: 120, y1: 40, x2: 150, y2: 40, stroke: 'var(--text)', 'stroke-width': 4 }), el('line', { x1: 260, y1: 40, x2: 290, y2: 40, stroke: 'var(--text)', 'stroke-width': 4 }), el('line', { x1: 340, y1: 60, x2: 340, y2: 90, stroke: 'var(--text)', 'stroke-width': 3 }),
      el('line', { x1: 150, y1: 108, x2: 170, y2: 108, stroke: 'var(--text)', 'stroke-width': 3 }), el('line', { x1: 215, y1: 90, x2: 215, y2: 60, stroke: 'var(--text)', 'stroke-width': 3 }), el('path', { d: 'M340 126 V152 H85 V126', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
      sig(232, 78, 'fuel'), sig(213, 168, 'oxygen sensor tells the computer rich or lean'), el('line', { x1: 85, y1: 60, x2: 85, y2: 90, stroke: 'var(--text)', 'stroke-width': 3 }), sig(100, 77, 'air'));
    if (st.fault === 'vacuum') kids.push(el('path', { d: 'M180 4 l0 16', stroke: 'var(--bad)', 'stroke-width': 4 }), lbl(205, 14, `leak ${st.leak.toFixed(1)} g/s`, 'start', 11));
    kids.push(lbl(525, 40, `Air through the sensor: ${P.airFlowGps(st.rpm, st.load).toFixed(1)} g/s`, 'middle', 13), lbl(525, 62, `Fuel correction needed: ${need >= 0 ? '+' : ''}${need.toFixed(0)}%`, 'middle', 13), lbl(525, 98, `Oxygen sensor: ${o2.toFixed(2)} V`, 'middle', 13), lbl(525, 120, P.o2Volts(P.residualPct(st.trims, need), 1) < 0.2 ? 'stuck LEAN' : P.residualPct(st.trims, need) < -3 ? 'stuck RICH' : 'switching', 'middle', 12, false));
    // chart
    const X0 = 70, X1 = 620, Y0 = 370, Y1 = 205, ymax = 40, sx = (t) => X0 + ((t - (st.t - HIST)) / HIST) * (X1 - X0), sy = (v) => (Y0 + Y1) / 2 - (v / ymax) * ((Y0 - Y1) / 2);
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }));
    for (const v of [-25, -10, 0, 10, 25]) kids.push(el('line', { x1: X0, y1: sy(v), x2: X1, y2: sy(v), stroke: Math.abs(v) === 25 ? 'var(--bad)' : v === 0 ? 'var(--text-soft)' : 'var(--border)', 'stroke-dasharray': v === 0 ? '' : '4 4' }), lbl(X0 - 6, sy(v) + 4, `${v > 0 ? '+' : ''}${v}`, 'end', 11, false));
    kids.push(lbl(X1, sy(25) - 4, 'limit: +25% (code)', 'end', 11), lbl(X1, sy(-25) + 14, 'limit: −25% (code)', 'end', 11), lbl(X0, Y1 - 14, 'Fuel trim (%)', 'start', 12, false), lbl((X0 + X1) / 2, Y0 + 24, 'Last 5 minutes of driving', 'middle', 12, false));
    const path = (k) => st.hist.map(([t, s, l]) => `${t === st.hist[0][0] ? 'M' : 'L'}${sx(t).toFixed(1)} ${sy(k === 's' ? s : l).toFixed(1)}`).join('');
    if (st.hist.length > 1) kids.push(el('path', { d: path('s'), fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 3, 'stroke-dasharray': '8 5' }), el('path', { d: path('l'), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }));
    kids.push(lbl(X0 + 8, Y1 + 14, 'Long-term (solid)', 'start', 12), lbl(X0 + 8, Y1 + 30, 'Short-term (dashed)', 'start', 12));
    svg.replaceChildren(...kids);
    Object.entries(fb).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.fault))); sK.el.hidden = st.fault !== 'vacuum';
    const tot = P.totalTrim(st.trims);
    $('stft').textContent = `${st.trims.stft >= 0 ? '+' : ''}${st.trims.stft.toFixed(0)}%`; $('ltft').textContent = `${st.trims.ltft >= 0 ? '+' : ''}${st.trims.ltft.toFixed(0)}%`; $('total').textContent = `${tot >= 0 ? '+' : ''}${tot.toFixed(0)}%`; $('need').textContent = `${need >= 0 ? '+' : ''}${need.toFixed(0)}%`;
    $('o2').textContent = Math.abs(P.residualPct(st.trims, need)) <= 3 ? 'Switching' : P.residualPct(st.trims, need) > 0 ? 'Stuck lean' : 'Stuck rich'; $('status').textContent = sts.state === 'code' ? `CODE ${sts.code}` : sts.state === 'working' ? 'Working hard' : 'Healthy';
    const hint = st.fault === 'vacuum' ? ' Compare idle with 2,500 rpm: a vacuum leak needs far more correction at idle.' : st.fault === 'maf' || st.fault === 'pump' ? ' The correction stays high at every speed, which points away from a vacuum leak.' : st.fault === 'injector' ? ' Negative trims mean the computer is removing fuel that should not be there.' : '';
    const text = sts.text + hint; if (msg.textContent !== text) msg.textContent = text;
    if (sts.state !== lastState) { lastState = sts.state; announce(sts.state === 'code' ? `Code ${sts.code}` : sts.state === 'working' ? 'Trims working hard' : 'Trims healthy'); }
    onUpdate && onUpdate({ ...st, need, total: tot, status: sts });
  }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  sL.el.addEventListener('change', (e) => { st.load = e.detail.value; render(); });
  sK.el.addEventListener('change', (e) => { st.leak = e.detail.value; render(); });
  createMotor((dt) => { const d = dt * SCALE; st.trims = P.stepTrims(st.trims, req(), d); st.t += d; st.hist.push([st.t, st.trims.stft, st.trims.ltft]); while (st.hist.length && st.hist[0][0] < st.t - HIST - 5) st.hist.shift(); render(); }, { host: animHost, label: 'simulation' });
  render();
}
