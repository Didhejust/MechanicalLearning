// Station 5 rig (three tabs): oil cleanliness, cavitation versus aeration, and a slow-function pressure and flow test.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export function mountFailuresRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  let ready = false;
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': 'A drawing for the selected tab: particles before and after a filter with the ISO cleanliness code, a pump inlet with vacuum and air, or a gauge of the pump test result.' });
  host.append(svg);
  const st = { tab: 'clean', count: 1500, beta: 200, comp: 'piston', lift: 0.3, id: 38, cold: false, air: 0, level: 100, stall: 350, noload: 100, atp: 95, drift: 0 };
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const tog = (id, text, on) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = text; b.addEventListener('click', on); return b; };
  const mkRoot = (...els) => { const d = document.createElement('div'); d.append(...els); return d; };
  // contamination
  const sCount = mk('sl-count', 'Particles bigger than 4 µm in the tank oil (per mL)', 20, 20000, 20, 1500, '', (v) => v.toLocaleString('en-US')), sBeta = mk('sl-beta', 'Filter beta ratio', 2, 1000, 1, 200, ''), compGroup = document.createElement('div');
  compGroup.setAttribute('role', 'group'); compGroup.setAttribute('aria-label', 'Component'); compGroup.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.3rem 0'; const cl = document.createElement('span'); cl.textContent = 'Most sensitive part:'; cl.style.fontWeight = 600; compGroup.append(cl);
  const compBtns = {}; for (const [k, v] of Object.entries({ servo: 'Servo valve', piston: 'Piston pump', gear: 'Gear pump', cylinder: 'Cylinder only' })) { const b = tog('cp-' + k, v, () => { st.comp = k; render(); }); compBtns[k] = b; compGroup.append(b); }
  // noise
  const sLift = mk('sl-lift', 'Pump above the oil level', 0, 1.5, 0.1, 0.3, 'm', (v) => v.toFixed(1)), sId = mk('sl-id', 'Suction line inner diameter', 16, 50, 2, 38, 'mm'), sAir = mk('sl-air', 'Air leak at a suction fitting', 0, 10, 1, 0, '%'), sLevel = mk('sl-level', 'Oil level in the tank', 10, 100, 5, 100, '%');
  const coldBtn = tog('cold', 'Cold, thick oil (−10 °C)', () => { st.cold = !st.cold; render(); });
  // test
  const sStall = mk('sl-stall', 'Pressure when a function is stalled', 150, 350, 5, 350, 'bar'), sNo = mk('sl-noload', 'Pump flow with no load', 20, 120, 5, 100, 'L/min'), sAt = mk('sl-atp', 'Pump flow at working pressure', 20, 120, 5, 95, 'L/min'), sDrift = mk('sl-drift', 'Cylinder drift under load', 0, 60, 5, 0, 'mm/min');
  const mkTab = { clean: mkRoot(sCount.el, sBeta.el, compGroup), noise: mkRoot(sLift.el, sId.el, sAir.el, sLevel.el, coldBtn), test: mkRoot(sStall.el, sNo.el, sAt.el, sDrift.el) };
  mountTabs(host, { label: 'Failures', tabs: [{ id: 'clean', label: 'Contamination', root: mkTab.clean }, { id: 'noise', label: 'Noise: cavitation or aeration', root: mkTab.noise }, { id: 'test', label: 'Slow function test', root: mkTab.test }], onChange: (i, id) => { st.tab = id; if (ready) render(); } });
  const ro = document.createElement('div'); ro.className = 'readouts'; const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'fail-msg'; host.append(ro, msg);
  const setRo = (rows) => { ro.innerHTML = rows.map(([k, n, v]) => `<div class="readout"><b id="ro-${k}">${v}</b><span>${n}</span></div>`).join(''); };
  let lastKey = '';
  function renderClean() {
    const down = P.downstreamCount(st.count, st.beta), c6 = st.count / 3.4, c14 = st.count / 15, dc6 = down / 3.4, dc14 = down / 15, before = P.isoString({ c4: st.count, c6, c14 }), after = P.isoString({ c4: down, c6: dc6, c14: dc14 }), target = P.TARGETS[st.comp], eff = P.filterEfficiencyPct(st.beta);
    const kids = [lbl(320, 18, 'Particles in the oil before and after the filter (one pass)', 'middle', 13)];
    const dots = (x0, n, seed) => { const out = []; const shown = Math.min(90, Math.max(2, Math.round(Math.log10(n + 1) * 22))); for (let i = 0; i < shown; i++) out.push(el('circle', { cx: x0 + ((i * 53 + seed) % 150), cy: 60 + ((i * 37 + seed * 3) % 150), r: 2.5, fill: 'var(--text)', 'fill-opacity': 0.7 })); return out; };
    kids.push(el('rect', { x: 40, y: 50, width: 170, height: 170, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), ...dots(50, st.count, 7), lbl(125, 242, `before: ${before}`, 'middle', 13), lbl(125, 262, `${Math.round(st.count).toLocaleString('en-US')} per mL`, 'middle', 11, false));
    kids.push(el('polygon', { points: '260,95 330,135 260,175 250,135', fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(290, 138, 'Filter', 'middle', 12), lbl(290, 200, `β = ${st.beta}`, 'middle', 12), lbl(290, 218, `${eff.toFixed(1)}% caught`, 'middle', 11, false));
    kids.push(el('rect', { x: 380, y: 50, width: 170, height: 170, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), ...dots(390, down, 19), lbl(465, 242, `after: ${after}`, 'middle', 13), lbl(465, 262, `${down.toFixed(down < 10 ? 1 : 0)} per mL`, 'middle', 11, false));
    svg.replaceChildren(...kids);
    setRo([['iso', 'Oil cleanliness now (ISO 4406)', before], ['iso2', 'After the filter', after], ['eff', 'Filter efficiency', `${eff.toFixed(1)}%`], ['target', `Typical target for ${P_NAMES[st.comp]}`, target]]);
    for (const [k, b] of Object.entries(compBtns)) b.setAttribute('aria-pressed', String(k === st.comp));
    const worse = P.isoCode(st.count) > Number(target.split('/')[0]);
    return { text: `The oil is ${before} (particles of 4, 6 and 14 µm per mL). ${worse ? `That is dirtier than the ${target} usually aimed for with a ${P_NAMES[st.comp]}: hard particles score the close-fitting parts, and every worn part makes more particles.` : `That meets the ${target} usually aimed for with a ${P_NAMES[st.comp]}.`} Each ISO code number is double the particle count, so a few steps cleaner is a big change. A filter with a higher beta ratio catches more of the particles on each pass.` };
  }
  const P_NAMES = { servo: 'servo valve', piston: 'piston pump', gear: 'gear pump', cylinder: 'cylinder' };
  function renderNoise() {
    const visc = st.cold ? 800 : 46, vac = P.suctionVacuumBar({ qLpm: 60, idMm: st.id, lengthM: 1.5, liftM: st.lift, viscosityCst: visc }), d = P.noiseDiagnosis({ vacuumBar: vac, airLeakPct: st.air, oilLevelPct: st.level });
    const kids = [lbl(320, 18, 'Pump inlet', 'middle', 13)];
    kids.push(el('rect', { x: 60, y: 130, width: 200, height: 120, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: 62, y: 130 + (1 - st.level / 100) * 118 + 2, width: 196, height: (st.level / 100) * 118 - 2, fill: 'var(--oil)', 'fill-opacity': d.id === 'aeration' || d.id === 'both' ? 0.35 : 0.6 }), lbl(160, 270, `Tank, oil at ${st.level}%`, 'middle', 11, false));
    kids.push(el('path', { d: `M200 ${150 + st.lift * 20} V80 H420`, fill: 'none', stroke: 'var(--return)', 'stroke-width': Math.max(4, st.id / 5) }), el('circle', { cx: 470, cy: 80, r: 34, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(470, 85, 'Pump', 'middle', 12));
    if (d.id === 'aeration' || d.id === 'both') for (let i = 0; i < 12; i++) kids.push(el('circle', { cx: 150 + ((i * 29) % 100), cy: 150 + ((i * 17) % 80), r: 3 + (i % 3), fill: '#ffffff', 'fill-opacity': 0.8, stroke: 'var(--text)', 'stroke-width': 0.5 }));
    if (d.id === 'cavitation' || d.id === 'both') for (let i = 0; i < 6; i++) kids.push(el('circle', { cx: 300 + i * 18, cy: 80, r: 4, fill: 'none', stroke: 'var(--bad)', 'stroke-width': 2 }));
    kids.push(lbl(470, 150, `Inlet vacuum ${vac.toFixed(2)} bar`, 'middle', 13, true, vac > P.INLET_LIMIT_BAR ? 'var(--bad)' : 'var(--text)'), lbl(470, 170, `limit about ${P.INLET_LIMIT_BAR} bar`, 'middle', 11, false), lbl(470, 220, d.id === 'ok' ? 'Quiet' : d.id === 'cavitation' ? 'Rattling like gravel' : d.id === 'aeration' ? 'Whining and foamy' : 'Gravel noise and foam', 'middle', 14, true, d.id === 'ok' ? 'var(--good)' : 'var(--bad)'));
    svg.replaceChildren(...kids);
    setRo([['vac', 'Pump inlet vacuum', `${vac.toFixed(2)} bar`], ['air', 'Air getting in', `${st.air}%`], ['diag', 'Diagnosis', d.id === 'ok' ? 'Quiet' : d.id === 'both' ? 'Both' : d.id === 'cavitation' ? 'Cavitation' : 'Aeration']]);
    coldBtn.setAttribute('aria-pressed', String(st.cold));
    return { text: `${d.label} ${vac > P.INLET_LIMIT_BAR ? 'The vacuum at the inlet is above the safe limit, from the lift, the thin suction line or thick cold oil.' : ''} ${st.air > 1 ? 'Air is leaking in at a suction fitting.' : ''} ${st.level < 30 ? 'The oil level is so low that the pump sucks air from a vortex.' : ''}`.replace(/\s+/g, ' ').trim() };
  }
  function renderTest() {
    const d = P.diagnoseSlow({ stallBar: st.stall, reliefBar: 350, flowNoLoad: st.noload, flowAtPressure: Math.min(st.atp, st.noload), ratedFlow: 100, driftMmMin: st.drift });
    const kids = [lbl(320, 18, 'Pump test results compared with a healthy pump', 'middle', 13)];
    const gx = 90, gy = 250, gh = 170, sc = gh / 120;
    [['No-load flow', st.noload, 100], ['Flow at pressure', Math.min(st.atp, st.noload), 95], ['Stall pressure (bar ÷ 3)', st.stall / 3, 350 / 3]].forEach(([n, v, healthy], i) => { const x = gx + i * 170; kids.push(el('rect', { x, y: gy - healthy * sc, width: 50, height: healthy * sc, fill: 'none', stroke: 'var(--text)', 'stroke-dasharray': '4 3', 'stroke-width': 2 }), el('rect', { x: x + 4, y: gy - v * sc, width: 42, height: v * sc, fill: v < healthy * 0.88 ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85, stroke: 'var(--text)' }), lbl(x + 25, gy + 16, n, 'middle', 11), lbl(x + 25, gy - Math.max(v, healthy) * sc - 6, i === 2 ? `${st.stall} bar` : `${v.toFixed(0)} L/min`, 'middle', 11)); });
    kids.push(lbl(320, 285, 'Dashed outline: a healthy pump. Solid: what you measured.', 'middle', 11, false));
    svg.replaceChildren(...kids);
    setRo([['veff', 'Flow at pressure ÷ no-load flow', `${d.volEffPct.toFixed(0)}%`], ['finds', 'Findings', String(d.findings.length)], ['top', 'Most likely', d.findings[0].id === 'ok' ? 'Pump and relief fine' : d.findings[0].id === 'pump' ? 'Worn pump' : d.findings[0].id === 'relief' ? 'Relief valve' : d.findings[0].id === 'supply' ? 'Low supply' : 'Cylinder leak']]);
    return { text: d.findings.map((f) => `${f.label}.`).join(' ') };
  }
  function render() {
    const r = st.tab === 'clean' ? renderClean() : st.tab === 'noise' ? renderNoise() : renderTest();
    if (msg.textContent !== r.text) msg.textContent = r.text;
    const key = `${st.tab}|${r.text.slice(0, 40)}`; if (key !== lastKey && ready) { lastKey = key; announce(r.text.split('. ')[0]); }
    onUpdate && onUpdate({ ...st });
  }
  for (const [s, k] of [[sCount, 'count'], [sBeta, 'beta'], [sLift, 'lift'], [sId, 'id'], [sAir, 'air'], [sLevel, 'level'], [sStall, 'stall'], [sNo, 'noload'], [sAt, 'atp'], [sDrift, 'drift']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  ready = true; render();
}
