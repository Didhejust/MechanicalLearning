// Gear Ratio Calculator UI. The math lives in gear-math.js; tire size parsing and circumference come from the tire-size tool.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { getUnits, onUnitsChange } from '../../../toolbox/tools/units.js';
import * as T from '../../tire-size/rigs/tire-math.js';
import * as G from './gear-math.js';

const BAYS = '../../bays/';
const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const h = (tag, attrs = {}, kids = []) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') n.textContent = v; else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v); } n.append(...[].concat(kids)); return n; };
const imp = () => getUnits() === 'imperial';
const spd = (kmh) => (imp() ? `${(kmh / G.KMH_PER_MPH).toFixed(0)} mph` : `${kmh.toFixed(0)} km/h`);
const sgn = (x, dp = 1) => (x > 0.05 ? '+' : x < -0.05 ? '−' : '') + Math.abs(x).toFixed(dp);
const CHIPS = ['205/55R16', '225/65R17', '265/70R17', '275/55R20', 'LT285/75R16'];

export function mountGearRatioRig(host, { onUpdate } = {}) {
  host.classList.add('rig'); host.setAttribute('data-no-units', '');
  const q = new URLSearchParams(location.search), num = (k, d, lo, hi) => { const v = parseFloat(q.get(k)); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
  const st = { size: q.get('size') ?? '265/70R17', axle: num('axle', 3.73, 1, 8), trans: q.get('trans') || 'auto6', custom: q.get('ratios') || '', redline: num('redline', 6000, 3000, 12000), speed: num('speed', 100, 40, 160), axle2: q.get('axle2') || '', size2: q.get('size2') || '' };

  // ---- 1. setup ----
  const sizeIn = h('input', { type: 'text', id: 'gr-size', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': 'gr-size-status' }); sizeIn.value = st.size;
  const sizeStatus = h('p', { id: 'gr-size-status', class: 'wb-status', role: 'status' });
  const chips = h('div', { class: 'wb-chips', role: 'group', 'aria-label': 'Common tire sizes' }, [h('span', { text: 'Try:', style: 'font-weight:600' })]);
  CHIPS.forEach((c) => { const b = h('button', { type: 'button', class: 'toggle', text: c }); b.addEventListener('click', () => { st.size = c; sizeIn.value = c; renderAll(); }); chips.append(b); });
  const axleIn = h('input', { type: 'number', id: 'gr-axle', min: 1, max: 8, step: 0.01 }); axleIn.value = st.axle;
  const axleChips = h('div', { class: 'wb-chips', role: 'group', 'aria-label': 'Common axle ratios' }, [h('span', { text: 'Common axle ratios:', style: 'font-weight:600' })]);
  G.AXLES.forEach((a) => { const b = h('button', { type: 'button', class: 'toggle', text: a.toFixed(2) }); b.addEventListener('click', () => { st.axle = a; axleIn.value = a; renderAll(); }); axleChips.append(b); });
  const transSel = h('select', { id: 'gr-trans', style: 'font:inherit;padding:.5rem;border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text)' });
  for (const [k, v] of Object.entries(G.PRESETS)) transSel.append(h('option', { value: k, text: `${v.name}: ${v.gears.map((g) => g.toFixed(2)).join(', ')}` }));
  transSel.append(h('option', { value: 'custom', text: 'My own gear ratios' })); transSel.value = st.trans;
  const customIn = h('input', { type: 'text', id: 'gr-custom', autocomplete: 'off', spellcheck: 'false', placeholder: '3.62, 2.05, 1.37, 1.00, 0.80', 'aria-describedby': 'gr-custom-status' }); customIn.value = st.custom;
  const customWrap = h('div', { class: 'wb-field' }, [h('label', { for: 'gr-custom', text: 'Gear ratios, first gear first' }), customIn, h('p', { id: 'gr-custom-status', class: 'wb-status', role: 'status' })]);
  const redIn = h('input', { type: 'number', id: 'gr-redline', min: 3000, max: 12000, step: 100 }); redIn.value = st.redline;
  const slSpeed = createSlider({ label: 'Road speed', min: 40, max: 160, step: 5, value: st.speed, unit: 'km/h' }); slSpeed.el.id = 'sl-speed';
  const ringIn = h('input', { type: 'number', id: 'gr-ring', min: 20, max: 80, step: 1, placeholder: 'ring teeth' }), pinIn = h('input', { type: 'number', id: 'gr-pinion', min: 5, max: 25, step: 1, placeholder: 'pinion teeth' });
  const teethOut = h('p', { id: 'gr-teeth', class: 'wb-status', role: 'status', text: 'Enter the tooth counts stamped on the axle or in its spec sheet.' });
  const sec1 = h('section', { 'aria-labelledby': 'gr-h1' }, [h('h2', { id: 'gr-h1', text: 'Your setup' }),
    h('p', { class: 'wb-note', text: 'Example values are filled in. Replace them with your own.' }),
    h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'gr-size', text: 'Tire size' }), sizeIn]), h('div', { class: 'wb-field' }, [h('label', { for: 'gr-axle', text: 'Axle (final drive) ratio' }), axleIn]), h('div', { class: 'wb-field' }, [h('label', { for: 'gr-redline', text: 'Redline (rpm)' }), redIn])]), sizeStatus, chips, axleChips,
    h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'gr-trans', text: 'Transmission' }), transSel]), customWrap]), slSpeed.el,
    h('details', {}, [h('summary', { text: 'Work out an axle ratio from its gear teeth' }), h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'gr-ring', text: 'Ring gear teeth' }), ringIn]), h('div', { class: 'wb-field' }, [h('label', { for: 'gr-pinion', text: 'Pinion teeth' }), pinIn])]), teethOut])]);

  // ---- 2. what if ----
  const axle2In = h('input', { type: 'number', id: 'gr-axle2', min: 1, max: 8, step: 0.01, placeholder: 'optional' }); axle2In.value = st.axle2;
  const size2In = h('input', { type: 'text', id: 'gr-size2', autocomplete: 'off', spellcheck: 'false', placeholder: 'optional, for example 285/70R17', 'aria-describedby': 'gr-size2-status' }); size2In.value = st.size2;
  const size2Status = h('p', { id: 'gr-size2-status', class: 'wb-status', role: 'status' });
  const sec2 = h('section', { 'aria-labelledby': 'gr-h2' }, [h('h2', { id: 'gr-h2', text: 'What if you change something?' }), h('p', { html: 'Optional. Try a different axle ratio (a <dfn data-term="regear">regear</dfn>), a different tire size, or both. Not sure of the tire diameter? Use the <a href="../tire-size/index.html">Tire &amp; Rim Size Calculator</a>.' }), h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'gr-axle2', text: 'New axle ratio' }), axle2In]), h('div', { class: 'wb-field' }, [h('label', { for: 'gr-size2', text: 'New tire size' }), size2In])]), size2Status]);

  // ---- 3. results ----
  const summary = h('p', { id: 'gr-summary', class: 'callout', role: 'status' });
  const out = h('div', { id: 'gr-out' });
  const copyBtn = h('button', { type: 'button', class: 'btn secondary', id: 'copy-link', text: 'Copy link to this view' }), linkBox = h('input', { type: 'text', id: 'gr-link', readonly: '', 'aria-label': 'Link to this view', style: 'width:100%;max-width:36rem;margin-top:.4rem;font:inherit;padding:.4rem', hidden: '' }), copyMsg = h('p', { class: 'wb-status', role: 'status', id: 'copy-msg' });
  const how = h('p', { class: 'wb-note', html: '<strong>How this works.</strong> Engine speed = road speed ÷ tire circumference × gear ratio × axle ratio. It ignores <dfn data-term="torque-converter">torque converter</dfn> slip and any <dfn data-term="transfer-case">transfer case</dfn> low range, so treat it as a close guide. Everything runs in your browser and nothing is sent anywhere.' });
  const sec3 = h('section', { 'aria-labelledby': 'gr-h3' }, [h('h2', { id: 'gr-h3', text: 'Results' }), summary, out, h('div', {}, [copyBtn, linkBox, copyMsg]), how]);
  host.append(sec1, sec2, sec3);

  // ---- logic ----
  const card = (title, big, text) => h('div', { class: 'wb-card' }, [h('h3', { text: title }), h('div', { class: 'big', text: big }), text ? h('p', { text }) : document.createTextNode('')]);
  function gearsNow() { if (st.trans === 'custom') return G.parseRatios(st.custom); return { ok: true, gears: G.PRESETS[st.trans].gears }; }
  function chart(rowsA, rowsB, redline, cruise) {
    const maxV = Math.max(...rowsA.map((r) => r.topKmh), ...(rowsB ? rowsB.map((r) => r.topKmh) : [0])) * 1.04, X0 = 60, X1 = 610, Y0 = 250, Y1 = 30, sx = (v) => X0 + (v / maxV) * (X1 - X0), maxR = redline * 1.12, sy = (r) => Y0 - (r / maxR) * (Y0 - Y1), kids = [];
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y0, x2: X0, y2: Y1, stroke: 'var(--text)' }), lbl(X0 - 8, Y1 - 12, 'Engine speed (rpm)', 'start', 11, false), lbl(X1, Y0 + 32, `Road speed (${imp() ? 'mph' : 'km/h'})`, 'end', 11, false));
    for (let r = 0; r <= redline; r += 2000) kids.push(el('line', { x1: X0, y1: sy(r), x2: X1, y2: sy(r), stroke: 'var(--border)' }), lbl(X0 - 6, sy(r) + 4, String(r), 'end', 10, false));
    const step = maxV / (imp() ? G.KMH_PER_MPH : 1) > 120 ? 40 : 20;
    for (let v = 0; v <= maxV / (imp() ? G.KMH_PER_MPH : 1); v += step) kids.push(lbl(sx(v * (imp() ? G.KMH_PER_MPH : 1)), Y0 + 14, String(v), 'middle', 10, false));
    kids.push(el('line', { x1: X0, y1: sy(redline), x2: X1, y2: sy(redline), stroke: 'var(--bad)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }), lbl(X1, sy(redline) - 5, 'Redline', 'end', 11, true, 'var(--bad)'));
    const line = (rows, dashed) => rows.forEach((r) => { kids.push(el('line', { x1: sx(0), y1: sy(0), x2: sx(r.topKmh), y2: sy(redline), stroke: dashed ? 'var(--pressure)' : 'var(--accent)', 'stroke-width': dashed ? 2 : 3, 'stroke-dasharray': dashed ? '5 4' : null }), ...(dashed ? [] : [lbl(sx(r.topKmh) + 3, sy(redline) + 14, String(r.gear), 'start', 11)])); });
    line(rowsA, false); if (rowsB) line(rowsB, true);
    kids.push(el('line', { x1: sx(cruise), y1: Y0, x2: sx(cruise), y2: Y1, stroke: 'var(--good)', 'stroke-width': 2 }), lbl(sx(cruise), Y1 - 2, spd(cruise), 'middle', 11, true, 'var(--good)'));
    return el('svg', { viewBox: '0 0 640 290', class: 'wb-draw', 'aria-hidden': 'true', focusable: 'false' }, kids);
  }
  let lastKey = '';
  function renderAll() {
    out.replaceChildren();
    const tire = T.parseSize(st.size), tire2 = st.size2.trim() ? T.parseSize(st.size2) : null, gr = gearsNow();
    sizeIn.setAttribute('aria-invalid', String(!tire)); sizeStatus.className = 'wb-status' + (!tire ? ' bad' : '');
    sizeStatus.textContent = tire ? `Recognised ${T.label(tire)}: overall diameter ${imp() ? (T.diameterMm(tire) / 25.4).toFixed(2) + ' in' : T.diameterMm(tire).toFixed(1) + ' mm'}.` : T.explainParseError(st.size);
    size2In.setAttribute('aria-invalid', String(!!st.size2.trim() && !tire2)); size2Status.className = 'wb-status' + (st.size2.trim() && !tire2 ? ' bad' : ''); size2Status.textContent = tire2 ? `Recognised ${T.label(tire2)}.` : st.size2.trim() ? T.explainParseError(st.size2) : '';
    customWrap.hidden = st.trans !== 'custom'; const cs = host.querySelector('#gr-custom-status'); cs.className = 'wb-status' + (!gr.ok ? ' bad' : ''); cs.textContent = st.trans === 'custom' ? (gr.ok ? `${gr.gears.length} gears recognised.` : gr.error) : ''; customIn.setAttribute('aria-invalid', String(st.trans === 'custom' && !gr.ok));
    slSpeed.el.querySelector('input').setAttribute('aria-describedby', 'gr-summary');
    if (!tire || !gr.ok || !(st.axle > 0)) { summary.textContent = !tire ? 'Enter a valid tire size to see results.' : !gr.ok ? gr.error : 'Enter an axle ratio.'; syncUrl(); return; }
    const circ = T.circumferenceMm(tire), dia = T.diameterMm(tire), gears = gr.gears;
    const rowsA = G.gearTable({ gears, finalDrive: st.axle, circumferenceMm: circ, speedKmh: st.speed, redline: st.redline }), top = rowsA.at(-1), band = G.cruiseBand(top.rpmAtSpeed);
    const axle2 = parseFloat(st.axle2), hasAxle2 = Number.isFinite(axle2) && axle2 > 0, hasWhat = hasAxle2 || !!tire2;
    let rowsB = null, ch = null, circ2 = circ, dia2 = dia, fa = st.axle;
    if (hasWhat) { circ2 = tire2 ? T.circumferenceMm(tire2) : circ; dia2 = tire2 ? T.diameterMm(tire2) : dia; fa = hasAxle2 ? axle2 : st.axle; rowsB = G.gearTable({ gears, finalDrive: fa, circumferenceMm: circ2, speedKmh: st.speed, redline: st.redline }); ch = G.gearingChangePct(st.axle, dia, fa, dia2); }
    const cards = [card('Engine speed in top gear', `${Math.round(top.rpmAtSpeed)} rpm`, `At ${spd(st.speed)}. ${band.label}.`), card('Overall ratio, top gear', top.overall.toFixed(2), `${gears.at(-1).toFixed(2)} × ${st.axle.toFixed(2)}`), card('Overall ratio, first gear', rowsA[0].overall.toFixed(2), `${gears[0].toFixed(2)} × ${st.axle.toFixed(2)}`), card('Top gear at the redline', spd(top.topKmh), `Engine at ${st.redline} rpm. The real top speed is usually lower because of drag.`)];
    out.append(h('div', { class: 'wb-cards' }, cards));
    // table
    const tbl = h('table', { class: 'wb-table' }, [h('caption', { text: 'Every gear' }), h('thead', {}, [h('tr', {}, ['Gear', 'Gear ratio', 'Overall ratio', `Engine rpm at ${spd(st.speed)}`, `Speed at ${st.redline} rpm`, 'Upshift at redline lands at'].map((t) => h('th', { scope: 'col', text: t })))])]), tb = h('tbody');
    rowsA.forEach((r) => tb.append(h('tr', {}, [h('th', { scope: 'row', text: String(r.gear) }), h('td', { text: r.ratio.toFixed(2) }), h('td', { text: r.overall.toFixed(2) }), h('td', { text: `${Math.round(r.rpmAtSpeed)} rpm` }), h('td', { text: spd(r.topKmh) }), h('td', { text: r.upshiftRpm == null ? 'top gear' : `${Math.round(r.upshiftRpm)} rpm` })])));
    tbl.append(tb); out.append(h('div', { class: 'wb-table-wrap', tabindex: '0', role: 'group', 'aria-label': 'Gear table. Scrolls sideways on small screens.' }, [tbl]), chart(rowsA, rowsB, st.redline, st.speed));
    let whatText = '';
    if (hasWhat) {
      const topB = rowsB.at(-1), eq = G.axleToRestore(st.axle, dia, dia2), bandB = G.cruiseBand(topB.rpmAtSpeed), dir = ch > 0.05 ? 'shorter' : ch < -0.05 ? 'taller' : 'the same';
      out.append(h('h3', { text: 'With your change' }), h('div', { class: 'wb-cards' }, [
        card('Engine speed in top gear', `${Math.round(top.rpmAtSpeed)} → ${Math.round(topB.rpmAtSpeed)} rpm`, `${sgn(ch)}% at ${spd(st.speed)}. ${bandB.label}.`),
        card('Effective gearing', `${sgn(ch)}%`, ch > 0.05 ? 'Shorter: more rpm and more pulling power at the wheels, with higher fuel use at speed.' : ch < -0.05 ? 'Taller: lower rpm and better economy, with less pulling power at the wheels.' : 'No change.'),
        card('Wheel force, first gear', `${sgn(ch)}%`, 'Pulling force at the road changes by the same amount as the effective gearing.'),
        card('Top gear at the redline', `${spd(top.topKmh)} → ${spd(topB.topKmh)}`),
        card('Axle ratio to keep stock rpm', eq.toFixed(2), tire2 ? `With ${T.label(tire2)} instead of ${T.label(tire)}.` : 'With no tire change, the same axle ratio.')]), (() => { const p = h('p', { class: 'wb-note' }); p.textContent = 'Check the speedometer: changing the tire size or the axle ratio changes what the speedometer reads. Many vehicles can be recalibrated.'; return p; })());
      whatText = ` With your change the gearing is ${Math.abs(ch).toFixed(1)}% ${dir}, giving ${Math.round(topB.rpmAtSpeed)} rpm in top gear at ${spd(st.speed)}.`;
    }
    const li = []; const lk = (href, text) => ` <a href="${BAYS}${href}">${text}</a>`;
    li.push('Engine speed here ignores torque converter slip, which adds a little rpm in an automatic, and the transfer case low range, which multiplies all ratios again.');
    li.push('If you regear a four-wheel-drive or all-wheel-drive vehicle, change both axles to the same ratio.' + lk('driveline/stations/03-4wd-and-awd.html', 'Driveline: 4WD and AWD'));
    li.push('Shorter gearing (numerically higher) pulls harder but revs higher and burns more fuel on the highway. Taller gearing does the opposite and can make the engine lug on hills.' + lk('transmission/stations/01-gears-and-ratios.html', 'Transmission: gears and ratios'));
    li.push('Keep the engine inside its power band when you choose a ratio.' + lk('engine/stations/03-torque-and-horsepower.html', 'Engine: torque and horsepower'));
    li.push('A tire change shifts the gearing the same way as an axle change.' + ` <a href="../tire-size/index.html?size=${encodeURIComponent(st.size)}">Tire &amp; Rim Size Calculator</a>`);
    const ul = h('ul', { class: 'wb-checks' }); li.forEach((t) => ul.append(h('li', { html: t }))); out.append(h('h3', { text: 'Things to know' }), ul);
    summary.textContent = `With ${T.label(tire)} tires, a ${st.axle.toFixed(2)} axle and top gear ${gears.at(-1).toFixed(2)}, the engine turns ${Math.round(top.rpmAtSpeed)} rpm at ${spd(st.speed)}. ${band.label}.${whatText}`;
    const key = `${st.size}|${st.axle}|${st.trans}|${st.axle2}|${st.size2}`; if (key !== lastKey) { lastKey = key; announce(summary.textContent); }
    onUpdate && onUpdate({ tire, circ, dia, gears, rowsA, top, ch, hasWhat, rowsB, st });
    syncUrl();
  }
  function syncUrl() {
    const p = new URLSearchParams(); p.set('size', st.size); p.set('axle', String(st.axle)); if (st.trans !== 'auto6') p.set('trans', st.trans); if (st.trans === 'custom' && st.custom) p.set('ratios', st.custom); if (st.redline !== 6000) p.set('redline', String(st.redline)); if (st.speed !== 100) p.set('speed', String(st.speed)); if (st.axle2) p.set('axle2', st.axle2); if (st.size2) p.set('size2', st.size2);
    try { history.replaceState(null, '', `?${p}`); } catch {}
  }
  const bind = (inp, key, conv = (v) => v) => inp.addEventListener('input', () => { st[key] = conv(inp.value); renderAll(); });
  bind(sizeIn, 'size'); bind(axleIn, 'axle', (v) => parseFloat(v) || 0); bind(redIn, 'redline', (v) => Math.min(12000, Math.max(3000, parseFloat(v) || 6000))); bind(customIn, 'custom'); bind(axle2In, 'axle2'); bind(size2In, 'size2');
  transSel.addEventListener('change', () => { st.trans = transSel.value; renderAll(); });
  slSpeed.el.addEventListener('change', (e) => { st.speed = e.detail.value; renderAll(); });
  const teeth = () => { const r = parseFloat(ringIn.value), p = parseFloat(pinIn.value); if (r > 0 && p > 0) { const a = G.axleFromTeeth(r, p); teethOut.textContent = `${r} ÷ ${p} = ${a.toFixed(2)}`; if (a >= 1 && a <= 8) { st.axle = Math.round(a * 100) / 100; axleIn.value = st.axle; renderAll(); } } };
  ringIn.addEventListener('input', teeth); pinIn.addEventListener('input', teeth);
  copyBtn.addEventListener('click', async () => { const url = location.origin + location.pathname + location.search; linkBox.value = url; linkBox.hidden = false; try { await navigator.clipboard.writeText(url); copyMsg.textContent = 'Link copied.'; announce('Link copied'); } catch { linkBox.select(); copyMsg.textContent = 'Press Ctrl+C or Cmd+C to copy the link.'; } });
  onUnitsChange(() => { if (host.isConnected) renderAll(); });
  renderAll();
}
