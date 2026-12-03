// Engine Displacement Calculator UI. Values are stored in millimetres and cc; the inputs and results follow the units setting.
import { el } from '../../../toolbox/tools/svg.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { getUnits, onUnitsChange } from '../../../toolbox/tools/units.js';
import * as D from './displacement-math.js';

const BAYS = '../../bays/';
const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const h = (tag, attrs = {}, kids = []) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') n.textContent = v; else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v); } n.append(...[].concat(kids)); return n; };
const imp = () => getUnits() === 'imperial';
const toDisp = (mm) => (imp() ? +(mm / D.MM_PER_IN).toFixed(3) : +mm.toFixed(2));
const fromDisp = (v) => (imp() ? v * D.MM_PER_IN : v);
const lenU = () => (imp() ? 'in' : 'mm');
const fmtLen = (mm) => (imp() ? `${(mm / D.MM_PER_IN).toFixed(3)} in` : `${mm.toFixed(1)} mm`);
const fmtDisp = (cc) => (imp() ? `${D.ccToCi(cc).toFixed(0)} cubic inches (${D.ccToLitres(cc).toFixed(1)} L)` : `${Math.round(cc).toLocaleString('en-US')} cc (${D.ccToLitres(cc).toFixed(1)} L)`);
const fmtSpeed = (ms) => (imp() ? `${Math.round(ms * D.FT_PER_MIN_PER_MS).toLocaleString('en-US')} ft/min` : `${ms.toFixed(1)} m/s`);
const sgn = (x, dp = 1) => (x > 0.05 ? '+' : x < -0.05 ? '−' : '') + Math.abs(x).toFixed(dp);

