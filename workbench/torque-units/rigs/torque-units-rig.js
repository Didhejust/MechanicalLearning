// Torque Specs & Unit Converter UI: a unit converter, a bolt torque estimator, and a torque-wrench extension helper.
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { getUnits, onUnitsChange } from '../../../toolbox/tools/units.js';
import * as M from './torque-math.js';

const BAYS = '../../bays/';
const h = (tag, attrs = {}, kids = []) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') n.textContent = v; else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v); } n.append(...[].concat(kids)); return n; };
const imp = () => getUnits() === 'imperial';
const SEL = 'font:inherit;padding:.5rem;border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);max-width:100%';
const TABS = ['convert', 'bolt', 'ext'];

export function mountTorqueUnitsRig(host, { onUpdate } = {}) {
  host.classList.add('rig'); host.setAttribute('data-no-units', '');
  const src = new URLSearchParams(location.search), num = (k, d) => { const v = parseFloat(src.get(k)); return Number.isFinite(v) ? v : d; };
  const st = { tab: TABS.includes(src.get('tab')) ? src.get('tab') : 'convert', cat: M.category(src.get('cat')) ? src.get('cat') : 'torque', unit: src.get('unit') || '', value: num('value', 100),
    sys: src.get('sys') === 'sae' ? 'sae' : 'metric', size: src.get('size') || '', cls: src.get('cls') || '', lube: M.LUBE[src.get('lube')] ? src.get('lube') : 'dry',
    want: num('want', 100), wl: num('wl', 300), el: num('el', 60) };
  const field = (id, text, ctl) => h('div', { class: 'wb-field' }, [h('label', { for: id, text }), ctl]);
  let ready = false;

  // ---- converter ----
  const catSel = h('select', { id: 'tu-cat', style: SEL }); M.CATEGORIES.forEach((c) => catSel.append(h('option', { value: c.id, text: c.name }))); catSel.value = st.cat;
  const valIn = h('input', { type: 'number', id: 'tu-value', step: 'any' }); valIn.value = st.value;
  const fromSel = h('select', { id: 'tu-from', style: SEL });
  const convOut = h('div', { id: 'tu-out' }), convStatus = h('p', { class: 'wb-status', role: 'status', id: 'tu-status' });
  const convRoot = h('div', {}, [h('h2', { text: 'Unit converter' }), h('div', { class: 'wb-row' }, [field('tu-cat', 'What are you converting?', catSel), field('tu-value', 'Value', valIn), field('tu-from', 'From', fromSel)]), convStatus, convOut]);
  function fillFrom() {
    const cat = M.category(st.cat); fromSel.replaceChildren(...cat.units.map((u) => h('option', { value: u.id, text: u.label })));
    const pref = { torque: imp() ? 'lbft' : 'Nm', pressure: imp() ? 'psi' : 'kPa', length: imp() ? 'in' : 'mm', speed: imp() ? 'mph' : 'kmh', volume: imp() ? 'usqt' : 'L', mass: imp() ? 'lb' : 'kg', force: imp() ? 'lbf' : 'N', power: imp() ? 'hp' : 'kW', temperature: imp() ? 'F' : 'C', economy: imp() ? 'mpgus' : 'l100' };
    if (!cat.units.some((u) => u.id === st.unit)) st.unit = pref[st.cat] || cat.units[0].id; fromSel.value = st.unit;
  }
  function renderConvert() {
    convOut.replaceChildren(); const r = M.convert(st.cat, st.value, st.unit);
    valIn.setAttribute('aria-invalid', String(!r)); convStatus.className = 'wb-status' + (r ? '' : ' bad');
    if (!r) { convStatus.textContent = 'Enter a number to convert.'; return; }
    const from = r.find((x) => x.id === st.unit);
    convStatus.textContent = `${M.fmt(st.value)} ${from.label} is:`;
    const tbl = h('table', { class: 'wb-table' }, [h('caption', { text: `${M.category(st.cat).name}: every unit` }), h('thead', {}, [h('tr', {}, [h('th', { scope: 'col', text: 'Unit' }), h('th', { scope: 'col', text: 'Value' })])])]), tb = h('tbody');
    r.forEach((x) => tb.append(h('tr', {}, [h('th', { scope: 'row', text: x.label }), h('td', { text: M.fmt(x.value), style: x.id === st.unit ? 'font-weight:700' : '' })])));
    tbl.append(tb); convOut.append(h('div', { class: 'wb-table-wrap', tabindex: '0', role: 'group', 'aria-label': 'Converted values. Scrolls sideways on small screens.' }, [tbl]));
    if (st.cat === 'torque') convOut.append(h('p', { class: 'wb-note', text: 'Rule of thumb: one pound-foot is about 1.36 newton metres, and 12 pound-inches make one pound-foot.' }));
    if (st.cat === 'economy') convOut.append(h('p', { class: 'wb-note', text: 'Litres per 100 km counts fuel used, so smaller is better. Miles per gallon counts distance, so larger is better. US and imperial gallons differ.' }));
  }
  catSel.addEventListener('change', () => { st.cat = catSel.value; st.unit = ''; fillFrom(); renderAll(); });
  fromSel.addEventListener('change', () => { st.unit = fromSel.value; renderAll(); });
  valIn.addEventListener('input', () => { st.value = parseFloat(valIn.value); renderAll(); });

  // ---- bolt estimator ----
  const sysGroup = h('div', { class: 'wb-chips', role: 'group', 'aria-label': 'Bolt system' }, [h('span', { text: 'Bolt:', style: 'font-weight:600' })]);
  const sysBtns = {}; for (const [k, t] of [['metric', 'Metric (M6, M8…)'], ['sae', 'Inch (1/4, 5/16…)']]) { const b = h('button', { type: 'button', class: 'toggle', id: `sys-${k}`, text: t }); b.addEventListener('click', () => { st.sys = k; st.size = ''; st.cls = ''; fillBolt(); renderAll(); }); sysBtns[k] = b; sysGroup.append(b); }
  const sizeSel = h('select', { id: 'bt-size', style: SEL }), clsSel = h('select', { id: 'bt-cls', style: SEL }), lubeSel = h('select', { id: 'bt-lube', style: SEL });
  Object.entries(M.LUBE).forEach(([k, v]) => lubeSel.append(h('option', { value: k, text: `${v.name} (K = ${v.k})` }))); lubeSel.value = st.lube;
  const boltOut = h('div', { id: 'bt-out' });
  const boltRoot = h('div', {}, [h('h2', { text: 'Bolt torque estimator' }), h('p', { html: 'A general-purpose estimate for ordinary bolts, from the <dfn data-term="preload">preload</dfn> they should carry. <strong>For anything on a vehicle, use the maker’s torque specification.</strong> Many engine, suspension and wheel fasteners have their own values and some are <dfn data-term="torque-to-yield">torque-to-yield</dfn>.' }), sysGroup, h('div', { class: 'wb-row' }, [field('bt-size', 'Size', sizeSel), field('bt-cls', 'Strength', clsSel), field('bt-lube', 'Threads', lubeSel)]), boltOut]);
  function fillBolt() {
    const sizes = st.sys === 'metric' ? M.METRIC_SIZES : M.SAE_SIZES, classes = Object.keys(st.sys === 'metric' ? M.METRIC_CLASSES : M.SAE_GRADES);
    sizeSel.replaceChildren(...sizes.map((s) => h('option', { value: s.id, text: s.id }))); if (!sizes.some((s) => s.id === st.size)) st.size = st.sys === 'metric' ? 'M10' : '3/8-16'; sizeSel.value = st.size;
    clsSel.replaceChildren(...classes.map((c) => h('option', { value: c, text: st.sys === 'metric' ? `Class ${c}` : `Grade ${c}` }))); if (!classes.includes(st.cls)) st.cls = st.sys === 'metric' ? '8.8' : '5'; clsSel.value = st.cls;
  }
  const tq = (nm) => (imp() ? `${(nm / M.NM_PER_LBFT).toFixed(nm / M.NM_PER_LBFT < 10 ? 1 : 0)} lb·ft (${nm.toFixed(nm < 10 ? 1 : 0)} N·m)` : `${nm.toFixed(nm < 10 ? 1 : 0)} N·m (${(nm / M.NM_PER_LBFT).toFixed(nm / M.NM_PER_LBFT < 10 ? 1 : 0)} lb·ft)`);
  const card = (title, big, text) => h('div', { class: 'wb-card' }, [h('h3', { text: title }), h('div', { class: 'big', text: big }), text ? h('p', { text }) : document.createTextNode('')]);
  function renderBolt() {
    boltOut.replaceChildren(); for (const [k, b] of Object.entries(sysBtns)) b.setAttribute('aria-pressed', String(k === st.sys));
    const sizes = st.sys === 'metric' ? M.METRIC_SIZES : M.SAE_SIZES, s = sizes.find((x) => x.id === st.size) || sizes[0], k = M.LUBE[st.lube].k, proof = (st.sys === 'metric' ? M.METRIC_CLASSES : M.SAE_GRADES)[st.cls].proofMPa;
    const t = M.boltTorque({ diameterMm: s.d, stressAreaMm2: s.as, proofMPa: proof, k }), dry = M.boltTorque({ diameterMm: s.d, stressAreaMm2: s.as, proofMPa: proof, k: M.LUBE.dry.k });
    boltOut.append(h('div', { class: 'wb-cards' }, [card('Estimated torque', tq(t.torqueNm), `${s.id}, ${st.sys === 'metric' ? 'class' : 'grade'} ${st.cls}, ${M.LUBE[st.lube].name.toLowerCase()}`), card('Clamp load (preload)', imp() ? `${Math.round(t.preloadN / 4.4482216).toLocaleString('en-US')} lbf` : `${(t.preloadN / 1000).toFixed(1)} kN`, `${Math.round(t.preloadFraction * 100)}% of the ${imp() ? `${Math.round(t.proofLoadN / 4.4482216).toLocaleString('en-US')} lbf` : `${(t.proofLoadN / 1000).toFixed(1)} kN`} proof load`), card('Same size, dry threads', tq(dry.torqueNm), st.lube === 'dry' ? 'This is the dry figure.' : `Using the dry figure on ${st.lube === 'oiled' ? 'oiled' : 'anti-seize'} threads would over-tighten by about ${Math.round((dry.torqueNm / t.torqueNm - 1) * 100)}%.`)]));
    const rows = M.sizeTable(st.sys, st.cls, k), tbl = h('table', { class: 'wb-table' }, [h('caption', { text: `${st.sys === 'metric' ? 'Class' : 'Grade'} ${st.cls}, ${M.LUBE[st.lube].name.toLowerCase()}: every size` }), h('thead', {}, [h('tr', {}, ['Size', 'Torque', 'Clamp load'].map((x) => h('th', { scope: 'col', text: x })))])]), tb = h('tbody');
    rows.forEach((r) => tb.append(h('tr', {}, [h('th', { scope: 'row', text: r.id }), h('td', { text: tq(r.torqueNm), style: r.id === s.id ? 'font-weight:700' : '' }), h('td', { text: imp() ? `${Math.round(r.preloadN / 4.4482216).toLocaleString('en-US')} lbf` : `${(r.preloadN / 1000).toFixed(1)} kN` })])));
    tbl.append(tb); boltOut.append(h('div', { class: 'wb-table-wrap', tabindex: '0', role: 'group', 'aria-label': 'Bolt torque table. Scrolls sideways on small screens.' }, [tbl]));
    const lk = (href, text) => ` <a href="${BAYS}${href}">${text}</a>`, ul = h('ul', { class: 'wb-checks' });
    ['Torque is only a way to reach clamp force. Friction uses up most of the effort: roughly 90% goes into friction under the head and in the threads.',
      'Oil, anti-seize or dirty threads change the friction a lot. Use a torque figure for the condition the maker specifies, and never lubricate a bolt that is specified dry.',
      'Wheel lug nuts, cylinder head bolts, suspension and brake fasteners have vehicle-specific values. Look them up in the service information.' + lk('brakes/stations/02-discs-and-drums.html', 'Brakes: discs and drums'),
      'Torque-to-yield and angle-tightened bolts must be replaced every time they are removed.', 'Tighten in the right order and in stages. Use a calibrated torque wrench and keep the threads clean.'].forEach((t) => ul.append(h('li', { html: t })));
    boltOut.append(h('h3', { text: 'Things to know' }), ul);
  }
  sizeSel.addEventListener('change', () => { st.size = sizeSel.value; renderAll(); }); clsSel.addEventListener('change', () => { st.cls = clsSel.value; renderAll(); }); lubeSel.addEventListener('change', () => { st.lube = lubeSel.value; renderAll(); });

  // ---- extension ----
  const wantIn = h('input', { type: 'number', id: 'ex-want', step: 'any', min: 0 }), wlIn = h('input', { type: 'number', id: 'ex-wl', step: 'any', min: 1 }), elIn = h('input', { type: 'number', id: 'ex-el', step: 'any', min: 0 });
  const labels = [h('label', { for: 'ex-want' }), h('label', { for: 'ex-wl' }), h('label', { for: 'ex-el' })];
  const extOut = h('div', { id: 'ex-out' });
  const extRoot = h('div', {}, [h('h2', { text: 'Torque wrench with an extension' }), h('p', { html: 'A <dfn data-term="crowfoot">crowfoot</dfn> or extension that lengthens a <dfn data-term="torque-wrench">torque wrench</dfn> in a straight line makes the fastener receive more torque than the wrench shows. Set the wrench lower to compensate. Measure the wrench from the middle of the handle grip to the centre of the drive square, and the extension from the drive square to the centre of the nut.' }), h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [labels[0], wantIn]), h('div', { class: 'wb-field' }, [labels[1], wlIn]), h('div', { class: 'wb-field' }, [labels[2], elIn])]), extOut]);
  const ex = () => ({ tq: imp() ? 'lb·ft' : 'N·m', len: imp() ? 'in' : 'mm', tqF: imp() ? 1 / M.NM_PER_LBFT : 1, lenF: imp() ? 1 / 25.4 : 1 });
  function fillExt() { const u = ex(); wantIn.value = +(st.want * u.tqF).toFixed(2); wlIn.value = +(st.wl * u.lenF).toFixed(1); elIn.value = +(st.el * u.lenF).toFixed(1); labels[0].textContent = `Torque you want at the fastener (${u.tq})`; labels[1].textContent = `Wrench length (${u.len})`; labels[2].textContent = `Extension length (${u.len})`; }
  const readExt = () => { const u = ex(); const w = parseFloat(wantIn.value), l = parseFloat(wlIn.value), e = parseFloat(elIn.value); if (Number.isFinite(w)) st.want = w / u.tqF; if (Number.isFinite(l)) st.wl = l / u.lenF; if (Number.isFinite(e)) st.el = e / u.lenF; renderAll(); };
  [wantIn, wlIn, elIn].forEach((i) => i.addEventListener('input', readExt));
  function renderExt() {
    extOut.replaceChildren(); const u = ex(), ok = st.want > 0 && st.wl > 0 && st.el >= 0 && Number.isFinite(st.want + st.wl + st.el);
    if (!ok) { extOut.append(h('p', { class: 'wb-status bad', text: 'Enter a torque, a wrench length and an extension length (0 or more).' })); return; }
    const set = M.extensionSetting(st.want, st.wl, st.el), pct = (set / st.want) * 100;
    extOut.append(h('div', { class: 'wb-cards' }, [card('Set the wrench to', `${(set * u.tqF).toFixed(set * u.tqF < 10 ? 1 : 0)} ${u.tq}`, `${pct.toFixed(0)}% of the torque you want`), card('If you do not adjust', `${(M.extensionActual(st.want, st.wl, st.el) * u.tqF).toFixed(0)} ${u.tq}`, `The fastener would get ${((M.extensionActual(st.want, st.wl, st.el) / st.want - 1) * 100).toFixed(0)}% too much.`)]), h('p', { class: 'wb-note', text: 'The setting only applies when the extension points straight along the wrench. At 90 degrees to the wrench the torque does not change, so no adjustment is needed. A torque multiplier or an extension with a different drive size can change things again.' }));
    extOut.append(h('p', { class: 'wb-note', html: 'Setting = desired × wrench length ÷ (wrench length + extension length).' }));
  }

  const initialTab = st.tab;
  const tabs = mountTabs(host, { label: 'Tools', tabs: [{ id: 'convert', label: 'Unit converter', root: convRoot }, { id: 'bolt', label: 'Bolt torque estimator', root: boltRoot }, { id: 'ext', label: 'Wrench extension', root: extRoot }], onChange: (i, id) => { st.tab = id; if (ready) { syncUrl(); announce(`${id === 'convert' ? 'Unit converter' : id === 'bolt' ? 'Bolt torque estimator' : 'Wrench extension'}`); } } });
  const copyBtn = h('button', { type: 'button', class: 'btn secondary', id: 'copy-link', text: 'Copy link to this view' }), linkBox = h('input', { type: 'text', id: 'tu-link', readonly: '', 'aria-label': 'Link to this view', style: 'width:100%;max-width:36rem;margin-top:.4rem;font:inherit;padding:.4rem', hidden: '' }), copyMsg = h('p', { class: 'wb-status', role: 'status', id: 'copy-msg' });
  host.append(h('div', {}, [copyBtn, linkBox, copyMsg]), h('p', { class: 'wb-note', html: '<strong>How this works.</strong> Conversions use exact standard factors. The bolt estimate is T = K × d × F, with the preload F taken as 75% of the bolt’s proof load and K depending on the threads. It is a guide for ordinary fasteners, not a replacement for the vehicle maker’s specification. Everything runs in your browser and nothing is sent anywhere.' }));
  function syncUrl() {
    const p = new URLSearchParams(); p.set('tab', st.tab);
    if (st.tab === 'convert') { p.set('cat', st.cat); p.set('unit', st.unit); if (Number.isFinite(st.value)) p.set('value', String(st.value)); }
    if (st.tab === 'bolt') { p.set('sys', st.sys); p.set('size', st.size); p.set('cls', st.cls); p.set('lube', st.lube); }
    if (st.tab === 'ext') { p.set('want', String(st.want)); p.set('wl', String(st.wl)); p.set('el', String(st.el)); }
    try { history.replaceState(null, '', `?${p}`); } catch {}
  }
  function renderAll() { renderConvert(); renderBolt(); renderExt(); if (ready) { syncUrl(); onUpdate && onUpdate({ st }); } }
  copyBtn.addEventListener('click', async () => { const url = location.origin + location.pathname + location.search; linkBox.value = url; linkBox.hidden = false; try { await navigator.clipboard.writeText(url); copyMsg.textContent = 'Link copied.'; announce('Link copied'); } catch { linkBox.select(); copyMsg.textContent = 'Press Ctrl+C or Cmd+C to copy the link.'; } });
  fillFrom(); fillBolt(); fillExt();
  tabs.select(Math.max(0, TABS.indexOf(initialTab)));
  onUnitsChange(() => { if (host.isConnected) { fillFrom(); fillExt(); renderAll(); } });
  ready = true; renderAll();
}
