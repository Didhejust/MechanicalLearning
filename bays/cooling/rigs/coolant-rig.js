// Station 3 rig: antifreeze mix and pressure cap set the freezing and boiling points.
import { getUnits } from '../../../toolbox/tools/units.js';
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const T_TOP = 140, T_BOT = -60, Y0 = 22, Y1 = 300, X0 = 130, W = 44;
const ty = (t) => Y0 + ((T_TOP - Math.min(T_TOP, Math.max(T_BOT, t))) / (T_TOP - T_BOT)) * (Y1 - Y0);
const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };

export function mountCoolantRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'A thermometer scale showing the temperature range where the coolant stays liquid. Below the freezing point it is frozen; above the boiling point it boils.' });
  host.append(svg);
  const st = { pct: 50, cap: 1.0, temp: 90 };
  const bands = el('g'), marks = el('g');
  svg.append(bands, el('rect', { x: X0, y: Y0, width: W, height: Y1 - Y0, fill: 'none', ...stroke }), marks);
  for (let t = T_BOT; t <= T_TOP; t += 20) svg.append(el('line', { x1: X0 - 8, x2: X0, y1: ty(t), y2: ty(t), stroke: 'var(--text)', 'stroke-width': 2 }), el('text', { x: X0 - 12, y: ty(t) + 4, 'font-size': 11, 'text-anchor': 'end' }, [`${t} °C`]));
  const marker = el('g'); svg.append(marker);
  const side = el('g'); svg.append(side);
  // pressure cap icon
  const capG = el('g', { transform: 'translate(430 40)' }, [
    el('rect', { x: 0, y: 40, width: 120, height: 70, rx: 6, fill: 'var(--surface-2)', ...stroke }),
    el('rect', { x: 20, y: 18, width: 80, height: 22, rx: 6, fill: 'var(--surface)', ...stroke }),
    el('path', { d: 'M60 40 l-10 8 l20 8 l-20 8 l20 8 l-10 8', fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 }),
    el('text', { x: 60, y: 8, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 13 }, ['Pressure cap']),
    el('text', { x: 60, y: 130, 'text-anchor': 'middle', 'font-size': 12 }, ['Spring valve holds pressure']),
  ]);
  const capNote = el('text', { x: 490, y: 195, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 });
  svg.append(capG, capNote);

  const controls = document.createElement('div'); controls.className = 'controls';
  const sPct = createSlider({ label: 'Antifreeze in the mix', min: 0, max: 70, step: 5, value: st.pct, unit: '%', valueText: (v) => `${v} percent antifreeze` });
  const sCap = createSlider({ label: 'Pressure cap rating', min: 0, max: 1.6, step: 0.1, value: st.cap, unit: 'bar', format: (v) => v.toFixed(1), valueText: (v) => `${v.toFixed(1)} bar, about ${Math.round(P.barToPsi(v))} psi` });
  const sT = createSlider({ label: 'Coolant temperature', min: -40, max: 140, step: 5, value: st.temp, unit: '°C', valueText: (v) => `${v} degrees Celsius` });
  sPct.el.id = 'sl-pct'; sCap.el.id = 'sl-cap'; sT.el.id = 'sl-temp';
  controls.append(sPct.el, sCap.el, sT.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['fz', 'Freezes at'], ['bp', 'Boils at'], ['ph', 'Right now']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'phase-msg';
  host.append(controls, readouts, msg);

  let lastPhase = '';
  function render() {
    const fz = P.freezingPointC(st.pct), bp = P.boilingPointC(P.barGaugeToAbs(st.cap), st.pct);
    const bpWater = P.boilingPointC(1.013, 0);
    bands.replaceChildren(
      el('rect', { x: X0, y: ty(fz), width: W, height: Y1 - ty(fz), fill: 'var(--return)', 'fill-opacity': 0.55 }),
      el('rect', { x: X0, y: ty(bp), width: W, height: ty(fz) - ty(bp), fill: 'var(--good)', 'fill-opacity': 0.3 }),
      el('rect', { x: X0, y: Y0, width: W, height: ty(bp) - Y0, fill: 'var(--pressure)', 'fill-opacity': 0.5 }));
    marks.replaceChildren(
      el('text', { x: X0 + W + 14, y: (Y1 + ty(fz)) / 2 + 4, 'font-size': 13, 'font-weight': 700 }, ['Frozen: the block can crack']),
      el('text', { x: X0 + W + 14, y: (ty(fz) + ty(bp)) / 2 + 4, 'font-size': 13, 'font-weight': 700 }, ['Liquid: safe working range']),
      el('text', { x: X0 + W + 14, y: Math.max(Y0 + 12, ty(bp) / 2 + Y0 / 2 + 4), 'font-size': 13, 'font-weight': 700 }, ['Boiling: steam and overheating']),
      el('line', { x1: X0 - 4, x2: X0 + W + 8, y1: ty(fz), y2: ty(fz), stroke: 'var(--text)', 'stroke-width': 3 }),
      el('line', { x1: X0 - 4, x2: X0 + W + 8, y1: ty(bp), y2: ty(bp), stroke: 'var(--text)', 'stroke-width': 3 }),
      el('line', { x1: X0, x2: X0 + W, y1: ty(bpWater), y2: ty(bpWater), stroke: 'var(--text)', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }),
      el('text', { x: X0 + W + 14, y: ty(bpWater) - 4, 'font-size': 10 }, ['plain water, open: 100 °C']));
    marker.replaceChildren(el('path', { d: `M${X0 - 2} ${ty(st.temp)} l-16 -9 v18 z`, transform: 'translate(18 0)', fill: 'var(--text)' }),
      el('text', { x: X0 - 22, y: ty(st.temp) + 4, 'font-size': 13, 'font-weight': 700, 'text-anchor': 'end' }, [`${st.temp}°C`]));
    capNote.textContent = st.cap === 0 ? 'No pressure: open to the air' : `${st.cap.toFixed(1)} bar${getUnits() === 'imperial' ? '' : ` ≈ ${Math.round(P.barToPsi(st.cap))} psi`}`;
    const phase = P.coolantPhase(st.temp, { antifreezePct: st.pct, capBarGauge: st.cap });
    $('fz').textContent = `${fz.toFixed(0)} °C`; $('bp').textContent = `${bp.toFixed(0)} °C`;
    $('ph').textContent = { frozen: 'Frozen', liquid: 'Liquid', boiling: 'Boiling' }[phase];
    const text = {
      frozen: `At ${st.temp} °C this coolant is frozen. Water expands as it turns to ice, which can crack the engine block and radiator. More antifreeze would protect it down to ${P.freezingPointC(50).toFixed(0)} °C (at 50%).`,
      liquid: st.pct === 0 && st.temp > 80 ? 'Still liquid, but plain water leaves little margin: it boils at only ' + bp.toFixed(0) + ' °C here and offers no freeze protection. Add antifreeze.' : `Liquid and safe. Freezing is ${fz.toFixed(0)} °C and boiling is ${bp.toFixed(0)} °C, so the coolant has a wide safe range.`,
      boiling: `At ${st.temp} °C this coolant is boiling. Steam bubbles carry heat badly and push coolant out. A higher cap pressure or more antifreeze raises the boiling point.`,
    }[phase];
    msg.textContent = text;
    if (phase !== lastPhase) { lastPhase = phase; announce({ frozen: 'Coolant frozen.', liquid: 'Coolant liquid.', boiling: 'Coolant boiling.' }[phase]); }
    onUpdate && onUpdate({ ...st, fz, bp, phase, barAbs: P.barGaugeToAbs(st.cap) });
  }
  for (const [s, k] of [[sPct, 'pct'], [sCap, 'cap'], [sT, 'temp']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
