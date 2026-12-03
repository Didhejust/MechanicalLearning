// Station 3 rig: a headlamp circuit with a hidden fault. Probe six test points with a voltmeter and work out what is wrong.
import { el } from '../../../toolbox/tools/svg.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const FAULT_KEYS = Object.keys(P.FAULTS).filter((k) => k !== 'none');
const HINT = {
  fuse: 'Voltage is present at the battery and stops at the fuse. Everything after it reads 0 V.',
  switch: 'The fuse is fine but the relay coil feed reads 0 V even with the switch on. The break is in the switch circuit.',
  relay: 'The coil gets its voltage, but the relay output reads 0 V. The contacts did not close.',
  connector: 'Voltage is good up to the connector and falls by several volts across it. That lost voltage is the voltage drop. The lamp is dim.',
  ground: 'Voltage reaches the lamp but the ground side reads several volts instead of near 0 V. A bad ground leaves the lamp with less than the full voltage.',
  bulb: 'The full battery voltage reaches the lamp and the ground side reads 0 V, yet the lamp is dark. The filament has broken.',
};
export function mountFaultRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 260', role: 'img', 'aria-label': 'A headlamp circuit from the battery through the fuse, relay and a connector to the lamp and ground. Six test points are marked B, F, S, K, L and G.' });
  host.append(svg);
  const st = { fault: FAULT_KEYS[Math.floor(Math.random() * FAULT_KEYS.length)], probe: 'B', reveal: false, answered: null };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Put the red probe on'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Red probe on:'; l0.style.fontWeight = 600; grp.append(l0);
  const pb = {}; for (const [k, v] of Object.entries(P.POINTS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'pt-' + k; b.textContent = `${k}: ${v}`; b.addEventListener('click', () => { st.probe = k; render(); }); pb[k] = b; grp.append(b); }
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.4rem';
  const newBtn = document.createElement('button'); newBtn.type = 'button'; newBtn.className = 'btn secondary'; newBtn.id = 'new-fault'; newBtn.textContent = 'New mystery fault';
  newBtn.addEventListener('click', () => { st.fault = FAULT_KEYS.filter((k) => k !== st.fault)[Math.floor(Math.random() * (FAULT_KEYS.length - 1))]; st.reveal = false; st.answered = null; render(); announce('A new fault has been set'); });
  const revBtn = document.createElement('button'); revBtn.type = 'button'; revBtn.className = 'toggle'; revBtn.id = 'reveal'; revBtn.textContent = 'Show the fault';
  revBtn.addEventListener('click', () => { st.reveal = !st.reveal; render(); });
  row.append(newBtn, revBtn);
  const guess = document.createElement('div'); guess.setAttribute('role', 'group'); guess.setAttribute('aria-label', 'What is the fault?'); guess.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-top:.4rem';
  const g0 = document.createElement('span'); g0.textContent = 'Your diagnosis:'; g0.style.fontWeight = 600; guess.append(g0);
  const gb = {}; for (const k of FAULT_KEYS) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'dx-' + k; b.textContent = P.FAULTS[k]; b.addEventListener('click', () => { st.answered = k; render(); }); gb[k] = b; guess.append(b); }
  controls.append(grp, row, guess);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['meter', 'Voltmeter reads'], ['lamp', 'The lamp is'], ['across', 'Across the lamp (L to G)'], ['fault', 'The fault is']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'fault-msg';
  host.append(controls, ro, msg);

  function render() {
    for (const [k, b] of Object.entries(pb)) b.setAttribute('aria-pressed', String(k === st.probe));
    for (const [k, b] of Object.entries(gb)) b.setAttribute('aria-pressed', String(k === st.answered));
    revBtn.setAttribute('aria-pressed', String(st.reveal));
    const c = P.lampCircuit({ fault: st.fault }), v = c[st.probe], across = Math.max(0, c.L - c.G);
    const kids = [], X = { B: 50, F: 150, S: 250, K: 360, L: 470, G: 560 };
    kids.push(lbl(320, 18, 'Headlamp circuit (switch on)', 'middle', 13));
    kids.push(el('path', { d: 'M50 100 H590', fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 4 }), el('path', { d: 'M590 100 V190 H50 V120', fill: 'none', stroke: 'var(--idle)', 'stroke-width': 4 }));
    const part = (x, w, t) => el('g', {}, [el('rect', { x: x - w / 2, y: 76, width: w, height: 48, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(x, 105, t, 'middle', 12)]);
    kids.push(part(100, 70, 'Fuse'), part(310, 80, 'Relay'), part(420, 70, 'Connector'), part(515, 70, 'Lamp'));
    for (const [k, x] of Object.entries(X)) { const on = k === st.probe; kids.push(el('circle', { cx: x, cy: 100, r: on ? 13 : 10, fill: on ? 'var(--accent)' : 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x, on ? 105 : 104, k, 'middle', on ? 13 : 11), ...(on ? [lbl(x, 148, `${v.toFixed(1)} V`, 'middle', 12)] : [])); }
    kids.push(lbl(320, 215, 'Black probe on the car body (ground). Readings are against ground.', 'middle', 12, false));
    kids.push(el('circle', { cx: 590, cy: 40, r: 16, fill: 'var(--oil)', 'fill-opacity': c.status === 'on' ? 0.8 : c.status === 'dim' ? 0.3 : 0.03, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(590, 70, c.status === 'on' ? 'Lit' : c.status === 'dim' ? 'Dim' : 'Dark', 'middle', 11));
    svg.replaceChildren(...kids);
    $('meter').textContent = `${v.toFixed(1)} V`; $('lamp').textContent = c.status === 'on' ? 'Bright' : c.status === 'dim' ? 'Dim' : 'Dark'; $('across').textContent = `${across.toFixed(1)} V`;
    $('fault').textContent = st.reveal ? P.FAULTS[st.fault] : 'Hidden';
    const bits = [`Probe at ${st.probe} (${P.POINTS[st.probe]}): ${v.toFixed(1)} V.`];
    if (st.answered) bits.push(st.answered === st.fault ? `Correct: ${P.FAULTS[st.fault]}. ${HINT[st.fault]}` : `Not ${P.FAULTS[st.answered].toLowerCase()}. Compare the voltages at neighbouring points and find where they change.`);
    else if (st.reveal) bits.push(HINT[st.fault]);
    else bits.push('Move the probe along the circuit. The fault is between the last point that reads battery voltage and the first that does not, or where the voltage falls.');
    const text = bits.join(' ');
    if (msg.textContent !== text) msg.textContent = text;
    onUpdate && onUpdate({ ...st, ...c, reading: v });
  }
  render();
}
