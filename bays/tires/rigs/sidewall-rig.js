// Station 3 rig: read the sidewall code (size, load index, speed rating, age) and see what a different size does.
import { el } from '../../../toolbox/tools/svg.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const ORIGINAL = { width: 205, aspect: 55, rim: 16 };
const OPTS = { width: [185, 195, 205, 215, 225, 235, 245, 255, 275], aspect: [35, 40, 45, 50, 55, 60, 65, 70], rim: [15, 16, 17, 18, 19, 20], li: [82, 86, 88, 91, 94, 97, 99, 102], sr: ['Q', 'T', 'H', 'V', 'W', 'Y'] };
export function mountSidewallRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'group', 'aria-label': 'A cutaway of a tire in layers showing the tread, steel belts, sidewall, bead and inner liner. Select a part for details. A box beside it compares the fitted tire size with the original.' });
  host.append(svg);
  const now = new Date(), year = now.getFullYear(), week = Math.min(52, Math.max(1, Math.ceil((now - new Date(year, 0, 1)) / 6048e5)));
  const st = { width: 205, aspect: 55, rim: 16, li: 91, sr: 'V', made: year - 3 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sel = (id, label, vals, key, fmt = (v) => v) => {
    const w = document.createElement('div'); w.style.cssText = 'display:inline-flex;flex-direction:column;gap:.15rem;margin:.2rem .6rem .2rem 0';
    const l = document.createElement('label'); l.htmlFor = id; l.textContent = label; l.style.cssText = 'font-weight:600;font-size:.9rem';
    const s = document.createElement('select'); s.id = id; s.style.cssText = 'font:inherit;padding:.35rem .5rem;border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text)';
    vals.forEach((v) => { const o = document.createElement('option'); o.value = v; o.textContent = fmt(v); if (v === st[key]) o.selected = true; s.append(o); });
    s.addEventListener('change', () => { st[key] = typeof vals[0] === 'number' ? Number(s.value) : s.value; render(); }); w.append(l, s); return { w, s };
  };
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const sW = sel('sel-width', 'Width (mm)', OPTS.width, 'width'), sA = sel('sel-aspect', 'Aspect ratio (%)', OPTS.aspect, 'aspect'), sRm = sel('sel-rim', 'Wheel (inches)', OPTS.rim, 'rim'), sLi = sel('sel-li', 'Load index', OPTS.li, 'li'), sSr = sel('sel-sr', 'Speed rating', OPTS.sr, 'sr');
  const sM = createSlider({ label: 'Year the tire was made', min: year - 14, max: year, step: 1, value: st.made, unit: '', format: (v) => String(v) }); sM.el.id = 'sl-made';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sW.s.value = st.width; sA.s.value = st.aspect; sRm.s.value = st.rim; sLi.s.value = st.li; sSr.s.value = st.sr; sM.set(st.made, true); render(); }); row.append(b); };
  preset('p-orig', 'Original size', { width: 205, aspect: 55, rim: 16 });
  preset('p-tall', 'Taller (225/60R16)', { width: 225, aspect: 60, rim: 16 });
  preset('p-plus', 'Plus one (225/45R17)', { width: 225, aspect: 45, rim: 17 });
  preset('p-low', 'Low-profile (245/35R19)', { width: 245, aspect: 35, rim: 19 });
  controls.append(row, sW.w, sA.w, sRm.w, sLi.w, sSr.w, sM.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['code', 'Sidewall code'], ['side', 'Sidewall height'], ['dia', 'Overall diameter'], ['speedo', 'Speedometer at 100 km/h shows true speed of'], ['err', 'Size vs original (205/55R16)'], ['load', 'Load per tire'], ['top', 'Top speed rating'], ['age', 'Age']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'sidewall-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  host.append(controls, ro, msg, panelEl);

  function render() {
    const fit = { width: st.width, aspect: st.aspect, rim: st.rim }, dia = P.diameterMm(fit), odia = P.diameterMm(ORIGINAL), err = P.speedoErrorPct(ORIGINAL, fit), side = P.sidewallMm(fit);
    const dot = `${String(week).padStart(2, '0')}${String(st.made % 100).padStart(2, '0')}`, age = year - st.made, as = P.ageStatus(age);
    const code = `${st.width}/${st.aspect}R${st.rim} ${st.li}${st.sr}`, dec = P.decodeTire(code);
    const kids = [];
    // cross-section: scale so the 20 inch / 245 mm case still fits
    const cx = 170, cyc = 165, sc = 0.28, rimR = (st.rim * 25.4 / 2) * sc, outR = (dia / 2) * sc, sw = (st.width * sc) / 2;
    const mkPart = (id, node) => { panel.bind(node, id); node.classList.add('part'); return node; };
    kids.push(lbl(cx, 16, 'Tire cutaway (select a part)', 'middle', 13), el('circle', { cx, cy: cyc, r: outR + 3, fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 }));
    const tread = mkPart('tread', el('g', {}, [el('circle', { cx, cy: cyc, r: outR - 1, fill: 'none', stroke: 'var(--text)', 'stroke-width': 10 }), el('circle', { cx, cy: cyc, r: outR - 1, fill: 'none', stroke: 'var(--surface)', 'stroke-width': 2, 'stroke-dasharray': '10 8' }), el('circle', { cx, cy: cyc, r: outR + 2, fill: 'transparent', stroke: 'transparent', 'stroke-width': 16 })]));
    const belts = mkPart('belts', el('g', {}, [el('circle', { cx, cy: cyc, r: outR - 12, fill: 'none', stroke: 'var(--oil)', 'stroke-width': 4 }), el('circle', { cx, cy: cyc, r: outR - 12, fill: 'transparent', stroke: 'transparent', 'stroke-width': 14 })]));
    const sidewall = mkPart('sidewall', el('g', {}, [el('circle', { cx, cy: cyc, r: (outR + rimR) / 2, fill: 'none', stroke: 'var(--accent)', 'stroke-width': Math.max(6, outR - rimR - 28), 'stroke-opacity': 0.55 })]));
    const bead = mkPart('bead', el('g', {}, [el('circle', { cx, cy: cyc, r: rimR + 5, fill: 'none', stroke: 'var(--bad)', 'stroke-width': 6 }), el('circle', { cx, cy: cyc, r: rimR + 5, fill: 'transparent', stroke: 'transparent', 'stroke-width': 16 })]));
    const liner = mkPart('liner', el('g', {}, [el('circle', { cx, cy: cyc, r: outR - 22, fill: 'none', stroke: 'var(--good)', 'stroke-width': 3, 'stroke-dasharray': '2 3' }), el('circle', { cx, cy: cyc, r: outR - 22, fill: 'transparent', stroke: 'transparent', 'stroke-width': 14 })]));
    kids.push(sidewall, tread, belts, liner, bead, el('circle', { cx, cy: cyc, r: rimR, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('circle', { cx, cy: cyc, r: 6, fill: 'var(--text)' }));
    kids.push(lbl(cx, cyc + outR + 22, `${code}`, 'middle', 14));
    // original size outline for comparison
    kids.push(el('circle', { cx, cy: cyc, r: (odia / 2) * sc, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }), lbl(cx, 322, 'dashed line: original 205/55R16', 'middle', 11, false));
    // right: comparison bars
    const bx = 372;
    kids.push(lbl(bx + 125, 16, 'Overall diameter', 'middle', 13), el('rect', { x: bx, y: 28, width: (odia / 760) * 170, height: 24, fill: 'var(--border)', stroke: 'var(--text)' }), lbl(bx + 4 + (odia / 760) * 170, 46, `original ${Math.round(odia)} mm`, 'start', 11, false),
      el('rect', { x: bx, y: 66, width: (dia / 760) * 170, height: 24, fill: Math.abs(err) > 3 ? 'var(--bad)' : 'var(--accent)', stroke: 'var(--text)' }), lbl(bx + 4 + (dia / 760) * 170, 84, `fitted ${Math.round(dia)} mm`, 'start', 11, false));
    kids.push(lbl(bx + 125, 124, 'Sidewall height', 'middle', 13), el('rect', { x: bx, y: 136, width: (side / 200) * 170, height: 24, fill: 'var(--accent)', 'fill-opacity': 0.7, stroke: 'var(--text)' }), lbl(bx + 4 + (side / 200) * 170, 154, `${Math.round(side)} mm`, 'start', 11, false));
    kids.push(lbl(bx + 125, 196, 'Speedometer at 100 km/h', 'middle', 13), el('rect', { x: bx, y: 208, width: 250, height: 24, fill: 'var(--surface-2)', stroke: 'var(--text)' }));
    const tv = P.trueSpeedKmh(100, ORIGINAL, fit); kids.push(el('rect', { x: bx + 125 - 2, y: 204, width: 4, height: 32, fill: 'var(--text)' }), el('rect', { x: bx + 125 + (tv - 100) * 13 - 4, y: 204, width: 8, height: 32, fill: Math.abs(tv - 100) > 3 ? 'var(--bad)' : 'var(--accent)' }), lbl(bx + 125, 254, `true speed ${tv.toFixed(1)} km/h`, 'middle', 12));
    kids.push(lbl(bx + 125, 292, as.id === 'ok' ? `Age ${age} years` : `Age ${age} years: ${as.id}`, 'middle', 12));
    svg.replaceChildren(...kids);
    $('code').textContent = code; $('side').textContent = `${Math.round(side)} mm`; $('dia').textContent = `${Math.round(dia)} mm`; $('speedo').textContent = `${tv.toFixed(1)} km/h`;
    $('err').textContent = `${err > 0 ? '+' : err < 0 ? '−' : ''}${Math.abs(err).toFixed(1)}%`; $('load').textContent = dec && dec.loadKg ? `${dec.loadKg} kg` : '–'; $('top').textContent = dec && dec.maxKmh ? `${dec.maxKmh} km/h` : '–'; $('age').textContent = `${age} years (DOT ${dot})`;
    const bits = [`${st.width} mm wide, a sidewall ${st.aspect}% as tall as it is wide (${Math.round(side)} mm), on a ${st.rim} inch wheel.`];
    if (Math.abs(err) > 0.4) bits.push(err > 0 ? `This tire is ${Math.abs(err).toFixed(1)}% taller than the original, so the car travels farther per turn and the speedometer reads about ${Math.abs(err).toFixed(1)}% too low (true speed ${tv.toFixed(1)} km/h at an indicated 100).` : `This tire is ${Math.abs(err).toFixed(1)}% smaller than the original, so the speedometer reads too high.`);
    else bits.push('The overall diameter is within half a percent of the original, so the speedometer stays accurate.');
    if (as.id !== 'ok') bits.push(`The tire is ${age} years old: ${as.label}.`);
    const text = bits.join(' ');
    if (msg.textContent !== text) msg.textContent = text;
    onUpdate && onUpdate({ ...st, dia, err, side, dec, age, trueKmh: tv, code });
  }
  sM.el.addEventListener('change', (e) => { st.made = e.detail.value; render(); });
  render();
}
