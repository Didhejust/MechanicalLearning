// Station 1 rig: the refrigeration loop. Refrigerant is squeezed, cooled, expanded and boiled, carrying heat out of the cabin.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
export function mountCycleRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 400', role: 'group', 'aria-label': 'The air conditioning loop. The compressor sends hot high-pressure gas down to the condenser, which turns it into a liquid. The liquid squirts through the expansion valve and becomes a cold mist, which boils in the evaporator behind the dashboard and returns to the compressor as cool gas.' });
  host.append(svg);
  const st = { ambient: 30, speed: 60, fan: true, comp: true, off: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sA = createSlider({ label: 'Outside air temperature', min: 10, max: 45, step: 1, value: st.ambient, unit: '°C' });
  const sV = createSlider({ label: 'Vehicle speed (air through the condenser)', min: 0, max: 120, step: 5, value: st.speed, unit: 'km/h' });
  sA.el.id = 'sl-ambient'; sV.el.id = 'sl-speed';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, t, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = t; b.addEventListener('click', fn); row.append(b); return b; };
  const bFan = mk('fan', 'Condenser fan on', () => { st.fan = !st.fan; render(); });
  const bComp = mk('comp', 'A/C compressor on', () => { st.comp = !st.comp; render(); });
  const animHost = document.createElement('div'); row.append(animHost);
  controls.append(sA.el, sV.el, row);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['low', 'Low-side pressure'], ['high', 'High-side pressure'], ['evap', 'Evaporator temperature'], ['cond', 'Condenser temperature'], ['cop', 'Cooling per unit of compressor power'], ['state', 'State']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'cycle-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const hint = document.createElement('p'); hint.style.cssText = 'margin:.3rem 0;font-size:.9rem'; hint.textContent = 'Click or tab to a part of the loop to learn about it.';
  host.append(controls, ro, msg, hint, panelEl);

  let lastState = '';
  function render() {
    const c = P.cycle({ ambientC: st.ambient, speedKmh: st.speed, fanOn: st.fan, compressorOn: st.comp }), running = c.on;
    const HOT = 'var(--bad)', WARM = 'var(--pressure)', COLD = 'var(--accent)', COOL = 'var(--return)';
    const colors = running ? { gas: HOT, liquid: WARM, mist: COLD, cool: COOL } : { gas: 'var(--text-soft)', liquid: 'var(--text-soft)', mist: 'var(--text-soft)', cool: 'var(--text-soft)' };
    const pipe = (d, color) => [el('path', { d, fill: 'none', stroke: color, 'stroke-width': 11, 'stroke-linejoin': 'round' }), el('path', { d, fill: 'none', stroke: 'var(--surface)', 'stroke-width': 3, 'stroke-dasharray': '10 10', 'stroke-dashoffset': running ? -st.off : 0 })];
    const box = (x, y, w, h, name, sub, fill) => el('g', {}, [el('rect', { x, y, width: w, height: h, rx: 10, fill: fill || 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x + w / 2, y + h / 2 - 2, name, 'middle', 14), lbl(x + w / 2, y + h / 2 + 16, sub, 'middle', 11, false)]);
    const kids = [];
    kids.push(el('rect', { x: 330, y: 8, width: 304, height: 384, rx: 14, fill: 'var(--bad)', 'fill-opacity': running ? 0.08 : 0.02, stroke: 'var(--text-soft)', 'stroke-dasharray': '6 5' }), lbl(482, 24, 'HIGH SIDE: hot, high pressure', 'middle', 12),
      el('rect', { x: 8, y: 8, width: 304, height: 384, rx: 14, fill: 'var(--accent)', 'fill-opacity': running ? 0.08 : 0.02, stroke: 'var(--text-soft)', 'stroke-dasharray': '6 5' }), lbl(160, 24, 'LOW SIDE: cold, low pressure', 'middle', 12));
    kids.push(...pipe('M540 86 V258', colors.gas), ...pipe('M480 288 H160', colors.liquid), ...pipe('M100 258 V90', colors.mist), ...pipe('M160 58 H480', colors.cool));
    const evap = box(40, 36, 120, 56, 'Evaporator', 'behind the dash', 'var(--return)');
    const comp = box(480, 36, 120, 56, 'Compressor', st.comp && running ? 'running' : st.comp ? 'cut out' : 'off', st.comp && running ? 'var(--good)' : 'var(--surface-2)');
    const cond = box(480, 258, 120, 60, 'Condenser', `airflow ${Math.round(c.airflow * 100)}%`, 'var(--pressure)');
    const valve = box(40, 262, 120, 52, 'Expansion valve', 'pressure drops', 'var(--surface-2)');
    kids.push(evap, comp, cond, valve);
    // state labels along the pipes
    const state = (x, y, t1, t2) => [lbl(x, y, t1, 'middle', 12), lbl(x, y + 15, t2, 'middle', 11, false)];
    kids.push(...state(540, 150, 'hot gas', `${Math.round(c.hotGasC)} °C`), ...state(320, 316, 'warm liquid', `${Math.round(c.liquidC)} °C`), ...state(100, 160, 'cold mist', `${Math.round(c.mistC)} °C`), ...state(320, 48, 'cool gas', `${Math.round(c.coolGasC)} °C`));
    // heat arrows and gauges
    kids.push(lbl(160, 110, '◀ cabin air is cooled here', 'start', 11, false), lbl(540, 342, 'heat leaves here ▶ to outside air', 'middle', 11, false));
    kids.push(el('rect', { x: 190, y: 120, width: 220, height: 120, rx: 10, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(300, 144, 'Gauges (psi)', 'middle', 13), lbl(300, 172, `Low side: ${Math.round(c.lowPsi)} psi`, 'middle', 15), lbl(300, 196, `High side: ${Math.round(c.highPsi)} psi`, 'middle', 15), lbl(300, 222, `boils at ${Math.round(c.evapC)} °C · condenses at ${Math.round(c.condC)} °C`, 'middle', 11, false));
    svg.replaceChildren(...kids);
    panel.bind(comp, 'compressor'); panel.bind(cond, 'condenser'); panel.bind(valve, 'valve'); panel.bind(evap, 'evaporator');
    bFan.setAttribute('aria-pressed', String(st.fan)); bComp.setAttribute('aria-pressed', String(st.comp));
    $('low').textContent = `${Math.round(c.lowPsi)} psi`; $('high').textContent = `${Math.round(c.highPsi)} psi`; $('evap').textContent = running ? `${Math.round(c.evapC)} °C` : `${Math.round(st.ambient)} °C (no cooling)`; $('cond').textContent = `${Math.round(c.condC)} °C`; $('cop').textContent = running ? `${c.cop.toFixed(1)} : 1` : '–';
    const stateText = !st.comp ? 'Compressor off' : c.cutout ? 'HIGH-PRESSURE CUT-OUT' : 'Cooling'; $('state').textContent = stateText;
    const text = !st.comp ? `With the compressor off the refrigerant is not pumped around, so the pressure is the same everywhere (${Math.round(c.lowPsi)} psi) and set by the temperature. There is no cooling.`
      : c.cutout ? `The condenser cannot shed its heat at this temperature and airflow, so the high-side pressure (${Math.round(c.highPsi)} psi) passes the safety limit and a switch turns the compressor off. Turn the fan on or drive faster.`
      : `The compressor raises the pressure so the refrigerant condenses at ${Math.round(c.condC)} °C in the condenser (${Math.round(c.highPsi)} psi). After the valve the pressure is only ${Math.round(c.lowPsi)} psi, so it boils at ${Math.round(c.evapC)} °C and soaks up heat from the cabin air. ${c.airflow < 0.4 ? 'Little air is passing through the condenser, so it runs very hot and the high side climbs.' : 'Good airflow through the condenser keeps the high-side pressure reasonable.'}`;
    if (msg.textContent !== text) msg.textContent = text;
    if (stateText !== lastState) { lastState = stateText; announce(stateText); }
    onUpdate && onUpdate({ ...st, ...c });
  }
  sA.el.addEventListener('change', (e) => { st.ambient = e.detail.value; render(); });
  sV.el.addEventListener('change', (e) => { st.speed = e.detail.value; render(); });
  const motor = createMotor((dt) => { st.off = (st.off + dt * 30) % 20; render(); }, { host: animHost, label: 'animation' });
  if (motor.reduced) motor.pause();
  render();
}
