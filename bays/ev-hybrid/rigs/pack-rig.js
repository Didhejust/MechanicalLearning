// Station 1 rig: battery pack built from cells in series and parallel -> voltage, energy, range, charge time.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const ORANGE = '#d9570a';
export function mountPackRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 456', role: 'group', 'aria-label': 'A battery pack drawn as a grid of cells. Columns are cells in series, rows are cells in parallel. An orange high-voltage cable leaves the pack through a contactor. Bars below compare the pack voltage with a 12 volt car battery and the 60 volt high-voltage limit.' });
  host.append(svg);
  const st = { s: 108, p: 36, speed: 90, charger: 150 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sS = createSlider({ label: 'Cells in series (adds voltage)', min: 60, max: 220, step: 4, value: st.s, valueText: (v) => `${v} cells in series, ${Math.round(v * 3.7)} volts` });
  const sP = createSlider({ label: 'Cells in parallel (adds capacity)', min: 10, max: 100, step: 2, value: st.p, valueText: (v) => `${v} cells in parallel` });
  const sV = createSlider({ label: 'Highway speed', min: 50, max: 130, step: 5, value: st.speed, unit: 'km/h' });
  sS.el.id = 'sl-series'; sP.el.id = 'sl-parallel'; sV.el.id = 'sl-speed';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Charger power'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Charger:'; l0.style.fontWeight = 600; grp.append(l0);
  const cb = {}; for (const [kw, t] of [[7, '7 kW (home)'], [50, '50 kW'], [150, '150 kW'], [250, '250 kW']]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'chg-' + kw; b.textContent = t; b.addEventListener('click', () => { st.charger = kw; render(); }); cb[kw] = b; grp.append(b); }
  controls.append(sS.el, sP.el, sV.el, grp);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['volts', 'Pack voltage'], ['hv', 'Safety class'], ['kwh', 'Energy stored'], ['cells', 'Cells in the pack'], ['mass', 'Pack mass'], ['range', 'Range at this speed'], ['charge', 'Charge 10 to 80%']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'pack-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const hint = document.createElement('p'); hint.style.cssText = 'margin:.3rem 0;font-size:.9rem'; hint.textContent = 'Click or tab to a part of the pack in the diagram to learn about it.';
  host.append(controls, ro, msg, hint, panelEl);

  let lastHv = null;
  function render() {
    const volts = P.packVoltage(st.s), kwh = P.packKwh(st.s, st.p), mass = P.vehicleMassKg(st.s, st.p), wh = P.consumptionWhPerKm({ massKg: mass, speedKmh: st.speed }), range = P.rangeKm(kwh, wh), hv = P.isHighVoltage(volts);
    const cols = Math.min(12, Math.round(st.s / 9)), rows = Math.min(7, Math.max(2, Math.round(st.p / 6)));
    const kids = [];
    const cells = el('g'); for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) cells.append(el('circle', { cx: 60 + c * 26, cy: 85 + r * 26, r: 10, fill: 'var(--accent)', 'fill-opacity': 0.55, stroke: 'var(--text)', 'stroke-width': 2 }));
    const gw = cols * 26;
    kids.push(el('rect', { x: 36, y: 56, width: gw + 36, height: rows * 26 + 50, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), cells,
      lbl(36 + (gw + 36) / 2, 40, `Battery pack: ${st.s} in series × ${st.p} in parallel (not all cells drawn)`, 'middle', 12));
    const bms = el('g', {}, [el('rect', { x: 46, y: 62, width: 56, height: 14, rx: 3, fill: 'var(--good)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(112, 73, 'BMS', 'start', 11)]);
    const cooling = el('g', {}, [el('rect', { x: 46, y: 56 + rows * 26 + 34, width: gw + 16, height: 10, rx: 4, fill: 'var(--return)', 'fill-opacity': 0.7, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(46 + gw + 24, 56 + rows * 26 + 43, 'cooling plate', 'start', 11, false)]);
    const px = 36 + gw + 36, py = 85 + (rows * 26) / 2 - 10;
    const cable = el('path', { d: `M${px} ${py}H${px + 90}`, stroke: ORANGE, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' });
    const cont = el('g', {}, [el('rect', { x: px + 10, y: py - 18, width: 34, height: 36, rx: 4, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(px + 27, py + 4, 'K', 'middle', 13), lbl(px + 27, py + 32, 'contactor', 'middle', 10, false)]);
    kids.push(bms, cooling, cable, cont, lbl(px + 90, py - 14, 'to inverter', 'middle', 11, false), lbl(px + 50, py - 28, hv ? '⚠ HIGH VOLTAGE (orange)' : 'low voltage', 'middle', 11));
    // bars
    const bx = 36, bw = 560, by = 318, vmax = 900, sx = (v) => bx + (v / vmax) * bw;
    kids.push(lbl(bx, by - 8, 'Pack voltage compared with a 12 V car battery', 'start', 12), el('rect', { x: bx, y: by, width: bw, height: 20, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x: bx, y: by, width: sx(volts) - bx, height: 20, fill: hv ? ORANGE : 'var(--accent)', 'fill-opacity': 0.85 }),
      el('line', { x1: sx(12), y1: by - 6, x2: sx(12), y2: by + 26, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(sx(12) + 4, by + 38, '12 V', 'start', 11),
      el('line', { x1: sx(60), y1: by - 6, x2: sx(60), y2: by + 26, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(sx(60) + 4, by + 52, '60 V: high-voltage limit', 'start', 11),
      lbl(sx(volts) + (volts > 700 ? -6 : 6), by + 15, `${Math.round(volts)} V`, volts > 700 ? 'end' : 'start', 13));
    const ry = 414, rmax = 800;
    kids.push(lbl(bx, ry - 8, `Range at ${st.speed} km/h`, 'start', 12), el('rect', { x: bx, y: ry, width: bw, height: 20, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x: bx, y: ry, width: Math.min(1, range / rmax) * bw, height: 20, fill: 'var(--good)', 'fill-opacity': 0.8 }), lbl(bx + Math.min(1, range / rmax) * bw + 6, ry + 15, `${Math.round(range)} km`, 'start', 13));
    svg.replaceChildren(...kids);
    panel.bind(cells, 'cells'); panel.bind(bms, 'bms'); panel.bind(cont, 'contactors'); panel.bind(cable, 'cable'); panel.bind(cooling, 'cooling');
    Object.entries(cb).forEach(([kw, b]) => b.setAttribute('aria-pressed', String(Number(kw) === st.charger)));
    $('volts').textContent = `${Math.round(volts)} V`; $('hv').textContent = hv ? 'HIGH VOLTAGE' : 'Low voltage'; $('kwh').textContent = `${kwh.toFixed(1)} kWh`; $('cells').textContent = P.cellCount(st.s, st.p).toLocaleString(); $('mass').textContent = `${Math.round(P.packMassKg(st.s, st.p))} kg`;
    $('range').textContent = `${Math.round(range)} km`; const ct = P.chargeTimeMin(kwh, st.charger); $('charge').textContent = ct < 90 ? `${Math.round(ct)} min` : `${(ct / 60).toFixed(1)} h`;
    const text = `${st.s} cells in series add up to ${Math.round(volts)} V, and ${st.p} parallel strings give ${(P.packCapacityAh(st.p)).toFixed(0)} Ah, so the pack stores ${kwh.toFixed(1)} kWh. The car weighs ${Math.round(mass)} kg with the pack and uses about ${Math.round(wh)} Wh per km at ${st.speed} km/h, so the range is about ${Math.round(range)} km. ${hv ? 'At this voltage the cables are orange and the system must only be worked on by trained people.' : ''}`;
    if (msg.textContent !== text) msg.textContent = text;
    if (lastHv !== hv) { lastHv = hv; announce(hv ? 'High voltage pack' : 'Low voltage'); }
    onUpdate && onUpdate({ ...st, volts, kwh, mass, wh, range });
  }
  for (const [s, k] of [[sS, 's'], [sP, 'p'], [sV, 'speed']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
