// Station 3 rig: vehicle shape, road grip, speed and radius -> slide or tip, and what stability control does.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const VEHICLES = { sports: { name: 'Low sports car', mass: 1400, h: 0.45, T: 1.55, body: 1.25 }, sedan: { name: 'Family sedan', mass: 1500, h: 0.55, T: 1.55, body: 1.45 }, suv: { name: 'Tall SUV', mass: 2000, h: 0.78, T: 1.6, body: 1.75 }, pickup: { name: 'Pickup truck', mass: 2200, h: 0.85, T: 1.7, body: 1.8 }, van: { name: 'Tall van', mass: 2600, h: 1.0, T: 1.7, body: 2.2 } };
const RESULT = {
  stable: ['Stable', 'The tires have grip to spare and the vehicle is nowhere near tipping.'],
  slide: ['Slides', 'The road lets go before the vehicle can tip. It skids wide. This is the safer way to lose control, as long as nothing trips it.'],
  tip: ['Tips over', 'The vehicle would tip before the tires let go. On a grippy road it rolls onto its side.'],
  esc: ['ESC steps in', 'Stability control slows the vehicle by braking individual wheels so it stays just inside the limit.'],
};
export function mountRolloverRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'img', 'aria-label': 'A vehicle seen from behind leaning in a turn. A bar compares the sideways g of the turn with the g at which the tires slide and the g at which the vehicle would tip.' });
  host.append(svg);
  const st = { veh: 'sedan', surface: 'dry', speed: 70, radius: 100, roof: 0, esc: false };
  const controls = document.createElement('div'); controls.className = 'controls';
  const group = (name, items, key, pre) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.3rem 0'; const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l); const btns = {}; for (const [k, v] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = v; b.addEventListener('click', () => { st[key] = k; render(); }); btns[k] = b; g.append(b); } return { g, btns }; };
  const gv = group('Vehicle', Object.fromEntries(Object.entries(VEHICLES).map(([k, v]) => [k, v.name])), 'veh', 'vh'), gs = group('Road', Object.fromEntries(Object.entries(P.SURFACES).map(([k, v]) => [k, v.name])), 'surface', 'sf');
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sV = mk('sl-speed', 'Speed', 20, 160, 5, 70, 'km/h'), sR = mk('sl-radius', 'Turn radius', 30, 300, 5, 100, 'm'), sRoof = mk('sl-roof', 'Load on the roof rack', 0, 150, 10, 0, 'kg');
  const escBtn = document.createElement('button'); escBtn.type = 'button'; escBtn.className = 'toggle'; escBtn.id = 'esc'; escBtn.textContent = 'Stability control (ESC) on'; escBtn.addEventListener('click', () => { st.esc = !st.esc; render(); });
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin:.4rem 0';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { veh: 'sedan', surface: 'dry', speed: 70, radius: 100, roof: 0, esc: false }, vals); sV.set(st.speed, true); sR.set(st.radius, true); sRoof.set(st.roof, true); render(); }); row.append(b); };
  preset('p-suv', 'SUV on a tripping shoulder', { veh: 'suv', surface: 'dry', speed: 95, radius: 80 }); preset('p-rack', 'Loaded SUV roof rack', { veh: 'suv', roof: 100, speed: 85, radius: 80 }); preset('p-wet', 'Sedan on a wet bend', { surface: 'wet', speed: 85, radius: 80 }); preset('p-esc', 'Same bend with ESC', { surface: 'wet', speed: 85, radius: 80, esc: true });
  controls.append(row, gv.g, gs.g, sV.el, sR.el, sRoof.el, escBtn);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['ssf', 'Stability factor'], ['ay', 'Cornering force'], ['slide', 'Tires slide at'], ['tip', 'Vehicle tips at'], ['result', 'Result'], ['safe', 'Fastest safe speed']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'roll-msg';
  host.append(controls, ro, msg);

  let lastRes = '';
  function render() {
    for (const [k, b] of Object.entries(gv.btns)) b.setAttribute('aria-pressed', String(k === st.veh)); for (const [k, b] of Object.entries(gs.btns)) b.setAttribute('aria-pressed', String(k === st.surface)); escBtn.setAttribute('aria-pressed', String(st.esc));
    const v = VEHICLES[st.veh], h = P.cgWithLoad({ mass: v.mass, cgHeight: v.h, loadKg: st.roof, loadHeight: 1.9 }), mu = P.SURFACES[st.surface].mu, o = P.cornerOutcome({ speedKmh: st.speed, radiusM: st.radius, mu, cgHeight: h, track: v.T, esc: st.esc });
    const ssf = P.ssf(h, v.T), band = P.stabilityBand(ssf), safe = P.maxCornerSpeedKmh({ radiusM: st.radius, mu, cgHeight: h, track: v.T }), roll = P.rollAngleDeg(o.ayUsedG, h);
    const kids = [lbl(200, 18, `${v.name}${st.roof ? ` with ${st.roof} kg on the roof` : ''}`, 'middle', 13)];
    const gx = 200, gy = 270, bodyH = v.body * 70, tw = v.T * 90, tilt = (o.outcome === 'tip' ? Math.min(60, roll * 3 + 25) : roll) * (1);
    kids.push(el('line', { x1: 30, y1: gy, x2: 380, y2: gy, stroke: 'var(--text-soft)', 'stroke-width': 3 }));
    kids.push(el('g', { transform: `rotate(${tilt.toFixed(1)} ${gx + tw / 2} ${gy})` }, [el('rect', { x: gx - tw / 2, y: gy - bodyH - 16, width: tw, height: bodyH, rx: 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: gx - tw / 2 - 6, y: gy - 28, width: 18, height: 28, rx: 4, fill: 'var(--text)' }), el('rect', { x: gx + tw / 2 - 12, y: gy - 28, width: 18, height: 28, rx: 4, fill: 'var(--text)' }), el('circle', { cx: gx, cy: gy - (h / v.body) * bodyH - 16 + 0, r: 7, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }), ...(st.roof ? [el('rect', { x: gx - tw / 2 + 8, y: gy - bodyH - 36, width: tw - 16, height: 18, fill: 'var(--oil)', 'fill-opacity': 0.8, stroke: 'var(--text)', 'stroke-width': 2 })] : [])]));
    kids.push(lbl(gx, gy + 20, `track ${v.T.toFixed(2)} m · centre of gravity ${h.toFixed(2)} m high`, 'middle', 11, false));
    const bx0 = 430, byy = 60, bh = 200, maxG = 1.5, yv = (g) => byy + bh - (Math.min(g, maxG) / maxG) * bh;
    kids.push(lbl(bx0 + 70, 40, 'Sideways g', 'middle', 13), el('rect', { x: bx0, y: byy, width: 60, height: bh, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x: bx0, y: yv(o.ayUsedG), width: 60, height: byy + bh - yv(o.ayUsedG), fill: o.outcome === 'tip' || o.outcome === 'slide' ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }),
      el('line', { x1: bx0 - 8, y1: yv(o.slideG), x2: bx0 + 76, y2: yv(o.slideG), stroke: 'var(--oil)', 'stroke-width': 4 }), lbl(bx0 + 82, yv(o.slideG) + 4, `slides ${o.slideG.toFixed(2)}`, 'start', 11), el('line', { x1: bx0 - 8, y1: yv(o.tipG), x2: bx0 + 76, y2: yv(o.tipG), stroke: 'var(--bad)', 'stroke-width': 4 }), lbl(bx0 + 82, yv(o.tipG) + (Math.abs(yv(o.tipG) - yv(o.slideG)) < 14 ? -8 : 4), `tips ${o.tipG.toFixed(2)}`, 'start', 11), lbl(bx0 + 30, byy + bh + 18, `${o.ayUsedG.toFixed(2)} g`, 'middle', 12));
    svg.replaceChildren(...kids);
    const res = RESULT[o.outcome];
    $('ssf').textContent = ssf.toFixed(2); $('ay').textContent = `${o.ayG.toFixed(2)} g`; $('slide').textContent = `${o.slideG.toFixed(2)} g`; $('tip').textContent = `${o.tipG.toFixed(2)} g`; $('result').textContent = res[0]; $('safe').textContent = `${Math.round(safe)} km/h`;
    const bits = [res[1], `${band.label}.`]; if (o.outcome === 'esc') bits.push(`It limits the speed to about ${Math.round(o.speedUsedKmh)} km/h in this turn.`); if (o.first === 'tip' && o.outcome !== 'stable') bits.push('This is a grippy road, so the vehicle tips before the tires slide.');
    if (st.roof) bits.push(`The roof load raised the centre of gravity from ${v.h.toFixed(2)} m to ${h.toFixed(2)} m.`);
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (o.outcome !== lastRes) { lastRes = o.outcome; announce(res[0]); }
    onUpdate && onUpdate({ ...st, o, ssf, h, safe });
  }
  for (const [s, k] of [[sV, 'speed'], [sR, 'radius'], [sRoof, 'roof']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
