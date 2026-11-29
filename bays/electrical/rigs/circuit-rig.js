// Station 2 rig: a small circuit simulator. Battery, fuse, three lamps with switches, series or parallel, optional short.
import { el, flowingPath } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
const LAMP_X = [270, 370, 470];

export function mountCircuitRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'A battery, a fuse and three lamps with switches. The lamps can be wired in series or in parallel.' });
  host.append(svg);
  const st = { mode: 'parallel', on: [true, true, true], fuse: 15, short: false, blown: false };
  const wireG = el('g'), partG = el('g');
  svg.append(wireG, partG);
  let flows = [], sol = null;

  const controls = document.createElement('div'); controls.className = 'controls';
  const row = (label) => { const d = document.createElement('div'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', label); d.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center'; const s = document.createElement('span'); s.style.fontWeight = '600'; s.textContent = label + ':'; d.append(s); return d; };
  const tog = (text, id, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = text; b.addEventListener('click', fn); return b; };
  const modeRow = row('Wiring'), modeBtn = {};
  for (const [id, name] of [['series', 'Series'], ['parallel', 'Parallel']]) { modeBtn[id] = tog(name, 'mode-' + id, () => { st.mode = id; update(); announce(name + ' wiring.'); }); modeRow.append(modeBtn[id]); }
  const swRow = row('Lamp switches'), swBtn = [];
  st.on.forEach((_, i) => { const b = tog(`Lamp ${i + 1}`, 'sw-' + (i + 1), () => { st.on[i] = !st.on[i]; update(); }); swBtn.push(b); swRow.append(b); });
  const shortBtn = tog('Short circuit (wire across the battery)', 'short-btn', () => { st.short = !st.short; update(); announce(st.short ? 'Short circuit added.' : 'Short circuit removed.'); });
  const fuseWrap = document.createElement('div'); fuseWrap.className = 'slider';
  fuseWrap.innerHTML = '<label for="fuse-select"><span>Fuse rating</span></label><select id="fuse-select" style="min-height:44px;font:inherit;padding:.3rem;border-radius:8px;border:2px solid var(--border);background:var(--surface);color:var(--text)"></select>';
  const sel = fuseWrap.querySelector('select');
  for (const a of [5, 10, 15, 20, 30]) { const o = document.createElement('option'); o.value = a; o.textContent = `${a} A`; if (a === st.fuse) o.selected = true; sel.append(o); }
  sel.addEventListener('change', () => { st.fuse = Number(sel.value); update(); });
  const reset = document.createElement('button'); reset.type = 'button'; reset.className = 'btn secondary'; reset.id = 'fuse-reset'; reset.textContent = 'Replace the fuse';
  reset.addEventListener('click', () => { st.blown = false; update(); announce('Fuse replaced.'); });
  controls.append(modeRow, swRow, shortBtn, fuseWrap, reset);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['i', 'Current from the battery'], ['v', 'Battery terminal voltage'], ['f', 'Fuse']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'circuit-msg';
  host.append(controls, readouts, msg);

  function wire(d, carrying, dir = 1) {
    const path = el('path', { d, fill: 'none', stroke: carrying ? 'var(--pressure)' : 'var(--idle)', 'stroke-width': carrying ? 6 : 4, 'stroke-linecap': 'butt', 'stroke-linejoin': 'round' });
    wireG.append(path);
    if (carrying) { const f = flowingPath(path, { dash: '12 6' }); f.set(Math.min(200, 20 + 25 * sol.current), dir); flows.push(f); }
  }
  function draw() {
    wireG.replaceChildren(); partG.replaceChildren(); flows = [];
    const live = sol.current > 0;
    const series = st.mode === 'series';
    wire('M60 120 V60 H100', live);
    wire(`M150 60 H${series ? 580 : 470}${series ? ' V260 H60 V190' : ''}`, live);
    if (!series) { wire('M470 260 H60 V190', live); for (const x of LAMP_X) wire(`M${x} 60 V260`, live && st.on[LAMP_X.indexOf(x)]); }
    if (st.short) { const sp = el('path', { d: 'M185 60 V260', fill: 'none', stroke: 'var(--bad)', 'stroke-width': 7 }); wireG.append(sp); }
    // battery
    partG.append(el('rect', { x: 36, y: 120, width: 48, height: 70, rx: 4, fill: 'var(--surface-2)', ...stroke }),
      el('text', { x: 60, y: 142, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['+']), el('text', { x: 60, y: 180, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['−']),
      el('text', { x: 60, y: 210, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, ['Battery']));
    // fuse
    partG.append(el('rect', { x: 100, y: 48, width: 50, height: 24, rx: 4, fill: 'var(--surface)', ...stroke }),
      sol.blown ? el('path', { d: 'M108 56 l12 8 M140 56 l-12 8 M108 64 l12 -8', stroke: 'var(--bad)', 'stroke-width': 3, fill: 'none' }) : el('path', { d: 'M106 60 H144', stroke: 'var(--text)', 'stroke-width': 2 }),
      el('text', { x: 125, y: 40, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, [`Fuse ${st.fuse} A${sol.blown ? ' — BLOWN' : ''}`]));
    if (st.short) partG.append(el('text', { x: 190, y: 160, 'font-size': 14, 'font-weight': 700, fill: 'var(--bad)' }, ['SHORT ⚡']));
    // lamps and switches
    LAMP_X.forEach((x, i) => {
      const cy = series ? 60 : 170, lamp = sol.lamps[i], glow = Math.min(0.9, lamp.p / 55);
      partG.append(el('circle', { cx: x, cy, r: 34, fill: 'var(--oil)', 'fill-opacity': glow * 0.7 }),
        el('circle', { cx: x, cy, r: 22, fill: 'var(--surface)', ...stroke }),
        el('path', { d: `M${x - 10} ${cy + 8} l5 -14 l5 14 l5 -14 l5 14`, fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 }),
        el('text', { x, y: cy + (series ? 48 : 46), 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, [`Lamp ${i + 1}`]),
        el('text', { x, y: cy + (series ? 62 : 60), 'text-anchor': 'middle', 'font-size': 11 }, [lamp.on ? `${lamp.v.toFixed(1)} V, ${lamp.p.toFixed(0)} W` : 'switch open']));
      const sx = series ? x - 50 : x, sy = series ? 60 : 110;
      const closed = st.on[i];
      partG.append(el('circle', { cx: sx - 9, cy: sy, r: 4, fill: 'var(--text)' }), el('circle', { cx: sx + 9, cy: sy, r: 4, fill: 'var(--text)' }),
        el('line', { x1: sx - 9, y1: sy, x2: sx + 9, y2: closed ? sy : sy - 12, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      if (series) partG.append(el('rect', { x: sx - 14, y: sy - 10, width: 28, height: 20, fill: 'none' }));
    });
    // when switch is a horizontal part on a series wire, cover wire gap visually with surface background
  }
  let prevBlown = false;
  function update() {
    sol = P.solveCircuit({ mode: st.mode, lamps: st.on.map((on) => ({ on })), short: st.short, fuseA: st.fuse, blown: st.blown });
    if (sol.blown && !st.blown) { st.blown = true; announce(`Fuse blown. The circuit tried to draw ${sol.attempted.toFixed(0)} amps.`); }
    modeBtn.series.setAttribute('aria-pressed', String(st.mode === 'series')); modeBtn.parallel.setAttribute('aria-pressed', String(st.mode === 'parallel'));
    swBtn.forEach((b, i) => { b.setAttribute('aria-pressed', String(st.on[i])); b.textContent = `Lamp ${i + 1}: ${st.on[i] ? 'ON' : 'OFF'}`; });
    shortBtn.setAttribute('aria-pressed', String(st.short));
    draw();
    $('i').textContent = `${sol.current.toFixed(1)} A`; $('v').textContent = `${sol.terminalV.toFixed(1)} V`; $('f').textContent = sol.blown ? 'BLOWN' : `OK (${st.fuse} A)`;
    let text;
    if (sol.blown) text = st.short ? `Short circuit! With almost no resistance the circuit tried to draw about ${sol.attempted.toFixed(0)} A. The fuse melted and opened the circuit, which stopped the wires overheating.`
      : `Fuse blown: the lamps wanted ${sol.attempted.toFixed(0)} A but the fuse is rated ${st.fuse} A. A bigger lamp load needs a bigger fuse and thicker wires. Replace the fuse to try again.`;
    else if (sol.open) text = st.mode === 'series' ? 'A switch is open. In a series circuit there is only one path, so every lamp goes out.' : 'All switches are open, so no current flows.';
    else if (st.mode === 'series') text = `Series: the same ${sol.current.toFixed(1)} A flows through every lamp and they share the battery voltage, so each gets only about ${(sol.terminalV / 3).toFixed(1)} V and glows dimly. Open one switch and all go out.`;
    else text = `Parallel: each lamp is on its own branch and gets nearly the full ${sol.terminalV.toFixed(1)} V, so they are bright. The currents add up to ${sol.current.toFixed(1)} A, and one lamp can be off without affecting the others. This is how car lights are wired.`;
    msg.textContent = text;
    onUpdate && onUpdate({ ...st, sol });
  }
  const motor = createMotor((dt) => { for (const f of flows) { f.setAnimate(!motor.reduced); f.tick(dt); } }, { host, label: 'animation' });
  update();
}
