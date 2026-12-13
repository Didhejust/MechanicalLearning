// Station 2 rig (three tabs): a proportional valve and its compensator, flow sharing and steering priority, and a load-holding valve.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const tog = (id, text, on) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = text; b.addEventListener('click', on); return b; };
export function mountValvesRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  let ready = false;
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'group', 'aria-label': 'A chart or diagram for the selected tab: flow against joystick position for several loads, bars showing how limited flow is split between functions, or a boom that sinks or holds when a hose bursts. Select a part for details.' });
  host.append(svg);
  const st = { tab: 'prop', pos: 60, load: 100, comp: true, ja: 80, jb: 80, avail: 100, share: true, steering: false, mass: 5000, cb: false, burst: false, t: 2 };
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sPos = mk('sl-pos', 'Joystick position', 0, 100, 1, 60, '%'), sLoad = mk('sl-load', 'Load pressure', 20, 250, 10, 100, 'bar');
  const compBtn = tog('comp', 'Pressure compensator on', () => { st.comp = !st.comp; render(); });
  const sJA = mk('sl-ja', 'Boom joystick', 0, 100, 5, 80, '%'), sJB = mk('sl-jb', 'Bucket joystick', 0, 100, 5, 80, '%'), sAv = mk('sl-avail', 'Pump flow available', 40, 200, 5, 100, 'L/min');
  const shareBtn = tog('share', 'Pressure compensators (flow sharing)', () => { st.share = !st.share; render(); }), steerBtn = tog('steer', 'Steering turning (priority valve)', () => { st.steering = !st.steering; render(); });
  const sMass = mk('sl-mass', 'Load on the boom cylinder', 1000, 10000, 500, 5000, 'kg'), sT = mk('sl-t', 'Time since the hose burst', 0, 5, 0.5, 2, 's');
  const cbBtn = tog('cb', 'Counterbalance valve fitted', () => { st.cb = !st.cb; render(); }), burstBtn = tog('burst', 'Hose burst', () => { st.burst = !st.burst; render(); });
  const mkRoot = (...els) => { const d = document.createElement('div'); d.append(...els); return d; };
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const ids = ['prop', 'share', 'hold'];
  mountTabs(host, { label: 'Valve topic', tabs: [{ id: 'prop', label: 'Proportional control', root: mkRoot(sPos.el, sLoad.el, compBtn) }, { id: 'share', label: 'Flow sharing and priority', root: mkRoot(sJA.el, sJB.el, sAv.el, shareBtn, steerBtn) }, { id: 'hold', label: 'Load holding', root: mkRoot(sMass.el, burstBtn, cbBtn, sT.el) }], onChange: (i, id) => { st.tab = id; if (ready) render(); } });
  const ro = document.createElement('div'); ro.className = 'readouts'; const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'valve-msg';
  host.append(ro, msg, panelEl);
  const setRo = (rows) => { ro.innerHTML = rows.map(([k, n, v]) => `<div class="readout"><b id="ro-${k}">${v}</b><span>${n}</span></div>`).join(''); };
  let lastKey = '';
  const SUPPLY = 250, BORE = 100, ROD = 50;
  function renderProp() {
    const kids = [lbl(320, 18, 'Flow to the cylinder against joystick position', 'middle', 13)], X0 = 70, X1 = 600, Y0 = 270, Y1 = 40, maxQ = 110, sx = (p) => X0 + (p / 100) * (X1 - X0), sy = (q) => Y0 - (Math.min(q, maxQ) / maxQ) * (Y0 - Y1);
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y0, x2: X0, y2: Y1, stroke: 'var(--text)' }), lbl(X1, Y0 + 28, 'Joystick (%)', 'end', 11, false), lbl(X0 - 6, Y1 - 6, 'L/min', 'end', 11, false));
    for (const q of [0, 25, 50, 75, 100]) kids.push(el('line', { x1: X0, y1: sy(q), x2: X1, y2: sy(q), stroke: 'var(--border)' }), lbl(X0 - 6, sy(q) + 4, String(q), 'end', 10, false));
    for (const p of [0, 25, 50, 75, 100]) kids.push(lbl(sx(p), Y0 + 14, String(p), 'middle', 10, false));
    for (const [l, c] of [[50, 'var(--good)'], [150, 'var(--oil)'], [240, 'var(--bad)']]) { let d = ''; for (let p = 0; p <= 100; p += 2) d += `${d ? 'L' : 'M'}${sx(p)} ${sy(P.spoolFlowLpm({ pos: p / 100, supplyBar: SUPPLY, loadBar: l, compensated: st.comp })).toFixed(1)}`; kids.push(el('path', { d, fill: 'none', stroke: c, 'stroke-width': 3 }), lbl(X1 - 4, sy(P.spoolFlowLpm({ pos: 1, supplyBar: SUPPLY, loadBar: l, compensated: st.comp })) - 6, `${l} bar load`, 'end', 10, true, c)); }
    const q = P.spoolFlowLpm({ pos: st.pos / 100, supplyBar: SUPPLY, loadBar: st.load, compensated: st.comp }), a = P.spoolAreaMm2(st.pos / 100, 60);
    kids.push(el('circle', { cx: sx(st.pos), cy: sy(q), r: 8, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(sx(st.pos), sy(q) - 14, `${q.toFixed(0)} L/min`, 'middle', 12));
    kids.push(lbl(320, 305, st.comp ? 'With the compensator the three curves lie on top of each other: the speed does not depend on the load.' : 'Without the compensator a heavy load slows the boom: the curves separate.', 'middle', 11, false));
    const v = P.cylinderSpeedMs(q, P.cylinderAreaMm2(BORE, ROD));
    setRo([['area', 'Spool opening', `${a.toFixed(1)} mm²`], ['flow', 'Flow', `${q.toFixed(0)} L/min`], ['speed', 'Cylinder speed (100 mm bore)', `${(v * 1000).toFixed(0)} mm/s`], ['dp', 'Pressure drop across the spool', `${(st.comp ? Math.min(10, SUPPLY - st.load) : SUPPLY - st.load).toFixed(0)} bar`]]);
    compBtn.setAttribute('aria-pressed', String(st.comp));
    return { kids, text: `Moving the joystick opens the spool in proportion, after a small dead band, and the oil flows through it like water through a tap: flow follows the square root of the pressure drop. ${st.comp ? 'The pressure compensator holds the drop at 10 bar, so the same joystick position gives the same speed under a light or a heavy load.' : 'With no compensator the pressure drop changes as the load changes, so a heavier load makes the movement slower.'}`, q };
  }
  function renderShare() {
    const qa = P.spoolFlowLpm({ pos: st.ja / 100, supplyBar: SUPPLY, loadBar: 200, compensated: true, maxAreaMm2: 90 }), qb = P.spoolFlowLpm({ pos: st.jb / 100, supplyBar: SUPPLY, loadBar: 80, compensated: true, maxAreaMm2: 90 }), steerDemand = st.steering ? 50 : 0, avail = st.avail;
    let ga, gb, gs = 0;
    if (st.steering) { const r = P.priorityFlow({ steering: steerDemand, others: [qa, qb], available: avail }); gs = r.steering; [ga, gb] = r.others; if (!st.share) { const rest = Math.max(0, avail - gs); gb = Math.min(qb, rest); ga = Math.min(qa, rest - gb); } }
    else if (st.share) [ga, gb] = P.shareFlow([qa, qb], avail); else { gb = Math.min(qb, avail); ga = Math.min(qa, Math.max(0, avail - gb)); }
    const kids = [lbl(320, 18, `Pump flow ${avail} L/min shared between the functions`, 'middle', 13)], bx = 90, by = 250, h = 200, maxQ = 220, sc = h / maxQ;
    [['Steering', steerDemand, gs, 'var(--accent)'], ['Boom (200 bar)', qa, ga, 'var(--oil)'], ['Bucket (80 bar)', qb, gb, 'var(--good)']].forEach(([n, want, got, c], i) => { const x = bx + i * 160; kids.push(el('rect', { x, y: by - want * sc, width: 40, height: want * sc, fill: 'none', stroke: 'var(--text)', 'stroke-dasharray': '4 3', 'stroke-width': 2 }), el('rect', { x: x + 4, y: by - got * sc, width: 32, height: got * sc, fill: c, 'fill-opacity': 0.85, stroke: 'var(--text)' }), lbl(x + 20, by + 16, n, 'middle', 11), lbl(x + 20, by - want * sc - 6, `${got.toFixed(0)} of ${want.toFixed(0)}`, 'middle', 11)); });
    kids.push(el('line', { x1: 60, y1: by - avail * sc, x2: 590, y2: by - avail * sc, stroke: 'var(--bad)', 'stroke-dasharray': '6 4', 'stroke-width': 2 }), lbl(588, by - avail * sc - 5, 'pump limit', 'end', 11, true, 'var(--bad)'), lbl(320, 300, 'Dashed outline: what each function asks for. Solid: what it gets.', 'middle', 11, false));
    setRo([['qa', 'Boom flow', `${ga.toFixed(0)} L/min`], ['qb', 'Bucket flow', `${gb.toFixed(0)} L/min`], ['qs', 'Steering flow', `${gs.toFixed(0)} L/min`], ['tot', 'Total demand', `${(qa + qb + steerDemand).toFixed(0)} L/min`]]);
    shareBtn.setAttribute('aria-pressed', String(st.share)); steerBtn.setAttribute('aria-pressed', String(st.steering));
    const total = qa + qb + steerDemand, short = total > avail;
    return { kids, text: short ? (st.steering ? 'The pump cannot supply everything. The priority valve serves steering first. ' : '') + (st.share ? 'The compensators divide the shortage in proportion, so both functions slow down together.' : 'With no compensators the lighter load (the bucket) takes the oil first and the heavy boom can stop altogether.') : 'The pump can supply all the flow that is asked for, so nothing is held back.', qa: ga, qb: gb, qs: gs };
  }
  function renderHold() {
    const A = P.cylinderAreaMm2(BORE, ROD), hold = P.holdingPressureBar(st.mass, A), speed = P.loadDropSpeedMs({ massKg: st.mass, boreMm: BORE, counterbalance: st.cb }), drop = st.burst ? P.loadDropM({ massKg: st.mass, boreMm: BORE, counterbalance: st.cb, seconds: st.t }) : 0;
    const kids = [lbl(220, 18, st.burst ? (st.cb ? 'Hose burst: the counterbalance valve holds the boom' : 'Hose burst: the boom sinks') : 'Boom held in the air', 'middle', 13)], px = 90, py = 250, L = 190, ang = (35 - (drop / 1.2) * 35) * Math.PI / 180;
    const ex = px + L * Math.cos(ang), ey = py - L * Math.sin(ang);
    kids.push(el('line', { x1: 30, y1: py + 20, x2: 400, y2: py + 20, stroke: 'var(--text-soft)', 'stroke-width': 3 }), el('line', { x1: px, y1: py, x2: ex, y2: ey, stroke: 'var(--text)', 'stroke-width': 10, 'stroke-linecap': 'round' }), el('circle', { cx: px, cy: py, r: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: ex - 20, y: ey, width: 40, height: 28, fill: 'var(--oil)', 'fill-opacity': 0.85, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(ex, ey + 18, `${(st.mass / 1000).toFixed(1)} t`, 'middle', 11));
    const cyl = el('g', {}, [el('line', { x1: px + 40, y1: py + 8, x2: px + 100 * Math.cos(ang) + 40, y2: py - 60 * Math.sin(ang) - 0, stroke: 'var(--accent)', 'stroke-width': 8 }), lbl(px + 70, py + 40, 'cylinder', 'middle', 11, false)]); void cyl;
    if (st.cb) { const g = el('g', {}, [el('rect', { x: px + 28, y: py - 30, width: 54, height: 22, rx: 4, fill: 'var(--surface-2)', stroke: 'var(--good)', 'stroke-width': 3 }), lbl(px + 55, py - 14, 'CB valve', 'middle', 10)]); panel.bind(g, 'counterbalance'); kids.push(g); }
    if (st.burst) kids.push(lbl(px + 140, py + 52, 'oil escapes from the burst hose', 'middle', 11, true, 'var(--bad)'));
    kids.push(lbl(500, 80, 'Drop of the load', 'middle', 13), el('rect', { x: 470, y: 100, width: 60, height: 160, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x: 470, y: 100, width: 60, height: (drop / 1.2) * 160, fill: 'var(--bad)', 'fill-opacity': 0.8 }), lbl(500, 280, `${drop.toFixed(2)} m`, 'middle', 13));
    svg.replaceChildren(...kids);
    setRo([['hold', 'Pressure holding the load', `${hold.toFixed(0)} bar`], ['speed', 'Sinking speed after a burst', st.cb ? '0 m/s' : `${speed.toFixed(2)} m/s`], ['drop', `Height lost in ${st.t} s`, `${drop.toFixed(2)} m`]]);
    cbBtn.setAttribute('aria-pressed', String(st.cb)); burstBtn.setAttribute('aria-pressed', String(st.burst));
    return { skip: true, text: st.burst ? (st.cb ? 'The counterbalance valve is closed against the cylinder, so the oil is trapped there. The boom holds. It only opens when pilot pressure from the control side tells it to.' : `With no load-holding valve the oil escapes through the broken hose and the boom sinks at ${speed.toFixed(2)} m/s. Anyone under it is in great danger.`) : `The cylinder holds ${st.mass} kg at about ${hold.toFixed(0)} bar. Burst the hose and compare the two cases. Never work under a raised boom or bucket: lower it to the ground or support it with proper stands first.`, drop };
  }
  function render() {
    for (const b of [compBtn, shareBtn, steerBtn, cbBtn, burstBtn]) void b;
    const r = st.tab === 'prop' ? renderProp() : st.tab === 'share' ? renderShare() : renderHold();
    if (!r.skip) svg.replaceChildren(...r.kids);
    if (msg.textContent !== r.text) msg.textContent = r.text;
    const key = `${st.tab}|${st.cb}|${st.burst}|${st.steering}|${st.share}|${st.comp}`; if (key !== lastKey && ready) { lastKey = key; announce(r.text.split('. ')[0]); }
    onUpdate && onUpdate({ ...st, result: r });
  }
  for (const [s, k] of [[sPos, 'pos'], [sLoad, 'load'], [sJA, 'ja'], [sJB, 'jb'], [sAv, 'avail'], [sMass, 'mass'], [sT, 't']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  ready = true; render();
}
