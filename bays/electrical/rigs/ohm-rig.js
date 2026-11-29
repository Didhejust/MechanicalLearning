// Station 1 rig: Ohm's law with an electric loop and a matching water-pipe picture.
import { el, flowingPath } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import * as P from './physics.js';

const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };

export function mountOhmRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': "A battery pushing current through a lamp, with a matching picture of a water tank pushing water through a pipe. Voltage is like water pressure, resistance is like a narrow pipe and current is like the flow." });
  host.append(svg);
  const st = { v: 12, r: 6 };
  // electric loop
  const loop = el('path', { d: 'M80 62 V36 H500 V66 M500 124 V156 H80 V130', fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  const loopFlow = flowingPath(loop, { dash: '0.1 16' });
  const glow = el('circle', { cx: 500, cy: 95, r: 44, fill: 'var(--oil)', 'fill-opacity': 0 });
  const lamp = el('circle', { cx: 500, cy: 95, r: 28, fill: 'var(--surface)', ...stroke });
  const batt = el('g', {}, [el('rect', { x: 55, y: 62, width: 50, height: 68, rx: 4, fill: 'var(--surface-2)', ...stroke }), el('text', { x: 80, y: 85, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['+']), el('text', { x: 80, y: 120, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['−'])]);
  const battLbl = el('text', { x: 125, y: 100, 'font-size': 14, 'font-weight': 700 });
  const lampLbl = el('text', { x: 542, y: 100, 'text-anchor': 'start', 'font-size': 13, 'font-weight': 700 });
  svg.append(glow, loop, lamp, el('path', { d: 'M482 105 l9 -20 l9 20 l9 -20 l9 20', fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 }), batt, battLbl, lampLbl,
    el('text', { x: 300, y: 28, 'text-anchor': 'middle', 'font-size': 12 }, ['Electric circuit: the dots are the current']));
  // water analogy
  const tankWater = el('rect', { x: 62, width: 76, fill: 'var(--return)', 'fill-opacity': 0.6 });
  const pipe = el('polygon', { fill: 'var(--return)', 'fill-opacity': 0.45, ...stroke });
  const pipePath = el('path', { d: 'M138 285 H520', fill: 'none', stroke: 'var(--return)', 'stroke-width': 5, 'stroke-linecap': 'round' });
  const pipeFlow = flowingPath(pipePath, { dash: '0.1 16' });
  svg.append(el('text', { x: 300, y: 196, 'text-anchor': 'middle', 'font-size': 12 }, ['Water picture: pressure pushes water through a pipe']),
    el('rect', { x: 60, y: 205, width: 80, height: 120, fill: 'none', ...stroke }), tankWater, pipe, pipePath,
    el('text', { x: 100, y: 337, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, ['Tank = voltage']),
    el('text', { x: 330, y: 337, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, ['Narrow pipe = resistance']),
    el('text', { x: 520, y: 337, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, ['Flow = current']));

  const controls = document.createElement('div'); controls.className = 'controls';
  const sV = createSlider({ label: 'Battery voltage', min: 1, max: 24, step: 1, value: st.v, unit: 'V' });
  const sR = createSlider({ label: 'Resistance of the lamp', min: 1, max: 100, step: 1, value: st.r, unit: 'Ω', valueText: (v) => `${v} ohms` });
  sV.el.id = 'sl-v'; sR.el.id = 'sl-r';
  controls.append(sV.el, sR.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['i', 'Current'], ['p', 'Power (heat and light)'], ['v', 'Voltage']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);

  function render() {
    const i = P.current(st.v, st.r), p = P.power(st.v, i);
    glow.setAttribute('fill-opacity', Math.min(0.85, p / 150));
    battLbl.textContent = `${st.v} V`; lampLbl.textContent = `${st.r} Ω`;
    const level = 6 + (st.v / 24) * 100;
    tankWater.setAttribute('y', 325 - level); tankWater.setAttribute('height', level);
    const h = 4 + 36 / (1 + st.r / 8), cy = 285;
    pipe.setAttribute('points', `140,${cy - 20} 270,${cy - 20} 300,${cy - h / 2} 360,${cy - h / 2} 390,${cy - 20} 520,${cy - 20} 520,${cy + 20} 390,${cy + 20} 360,${cy + h / 2} 300,${cy + h / 2} 270,${cy + 20} 140,${cy + 20}`);
    const speed = Math.min(220, 12 + 40 * i);
    loopFlow.set(speed); pipeFlow.set(speed);
    $('i').textContent = `${i.toFixed(2)} A`; $('p').textContent = `${p.toFixed(1)} W`; $('v').textContent = `${st.v} V`;
    msg.textContent = i > 15 ? `${i.toFixed(0)} A is a very large current. Real car wiring would need thick cables and a big fuse for this.`
      : `${st.v} V ÷ ${st.r} Ω = ${i.toFixed(2)} A. ${st.r > 30 ? 'A high resistance is a narrow pipe: only a trickle gets through.' : st.v > 15 ? 'High voltage is a tall tank: a big push on the water.' : 'Try raising the voltage or lowering the resistance to see the current grow.'}`;
    onUpdate && onUpdate({ ...st, i, p });
  }
  sV.el.addEventListener('change', (e) => { st.v = e.detail.value; render(); });
  sR.el.addEventListener('change', (e) => { st.r = e.detail.value; render(); });
  const motor = createMotor((dt) => {
    for (const f of [loopFlow, pipeFlow]) { f.setAnimate(!motor.reduced); f.tick(dt); }
  }, { host, label: 'animation' });
  render();
}
