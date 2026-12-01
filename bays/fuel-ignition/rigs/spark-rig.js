// Station 2 rig: spark timing vs piston animation and torque, plus injector pulse width.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';
import { pistonDepth } from '../../engine/rigs/physics.js';

const STROKE = 80, ROD = 140, CX = 150, HEAD = 40, BASE = 260;
export function mountSparkRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svgA = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'Animated cylinder showing the piston rising on compression and falling on the power stroke. The spark fires at the timing you choose, and a strip shows where the spark and the peak cylinder pressure fall around top dead centre.' });
  host.append(svgA);
  const svgB = el('svg', { viewBox: '0 0 640 230', role: 'img', 'aria-label': 'Chart of engine torque against spark timing. Torque is best near 30 degrees before top dead centre. A shaded zone shows where the fuel would knock.' });
  host.append(svgB);
  const st = { adv: 30, octane: 87, load: 0.6, rpm: 3000, psi: -150 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sT = createSlider({ label: 'Spark timing (degrees before top dead centre)', min: -10, max: 45, step: 1, value: st.adv, unit: '° BTDC', valueText: (v) => v >= 0 ? `${v} degrees before top dead centre` : `${-v} degrees after top dead centre` });
  const sL = createSlider({ label: 'Engine load', min: 0.1, max: 1, step: 0.05, value: st.load, format: (v) => Math.round(v * 100) + '%' , valueText: (v) => `${Math.round(v * 100)} percent load` });
  const sR = createSlider({ label: 'Engine speed', min: 800, max: 7000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  sT.el.id = 'sl-timing'; sL.el.id = 'sl-load'; sR.el.id = 'sl-rpm';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Fuel octane rating'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const lab = document.createElement('span'); lab.textContent = 'Fuel:'; lab.style.fontWeight = 600; grp.append(lab);
  const obtn = {};
  for (const o of [87, 91, 93]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'oct-' + o; b.textContent = o + ' octane'; b.addEventListener('click', () => { st.octane = o; sync(); render(); }); obtn[o] = b; grp.append(b); }
  const sync = () => Object.entries(obtn).forEach(([o, b]) => b.setAttribute('aria-pressed', String(Number(o) === st.octane)));
  const animHost = document.createElement('div');
  controls.append(sT.el, grp, sL.el, sR.el, animHost);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['torque', 'Torque vs best'], ['knock', 'Knock'], ['peak', 'Peak push after TDC'], ['pw', 'Injector pulse width'], ['duty', 'Injector open']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'timing-msg';
  host.append(controls, readouts, msg);
  sync();

  function drawCylinder() {
    const a = pistonDepth(Math.abs(st.psi), STROKE, ROD);
    const topY = HEAD + 22 + a * 1.5; // piston crown
    const burned = st.psi >= -st.adv;
    const spark = Math.abs(st.psi - (-st.adv)) < 7;
    const kids = [
      el('rect', { x: CX - 60, y: HEAD, width: 120, height: Math.max(4, topY - HEAD), fill: burned ? 'var(--pressure)' : 'var(--oil)', 'fill-opacity': burned ? 0.7 : 0.6 }),
      el('path', { d: `M${CX - 60} ${HEAD - 8}V${BASE + 20}M${CX + 60} ${HEAD - 8}V${BASE + 20}M${CX - 60} ${HEAD}H${CX + 60}`, stroke: 'var(--text)', 'stroke-width': 4, fill: 'none' }),
      el('rect', { x: CX - 58, y: topY, width: 116, height: 40, rx: 3, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: CX - 6, y: HEAD - 28, width: 12, height: 28, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2.5 }),
    ];
    if (spark) kids.push(el('path', { d: `M${CX - 10} ${HEAD + 4} l10 -12 l-5 14 l14 -8 l-12 18`, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 2 }));
    kids.push(el('text', { x: 250, y: 60, 'font-size': 16, 'font-weight': 700, fill: 'var(--text)' }, [st.psi < -st.adv ? 'Compression: squeezing' : st.psi < 0 ? 'Burning: pressure building' : 'Power stroke: pushing down']));
    // timeline strip
    const tx = (d) => 445 + d * 3.1, ty = 150; // d in crank degrees from TDC, -60..+60
    kids.push(el('rect', { x: tx(P.peakPressureAngle(P.MBT) - 4), y: ty - 30, width: 8 * 3.1, height: 60, fill: 'var(--good)', 'fill-opacity': 0.4 }),
      el('line', { x1: tx(-60), y1: ty, x2: tx(60), y2: ty, stroke: 'var(--text)', 'stroke-width': 2 }),
      el('line', { x1: tx(0), y1: ty - 24, x2: tx(0), y2: ty + 24, stroke: 'var(--text)', 'stroke-width': 3 }),
      el('text', { x: tx(0), y: ty + 42, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, ['TDC']),
      el('text', { x: tx(P.peakPressureAngle(P.MBT)), y: ty - 36, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text)' }, ['Best push zone']),
      el('polygon', { points: `${tx(-st.adv)},${ty - 6} ${tx(-st.adv) - 8},${ty - 24} ${tx(-st.adv) + 8},${ty - 24}`, fill: 'var(--warn-text)' }),
      el('text', { x: tx(-st.adv), y: ty - 28, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--text)' }, ['Spark']),
      el('circle', { cx: tx(P.peakPressureAngle(st.adv)), cy: ty, r: 8, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }),
      el('text', { x: tx(P.peakPressureAngle(st.adv)), y: ty + 26, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--text)' }, ['Peak push']),
      el('text', { x: 445, y: 225, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text-soft)' }, ['Crank angle: before TDC ◀ ▶ after TDC']));
    // injector bar
    const air = P.airPerCycleMg(500, st.load), fuel = P.fuelPerCycleMg(air, P.STOICH), pw = P.pulseWidthMs(fuel), cyc = P.cycleMs(st.rpm), duty = Math.min(1, pw / cyc);
    kids.push(el('text', { x: 20, y: 292, 'font-size': 13, fill: 'var(--text)' }, [`Injector: open ${pw.toFixed(1)} ms of each ${cyc.toFixed(0)} ms cycle`]),
      el('rect', { x: 20, y: 300, width: 600, height: 14, fill: 'var(--surface-2)', stroke: 'var(--text)' }),
      el('rect', { x: 20, y: 300, width: 600 * duty, height: 14, fill: 'var(--oil)' }));
    svgA.replaceChildren(...kids);
    return { pw, duty };
  }
  function drawChart() {
    const X0 = 60, X1 = 610, Y0 = 190, Y1 = 20, sx = (v) => X0 + ((v + 10) / 55) * (X1 - X0), sy = (v) => Y0 - ((v - 0) / 1.05) * (Y0 - Y1);
    const lim = P.knockLimit(st.octane); let d = '';
    for (let v = -10; v <= 45; v++) d += `${d ? 'L' : 'M'}${sx(v).toFixed(1)} ${sy(P.timingTorque(v)).toFixed(1)}`;
    const kids = [el('rect', { x: sx(Math.min(lim, 45)), y: Y1, width: X1 - sx(Math.min(lim, 45)), height: Y0 - Y1, fill: 'var(--bad)', 'fill-opacity': 0.14 }),
      el('text', { x: sx(lim) + 6, y: Y0 - 8, 'font-size': 12, 'font-weight': 700, fill: 'var(--text)' }, ['Knock zone']),
      el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' })];
    for (let v = -10; v <= 45; v += 10) kids.push(el('text', { x: sx(v), y: Y0 + 16, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text)' }, [String(v)]));
    for (const p of [0, 0.5, 1]) kids.push(el('text', { x: X0 - 8, y: sy(p) + 4, 'text-anchor': 'end', 'font-size': 12, fill: 'var(--text)' }, [Math.round(p * 100) + '%']));
    kids.push(el('text', { x: (X0 + X1) / 2, y: 224, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--text)' }, ['Spark timing (° before TDC; negative = after TDC)']),
      el('path', { d, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }),
      el('circle', { cx: sx(st.adv), cy: sy(P.timingTorque(st.adv)), r: 7, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }));
    svgB.replaceChildren(...kids);
  }
  function render() {
    const { pw, duty } = drawCylinder(); drawChart();
    const tq = P.timingTorque(st.adv), knock = P.timingKnocks(st.adv, st.octane), lim = P.knockLimit(st.octane);
    $('torque').textContent = `${Math.round(tq * 100)}%`; $('knock').textContent = knock ? 'KNOCKING' : 'None';
    $('peak').textContent = `${P.peakPressureAngle(st.adv).toFixed(0)}°`; $('pw').textContent = `${pw.toFixed(1)} ms`; $('duty').textContent = `${Math.round(duty * 100)}%`;
    msg.textContent = knock ? `⚠ Spark is too early for ${st.octane} octane (limit ${lim}° BTDC). The mixture is lit while the piston is still rising, causing knock. The computer would pull the timing back.`
      : st.adv < 15 ? 'Spark is late. The push comes after the piston is already heading down, so power is weak and the exhaust runs hot.'
      : st.adv > 36 ? 'Spark is early and the burn fights the piston, wasting torque.' : 'Good timing: the pressure peak lands just after top dead centre, where it pushes the piston best.';
    msg.setAttribute('data-knock', String(knock));
    if (lastKnock !== knock) { lastKnock = knock; if (knock) announce('Knock'); }
    onUpdate && onUpdate({ ...st, tq, knock, pw, duty, lim });
  }
  let lastKnock = null;
  sT.el.addEventListener('change', (e) => { st.adv = e.detail.value; render(); });
  sL.el.addEventListener('change', (e) => { st.load = e.detail.value; render(); });
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  const motor = createMotor((dt) => { st.psi += dt * 60; if (st.psi > 120) st.psi = -150; drawCylinderOnly(); }, { host: animHost, label: 'animation' });
  function drawCylinderOnly() { drawCylinder(); }
  if (motor.reduced) { st.psi = 5; motor.pause(); }
  render();
}
