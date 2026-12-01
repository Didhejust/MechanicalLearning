// Station 1 rig: a driveshaft with one or two U-joints, speed variation, and the final drive.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const RAD = Math.PI / 180;
export function mountUJointRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 450', role: 'img', 'aria-label': 'A driveshaft from the transmission to the differential with one or two universal joints. Two dials show the input and output shaft angles. A chart shows output speed divided by input speed through one turn.' });
  host.append(svg);
  const st = { alpha: 15, second: false, aligned: true, speed: 100, ratio: 3.5, theta: 45 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sA = createSlider({ label: 'Joint angle (how far the shaft is bent)', min: 0, max: 30, step: 1, value: st.alpha, unit: '°' });
  const sS = createSlider({ label: 'Vehicle speed', min: 0, max: 160, step: 5, value: st.speed, unit: 'km/h' });
  const sR = createSlider({ label: 'Final drive ratio', min: 2.5, max: 5, step: 0.1, value: st.ratio, format: (v) => v.toFixed(1) + ' : 1', valueText: (v) => `${v.toFixed(1)} to 1` });
  sA.el.id = 'sl-angle'; sS.el.id = 'sl-speed'; sR.el.id = 'sl-ratio';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'U-joint arrangement'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, t, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = t; b.addEventListener('click', fn); grp.append(b); return b; };
  const bSecond = mk('second', 'Add a second joint', () => { st.second = !st.second; render(); });
  const bOk = mk('phase-ok', 'Yokes aligned', () => { st.aligned = true; render(); });
  const bBad = mk('phase-bad', 'Yokes twisted 90°', () => { st.aligned = false; render(); });
  const animHost = document.createElement('div');
  controls.append(sA.el, grp, animHost, sS.el, sR.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['var', 'Speed variation (peak to peak)'], ['now', 'Output speed now'], ['wheel', 'Wheel speed'], ['shaft', 'Driveshaft speed']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'uj-msg';
  host.append(controls, ro, msg);

  const phase = () => (st.aligned ? 90 : 0);
  const ratioAt = (th) => (st.second ? P.pairedRatio(st.alpha, st.alpha, th, phase()) : P.ujointRatio(st.alpha, th));
  const outAngle = (th) => (st.second ? P.pairedOutAngle(st.alpha, st.alpha, th, phase()) : P.ujointOutAngle(st.alpha, th));
  function shaft(x1, y1, x2, y2) { return el('line', { x1, y1, x2, y2, stroke: 'var(--text)', 'stroke-width': 14, 'stroke-linecap': 'round' }); }
  function dial(cx, cy, ang, name) {
    const r = 38, a = ang * RAD;
    return el('g', {}, [el('circle', { cx, cy, r, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('line', { x1: cx, y1: cy, x2: cx + r * Math.sin(a), y2: cy - r * Math.cos(a), stroke: 'var(--accent)', 'stroke-width': 4 }), el('circle', { cx: cx + r * Math.sin(a), cy: cy - r * Math.cos(a), r: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }), el('circle', { cx, cy, r: 4, fill: 'var(--text)' }), lbl(cx, cy + r + 18, name, 'middle', 12)]);
  }
  let lastMsg = '';
  function render() {
    const a = st.alpha * RAD, kids = [];
    const J1 = { x: 230, y: 80 }, L = 150;
    kids.push(el('rect', { x: 20, y: 50, width: 70, height: 60, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(55, 85, 'Gearbox', 'middle', 12), shaft(90, 80, J1.x, J1.y));
    const joint = (p, name) => [el('rect', { x: p.x - 14, y: p.y - 14, width: 28, height: 28, rx: 5, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 3, transform: `rotate(45 ${p.x} ${p.y})` }), lbl(p.x, p.y - 24, name, 'middle', 11)];
    kids.push(...joint(J1, 'U-joint 1'));
    let end;
    if (st.second) {
      const J2 = { x: J1.x + L * Math.cos(a), y: J1.y + L * Math.sin(a) };
      kids.push(shaft(J1.x, J1.y, J2.x, J2.y), ...joint(J2, 'U-joint 2'));
      end = { x: J2.x + 150, y: J2.y }; kids.push(shaft(J2.x, J2.y, end.x, end.y));
    } else { end = { x: J1.x + 260 * Math.cos(a), y: J1.y + 260 * Math.sin(a) }; kids.push(shaft(J1.x, J1.y, end.x, end.y)); }
    kids.push(el('rect', { x: end.x, y: end.y - 28, width: 90, height: 56, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(end.x + 45, end.y + 4, 'Differential', 'middle', 12));
    // dials
    const out = outAngle(st.theta);
    kids.push(dial(110, 290, st.theta, 'Input shaft'), dial(230, 290, out, 'Output shaft'));
    kids.push(lbl(170, 245, 'Turning dials (input steady)', 'middle', 11, false));
    // chart
    const X0 = 330, X1 = 620, Y0 = 400, Y1 = 250, rmin = 0.75, rmax = 1.3, sx = (t) => X0 + (t / 360) * (X1 - X0), sy = (r) => Y0 - ((r - rmin) / (rmax - rmin)) * (Y0 - Y1);
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: sy(1), x2: X1, y2: sy(1), stroke: 'var(--text-soft)', 'stroke-dasharray': '4 4' }),
      lbl(X0 - 6, sy(1) + 4, '1.0', 'end', 11, false), lbl(X0 - 6, sy(1.2) + 4, '1.2', 'end', 11, false), lbl(X0 - 6, sy(0.8) + 4, '0.8', 'end', 11, false));
    for (const t of [0, 90, 180, 270, 360]) kids.push(lbl(sx(t), Y0 + 16, `${t}°`, 'middle', 11, false));
    let d = ''; for (let t = 0; t <= 360; t += 3) d += `${d ? 'L' : 'M'}${sx(t).toFixed(1)} ${sy(ratioAt(t)).toFixed(1)}`;
    kids.push(el('path', { d, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }), el('circle', { cx: sx(st.theta % 360), cy: sy(ratioAt(st.theta)), r: 6, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }),
      lbl((X0 + X1) / 2, Y0 + 34, 'Input shaft angle in one turn', 'middle', 12, false), lbl((X0 + X1) / 2, Y1 - 10, 'Output speed ÷ input speed', 'middle', 12));
    svg.replaceChildren(...kids);
    bSecond.setAttribute('aria-pressed', String(st.second)); bOk.hidden = bBad.hidden = !st.second;
    bOk.setAttribute('aria-pressed', String(st.aligned)); bBad.setAttribute('aria-pressed', String(!st.aligned));
    let mn = 9, mx = 0; for (let t = 0; t < 360; t += 2) { const r = ratioAt(t); mn = Math.min(mn, r); mx = Math.max(mx, r); }
    const wheel = P.wheelRpmFromSpeed(st.speed), shaftRpm = P.driveshaftRpm(wheel, st.ratio);
    $('var').textContent = `${((mx - mn) * 100).toFixed(1)}%`; $('now').textContent = `${(ratioAt(st.theta) * 100).toFixed(0)}% of input`;
    $('wheel').textContent = `${wheel.toFixed(0)} rpm`; $('shaft').textContent = `${shaftRpm.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} rpm`;
    const text = st.alpha === 0 ? 'A straight shaft turns at exactly the input speed. There is no speed variation.'
      : !st.second ? `One joint bent ${st.alpha}° makes the output speed up and slow down twice every turn, by about ${((mx - mn) * 100).toFixed(0)}% from top to bottom. That causes vibration, which is worse at bigger angles.`
      : st.aligned ? 'Two joints with the same angle and the yokes lined up: the second joint exactly undoes the first. The output speed is steady, so the vibration disappears. This is how most driveshafts are built.'
      : `The yokes are twisted 90° from each other, so the second joint adds to the variation instead of cancelling it (${((mx - mn) * 100).toFixed(0)}%). This causes a bad driveline vibration. Yoke phasing matters.`;
    if (text !== lastMsg) { lastMsg = text; msg.textContent = text; announce(st.second ? (st.aligned ? 'Speed variation cancelled' : 'Yokes out of phase') : 'Single joint'); }
    onUpdate && onUpdate({ ...st, min: mn, max: mx, wheel, shaftRpm });
  }
  for (const [s, k] of [[sA, 'alpha'], [sS, 'speed'], [sR, 'ratio']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  const motor = createMotor((dt) => { st.theta = (st.theta + dt * 60) % 360; render(); }, { host: animHost, label: 'animation' });
  if (motor.reduced) motor.pause();
  render();
}
