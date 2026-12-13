// Station 2 rig: the first 120 milliseconds of a crash, and what each restraint does to the occupant.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export function mountRestraintRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 375', role: 'group', 'aria-label': 'A side view of a seated occupant during a frontal crash. Move the time slider to see the head travel forward, the belt tighten and the airbag inflate. Select a part for details. A timeline below marks when the sensor, the pretensioner and the airbag act.' });
  host.append(svg);
  const st = { speed: 50, crush: 0.6, restraint: 'belt_pre_bag', t: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Restraint'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Restraint:'; l0.style.fontWeight = 600; grp.append(l0);
  const rb = {}; for (const [k, v] of Object.entries(P.RESTRAINTS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'rs-' + k; b.textContent = v; b.addEventListener('click', () => { st.restraint = k; render(); }); rb[k] = b; grp.append(b); }
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const sV = mk('sl-speed', 'Speed at impact', 20, 100, 5, 50, 'km/h'), sC = mk('sl-crush', 'How far the front of the car crushes', 0.1, 1.0, 0.05, 0.6, 'm', (v) => v.toFixed(2)), sT = mk('sl-time', 'Time since impact', 0, 120, 1, 0, 'ms');
  const play = document.createElement('button'); play.type = 'button'; play.className = 'btn secondary'; play.id = 'play'; play.textContent = 'Play in slow motion';
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; let timer = null;
  play.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; } const stop = Math.min(120, Math.ceil(P.crashDurationMs(st.speed, st.crush))); if (reduced()) { st.t = stop; sT.set(stop, true); render(); return; } st.t = 0; sT.set(0, true); render(); timer = setInterval(() => { st.t = Math.min(stop, st.t + 3); sT.set(st.t, true); render(); if (st.t >= stop) { clearInterval(timer); timer = null; } }, 45); });
  controls.append(grp, sV.el, sC.el, sT.el, play);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['peak', 'Peak deceleration on the occupant'], ['band', 'Injury risk (rough guide)'], ['strike', 'Head hits the interior'], ['stop', 'Occupant is stopped over'], ['car', 'Crash lasts']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'restraint-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  host.append(controls, ro, msg, panelEl);
  let lastBand = '';
  function render() {
    for (const [k, b] of Object.entries(rb)) b.setAttribute('aria-pressed', String(k === st.restraint));
    const belted = st.restraint.startsWith('belt'), pre = st.restraint === 'belt_pre' || st.restraint === 'belt_pre_bag', bag = st.restraint === 'belt_pre_bag' || st.restraint === 'bag_only';
    const g = P.occupantPeakG({ speedKmh: st.speed, crumpleM: st.crush, restraint: st.restraint }), band = P.injuryBand(g), strike = P.headStrike({ speedKmh: st.speed, crumpleM: st.crush, restraint: st.restraint }), dur = P.crashDurationMs(st.speed, st.crush), travel = P.headTravelM({ speedKmh: st.speed, crumpleM: st.crush, restraint: st.restraint, tMs: Math.min(st.t, dur) });
    const kids = [lbl(220, 18, `Occupant in a ${st.speed} km/h crash, ${st.t} ms after impact`, 'middle', 13)];
    const sc = 360 / 0.9, seatX = 70, floorY = 255, dashX = seatX + 40 + P.DASH_DISTANCE_M * sc, headX = seatX + 40 + travel * sc, headY = 120;
    kids.push(el('line', { x1: 30, y1: floorY, x2: 430, y2: floorY, stroke: 'var(--text-soft)', 'stroke-width': 3 }), el('rect', { x: seatX - 20, y: 160, width: 50, height: 90, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }));
    // dash and wheel
    kids.push(el('rect', { x: dashX, y: 130, width: 24, height: 110, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(dashX + 12, 255 + 12, 'dash', 'middle', 11, false));
    const col = el('g', {}, [el('line', { x1: dashX - 6, y1: 150, x2: dashX - 60, y2: 190, stroke: 'var(--text)', 'stroke-width': 8, 'stroke-linecap': 'round' }), el('line', { x1: dashX - 6, y1: 150, x2: dashX - 18, y2: 125, stroke: 'var(--text)', 'stroke-width': 8, 'stroke-linecap': 'round' })]); panel.bind(col, 'column'); kids.push(col);
    // headrest
    const hr = el('rect', { x: seatX - 24, y: 90, width: 14, height: 44, rx: 5, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }); panel.bind(hr, 'headrest'); kids.push(hr);
    // airbag
    const bagT = Math.max(0, Math.min(1, (st.t - P.SENSOR_MS) / (P.AIRBAG_FULL_MS - P.SENSOR_MS))), bagR = bag ? 8 + 50 * bagT : 0;
    if (bag && st.t >= P.SENSOR_MS) { const ab = el('circle', { cx: dashX - 6 - bagR * 0.6, cy: 165, r: bagR, fill: 'var(--accent)', 'fill-opacity': 0.35, stroke: 'var(--accent)', 'stroke-width': 3 }); panel.bind(ab, 'airbag'); kids.push(ab); }
    // body, head, belt
    const bodyX = seatX + 10 + (travel * sc) * (belted ? 0.35 : 0.8);
    kids.push(el('line', { x1: seatX + 6, y1: 235, x2: bodyX, y2: 160, stroke: 'var(--text)', 'stroke-width': 18, 'stroke-linecap': 'round' }), el('line', { x1: bodyX, y1: 160, x2: headX + 10, y2: headY + 10, stroke: 'var(--text)', 'stroke-width': 14, 'stroke-linecap': 'round' }), el('circle', { cx: headX + 18, cy: headY, r: 20, fill: strike && travel >= P.DASH_DISTANCE_M * 0.85 ? 'var(--bad)' : 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 4 }));
    if (belted) { const belt = el('path', { d: `M${seatX - 6} 100 L${bodyX + 10} 170 L${seatX + 40} 238`, fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 5 }); panel.bind(belt, 'belt'); kids.push(belt); if (pre) { const pt = el('g', {}, [el('rect', { x: seatX - 38, y: 236, width: 30, height: 18, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--pressure)', 'stroke-width': 3 }), lbl(seatX - 23, 249, 'PT', 'middle', 10)]); panel.bind(pt, 'pretensioner'); kids.push(pt); const lm = el('g', {}, [el('rect', { x: seatX - 38, y: 96, width: 30, height: 18, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--pressure)', 'stroke-width': 3 }), lbl(seatX - 23, 109, 'LL', 'middle', 10)]); panel.bind(lm, 'limiter'); kids.push(lm); } }
    const sn = el('g', {}, [el('rect', { x: dashX + 40, y: 195, width: 36, height: 22, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(dashX + 58, 210, 'Sensor', 'middle', 9)]); panel.bind(sn, 'sensor'); kids.push(sn);
    const md = el('g', {}, [el('rect', { x: dashX + 40, y: 150, width: 36, height: 22, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(dashX + 58, 165, 'Module', 'middle', 9)]); panel.bind(md, 'module'); kids.push(md);
    // timeline
    const tx0 = 40, tx1 = 600, ty = 310, sx = (ms) => tx0 + (ms / 120) * (tx1 - tx0);
    kids.push(el('line', { x1: tx0, y1: ty, x2: tx1, y2: ty, stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x: tx0, y: ty - 6, width: sx(Math.min(120, st.t)) - tx0, height: 12, fill: 'var(--accent)', 'fill-opacity': 0.6 }));
    [[P.SENSOR_MS, 'sensor trips'], [P.PRETENSIONER_MS, 'pretensioner'], [P.AIRBAG_FULL_MS, 'airbag full'], [Math.min(120, dur), 'car stops']].forEach(([ms, n], i) => kids.push(el('line', { x1: sx(ms), y1: ty - 10, x2: sx(ms), y2: ty + 10, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(sx(ms), ty + 24 + (i % 2) * 12, `${n} ${Math.round(ms)} ms`, 'middle', 10, false)));
    kids.push(lbl(500, 80, `Peak ${g.toFixed(0)} g`, 'middle', 16, true, band.id === 'low' ? 'var(--good)' : 'var(--bad)'), lbl(500, 104, band.label, 'middle', 11, false), lbl(500, 150, strike ? 'Head hits the interior' : 'Head stays clear', 'middle', 13, true, strike ? 'var(--bad)' : 'var(--good)'));
    svg.replaceChildren(...kids);
    $('peak').textContent = `${g.toFixed(0)} g`; $('band').textContent = band.label; $('strike').textContent = strike ? 'Yes' : 'No'; $('stop').textContent = `${(P.occupantStopM({ crumpleM: st.crush, restraint: st.restraint }) * 100).toFixed(0)} cm`; $('car').textContent = `${Math.round(dur)} ms`;
    const bits = [`${P.RESTRAINTS[st.restraint]}: the occupant is slowed over ${(P.occupantStopM({ crumpleM: st.crush, restraint: st.restraint }) * 100).toFixed(0)} cm, feeling about ${g.toFixed(0)} g (${band.label.toLowerCase()}).`];
    if (!belted && st.restraint !== 'bag_only') bits.push('With no belt the occupant keeps moving at the car’s original speed until the dash or the windshield stops them. This is the second collision, and it is far worse than the first.');
    if (st.restraint === 'bag_only') bits.push('An airbag is a supplement to the seatbelt. Without a belt the occupant arrives at the bag too soon and can be hurt by it, and the bag cannot make up for the missing belt.');
    if (pre) bits.push('The pretensioner pulls the slack out in the first milliseconds, and the load limiter then lets the belt pay out a little to cap the force on the chest.');
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (band.id !== lastBand) { lastBand = band.id; announce(`Injury risk: ${band.label}`); }
    onUpdate && onUpdate({ ...st, g, band, strike, dur, travel });
  }
  for (const [s, k] of [[sV, 'speed'], [sC, 'crush'], [sT, 't']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
