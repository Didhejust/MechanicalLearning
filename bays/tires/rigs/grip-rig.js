// Station 1 rig: surface and tire choice set the grip; speed, turn radius and braking spend it (friction circle).
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const STATE = {
  grip: ['Gripping', 'The tires have grip to spare. The dot is well inside the circle.'],
  limit: ['At the limit', 'The dot is close to the edge of the circle. Any more steering, braking or speed and the tires will start to slide.'],
  sliding: ['SLIDING', 'The dot is outside the circle: you are asking for more grip than the tires can give, so they slide. Ease off the brake or slow down until the dot is back inside.'],
};
export function mountGripRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 400', role: 'img', 'aria-label': 'On the left, a friction circle: a dot shows how much cornering and braking you are asking from the tires, and the circle shows how much grip they have. On the right, bars comparing braking distance on dry, wet, snow and ice at the current speed.' });
  host.append(svg);
  const st = { surface: 'dry', tire: 'allseason', temp: 20, speed: 60, radius: 100, brake: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const group = (name, items, key, pre) => {
    const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
    const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l);
    const btns = {}; for (const [k, v] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = v; b.addEventListener('click', () => { st[key] = k; render(); }); btns[k] = b; g.append(b); }
    return { g, btns };
  };
  const gs = group('Road', P.SURFACES, 'surface', 'sf'), gt = group('Tires', P.TIRES, 'tire', 'ti');
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sT = mk('sl-temp', 'Air temperature', -15, 35, 1, 20, '°C'), sV = mk('sl-speed', 'Speed', 10, 130, 5, 60, 'km/h'), sR = mk('sl-radius', 'Turn radius', 20, 300, 5, 100, 'm'), sB = mk('sl-brake', 'Braking', 0, 10, 0.5, 0, 'm/s²');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sT.set(st.temp, true); sV.set(st.speed, true); sR.set(st.radius, true); sB.set(st.brake, true); render(); }); row.append(b); };
  preset('p-dry', 'Dry highway bend', { surface: 'dry', tire: 'allseason', temp: 20, speed: 90, radius: 200, brake: 0 });
  preset('p-wet', 'Wet bend, braking', { surface: 'wet', tire: 'allseason', temp: 12, speed: 70, radius: 80, brake: 4 });
  preset('p-ice', 'Icy stop', { surface: 'ice', tire: 'allseason', temp: -5, speed: 50, radius: 300, brake: 2 });
  preset('p-cold', 'Summer tires, frosty morning', { surface: 'dry', tire: 'summer', temp: -5, speed: 80, radius: 100, brake: 0 });
  controls.append(row, gs.g, gt.g, sT.el, sV.el, sR.el, sB.el);
  gs.g.style.marginTop = '.4rem';
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['mu', 'Grip (friction coefficient)'], ['used', 'Grip being used'], ['state', 'Tires are'], ['stop', 'Straight-line stop from this speed'], ['corner', 'Fastest this bend can be taken']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'grip-msg';
  host.append(controls, ro, msg);

  const SC = 100; // pixels per g
  let lastState = '';
  function render() {
    for (const [k, b] of Object.entries(gs.btns)) b.setAttribute('aria-pressed', String(k === st.surface));
    for (const [k, b] of Object.entries(gt.btns)) b.setAttribute('aria-pressed', String(k === st.tire));
    const mu = P.friction({ surface: st.surface, tire: st.tire, tempC: st.temp }), fc = P.frictionCircle({ speedKmh: st.speed, radiusM: st.radius, brakeMs2: st.brake, mu });
    const kids = [], cx = 160, cy = 200, R = mu * SC, dx = Math.min(1.45, fc.latG) * SC, dy = Math.min(1.45, fc.lonG) * SC;
    kids.push(lbl(160, 18, 'Friction circle', 'middle', 13),
      el('line', { x1: cx - 145, y1: cy, x2: cx + 145, y2: cy, stroke: 'var(--border)' }), el('line', { x1: cx, y1: cy - 150, x2: cx, y2: cy + 150, stroke: 'var(--border)' }),
      el('circle', { cx, cy, r: R, fill: 'var(--accent)', 'fill-opacity': 0.15, stroke: 'var(--accent)', 'stroke-width': 4 }),
      el('circle', { cx, cy, r: Math.max(2, R * 0.85), fill: 'none', stroke: 'var(--accent)', 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }),
      lbl(cx + 150, cy + 16, 'turning →', 'end', 11, false), lbl(cx + 6, cy - 138, 'braking ↑', 'start', 11, false));
    kids.push(el('line', { x1: cx, y1: cy, x2: cx + dx, y2: cy - dy, stroke: fc.used > 1 ? 'var(--bad)' : 'var(--text)', 'stroke-width': 2 }),
      el('circle', { cx: cx + dx, cy: cy - dy, r: 9, fill: fc.used > 1 ? 'var(--bad)' : fc.used > 0.85 ? 'var(--oil)' : 'var(--good)', stroke: 'var(--text)', 'stroke-width': 3 }),
      lbl(cx, 388, `Grip available ${(mu).toFixed(2)} g · asked for ${(fc.used * mu).toFixed(2)} g`, 'middle', 12));
    // stopping bars
    const bx = 360, bw = 250, maxD = P.stoppingDistanceM(Math.max(st.speed, 10), 0.07);
    kids.push(lbl(bx + bw / 2, 18, `Straight-line stop from ${st.speed} km/h`, 'middle', 13));
    Object.entries(P.SURFACES).forEach(([k, name], i) => {
      const m = P.friction({ surface: k, tire: st.tire, tempC: st.temp }), d = P.stoppingDistanceM(st.speed, m), y = 50 + i * 80, w = Math.max(4, (d / maxD) * bw);
      kids.push(lbl(bx, y, name, 'start', 12), el('rect', { x: bx, y: y + 8, width: w, height: 28, rx: 4, fill: k === st.surface ? 'var(--accent)' : 'var(--border)', stroke: 'var(--text)', 'stroke-width': k === st.surface ? 3 : 1 }), lbl(bx + Math.min(w + 6, bw - 60), y + 28, `${Math.round(d)} m`, w > bw - 70 ? 'end' : 'start', 12));
    });
    svg.replaceChildren(...kids);
    $('mu').textContent = mu.toFixed(2); $('used').textContent = `${Math.round(fc.used * 100)}%`; $('state').textContent = STATE[fc.state][0];
    $('stop').textContent = `${Math.round(P.stoppingDistanceM(st.speed, mu))} m`; $('corner').textContent = `${Math.round(P.maxCornerSpeedKmh(st.radius, mu))} km/h`;
    const extra = st.tire === 'summer' && st.temp < 7 && st.surface !== 'snow' && st.surface !== 'ice' ? ' Summer tires are stiff below 7 °C, so they have lost some grip.' : st.tire === 'summer' && (st.surface === 'snow' || st.surface === 'ice') ? ' Summer tires have almost no snow or ice grip.' : st.tire === 'winter' && (st.surface === 'dry' || st.surface === 'wet') ? ' Winter tires give up a little dry and wet grip for their snow ability.' : '';
    const text = STATE[fc.state][1] + extra;
    if (msg.textContent !== text) msg.textContent = text;
    if (fc.state !== lastState) { lastState = fc.state; announce(`Tires are ${STATE[fc.state][0].toLowerCase()}`); }
    onUpdate && onUpdate({ ...st, mu, fc });
  }
  for (const [s, k] of [[sT, 'temp'], [sV, 'speed'], [sR, 'radius'], [sB, 'brake']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
