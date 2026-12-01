// Station 3 rig: exhaust path with two oxygen sensors and a catalytic converter; toggle faults.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

export function mountEmissionsRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 170', role: 'img', 'aria-label': 'Exhaust path: engine, front oxygen sensor, catalytic converter, rear oxygen sensor, tailpipe.' });
  const scope = el('svg', { viewBox: '0 0 640 200', role: 'img', 'aria-label': 'Oscilloscope trace of the front oxygen sensor (solid line) and rear oxygen sensor (dashed line) voltage.' });
  host.append(svg, scope);
  const faults = { vacuumLeak: false, badO2: false, failingCat: false };
  const defs = [['vacuumLeak', 'Vacuum leak'], ['badO2', 'Bad front O₂ sensor'], ['failingCat', 'Failing catalytic converter']];
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Faults to add'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const fbtn = {};
  for (const [k, n] of defs) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'fault-' + k; b.textContent = n; b.addEventListener('click', () => { faults[k] = !faults[k]; sync(); render(); }); fbtn[k] = b; grp.append(b); }
  const sync = () => Object.entries(fbtn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(faults[k])));
  const animHost = document.createElement('div');
  controls.append(grp, animHost);
  const lamp = document.createElement('p'); lamp.id = 'mil'; lamp.className = 'callout'; lamp.setAttribute('role', 'status');
  const codesEl = document.createElement('ul'); codesEl.id = 'codes'; codesEl.style.cssText = 'margin:.4rem 0';
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['trim', 'Extra fuel the computer adds'], ['cat', 'Converter cleaning'], ['co', 'Tailpipe CO'], ['hc', 'Tailpipe HC'], ['nox', 'Tailpipe NOx']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  host.append(controls, lamp, codesEl, readouts);
  sync();

  let t = 0, s = P.systemState(), lastMil = null;
  function drawPipe() {
    const bad = faults.failingCat;
    svg.replaceChildren(
      el('rect', { x: 10, y: 50, width: 90, height: 70, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('text', { x: 55, y: 90, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: 'var(--text)' }, ['Engine']),
      el('path', { d: 'M100 85H600', stroke: 'var(--text)', 'stroke-width': 10, fill: 'none' }),
      el('path', { d: 'M100 85H600', stroke: 'var(--surface)', 'stroke-width': 4, fill: 'none', 'stroke-dasharray': '10 8' }),
      el('circle', { cx: 190, cy: 85, r: 14, fill: faults.badO2 ? 'var(--bad)' : 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('text', { x: 190, y: 55, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, ['Front O₂ sensor' + (faults.badO2 ? ' (bad)' : '')]),
      el('rect', { x: 270, y: 55, width: 120, height: 60, rx: 10, fill: 'var(--surface)' }),
      el('rect', { x: 270, y: 55, width: 120, height: 60, rx: 10, fill: bad ? 'var(--bad)' : 'var(--good)', 'fill-opacity': 0.5, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': bad ? '8 5' : '' }),
      el('text', { x: 330, y: 82, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, ['Catalytic']),
      el('text', { x: 330, y: 100, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, [bad ? 'converter (failing)' : 'converter']),
      el('circle', { cx: 470, cy: 85, r: 14, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('text', { x: 470, y: 55, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, ['Rear O₂ sensor']),
      el('text', { x: 590, y: 130, 'text-anchor': 'end', 'font-size': 13, fill: 'var(--text)' }, ['Tailpipe ▶']),
      faults.vacuumLeak ? el('g', {}, [el('path', { d: 'M40 45 q-8 -20 -20 -22', stroke: 'var(--text)', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '4 3' }), el('text', { x: 108, y: 26, 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, ['Extra air sneaks in (vacuum leak)'])]) : el('g'),
      el('text', { x: 190, y: 150, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text-soft)' }, ['Before the converter']), el('text', { x: 470, y: 150, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text-soft)' }, ['After the converter']));
  }
  function drawScope() {
    const X0 = 50, X1 = 620, Y0 = 170, Y1 = 20, W = 4, sx = (tt) => X0 + ((tt - (t - W)) / W) * (X1 - X0), sy = (v) => Y0 - v * (Y0 - Y1) / 1;
    const pts = (mode) => { let d = ''; for (let tt = t - W; tt <= t; tt += 0.04) d += `${d ? 'L' : 'M'}${sx(tt).toFixed(1)} ${sy(P.o2Voltage(mode, tt)).toFixed(1)}`; return d; };
    const kids = [el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' })];
    for (const v of [0, 0.45, 1]) kids.push(el('line', { x1: X0, y1: sy(v), x2: X1, y2: sy(v), stroke: 'var(--border)' }), el('text', { x: X0 - 6, y: sy(v) + 4, 'text-anchor': 'end', 'font-size': 12, fill: 'var(--text)' }, [v.toFixed(2).replace(/0$/, '') + ' V']));
    kids.push(el('path', { d: pts(s.upstream), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }),
      el('path', { d: pts(s.downstream), fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 4, 'stroke-dasharray': '10 6' }),
      el('text', { x: X0 + 6, y: 14, 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, ['Front sensor (solid)  ·  Rear sensor (dashed)']),
      el('text', { x: X1, y: 192, 'text-anchor': 'end', 'font-size': 12, fill: 'var(--text-soft)' }, ['Last 4 seconds']));
    scope.replaceChildren(...kids);
  }
  function render() {
    s = P.systemState(faults);
    drawPipe(); drawScope();
    lamp.textContent = s.mil ? '🔴 CHECK ENGINE light is ON. The computer stored: ' + s.codes.map((c) => c.code).join(', ') : '⚪ CHECK ENGINE light is off. No fault codes stored. The front sensor flips quickly between rich and lean; the rear sensor stays steady because the converter is working.';
    codesEl.replaceChildren(...s.codes.map((c) => { const li = document.createElement('li'); li.innerHTML = '<strong></strong> <span></span>'; li.querySelector('strong').textContent = `${c.code}: ${c.title}.`; li.querySelector('span').textContent = c.meaning; return li; }));
    $('trim').textContent = `+${s.trim}%`; $('cat').textContent = `${Math.round(s.catEff * 100)}%`;
    $('co').textContent = `${Math.round(s.tailpipe.co * 100)}%`; $('hc').textContent = `${Math.round(s.tailpipe.hc * 100)}%`; $('nox').textContent = `${Math.round(s.tailpipe.nox * 100)}%`;
    if (lastMil !== null && s.mil !== lastMil) announce(s.mil ? 'Check engine light on' : 'Check engine light off');
    lastMil = s.mil;
    onUpdate && onUpdate({ faults: { ...faults }, ...s });
  }
  sync();
  const motor = createMotor((dt) => { t += dt; drawScope(); }, { host: animHost, label: 'trace' });
  render();
}
