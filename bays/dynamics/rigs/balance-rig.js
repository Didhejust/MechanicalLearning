// Station 2 rig: weight distribution, tire grip, speed, radius and throttle -> understeer or oversteer.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const STATE = {
  grip: ['Gripping', 'Both axles are well within their grip. The car follows the steering.'],
  limit: ['Near the limit', 'Close to the grip limit. A little more speed or steering and the tires will let go.'],
  plow: ['Front sliding (understeer)', 'The front tires have reached their limit first. The car runs wide and turning the wheel more does not help. Ease off the throttle and reduce the steering a little.'],
  slide: ['Rear sliding (oversteer)', 'The rear tires have reached their limit first. The tail swings out. Steer into the slide and ease off gently.'],
};
export function mountBalanceRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'A car seen from above in a left-hand bend. A dashed line shows the path the driver aims for. A solid line shows the path the car actually follows, which is wider for understeer. Bars on the right show how much grip the front and rear tires are using.' });
  host.append(svg);
  const st = { surface: 'dry', speed: 70, radius: 100, front: 52, fg: 100, rg: 100, ax: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Road'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Road:'; l0.style.fontWeight = 600; grp.append(l0);
  const sb = {}; for (const [k, v] of Object.entries(P.SURFACES)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'sf-' + k; b.textContent = v.name; b.addEventListener('click', () => { st.surface = k; render(); }); sb[k] = b; grp.append(b); }
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const sV = mk('sl-speed', 'Speed', 20, 140, 5, 70, 'km/h'), sR = mk('sl-radius', 'Intended turn radius', 30, 300, 5, 100, 'm'), sF = mk('sl-front', 'Weight on the front axle', 40, 65, 1, 52, '%'), sFG = mk('sl-fg', 'Front tire grip (wear, pressure)', 50, 120, 5, 100, '%'), sRG = mk('sl-rg', 'Rear tire grip (wear, pressure)', 50, 120, 5, 100, '%'), sA = mk('sl-ax', 'Braking (−) or throttle (+) in the corner', -0.6, 0.4, 0.05, 0, 'g', (v) => v.toFixed(2));
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin:.4rem 0';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { surface: 'dry', speed: 70, radius: 100, front: 52, fg: 100, rg: 100, ax: 0 }, vals); sV.set(st.speed, true); sR.set(st.radius, true); sF.set(st.front, true); sFG.set(st.fg, true); sRG.set(st.rg, true); sA.set(st.ax, true); render(); }); row.append(b); };
  preset('p-fwd', 'Front-heavy family car', { front: 62, speed: 80 }); preset('p-neutral', 'Balanced sports car', { front: 50, speed: 90 }); preset('p-worn', 'Worn rear tires', { front: 50, rg: 60, speed: 85 }); preset('p-lift', 'Lifting off mid-corner', { front: 50, speed: 100, ax: -0.4 }); preset('p-ice', 'Icy bend', { surface: 'ice', speed: 40, radius: 60 });
  controls.append(row, grp, sV.el, sR.el, sF.el, sFG.el, sRG.el, sA.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['ay', 'Cornering force'], ['steer', 'Steering needed'], ['neutral', 'Steering for a neutral car'], ['k', 'Understeer gradient'], ['char', 'Handling'], ['state', 'Right now']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'balance-msg';
  host.append(controls, ro, msg);

  let lastState = '';
  function render() {
    for (const [k, b] of Object.entries(sb)) b.setAttribute('aria-pressed', String(k === st.surface));
    const c = P.cornering({ mass: 1500, frontPct: st.front, wheelbase: 2.7, speedKmh: st.speed, radiusM: st.radius, mu: P.SURFACES[st.surface].mu, axG: st.ax, cgHeight: 0.55, frontGrip: st.fg / 100, rearGrip: st.rg / 100 });
    const kids = [lbl(250, 18, 'The bend from above', 'middle', 13)];
    // arcs from the same start point, curving left
    const Ra = Math.max(c.pathRadiusM, 5), Rn = st.radius, sc = 180 / Math.max(Ra, Rn), sx0 = 360, sy0 = 300, sweep = 80 * Math.PI / 180;
    const arcPts = (R, color, dash, w) => { const r = R * sc, cxA = sx0 - r, d = []; for (let i = 0; i <= 40; i++) { const a = (i / 40) * sweep; d.push(`${i ? 'L' : 'M'}${(cxA + r * Math.cos(a)).toFixed(1)} ${(sy0 - r * Math.sin(a)).toFixed(1)}`); } const end = [cxA + r * Math.cos(sweep), sy0 - r * Math.sin(sweep)]; return { path: el('path', { d: d.join(''), fill: 'none', stroke: color, 'stroke-width': w, 'stroke-dasharray': dash }), end, heading: sweep }; };
    const intended = arcPts(Rn, 'var(--accent)', '8 6', 4), actual = arcPts(Ra, c.state === 'plow' || c.state === 'slide' ? 'var(--bad)' : 'var(--text)', null, 4);
    kids.push(intended.path, actual.path);
    const [ex, ey] = actual.end, ang = (-(90 - 80)) ; void ang;
    kids.push(el('g', { transform: `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${(-80).toFixed(1)})` }, [el('rect', { x: -8, y: -16, width: 16, height: 32, rx: 4, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 })]));
    kids.push(lbl(sx0, sy0 + 22, 'start', 'middle', 11, false), lbl(100, 60, 'dashed: the path you steer for', 'start', 11, false, 'var(--accent)'), lbl(100, 78, `solid: the path the car follows (radius ${Math.round(Ra)} m)`, 'start', 11, false));
    // grip bars
    const bx = 470, bw = 40, h0 = 140, yb = 280;
    kids.push(lbl(bx + 55, 112, 'Grip being used', 'middle', 13));
    [['Front', c.useF, bx], ['Rear', c.useR, bx + 70]].forEach(([n, u, x]) => { const h = Math.min(1.3, u) * h0 / 1.3; kids.push(el('rect', { x, y: yb - h0, width: bw, height: h0, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x, y: yb - h, width: bw, height: h, fill: u > 1 ? 'var(--bad)' : u > 0.85 ? 'var(--oil)' : 'var(--accent)', 'fill-opacity': 0.85 }), lbl(x + bw / 2, yb + 16, n, 'middle', 12), lbl(x + bw / 2, yb - h - 6, `${Math.round(u * 100)}%`, 'middle', 12)); });
    kids.push(el('line', { x1: bx - 6, y1: yb - h0 / 1.3, x2: bx + 116, y2: yb - h0 / 1.3, stroke: 'var(--bad)', 'stroke-dasharray': '5 4', 'stroke-width': 2 }), lbl(bx + 118, yb - h0 / 1.3 + 4, 'limit', 'start', 11, false, 'var(--bad)'));
    svg.replaceChildren(...kids);
    $('ay').textContent = `${c.ayG.toFixed(2)} g`; $('steer').textContent = `${c.steerDeg.toFixed(1)}°`; $('neutral').textContent = `${c.neutralDeg.toFixed(1)}°`; $('k').textContent = `${c.Kdeg >= 0 ? '+' : '−'}${Math.abs(c.Kdeg).toFixed(1)}° per g`; $('char').textContent = c.character.id === 'under' ? 'Understeer' : c.character.id === 'over' ? 'Oversteer' : 'Near neutral'; $('state').textContent = STATE[c.state][0];
    const bits = [STATE[c.state][1], c.character.label + '.'];
    const vc = P.characteristicSpeedKmh(c.K, 2.7), vk = P.criticalSpeedKmh(c.K, 2.7);
    if (Number.isFinite(vc)) bits.push(`This car needs double the neutral steering angle at about ${Math.round(vc)} km/h.`); if (Number.isFinite(vk)) bits.push(`Above about ${Math.round(vk)} km/h an oversteering car becomes unstable.`);
    if (st.ax < -0.05) bits.push('Braking moves weight to the front, so the front tires gain grip and the rear tires lose it.');
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (c.state !== lastState) { lastState = c.state; announce(STATE[c.state][0]); }
    onUpdate && onUpdate({ ...st, c });
  }
  for (const [s, k] of [[sV, 'speed'], [sR, 'radius'], [sF, 'front'], [sFG, 'fg'], [sRG, 'rg'], [sA, 'ax']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
