// Station 3 rig: a closed-loop hydrostatic drive. The swash plate sets speed and direction; the motor size trades speed for torque.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export function mountHydrostaticRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'group', 'aria-label': 'A closed hydraulic loop. A variable pump on the left sends oil to a motor on the right and back. A charge pump tops up the loop and a flushing valve lets hot oil out. Select a part for details. Arrows show the direction of the oil and the motor turns with it.' });
  host.append(svg);
  const st = { swash: 50, rpm: 2000, big: false, load: 150 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sS = mk('sl-swash', 'Swash plate (reverse − to forward +)', -100, 100, 5, 50, '%'), sR = mk('sl-rpm', 'Engine speed', 1000, 2200, 100, 2000, 'rpm'), sL = mk('sl-load', 'Load torque on the motor', 0, 800, 10, 150, 'N·m');
  const motorBtn = document.createElement('button'); motorBtn.type = 'button'; motorBtn.className = 'toggle'; motorBtn.id = 'motor-size'; motorBtn.addEventListener('click', () => { st.big = !st.big; render(); });
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { swash: 50, rpm: 2000, big: false, load: 150 }, vals); sS.set(st.swash, true); sR.set(st.rpm, true); sL.set(st.load, true); render(); }); row.append(b); };
  preset('p-neutral', 'Neutral (swash at zero)', { swash: 0 }); preset('p-travel', 'Travelling fast', { swash: 100, load: 80 }); preset('p-push', 'Pushing a heavy pile (low speed)', { swash: 40, big: true, load: 500 }); preset('p-stall', 'Overloaded', { swash: 100, load: 750 }); preset('p-rev', 'Reversing', { swash: -60, load: 120 });
  controls.append(row, sS.el, sR.el, sL.el, motorBtn);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['flow', 'Pump flow'], ['rpm', 'Motor speed'], ['bar', 'Loop pressure'], ['avail', 'Most torque available'], ['speed', 'Track speed'], ['charge', 'Charge pump flow']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'hs-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  host.append(controls, ro, msg, panelEl);
  let lastStall = false;
  function render() {
    const motorCc = st.big ? 160 : 80, d = P.hydrostatic({ swash: st.swash / 100, engineRpm: st.rpm, motorCc, loadNm: st.load }), speed = P.groundSpeedKmh(Math.abs(d.motorRpm), 20, 0.25), fwd = st.swash >= 0, kids = [];
    motorBtn.textContent = st.big ? 'Motor: 160 cc (high torque, low speed)' : 'Motor: 80 cc (low torque, high speed)'; motorBtn.setAttribute('aria-pressed', String(st.big));
    const bind = (g, id) => { panel.bind(g, id); return g; };
    const hot = d.loopBar > 250, hotColor = 'var(--pressure)', lowColor = 'var(--accent)', upper = fwd ? hotColor : lowColor, lower = fwd ? lowColor : hotColor, active = Math.abs(st.swash) > 1;
    kids.push(lbl(320, 18, 'Closed loop: pump to motor and back', 'middle', 13));
    kids.push(el('path', { d: 'M110 110 H520', stroke: active ? upper : 'var(--idle)', 'stroke-width': 8 }), el('path', { d: 'M110 200 H520', stroke: active ? lower : 'var(--idle)', 'stroke-width': 8 }));
    const arrow = (x, y, dir, c) => el('path', { d: `M${x} ${y - 9} L${x + 14 * dir} ${y} L${x} ${y + 9} z`, fill: c });
    if (active) { for (const x of [200, 320, 440]) kids.push(arrow(x, 110, fwd ? 1 : -1, 'var(--text)'), arrow(x, 200, fwd ? -1 : 1, 'var(--text)')); }
    kids.push(bind(el('g', {}, [el('circle', { cx: 80, cy: 155, r: 52, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(80, 140, 'Variable', 'middle', 11), lbl(80, 155, 'pump', 'middle', 11), el('line', { x1: 52, y1: 185, x2: 108, y2: 185 - (st.swash / 100) * 24, stroke: 'var(--accent)', 'stroke-width': 4 })]), 'piston-pump'));
    kids.push(bind(el('g', {}, [el('circle', { cx: 560, cy: 155, r: 52 + (st.big ? 8 : 0), fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(560, 150, 'Motor', 'middle', 12), lbl(560, 166, `${motorCc} cc`, 'middle', 11, false)]), 'motor'));
    kids.push(bind(el('g', {}, [el('rect', { x: 170, y: 250, width: 90, height: 34, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(215, 272, 'Charge pump', 'middle', 11)]), 'charge'), el('path', { d: 'M215 250 V204', stroke: 'var(--accent)', 'stroke-width': 4 }), lbl(215, 302, `${d.chargeLpm.toFixed(0)} L/min at ${d.lowSideBar} bar`, 'middle', 10, false));
    kids.push(bind(el('g', {}, [el('rect', { x: 340, y: 250, width: 100, height: 34, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(390, 272, 'Flushing valve', 'middle', 11)]), 'flush'), el('path', { d: 'M390 250 V204', stroke: 'var(--oil)', 'stroke-width': 4, 'stroke-dasharray': '5 4' }), lbl(390, 302, 'hot oil to tank, cool oil in', 'middle', 10, false));
    kids.push(bind(el('g', {}, [el('rect', { x: 470, y: 250, width: 130, height: 34, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--bad)', 'stroke-width': 3 }), lbl(535, 272, 'Track tensioner', 'middle', 11)]), 'tensioner'), lbl(535, 302, 'grease under high pressure', 'middle', 10, false, 'var(--bad)'));
    kids.push(lbl(320, 76, `Loop pressure ${Math.round(d.loopBar)} bar`, 'middle', 13, true, hot ? 'var(--bad)' : 'var(--text)'), lbl(320, 96, active ? (fwd ? 'Forward: top line is high pressure' : 'Reverse: bottom line is high pressure') : 'Swash at zero: no flow, motor stopped', 'middle', 11, false));
    if (d.stalled) kids.push(lbl(560, 235, 'STALLED', 'middle', 14, true, 'var(--bad)'));
    svg.replaceChildren(...kids);
    $('flow').textContent = `${Math.abs(d.flowLpm).toFixed(0)} L/min`; $('rpm').textContent = `${Math.round(d.motorRpm)} rpm`; $('bar').textContent = `${Math.round(d.loopBar)} bar`; $('avail').textContent = `${Math.round(d.torqueAvailNm)} N·m`; $('speed').textContent = `${speed.toFixed(1)} km/h`; $('charge').textContent = `${d.chargeLpm.toFixed(0)} L/min`;
    const bits = [`The swash plate is at ${st.swash}%, so the pump makes ${Math.abs(d.flowLpm).toFixed(0)} L/min ${st.swash === 0 ? '(none)' : fwd ? 'forward' : 'in reverse'}. The motor turns at ${Math.abs(Math.round(d.motorRpm))} rpm, ${speed.toFixed(1)} km/h on the track.`];
    bits.push(st.big ? 'The large motor has twice the displacement: half the speed but double the torque for the same pressure.' : 'The small motor turns faster for the same flow but gives less torque.');
    if (d.stalled) bits.push(`The load (${st.load} N·m) is more than the ${Math.round(d.torqueAvailNm)} N·m this motor can supply at ${350} bar, so the drive stalls and the loop pressure sits at the relief setting. Use the large motor or reduce the load.`);
    else bits.push(`The load needs ${Math.round(d.loopBar)} bar in the loop.`);
    bits.push('A charge pump tops up leakage and a little hot oil is flushed out of the loop so that the oil does not overheat. The track tensioner holds grease under very high pressure: never loosen its valve or fitting.');
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (d.stalled !== lastStall) { lastStall = d.stalled; announce(d.stalled ? 'The drive stalls' : 'The drive is moving'); }
    onUpdate && onUpdate({ ...st, d, speed, motorCc });
  }
  for (const [s, k] of [[sS, 'swash'], [sR, 'rpm'], [sL, 'load']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
