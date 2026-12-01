// Station 2 rig: rotating magnetic field in a three-phase motor, and torque curve vs a combustion engine.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';
import * as EN from '../../engine/rigs/physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const RAD = Math.PI / 180;
const X0 = 330, X1 = 620, Y0 = 250, Y1 = 40, RMAX = 12000, TMAX = 400;
const sx = (r) => X0 + (r / RMAX) * (X1 - X0), sy = (t) => Y0 - (t / TMAX) * (Y0 - Y1);
export function mountMotorRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 400', role: 'img', 'aria-label': 'Left: a motor cross-section with six coils around a spinning magnet. The coil currents rise and fall in three phases and the magnetic field rotates. Right: a chart of torque against rpm for the electric motor (solid line) and a combustion engine (dashed line).' });
  host.append(svg);
  const st = { rpm: 3000, engine: 'sport', ang: 30 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sR = createSlider({ label: 'Motor speed', min: 0, max: 12000, step: 250, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  sR.el.id = 'sl-rpm';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Engine to compare with'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Compare with:'; l0.style.fontWeight = 600; grp.append(l0);
  const eb = {}; for (const [k, v] of Object.entries(EN.ENGINES)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'eng-' + k; b.textContent = v.label; b.addEventListener('click', () => { st.engine = k; render(); }); eb[k] = b; grp.append(b); }
  const animHost = document.createElement('div');
  controls.append(sR.el, grp, animHost);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['mtq', 'Motor torque'], ['mkw', 'Motor power'], ['etq', 'Engine torque'], ['ekw', 'Engine power'], ['freq', 'Supply frequency (4 poles)'], ['speed', 'Road speed (9:1 reduction)']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'motor-msg';
  host.append(controls, ro, msg);

  const engTq = (rpm) => (rpm >= 600 && rpm <= EN.ENGINES[st.engine].redline ? EN.lbFtToNm(EN.torqueFor(st.engine, rpm)) : 0);
  let lastMsg = '';
  function render() {
    const kids = [];
    // motor cross-section
    const cx = 160, cy = 140, R = 96, cur = P.threePhase(st.ang), coils = [['A', 0, 0, 1], ['C', 60, 2, -1], ['B', 120, 1, 1], ['A', 180, 0, -1], ['C', 240, 2, 1], ['B', 300, 1, -1]];
    kids.push(el('circle', { cx, cy, r: R + 18, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 4 }), el('circle', { cx, cy, r: R - 36, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(cx, 16, 'Stator coils (A, B, C phases)', 'middle', 12));
    for (const [name, deg, idx, sign] of coils) {
      const a = (deg - 90) * RAD, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), i = cur[idx] * sign;
      kids.push(el('circle', { cx: x, cy: y, r: 17, fill: i > 0 ? 'var(--pressure)' : 'var(--return)', 'fill-opacity': Math.min(1, Math.abs(i)) * 0.85 + 0.05, stroke: 'var(--text)', 'stroke-width': 2.5 }), lbl(x, y + 4, `${name}${i >= 0 ? '+' : '−'}`, 'middle', 11));
    }
    // rotor magnet
    const f = (st.ang - 90) * RAD, fx = Math.cos(f), fy = Math.sin(f);
    kids.push(el('g', { transform: `rotate(${st.ang} ${cx} ${cy})` }, [el('rect', { x: cx - 18, y: cy - 58, width: 36, height: 58, fill: 'var(--bad)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: cx - 18, y: cy, width: 36, height: 58, fill: 'var(--accent)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(cx, cy - 36, 'N', 'middle', 16), lbl(cx, cy + 44, 'S', 'middle', 16)]));
    kids.push(el('circle', { cx, cy, r: 5, fill: 'var(--text)' }), lbl(cx, cy + R + 36, 'Rotor magnet follows the rotating field', 'middle', 11, false));
    // phase currents
    ['A', 'B', 'C'].forEach((n, i) => { const y = 308 + i * 28; kids.push(lbl(24, y + 12, `Phase ${n}`, 'start', 12), el('rect', { x: 100, y, width: 200, height: 16, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('line', { x1: 200, y1: y - 3, x2: 200, y2: y + 19, stroke: 'var(--text)' }), el('rect', { x: cur[i] >= 0 ? 200 : 200 + cur[i] * 100, y, width: Math.abs(cur[i]) * 100, height: 16, fill: cur[i] >= 0 ? 'var(--pressure)' : 'var(--return)', 'fill-opacity': 0.85 }), lbl(308, y + 12, `${cur[i] >= 0 ? '+' : '−'}${Math.abs(cur[i] * 100).toFixed(0)}%`, 'start', 11)); });
    kids.push(lbl(24, 298, 'Currents add up to zero, but their field turns', 'start', 11, false));
    // chart
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }));
    for (let t = 0; t <= TMAX; t += 100) kids.push(el('line', { x1: X0, y1: sy(t), x2: X1, y2: sy(t), stroke: 'var(--border)' }), lbl(X0 - 6, sy(t) + 4, String(t), 'end', 11, false));
    for (let r = 0; r <= RMAX; r += 3000) kids.push(lbl(sx(r), Y0 + 16, `${r / 1000}k`, 'middle', 11, false));
    let dm = '', de = ''; for (let r = 0; r <= RMAX; r += 200) dm += `${dm ? 'L' : 'M'}${sx(r).toFixed(1)} ${sy(P.motorTorque(r)).toFixed(1)}`;
    for (let r = 600; r <= EN.ENGINES[st.engine].redline; r += 100) de += `${de ? 'L' : 'M'}${sx(r).toFixed(1)} ${sy(engTq(r)).toFixed(1)}`;
    kids.push(el('line', { x1: sx(P.motorBaseRpm()), y1: Y1, x2: sx(P.motorBaseRpm()), y2: Y0, stroke: 'var(--text-soft)', 'stroke-dasharray': '3 4' }), lbl(sx(P.motorBaseRpm()) + 4, Y1 + 12, 'base speed', 'start', 11, false),
      el('path', { d: dm, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }), el('path', { d: de, fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 4, 'stroke-dasharray': '10 6' }),
      lbl(sx(300), sy(P.MOTOR.peakNm) - 8, 'Electric motor (solid)', 'start', 12), lbl(sx(9500), Y1 + 24, 'Engine (dashed)', 'middle', 12),
      el('line', { x1: sx(st.rpm), y1: Y1, x2: sx(st.rpm), y2: Y0, stroke: 'var(--text)', 'stroke-width': 3 }), el('circle', { cx: sx(st.rpm), cy: sy(P.motorTorque(st.rpm)), r: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }), el('circle', { cx: sx(st.rpm), cy: sy(engTq(st.rpm)), r: 6, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }),
      lbl((X0 + X1) / 2, Y0 + 36, 'Speed (thousands of rpm)', 'middle', 12, false), lbl(X0, Y1 - 12, 'Torque (N·m)', 'start', 12, false),
      lbl(X0 + 24, 318, 'Motor: full torque from 0 rpm.', 'start', 12), lbl(X0 + 24, 336, 'Engine: has to rev up first.', 'start', 12));
    svg.replaceChildren(...kids);
    Object.entries(eb).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.engine)));
    const mt = P.motorTorque(st.rpm), et = engTq(st.rpm);
    $('mtq').textContent = `${mt.toFixed(0)} N·m`; $('mkw').textContent = `${P.motorPowerKw(mt, st.rpm).toFixed(0)} kW`;
    $('etq').textContent = et ? `${et.toFixed(0)} N·m` : st.rpm < 600 ? 'Idling (none)' : 'Past redline'; $('ekw').textContent = et ? `${P.motorPowerKw(et, st.rpm).toFixed(0)} kW` : '–';
    $('freq').textContent = `${P.supplyFreqHz(st.rpm).toFixed(0)} Hz`; $('speed').textContent = `${P.roadSpeedKmh(st.rpm).toFixed(0)} km/h`;
    const text = st.rpm < 600 ? `At ${st.rpm} rpm the motor already delivers ${mt.toFixed(0)} N·m, its full torque. The engine can barely idle here. That is why electric cars feel so quick from a standstill.`
      : st.rpm <= P.motorBaseRpm() ? `Below the base speed (${Math.round(P.motorBaseRpm()).toLocaleString()} rpm) the motor gives its maximum torque, ${mt.toFixed(0)} N·m, and power rises with speed.`
      : `Above the base speed the motor is limited by power (${P.MOTOR.peakKw} kW), so torque falls as speed rises. It can still spin to 12,000 rpm, so one fixed gear is enough: at ${st.rpm.toLocaleString()} rpm the car does about ${P.roadSpeedKmh(st.rpm).toFixed(0)} km/h.`;
    if (text !== lastMsg) { lastMsg = text; msg.textContent = text; }
    onUpdate && onUpdate({ ...st, mt, et });
  }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  const motor = createMotor((dt) => { st.ang = (st.ang + (st.rpm / 60) * 360 * 0.01 * dt) % 360; render(); }, { host: animHost, label: 'animation' });
  if (motor.reduced) motor.pause();
  render();
}
