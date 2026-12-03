// Tire & Rim Size Calculator UI. All the math lives in tire-math.js; this file is input, tables, drawings and plain-language checks.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { getUnits, onUnitsChange } from '../../../toolbox/tools/units.js';
import * as T from './tire-math.js';

const CHIPS = ['205/55R16', '225/65R17', '265/70R17', '275/55R20', 'LT285/75R16'];
const BAYS = '../../bays/';
const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const h = (tag, attrs = {}, kids = []) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') n.textContent = v; else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v); } n.append(...[].concat(kids)); return n; };
const imp = () => getUnits() === 'imperial';
const sign = (x, dp = 1) => (x > 0.05 * 10 ** -(dp - 1) ? '+' : x < -0.05 * 10 ** -(dp - 1) ? '−' : '') + Math.abs(x).toFixed(dp);
const pctText = (p) => `${sign(p, 1)}%`;
const fmtLen = (mm) => (imp() ? `${(mm / 25.4).toFixed(2)} in` : `${mm.toFixed(1)} mm`);
const fmtDiff = (mm) => (imp() ? `${sign(mm / 25.4, 2)} in` : `${sign(mm, 1)} mm`);
const speedExample = (a, b) => (imp() ? { from: '60 mph', to: `${T.speedoActual(60, a, b).toFixed(1)} mph` } : { from: '100 km/h', to: `${T.speedoActual(100, a, b).toFixed(1)} km/h` });
const revs = (t) => (imp() ? `${Math.round(T.revsPerMile(t))} per mile` : `${Math.round(T.revsPerKm(t))} per km`);

