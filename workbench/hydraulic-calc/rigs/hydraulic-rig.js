// Hydraulic Cylinder & Pump Calculator UI. The math is the physics module of the Heavy Equipment Hydraulics bay.
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { getUnits, onUnitsChange } from '../../../toolbox/tools/units.js';
import * as H from '../../../bays/heavy-hydraulics/rigs/physics.js';

const BAYS = '../../bays/';
const h = (tag, attrs = {}, kids = []) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') n.textContent = v; else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v); } n.append(...[].concat(kids)); return n; };
const imp = () => getUnits() === 'imperial';
const TABS = ['cyl', 'pump', 'motor', 'line'];
// Display conversions. Everything is stored in bar, L/min, mm, cc/rev, kW and N·m.
const BAR = 14.5038, GPM = 0.264172, IN = 1 / 25.4, CI = 0.0610237, HP = 1.341022, LBFT = 0.737562, LBF = 224.809, FPS = 3.28084, INS = 0.0393701;
const pr = (bar) => (imp() ? `${Math.round(bar * BAR)} psi` : `${bar.toFixed(bar < 10 ? 1 : 0)} bar`);
const fl = (lpm) => (imp() ? `${(lpm * GPM).toFixed(lpm * GPM < 10 ? 1 : 0)} gpm` : `${lpm.toFixed(lpm < 10 ? 1 : 0)} L/min`);
const len = (mm) => (imp() ? `${(mm * IN).toFixed(2)} in` : `${mm.toFixed(0)} mm`);
const frc = (kn) => (imp() ? `${Math.round(kn * LBF).toLocaleString('en-US')} lbf` : `${kn.toFixed(kn < 10 ? 1 : 0)} kN`);
const dsp = (cc) => (imp() ? `${(cc * CI).toFixed(2)} in³/rev` : `${cc} cc/rev`);
const pwr = (kw) => (imp() ? `${(kw * HP).toFixed(1)} hp` : `${kw.toFixed(1)} kW`);
const tq = (nm) => (imp() ? `${Math.round(nm * LBFT)} lb·ft` : `${Math.round(nm)} N·m`);
const vel = (ms) => (imp() ? `${(ms * FPS).toFixed(1)} ft/s` : `${ms.toFixed(1)} m/s`);
const spdc = (ms) => (imp() ? `${(ms * 1000 * INS).toFixed(1)} in/s` : `${(ms * 1000).toFixed(0)} mm/s`);

