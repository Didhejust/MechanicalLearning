// Station 1 rig: the same excavator demand on three system types. Shows pump power, useful power, waste heat and oil temperature.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const MODES = ['open', 'closed', 'ls'];
const DESC = {
  open: 'A fixed gear pump always delivers full flow. When the valves are idle the oil just runs back to the tank. When one function works, the spare flow is throttled away at the load pressure, which turns into heat.',
  closed: 'A piston pump with a pressure compensator holds a high set pressure and tilts its swash plate to make only the flow that is asked for. The valves then throttle that high pressure down to what each load needs, which wastes the difference.',
  ls: 'A load-sensing line tells the pump the highest load pressure. The pump holds that plus a small margin and makes only the flow that is asked for. The least pressure is wasted, so the oil stays coolest.',
};
export function mountSystemsRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  let ready = false;
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'group', 'aria-label': 'Left: a pump feeding a control valve, a boom cylinder and a swing motor, with the relief valve and load-sensing line. Select a part for details. Middle: bars for the power the pump makes, the useful power and the wasted power. Right: how the oil temperature rises over an hour for each system.' });
  host.append(svg);
  const st = { mode: 'open', pA: 150, qA: 60, pB: 80, qB: 0, ambient: 25, dirty: false };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sPA = mk('sl-pa', 'Boom: pressure needed', 40, 300, 10, 150, 'bar'), sQA = mk('sl-qa', 'Boom: flow wanted', 0, 150, 5, 60, 'L/min'), sPB = mk('sl-pb', 'Swing: pressure needed', 20, 250, 10, 80, 'bar'), sQB = mk('sl-qb', 'Swing: flow wanted', 0, 100, 5, 0, 'L/min'), sAm = mk('sl-amb', 'Air temperature', 15, 45, 1, 25, '°C');
  const dirtyBtn = document.createElement('button'); dirtyBtn.type = 'button'; dirtyBtn.className = 'toggle'; dirtyBtn.id = 'dirty'; dirtyBtn.textContent = 'Oil cooler clogged with dirt'; dirtyBtn.addEventListener('click', () => { st.dirty = !st.dirty; render(); });
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { pA: 150, qA: 60, pB: 80, qB: 0, ambient: 25, dirty: false }, vals); sPA.set(st.pA, true); sQA.set(st.qA, true); sPB.set(st.pB, true); sQB.set(st.qB, true); sAm.set(st.ambient, true); render(); }); row.append(b); };
  preset('p-fine', 'Feathering the boom (light work)', { qA: 40, pA: 120 }); preset('p-idle', 'Waiting between passes', { qA: 0, qB: 0 }); preset('p-dig', 'Digging and swinging', { pA: 250, qA: 80, pB: 120, qB: 50 }); preset('p-hot', 'Hot day, dirty cooler', { pA: 150, qA: 40, ambient: 40, dirty: true });
  controls.append(row, sPA.el, sQA.el, sPB.el, sQB.el, sAm.el, dirtyBtn);
  host.append(controls);
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const descs = MODES.map((m) => { const d = document.createElement('p'); d.textContent = DESC[m]; return d; });
  const tabs = mountTabs(host, { label: 'System type', tabs: MODES.map((m, i) => ({ id: m, label: P.SYSTEMS[m], root: descs[i] })), onChange: (i, id) => { st.mode = id; if (ready) render(); } });
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['pump', 'Pump pressure and flow'], ['hyd', 'Pump power'], ['use', 'Useful power'], ['waste', 'Wasted as heat'], ['eff', 'Efficiency'], ['temp', 'Oil after an hour']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'sys-msg';
  host.append(ro, msg, panelEl);
  let lastHot = false;
  const run = (mode) => P.systemModes({ loads: [{ p: st.pA, q: st.qA }, { p: st.pB, q: st.qB }], mode });
  const temp = (r, m) => P.oilTempC({ heatKw: r.heatKw, minutes: m, ambientC: st.ambient, coolKwPerK: st.dirty ? 0.45 : 0.9 });
  function render() {
    const rs = Object.fromEntries(MODES.map((m) => [m, run(m)])), r = rs[st.mode], kids = [];
    // block diagram
    kids.push(lbl(110, 16, 'Circuit', 'middle', 13));
    const bind = (g, id) => { panel.bind(g, id); return g; };
    const pumpId = st.mode === 'open' ? 'gear-pump' : 'piston-pump';
    kids.push(bind(el('g', {}, [el('circle', { cx: 50, cy: 120, r: 28, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(50, 125, 'Pump', 'middle', 12), lbl(50, 164, st.mode === 'open' ? 'fixed gear' : 'piston, swash plate', 'middle', 10, false)]), pumpId));
    kids.push(el('path', { d: 'M78 120 H130', stroke: 'var(--pressure)', 'stroke-width': 5 }), bind(el('g', {}, [el('rect', { x: 130, y: 95, width: 70, height: 50, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(165, 124, 'Valve', 'middle', 12)]), 'valve'));
    kids.push(el('path', { d: 'M200 108 H240', stroke: 'var(--pressure)', 'stroke-width': 4 }), el('path', { d: 'M200 132 H240', stroke: 'var(--pressure)', 'stroke-width': 4 }), bind(el('g', {}, [el('rect', { x: 240, y: 94, width: 56, height: 24, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(268, 110, 'Boom', 'middle', 11)]), 'cylinder'), bind(el('g', {}, [el('circle', { cx: 268, cy: 146, r: 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(268, 150, 'M', 'middle', 11)]), 'motor'), lbl(268, 172, 'Swing motor', 'middle', 10, false));
    kids.push(bind(el('g', {}, [el('rect', { x: 100, y: 38, width: 40, height: 28, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(120, 56, 'Relief', 'middle', 10)]), 'relief'), el('path', { d: 'M104 120 V66', stroke: 'var(--pressure)', 'stroke-width': 3 }));
    if (st.mode !== 'open') kids.push(bind(el('g', {}, [el('rect', { x: 20, y: 180, width: 60, height: 26, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--accent)', 'stroke-width': 3 }), lbl(50, 197, st.mode === 'ls' ? 'LS control' : 'Compensator', 'middle', 10)]), 'compensator'), el('path', { d: 'M50 148 V180', stroke: 'var(--accent)', 'stroke-width': 3 }));
    if (st.mode === 'ls') kids.push(el('path', { d: 'M165 145 V220 H50 V206', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }), lbl(110, 236, 'load-sense signal: highest load pressure', 'middle', 10, false, 'var(--accent)'));
    kids.push(lbl(110, 270, `Pump: ${Math.round(r.pumpBar)} bar, ${Math.round(r.pumpLpm)} L/min`, 'middle', 12), lbl(110, 290, st.mode === 'open' ? `${Math.round(Math.max(0, r.pumpLpm - r.deliveredLpm))} L/min runs back to tank` : r.starved ? 'The pump cannot keep up: functions slow down' : 'Flow follows what the operator asks for', 'middle', 11, false));
    // power bars
    const bx = 350, by = 270, bh = 190, maxKw = Math.max(...MODES.map((m) => rs[m].hydKw), 5), sc = bh / maxKw;
    kids.push(lbl(bx + 40, 30, 'Pump power', 'middle', 13));
    const bar = (x, kw, kwUse, label) => [el('rect', { x, y: by - kw * sc, width: 28, height: kw * sc, fill: 'var(--bad)', 'fill-opacity': 0.55, stroke: 'var(--text)' }), el('rect', { x, y: by - kwUse * sc, width: 28, height: kwUse * sc, fill: 'var(--good)', 'fill-opacity': 0.8 }), lbl(x + 14, by + 14, label, 'middle', 10), lbl(x + 14, by - kw * sc - 5, `${kw.toFixed(0)}`, 'middle', 11)];
    MODES.forEach((m, i) => kids.push(...bar(bx + i * 38, rs[m].hydKw, rs[m].usefulKw, m === 'ls' ? 'LS' : m === 'open' ? 'Open' : 'Closed')));
    kids.push(lbl(bx + 55, by + 34, 'kW: green useful, red wasted', 'middle', 10, false));
    // temperature trend
    const tx0 = 490, tx1 = 625, ty0 = 270, ty1 = 60, tmax = 110, sx = (m) => tx0 + (m / 60) * (tx1 - tx0), sy = (t) => ty0 - ((t - 15) / (tmax - 15)) * (ty0 - ty1);
    kids.push(lbl((tx0 + tx1) / 2, 30, 'Oil temperature', 'middle', 13), el('line', { x1: tx0, y1: ty0, x2: tx1, y2: ty0, stroke: 'var(--text)' }), el('line', { x1: tx0, y1: ty0, x2: tx0, y2: ty1, stroke: 'var(--text)' }), el('line', { x1: tx0, y1: sy(P.OIL_LIMIT_C), x2: tx1, y2: sy(P.OIL_LIMIT_C), stroke: 'var(--bad)', 'stroke-dasharray': '5 4', 'stroke-width': 2 }), lbl(tx1, sy(P.OIL_LIMIT_C) - 4, `${P.OIL_LIMIT_C} °C`, 'end', 10, true, 'var(--bad)'), lbl(tx0, ty0 + 14, '0', 'middle', 10, false), lbl(tx1, ty0 + 14, '60 min', 'end', 10, false));
    MODES.forEach((m) => { let d = ''; for (let t = 0; t <= 60; t += 3) d += `${d ? 'L' : 'M'}${sx(t).toFixed(1)} ${sy(temp(rs[m], t)).toFixed(1)}`; kids.push(el('path', { d, fill: 'none', stroke: m === st.mode ? 'var(--accent)' : 'var(--border)', 'stroke-width': m === st.mode ? 4 : 2 })); });
    svg.replaceChildren(...kids);
    dirtyBtn.setAttribute('aria-pressed', String(st.dirty));
    const t60 = temp(r, 60);
    $('pump').textContent = `${Math.round(r.pumpBar)} bar, ${Math.round(r.pumpLpm)} L/min`; $('hyd').textContent = `${r.hydKw.toFixed(1)} kW`; $('use').textContent = `${r.usefulKw.toFixed(1)} kW`; $('waste').textContent = `${r.wastedKw.toFixed(1)} kW`; $('eff').textContent = `${Math.round(r.efficiencyPct)}%`; $('temp').textContent = `${Math.round(t60)} °C`;
    const bits = [DESC[st.mode], `Here the useful power is ${r.usefulKw.toFixed(1)} kW and ${r.wastedKw.toFixed(1)} kW is wasted as heat.`];
    if (rs.ls.wastedKw < r.wastedKw - 0.1) bits.push(`Load sensing would waste only ${rs.ls.wastedKw.toFixed(1)} kW for the same work.`);
    if (r.starved) bits.push('The demand is more than the pump can deliver, so the functions run slower than the operator asks.');
    if (t60 > P.OIL_LIMIT_C) bits.push(`The oil would reach ${Math.round(t60)} °C, above ${P.OIL_LIMIT_C} °C: it ages fast and seals suffer.`);
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    const hot = t60 > P.OIL_LIMIT_C; if (hot !== lastHot) { lastHot = hot; announce(hot ? 'The oil gets too hot' : 'The oil stays within its limit'); }
    onUpdate && onUpdate({ ...st, rs, r, t60 });
  }
  for (const [s, k] of [[sPA, 'pA'], [sQA, 'qA'], [sPB, 'pB'], [sQB, 'qB'], [sAm, 'ambient']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  ready = true; render();
}