export function mountTireSizeRig(host, { onUpdate } = {}) {
  host.classList.add('rig'); host.setAttribute('data-no-units', '');
  const q = new URLSearchParams(location.search);
  const st = { size: q.get('size') || '', compare: q.get('compare') || '', tol: Math.min(5, Math.max(1, Number(q.get('tol')) || 3)), rims: new Set([0, 1, 2]), keepWidth: false, sort: { key: 'diff', dir: 1 }, tab: q.get('tab') || (q.get('compare') ? 'cmp' : 'eq'),
    wheel: { oldW: 7, oldOff: 35, newW: 7, newOff: 35, touched: false } };

  // ---- 1. current tire ----
  const sizeInput = h('input', { type: 'text', id: 'ts-size', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': 'ts-status', placeholder: 'for example 265/70R17' }); sizeInput.value = st.size;
  const status = h('p', { id: 'ts-status', class: 'wb-status', role: 'status' });
  const chips = h('div', { class: 'wb-chips', role: 'group', 'aria-label': 'Common sizes' }, [h('span', { text: 'Try:', style: 'font-weight:600' })]);
  CHIPS.forEach((c) => { const b = h('button', { type: 'button', class: 'toggle', text: c }); b.addEventListener('click', () => { st.size = c; sizeInput.value = c; st.wheel.touched = false; renderAll(); announce(`${c} entered`); }); chips.append(b); });
  const where = h('details', {}, [h('summary', { text: 'Where do I find my tire size?' }), h('p', { text: 'It is printed on the sidewall of the tire, and usually on a sticker in the driver’s door jamb, for example “265/70R17 115S”. Use the part before the load index and speed rating. Prefixes like P or LT are fine.' }),
    (() => { const s = el('svg', { viewBox: '0 0 320 90', class: 'wb-draw', 'aria-hidden': 'true', focusable: 'false' }, [el('path', { d: 'M20 80 A140 140 0 0 1 300 80', fill: 'var(--text)', 'fill-opacity': 0.9 }), el('path', { d: 'M60 80 A100 100 0 0 1 260 80', fill: 'var(--surface-2)' }), lbl(160, 40, 'P265/70R17 115S', 'middle', 15, true, 'var(--surface)')]); return s; })()]);
  const sec1 = h('section', { 'aria-labelledby': 'ts-h1' }, [h('h2', { id: 'ts-h1', text: 'Your current tire' }), h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'ts-size', text: 'Tire size' }), sizeInput])]), status, chips, where]);

  // ---- 2. compare tabs ----
  const slTol = createSlider({ label: 'How close the overall diameter must be', min: 1, max: 5, step: 0.5, value: st.tol, unit: '%', format: (v) => v.toFixed(1) }); slTol.el.id = 'sl-tol';
  const rimGroup = h('div', { class: 'wb-chips', role: 'group', 'aria-label': 'Wheel sizes to include' });
  const keepBtn = h('button', { type: 'button', class: 'toggle', id: 'keep-width', text: 'Keep a similar width (within 20 mm)' });
  const results = h('div', { id: 'ts-results' });
  const eqRoot = h('div', {}, [slTol.el, rimGroup, h('div', { class: 'wb-chips' }, [keepBtn]), results]);
  const cmpInput = h('input', { type: 'text', id: 'ts-compare', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': 'ts-cmp-status', placeholder: 'for example 285/70R17' }); cmpInput.value = st.compare;
  const cmpStatus = h('p', { id: 'ts-cmp-status', class: 'wb-status', role: 'status' });
  const cmpRoot = h('div', {}, [h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'ts-compare', text: 'Compare to this size' }), cmpInput])]), cmpStatus]);
  const num = (id, text, min, max, step, v) => { const i = h('input', { type: 'number', id, min, max, step }); i.value = v; return { i, f: h('div', { class: 'wb-field' }, [h('label', { for: id, text }), i]) }; };
  const nOW = num('ts-ow', 'Current wheel width (inches)', 4, 14, 0.5, 7), nOO = num('ts-oo', 'Current offset (mm)', -60, 80, 1, 35), nNW = num('ts-nw', 'New wheel width (inches)', 4, 14, 0.5, 7), nNO = num('ts-no', 'New offset (mm)', -60, 80, 1, 35);
  const whlRoot = h('div', {}, [h('p', { html: 'Optional. The calculator uses the tire widths from the sizes above. Enter the wheel width in inches and the offset in millimetres from your wheel or its catalogue, for the current wheel and the new wheel. The width starts at the middle of the usual range for each tire.' }), h('div', { class: 'wb-row' }, [nOW.f, nOO.f]), h('div', { class: 'wb-row' }, [nNW.f, nNO.f])]);
  const sec2 = h('section', { 'aria-labelledby': 'ts-h2' }, [h('h2', { id: 'ts-h2', text: 'Compare to' })]);
  const tabIds = ['eq', 'cmp', 'whl']; let ready = false;
  const tabs = mountTabs(sec2, { label: 'Compare to', tabs: [{ id: 'eq', label: 'Find equivalents', root: eqRoot }, { id: 'cmp', label: 'Compare two sizes', root: cmpRoot }, { id: 'whl', label: 'New wheels (optional)', root: whlRoot }], onChange: (i, id) => { st.tab = id; if (ready) { renderOut(); syncUrl(); } } });

  // ---- 3. results ----
  const out = h('div', { id: 'ts-out' });
  const summary = h('p', { id: 'ts-summary', class: 'callout', role: 'status' });
  const copyBtn = h('button', { type: 'button', class: 'btn secondary', id: 'copy-link', text: 'Copy link to this view' });
  const linkBox = h('input', { type: 'text', id: 'ts-link', readonly: '', 'aria-label': 'Link to this view', style: 'width:100%;max-width:36rem;margin-top:.4rem;font:inherit;padding:.4rem', hidden: '' });
  const copyMsg = h('p', { class: 'wb-status', role: 'status', id: 'copy-msg' });
  const how = h('p', { class: 'wb-note', html: '<strong>How this works.</strong> Everything is geometry worked out in your browser: overall diameter = wheel diameter + 2 × sidewall. There is no vehicle database and nothing is sent anywhere, so the tire maker’s fitment chart and a test fit always win.' });
  const sec3 = h('section', { 'aria-labelledby': 'ts-h3' }, [h('h2', { id: 'ts-h3', text: 'What changes' }), summary, out, h('div', {}, [copyBtn, linkBox, copyMsg]), how]);
  host.append(sec1, sec2, sec3);
  tabs.select(Math.max(0, tabIds.indexOf(st.tab)));

  // ---- logic ----
  let A = null, B = null, EQ = [], lastKey = '';
  const rimLabel = (r) => `${r}${r === A?.rimIn ? ' inch (now)' : ' inch'}`;
  function buildRimChips() {
    rimGroup.replaceChildren(h('span', { text: 'Wheel sizes:', style: 'font-weight:600' }));
    if (!A) return;
    for (const d of [-2, -1, 0, 1, 2, 3]) { const r = A.rimIn + d; if (r < (A.system === 'flotation' ? 15 : 14) || r > (A.system === 'flotation' ? 22 : 24)) continue; const b = h('button', { type: 'button', class: 'toggle', id: `rim-${d}`, text: rimLabel(r) }); b.setAttribute('aria-pressed', String(st.rims.has(d))); b.addEventListener('click', () => { st.rims.has(d) ? st.rims.delete(d) : st.rims.add(d); renderAll(); }); rimGroup.append(b); }
  }
  const sortKeys = { size: (e) => e.size.widthMm * 100 + e.size.aspect, dia: (e) => e.diameterMm, diff: (e) => Math.abs(e.diffPct) };
  function renderTables() {
    results.replaceChildren();
    if (!A) { results.append(h('p', { text: 'Enter your current tire size above to find equivalents.' })); return; }
    const sel = [...st.rims].map((d) => A.rimIn + d);
    if (!sel.length) { results.append(h('p', { text: 'Choose at least one wheel size above.' })); EQ = []; return; }
    EQ = T.findEquivalents(A, { tolerancePct: st.tol, rimRange: [Math.min(...sel), Math.max(...sel)], maxWidthDiffMm: st.keepWidth ? 20 : null }).filter((e) => sel.includes(e.rim));
    results.append(h('p', { id: 'ts-count', role: 'status', text: EQ.length ? `${EQ.length} sizes within ${st.tol.toFixed(1)}% of ${T.label(A)}. Choose one to compare it in detail.` : 'No sizes found. Try a larger tolerance or more wheel sizes.' }));
    const groups = new Map(); EQ.forEach((e) => { if (!groups.has(e.rim)) groups.set(e.rim, []); groups.get(e.rim).push(e); });
    const thSort = (key, text) => { const active = st.sort.key === key; const th = h('th', { scope: 'col', 'aria-sort': active ? (st.sort.dir > 0 ? 'ascending' : 'descending') : 'none' }); const b = h('button', { type: 'button', text }); b.addEventListener('click', () => { st.sort = { key, dir: active ? -st.sort.dir : 1 }; renderTables(); }); th.append(b); return th; };
    for (const rim of [...groups.keys()].sort((x, y) => x - y)) {
      const rows = groups.get(rim).slice().sort((x, y) => (sortKeys[st.sort.key](x) - sortKeys[st.sort.key](y)) * st.sort.dir);
      const speedHead = imp() ? 'Real speed at 60 mph' : 'Real speed at 100 km/h';
      const tbl = h('table', { class: 'wb-table' }, [h('caption', { text: `${rim}-inch wheel${rim === A.rimIn ? ' (same as now)' : ''}` }),
        h('thead', {}, [h('tr', {}, [thSort('size', 'Size'), thSort('dia', 'Overall diameter'), thSort('diff', 'Difference'), h('th', { scope: 'col', text: speedHead }), h('th', { scope: 'col', text: 'Rim width needed' })])])]);
      const tb = h('tbody'); 
      for (const e of rows) {
        const g = T.grade(e.diffPct), pick = h('button', { type: 'button', text: e.label, 'aria-pressed': String(e.label === st.compare), 'aria-label': `${e.label}, compare in detail` });
        pick.addEventListener('click', () => { st.compare = e.label; cmpInput.value = e.label; renderAll(); announce(`${e.label} loaded as the comparison`); });
        tb.append(h('tr', {}, [h('th', { scope: 'row' }, [pick]), h('td', { text: fmtLen(e.diameterMm) }), h('td', {}, [h('span', { class: `badge ${g.id}`, text: g.label }), document.createTextNode(` ${pctText(e.diffPct)} (${fmtDiff(e.diffMm)})`)]), h('td', { text: imp() ? `${e.trueMphAt60.toFixed(1)} mph` : `${e.trueKmhAt100.toFixed(1)} km/h` }), h('td', { text: `${e.rimWidthIn[0]} to ${e.rimWidthIn[1]} in` })]));
      }
      tbl.append(tb); results.append(h('div', { class: 'wb-table-wrap', tabindex: '0', role: 'group', 'aria-label': `${rim}-inch wheel sizes table. Scrolls sideways on small screens.` }, [tbl]));
    }
  }

  function sideView(a, b) {
    const dA = T.diameterMm(a), dB = b ? T.diameterMm(b) : null, maxD = Math.max(dA, dB || 0), sc = 125 / (maxD / 2), G = 262, kids = [];
    const tire = (t, d, dashed) => { const R = (d / 2) * sc, rr = (t.rimIn * 25.4 / 2) * sc, cy = G - R; return [el('circle', { cx: 300, cy, r: R, fill: dashed ? 'none' : 'var(--text)', 'fill-opacity': dashed ? 0 : 0.85, stroke: dashed ? 'var(--accent)' : 'var(--text)', 'stroke-width': dashed ? 4 : 2, 'stroke-dasharray': dashed ? '8 6' : null }), el('circle', { cx: 300, cy, r: rr, fill: dashed ? 'none' : 'var(--surface-2)', stroke: dashed ? 'var(--accent)' : 'var(--text)', 'stroke-width': dashed ? 2 : 3, 'stroke-dasharray': dashed ? '5 4' : null }), el('circle', { cx: 300, cy, r: 4, fill: dashed ? 'var(--accent)' : 'var(--text)' })]; };
    kids.push(el('line', { x1: 30, y1: G, x2: 610, y2: G, stroke: 'var(--text-soft)', 'stroke-width': 3 }));
    if (b) kids.push(...tire(b, dB, false)); kids.push(...tire(a, dA, !!b) );
    kids.push(lbl(520, 40, `Current ${fmtLen(dA)}`, 'start', 13, true, 'var(--accent)'));
    if (b) kids.push(lbl(520, 62, `New ${fmtLen(dB)}`, 'start', 13), lbl(520, 86, `Axle ${fmtDiff((dB - dA) / 2)}`, 'start', 12, false));
    kids.push(lbl(300, 290, b ? 'Side view to scale: dashed = current, solid = new' : 'Side view to scale', 'middle', 11, false));
    return el('svg', { viewBox: '0 0 640 300', class: 'wb-draw', 'aria-hidden': 'true', focusable: 'false' }, kids);
  }
  function crossView(a, b, fit) {
    const sc = 0.55, HX = 320, G = 232, kids = [], tw0 = a.widthMm, tw1 = (b || a).widthMm;
    const wheel = (wIn, off, tw, dashed) => { const cx = HX - off * sc, ww = wIn * 25.4 * sc, tww = tw * sc; return [el('rect', { x: cx - tww / 2, y: G - 170, width: tww, height: 170, rx: 14, fill: dashed ? 'none' : 'var(--text)', 'fill-opacity': dashed ? 0 : 0.85, stroke: dashed ? 'var(--accent)' : 'var(--text)', 'stroke-width': dashed ? 3 : 2, 'stroke-dasharray': dashed ? '8 6' : null }), el('rect', { x: cx - ww / 2, y: G - 130, width: ww, height: 90, fill: dashed ? 'none' : 'var(--surface-2)', stroke: dashed ? 'var(--accent)' : 'var(--text)', 'stroke-width': dashed ? 2 : 3, 'stroke-dasharray': dashed ? '5 4' : null })]; };
    const W = st.wheel;
    kids.push(el('rect', { x: 40, y: 20, width: 90, height: 200, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(85, 125, 'Suspension', 'middle', 12), lbl(85, 142, '(inside)', 'middle', 11, false),
      el('line', { x1: 560, y1: 20, x2: 560, y2: 232, stroke: 'var(--text-soft)', 'stroke-dasharray': '6 5', 'stroke-width': 3 }), lbl(560, 12, 'Fender (example)', 'middle', 11, false),
      el('line', { x1: HX, y1: 30, x2: HX, y2: G, stroke: 'var(--pressure)', 'stroke-width': 3 }), lbl(HX, 22, 'Hub face', 'middle', 11, false), el('line', { x1: 20, y1: G, x2: 620, y2: G, stroke: 'var(--text-soft)', 'stroke-width': 3 }));
    kids.push(...wheel(W.newW, W.newOff, tw1, false), ...wheel(W.oldW, W.oldOff, tw0, true));
    kids.push(lbl(180, 250, `Inside: ${Math.abs(fit.tire.inwardMm).toFixed(0)} mm ${fit.tire.inwardMm > 0.5 ? 'closer' : fit.tire.inwardMm < -0.5 ? 'farther' : 'no change'}`, 'middle', 12), lbl(460, 250, `Outside: ${Math.abs(fit.tire.outwardMm).toFixed(0)} mm ${fit.tire.outwardMm > 0.5 ? 'farther out' : fit.tire.outwardMm < -0.5 ? 'farther in' : 'no change'}`, 'middle', 12));
    return el('svg', { viewBox: '0 0 640 262', class: 'wb-draw', 'aria-hidden': 'true', focusable: 'false' }, kids);
  }
  const card = (title, big, text) => h('div', { class: 'wb-card' }, [h('h3', { text: title }), h('div', { class: 'big', text: big }), text ? h('p', { text }) : document.createTextNode('')]);
  function checksFor(a, b, c, fit) {
    const li = [];
    const link = (href, text) => ` <a href="${BAYS}${href}">${text}</a>`;
    if (b && Math.abs(c.dDiaPct) > 3) li.push(`The overall diameter changes by ${pctText(c.dDiaPct)}. The speedometer and odometer will read ${c.dDiaPct > 0 ? 'low' : 'high'}, and ABS, traction control and automatic shift points can be affected. Consider recalibration.` + link('tires/stations/03-reading-the-sidewall.html', 'Tires: reading the sidewall'));
    else if (b && Math.abs(c.dDiaPct) > 1.5) li.push(`The overall diameter changes by ${pctText(c.dDiaPct)}, which is within the usual tolerance, but the speedometer will be slightly off.`);
    if (b && (c.dDiaPct > 0.5 || c.dWidthMm > 10)) li.push('A bigger tire can rub on the body or suspension at full steering lock or when the suspension compresses. Check clearance at full lock, both ways.' + link('suspension/stations/02-alignment.html', 'Suspension: alignment'));
    li.push('Match or exceed the load index and speed rating of the tire you are replacing.' + link('tires/stations/03-reading-the-sidewall.html', 'Tires: reading the sidewall'));
    li.push('The wheel’s bolt pattern and centre bore must match your car exactly. This calculator cannot check them.');
    li.push('On four-wheel-drive and all-wheel-drive vehicles, replace all four tires, and keep them within the maker’s diameter limit.' + link('driveline/stations/03-4wd-and-awd.html', 'Driveline: 4WD and AWD'));
    if (b && Math.abs(c.gearingPct) > 3) li.push(`Engine speed at the same road speed changes by ${pctText(c.gearingPct)}, which changes acceleration and highway revs like a different final gear.` + link('transmission/stations/01-gears-and-ratios.html', 'Transmission: gears and ratios') + ` <a href="../gear-ratio/index.html?size=${encodeURIComponent(T.label(A))}&amp;size2=${encodeURIComponent(T.label(B))}">Gear Ratio Calculator</a>`);
    if (b && c.dDiaPct > 3) li.push('Heavier and larger tires lengthen stopping distance and can confuse ABS.' + link('brakes/stations/03-abs.html', 'Brakes: anti-lock brakes'));
    if (fit) { if (fit.flags.includes('inner-closer')) li.push('The inside of the wheel or tire moves closer to the suspension and brake parts. Check clearance to the strut, spring and brake caliper.'); if (fit.flags.includes('poke')) li.push('The outside of the wheel or tire sits farther out toward the fender. It may poke out past the fender, which is illegal in many places and throws mud and stones.'); if (fit.flags.includes('tucked')) li.push('The wheel and tire sit farther in. Check clearance to the suspension.'); }
    li.push('The only sure check is a test fit.');
    return li;
  }
  function renderOut() {
    out.replaceChildren(); summary.textContent = '';
    if (!A) { summary.textContent = 'Enter your tire size to begin.'; return; }
    const c = B ? T.compare(A, B) : null, cards = [];
    if (!B) {
      cards.push(card('Overall diameter', fmtLen(T.diameterMm(A))), card('Section width', fmtLen(A.widthMm)), card('Sidewall height', fmtLen(T.sidewallMm(A))), card('Wheel revolutions', revs(A)));
      summary.textContent = `${T.label(A)}: overall diameter ${fmtLen(T.diameterMm(A))}, ${fmtLen(T.sidewallMm(A))} sidewall. Choose a size in the table or compare two sizes to see the differences.`;
    } else {
      const sp = speedExample(A, B), dir = c.dDiaPct > 0.05 ? 'larger' : c.dDiaPct < -0.05 ? 'smaller' : 'the same';
      cards.push(card('Overall diameter', `${fmtLen(T.diameterMm(A))} → ${fmtLen(T.diameterMm(B))}`, `${pctText(c.dDiaPct)} (${fmtDiff(c.dDiaMm)})`), card('Section width', `${fmtLen(A.widthMm)} → ${fmtLen(B.widthMm)}`, `${pctText(c.dWidthPct)} (${fmtDiff(c.dWidthMm)})`), card('Sidewall height', `${fmtLen(T.sidewallMm(A))} → ${fmtLen(T.sidewallMm(B))}`, `${pctText(c.dSidePct)} (${fmtDiff(c.dSideMm)})`), card('Wheel revolutions', `${revs(A)} → ${revs(B)}`),
        card('Speedometer', `${sp.from} → ${sp.to}`, `When your speedometer says ${sp.from} you are really doing ${sp.to}.`), card('Ride height', fmtDiff(c.rideHeightMm), c.rideHeightMm > 0.5 ? 'The axle, and the car, sits a little higher.' : c.rideHeightMm < -0.5 ? 'The axle, and the car, sits a little lower.' : 'About the same.'), card('Effective gearing', pctText(c.gearingPct), c.gearingPct < -0.05 ? 'Engine speed at the same road speed is lower, like a taller final gear.' : c.gearingPct > 0.05 ? 'Engine speed at the same road speed is higher, like a shorter final gear.' : 'No change.'));
      summary.textContent = `${T.label(A)} to ${T.label(B)}: overall diameter ${Math.abs(c.dDiaPct).toFixed(1)}% ${dir}${Math.abs(c.dDiaPct) > 0.05 ? `, speedometer reads ${c.dDiaPct > 0 ? 'low' : 'high'}` : ''}. When it shows ${sp.from} you are really doing ${sp.to}.${Math.abs(c.rideHeightMm) > 0.5 ? ` Ride height ${c.rideHeightMm > 0 ? 'rises' : 'drops'} about ${fmtLen(Math.abs(c.rideHeightMm))}.` : ''}`;
    }
    out.append(h('div', { class: 'wb-cards' }, cards), sideView(A, B));
    let fit = null;
    if (st.tab === 'whl') {
      fit = T.wheelFit({ oldWidthIn: st.wheel.oldW, oldOffsetMm: st.wheel.oldOff, newWidthIn: st.wheel.newW, newOffsetMm: st.wheel.newOff, oldTireWidthMm: A.widthMm, newTireWidthMm: (B || A).widthMm });
      const mm = (x) => `${sign(x, 0)} mm`;
      out.append(h('h3', { text: 'Wheel change' }), h('div', { class: 'wb-cards' }, [card('Backspacing', `${fit.backspacingOldIn.toFixed(2)} → ${fit.backspacingNewIn.toFixed(2)} in`, 'Distance from the mounting face to the inner edge of the wheel.'), card('Tire, inner edge', mm(fit.tire.inwardMm), 'Positive means closer to the suspension.'), card('Tire, outer edge', mm(fit.tire.outwardMm), 'Positive means farther out toward the fender.'), card('Wheel, inner / outer edge', `${mm(fit.wheel.inwardMm)} / ${mm(fit.wheel.outwardMm)}`)]), crossView(A, B, fit));
      summary.textContent += ` Wheel change: the tire’s inner edge moves ${Math.abs(fit.tire.inwardMm).toFixed(0)} mm ${fit.tire.inwardMm >= 0 ? 'toward' : 'away from'} the suspension and the outer edge ${Math.abs(fit.tire.outwardMm).toFixed(0)} mm ${fit.tire.outwardMm >= 0 ? 'toward' : 'away from'} the fender.`;
    }
    const ul = h('ul', { class: 'wb-checks' }); checksFor(A, B, c, fit).forEach((t) => ul.append(h('li', { html: t })));
    out.append(h('h3', { text: 'Things to check' }), ul);
    const key = `${st.size}|${st.compare}`; if (key !== lastKey && B) { lastKey = key; announce(summary.textContent); }
    onUpdate && onUpdate({ a: A, b: B, cmp: c, eq: EQ, fit });
  }
  function syncUrl() {
    const p = new URLSearchParams(); if (st.size) p.set('size', st.size); if (st.compare) p.set('compare', st.compare); if (st.tol !== 3) p.set('tol', String(st.tol)); if (st.tab !== 'eq') p.set('tab', st.tab);
    try { history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname); } catch {}
  }
  function renderAll() {
    A = T.parseSize(st.size); B = st.compare.trim() ? T.parseSize(st.compare) : null;
    sizeInput.setAttribute('aria-invalid', String(!!st.size.trim() && !A)); status.className = 'wb-status' + (st.size.trim() && !A ? ' bad' : '');
    status.textContent = A ? `Recognised ${T.label(A)}: overall diameter ${fmtLen(T.diameterMm(A))}, section width ${fmtLen(A.widthMm)}.` : st.size.trim() ? T.explainParseError(st.size) : T.explainParseError('');
    cmpInput.setAttribute('aria-invalid', String(!!st.compare.trim() && !B)); cmpStatus.className = 'wb-status' + (st.compare.trim() && !B ? ' bad' : '');
    cmpStatus.textContent = B ? `Recognised ${T.label(B)}: overall diameter ${fmtLen(T.diameterMm(B))}.` : st.compare.trim() ? T.explainParseError(st.compare) : 'Optional. Enter a second size, or pick one from Find equivalents.';
    if (A && !st.wheel.touched) { const r = T.rimWidthRangeIn(A.widthMm), rb = T.rimWidthRangeIn((B || A).widthMm); st.wheel.oldW = T.roundHalf((r[0] + r[1]) / 2); st.wheel.newW = T.roundHalf((rb[0] + rb[1]) / 2); nOW.i.value = st.wheel.oldW; nNW.i.value = st.wheel.newW; }
    keepBtn.setAttribute('aria-pressed', String(st.keepWidth)); buildRimChips(); renderTables(); renderOut(); syncUrl();
  }
  sizeInput.addEventListener('input', () => { st.size = sizeInput.value; st.wheel.touched = false; renderAll(); });
  cmpInput.addEventListener('input', () => { st.compare = cmpInput.value; renderAll(); });
  slTol.el.addEventListener('change', (e) => { st.tol = e.detail.value; renderAll(); });
  keepBtn.addEventListener('click', () => { st.keepWidth = !st.keepWidth; renderAll(); });
  for (const [n, k] of [[nOW, 'oldW'], [nOO, 'oldOff'], [nNW, 'newW'], [nNO, 'newOff']]) n.i.addEventListener('input', () => { const v = parseFloat(n.i.value); if (Number.isFinite(v)) { st.wheel[k] = v; st.wheel.touched = true; renderOut(); } });
  copyBtn.addEventListener('click', async () => {
    const url = location.origin + location.pathname + (location.search || ''); linkBox.value = url; linkBox.hidden = false;
    try { await navigator.clipboard.writeText(url); copyMsg.textContent = 'Link copied.'; announce('Link copied'); } catch { linkBox.select(); copyMsg.textContent = 'Press Ctrl+C or Cmd+C to copy the link.'; }
  });
  onUnitsChange(() => { if (host.isConnected) renderAll(); });
  ready = true;
  renderAll();
}
