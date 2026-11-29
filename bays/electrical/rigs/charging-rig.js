// Station 3 rig: engine -> belt -> alternator -> battery and loads, with a time-lapsed state of charge.
import { el, flowingPath } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const TIME_LAPSE = 300; // simulated seconds per real second
const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
const LOADS = [['headlights', 'Headlights'], ['heater', 'Heater fan'], ['defrost', 'Rear defrost'], ['stereo', 'Stereo']];

export function mountChargingRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'The engine turns the alternator by a belt. The alternator feeds the battery and the electrical loads. The battery fills or drains depending on whether the alternator keeps up.' });
  host.append(svg);
  const st = { running: true, rpm: 800, on: { headlights: false, heater: false, defrost: false, stereo: false }, fault: 'none', soc: 0.8, spin: 0 };

  // engine + belt + alternator
  const engine = el('g', {}, [el('rect', { x: 30, y: 60, width: 100, height: 90, rx: 8, fill: 'var(--surface-2)', ...stroke }), el('text', { x: 80, y: 90, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['Engine'])]);
  const rpmTxt = el('text', { x: 80, y: 125, 'text-anchor': 'middle', 'font-size': 13 });
  const beltTop = el('line', { x1: 130, y1: 96, x2: 232, y2: 82, 'stroke-width': 5, stroke: 'var(--text)' }), beltBot = el('line', { x1: 130, y1: 124, x2: 232, y2: 138, 'stroke-width': 5, stroke: 'var(--text)' });
  const beltBreak = el('g', { visibility: 'hidden' }, [el('path', { d: 'M165 80 l22 28 M187 80 l-22 28', stroke: 'var(--bad)', 'stroke-width': 5 })]);
  const altSpin = el('g', { transform: 'translate(260 110)' }, [el('path', { d: 'M-26 0 H26 M0 -26 V26', stroke: 'var(--text)', 'stroke-width': 4 })]);
  const alt = el('g', {}, [el('circle', { cx: 260, cy: 110, r: 38, fill: 'var(--surface)', ...stroke }), altSpin, el('text', { x: 260, y: 168, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['Alternator'])]);
  svg.append(engine, rpmTxt, beltTop, beltBot, beltBreak, alt);
  // wiring + bus
  const bus = el('path', { d: 'M260 148 V250 H600', fill: 'none', 'stroke-width': 6 });
  const busFlow = flowingPath(bus, { dash: '12 6' });
  const battWire = el('path', { d: 'M365 250 V205', fill: 'none', 'stroke-width': 6 });
  const battFlow = flowingPath(battWire, { dash: '12 6' });
  svg.append(bus, battWire);
  // battery with state-of-charge fill
  const socFill = el('rect', { x: 335, width: 60, fill: 'var(--good)', 'fill-opacity': 0.7 });
  const socTxt = el('text', { x: 365, y: 185, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 });
  svg.append(el('rect', { x: 335, y: 160, width: 60, height: 62, rx: 4, fill: 'var(--surface-2)', ...stroke }), socFill, socTxt,
    el('text', { x: 328, y: 195, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 700 }, ['Battery']));
  const flowTxt = el('text', { x: 365, y: 152, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 });
  svg.append(flowTxt);
  // loads
  const loadBoxes = {};
  LOADS.forEach(([k, name], i) => {
    const x = 430 + i * 50;
    const rect = el('rect', { x: x - 21, y: 195, width: 42, height: 38, rx: 4, ...stroke });
    svg.append(el('path', { d: `M${x} 250 V233`, stroke: 'var(--text)', 'stroke-width': 3 }), rect, el('text', { x, y: 218, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700 }, [name.split(' ')[0]]));
    loadBoxes[k] = rect;
  });
  svg.append(el('text', { x: 600, y: 275, 'text-anchor': 'end', 'font-size': 11 }, [`Always on: engine computer and fuel pump (${P.CHARGING.loads.base} A)`]));
  const busTxt = el('text', { x: 300, y: 300, 'font-size': 14, 'font-weight': 700 });
  svg.append(busTxt);

  // controls
  const controls = document.createElement('div'); controls.className = 'controls';
  const run = document.createElement('button'); run.type = 'button'; run.className = 'toggle'; run.id = 'run-btn'; run.textContent = 'Engine running';
  run.addEventListener('click', () => { st.running = !st.running; announce(st.running ? 'Engine running.' : 'Engine off. The battery supplies everything.'); sync(); });
  const sRpm = createSlider({ label: 'Engine speed', min: 800, max: 6000, step: 100, value: st.rpm, unit: 'rpm' }); sRpm.el.id = 'sl-rpm';
  sRpm.el.addEventListener('change', (e) => { st.rpm = e.detail.value; });
  const loadRow = document.createElement('div'); loadRow.setAttribute('role', 'group'); loadRow.setAttribute('aria-label', 'Electrical loads'); loadRow.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const ls = document.createElement('span'); ls.style.fontWeight = '600'; ls.textContent = 'Switch on:'; loadRow.append(ls);
  const lb = {};
  for (const [k, name] of LOADS) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'load-' + k; b.addEventListener('click', () => { st.on[k] = !st.on[k]; sync(); }); lb[k] = [b, name]; loadRow.append(b); }
  const faultWrap = document.createElement('div'); faultWrap.className = 'slider';
  faultWrap.innerHTML = '<label for="fault-select"><span>Problem to try</span></label><select id="fault-select" style="min-height:44px;font:inherit;padding:.3rem;border-radius:8px;border:2px solid var(--border);background:var(--surface);color:var(--text)"><option value="none">No problem</option><option value="broken-belt">Broken alternator belt</option><option value="old-battery">Old, worn-out battery (small capacity)</option></select>';
  const sel = faultWrap.querySelector('select'); sel.addEventListener('change', () => { st.fault = sel.value; });
  const charge = document.createElement('button'); charge.type = 'button'; charge.className = 'btn secondary'; charge.id = 'recharge-btn'; charge.textContent = 'Recharge the battery fully';
  charge.addEventListener('click', () => { st.soc = 1; announce('Battery fully charged.'); });
  controls.append(run, sRpm.el, loadRow, faultWrap, charge);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['alt', 'Alternator output'], ['dem', 'Electrical demand'], ['net', 'Into the battery'], ['soc', 'Battery charge'], ['v', 'System voltage'], ['t', 'Time to flat']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'charge-msg';
  const note = document.createElement('p'); note.style.cssText = 'font-size:.85rem;margin:.4rem 0 0'; note.textContent = `Time is sped up ${TIME_LAPSE}× so you can watch the battery fill or drain.`;
  host.append(controls, readouts, msg, note);

  function sync() {
    run.setAttribute('aria-pressed', String(st.running));
    for (const [k, [b, name]] of Object.entries(lb)) { b.setAttribute('aria-pressed', String(st.on[k])); b.textContent = `${name}: ${st.on[k] ? 'ON' : 'OFF'}`; }
  }
  let last = null, flatWarned = false, discharging = false;
  function compute(dt) {
    const altA = P.alternatorCurrent(st.rpm, { running: st.running, fault: st.fault });
    const l = P.CHARGING.loads;
    const loadA = l.base + LOADS.reduce((a, [k]) => a + (st.on[k] ? l[k] : 0), 0);
    const cap = st.fault === 'old-battery' ? 25 : P.CHARGING.capacityAh;
    const r = P.stepBattery({ soc: st.soc, altA, loadA, capacityAh: cap }, dt * TIME_LAPSE);
    st.soc = r.soc; last = { ...r, cap, rpm: st.running ? st.rpm : 0 };
  }
  function render() {
    const r = last, pct = Math.round(st.soc * 100), live = r.altA > 0;
    for (const [k, rect] of Object.entries(loadBoxes)) rect.setAttribute('fill', st.on[k] ? 'var(--oil)' : 'var(--surface)');
    rpmTxt.textContent = st.running ? `${st.rpm} rpm` : 'stopped';
    beltBreak.setAttribute('visibility', st.fault === 'broken-belt' ? 'visible' : 'hidden');
    for (const b of [beltTop, beltBot]) b.setAttribute('stroke-dasharray', st.fault === 'broken-belt' ? '6 30' : 'none');
    bus.setAttribute('stroke', live ? 'var(--pressure)' : 'var(--idle)'); bus.setAttribute('stroke-dasharray', live ? '12 6' : 'none');
    const bAmp = Math.abs(r.netA), battActive = bAmp > 0.5;
    battWire.setAttribute('stroke', battActive ? (r.netA > 0 ? 'var(--pressure)' : 'var(--return)') : 'var(--idle)');
    battWire.setAttribute('stroke-dasharray', battActive ? '12 6' : 'none');
    busFlow.set(live ? Math.min(200, 20 + r.altA * 1.5) : 0, 1); battFlow.set(battActive ? Math.min(160, 20 + bAmp * 3) : 0, r.netA > 0 ? -1 : 1);
    socFill.setAttribute('y', 160 + 62 * (1 - st.soc)); socFill.setAttribute('height', 62 * st.soc);
    socFill.setAttribute('fill', st.soc < 0.25 ? 'var(--bad)' : 'var(--good)');
    socTxt.textContent = `${pct}%`;
    flowTxt.textContent = r.netA > 0.5 ? `▲ charging ${r.netA.toFixed(0)} A` : r.netA < -0.5 ? `▼ draining ${(-r.netA).toFixed(0)} A` : 'balanced';
    busTxt.textContent = `System voltage ${r.busV.toFixed(1)} V${live && r.netA >= 0 ? ' (regulated)' : ''}`;
    $('alt').textContent = `${r.altA.toFixed(0)} A`; $('dem').textContent = `${r.loadA.toFixed(0)} A`;
    $('net').textContent = `${r.netA >= 0 ? '+' : ''}${r.netA.toFixed(0)} A`; $('soc').textContent = `${pct}%`; $('v').textContent = `${r.busV.toFixed(1)} V`;
    const deficit = Math.max(0, r.loadA - r.altA), h = P.hoursToFlat(st.soc, deficit, r.cap);
    $('t').textContent = deficit > 0 ? (h < 1 ? `${Math.round(h * 60)} min` : `${h.toFixed(1)} h`) : 'not draining';
    let text;
    if (st.soc <= 0.001 && r.loadA > r.altA) text = 'Battery flat! There is not enough charge left to run the car, and it will not start. Recharge it, or fix what is draining it.';
    else if (st.fault === 'broken-belt' && st.running) text = 'The alternator belt is broken, so the alternator makes no current. The battery is supplying everything and will run flat. The battery warning light would be on.';
    else if (!st.running) text = 'Engine off: the alternator makes nothing, so the battery supplies every load. Leaving lights on drains it.';
    else if (r.netA < -0.5) text = `The loads need ${r.loadA.toFixed(0)} A but the alternator only makes ${r.altA.toFixed(0)} A at ${st.rpm} rpm, so the battery covers the ${(r.loadA - r.altA).toFixed(0)} A gap and slowly drains. Raise the revs or switch something off.`;
    else if (r.netA > 0.5) text = `The alternator makes ${r.altA.toFixed(0)} A, more than the loads need (${r.loadA.toFixed(0)} A). The extra ${r.netA.toFixed(0)} A recharges the battery, and the regulator holds the system at about 14.4 V.`;
    else text = 'Balanced: the alternator output matches demand and the battery is neither charging nor draining.';
    if (msg.textContent !== text) msg.textContent = text;
    const nowDis = r.netA < -0.5;
    if (nowDis && !discharging) announce('Battery is draining.'); discharging = nowDis;
    if (st.soc <= 0.001 && !flatWarned) { flatWarned = true; announce('Battery flat.'); } else if (st.soc > 0.05) flatWarned = false;
    onUpdate && onUpdate({ ...st, ...r });
  }
  const motor = createMotor((dt) => {
    compute(dt);
    if (!motor.reduced && st.running && st.fault !== 'broken-belt') { st.spin = (st.spin + st.rpm * 0.1 * dt * 6) % 360; altSpin.setAttribute('transform', `translate(260 110) rotate(${st.spin})`); }
    for (const f of [busFlow, battFlow]) { f.setAnimate(!motor.reduced); f.tick(dt); }
    render();
  }, { host, label: 'animation' });
  sync(); compute(0.001); render();
}
