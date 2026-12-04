// Station 2 rig (two tabs): how clogged filters behave, and a service planner that adjusts intervals for driving conditions.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { getUnits, onUnitsChange } from '../../../toolbox/tools/units.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const imp = () => getUnits() === 'imperial';
const dist = (km) => (imp() ? `${Math.round(km * 0.621371).toLocaleString('en-US')} mi` : `${Math.round(km).toLocaleString('en-US')} km`);
export function mountServiceRig(host, { onUpdate } = {}) {
  host.classList.add('rig'); host.setAttribute('data-no-units', '');
  const st = { type: 'oil', load: 0, oilT: 90, cond: 'normal', odo: 23000, perYear: 15000 };
  const group = (name, items, key, pre, after) => {
    const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.3rem 0';
    const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l);
    const btns = {}; for (const [k, v] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = v; b.addEventListener('click', () => { st[key] = k; after(); }); btns[k] = b; g.append(b); }
    return { g, btns };
  };
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  // ---- filters tab ----
  const fsvg = el('svg', { viewBox: '0 0 640 200', role: 'img', 'aria-label': 'A filter cartridge seen from the side with dirt collecting on the filter paper as it clogs, and a bar showing how much of the flow still gets through.' });
  const gT = group('Filter', P.FILTERS, 'type', 'ft', () => renderFilters());
  const sL = mk('sl-load', 'How clogged the filter is', 0, 100, 5, 0, '%'), sO = mk('sl-oilt', 'Oil temperature (oil filter)', -10, 120, 5, 90, '°C');
  const fro = document.createElement('div'); fro.className = 'readouts';
  const fmsg = document.createElement('p'); fmsg.className = 'callout'; fmsg.setAttribute('role', 'status'); fmsg.id = 'filter-msg';
  const fRoot = document.createElement('div'); fRoot.append(fsvg, gT.g, sL.el, sO.el, fro, fmsg);
  // ---- planner tab ----
  const gC = group('Driving', Object.fromEntries(Object.entries(P.CONDITIONS).map(([k, v]) => [k, v.name])), 'cond', 'cd', () => renderPlan());
  const sOdo = mk('sl-odo', 'Odometer now', 0, 250000, 1000, 23000, '', (v) => dist(v)), sYr = mk('sl-year', 'Distance driven per year', 4000, 40000, 1000, 15000, '', (v) => dist(v));
  const planOut = document.createElement('div'); planOut.id = 'plan-out'; const pmsg = document.createElement('p'); pmsg.className = 'callout'; pmsg.setAttribute('role', 'status'); pmsg.id = 'plan-msg';
  const pRoot = document.createElement('div'); pRoot.append(gC.g, sOdo.el, sYr.el, planOut, pmsg);
  mountTabs(host, { label: 'Filters and service intervals', tabs: [{ id: 'filters', label: 'Filters clog', root: fRoot }, { id: 'plan', label: 'Service planner', root: pRoot }] });

  let lastBypass = false;
  function renderFilters() {
    for (const [k, b] of Object.entries(gT.btns)) b.setAttribute('aria-pressed', String(k === st.type));
    const e = P.filterEffect(st.type, st.load, st.oilT), kids = [lbl(320, 18, `${P.FILTERS[st.type]}: ${st.load}% clogged`, 'middle', 13)];
    kids.push(el('rect', { x: 100, y: 40, width: 120, height: 130, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: 110, y: 170 - (st.load / 100) * 110 - 10, width: 100, height: (st.load / 100) * 110, fill: 'var(--text-soft)', 'fill-opacity': 0.8 }), lbl(160, 188, 'dirt on the filter paper', 'middle', 11, false));
    const flow = st.type === 'oil' ? (100 - e.bypassPct) : st.type === 'fuel' ? e.pressurePct : e.flowPct;
    kids.push(lbl(430, 70, st.type === 'oil' ? 'Oil that is filtered' : st.type === 'fuel' ? 'Fuel pressure at the engine' : 'Air getting through', 'middle', 12), el('rect', { x: 290, y: 85, width: 280, height: 26, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x: 290, y: 85, width: 280 * flow / 100, height: 26, fill: flow < 60 ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }), lbl(430, 130, `${Math.round(flow)}%`, 'middle', 14));
    if (st.type === 'oil') kids.push(lbl(430, 160, `Pressure drop ${e.dpKpa.toFixed(0)} kPa. Bypass valve opens at ${P.BYPASS_KPA} kPa.`, 'middle', 12, false));
    fsvg.replaceChildren(...kids); sO.el.hidden = st.type !== 'oil';
    const rows = st.type === 'oil' ? [['dp', 'Pressure drop across the filter', `${e.dpKpa.toFixed(0)} kPa`], ['bp', 'Bypass valve open', `${Math.round(e.bypassPct)}%`]] : st.type === 'air' ? [['flow', 'Airflow', `${Math.round(e.flowPct)}%`], ['loss', 'Power lost at full throttle', `${e.powerLossPct.toFixed(1)}%`]] : st.type === 'fuel' ? [['flow', 'Fuel pressure at the engine', `${Math.round(e.pressurePct)}%`]] : [['flow', 'Airflow from the vents', `${Math.round(e.flowPct)}%`]];
    fro.innerHTML = rows.map(([k, n, v]) => `<div class="readout"><b id="ro-${k}">${v}</b><span>${n}</span></div>`).join('');
    const text = e.symptom; if (fmsg.textContent !== text) fmsg.textContent = text;
    const byp = st.type === 'oil' && e.bypassPct > 0; if (byp !== lastBypass) { lastBypass = byp; announce(byp ? 'The bypass valve has opened' : 'The bypass valve is closed'); }
    onUpdate && onUpdate({ ...st, filter: e });
  }
  function renderPlan() {
    for (const [k, b] of Object.entries(gC.btns)) b.setAttribute('aria-pressed', String(k === st.cond));
    const rows = P.ITEMS.map((it) => ({ it, n: P.nextDue(it, st.cond, st.odo, st.perYear) })).sort((a, b) => a.n.monthsLeft - b.n.monthsLeft);
    const tbl = document.createElement('table'); tbl.className = 'wb-table';
    tbl.innerHTML = '<caption>What is due, soonest first</caption><thead><tr><th scope="col">Job</th><th scope="col">Every</th><th scope="col">Next due in</th><th scope="col">Status</th></tr></thead>';
    const tb = document.createElement('tbody');
    for (const { it, n } of rows) { const ds = P.dueState(n), tr = document.createElement('tr'); const every = `${n.km == null ? '' : dist(n.km) + ' or '}${n.months} months`; const left = `${Number.isFinite(n.kmLeft) ? dist(n.kmLeft) + ', ' : ''}${n.monthsLeft.toFixed(1)} months`; tr.innerHTML = `<th scope="row"></th><td></td><td></td><td><span class="badge ${ds.id === 'ok' ? 'close' : ds.id === 'soon' ? 'ok' : 'far'}"></span></td>`; tr.children[0].textContent = it.name; tr.children[1].textContent = every; tr.children[2].textContent = left; tr.querySelector('.badge').textContent = ds.label; tb.append(tr); }
    tbl.append(tb); const wrap = document.createElement('div'); wrap.className = 'wb-table-wrap'; wrap.tabIndex = 0; wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', 'Service schedule. Scrolls sideways on small screens.'); wrap.append(tbl); planOut.replaceChildren(wrap);
    const first = rows[0], soon = rows.filter((r) => P.dueState(r.n).id !== 'ok').length;
    const text = `${P.CONDITIONS[st.cond].name}: ${soon} job${soon === 1 ? ' is' : 's are'} due now or soon. The next one is ${first.it.name.toLowerCase()} in ${first.n.monthsLeft.toFixed(1)} months.${st.cond !== 'normal' ? ' Hard driving shortens the intervals, so jobs come around sooner.' : ''}`;
    if (pmsg.textContent !== text) pmsg.textContent = text;
    onUpdate && onUpdate({ ...st, plan: rows });
  }
  const render = () => { renderFilters(); renderPlan(); };
  for (const [s, k] of [[sL, 'load'], [sO, 'oilT'], [sOdo, 'odo'], [sYr, 'perYear']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  onUnitsChange(() => { if (host.isConnected) renderPlan(); });
  render();
}
