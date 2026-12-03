// Station 2 rig: beam type, aim, load, lens clarity and speed -> how far you can see and whether you can stop in it.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
export function mountBeamRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'A road seen from above at night. A car on the left shines its beam. A blue marker shows how far you can see a target, a red marker shows where the car would stop, and a scale below shows distance in metres.' });
  host.append(svg);
  const st = { lamp: 'halogen', beam: 'low', target: 'pedestrian', aim: 0, load: 0, clarity: 100, speed: 80 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const group = (name, items, key, pre) => {
    const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
    const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l);
    const btns = {}; for (const [k, v] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = v; b.addEventListener('click', () => { st[key] = k; render(); }); btns[k] = b; g.append(b); }
    return { g, btns };
  };
  const gl = group('Lamp', Object.fromEntries(Object.entries(P.LAMPS).map(([k, v]) => [k, v.name])), 'lamp', 'bl'), gb = group('Beam', { low: 'Low beam', high: 'High beam' }, 'beam', 'bm'), gt = group('Target', Object.fromEntries(Object.entries(P.TARGETS).map(([k, v]) => [k, v.name])), 'target', 'tg');
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const sA = mk('sl-aim', 'Aim adjustment (positive = up)', -2, 2, 0.1, 0, '°', (x) => x.toFixed(1)), sL = mk('sl-load', 'Weight in the rear (nose rises)', 0, 300, 10, 0, 'kg'), sC = mk('sl-clarity', 'Lens clarity', 40, 100, 5, 100, '%'), sS = mk('sl-speed', 'Speed', 30, 130, 5, 80, 'km/h');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sA.set(st.aim, true); sL.set(st.load, true); sC.set(st.clarity, true); sS.set(st.speed, true); render(); }); row.append(b); };
  preset('p-good', 'Clean and aimed right', { lamp: 'halogen', beam: 'low', target: 'pedestrian', aim: 0, load: 0, clarity: 100, speed: 60 });
  preset('p-fast', 'Fast on a dark road', { lamp: 'halogen', beam: 'low', target: 'pedestrian', aim: 0, load: 0, clarity: 100, speed: 100 });
  preset('p-old', 'Yellowed lenses, aimed low', { lamp: 'halogen', beam: 'low', target: 'pedestrian', aim: -1.5, load: 0, clarity: 55, speed: 80 });
  preset('p-loaded', 'Loaded boot, nose up', { lamp: 'halogen', beam: 'low', target: 'pedestrian', aim: 0, load: 250, clarity: 100, speed: 80 });
  controls.append(row, gl.g, gb.g, gt.g, sA.el, sL.el, sC.el, sS.el); gl.g.style.marginTop = '.4rem';
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['see', 'You first see the target at'], ['stop', 'Stopping distance (with reaction)'], ['safe', 'Fastest safe speed'], ['glare', 'Glare to oncoming drivers'], ['aim', 'Effective aim error'], ['verdict', 'Verdict']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'beam-msg';
  host.append(controls, ro, msg);

  let lastV = '';
  function render() {
    for (const [g, k] of [[gl, 'lamp'], [gb, 'beam'], [gt, 'target']]) for (const [id, b] of Object.entries(g.btns)) b.setAttribute('aria-pressed', String(id === st[k]));
    const err = P.aimError(st.aim, st.load), see = P.seeingDistanceM({ lamp: st.lamp, beam: st.beam, target: st.target, clarityPct: st.clarity, errDeg: err }), stop = P.stoppingDistanceM(st.speed), safe = P.safeSpeedKmh(see), glare = P.glarePct(err, st.beam), over = stop > see;
    const kids = [], X0 = 50, X1 = 610, MAXD = 200, x = (d) => X0 + (Math.min(d, MAXD) / MAXD) * (X1 - X0), cy = 130;
    kids.push(lbl(320, 18, 'Road from above', 'middle', 13), el('rect', { x: X0, y: cy - 50, width: X1 - X0, height: 100, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('line', { x1: X0, y1: cy, x2: X1, y2: cy, stroke: 'var(--text-soft)', 'stroke-dasharray': '16 12', 'stroke-width': 2 }));
    // beam wedge: length shows seeing distance
    const spread = st.beam === 'high' ? 38 : 30, bx = x(Math.min(see, MAXD));
    kids.push(el('path', { d: `M${X0 + 30} ${cy + 20} L${bx} ${cy + 20 - spread} L${bx} ${cy + 20 + spread} Z`, fill: 'var(--oil)', 'fill-opacity': 0.28, stroke: 'var(--oil)' }));
    kids.push(el('rect', { x: X0, y: cy + 4, width: 34, height: 32, rx: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(X0 + 17, cy + 24, 'You', 'middle', 11));
    kids.push(el('circle', { cx: bx, cy: cy + 20, r: 8, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(bx, cy - 58, `see ${Math.round(see)} m`, 'middle', 12));
    kids.push(el('line', { x1: x(stop), y1: cy - 50, x2: x(stop), y2: cy + 50, stroke: over ? 'var(--bad)' : 'var(--good)', 'stroke-width': 4 }), lbl(x(stop), cy + 68, `stop ${Math.round(stop)} m`, 'middle', 12));
    for (let d = 0; d <= MAXD; d += 50) kids.push(el('line', { x1: x(d), y1: 215, x2: x(d), y2: 223, stroke: 'var(--text)' }), lbl(x(d), 238, `${d} m`, 'middle', 11, false));
    kids.push(el('line', { x1: X0, y1: 215, x2: X1, y2: 215, stroke: 'var(--text)' }));
    kids.push(lbl(320, 275, over ? `Overdriving the headlights: you stop ${Math.round(stop - see)} m after you see the target.` : `You can stop ${Math.round(see - stop)} m before the target.`, 'middle', 13), lbl(320, 300, `Glare to oncoming drivers: ${glare}%`, 'middle', 12, false));
    svg.replaceChildren(...kids);
    $('see').textContent = `${Math.round(see)} m`; $('stop').textContent = `${Math.round(stop)} m`; $('safe').textContent = `${Math.round(safe)} km/h`; $('glare').textContent = `${glare}%`; $('aim').textContent = `${err >= 0 ? '+' : '−'}${Math.abs(err).toFixed(1)}°`; $('verdict').textContent = over ? 'Overdriving' : 'Can stop in time';
    const bits = [`With ${st.beam} beams you first notice a ${P.TARGETS[st.target].name.toLowerCase()} at ${Math.round(see)} m.`];
    bits.push(over ? `At ${st.speed} km/h it takes ${Math.round(stop)} m to stop, so you would hit it. The fastest safe speed is about ${Math.round(safe)} km/h.` : `At ${st.speed} km/h you need ${Math.round(stop)} m to stop, which fits.`);
    if (err > 0.5 && st.beam === 'low') bits.push('The beam is aimed high, so you see farther but oncoming drivers are dazzled.');
    if (err < -0.5) bits.push('The beam is aimed low and lights the road close to the car but not far ahead.');
    if (st.clarity < 80) bits.push('A cloudy lens scatters light, so less of it reaches the road.');
    if (st.load > 100) bits.push('Weight in the rear tips the nose up and raises the beam.');
    const text = bits.join(' ');
    if (msg.textContent !== text) msg.textContent = text;
    const v = over ? 'over' : 'ok'; if (v !== lastV) { lastV = v; announce(over ? 'Overdriving the headlights' : 'You can stop in time'); }
    onUpdate && onUpdate({ ...st, err, see, stop, safe, glare, over });
  }
  for (const [s, k] of [[sA, 'aim'], [sL, 'load'], [sC, 'clarity'], [sS, 'speed']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