export function mountHydraulicRig(host, { onUpdate } = {}) {
  host.classList.add('rig'); host.setAttribute('data-no-units', '');
  let ready = false;
  const src = new URLSearchParams(location.search), g = (k, d) => { const v = parseFloat(src.get(k)); return Number.isFinite(v) ? v : d; };
  const st = { tab: TABS.includes(src.get('tab')) ? src.get('tab') : 'cyl', bore: g('bore', 100), rod: g('rod', 50), p: g('p', 200), q: g('q', 100), stroke: g('stroke', 600), cc: g('cc', 100), rpm: g('rpm', 1800), ve: g('ve', 95), oe: g('oe', 85), mcc: g('mcc', 100), mq: g('mq', 50), mp: g('mp', 200), mve: g('mve', 95), mme: g('mme', 92), lq: g('lq', 100), lid: g('lid', 25), lk: ['suction', 'return', 'pressure'].includes(src.get('lk')) ? src.get('lk') : 'pressure' };
  const labels = [];
  const field = (id, text, unitFn, key, attrs = {}) => { const input = h('input', { type: 'number', id, step: 'any', min: 0, ...attrs }), label = h('label', { for: id }); labels.push(() => { label.textContent = `${text}${unitFn ? ` (${unitFn()})` : ''}`; }); const conv = unitFn && key in CONV ? CONV[key] : null; input.value = conv ? conv.to(st[key]) : st[key]; input.addEventListener('input', () => { const v = parseFloat(input.value); st[key] = Number.isFinite(v) ? (conv ? conv.from(v) : v) : NaN; renderAll(); }); return { f: h('div', { class: 'wb-field' }, [label, input]), input, key, conv }; };
  const CONV = { bore: { to: (v) => (imp() ? +(v * IN).toFixed(3) : v), from: (v) => (imp() ? v / IN : v) }, rod: { to: (v) => (imp() ? +(v * IN).toFixed(3) : v), from: (v) => (imp() ? v / IN : v) }, stroke: { to: (v) => (imp() ? +(v * IN).toFixed(2) : v), from: (v) => (imp() ? v / IN : v) }, lid: { to: (v) => (imp() ? +(v * IN).toFixed(3) : v), from: (v) => (imp() ? v / IN : v) },
    p: { to: (v) => (imp() ? Math.round(v * BAR) : v), from: (v) => (imp() ? v / BAR : v) }, mp: { to: (v) => (imp() ? Math.round(v * BAR) : v), from: (v) => (imp() ? v / BAR : v) }, q: { to: (v) => (imp() ? +(v * GPM).toFixed(1) : v), from: (v) => (imp() ? v / GPM : v) }, mq: { to: (v) => (imp() ? +(v * GPM).toFixed(1) : v), from: (v) => (imp() ? v / GPM : v) }, lq: { to: (v) => (imp() ? +(v * GPM).toFixed(1) : v), from: (v) => (imp() ? v / GPM : v) },
    cc: { to: (v) => (imp() ? +(v * CI).toFixed(2) : v), from: (v) => (imp() ? v / CI : v) }, mcc: { to: (v) => (imp() ? +(v * CI).toFixed(2) : v), from: (v) => (imp() ? v / CI : v) } };
  const uLen = () => (imp() ? 'in' : 'mm'), uP = () => (imp() ? 'psi' : 'bar'), uQ = () => (imp() ? 'gpm' : 'L/min'), uD = () => (imp() ? 'in³/rev' : 'cc/rev');
  const card = (title, big, text) => h('div', { class: 'wb-card' }, [h('h3', { text: title }), h('div', { class: 'big', text: big }), text ? h('p', { text }) : document.createTextNode('')]);
  const lk = (href, text) => ` <a href="${BAYS}${href}">${text}</a>`;
  const list = (items) => { const ul = h('ul', { class: 'wb-checks' }); items.forEach((t) => ul.append(h('li', { html: t }))); return ul; };
  // ---- cylinder ----
  const cBore = field('hc-bore', 'Bore', uLen, 'bore'), cRod = field('hc-rod', 'Rod diameter', uLen, 'rod'), cP = field('hc-p', 'Pressure', uP, 'p'), cQ = field('hc-q', 'Flow', uQ, 'q'), cS = field('hc-stroke', 'Stroke', uLen, 'stroke');
  const cylOut = h('div', { id: 'hc-cyl-out' }), cylRoot = h('div', {}, [h('h2', { text: 'Cylinder' }), h('div', { class: 'wb-row' }, [cBore.f, cRod.f, cS.f]), h('div', { class: 'wb-row' }, [cP.f, cQ.f]), cylOut]);
  function renderCyl() {
    cylOut.replaceChildren(); const ok = st.bore > 0 && st.rod >= 0 && st.rod < st.bore && st.p > 0 && st.q >= 0 && st.stroke > 0;
    if (!ok) { cylOut.append(h('p', { class: 'wb-status bad', text: 'Enter a bore, a smaller rod, a pressure, a flow and a stroke.' })); return null; }
    const ext = H.cylinderForceKn(st.p, st.bore, st.rod), ret = H.cylinderForceKn(st.p, st.bore, st.rod, true), aE = H.cylinderAreaMm2(st.bore, st.rod), aR = H.cylinderAreaMm2(st.bore, st.rod, true), vE = H.cylinderSpeedMs(st.q, aE), vR = H.cylinderSpeedMs(st.q, aR), tE = H.strokeTimeS(st.stroke, vE), tR = H.strokeTimeS(st.stroke, vR);
    cylOut.append(h('div', { class: 'wb-cards' }, [card('Extend force (push)', frc(ext), `Piston area ${imp() ? (aE / 645.16).toFixed(2) + ' in²' : (aE / 100).toFixed(1) + ' cm²'}`), card('Retract force (pull)', frc(ret), `Ring area ${imp() ? (aR / 645.16).toFixed(2) + ' in²' : (aR / 100).toFixed(1) + ' cm²'}`), card('Extend speed', spdc(vE), `Stroke takes ${tE === Infinity ? '–' : tE.toFixed(1)} s`), card('Retract speed', spdc(vR), `Stroke takes ${tR === Infinity ? '–' : tR.toFixed(1)} s`), card('Cycle time', tE === Infinity ? '–' : `${(tE + tR).toFixed(1)} s`, 'Out and back at this flow')]));
    cylOut.append(h('h3', { text: 'Things to check' }), list(['The force you get is pressure times area. The relief valve setting sets the most force the cylinder can ever push.', `Retracting is faster and weaker, because the rod takes up part of the piston area (${((aR / aE) * 100).toFixed(0)}% of the area is left).`, 'Never exceed the pressure rating of the cylinder, the hoses and the valves, and keep the relief valve below the lowest rating.', 'A long, thin rod loaded in compression can buckle. Check the rod with the maker for long strokes.' + lk('heavy-hydraulics/stations/02-valves-and-proportional-control.html', 'Heavy hydraulics: valves')]));
    return { ext, ret, vE, vR, tE, tR };
  }
  // ---- pump ----
  const pCc = field('hp-cc', 'Pump displacement', uD, 'cc'), pRpm = field('hp-rpm', 'Speed', () => 'rpm', 'rpm'), pP = field('hp-p', 'Pressure', uP, 'p'), pVe = field('hp-ve', 'Volumetric efficiency', () => '%', 've'), pOe = field('hp-oe', 'Overall efficiency', () => '%', 'oe');
  const pumpOut = h('div', { id: 'hc-pump-out' }), pumpRoot = h('div', {}, [h('h2', { text: 'Pump and power' }), h('div', { class: 'wb-row' }, [pCc.f, pRpm.f]), h('div', { class: 'wb-row' }, [pP.f, pVe.f, pOe.f]), pumpOut]);
  function renderPump() {
    pumpOut.replaceChildren(); const ok = st.cc > 0 && st.rpm > 0 && st.p > 0 && st.ve > 0 && st.ve <= 100 && st.oe > 0 && st.oe <= 100;
    if (!ok) { pumpOut.append(h('p', { class: 'wb-status bad', text: 'Enter a displacement, a speed, a pressure and efficiencies between 1 and 100%.' })); return null; }
    const q = H.pumpFlowLpm(st.cc, st.rpm, st.ve / 100), hyd = H.hydraulicPowerKw(st.p, q), inp = H.pumpInputKw(st.p, q, st.oe / 100), heat = inp - hyd;
    pumpOut.append(h('div', { class: 'wb-cards' }, [card('Flow', fl(q), `${dsp(st.cc)} × ${st.rpm} rpm × ${st.ve}%`), card('Hydraulic power', pwr(hyd), 'Pressure × flow'), card('Engine power needed', pwr(inp), `At ${st.oe}% overall efficiency`), card('Lost as heat', pwr(heat), 'It warms the oil and must be cooled')]));
    pumpOut.append(h('h3', { text: 'Things to check' }), list(['Hydraulic power = pressure (bar) × flow (L/min) ÷ 600. At full pressure and flow the pump takes this power from the engine.', 'A pump loses more oil internally at high pressure, so its flow is lower than the theoretical figure. Use the volumetric efficiency from the maker’s data.', 'Never run a pump above its pressure or speed rating, or without oil in it.', 'Size the oil cooler for the heat shown here.' + lk('heavy-hydraulics/stations/01-pumps-and-system-types.html', 'Heavy hydraulics: pumps and system types')]));
    return { q, hyd, inp, heat };
  }
  // ---- motor ----
  const mCc = field('hm-cc', 'Motor displacement', uD, 'mcc'), mQ = field('hm-q', 'Flow to the motor', uQ, 'mq'), mP = field('hm-p', 'Pressure drop across the motor', uP, 'mp'), mVe = field('hm-ve', 'Volumetric efficiency', () => '%', 'mve'), mMe = field('hm-me', 'Mechanical efficiency', () => '%', 'mme');
  const motorOut = h('div', { id: 'hc-motor-out' }), motorRoot = h('div', {}, [h('h2', { text: 'Motor' }), h('div', { class: 'wb-row' }, [mCc.f, mQ.f, mP.f]), h('div', { class: 'wb-row' }, [mVe.f, mMe.f]), motorOut]);
  function renderMotor() {
    motorOut.replaceChildren(); const ok = st.mcc > 0 && st.mq >= 0 && st.mp >= 0 && st.mve > 0 && st.mve <= 100 && st.mme > 0 && st.mme <= 100;
    if (!ok) { motorOut.append(h('p', { class: 'wb-status bad', text: 'Enter a displacement, a flow, a pressure and efficiencies between 1 and 100%.' })); return null; }
    const rpm = H.motorSpeedRpm(st.mq, st.mcc, st.mve / 100), t = H.motorTorqueNm(st.mp, st.mcc, st.mme / 100), kw = (2 * Math.PI * rpm * t) / 60000;
    motorOut.append(h('div', { class: 'wb-cards' }, [card('Speed', `${Math.round(rpm)} rpm`, 'Flow ÷ displacement'), card('Torque', tq(t), 'Pressure drop × displacement ÷ 20π'), card('Shaft power', pwr(kw), 'Torque × speed')]));
    motorOut.append(h('h3', { text: 'Things to check' }), list(['For the same pressure, a larger motor gives more torque and turns slower. For the same flow, a smaller one turns faster.', 'Never exceed the maker’s maximum speed and pressure for the motor.', 'A gear reduction in the final drive multiplies the torque and divides the speed.' + lk('heavy-hydraulics/stations/03-hydrostatic-drives.html', 'Heavy hydraulics: hydrostatic drives')]));
    return { rpm, t, kw };
  }
  // ---- line ----
  const lKind = h('select', { id: 'hl-kind', style: 'font:inherit;padding:.5rem;border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);max-width:100%' });
  [['suction', 'Suction line (to the pump)'], ['return', 'Return line (to the tank)'], ['pressure', 'Pressure line (from the pump)']].forEach(([v, t]) => lKind.append(h('option', { value: v, text: t }))); lKind.value = st.lk;
  const lQ = field('hl-q', 'Flow', uQ, 'lq'), lId = field('hl-id', 'Hose or pipe inner diameter', uLen, 'lid');
  const lineOut = h('div', { id: 'hc-line-out' }), lineRoot = h('div', {}, [h('h2', { text: 'Hose and line check' }), h('p', { html: 'A quick check of the <dfn data-term="line-velocity">oil speed</dfn> in a line against common <dfn data-term="rule-of-thumb">rules of thumb</dfn>. They are guidelines, not limits: the hose maker’s data wins.' }), h('div', { class: 'wb-row' }, [h('div', { class: 'wb-field' }, [h('label', { for: 'hl-kind', text: 'Type of line' }), lKind]), lQ.f, lId.f]), lineOut]);
  lKind.addEventListener('change', () => { st.lk = lKind.value; renderAll(); });
  function renderLine() {
    lineOut.replaceChildren(); const ok = st.lq > 0 && st.lid > 0; if (!ok) { lineOut.append(h('p', { class: 'wb-status bad', text: 'Enter a flow and an inner diameter.' })); return null; }
    const v = H.lineVelocityMs(st.lq, st.lid), s = H.lineStatus(st.lk, v), [lo, hi] = H.LINE_LIMITS[st.lk], need = H.minLineIdMm(st.lq, hi), cls = s.id === 'ok' ? 'close' : s.id === 'low' || s.id === 'marginal' ? 'ok' : 'far';
    lineOut.append(h('div', { class: 'wb-cards' }, [card('Oil speed', vel(v)), card('Guideline for this line', `${vel(lo)} to ${vel(hi)}`, 'A rule of thumb'), card('Verdict', s.label), card('Smallest inner diameter at the upper guideline', len(need))]), h('p', {}, [h('span', { class: `badge ${cls}`, text: s.id === 'ok' ? 'Within the guideline' : s.id === 'low' ? 'Slower than needed' : s.id === 'marginal' ? 'A little fast' : 'Too fast' })]));
    lineOut.append(h('h3', { text: 'Things to check' }), list(['Suction lines are kept slow (about 0.6 to 1.2 m/s) so the pump can fill. A fast, thin suction line starves the pump of oil and can cavitate it.' + lk('heavy-hydraulics/stations/05-maintenance-failures-safety.html', 'Heavy hydraulics: failures'), 'Return lines run a little faster, and pressure lines faster still. Going faster means more pressure loss, heat and noise.', 'Hoses must be rated above the working pressure with a safety margin. Check the hose maker’s rating, and never use a hose past its date or with damage.', 'These speeds are rules of thumb. Long lines, cold oil and many fittings need a larger diameter.']));
    return { v, status: s, need };
  }
  const tabs = mountTabs(host, { label: 'Calculator', tabs: [{ id: 'cyl', label: 'Cylinder', root: cylRoot }, { id: 'pump', label: 'Pump and power', root: pumpRoot }, { id: 'motor', label: 'Motor', root: motorRoot }, { id: 'line', label: 'Hose and line check', root: lineRoot }], onChange: (i, id) => { st.tab = id; if (ready) { syncUrl(); announce(id === 'cyl' ? 'Cylinder' : id === 'pump' ? 'Pump and power' : id === 'motor' ? 'Motor' : 'Hose and line check'); } } });
  const copyBtn = h('button', { type: 'button', class: 'btn secondary', id: 'copy-link', text: 'Copy link to this view' }), linkBox = h('input', { type: 'text', id: 'hc-link', readonly: '', 'aria-label': 'Link to this view', style: 'width:100%;max-width:36rem;margin-top:.4rem;font:inherit;padding:.4rem', hidden: '' }), copyMsg = h('p', { class: 'wb-status', role: 'status', id: 'copy-msg' });
  host.append(h('div', {}, [copyBtn, linkBox, copyMsg]), h('p', { class: 'wb-note', html: '<strong>How this works.</strong> Force = pressure × area. Speed = flow ÷ area. Hydraulic power = pressure × flow ÷ 600. Motor torque = pressure × displacement ÷ 20π. It is the same physics module the Heavy Equipment Hydraulics bay uses. The relief valve sets the most force, and every component has a pressure rating: the maker’s data and a qualified person always come first. Everything runs in your browser and nothing is sent anywhere.' }));
  let last = {};
  function syncUrl() { const p = new URLSearchParams(); p.set('tab', st.tab); for (const k of ['bore', 'rod', 'p', 'q', 'stroke', 'cc', 'rpm', 've', 'oe', 'mcc', 'mq', 'mp', 'mve', 'mme', 'lq', 'lid']) if (Number.isFinite(st[k])) p.set(k, String(Math.round(st[k] * 1000) / 1000)); p.set('lk', st.lk); try { history.replaceState(null, '', `?${p}`); } catch {} }
  function renderAll() { labels.forEach((f) => f()); last = { cyl: renderCyl(), pump: renderPump(), motor: renderMotor(), line: renderLine() }; if (ready) { syncUrl(); onUpdate && onUpdate({ st, ...last }); } }
  const all = [cBore, cRod, cP, cQ, cS, pCc, pRpm, pP, pVe, pOe, mCc, mQ, mP, mVe, mMe, lQ, lId];
  const refill = () => all.forEach((f) => { f.input.value = f.conv ? f.conv.to(st[f.key]) : st[f.key]; });
  copyBtn.addEventListener('click', async () => { const url = location.origin + location.pathname + location.search; linkBox.value = url; linkBox.hidden = false; try { await navigator.clipboard.writeText(url); copyMsg.textContent = 'Link copied.'; announce('Link copied'); } catch { linkBox.select(); copyMsg.textContent = 'Press Ctrl+C or Cmd+C to copy the link.'; } });
  onUnitsChange(() => { if (host.isConnected) { refill(); renderAll(); } });
  tabs.select(Math.max(0, TABS.indexOf(st.tab)));
  ready = true; renderAll();
}
