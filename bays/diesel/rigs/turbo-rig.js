// Station 2 rig: turbocharger with turbine, compressor, wastegate, intercooler, boost gauge and lag chart.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const HIST = 12; // seconds of boost history
export function mountTurboRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 436', role: 'img', 'aria-label': 'Turbocharger. Exhaust from the engine spins a turbine on the right. A shaft spins a compressor on the left, which pushes extra air into the engine. A wastegate bypass opens to limit boost. A gauge and a chart show boost pressure over time.' });
  host.append(svg);
  const st = { rpm: 2000, load: 0.2, wg: 0.8, ic: true, n: 0, ang: 0, hist: [], t: 0, floorT: null, lag: null, lagTarget: 0 };
  st.n = P.turboTarget(P.exhaustEnergy(st.rpm, st.load));
  const controls = document.createElement('div'); controls.className = 'controls';
  const sR = createSlider({ label: 'Engine speed', min: 1000, max: 4000, step: 100, value: st.rpm, unit: 'rpm', format: (v) => v.toLocaleString() });
  const sL = createSlider({ label: 'Throttle (engine load)', min: 0, max: 100, step: 5, value: st.load * 100, unit: '%' , valueText: (v) => `${v} percent throttle` });
  const sW = createSlider({ label: 'Wastegate opens at (boost limit)', min: 0.3, max: 1.2, step: 0.05, value: st.wg, unit: 'bar', format: (v) => v.toFixed(2) });
  sR.el.id = 'sl-rpm'; sL.el.id = 'sl-load'; sW.el.id = 'sl-wg';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, t, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.id = id; b.textContent = t; b.addEventListener('click', fn); row.append(b); return b; };
  mk('floor', 'Floor it!', 'btn', () => { st.floorT = 0; st.lag = null; sL.set(100); });
  mk('lift', 'Lift off', 'btn secondary', () => { st.floorT = null; sL.set(10); });
  const bIc = mk('ic', 'Intercooler on', 'toggle', () => { st.ic = !st.ic; sync(); });
  const animHost = document.createElement('div'); row.append(animHost);
  controls.append(sR.el, sL.el, sW.el, row);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['boost', 'Boost pressure'], ['turbo', 'Turbo speed'], ['gain', 'Air density vs no turbo'], ['power', 'Power vs no turbo'], ['temp', 'Air entering engine'], ['lag', 'Turbo lag (time to boost)']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'turbo-msg';
  host.append(controls, readouts, msg);

  const blade = (cx, cy, r, a, kind) => el('g', { transform: `translate(${cx} ${cy}) rotate(${a})` }, [
    el('circle', { r, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
    ...[0, 60, 120, 180, 240, 300].map((d) => el('path', { d: kind === 'turbine' ? `M0 0 L${r - 4} -6` : `M0 0 Q${r / 2} -${r / 3} ${r - 4} -4`, transform: `rotate(${d})`, stroke: 'var(--text)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' })),
    el('circle', { r: 4, fill: 'var(--text)' })]);
  const lbl = (x, y, t, a = 'middle', sz = 13, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
  let lastMsg = '';
  function calc() {
    const energy = P.exhaustEnergy(st.rpm, st.load), target = P.turboTarget(energy);
    const pr = P.boostPressureRatio(st.n, st.wg), prTarget = P.boostPressureRatio(target, st.wg);
    const wgOpen = 1 + (P.MAX_PR - 1) * st.n * st.n > 1 + st.wg / P.BAR + 1e-9;
    const charge = P.chargeTempC(pr, 25, st.ic), gain = P.airMassGain(pr, 25, charge);
    return { energy, target, pr, prTarget, boost: P.boostBar(pr), wgOpen, charge, gain, targetBoost: P.boostBar(prTarget) };
  }
  function render() {
    const c = calc();
    const kids = [];
    // pipes
    const pipe = (d, dash) => el('path', { d, stroke: 'var(--text)', 'stroke-width': 9, fill: 'none', 'stroke-linejoin': 'round' });
    kids.push(pipe('M20 70H80'), pipe(`M110 98V150H260`), pipe('M380 170H530V98'), pipe('M558 70H620'), pipe('M455 170V210H590V70'));
    kids.push(el('line', { x1: 138, y1: 70, x2: 502, y2: 70, stroke: 'var(--text)', 'stroke-width': 6 }), el('text', { x: 320, y: 62, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--text)' }, ['Shaft joins both wheels']));
    kids.push(blade(110, 70, 28, st.ang, 'compressor'), blade(530, 70, 28, st.ang, 'turbine'));
    kids.push(lbl(110, 30, 'Compressor (pushes air in)'), lbl(530, 30, 'Turbine (spun by exhaust)'), lbl(50, 58, 'Air in', 'middle', 12, false), lbl(595, 58, 'Exhaust out', 'middle', 12, false));
    kids.push(el('rect', { x: 260, y: 120, width: 120, height: 100, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(320, 176, 'Engine', 'middle', 16));
    // intercooler
    kids.push(el('rect', { x: 150, y: 138, width: 70, height: 24, fill: st.ic ? 'var(--return)' : 'var(--surface)', 'fill-opacity': st.ic ? 0.7 : 1, stroke: 'var(--text)', 'stroke-width': 2.5, 'stroke-dasharray': st.ic ? '' : '5 4' }), lbl(185, 182, st.ic ? 'Intercooler (on)' : 'Intercooler (off)', 'middle', 12, false));
    // wastegate valve
    kids.push(el('rect', { x: 505, y: c.wgOpen ? 196 : 203, width: 30, height: c.wgOpen ? 28 : 14, fill: c.wgOpen ? 'var(--warn-bg)' : 'var(--text)', stroke: 'var(--text)', 'stroke-width': 2 }),
      lbl(520, 246, c.wgOpen ? 'Wastegate OPEN: exhaust bypasses turbine' : 'Wastegate closed', 'middle', 12, true));
    // flow arrows (dashes)
    const moving = Math.min(1, c.energy * 1.2);
    kids.push(el('path', { d: 'M20 70H80', stroke: 'var(--surface)', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '8 8' }),
      el('path', { d: 'M110 98V150H260', stroke: moving > 0.05 ? 'var(--return)' : 'var(--surface)', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '8 8' }),
      el('path', { d: 'M380 170H530V98', stroke: 'var(--pressure)', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '8 8' }));
    // gauge
    const gx = 120, gy = 374, gr = 70, max = 2, ang = (b) => -90 + Math.min(1, b / max) * 180;
    const pol = (a, r) => `${(gx + r * Math.sin((a * Math.PI) / 180)).toFixed(1)} ${(gy - r * Math.cos((a * Math.PI) / 180)).toFixed(1)}`;
    kids.push(el('path', { d: `M${pol(-90, gr)} A${gr} ${gr} 0 0 1 ${pol(90, gr)} Z`, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }));
    for (const b of [0, 0.5, 1, 1.5, 2]) { kids.push(el('line', { x1: pol(ang(b), gr - 8).split(' ')[0], y1: pol(ang(b), gr - 8).split(' ')[1], x2: pol(ang(b), gr).split(' ')[0], y2: pol(ang(b), gr).split(' ')[1], stroke: 'var(--text)', 'stroke-width': 2 }), el('text', { x: pol(ang(b), gr - 20).split(' ')[0], y: Number(pol(ang(b), gr - 20).split(' ')[1]) + 4, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--text)' }, [String(b)])); }
    kids.push(el('line', { x1: gx, y1: gy, x2: pol(ang(c.boost), gr - 14).split(' ')[0], y2: pol(ang(c.boost), gr - 14).split(' ')[1], stroke: 'var(--bad)', 'stroke-width': 4, 'stroke-linecap': 'round' }), el('circle', { cx: gx, cy: gy, r: 6, fill: 'var(--text)' }),
      lbl(gx, gy + 20, `Boost ${c.boost.toFixed(2)} bar`, 'middle', 14), lbl(gx, 276, 'Boost gauge (bar)', 'middle', 12, false));
    // chart
    const X0 = 290, X1 = 620, Y0 = 409, Y1 = 284, ymax = 1.4, sx = (t) => X0 + ((t - (st.t - HIST)) / HIST) * (X1 - X0), sy = (b) => Y0 - Math.min(b, ymax) / ymax * (Y0 - Y1);
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }),
      el('line', { x1: X0, y1: sy(st.wg), x2: X1, y2: sy(st.wg), stroke: 'var(--text-soft)', 'stroke-dasharray': '4 4' }), lbl(X1, sy(st.wg) - 4, 'Wastegate limit', 'end', 11, false),
      lbl(X0 - 6, sy(0) + 4, '0', 'end', 11, false), lbl(X0 - 6, sy(1) + 4, '1', 'end', 11, false), lbl((X0 + X1) / 2, 276, 'Boost (bar) over the last 12 seconds', 'middle', 12, false));
    if (st.hist.length > 1) kids.push(el('path', { d: st.hist.map(([t, b], i) => `${i ? 'L' : 'M'}${sx(t).toFixed(1)} ${sy(b).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }));
    svg.replaceChildren(...kids);
    $('boost').textContent = `${c.boost.toFixed(2)} bar`; $('turbo').textContent = `${Math.round(st.n * 200)}k rpm`;
    $('gain').textContent = `${c.gain.toFixed(2)}×`; $('power').textContent = `${c.gain >= 1 ? '+' : '−'}${Math.abs(Math.round((c.gain - 1) * 100))}%`; $('temp').textContent = `${Math.round(c.charge)} °C`;
    $('lag').textContent = st.floorT !== null && st.lag === null ? 'Waiting…' : st.lag !== null ? `${st.lag.toFixed(1)} s` : '–';
    const text = st.load < 0.1 || c.energy < 0.15 ? 'Little exhaust energy, so the turbine barely spins and there is almost no boost. This is why turbo engines can feel weak at low rpm and light throttle.'
      : c.wgOpen ? 'Boost has hit the limit you set, so the wastegate opens and lets exhaust bypass the turbine. This protects the engine.'
      : c.boost < c.targetBoost * 0.9 ? 'Turbo lag: the exhaust is already pushing, but the turbo still needs time to spin up. Watch the chart climb.'
      : 'The turbo is up to speed. The compressor packs more air into each cylinder, so the engine can burn more fuel and make more power.';
    if (text !== lastMsg) { lastMsg = text; msg.textContent = text; }
    bIc.setAttribute('aria-pressed', String(st.ic));
    onUpdate && onUpdate({ ...st, ...c });
  }
  function sync() { render(); }
  sR.el.addEventListener('change', (e) => { st.rpm = e.detail.value; render(); });
  sL.el.addEventListener('change', (e) => { st.load = e.detail.value / 100; render(); });
  sW.el.addEventListener('change', (e) => { st.wg = e.detail.value; render(); });
  let wasOpen = false;
  const motor = createMotor((dt) => {
    const c0 = calc();
    st.n = P.stepTurbo(st.n, c0.target, dt); st.t += dt; st.ang += st.n * 1400 * dt;
    const c = calc();
    st.hist.push([st.t, c.boost]); while (st.hist.length && st.hist[0][0] < st.t - HIST - 0.5) st.hist.shift();
    if (st.floorT !== null) { st.floorT += dt; if (st.lag === null && c.boost >= 0.9 * c.targetBoost && c.targetBoost > 0.1) st.lag = st.floorT; }
    if (c.wgOpen !== wasOpen) { wasOpen = c.wgOpen; announce(c.wgOpen ? 'Wastegate open' : 'Wastegate closed'); }
    render();
  }, { host: animHost, label: 'simulation' });
  render();
}
