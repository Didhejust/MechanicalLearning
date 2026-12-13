// Station 1 rig: engine speed, load, pipe size and parts -> exhaust gas flow, back pressure, power lost, temperature and noise.
import { el, lbl, mkSlider, btnGroup, presetRow, readoutBox, messageBox } from './ui.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const DISPLACEMENT = 2.0;
export function mountFlowRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'group', 'aria-label': 'The exhaust system from the engine to the tailpipe: manifold, front oxygen sensor, catalytic converter, rear oxygen sensor and muffler. The pipe glows with the gas temperature. Select a part for details.' });
  host.append(svg);
  const st = { rpm: 3000, load: 0.5, dia: 55, muffler: 'stock', converter: 'clean' };
  const sR = mkSlider('sl-rpm', 'Engine speed', 800, 7000, 100, 3000, 'rpm'), sL = mkSlider('sl-load', 'Engine load (throttle)', 10, 100, 5, 50, '%'), sD = mkSlider('sl-dia', 'Exhaust pipe diameter', 40, 76, 1, 55, 'mm');
  const gM = btnGroup('Muffler', Object.fromEntries(Object.entries(P.MUFFLERS).map(([k, v]) => [k, v.name])), 'mf', (k) => { st.muffler = k; render(); });
  const gC = btnGroup('Converter', Object.fromEntries(Object.entries(P.CONVERTERS).map(([k, v]) => [k, v.name])), 'cv', (k) => { st.converter = k; render(); });
  const row = presetRow([['p-idle', 'Idling', { rpm: 800, load: 0.1 }], ['p-cruise', 'Motorway cruise', { rpm: 3000, load: 0.5 }], ['p-wot', 'Full throttle', { rpm: 6000, load: 1 }], ['p-clog', 'Clogged converter, full throttle', { rpm: 6000, load: 1, converter: 'clogged' }], ['p-wide', 'Wide pipe, straight-through', { rpm: 6000, load: 1, dia: 70, muffler: 'straight' }]], (vals) => {
    Object.assign(st, { rpm: 3000, load: 0.5, dia: 55, muffler: 'stock', converter: 'clean' }, vals); sR.set(st.rpm, true); sL.set(Math.round(st.load * 100), true); sD.set(st.dia, true); render();
  });
  const controls = document.createElement('div'); controls.className = 'controls'; controls.append(row, sR.el, sL.el, sD.el, gM.g, gC.g);
  const ro = readoutBox(), msg = messageBox('flow-msg'), panelEl = document.createElement('div'), panel = mountPartsPanel(panelEl, PARTS);
  host.append(controls, ro.el, msg, panelEl);
  let last = '';
  function render() {
    const r = P.backPressureKpa({ displacementL: DISPLACEMENT, rpm: st.rpm, load: st.load, diameterMm: st.dia, muffler: st.muffler, converter: st.converter }), loss = P.powerLossPct(r.kpa), db = P.exhaustNoiseDb(st.rpm, st.load, st.muffler);
    const heat = Math.min(1, Math.max(0, (r.tempC - 250) / 600)), pw = 8 + (st.dia - 40) / 36 * 14, y = 150;
    const kids = [lbl(320, 18, 'Exhaust system', 'middle', 13)];
    kids.push(el('rect', { x: 20, y: 105, width: 70, height: 90, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(55, 155, 'Engine', 'middle', 12));
    kids.push(el('path', { d: `M90 125 L120 ${y} M90 150 L120 ${y} M90 175 L120 ${y}`, stroke: 'var(--text)', 'stroke-width': 4, fill: 'none' }));
    const pipe = (x1, x2) => el('line', { x1, y1: y, x2, y2: y, stroke: 'var(--text)', 'stroke-width': pw + 6, 'stroke-linecap': 'butt' });
    const glow = (x1, x2) => el('line', { x1, y1: y, x2, y2: y, stroke: 'var(--bad)', 'stroke-opacity': 0.15 + 0.85 * heat, 'stroke-width': pw, 'stroke-linecap': 'butt' });
    kids.push(pipe(120, 600), glow(120, 600));
    const part = (id, g) => { panel.bind(g, id); kids.push(g); };
    part('manifold', el('g', {}, [el('rect', { x: 94, y: 112, width: 30, height: 76, rx: 10, fill: 'var(--surface-2)', 'fill-opacity': 0.4, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(109, 208, 'Manifold', 'middle', 11)]));
    part('o2front', el('g', {}, [el('rect', { x: 146, y: y - pw / 2 - 40, width: 26, height: 30, rx: 5, fill: 'var(--surface-2)', stroke: 'var(--accent)', 'stroke-width': 3 }), el('line', { x1: 159, y1: y - pw / 2 - 10, x2: 159, y2: y - pw / 2 + 2, stroke: 'var(--accent)', 'stroke-width': 3 }), lbl(159, y - pw / 2 - 46, 'O₂ front', 'middle', 11)]));
    const cc = st.converter === 'removed' ? 'var(--surface)' : st.converter === 'clogged' ? 'var(--oil)' : 'var(--surface-2)';
    part('cat', el('g', {}, [el('rect', { x: 210, y: y - 34, width: 110, height: 68, rx: 20, fill: cc, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': st.converter === 'removed' ? '6 5' : null }), lbl(265, y + 4, st.converter === 'removed' ? 'Removed' : 'Converter', 'middle', 12, true), lbl(265, y + 54, st.converter === 'clogged' ? 'clogged' : '', 'middle', 11, false, 'var(--bad)')]));
    part('o2rear', el('g', {}, [el('rect', { x: 340, y: y - pw / 2 - 40, width: 26, height: 30, rx: 5, fill: 'var(--surface-2)', stroke: 'var(--accent)', 'stroke-width': 3 }), el('line', { x1: 353, y1: y - pw / 2 - 10, x2: 353, y2: y - pw / 2 + 2, stroke: 'var(--accent)', 'stroke-width': 3 }), lbl(353, y - pw / 2 - 46, 'O₂ rear', 'middle', 11)]));
    const mw = st.muffler === 'straight' ? 100 : st.muffler === 'sport' ? 120 : 140, mh = st.muffler === 'straight' ? 44 : 64;
    part('muffler', el('g', {}, [el('rect', { x: 400, y: y - mh / 2, width: mw, height: mh, rx: 16, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(400 + mw / 2, y + 4, 'Muffler', 'middle', 12), lbl(400 + mw / 2, y + mh / 2 + 16, P.MUFFLERS[st.muffler].name, 'middle', 11, false)]));
    kids.push(lbl(610, y + 4, '→', 'end', 16));
    // back pressure gauge
    const gx = 60, gy = 250, gw = 520, max = 120, bw = Math.min(gw, (r.kpa / max) * gw), c = r.kpa < 30 ? 'var(--good)' : r.kpa < 60 ? 'var(--oil)' : 'var(--bad)';
    kids.push(lbl(gx, gy - 12, 'Back pressure', 'start', 12), el('rect', { x: gx, y: gy, width: gw, height: 18, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x: gx, y: gy, width: bw, height: 18, fill: c, 'fill-opacity': 0.85 }), lbl(gx + gw, gy - 12, `${r.kpa.toFixed(0)} kPa`, 'end', 12), lbl(gx, gy + 34, '0 kPa', 'start', 11, false), lbl(gx + gw, gy + 34, `${max} kPa`, 'end', 11, false));
    svg.replaceChildren(...kids);
    gM.mark(st.muffler); gC.mark(st.converter);
    ro.set([['flow', 'Exhaust gas flow', `${(r.flowM3s * 1000).toFixed(0)} L/s`], ['speed', 'Gas speed in the pipe', `${r.velocityMs.toFixed(0)} m/s`], ['bp', 'Back pressure', `${r.kpa.toFixed(0)} kPa`], ['loss', 'Power lost to it', `${loss.toFixed(1)} %`], ['temp', 'Gas temperature', `${Math.round(r.tempC)} °C`], ['noise', 'Noise (limit 74 dB)', `${Math.round(db)} dB`]]);
    const bits = [`At ${st.rpm} rpm and ${Math.round(st.load * 100)} percent load a ${DISPLACEMENT.toFixed(1)} litre engine pushes about ${(r.flowM3s * 1000).toFixed(0)} litres of hot gas every second through a ${st.dia} mm pipe at ${r.velocityMs.toFixed(0)} m/s. The back pressure is ${r.kpa.toFixed(0)} kPa, which costs about ${loss.toFixed(1)} percent of the power.`];
    if (st.converter === 'clogged') bits.push('The clogged converter is a large restriction: the back pressure and the power loss shoot up.');
    if (st.converter === 'removed') bits.push('Removing the converter is illegal on the road and lets the harmful gases out unchanged.');
    if (db > P.NOISE_LIMIT_DB) bits.push(`The noise is above the ${P.NOISE_LIMIT_DB} dB legal limit for road use.`);
    if (r.kpa > 60) bits.push('This back pressure is far too high. The engine will lose power and run hot.');
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    const key = `${r.kpa > 60}|${db > P.NOISE_LIMIT_DB}|${st.converter}`; if (key !== last) { last = key; announce(`Back pressure ${r.kpa.toFixed(0)} kilopascals, ${loss.toFixed(1)} percent power lost`); }
    onUpdate && onUpdate({ ...st, ...r, loss, db });
  }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); }); sL.el.addEventListener('change', (e) => { st.load = e.detail.value / 100; render(); }); sD.el.addEventListener('change', (e) => { st.dia = e.detail.value; render(); });
  render();
}
