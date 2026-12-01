// Station 1 rig: air-fuel ratio slider with rich / stoichiometric / lean zones, flame and result bars.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const AMIN = 8, AMAX = 22, X0 = 30, X1 = 610;
const ax = (a) => X0 + ((a - AMIN) / (AMAX - AMIN)) * (X1 - X0);
const ZONE_TEXT = {
  rich: ['Rich', 'Too much fuel for the air. Black smoke, wasted fuel, and unburned fuel leaves the tailpipe. Power is highest a little on the rich side.'],
  stoich: ['Ideal (stoichiometric)', 'Just enough air to burn all the fuel. This is what the engine computer aims for, so the catalytic converter can clean the exhaust.'],
  lean: ['Lean', 'Extra air. Fuel economy can improve, but the flame burns hotter (more NOx) and, if it gets too lean, the engine hesitates and misfires.'],
  misfire: ['Misfire', 'The mixture is too rich or too lean to light reliably. The engine stumbles or stalls.'],
};

export function mountAfrRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'A scale of air-fuel ratio from 8 to 22 to 1 with rich, ideal and lean zones, a flame, and bars for power, economy and emissions.' });
  host.append(svg);
  const st = { afr: 14.7 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sA = createSlider({ label: 'Air-fuel ratio (parts of air per 1 part fuel)', min: AMIN, max: AMAX, step: 0.1, value: st.afr, unit: ': 1', format: (v) => v.toFixed(1),
    valueText: (v) => `${v.toFixed(1)} to 1, ${ZONE_TEXT[P.zone(P.lambda(v))][0]}` });
  sA.el.id = 'sl-afr';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  for (const [id, label, v] of [['p-power', 'Best power (12.8)', 12.8], ['p-ideal', 'Ideal (14.7)', 14.7], ['p-econ', 'Best economy (16.2)', 16.2]]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = label; b.addEventListener('click', () => sA.set(v)); row.append(b);
  }
  controls.append(sA.el, row);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['afr', 'Air-fuel ratio'], ['lambda', 'Lambda (1.00 = ideal)'], ['zone', 'Zone']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'afr-msg';
  host.append(controls, readouts, msg);

  let lastZone = '';
  function render() {
    const a = st.afr, l = P.lambda(a), z = P.zone(l), pw = P.relativePower(l), ec = P.relativeEconomy(l), em = P.emissions(l);
    const rx = ax(P.STOICH * 0.97), lx = ax(P.STOICH * 1.03);
    const kids = [
      el('rect', { x: X0, y: 22, width: rx - X0, height: 36, fill: 'var(--pressure)', 'fill-opacity': 0.35, stroke: 'var(--text)' }),
      el('rect', { x: rx, y: 22, width: lx - rx, height: 36, fill: 'var(--good)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 2 }),
      el('rect', { x: lx, y: 22, width: X1 - lx, height: 36, fill: 'var(--return)', 'fill-opacity': 0.35, stroke: 'var(--text)' }),
      el('text', { x: (X0 + rx) / 2, y: 45, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, ['RICH (more fuel)']),
      el('text', { x: (lx + X1) / 2, y: 45, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, ['LEAN (more air)']),
      el('text', { x: ax(P.STOICH), y: 14, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--text)' }, ['14.7 : 1 ideal']),
      el('polygon', { points: `${ax(a)},62 ${ax(a) - 8},84 ${ax(a) + 8},84`, fill: 'var(--text)' }),
      el('text', { x: ax(a) + (a > 19 ? -12 : 12), y: 100, 'text-anchor': a > 19 ? 'end' : 'start', 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, [`${a.toFixed(1)} : 1`]),
    ];
    // flame
    const size = z === 'misfire' ? 0.25 : 0.75 + 0.55 * Math.min(1, pw);
    const colour = z === 'rich' ? 'var(--warn-bg)' : z === 'lean' ? 'var(--surface-2)' : z === 'misfire' ? 'none' : 'var(--return)';
    kids.push(el('g', { transform: `translate(110 290) scale(${size})` }, [
      el('path', { d: 'M0 0 C-50 -10 -55 -70 -20 -110 C-20 -80 0 -75 5 -100 C25 -70 55 -40 45 -10 C40 0 20 5 0 0 Z', fill: colour, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': z === 'lean' ? '6 4' : z === 'misfire' ? '3 6' : '' }),
      el('path', { d: 'M0 -5 C-18 -15 -15 -45 0 -60 C10 -40 22 -25 12 -8 Z', fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 })]));
    kids.push(el('text', { x: 110, y: 318, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, [ZONE_TEXT[z][0]]));
    // bars
    const bars = [['Power', pw, 'var(--accent)'], ['Fuel economy', ec, 'var(--good)'], ['Carbon monoxide (CO)', em.co, 'var(--bad)'], ['Unburned fuel (HC)', em.hc, 'var(--bad)'], ['Nitrogen oxides (NOx)', em.nox, 'var(--bad)']];
    bars.forEach(([name, v, c], i) => {
      const y = 125 + i * 38;
      kids.push(el('text', { x: 220, y: y + 11, 'font-size': 13, fill: 'var(--text)' }, [name]),
        el('rect', { x: 220, y: y + 16, width: 300, height: 12, fill: 'var(--surface-2)', stroke: 'var(--text)' }),
        el('rect', { x: 220, y: y + 16, width: Math.max(0, v) * 300, height: 12, fill: c, 'fill-opacity': i < 2 ? 0.9 : 0.75 }),
        el('text', { x: 528, y: y + 27, 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, [`${Math.round(v * 100)}%`]));
    });
    kids.push(el('text', { x: 220, y: 118, 'font-size': 12, fill: 'var(--text-soft)' }, ['Bars show engine-out amounts, before the converter.']));
    svg.replaceChildren(...kids);
    $('afr').textContent = `${a.toFixed(1)} : 1`; $('lambda').textContent = l.toFixed(2); $('zone').textContent = ZONE_TEXT[z][0];
    msg.textContent = ZONE_TEXT[z][1];
    if (z !== lastZone) { lastZone = z; announce(`${ZONE_TEXT[z][0]} mixture`); }
    onUpdate && onUpdate({ afr: a, lambda: l, zone: z, pw, ec, em });
  }
  sA.el.addEventListener('change', (e) => { st.afr = e.detail.value; render(); });
  render();
}
