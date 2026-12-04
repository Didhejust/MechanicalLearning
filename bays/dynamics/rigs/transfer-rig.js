// Station 1 rig: braking, acceleration and cornering move weight between the four tires.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export function mountTransferRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'A car seen from above with a bar beside each tire showing how much load it carries. Arrows show the braking, accelerating or cornering force. Tires that lift off the road are outlined in red.' });
  host.append(svg);
  const st = { ax: 0, ay: 0, h: 0.55, L: 2.7, T: 1.55, front: 52, roll: 55 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const sAx = mk('sl-ax', 'Braking (−) or accelerating (+)', -1.2, 1, 0.1, 0, 'g', (v) => v.toFixed(1)), sAy = mk('sl-ay', 'Cornering: left turn (+), right turn (−)', -1, 1, 0.1, 0, 'g', (v) => v.toFixed(1));
  const sH = mk('sl-h', 'Height of the centre of gravity', 0.4, 1.0, 0.01, 0.55, 'm', (v) => v.toFixed(2)), sL = mk('sl-wb', 'Wheelbase', 2.2, 3.2, 0.05, 2.7, 'm', (v) => v.toFixed(2)), sT = mk('sl-track', 'Track width', 1.3, 1.8, 0.05, 1.55, 'm', (v) => v.toFixed(2));
  const sF = mk('sl-front', 'Weight on the front axle', 40, 65, 1, 52, '%'), sR = mk('sl-roll', 'Front share of roll stiffness', 30, 80, 5, 55, '%');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { ax: 0, ay: 0, h: 0.55, L: 2.7, T: 1.55, front: 52, roll: 55 }, vals); sAx.set(st.ax, true); sAy.set(st.ay, true); sH.set(st.h, true); sL.set(st.L, true); sT.set(st.T, true); sF.set(st.front, true); sR.set(st.roll, true); render(); }); row.append(b); };
  preset('p-brake', 'Hard braking', { ax: -1 }); preset('p-accel', 'Hard acceleration', { ax: 0.6 }); preset('p-corner', 'Fast left corner', { ay: 0.8 }); preset('p-suv', 'Tall SUV, fast corner', { ay: 0.95, h: 0.85, T: 1.6, front: 55, roll: 60 }); preset('p-sports', 'Low sports car, fast corner', { ay: 0.9, h: 0.45, T: 1.55, front: 48 });
  controls.append(row, sAx.el, sAy.el, sH.el, sL.el, sT.el, sF.el, sR.el); row.style.marginBottom = '.4rem';
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['front', 'Front axle load'], ['rear', 'Rear axle load'], ['max', 'Heaviest tire'], ['min', 'Lightest tire'], ['tip', 'Tip-over limit'], ['lift', 'Tires off the ground']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'transfer-msg';
  host.append(controls, ro, msg);

  const kg = (n) => `${Math.round(n / P.G)} kg`; let lastLift = '';
  function render() {
    const w = P.wheelLoads({ mass: 1500, frontPct: st.front, axG: st.ax, ayG: st.ay, cgHeight: st.h, wheelbase: st.L, track: st.T, rollFrontPct: st.roll }), ssf = P.ssf(st.h, st.T), band = P.stabilityBand(ssf), kids = [];
    const cx = 220, cy = 175, bw = 90, bh = 220, maxLoad = 1500 * P.G / 2, sc = 80 / (maxLoad / 2); // bar height 80 px = half of an even wheel share
    kids.push(lbl(cx, 18, 'Car from above (front is up)', 'middle', 13), el('rect', { x: cx - bw / 2, y: cy - bh / 2, width: bw, height: bh, rx: 22, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('circle', { cx, cy: cy - bh / 2 + (1 - st.front / 100) * bh, r: 7, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }));
    const tire = (key, tx, ty, label, side) => { const load = w[key], lifted = w.lifted.includes(key), barH = Math.max(2, load * sc * 0.5), bx = side === 'l' ? tx - 78 : tx + 40; return [el('rect', { x: tx - 12, y: ty - 26, width: 24, height: 52, rx: 5, fill: lifted ? 'none' : 'var(--text)', stroke: lifted ? 'var(--bad)' : 'var(--text)', 'stroke-width': lifted ? 4 : 2, 'stroke-dasharray': lifted ? '5 3' : null }), el('rect', { x: bx, y: ty + 26 - barH, width: 38, height: barH, fill: lifted ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.8, stroke: 'var(--text)', 'stroke-width': 1.5 }), lbl(bx + 19, ty + 42, kg(load), 'middle', 11), lbl(tx, ty - 32, label, 'middle', 11, false)]; };
    kids.push(...tire('fl', cx - bw / 2 - 4, cy - 70, 'FL', 'l'), ...tire('fr', cx + bw / 2 + 4, cy - 70, 'FR', 'r'), ...tire('rl', cx - bw / 2 - 4, cy + 70, 'RL', 'l'), ...tire('rr', cx + bw / 2 + 4, cy + 70, 'RR', 'r'));
    // force arrows
    const arrow = (x1, y1, x2, y2, c) => el('path', { d: `M${x1} ${y1} L${x2} ${y2}`, stroke: c, 'stroke-width': 5, fill: 'none', 'marker-end': 'url(#ah)' });
    const defs = el('defs', {}, [el('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, [el('path', { d: 'M0 0 L10 5 L0 10 z', fill: 'var(--pressure)' })])]);
    kids.unshift(defs);
    // arrows point the way the weight moves: forward when braking, backward when accelerating, to the outside in a turn
    if (Math.abs(st.ax) > 0.05) { const up = st.ax < 0, len = Math.min(70, 30 + 40 * Math.abs(st.ax)); kids.push(arrow(cx, cy, cx, cy + (up ? -len : len), 'var(--pressure)')); }
    if (Math.abs(st.ay) > 0.05) { const right = st.ay > 0, len = Math.min(60, 20 + 40 * Math.abs(st.ay)); kids.push(arrow(cx, cy, cx + (right ? len : -len), cy, 'var(--pressure)')); }
    kids.push(lbl(500, 100, 'Load on each tire', 'middle', 13), lbl(500, 125, `Static stability factor ${ssf.toFixed(2)}`, 'middle', 12, false), lbl(500, 145, band.label, 'middle', 11, false));
    if (Math.abs(st.ay) > 0.05) kids.push(lbl(500, 185, `Cornering ${Math.abs(st.ay).toFixed(1)} g toward the ${st.ay > 0 ? 'left' : 'right'}`, 'middle', 12), lbl(500, 205, `${kg(w.totalLateralN)} moves to the outside tires`, 'middle', 12, false));
    if (Math.abs(st.ax) > 0.05) kids.push(lbl(500, 235, `${st.ax < 0 ? 'Braking' : 'Accelerating'} ${Math.abs(st.ax).toFixed(1)} g`, 'middle', 12), lbl(500, 255, `${kg(Math.abs(w.longN))} moves to the ${st.ax < 0 ? 'front' : 'rear'}`, 'middle', 12, false));
    svg.replaceChildren(...kids);
    const loads = ['fl', 'fr', 'rl', 'rr'].map((k) => w[k]);
    $('front').textContent = kg(w.front); $('rear').textContent = kg(w.rear); $('max').textContent = kg(Math.max(...loads)); $('min').textContent = kg(Math.min(...loads)); $('tip').textContent = `${ssf.toFixed(2)} g`; $('lift').textContent = w.lifted.length ? w.lifted.map((k) => k.toUpperCase()).join(', ') : 'None';
    const bits = [`The car weighs 1,500 kg. Static loads are ${kg(P.axleLoadsN({ mass: 1500, frontPct: st.front }).front)} on the front axle and ${kg(P.axleLoadsN({ mass: 1500, frontPct: st.front }).rear)} on the rear.`];
    if (Math.abs(st.ax) > 0.05) bits.push(`${st.ax < 0 ? 'Braking' : 'Accelerating'} at ${Math.abs(st.ax).toFixed(1)} g moves ${kg(Math.abs(w.longN))} ${st.ax < 0 ? 'to the front' : 'to the rear'}: m × a × h ÷ wheelbase.`);
    if (Math.abs(st.ay) > 0.05) bits.push(`Cornering at ${Math.abs(st.ay).toFixed(1)} g moves ${kg(w.totalLateralN)} to the outside tires: m × a × h ÷ track.`);
    if (w.lifted.length) bits.push('An inside tire has no load left. It is off the road and cannot give any grip.');
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    const l = w.lifted.join(','); if (l !== lastLift) { lastLift = l; announce(l ? `Tires lifting: ${l}` : 'All tires on the ground'); }
    onUpdate && onUpdate({ ...st, w, ssf });
  }
  for (const [s, k] of [[sAx, 'ax'], [sAy, 'ay'], [sH, 'h'], [sL, 'L'], [sT, 'T'], [sF, 'front'], [sR, 'roll']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
