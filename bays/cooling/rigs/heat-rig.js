// Station 1 rig: where the fuel energy goes, and what happens when cooling stops.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const BAR_X = 40, BAR_W = 560, KW_MAX = 150, T_MIN = 20, T_MAX = 140, TIME_LAPSE = 6;
const PARTS = [
  ['shaft', 'Moves the car', 'var(--accent)'], ['coolant', 'Into the coolant', 'var(--pressure)'],
  ['exhaust', 'Out the exhaust', 'var(--idle)'], ['other', 'Other losses', 'var(--oil)'],
];
const tx = (t) => BAR_X + ((t - T_MIN) / (T_MAX - T_MIN)) * BAR_W;

export function mountHeatRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': 'A bar showing how fuel energy is split between useful motion, coolant, exhaust and other losses, and a thermometer showing coolant temperature.' });
  host.append(svg);
  const st = { load: 0.5, rpm: 3000, cooling: true, temp: 90 };
  const barG = el('g'), legendG = el('g');
  const therm = el('rect', { x: BAR_X, y: 215, height: 28, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 0 });
  const thermBox = el('rect', { x: BAR_X, y: 215, width: BAR_W, height: 28, fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 });
  const ticks = [[90, 'normal 90', 'middle'], [110, 'warning 110', 'end'], [120, 'boils 120', 'start']].map(([t, l, a]) => el('g', {}, [
    el('line', { x1: tx(t), x2: tx(t), y1: 208, y2: 250, stroke: 'var(--text)', 'stroke-width': 2, 'stroke-dasharray': t === 90 ? 'none' : '4 3' }),
    el('text', { x: tx(t), y: 264, 'font-size': 11, 'text-anchor': a }, [l])]));
  const tempText = el('text', { x: BAR_X, y: 200, 'font-size': 14, 'font-weight': 700 });
  svg.append(el('text', { x: BAR_X, y: 28, 'font-size': 14, 'font-weight': 700 }, ['Where the fuel energy goes (bar length = fuel burned per second)']), barG, legendG,
    tempText, therm, thermBox, ...ticks);

  const controls = document.createElement('div'); controls.className = 'controls';
  const sLoad = createSlider({ label: 'Engine load', min: 0, max: 100, step: 5, value: st.load * 100, unit: '%', valueText: (v) => `${v} percent load` });
  const sRpm = createSlider({ label: 'Engine speed', min: 800, max: 6000, step: 100, value: st.rpm, unit: 'rpm' });
  sLoad.el.id = 'sl-load'; sRpm.el.id = 'sl-rpm';
  const off = document.createElement('button'); off.type = 'button'; off.className = 'btn'; off.id = 'cool-btn'; off.textContent = 'Switch the cooling system OFF';
  controls.append(sLoad.el, sRpm.el, off);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['fuel', 'Fuel energy burned'], ['heat', 'Heat into the coolant'], ['t', 'Time to boil with no cooling']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);

  let split = {};
  function render() {
    const fuel = P.fuelPowerKw(st.load, st.rpm);
    split = P.energySplit(fuel);
    barG.replaceChildren(); legendG.replaceChildren();
    let x = BAR_X;
    PARTS.forEach(([k, label, color], i) => {
      const w = (split[k] / KW_MAX) * BAR_W;
      barG.append(el('rect', { x, y: 40, width: Math.max(0, w), height: 46, fill: color, 'fill-opacity': 0.85, stroke: 'var(--text)', 'stroke-width': 2 }));
      if (w > 40) barG.append(el('text', { x: x + w / 2, y: 68, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#fff' }, [`${split[k].toFixed(0)} kW`]));
      const lx = BAR_X + (i % 2) * 280, ly = 112 + Math.floor(i / 2) * 26;
      legendG.append(el('rect', { x: lx, y: ly - 12, width: 16, height: 16, fill: color, stroke: 'var(--text)', 'stroke-width': 1.5 }),
        el('text', { x: lx + 24, y: ly + 1, 'font-size': 13 }, [`${label}: ${split[k].toFixed(0)} kW (${Math.round(P.SPLIT[k] * 100)}%)`]));
      x += w;
    });
    barG.querySelectorAll('text').forEach((t) => { t.style.fill = '#fff'; });
    drawTemp();
    $('fuel').textContent = `${fuel.toFixed(0)} kW`; $('heat').textContent = `${split.coolant.toFixed(0)} kW`;
    const t = P.timeToHeat(split.coolant, 90, 120);
    $('t').textContent = `${t.toFixed(0)} s`;
    msg.textContent = st.cooling
      ? `About a third of the fuel energy (${split.coolant.toFixed(0)} kW) ends up in the coolant. The cooling system carries it to the radiator and into the air, which keeps the engine near 90 °C.`
      : `Cooling is off: ${split.coolant.toFixed(0)} kW of heat keeps going into the coolant with nowhere to go. In real time it would reach boiling in about ${t.toFixed(0)} seconds (the animation is sped up ${TIME_LAPSE}×).`;
    onUpdate && onUpdate({ ...st, fuel, split, t });
  }
  function drawTemp() {
    const T = Math.min(T_MAX, st.temp);
    therm.setAttribute('x', BAR_X); therm.setAttribute('width', Math.max(0, tx(T) - BAR_X));
    tempText.textContent = `Coolant temperature: ${st.temp.toFixed(0)} °C${st.temp >= 120 ? ' — BOILING OVER!' : st.temp >= 110 ? ' — overheating' : ''}`;
  }
  for (const [s, k, f] of [[sLoad, 'load', 0.01], [sRpm, 'rpm', 1]]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value * f; render(); });
  off.addEventListener('click', () => {
    st.cooling = !st.cooling;
    off.textContent = st.cooling ? 'Switch the cooling system OFF' : 'Switch the cooling system back ON';
    announce(st.cooling ? 'Cooling system on.' : 'Cooling system off. Coolant temperature will climb.'); render();
  });
  let warned = false;
  createMotor((dt) => {
    if (st.cooling) st.temp += (90 - st.temp) * Math.min(1, dt * 1.5);
    else st.temp = Math.min(T_MAX, st.temp + (split.coolant / 30) * dt * TIME_LAPSE);
    if (st.temp >= 110 && !warned) { warned = true; announce('Overheating.'); } else if (st.temp < 100) warned = false;
    drawTemp();
  }, { host, label: 'animation' });
  render();
}
