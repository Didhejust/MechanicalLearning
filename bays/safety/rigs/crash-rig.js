// Station 1 rig: speed and crush distance -> crash deceleration, energy, force, and what the occupant feels.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export function mountCrashRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'img', 'aria-label': 'A car hitting a wall, drawn before and after the crush, with a chart of the speed falling to zero over the length of the crash and bars comparing how hard a belted and an unbelted occupant is stopped.' });
  host.append(svg);
  const st = { speed: 50, crush: 0.6, mass: 1500 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const sV = mk('sl-speed', 'Speed at impact', 20, 120, 5, 50, 'km/h'), sC = mk('sl-crush', 'How far the front of the car crushes', 0.05, 1.2, 0.05, 0.6, 'm', (v) => v.toFixed(2)), sM = mk('sl-mass', 'Vehicle mass', 800, 2500, 100, 1500, 'kg');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { speed: 50, crush: 0.6, mass: 1500 }, vals); sV.set(st.speed, true); sC.set(st.crush, true); sM.set(st.mass, true); render(); }); row.append(b); };
  preset('p-city', 'City speed (30 km/h)', { speed: 30, crush: 0.3 }); preset('p-road', 'Country road (80 km/h)', { speed: 80, crush: 0.8 }); preset('p-motor', 'Motorway (110 km/h)', { speed: 110, crush: 0.8 }); preset('p-rigid', 'Rigid car: no crumple zone', { speed: 50, crush: 0.05 }); preset('p-long', 'Long crumple zone', { speed: 50, crush: 1.2 });
  controls.append(row, sV.el, sC.el, sM.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['energy', 'Energy to absorb'], ['decel', 'Car deceleration'], ['time', 'Crash lasts'], ['force', 'Average force on the car'], ['fall', 'Same as falling from'], ['belt', 'Belted occupant feels'], ['none', 'Unbelted occupant feels']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'crash-msg';
  host.append(controls, ro, msg);
  let lastBand = '';
  function render() {
    const E = P.kineticEnergyKj(st.mass, st.speed), a = P.crashDecelG(st.speed, st.crush), t = P.crashDurationMs(st.speed, st.crush), F = P.crashForceKn(st.mass, st.speed, st.crush), fall = P.equivalentFallM(st.speed);
    const gb = P.occupantPeakG({ speedKmh: st.speed, crumpleM: st.crush, restraint: 'belt' }), gn = P.occupantPeakG({ speedKmh: st.speed, crumpleM: st.crush, restraint: 'none' }), bb = P.injuryBand(gb), bn = P.injuryBand(gn);
    const kids = [lbl(160, 18, 'Car before and after', 'middle', 13)], ox = 20, oy = 60, carL = 200, sc = 100 / 1.2, shrink = st.crush * sc * 0.8;
    kids.push(el('rect', { x: ox + carL + 30, y: oy - 10, width: 14, height: 120, fill: 'var(--text-soft)' }), lbl(ox + carL + 37, oy + 135, 'wall', 'middle', 11, false));
    const car = (x, len, y, fillOp, dashed) => [el('rect', { x, y, width: len, height: 44, rx: 8, fill: 'var(--accent)', 'fill-opacity': fillOp, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': dashed ? '6 4' : null }), el('rect', { x: x + len - 76, y: y + 6, width: 50, height: 28, fill: 'var(--surface)', 'fill-opacity': 0.8, stroke: 'var(--text)', 'stroke-width': 1.5 }), el('circle', { cx: x + 30, cy: y + 46, r: 9, fill: 'var(--text)' }), el('circle', { cx: x + len - 30, cy: y + 46, r: 9, fill: 'var(--text)' })];
    kids.push(...car(ox, carL, oy, 0.12, true), ...car(ox + shrink, carL - shrink, oy + 70, 0.55, false));
    kids.push(lbl(ox + 95, oy + 62, 'before', 'middle', 11, false), lbl(ox + 95 + shrink / 2, oy + 133, `crushed ${st.crush.toFixed(2)} m`, 'middle', 11, false));
    kids.push(el('rect', { x: ox + carL - 60 + 0, y: oy + 70, width: 0, height: 0 }));
    // velocity chart
    const cx0 = 320, cy0 = 150, cw = 290, ch = 90; kids.push(lbl(cx0 + cw / 2, 18, 'Speed during the crash', 'middle', 13), el('line', { x1: cx0, y1: cy0 + ch, x2: cx0 + cw, y2: cy0 + ch, stroke: 'var(--text)' }), el('line', { x1: cx0, y1: cy0, x2: cx0, y2: cy0 + ch, stroke: 'var(--text)' }), el('path', { d: `M${cx0} ${cy0 + 4} L${cx0 + Math.min(cw, (t / 180) * cw)} ${cy0 + ch}`, stroke: 'var(--accent)', 'stroke-width': 4, fill: 'none' }), lbl(cx0 + cw, cy0 + ch + 16, `${Math.round(t)} ms`, 'end', 11, false), lbl(cx0 + cw, cy0 + 14, `${st.speed} km/h at impact`, 'end', 11, false));
    // deceleration bars
    const by = 300, bh = 100, maxG = Math.max(150, gn), s2 = bh / Math.log10(maxG + 1);
    kids.push(lbl(cx0 + 70, 62, 'Deceleration (g)', 'middle', 12));
    [['Car', a, 'var(--accent)'], ['Belted', gb, bb.id === 'low' ? 'var(--good)' : 'var(--oil)'], ['Unbelted', gn, 'var(--bad)']].forEach(([n, g, c], i) => { const x = cx0 + i * 90, h = Math.log10(g + 1) * s2 * 0.9; kids.push(el('rect', { x: x + 20, y: oy + 78 - 0 + 8 - h * 0.62, width: 44, height: h * 0.62, fill: c, 'fill-opacity': 0.85, stroke: 'var(--text)' }), lbl(x + 42, oy + 100, n, 'middle', 11), lbl(x + 42, oy + 78 + 8 - h * 0.62 - 4, `${g.toFixed(g < 100 ? 0 : 0)} g`, 'middle', 11)); });
    svg.replaceChildren(...kids);
    $('energy').textContent = `${E.toFixed(0)} kJ`; $('decel').textContent = `${a.toFixed(0)} g`; $('time').textContent = `${Math.round(t)} ms`; $('force').textContent = `${F.toFixed(0)} kN`; $('fall').textContent = `${fall.toFixed(1)} m`; $('belt').textContent = `${gb.toFixed(0)} g`; $('none').textContent = `${gn.toFixed(0)} g`;
    const bits = [`At ${st.speed} km/h a ${st.mass} kg car carries ${E.toFixed(0)} kJ. Crushing ${st.crush.toFixed(2)} m brings it to rest in ${Math.round(t)} ms at an average ${a.toFixed(0)} g. Hitting a wall at this speed is like falling ${fall.toFixed(1)} m.`, `A belted occupant feels about ${gb.toFixed(0)} g: ${bb.label.toLowerCase()}. An unbelted occupant keeps moving and stops against the interior at about ${gn.toFixed(0)} g: ${bn.label.toLowerCase()}.`];
    if (a > 45) bits.push('The crumple zone is too short for this speed, so the deceleration is dangerously high.');
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (bb.id !== lastBand) { lastBand = bb.id; announce(`Belted occupant: ${bb.label}`); }
    onUpdate && onUpdate({ ...st, E, a, t, F, fall, gb, gn });
  }
  for (const [s, k] of [[sV, 'speed'], [sC, 'crush'], [sM, 'mass']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
