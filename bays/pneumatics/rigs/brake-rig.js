// Station 2 rig: air brake chain from pedal to drum: treadle valve, chamber, pushrod, slack adjuster, S-cam, shoes.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const SUPPLY = 120;
export function mountBrakeRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 380', role: 'group', 'aria-label': 'Air brake chain. The brake pedal opens the treadle valve, air flows from the tank to the brake chamber, the chamber pushes a rod that turns a slack adjuster and an S-cam, and the cam spreads two brake shoes against the drum.' });
  host.append(svg);
  const st = { pedal: 0, area: 30, stroke: 1.0, len: 15 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sP = createSlider({ label: 'Brake pedal', min: 0, max: 100, step: 5, value: 0, unit: '%', valueText: (v) => `${v} percent pressed` });
  const sS = createSlider({ label: 'Pushrod stroke (lining wear)', min: 0.5, max: 2.6, step: 0.1, value: st.stroke, unit: 'in', format: (v) => v.toFixed(1), valueText: (v) => `${v.toFixed(1)} inches of pushrod stroke` });
  const sLen = createSlider({ label: 'Vehicle length (air line)', min: 6, max: 25, step: 1, value: st.len, unit: 'm' });
  sP.el.id = 'sl-pedal'; sS.el.id = 'sl-stroke'; sLen.el.id = 'sl-len';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Brake chamber size'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Chamber size (sq in):'; l0.style.fontWeight = 600; grp.append(l0);
  const cb = {};
  for (const a of P.CHAMBER_AREAS) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'chamber-' + a; b.textContent = a; b.addEventListener('click', () => { st.area = a; render(); }); cb[a] = b; grp.append(b); }
  controls.append(sP.el, grp, sS.el, sLen.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['psi', 'Air to the chamber'], ['force', 'Pushrod force'], ['torque', 'Braking torque at the wheel'], ['adj', 'Adjustment'], ['lag', 'Brake lag'], ['lagd', 'Travelled during lag at 90 km/h']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'brake-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const hint = document.createElement('p'); hint.style.cssText = 'margin:.3rem 0;font-size:.9rem'; hint.textContent = 'Click or tab to a part in the diagram to learn about it.';
  host.append(controls, ro, msg, hint, panelEl);

  const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
  let lastAdj = null;
  function render() {
    const ch = P.brakeChain({ pedal: st.pedal, supplyPsi: SUPPLY, areaSqIn: st.area, strokeIn: st.stroke });
    const d = P.strokeDerate(st.stroke), contact = st.pedal > 0.05 && d > 0.05, oob = P.outOfAdjustment(st.stroke);
    const travel = st.pedal * Math.min(st.stroke, 2.6) * 22;     // pushrod extension in px
    const camAngle = Math.min(1, st.pedal * st.stroke / 1.2) * 25; // cam rotation in degrees (more wear = less cam travel at the same pedal)
    const gap = contact ? 0 : Math.max(2, 14 - st.pedal * st.stroke * 10 / 1.0);
    const bodyW = 40 + st.area * 1.2;
    const g = (children, attrs = {}) => el('g', attrs, children);
    // treadle + tank + line
    const pedalG = g([el('rect', { x: 0, y: -8, width: 70, height: 16, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(35, -14, 'Brake pedal', 'middle', 11)], { transform: `translate(20 70) rotate(${st.pedal * 25})` });
    const treadle = g([el('rect', { x: 20, y: 84, width: 60, height: 40, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(50, 108, 'Treadle', 'middle', 12), lbl(50, 140, 'valve', 'middle', 12, false)]);
    const line = el('path', { d: 'M80 104H150V230H215', stroke: ch.psi > 1 ? 'var(--accent)' : 'var(--text)', 'stroke-width': 8, fill: 'none', 'stroke-linejoin': 'round', 'stroke-dasharray': ch.psi > 1 ? '10 6' : '' });
    const tank = g([el('rect', { x: 20, y: 160, width: 100, height: 40, rx: 20, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(70, 185, `Tank ${SUPPLY} psi`, 'middle', 12), el('path', { d: 'M70 160V124', stroke: 'var(--text)', 'stroke-width': 6 })]);
    // chamber
    const chamber = g([el('rect', { x: 215, y: 190, width: bodyW, height: 80, rx: 12, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: 219, y: 194, width: Math.max(2, (bodyW - 8) * Math.min(1, ch.psi / SUPPLY) * 0.6), height: 72, rx: 8, fill: 'var(--return)', 'fill-opacity': 0.6 }),
      el('line', { x1: 215 + bodyW * 0.55, y1: 194, x2: 215 + bodyW * 0.55 + travel * 0.2, y2: 266, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(215 + bodyW / 2, 292, `Brake chamber (${st.area} sq in)`, 'middle', 12)]);
    const rodX0 = 215 + bodyW, rodX1 = rodX0 + 30 + travel;
    const pushrod = g([el('line', { x1: rodX0, y1: 230, x2: rodX1, y2: 230, stroke: 'var(--text)', 'stroke-width': 8, 'stroke-linecap': 'round' }), lbl(rodX0 + 20, 214, 'Pushrod', 'middle', 11, true)]);
    // slack adjuster lever pivoting at cam centre
    const cx = 500, cy = 200, R = 96;
    const slack = g([el('rect', { x: -10, y: 0, width: 20, height: 70, rx: 5, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('circle', { cx: 0, cy: 0, r: 8, fill: 'var(--text)' }), lbl(0, 88, 'Slack adjuster', 'middle', 11)], { transform: `translate(${cx} ${cy + 130 - 130 + 0}) rotate(${-camAngle - 90 + 90})` });
    // wheel/drum
    const drum = el('circle', { cx, cy, r: R, fill: 'none', stroke: 'var(--text)', 'stroke-width': 6 });
    const shoeL = el('path', { d: `M${cx - 6 - gap} ${cy - 70} A 80 80 0 0 0 ${cx - 6 - gap} ${cy + 70}`, stroke: contact ? 'var(--bad)' : 'var(--text)', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', transform: `translate(${-(contact ? 8 : 0)} 0)` });
    const shoeR = el('path', { d: `M${cx + 6 + gap} ${cy - 70} A 80 80 0 0 1 ${cx + 6 + gap} ${cy + 70}`, stroke: contact ? 'var(--bad)' : 'var(--text)', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', transform: `translate(${contact ? 8 : 0} 0)` });
    const cam = g([el('path', { d: 'M-34 0 C-34 -22 -8 -22 0 -8 C8 6 34 6 34 -14 C34 14 8 22 0 8 C-8 -6 -34 -6 -34 14 Z', fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3, transform: 'scale(1 1.4)' })], { transform: `translate(${cx} ${cy}) rotate(${camAngle * 3 + 90})` });
    const shoeLabel = lbl(cx, cy + R + 22, contact ? 'Shoes clamp the drum' : 'Gap: shoes not touching', 'middle', 12);
    const parts = [
      [pedalG, null], [treadle, 'treadle'], [line, null], [tank, null], [chamber, 'chamber'], [pushrod, 'pushrod'], [slack, 'slack'], [drum, null], [shoeL, 'shoes'], [shoeR, 'shoes'], [cam, 'cam'], [shoeLabel, null]];
    // slack adjuster drawn as a separate arm from cam to pushrod end for clarity
    const arm = g([el('line', { x1: cx, y1: cy, x2: rodX1 + 6, y2: 230, stroke: 'var(--text)', 'stroke-width': 7, 'stroke-linecap': 'round' }), el('circle', { cx: rodX1 + 6, cy: 230, r: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl((cx + rodX1) / 2 + 10, 268, 'Slack adjuster', 'middle', 11)]);
    const nodes = [];
    for (const [n, id] of parts) { if (n === slack) continue; if (id) { n.setAttribute('data-part', id); } nodes.push(n); }
    nodes.splice(nodes.indexOf(cam), 0, arm); arm.setAttribute('data-part', 'slack');
    svg.replaceChildren(...nodes, lbl(320, 20, 'Pedal ➜ valve ➜ air ➜ chamber ➜ pushrod ➜ slack adjuster ➜ S-cam ➜ shoes ➜ drum', 'middle', 12, false));
    svg.querySelectorAll('[data-part]').forEach((n) => panel.bind(n, n.getAttribute('data-part')));
    $('psi').textContent = `${ch.psi.toFixed(0)} psi`; $('force').textContent = `${Math.round(ch.force).toLocaleString()} lbf`; $('torque').textContent = `${Math.round(ch.wheel).toLocaleString()} lb-ft`;
    $('adj').textContent = oob ? 'OUT OF ADJUSTMENT' : 'In adjustment';
    const lag = P.brakeLagS(st.len); $('lag').textContent = `${lag.toFixed(2)} s`; $('lagd').textContent = `${P.lagDistanceM(90, lag).toFixed(0)} m (hydraulic: ${P.lagDistanceM(90, P.hydraulicLagS(st.len)).toFixed(0)} m)`;
    Object.entries(cb).forEach(([a, b]) => b.setAttribute('aria-pressed', String(Number(a) === st.area)));
    const text = oob ? `The pushrod stroke (${st.stroke.toFixed(1)} in) is past the 2.0 in limit, so this brake is out of adjustment. The chamber runs out of travel and the shoes barely touch the drum. A truck can fail inspection for this alone.`
      : st.pedal === 0 ? 'Press the pedal. The treadle valve lets air through in proportion to how far you press.'
      : `Pedal ${Math.round(st.pedal * 100)}% gives ${ch.psi.toFixed(0)} psi. In a ${st.area} sq in chamber that is ${Math.round(ch.force).toLocaleString()} lbf of push. The slack adjuster and S-cam multiply it, giving about ${Math.round(ch.wheel).toLocaleString()} lb-ft of braking torque at this wheel.`;
    if (msg.textContent !== text) msg.textContent = text;
    if (lastAdj !== null && lastAdj !== oob) announce(oob ? 'Brake out of adjustment' : 'Brake in adjustment');
    lastAdj = oob;
    onUpdate && onUpdate({ ...st, ...ch, lag, oob });
  }
  sP.el.addEventListener('change', (e) => { st.pedal = e.detail.value / 100; render(); });
  sS.el.addEventListener('change', (e) => { st.stroke = e.detail.value; render(); });
  sLen.el.addEventListener('change', (e) => { st.len = e.detail.value; render(); });
  render();
}
