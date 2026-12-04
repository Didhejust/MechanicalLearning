// Station 1 rig: oil grade, outside temperature and running temperature -> viscosity, cold-start flow and hot film strength.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export function mountOilRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'img', 'aria-label': 'A chart of oil thickness against temperature on a logarithmic scale. Every grade falls steeply as the oil warms. The selected grade is highlighted, with markers at the outside temperature and the running temperature.' });
  host.append(svg);
  const st = { grade: '5W-30', cold: 20, hot: 100 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Oil grade'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Oil grade:'; l0.style.fontWeight = 600; grp.append(l0);
  const gb = {}; for (const g of Object.keys(P.GRADES)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'gr-' + g; b.textContent = g; b.addEventListener('click', () => { st.grade = g; render(); }); gb[g] = b; grp.append(b); }
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sC = mk('sl-cold', 'Outside temperature (cold start)', -30, 40, 1, 20, '°C'), sH = mk('sl-hot', 'Oil running temperature', 60, 160, 5, 100, '°C');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.4rem';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sC.set(st.cold, true); sH.set(st.hot, true); render(); }); row.append(b); };
  preset('p-mild', 'Mild day, normal driving', { grade: '5W-30', cold: 20, hot: 100 });
  preset('p-arctic', 'Arctic morning, heavy oil', { grade: '20W-50', cold: -20, hot: 100 });
  preset('p-arctic0', 'Arctic morning, 0W-20', { grade: '0W-20', cold: -20, hot: 100 });
  preset('p-towing', 'Towing uphill, hot oil', { grade: '0W-20', cold: 25, hot: 150 });
  controls.append(grp, sC.el, sH.el, row);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['vcold', 'Thickness at start'], ['delay', 'Oil reaches the top end in'], ['start', 'Cold start'], ['vhot', 'Thickness when hot'], ['film', 'Oil film strength'], ['hotstate', 'Hot protection']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'oil-msg';
  host.append(controls, ro, msg);

  const X0 = 60, X1 = 610, Y0 = 270, Y1 = 30, TMIN = -30, TMAX = 160, LMIN = 0.7, LMAX = 5;
  const sx = (t) => X0 + ((t - TMIN) / (TMAX - TMIN)) * (X1 - X0), sy = (v) => Y0 - ((Math.log10(Math.max(v, 1)) - 0) / LMAX) * (Y0 - Y1);
  let lastStart = '';
  function render() {
    for (const [g, b] of Object.entries(gb)) b.setAttribute('aria-pressed', String(g === st.grade));
    const kids = [el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y0, x2: X0, y2: Y1, stroke: 'var(--text)' }), lbl(X0 - 4, Y1 - 12, 'Thickness (cSt, log scale)', 'start', 11, false), lbl(X1, Y0 + 32, 'Oil temperature', 'end', 11, false)];
    for (const v of [1, 10, 100, 1000, 10000]) kids.push(el('line', { x1: X0, y1: sy(v), x2: X1, y2: sy(v), stroke: 'var(--border)' }), lbl(X0 - 6, sy(v) + 4, v.toLocaleString('en-US'), 'end', 10, false));
    for (const t of [-20, 0, 40, 100, 140]) kids.push(lbl(sx(t), Y0 + 15, `${t} °C`, 'middle', 10, false));
    const curve = (g, sel) => { let d = ''; for (let t = TMIN; t <= TMAX; t += 5) d += `${d ? 'L' : 'M'}${sx(t).toFixed(1)} ${sy(P.viscosityCst(g, t)).toFixed(1)}`; return el('path', { d, fill: 'none', stroke: sel ? 'var(--accent)' : 'var(--border)', 'stroke-width': sel ? 4 : 2 }); };
    for (const g of Object.keys(P.GRADES)) if (g !== st.grade) kids.push(curve(g, false));
    kids.push(curve(st.grade, true));
    const vc = P.viscosityCst(st.grade, st.cold), vh = P.viscosityCst(st.grade, st.hot);
    kids.push(el('line', { x1: sx(st.cold), y1: Y0, x2: sx(st.cold), y2: Y1, stroke: 'var(--accent)', 'stroke-dasharray': '5 4' }), el('circle', { cx: sx(st.cold), cy: sy(vc), r: 7, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(sx(st.cold) + 10, sy(vc) - 8, `${Math.round(vc).toLocaleString('en-US')} cSt`, 'start', 11),
      el('line', { x1: sx(st.hot), y1: Y0, x2: sx(st.hot), y2: Y1, stroke: 'var(--pressure)', 'stroke-dasharray': '5 4' }), el('circle', { cx: sx(st.hot), cy: sy(vh), r: 7, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(sx(st.hot) - 10, sy(vh) - 10, `${vh.toFixed(1)} cSt`, 'end', 11));
    svg.replaceChildren(...kids);
    const delay = P.coldFlowSeconds(st.grade, st.cold), ss = P.oilStartState(st.grade, st.cold), film = P.hotFilmIndex(st.grade, st.hot), hs = P.hotFilmState(film);
    $('vcold').textContent = `${Math.round(vc).toLocaleString('en-US')} cSt`; $('delay').textContent = `${delay.toFixed(1)} s`; $('start').textContent = ss.id === 'ok' ? 'Easy' : ss.id === 'slow' ? 'Slow to flow' : ss.id === 'nocrank' ? 'Hard to crank' : 'Cannot pump';
    $('vhot').textContent = `${vh.toFixed(1)} cSt`; $('film').textContent = `${Math.round(film * 100)}% of 5W-30 at 100 °C`; $('hotstate').textContent = hs.id === 'ok' ? 'Healthy' : hs.id === 'thin' ? 'Too thin' : 'Very thick';
    const text = `${st.grade} at ${st.cold} °C: ${ss.label}. At ${st.hot} °C the oil is ${vh.toFixed(1)} cSt: ${hs.label.toLowerCase()}.`;
    if (msg.textContent !== text) msg.textContent = text;
    if (ss.id !== lastStart) { lastStart = ss.id; announce(ss.label); }
    onUpdate && onUpdate({ ...st, vc, vh, delay, film, start: ss, hotState: hs });
  }
  for (const [s, k] of [[sC, 'cold'], [sH, 'hot']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