export function mountDisplacementRig(host, { onUpdate } = {}) {
  host.classList.add('rig'); host.setAttribute('data-no-units', '');
  const q = new URLSearchParams(), src = new URLSearchParams(location.search), g = (k, d) => { const v = parseFloat(src.get(k)); return Number.isFinite(v) ? v : d; };
  const st = { bore: g('bore', 86), stroke: g('stroke', 86), cyl: Math.min(16, Math.max(1, Math.round(g('cyl', 4)))), rpm: g('rpm', 6500), chamber: g('chamber', 40), dish: g('dish', 6), gasket: g('gasket', 0.9), deck: g('deck', 0.3), target: g('target', 10.5), bore2: src.get('bore2') ? g('bore2', NaN) : NaN, stroke2: src.get('stroke2') ? g('stroke2', NaN) : NaN, cyl2: src.get('cyl2') ? g('cyl2', NaN) : NaN };
  void q;
  const labels = [];
  const field = (id, text, unit, attrs, key, { mm = false, conv } = {}) => {
    const input = h('input', { type: 'number', id, step: 'any', ...attrs }), label = h('label', { for: id }); labels.push(() => { label.textContent = unit === 'len' ? `${text} (${lenU()})` : unit ? `${text} (${unit})` : text; });
    const sync = () => { const v = st[key]; input.value = Number.isFinite(v) ? (mm ? toDisp(v) : v) : ''; };
    input.addEventListener('input', () => { const v = parseFloat(input.value); st[key] = Number.isFinite(v) ? (mm ? fromDisp(v) : v) : NaN; renderAll(); });
    return { f: h('div', { class: 'wb-field' }, [label, input]), input, sync };
  };
  const fBore = field('de-bore', 'Bore', 'len', { min: 0 }, 'bore', { mm: true }), fStroke = field('de-stroke', 'Stroke', 'len', { min: 0 }, 'stroke', { mm: true }), fCyl = field('de-cyl', 'Cylinders', '', { min: 1, max: 16, step: 1 }, 'cyl'), fRpm = field('de-rpm', 'Redline', 'rpm', { min: 1000, max: 20000, step: 100 }, 'rpm');
  const fCh = field('de-chamber', 'Combustion chamber volume', 'cc', { min: 0 }, 'chamber'), fDish = field('de-dish', 'Piston dish (negative for a dome)', 'cc', {}, 'dish'), fGas = field('de-gasket', 'Compressed head gasket thickness', 'len', { min: 0 }, 'gasket', { mm: true }), fDeck = field('de-deck', 'Piston below deck at the top (negative if it sticks up)', 'len', {}, 'deck', { mm: true }), fTarget = field('de-target', 'Target compression ratio', ':1', { min: 2, max: 25, step: 0.1 }, 'target');
  const fB2 = field('de-bore2', 'New bore', 'len', { min: 0, placeholder: 'optional' }, 'bore2', { mm: true }), fS2 = field('de-stroke2', 'New stroke', 'len', { min: 0, placeholder: 'optional' }, 'stroke2', { mm: true }), fC2 = field('de-cyl2', 'New cylinders', '', { min: 1, max: 16, step: 1, placeholder: 'optional' }, 'cyl2');
  const status = h('p', { id: 'de-status', class: 'wb-status', role: 'status' });
  const chips = h('div', { class: 'wb-chips', role: 'group', 'aria-label': 'Example engines' }, [h('span', { text: 'Try:', style: 'font-weight:600' })]);
  D.PRESETS.forEach((p) => { const b = h('button', { type: 'button', class: 'toggle', id: `pre-${p.id}`, text: p.name }); b.addEventListener('click', () => { Object.assign(st, { bore: p.boreMm, stroke: p.strokeMm, cyl: p.cylinders, rpm: p.rpm }); syncAll(); renderAll(); announce(`${p.name} entered`); }); chips.append(b); });
  const sec1 = h('section', { 'aria-labelledby': 'de-h1' }, [h('h2', { id: 'de-h1', text: 'Your engine' }), h('p', { class: 'wb-note', text: 'Example values are filled in. Replace them with your engine’s.' }), h('div', { class: 'wb-row' }, [fBore.f, fStroke.f, fCyl.f, fRpm.f]), status, chips]);
  const sec2 = h('section', { 'aria-labelledby': 'de-h2' }, [h('h2', { id: 'de-h2', text: 'Compression ratio' }), h('p', { html: 'Optional. The <dfn data-term="compression-ratio">compression ratio</dfn> depends on the <dfn data-term="clearance-volume">clearance volume</dfn> left above the piston. Enter what you know; the defaults are typical.' }), h('div', { class: 'wb-row' }, [fCh.f, fDish.f, fGas.f, fDeck.f]), h('div', { class: 'wb-row' }, [fTarget.f])]);
  const sec3 = h('section', { 'aria-labelledby': 'de-h3' }, [h('h2', { id: 'de-h3', text: 'What if you change the engine?' }), h('p', { html: 'Optional. Try an <dfn data-term="overbore">overbore</dfn>, a <dfn data-term="stroker">stroker</dfn> crank or a different number of cylinders. Leave a box empty to keep the current value.' }), h('div', { class: 'wb-row' }, [fB2.f, fS2.f, fC2.f])]);
  const summary = h('p', { id: 'de-summary', class: 'callout', role: 'status' }), out = h('div', { id: 'de-out' });
  const copyBtn = h('button', { type: 'button', class: 'btn secondary', id: 'copy-link', text: 'Copy link to this view' }), linkBox = h('input', { type: 'text', id: 'de-link', readonly: '', 'aria-label': 'Link to this view', style: 'width:100%;max-width:36rem;margin-top:.4rem;font:inherit;padding:.4rem', hidden: '' }), copyMsg = h('p', { class: 'wb-status', role: 'status', id: 'copy-msg' });
  const how = h('p', { class: 'wb-note', html: '<strong>How this works.</strong> <dfn data-term="displacement">Displacement</dfn> = π ÷ 4 × bore² × stroke × cylinders. Compression ratio = (swept volume + clearance volume) ÷ clearance volume. Everything runs in your browser and nothing is sent anywhere. Real engines also depend on rod length, valve timing and the exact chamber shape, so measure before you build.' });
  const sec4 = h('section', { 'aria-labelledby': 'de-h4' }, [h('h2', { id: 'de-h4', text: 'Results' }), summary, out, h('div', {}, [copyBtn, linkBox, copyMsg]), how]);
  host.append(sec1, sec2, sec3, sec4);
  const fields = [fBore, fStroke, fCyl, fRpm, fCh, fDish, fGas, fDeck, fTarget, fB2, fS2, fC2];
  const syncAll = () => { labels.forEach((f) => f()); fields.forEach((f) => f.sync()); };

  const card = (title, big, text) => h('div', { class: 'wb-card' }, [h('h3', { text: title }), h('div', { class: 'big', text: big }), text ? h('p', { text }) : document.createTextNode('')]);
  function cutaway(bore, stroke, clearCc, bore2, stroke2) {
    const kids = [], H = (cc, b) => (cc * 1000) / ((Math.PI / 4) * b * b), clearH = H(clearCc, bore), maxB = Math.max(bore, bore2 || 0), maxS = Math.max(stroke, stroke2 || 0), sc = Math.min(200 / maxB, 190 / (maxS + 25));
    const draw = (x0, b, s, solid) => { const w = b * sc, top = 40, ch = clearH * sc, pt = 14, bdc = top + ch + s * sc + pt; return [el('rect', { x: x0 - w / 2, y: top, width: w, height: ch + s * sc + pt + 20, fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: x0 - w / 2 + 2, y: top + ch + s * sc, width: w - 4, height: pt, fill: solid ? 'var(--accent)' : 'none', 'fill-opacity': 0.8, stroke: 'var(--accent)', 'stroke-width': 2, 'stroke-dasharray': solid ? null : '6 4' }), el('rect', { x: x0 - w / 2 + 2, y: top + 1, width: w - 4, height: Math.max(2, ch), fill: 'var(--pressure)', 'fill-opacity': 0.35 }), el('rect', { x: x0 - w / 2 + 2, y: top + ch, width: w - 4, height: pt, fill: 'none', stroke: 'var(--text-soft)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }), el('line', { x1: x0 - w / 2, y1: bdc + 30, x2: x0 + w / 2, y2: bdc + 30, stroke: 'var(--text)' }), lbl(x0, bdc + 46, `bore ${fmtLen(b)}`, 'middle', 12), lbl(x0 + w / 2 + 8, top + ch + pt + (s * sc) / 2, `stroke ${fmtLen(s)}`, 'start', 12)]; };
    kids.push(lbl(150, 18, 'Cylinder cutaway to scale', 'middle', 13), ...draw(150, bore, stroke, true));
    if (bore2) kids.push(lbl(430, 18, 'With your change', 'middle', 13), ...draw(430, bore2, stroke2, true));
    kids.push(lbl(320, 285, 'Orange band = clearance volume (not to the same scale as the bore). Dashed piston = top of stroke, solid = bottom.', 'middle', 11, false));
    return el('svg', { viewBox: '0 0 640 300', class: 'wb-draw', 'aria-hidden': 'true', focusable: 'false' }, kids);
  }
  let lastKey = '';
  function renderAll() {
    out.replaceChildren();
    const okEng = st.bore >= 30 && st.bore <= 200 && st.stroke >= 30 && st.stroke <= 200 && st.cyl >= 1 && st.cyl <= 16;
    status.className = 'wb-status' + (okEng ? '' : ' bad');
    if (!okEng) { status.textContent = 'Enter a bore and stroke between 30 and 200 mm (1.2 and 7.9 inches) and 1 to 16 cylinders.'; summary.textContent = status.textContent; ['de-bore', 'de-stroke', 'de-cyl'].forEach((id) => host.querySelector('#' + id).setAttribute('aria-invalid', String(!okEng))); syncUrl(); return; }
    ['de-bore', 'de-stroke', 'de-cyl'].forEach((id) => host.querySelector('#' + id).setAttribute('aria-invalid', 'false'));
    const per = D.cylinderVolumeCc(st.bore, st.stroke), total = per * st.cyl, ratio = D.boreStrokeRatio(st.bore, st.stroke), sq = D.squareness(ratio), ps = D.meanPistonSpeedMs(st.stroke, st.rpm), pb = D.pistonSpeedBand(ps);
    status.textContent = `${st.cyl} cylinders of ${fmtLen(st.bore)} × ${fmtLen(st.stroke)}: ${fmtDisp(total)}.`;
    const cards = [card('Displacement', fmtDisp(total), `${st.cyl} × ${imp() ? `${D.ccToCi(per).toFixed(1)} cubic inches` : `${per.toFixed(1)} cc`} per cylinder`), card('Bore : stroke', ratio.toFixed(2), sq.label), card('Mean piston speed at redline', fmtSpeed(ps), `${pb.label}. At ${st.rpm} rpm.`)];
    let cr = null, clear = null;
    const haveCr = Number.isFinite(st.chamber) && st.chamber > 0;
    if (haveCr) { clear = D.clearanceVolumeCc({ boreMm: st.bore, chamberCc: st.chamber, dishCc: Number.isFinite(st.dish) ? st.dish : 0, gasketBoreMm: st.bore + 1, gasketThicknessMm: Number.isFinite(st.gasket) ? st.gasket : 0, deckMm: Number.isFinite(st.deck) ? st.deck : 0 }); if (clear.totalCc > 0) { cr = D.compressionRatio(per, clear.totalCc); const og = D.octaneGuide(cr); cards.push(card('Compression ratio', `${cr.toFixed(1)} : 1`, `${og.label}.`), card('Clearance volume', `${clear.totalCc.toFixed(1)} cc`, `Chamber ${clear.chamberCc.toFixed(1)} + dish ${clear.dishCc.toFixed(1)} + gasket ${clear.gasketCc.toFixed(1)} + deck ${clear.deckCc.toFixed(1)} cc`)); } }
    if (Number.isFinite(st.target) && st.target > 2) { const need = D.chamberForRatio({ boreMm: st.bore, strokeMm: st.stroke, targetRatio: st.target, dishCc: Number.isFinite(st.dish) ? st.dish : 0, gasketBoreMm: st.bore + 1, gasketThicknessMm: Number.isFinite(st.gasket) ? st.gasket : 0, deckMm: Number.isFinite(st.deck) ? st.deck : 0 }); cards.push(card(`Chamber for ${st.target.toFixed(1)} : 1`, need > 0 ? `${need.toFixed(1)} cc` : 'Not possible', need > 0 ? 'The combustion chamber volume needed in the head, with everything else as entered.' : 'The other volumes already add up to more than the target allows. Use a dome, a thinner gasket or a smaller dish.')); }
    out.append(h('div', { class: 'wb-cards' }, cards));
    const b2 = Number.isFinite(st.bore2) ? st.bore2 : st.bore, s2 = Number.isFinite(st.stroke2) ? st.stroke2 : st.stroke, c2 = Number.isFinite(st.cyl2) ? Math.round(st.cyl2) : st.cyl, hasWhat = Number.isFinite(st.bore2) || Number.isFinite(st.stroke2) || Number.isFinite(st.cyl2);
    let whatText = '', tot2 = null;
    if (hasWhat && b2 >= 30 && b2 <= 200 && s2 >= 30 && s2 <= 200 && c2 >= 1 && c2 <= 16) {
      tot2 = D.displacementCc(b2, s2, c2); const chg = (tot2 / total - 1) * 100, ps2 = D.meanPistonSpeedMs(s2, st.rpm), per2 = D.cylinderVolumeCc(b2, s2);
      const wc = [card('New displacement', fmtDisp(tot2), `${sgn(chg)}% (${imp() ? sgn(D.ccToCi(tot2 - total), 0) + ' cubic inches' : sgn(tot2 - total, 0) + ' cc'})`), card('New bore : stroke', D.boreStrokeRatio(b2, s2).toFixed(2), D.squareness(D.boreStrokeRatio(b2, s2)).label), card('New piston speed at redline', fmtSpeed(ps2), `${D.pistonSpeedBand(ps2).label}.`)];
      if (haveCr && clear.totalCc > 0) { const ncr = D.compressionRatio(per2, clear.totalCc); wc.push(card('Compression ratio with the same clearance', `${ncr.toFixed(1)} : 1`, `${sgn(ncr - cr)} compared with now. A bigger swept volume raises it unless the chamber grows too.`)); }
      out.append(h('h3', { text: 'With your change' }), h('div', { class: 'wb-cards' }, wc)); whatText = ` With your change: ${fmtDisp(tot2)}, ${sgn(chg)}%.`;
    }
    out.append(cutaway(st.bore, st.stroke, clear ? clear.totalCc : 0.0001, tot2 ? b2 : null, tot2 ? s2 : null));
    const lk = (href, text) => ` <a href="${BAYS}${href}">${text}</a>`, li = [];
    li.push('Bigger displacement usually means more torque, but the engine also needs more air and fuel and may use more fuel.' + lk('engine/stations/02-compression-and-displacement.html', 'Engine: compression and displacement'));
    li.push('Piston speed limits revs. Above about 20 m/s (about 4,000 ft/min) parts need to be built for it.' + lk('engine/stations/03-torque-and-horsepower.html', 'Engine: torque and horsepower'));
    li.push('A higher compression ratio makes more power but needs higher-octane fuel, or the engine can knock and be damaged.' + lk('fuel-ignition/stations/02-spark-and-injection.html', 'Fuel: spark and injection'));
    li.push('Diesels run much higher compression ratios, around 15:1 to 20:1, because they ignite the fuel by compression alone.' + lk('diesel/stations/01-compression-ignition.html', 'Diesel: compression ignition'));
    li.push('Always check the real clearance volume by measuring (a “cc-ing” of the chamber). Casting variations, valve recesses and the exact gasket change the answer.');
    const ul = h('ul', { class: 'wb-checks' }); li.forEach((t) => ul.append(h('li', { html: t }))); out.append(h('h3', { text: 'Things to know' }), ul);
    summary.textContent = `${st.cyl} cylinders of ${fmtLen(st.bore)} × ${fmtLen(st.stroke)} give ${fmtDisp(total)}. ${sq.label}. Piston speed at ${st.rpm} rpm is ${fmtSpeed(ps)}: ${pb.label.toLowerCase()}.${cr ? ` Compression ratio ${cr.toFixed(1)}:1.` : ''}${whatText}`;
    const key = `${st.bore}|${st.stroke}|${st.cyl}|${st.bore2}|${st.stroke2}|${st.cyl2}`; if (key !== lastKey) { lastKey = key; announce(`Displacement ${fmtDisp(total)}`); }
    onUpdate && onUpdate({ st, per, total, ratio, ps, cr, clear, tot2 });
    syncUrl();
  }
  function syncUrl() {
    const p = new URLSearchParams(); const put = (k, v) => { if (Number.isFinite(v)) p.set(k, String(Math.round(v * 1000) / 1000)); };
    put('bore', st.bore); put('stroke', st.stroke); put('cyl', st.cyl); put('rpm', st.rpm); put('chamber', st.chamber); put('dish', st.dish); put('gasket', st.gasket); put('deck', st.deck); put('target', st.target); put('bore2', st.bore2); put('stroke2', st.stroke2); put('cyl2', st.cyl2);
    try { history.replaceState(null, '', `?${p}`); } catch {}
  }
  copyBtn.addEventListener('click', async () => { const url = location.origin + location.pathname + location.search; linkBox.value = url; linkBox.hidden = false; try { await navigator.clipboard.writeText(url); copyMsg.textContent = 'Link copied.'; announce('Link copied'); } catch { linkBox.select(); copyMsg.textContent = 'Press Ctrl+C or Cmd+C to copy the link.'; } });
  onUnitsChange(() => { if (host.isConnected) { syncAll(); renderAll(); } });
  syncAll(); renderAll();
}
