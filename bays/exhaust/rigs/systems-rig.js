// Station 3 rig (three tabs): EGR and NOx, a diesel particulate filter filling and cleaning, and SCR with DEF.
import { el, lbl, mkSlider, btnGroup, presetRow, readoutBox, messageBox } from './ui.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const PATTERNS = { city: ['Short city trips', 8, 200], mixed: ['Mixed driving', 20, 320], commuter: ['Longer commute', 30, 300], highway: ['Long motorway runs', 60, 450] };
const CATS = { good: ['Healthy catalyst', 1], worn: ['Worn catalyst', 0.6], dead: ['Dead catalyst', 0.15] };
export function mountSystemsRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  let ready = false;
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'group', 'aria-label': 'For the selected tab: how much exhaust gas the EGR valve lets back into the intake and what it does to NOx, how the soot load of a diesel particulate filter changes day by day, or how much NOx the SCR catalyst removes. Select a part for details.' });
  host.append(svg);
  const st = { tab: 'egr', eload: 45, coolant: 90, valve: 'ok', pattern: 'city', days: 90, exh: 350, def: 80, conc: 32.5, cat: 'good' };
  const panelEl = document.createElement('div'), panel = mountPartsPanel(panelEl, PARTS);
  // EGR
  const sEL = mkSlider('sl-eload', 'Engine load', 5, 100, 5, 45, '%'), sCo = mkSlider('sl-coolant', 'Coolant temperature', 20, 110, 5, 90, '°C');
  const gV = btnGroup('EGR valve', P.EGR_VALVES, 'vv', (k) => { st.valve = k; render(); });
  const rowE = presetRow([['p-cruise', 'Warm, steady cruise', {}], ['p-idle', 'Warm idle', { eload: 5 }], ['p-cold', 'Cold engine', { coolant: 30 }], ['p-open', 'Valve stuck open, idling', { eload: 5, valve: 'open' }], ['p-shut', 'Valve stuck closed, cruising', { valve: 'closed' }], ['p-clog', 'Valve clogged with carbon', { valve: 'clogged' }]], (vals) => { Object.assign(st, { eload: 45, coolant: 90, valve: 'ok' }, vals); sEL.set(st.eload, true); sCo.set(st.coolant, true); render(); });
  const egrRoot = document.createElement('div'); egrRoot.append(rowE, sEL.el, sCo.el, gV.g);
  // DPF
  const sDays = mkSlider('sl-days', 'Days of driving', 10, 120, 5, 90, 'days');
  const gP = btnGroup('Driving pattern', Object.fromEntries(Object.entries(PATTERNS).map(([k, v]) => [k, v[0]])), 'pt', (k) => { st.pattern = k; render(); });
  const dpfRoot = document.createElement('div'); dpfRoot.append(gP.g, sDays.el);
  // SCR
  const sEx = mkSlider('sl-exh', 'Exhaust temperature', 100, 600, 10, 350, '°C'), sDe = mkSlider('sl-def', 'DEF tank level', 0, 100, 5, 80, '%'), sCn = mkSlider('sl-conc', 'DEF strength (urea in the fluid)', 0, 40, 0.5, 32.5, '%', (v) => v.toFixed(1));
  const gS = btnGroup('SCR catalyst', Object.fromEntries(Object.entries(CATS).map(([k, v]) => [k, v[0]])), 'sc', (k) => { st.cat = k; render(); });
  const rowS = presetRow([['p-ok', 'Warm, correct DEF', {}], ['p-cold', 'Cold start', { exh: 150 }], ['p-empty', 'DEF tank empty', { def: 0 }], ['p-water', 'Water in the DEF tank', { conc: 0 }], ['p-dead', 'Dead catalyst', { cat: 'dead' }]], (vals) => { Object.assign(st, { exh: 350, def: 80, conc: 32.5, cat: 'good' }, vals); sEx.set(st.exh, true); sDe.set(st.def, true); sCn.set(st.conc, true); render(); });
  const scrRoot = document.createElement('div'); scrRoot.append(rowS, sEx.el, sDe.el, sCn.el, gS.g);
  mountTabs(host, { label: 'Emission systems', tabs: [{ id: 'egr', label: 'EGR', root: egrRoot }, { id: 'dpf', label: 'Particulate filter', root: dpfRoot }, { id: 'scr', label: 'SCR and DEF', root: scrRoot }], onChange: (i, id) => { st.tab = id; if (ready) render(); } });
  const ro = readoutBox(), msg = messageBox('systems-msg'); host.append(ro.el, msg, panelEl);
  let last = '';
  const bar = (kids, x, y, w, h, v, max, c, label, val) => { kids.push(lbl(x, y - 8, label, 'start', 12), el('rect', { x, y, width: w, height: h, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x, y, width: Math.max(2, Math.min(w, (v / max) * w)), height: h, fill: c, 'fill-opacity': 0.85 }), lbl(x + w, y - 8, val, 'end', 12)); };
  function renderEgr() {
    const dem = P.egrDemandPct({ load: st.eload / 100, coolantC: st.coolant }), act = P.egrActualPct(dem, st.valve), nox = P.noxRelative(act), flame = P.peakFlameC(st.eload / 100, act), idle = P.idleQuality(act, st.eload / 100), code = P.egrCode(dem, act);
    const kids = [lbl(320, 18, 'Exhaust gas recirculation', 'middle', 13)];
    kids.push(el('rect', { x: 30, y: 60, width: 200, height: 60, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(130, 95, 'Intake', 'middle', 12), el('rect', { x: 30, y: 200, width: 200, height: 60, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(130, 235, 'Exhaust', 'middle', 12));
    kids.push(el('line', { x1: 130, y1: 200, x2: 130, y2: 120, stroke: 'var(--text)', 'stroke-width': 12 }), el('line', { x1: 130, y1: 200, x2: 130, y2: 120, stroke: 'var(--bad)', 'stroke-opacity': Math.min(1, act / 25) * 0.9, 'stroke-width': 8 }));
    const vv = el('g', {}, [el('rect', { x: 100, y: 144, width: 60, height: 32, rx: 6, fill: st.valve === 'ok' ? 'var(--surface-2)' : 'var(--oil)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(130, 165, 'EGR valve', 'middle', 11)]); panel.bind(vv, 'egr'); kids.push(vv);
    kids.push(lbl(130, 285, `${act}% of the intake charge is exhaust gas`, 'middle', 11, false));
    bar(kids, 300, 80, 300, 22, nox * 100, 100, 'var(--good)', 'NOx compared with no EGR', `${Math.round(nox * 100)} %`);
    bar(kids, 300, 150, 300, 22, flame - 1500, 1000, 'var(--oil)', 'Peak flame temperature', `${Math.round(flame)} °C`);
    bar(kids, 300, 220, 300, 22, act, 25, st.valve === 'ok' ? 'var(--accent)' : 'var(--bad)', 'Exhaust gas returned', `${act} %`);
    svg.replaceChildren(...kids); gV.mark(st.valve);
    ro.set([['dem', 'Computer asks for', `${dem} %`], ['act', 'Actually flowing', `${act} %`], ['nox', 'NOx compared with no EGR', `${Math.round(nox * 100)} %`], ['flame', 'Peak flame temperature', `${Math.round(flame)} °C`], ['idle', 'Idle', idle.label], ['code', 'Code', code || 'None']]);
    const bits = [dem === 0 ? (st.coolant < 60 ? 'The engine is cold, so the computer keeps the EGR valve shut: EGR would make the cold engine run badly.' : st.eload < 12 ? 'At idle the computer keeps the EGR valve shut, because exhaust in the intake makes idling rough.' : 'At full load the valve is shut so that the engine gives all its power.') : `The computer asks for ${dem} percent exhaust gas. It cannot burn, so the flame is cooler and NOx falls to ${Math.round(nox * 100)} percent.`];
    if (st.valve === 'open' && st.eload < 15) bits.push(`The stuck-open valve lets ${act} percent exhaust into the intake at idle: the engine runs ${idle.label.toLowerCase()}.`);
    if (code === 'P0401') bits.push('Less flows than the computer asked for, so the NOx is higher than it should be and the engine can ping under load. The code is P0401.');
    if (code === 'P0402') bits.push('Gas flows when none was asked for. The code is P0402.');
    return bits.join(' ');
  }
  function renderDpf() {
    const [name, km, tC] = PATTERNS[st.pattern], r = P.dpfSimulate({ days: st.days, tripKm: km, avgExhaustC: tC }), kids = [lbl(320, 18, `Soot in the filter: ${name.toLowerCase()}`, 'middle', 13)];
    const X0 = 60, W = 540, Y0 = 50, H = 200, X = (d) => X0 + (d / st.days) * W, Y = (v) => Y0 + H - (v / 120) * H;
    kids.push(el('line', { x1: X0, y1: Y0 + H, x2: X0 + W, y2: Y0 + H, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 + H, stroke: 'var(--text)' }));
    [[P.DPF_TRIGGER, 'forced regeneration starts', 'var(--good)'], [P.DPF_WARN, 'warning light', 'var(--oil)'], [P.DPF_LIMP, 'limp mode', 'var(--bad)']].forEach(([v, n, c]) => kids.push(el('line', { x1: X0, y1: Y(v), x2: X0 + W, y2: Y(v), stroke: c, 'stroke-width': 2, 'stroke-dasharray': '6 5' }), lbl(X0 + W - 4, Y(v) - 4, `${n} (${v}%)`, 'end', 10, false, c)));
    kids.push(el('path', { d: r.loads.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 3 }));
    r.events.forEach((e) => kids.push(el('circle', { cx: X(e.day), cy: Y(5), r: 5, fill: 'var(--good)', stroke: 'var(--text)' })));
    kids.push(lbl(X0 + W / 2, Y0 + H + 32, `days of driving (${st.days})`, 'middle', 11, false), lbl(X0 - 6, Y0 + 4, '120%', 'end', 10, false), lbl(X0 - 6, Y0 + H, '0', 'end', 10, false));
    const fin = r.loads.at(-1);
    svg.replaceChildren(...kids); gP.mark(st.pattern);
    ro.set([['dload', 'Soot load at the end', `${Math.round(fin)} %`], ['dwarn', 'Warning light on day', r.warnDay ?? 'Never'], ['dlimp', 'Limp mode on day', r.limpDay ?? 'Never'], ['dregen', 'Regenerations completed', String(r.events.length)], ['dbp', 'Back pressure at the end', `${P.dpfBackPressureKpa(Math.min(fin, 100)).toFixed(0)} kPa`], ['dnet', 'Soot added per km, net', `${r.netPctPerKm.toFixed(2)} %`]]);
    const bits = [`${name}: each trip is about ${km} km with an exhaust at about ${tC} °C. ${r.passivePctPerKm > 0.15 ? 'The exhaust is hot enough to burn off more soot than the engine makes, so the filter cleans itself.' : r.passivePctPerKm > 0 ? 'The exhaust burns off some soot but less than the engine makes, so the load slowly builds up.' : 'The exhaust never gets hot enough to burn soot off, so the load builds up every day.'}`];
    if (r.events.length) bits.push(`The computer ran ${r.events.length} forced regeneration${r.events.length > 1 ? 's' : ''}: the trips are long enough for it to finish.`);
    if (r.limpDay) bits.push(`The filter filled up on day ${r.limpDay} and the vehicle goes into limp mode. It needs a forced regeneration at a workshop, or a new filter if the ash has built up.`);
    else if (r.warnDay) bits.push(`The warning light came on on day ${r.warnDay}. A long drive at highway speed would clean the filter.`);
    return bits.join(' ');
  }
  function renderScr() {
    const health = CATS[st.cat][1], conv = P.scrConversion({ tempC: st.exh, defConcPct: st.conc, health, defLevelPct: st.def }), out = P.SCR_ENGINE_OUT * (1 - conv), ok = out <= P.NOX_LIMIT_GKWH, ds = P.defState(st.def), range = P.defRangeKm(st.def, 20, 30);
    const kids = [lbl(320, 18, 'Selective catalytic reduction', 'middle', 13)];
    kids.push(el('line', { x1: 40, y1: 70, x2: 600, y2: 70, stroke: 'var(--text)', 'stroke-width': 12 }), el('line', { x1: 40, y1: 70, x2: 600, y2: 70, stroke: 'var(--bad)', 'stroke-opacity': 0.15 + 0.85 * Math.min(1, st.exh / 600), 'stroke-width': 8 }));
    const box = (x, w, text, g) => { const gg = el('g', {}, [el('rect', { x, y: 48, width: w, height: 44, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x + w / 2, 75, text, 'middle', 11)]); if (g) panel.bind(gg, g); kids.push(gg); };
    box(70, 90, 'Particulate filter', 'dpf'); box(320, 120, 'SCR catalyst', 'scr');
    kids.push(el('line', { x1: 250, y1: 70, x2: 250, y2: 110, stroke: 'var(--accent)', 'stroke-width': 4 }), el('rect', { x: 218, y: 110, width: 64, height: 24, rx: 5, fill: 'var(--surface-2)', stroke: 'var(--accent)', 'stroke-width': 3 }), lbl(250, 127, 'DEF', 'middle', 11), lbl(250, 150, 'injector', 'middle', 10, false));
    kids.push(lbl(40, 42, 'engine', 'start', 11, false), lbl(600, 42, 'tailpipe', 'end', 11, false));
    bar(kids, 60, 200, 380, 20, SCR_OUT(st), 4.5, ok ? 'var(--good)' : 'var(--bad)', 'NOx at the tailpipe (g/kWh)', out.toFixed(2));
    kids.push(el('line', { x1: 60 + (P.NOX_LIMIT_GKWH / 4.5) * 380, y1: 198, x2: 60 + (P.NOX_LIMIT_GKWH / 4.5) * 380, y2: 230, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(60 + (P.NOX_LIMIT_GKWH / 4.5) * 380, 246, `limit ${P.NOX_LIMIT_GKWH}`, 'middle', 10, false));
    kids.push(lbl(60, 276, `Before the SCR: ${P.SCR_ENGINE_OUT.toFixed(1)} g/kWh`, 'start', 11, false));
    kids.push(lbl(530, 190, 'DEF tank', 'middle', 12), el('rect', { x: 500, y: 200, width: 60, height: 80, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: 500, y: 280 - st.def * 0.8, width: 60, height: st.def * 0.8, fill: ds.id === 'ok' ? 'var(--accent)' : 'var(--bad)', 'fill-opacity': 0.8 }), lbl(530, 298, `${st.def} %`, 'middle', 11));
    svg.replaceChildren(...kids); gS.mark(st.cat);
    ro.set([['conv', 'NOx removed', `${Math.round(conv * 100)} %`], ['nout', 'NOx at the tailpipe', `${out.toFixed(2)} g/kWh`], ['ncheck', 'Against the limit', ok ? 'Pass' : 'Fail'], ['def', 'DEF level', ds.label], ['range', 'DEF range left', `${Math.round(range)} km`], ['use', 'DEF used', `${P.defConsumptionLPer100km(30).toFixed(1)} L per 100 km`]]);
    const bits = [`The SCR removes ${Math.round(conv * 100)} percent of the NOx, leaving ${out.toFixed(2)} g/kWh against a limit of ${P.NOX_LIMIT_GKWH}: ${ok ? 'pass' : 'fail'}.`];
    if (st.def <= 0) bits.push('The DEF tank is empty, so no fluid is sprayed, nothing is cleaned and the engine power will be cut.');
    else if (st.exh < 250) bits.push('The exhaust is too cold for the catalyst to work yet.');
    else if (P.defQualityFactor(st.conc) < 0.95) bits.push(`The fluid is ${st.conc < 31 ? 'too weak' : 'too strong'} (it should be 32.5 percent urea), which cuts the conversion. Watered-down DEF and plain water are common faults.`);
    if (st.cat !== 'good') bits.push('The catalyst itself has lost some of its ability to convert.');
    if (ds.id === 'low') bits.push('The DEF is low. Refill soon.');
    return bits.join(' ');
  }
  function SCR_OUT(s) { const h = CATS[s.cat][1]; return P.SCR_ENGINE_OUT * (1 - P.scrConversion({ tempC: s.exh, defConcPct: s.conc, health: h, defLevelPct: s.def })); }
  function render() {
    const text = st.tab === 'egr' ? renderEgr() : st.tab === 'dpf' ? renderDpf() : renderScr(); if (msg.textContent !== text) msg.textContent = text;
    const key = `${st.tab}|${text.slice(0, 50)}`; if (key !== last && ready) { last = key; announce(text.split('. ')[0]); }
    onUpdate && onUpdate({ ...st });
  }
  for (const [s, k] of [[sEL, 'eload'], [sCo, 'coolant'], [sDays, 'days'], [sEx, 'exh'], [sDe, 'def'], [sCn, 'conc']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  ready = true; render();
}
