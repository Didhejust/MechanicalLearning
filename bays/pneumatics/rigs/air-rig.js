// Station 1 rig (tabs): squeeze test of air vs oil, and the compressor / governor / tank cycle.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 13, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const readouts = (items) => { const d = document.createElement('div'); d.className = 'readouts'; d.innerHTML = items.map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join(''); return { root: d, set: (k, v) => { d.querySelector('#ro-' + k).textContent = v; } }; };
const callout = (id) => { const p = document.createElement('p'); p.className = 'callout'; p.id = id; p.setAttribute('role', 'status'); return p; };
const setText = (n, t) => { if (n.textContent !== t) n.textContent = t; };

function squeezePanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': 'Two identical cylinders with pistons. One traps air and one traps oil. As you raise the pressure the air piston sinks a long way while the oil piston barely moves.' });
  const st = { bar: 0 };
  const sP = createSlider({ label: 'Push on both pistons (pressure)', min: 0, max: 10, step: 0.5, value: 0, unit: 'bar', format: (v) => v.toFixed(1), valueText: (v) => `${v.toFixed(1)} bar, about ${Math.round(v * 14.5)} psi` });
  sP.el.id = 'sl-push';
  const ro = readouts([['air', 'Air volume left'], ['oil', 'Oil volume left'], ['air-psi', 'Pressure (psi)']]);
  const msg = callout('squeeze-msg');
  root.append(svg, sP.el, ro.root, msg);
  function cyl(cx, f, kind) {
    const top = 50, h = 190, fh = Math.max(4, h * f), py = top + h - fh;
    const g = el('g');
    g.append(el('rect', { x: cx - 60, y: py, width: 120, height: fh, fill: kind === 'air' ? 'var(--return)' : 'var(--oil)', 'fill-opacity': kind === 'air' ? 0.35 : 0.85 }));
    if (kind === 'air') { const n = Math.round(10 + 40 * f); for (let i = 0; i < n; i++) g.append(el('circle', { cx: cx - 50 + ((i * 37) % 100), cy: py + 6 + ((i * 53) % Math.max(4, fh - 12)), r: 2, fill: 'var(--text)' })); }
    g.append(el('path', { d: `M${cx - 60} ${top - 10}V${top + h}H${cx + 60}V${top - 10}`, stroke: 'var(--text)', 'stroke-width': 4, fill: 'none' }),
      el('rect', { x: cx - 58, y: py - 14, width: 116, height: 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('line', { x1: cx, y1: py - 14, x2: cx, y2: 20, stroke: 'var(--text)', 'stroke-width': 6 }),
      lbl(cx, top + h + 22, kind === 'air' ? `Air: ${(f * 100).toFixed(0)}% of its volume` : `Oil: ${(f * 100).toFixed(3)}% of its volume`, 'middle', 14));
    return g;
  }
  function render() {
    const fa = P.airVolumeFraction(st.bar), fo = P.oilVolumeFraction(st.bar);
    svg.replaceChildren(cyl(170, fa, 'air'), cyl(470, fo, 'oil'));
    ro.set('air', `${(fa * 100).toFixed(0)}%`); ro.set('oil', `${(fo * 100).toFixed(3)}%`); ro.set('air-psi', `${Math.round(st.bar * P.PSI_PER_BAR)} psi`);
    setText(msg, st.bar === 0 ? 'Push on the pistons. Same push, very different result.' : `At ${st.bar.toFixed(1)} bar the air has been squeezed to ${(fa * 100).toFixed(0)}% of its size, but the oil only lost ${((1 - fo) * 100).toFixed(4)}%. Compressed air acts like a spring: it stores energy, but it has to be squeezed (and filled) first, so air brakes respond a little more slowly than hydraulic ones.`);
  }
  sP.el.addEventListener('change', (e) => { st.bar = e.detail.value; render(); });
  return { root, render, tick() {} };
}

function tankPanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'Air compressor feeding a storage tank through a governor. A chart shows tank pressure rising to the cut-out value, 125 psi, and the compressor idling until pressure falls to the cut-in value, 100 psi.' });
  const st = { psi: 105, loaded: true, rpm: 1000, leak: 0, t: 0, hist: [] };
  const SCALE = 6, HIST = 150;
  const sR = createSlider({ label: 'Engine speed', min: 700, max: 2000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  const sL = createSlider({ label: 'Air leak', min: 0, max: 1, step: 0.05, value: 0, unit: 'psi per second', format: (v) => v.toFixed(2) });
  sR.el.id = 'sl-rpm'; sL.el.id = 'sl-leak';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, t, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = t; b.addEventListener('click', fn); row.append(b); };
  mk('brake-app', 'Press the brake pedal', () => { st.psi = Math.max(0, st.psi - P.applicationDrop(60)); update(); announce('Brake applied, air used'); });
  mk('drain', 'Drain tank to 85 psi', () => { st.psi = 85; update(); });
  const note = document.createElement('p'); note.style.cssText = 'margin:.3rem 0;font-size:.9rem'; note.textContent = 'Time runs fast: 1 second here is 6 seconds on the truck.';
  const ro = readouts([['psi', 'Tank pressure'], ['comp', 'Compressor'], ['eta', 'Time to reach cut-out']]);
  const msg = callout('tank-msg');
  const animHost = document.createElement('div'); row.append(animHost);
  root.append(svg, sR.el, sL.el, row, note, ro.root, msg);
  let lastComp = null;
  function update() { st.loaded = P.governor(st.loaded, st.psi); }
  function render() {
    update();
    const X0 = 70, X1 = 620, Y0 = 300, Y1 = 150, ymax = 140, sx = (t) => X0 + ((t - (st.t - HIST)) / HIST) * (X1 - X0), sy = (p) => Y0 - (p / ymax) * (Y0 - Y1);
    const kids = [
      el('rect', { x: 20, y: 40, width: 100, height: 60, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(70, 76, 'Compressor', 'middle', 14),
      el('rect', { x: 140, y: 52, width: 60, height: 36, rx: 6, fill: st.loaded ? 'var(--good)' : 'var(--surface)', 'fill-opacity': st.loaded ? 0.55 : 1, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': st.loaded ? '' : '5 4' }),
      lbl(170, 106, 'Governor', 'middle', 12), lbl(170, 120, st.loaded ? 'says: PUMP' : 'says: IDLE', 'middle', 12, false),
      el('path', { d: 'M120 70H140M200 70H300', stroke: 'var(--text)', 'stroke-width': 8, fill: 'none' }),
      el('rect', { x: 300, y: 40, width: 200, height: 60, rx: 30, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: 304, y: 44, width: Math.max(0, 192 * st.psi / 130), height: 52, rx: 26, fill: 'var(--return)', 'fill-opacity': 0.55 }),
      lbl(400, 76, `Air tank: ${Math.round(st.psi)} psi`, 'middle', 15),
      lbl(560, 62, 'To the brakes ▶', 'middle', 12, false), el('path', { d: 'M500 70H530', stroke: 'var(--text)', 'stroke-width': 8 }),
      el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }),
      el('rect', { x: X0, y: sy(P.CUT_OUT), width: X1 - X0, height: sy(P.CUT_IN) - sy(P.CUT_OUT), fill: 'var(--good)', 'fill-opacity': 0.15 }),
      el('line', { x1: X0, y1: sy(P.CUT_OUT), x2: X1, y2: sy(P.CUT_OUT), stroke: 'var(--text)', 'stroke-dasharray': '6 4' }), lbl(X1, sy(P.CUT_OUT) - 4, 'Cut-out 125 psi', 'end', 12),
      el('line', { x1: X0, y1: sy(P.CUT_IN), x2: X1, y2: sy(P.CUT_IN), stroke: 'var(--text)', 'stroke-dasharray': '6 4' }), lbl(X1, sy(P.CUT_IN) + 14, 'Cut-in 100 psi', 'end', 12),
      el('line', { x1: X0, y1: sy(P.LOW_AIR), x2: X1, y2: sy(P.LOW_AIR), stroke: 'var(--bad)', 'stroke-dasharray': '2 4' }), lbl(X1, sy(P.LOW_AIR) - 4, 'Low-air warning 60 psi', 'end', 11, false),
      lbl(X0 - 6, sy(0) + 4, '0', 'end', 11, false), lbl(X0 - 6, sy(100) + 4, '100', 'end', 11, false), lbl((X0 + X1) / 2, 322, 'Tank pressure over the last 150 seconds of truck time', 'middle', 12, false)];
    if (st.hist.length > 1) kids.push(el('path', { d: st.hist.map(([t, p], i) => `${i ? 'L' : 'M'}${sx(t).toFixed(1)} ${sy(p).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }));
    svg.replaceChildren(...kids);
    ro.set('psi', `${st.psi.toFixed(0)} psi`); ro.set('comp', st.loaded ? 'PUMPING' : 'IDLING');
    ro.set('eta', st.loaded && st.psi < P.CUT_OUT ? `${Math.round(P.timeToFill(st.psi, P.CUT_OUT, st.rpm) / (1 - Math.min(0.9, st.leak / P.fillRate(st.rpm))))} s` : '–');
    setText(msg, st.psi < P.LOW_AIR ? 'Pressure is below 60 psi. The low-air warning is on. On a real truck the spring brakes would soon start to apply.'
      : st.loaded ? `The governor is telling the compressor to pump because pressure is below ${P.CUT_OUT} psi. It keeps pumping until the tank reaches ${P.CUT_OUT} psi (cut-out).` : `The tank is full enough, so the governor has unloaded the compressor. It will start pumping again when pressure falls to ${P.CUT_IN} psi (cut-in).`);
    if (lastComp !== null && lastComp !== st.loaded) announce(st.loaded ? 'Compressor pumping' : 'Compressor idling');
    lastComp = st.loaded;
  }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  sL.el.addEventListener('change', (e) => { st.leak = e.detail.value; render(); });
  return { root, render, tick(dt) {
    const d = dt * SCALE;
    update(); st.psi = P.stepTank(st.psi, { loaded: st.loaded, rpm: st.rpm, leak: st.leak, dt: d }); update();
    st.t += d; st.hist.push([st.t, st.psi]); while (st.hist.length && st.hist[0][0] < st.t - HIST - 2) st.hist.shift();
    render();
  } };
}

export function mountAirRig(host) {
  host.classList.add('rig');
  const panels = { squeeze: squeezePanel(), tank: tankPanel() };
  const order = ['squeeze', 'tank'];
  const tabs = mountTabs(host, { label: 'Air system demos', tabs: [
    { id: 'squeeze', label: 'Air vs oil', root: panels.squeeze.root, onShow: () => panels.squeeze.render() },
    { id: 'tank', label: 'Compressor and tank', root: panels.tank.root, onShow: () => panels.tank.render() },
  ] });
  const motorHost = document.createElement('div'); host.append(motorHost);
  const motor = createMotor((dt) => { const p = panels[order[tabs.current]]; p.tick && p.tick(dt); }, { host: motorHost, label: 'animation' });
  if (motor.reduced) motor.pause();
}
