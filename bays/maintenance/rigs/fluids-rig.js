// Station 3 rig: choose a fluid and a condition (and a level or moisture) to read what it means and what to do.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { FLUIDS, SEVERITY } from '../specs/fluids.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const SEV_FILL = { ok: 'var(--good)', watch: 'var(--oil)', act: 'var(--pressure)', stop: 'var(--bad)' };
export function mountFluidsRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': 'A sample of the fluid shown as a coloured swatch beside a dipstick or a brake fluid boiling-point bar, with the severity of the condition marked.' });
  host.append(svg);
  const st = { fluid: 'oil', cond: 'healthy', level: 50, dot: 'DOT4', years: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const fg = document.createElement('div'); fg.setAttribute('role', 'group'); fg.setAttribute('aria-label', 'Fluid'); fg.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Fluid:'; l0.style.fontWeight = 600; fg.append(l0);
  const fb = {}; for (const [k, v] of Object.entries(FLUIDS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'fl-' + k; b.textContent = v.name.replace(' (check only when cold)', ''); b.addEventListener('click', () => { st.fluid = k; st.cond = FLUIDS[k].conditions[0].id; render(); }); fb[k] = b; fg.append(b); }
  const cg = document.createElement('div'); cg.setAttribute('role', 'group'); cg.setAttribute('aria-label', 'What it looks like'); cg.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-top:.4rem';
  const sLvl = createSlider({ label: 'Level on the dipstick', min: 0, max: 100, step: 5, value: 50, unit: '%', valueText: (v) => `${v} percent, ${P.levelStatus(v).label}` }); sLvl.el.id = 'sl-level';
  const dg = document.createElement('div'); dg.setAttribute('role', 'group'); dg.setAttribute('aria-label', 'Brake fluid type'); dg.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-top:.4rem'; const d0 = document.createElement('span'); d0.textContent = 'Type:'; d0.style.fontWeight = 600; dg.append(d0);
  const db = {}; for (const k of Object.keys(P.BRAKE_FLUIDS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'dot-' + k; b.textContent = k; b.addEventListener('click', () => { st.dot = k; render(); }); db[k] = b; dg.append(b); }
  const sYr = createSlider({ label: 'Years since the brake fluid was changed', min: 0, max: 8, step: 0.5, value: 0, unit: 'years', format: (v) => v.toFixed(1) }); sYr.el.id = 'sl-years';
  controls.append(fg, cg, sLvl.el, dg, sYr.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['cond', 'What you see'], ['sev', 'Verdict'], ['lvl', 'Level'], ['bp', 'Brake fluid boils at']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'fluid-msg';
  host.append(controls, ro, msg);

  let lastSev = '';
  function render() {
    const f = FLUIDS[st.fluid], c = f.conditions.find((x) => x.id === st.cond) || f.conditions[0];
    for (const [k, b] of Object.entries(fb)) b.setAttribute('aria-pressed', String(k === st.fluid));
    cg.replaceChildren(Object.assign(document.createElement('span'), { textContent: 'It looks:', style: 'font-weight:600' }));
    f.conditions.forEach((x) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'cd-' + x.id; b.textContent = x.label; b.setAttribute('aria-pressed', String(x.id === c.id)); b.addEventListener('click', () => { st.cond = x.id; render(); }); cg.append(b); });
    sLvl.el.hidden = !f.dipstick; const isBrake = st.fluid === 'brake'; dg.hidden = !isBrake; sYr.el.hidden = !isBrake;
    for (const [k, b] of Object.entries(db)) b.setAttribute('aria-pressed', String(k === st.dot));
    const kids = [lbl(150, 20, `${f.name.replace(' (check only when cold)', '')}: ${c.label}`, 'middle', 13)];
    kids.push(el('circle', { cx: 150, cy: 120, r: 70, fill: c.color, stroke: 'var(--text)', 'stroke-width': 4 }), el('circle', { cx: 130, cy: 100, r: 14, fill: '#ffffff', 'fill-opacity': 0.25 }));
    if (c.id === 'milky' || c.id === 'pink' || c.id === 'foamy' || c.id === 'foam') for (let i = 0; i < 9; i++) kids.push(el('circle', { cx: 105 + ((i * 37) % 90), cy: 90 + ((i * 29) % 60), r: 5 + (i % 3) * 2, fill: '#ffffff', 'fill-opacity': 0.5 }));
    if (c.id === 'glitter' || c.id === 'metal') for (let i = 0; i < 14; i++) kids.push(el('rect', { x: 100 + ((i * 41) % 100), y: 75 + ((i * 23) % 90), width: 4, height: 4, fill: '#d8d8d8', stroke: 'var(--text)', 'stroke-width': 0.5 }));
    if (c.id === 'oily') kids.push(el('ellipse', { cx: 150, cy: 70, rx: 52, ry: 8, fill: '#3b3a22', 'fill-opacity': 0.7 }));
    kids.push(el('rect', { x: 90, y: 214, width: 120, height: 34, rx: 8, fill: SEV_FILL[c.severity], 'fill-opacity': 0.2, stroke: SEV_FILL[c.severity], 'stroke-width': 3 }), lbl(150, 236, SEVERITY[c.severity], 'middle', 14));
    if (f.dipstick) {
      const lv = P.levelStatus(st.level), top = 40, bot = 270, y = (p) => bot - (p / 100) * (bot - top);
      kids.push(el('rect', { x: 330, y: top, width: 26, height: bot - top, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: 332, y: y(st.level), width: 22, height: bot - y(st.level) - 2, fill: c.color, 'fill-opacity': 0.9 }),
        el('line', { x1: 320, y1: y(P.MAX_MARK), x2: 366, y2: y(P.MAX_MARK), stroke: 'var(--text)', 'stroke-width': 3 }), lbl(376, y(P.MAX_MARK) + 4, 'MAX', 'start', 12), el('line', { x1: 320, y1: y(P.MIN_MARK), x2: 366, y2: y(P.MIN_MARK), stroke: 'var(--text)', 'stroke-width': 3 }), lbl(376, y(P.MIN_MARK) + 4, 'MIN', 'start', 12),
        lbl(430, 150, lv.label, 'start', 13, true, lv.id === 'ok' ? 'var(--good)' : 'var(--bad)'), lbl(343, 292, 'Dipstick', 'middle', 11, false));
    }
    let bp = null;
    if (isBrake) {
      const w = P.waterAfterYears(st.years); bp = P.brakeFluidBoilingC(st.dot, w); const bs = P.brakeFluidState(bp), x0 = 330, x1 = 610, sx = (t) => x0 + ((t - 100) / 180) * (x1 - x0);
      kids.push(lbl(470, 50, `Water in the fluid ${w.toFixed(1)}%`, 'middle', 13), el('rect', { x: x0, y: 70, width: x1 - x0, height: 26, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x: x0, y: 70, width: sx(bp) - x0, height: 26, fill: 'var(--accent)', 'fill-opacity': 0.8 }), lbl(sx(bp), 114, `boils at ${Math.round(bp)} °C`, 'middle', 13),
        el('line', { x1: sx(150), y1: 60, x2: sx(150), y2: 105, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-dasharray': '5 4' }), lbl(sx(150), 150, 'Hard braking can heat the fluid to about 150 °C', 'middle', 11, false, 'var(--bad)'), lbl(470, 190, bs.label, 'middle', 12, true, bs.id === 'good' ? 'var(--good)' : 'var(--bad)'));
    }
    svg.replaceChildren(...kids);
    $('cond').textContent = c.label; $('sev').textContent = SEVERITY[c.severity]; $('lvl').textContent = f.dipstick ? P.levelStatus(st.level).label : 'Not on a dipstick'; $('bp').textContent = isBrake ? `${Math.round(bp)} °C` : '–';
    const bits = [c.meaning, c.action]; if (f.dipstick) bits.push(`Level: ${P.levelStatus(st.level).label.toLowerCase()}.`); if (isBrake && st.fluid === 'brake') bits.push(`After ${st.years.toFixed(1)} years the fluid holds ${P.waterAfterYears(st.years).toFixed(1)}% water and boils at ${Math.round(bp)} °C (${P.brakeFluidState(bp).label.toLowerCase()}).`);
    const text = bits.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (c.severity !== lastSev) { lastSev = c.severity; announce(SEVERITY[c.severity]); }
    onUpdate && onUpdate({ ...st, cond: c, bp });
  }
  sLvl.el.addEventListener('change', (e) => { st.level = e.detail.value; render(); }); sYr.el.addEventListener('change', (e) => { st.years = e.detail.value; render(); });
  render();
}
