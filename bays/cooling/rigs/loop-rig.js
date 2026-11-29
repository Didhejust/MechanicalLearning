// Station 2 rig: the whole coolant loop with a live temperature simulation and breakable parts.
import { el, flowingPath } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const TIME_LAPSE = 10;
const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
const STYLE = {
  idle: { stroke: 'var(--idle)', width: 4, dash: 'none' },
  hot: { stroke: 'var(--pressure)', width: 7, dash: '16 5' },
  warm: { stroke: 'var(--return)', width: 5, dash: '8 8' },
  cool: { stroke: 'var(--return)', width: 5, dash: '3 9' },
};
const PATHS = {
  engineOut: 'M200 140 H300', toRadiator: 'M340 140 H450', bypass: 'M320 155 V222',
  fromRadiator: 'M450 240 H338', pumpOut: 'M302 240 H130 V230',
};
const FAULTS = [['none', 'No problem'], ['thermostat-closed', 'Thermostat stuck closed'], ['thermostat-open', 'Thermostat stuck open'],
  ['low-coolant', 'Low coolant (a leak)'], ['clogged-radiator', 'Clogged radiator'], ['fan-failed', 'Fan has failed']];
const TX = (t) => 60 + ((Math.min(140, Math.max(20, t)) - 20) / 120) * 520;

export function mountLoopRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 350', role: 'img', 'aria-label': 'Engine cooling loop: the water pump pushes coolant through the engine, past the thermostat, and either through the radiator or straight back through a bypass.' });
  host.append(svg);
  const st = { load: 0.3, speed: 0, fanMode: 'auto', fault: 'none', temp: 88, fanOn: false, spin: 0 };

  const lines = {};
  for (const [k, d] of Object.entries(PATHS)) { const path = el('path', { d, fill: 'none' }); lines[k] = { path, flow: flowingPath(path), style: 'idle' }; svg.append(path); }

  // components
  svg.append(el('rect', { x: 60, y: 110, width: 140, height: 120, rx: 8, fill: 'var(--surface-2)', ...stroke }),
    ...[0, 1, 2, 3].map((i) => el('rect', { x: 78 + i * 30, y: 130, width: 20, height: 60, rx: 3, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 2 })),
    el('text', { x: 130, y: 212, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['Engine']));
  const radBody = el('rect', { x: 450, y: 90, width: 90, height: 170, rx: 6, ...stroke });
  const fins = [0, 1, 2, 3, 4, 5, 6].map((i) => el('line', { x1: 460, x2: 530, y1: 105 + i * 22, y2: 105 + i * 22, stroke: 'var(--text-soft)', 'stroke-width': 3 }));
  svg.append(radBody, ...fins, el('text', { x: 495, y: 282, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, ['Radiator']));
  const flap = el('line', { x1: 308, y1: 140, x2: 332, y2: 140, stroke: 'var(--text)', 'stroke-width': 5, 'stroke-linecap': 'round' });
  svg.append(el('rect', { x: 298, y: 124, width: 44, height: 32, rx: 4, fill: 'var(--surface)', ...stroke }), flap,
    el('text', { x: 320, y: 112, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 13 }, ['Thermostat']));
  const pumpBlades = el('g', { transform: 'translate(320 240)' }, [el('path', { d: 'M-12 0 H12 M0 -12 V12', stroke: 'var(--text)', 'stroke-width': 3 })]);
  svg.append(el('circle', { cx: 320, cy: 240, r: 18, fill: 'var(--surface)', ...stroke }), pumpBlades,
    el('text', { x: 320, y: 280, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 13 }, ['Water pump']));
  const fan = el('g', {}, [0, 120, 240].map((a) => el('ellipse', { cx: 0, cy: -16, rx: 7, ry: 15, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2, transform: `rotate(${a})` })));
  const fanBox = el('g', { transform: 'translate(590 175)' }, [el('circle', { r: 34, fill: 'var(--surface)', ...stroke }), fan]);
  const fanLabel = el('text', { x: 590, y: 232, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 13 });
  svg.append(fanBox, fanLabel);
  const airArrows = el('text', { x: 560, y: 120, 'text-anchor': 'middle', 'font-size': 12 });
  svg.append(airArrows);
  const lblHot = el('text', { x: 250, y: 128, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 }, ['HOT']);
  const lblCool = el('text', { x: 395, y: 262, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700 });
  const lblBypass = el('text', { x: 330, y: 195, 'font-size': 12, 'font-weight': 700 });
  svg.append(lblHot, lblCool, lblBypass);
  // temperature bar
  const bar = el('rect', { x: 60, y: 28, height: 18, fill: 'var(--pressure)' });
  svg.append(el('text', { x: 60, y: 20, 'font-size': 13, 'font-weight': 700 }, ['Coolant temperature']),
    el('rect', { x: 60, y: 28, width: 520, height: 18, fill: 'none', ...stroke }), bar);
  for (const [t, l] of [[40, '40'], [90, '90'], [110, 'warn 110'], [125, 'boil 125']]) svg.append(el('line', { x1: TX(t), x2: TX(t), y1: 26, y2: 54, stroke: 'var(--text)', 'stroke-width': 2 }), el('text', { x: TX(t), y: 66, 'font-size': 10, 'text-anchor': 'middle' }, [l]));
  const tTxt = el('text', { x: 580, y: 20, 'font-size': 14, 'font-weight': 700, 'text-anchor': 'end' });
  svg.append(tTxt);

  // controls
  const controls = document.createElement('div'); controls.className = 'controls';
  const sLoad = createSlider({ label: 'Engine load (how hard it works)', min: 0, max: 100, step: 5, value: st.load * 100, unit: '%' });
  const sSpeed = createSlider({ label: 'Road speed', min: 0, max: 120, step: 10, value: st.speed, unit: 'km/h', valueText: (v) => `${v} kilometres per hour` });
  sLoad.el.id = 'sl-load'; sSpeed.el.id = 'sl-speed';
  sLoad.el.addEventListener('change', (e) => { st.load = e.detail.value / 100; });
  sSpeed.el.addEventListener('change', (e) => { st.speed = e.detail.value; });
  const fanGrp = document.createElement('div'); fanGrp.setAttribute('role', 'group'); fanGrp.setAttribute('aria-label', 'Fan mode'); fanGrp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const fanLbl = document.createElement('span'); fanLbl.style.fontWeight = '600'; fanLbl.textContent = 'Fan:'; fanGrp.append(fanLbl);
  const fb = {};
  for (const [id, name] of [['auto', 'Auto'], ['on', 'Always on'], ['off', 'Off']]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'fan-' + id; b.textContent = name;
    b.addEventListener('click', () => { st.fanMode = id; syncFan(); }); fb[id] = b; fanGrp.append(b);
  }
  const syncFan = () => Object.entries(fb).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.fanMode)));
  const faultWrap = document.createElement('div'); faultWrap.className = 'slider';
  faultWrap.innerHTML = '<label for="fault-select"><span>Problem to try</span></label><select id="fault-select" style="min-height:44px;font:inherit;padding:.3rem;border-radius:8px;border:2px solid var(--border);background:var(--surface);color:var(--text)"></select>';
  const sel = faultWrap.querySelector('select');
  for (const [v, n] of FAULTS) { const o = document.createElement('option'); o.value = v; o.textContent = n; sel.append(o); }
  sel.addEventListener('change', () => { st.fault = sel.value; });
  const cold = document.createElement('button'); cold.type = 'button'; cold.className = 'btn secondary'; cold.id = 'cold-btn'; cold.textContent = 'Cold start (back to 20 °C)';
  cold.addEventListener('click', () => { st.temp = 20; st.fanOn = false; announce('Cold start.'); });
  controls.append(sLoad.el, sSpeed.el, fanGrp, faultWrap, cold);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['temp', 'Coolant temperature'], ['open', 'Thermostat open'], ['in', 'Heat made'], ['out', 'Heat removed'], ['fan', 'Fan']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  const note = document.createElement('p'); note.style.cssText = 'font-size:.85rem;margin:.4rem 0 0'; note.textContent = `Time is sped up ${TIME_LAPSE}× so you can watch the engine warm up.`;
  host.append(controls, readouts, msg, note);
  syncFan();

  function setLine(k, style, speed, dir = 1) {
    const l = lines[k], s = STYLE[style]; l.style = style;
    l.path.setAttribute('stroke', s.stroke); l.path.setAttribute('stroke-width', s.width); l.path.setAttribute('stroke-dasharray', s.dash);
    if (style === 'idle') l.path.removeAttribute('stroke-dashoffset');
    l.flow.set(style === 'idle' ? 0 : speed, dir);
  }
  let last = {}, warned = false, boiled = false;
  function simulate(dt) {
    let n = Math.max(1, Math.ceil((dt * TIME_LAPSE) / 0.5)), h = (dt * TIME_LAPSE) / n, r = last;
    const rpm = 800 + st.speed * 35 + st.load * 1500; // revs rise with road speed and with how hard the engine works
    for (let i = 0; i < n; i++) {
      r = P.stepEngine({ tempC: st.temp, loadFrac: st.load, rpm, speedKmh: st.speed, fanMode: st.fanMode, fanWasOn: st.fanOn, fault: st.fault }, h);
      st.temp = Math.min(140, r.tempC); st.fanOn = r.fanOn;
    }
    last = { ...r, rpm };
  }
  function render() {
    const r = last, flow = 25 + 120 * (r.rpm / 6000), hotStyle = st.temp > 75 ? 'hot' : 'warm';
    setLine('engineOut', hotStyle, flow); setLine('pumpOut', st.temp > 75 ? 'cool' : 'warm', flow);
    setLine('toRadiator', r.open > 0.03 ? hotStyle : 'idle', flow * r.open); setLine('fromRadiator', r.open > 0.03 ? 'cool' : 'idle', flow * r.open);
    setLine('bypass', r.open < 0.97 ? hotStyle : 'idle', flow * (1 - r.open));
    flap.setAttribute('transform', `rotate(${90 * (1 - r.open)} 320 140)`);
    lblCool.textContent = r.open > 0.03 ? 'COOLED' : ''; lblBypass.textContent = r.open < 0.97 ? 'BYPASS' : '';
    fanBox.querySelector('g').setAttribute('transform', `rotate(${st.spin})`);
    fanLabel.textContent = st.fanOn ? 'FAN ON' : 'FAN OFF';
    airArrows.textContent = (st.speed > 0 || st.fanOn) ? '← air →' : '';
    bar.setAttribute('width', Math.max(0, TX(st.temp) - 60));
    tTxt.textContent = `${st.temp.toFixed(0)} °C`;
    $('temp').textContent = `${st.temp.toFixed(0)} °C`; $('open').textContent = `${Math.round(r.open * 100)}%`;
    $('in').textContent = `${r.heatInKw.toFixed(0)} kW`; $('out').textContent = `${r.heatOutKw.toFixed(0)} kW`; $('fan').textContent = st.fanOn ? 'on' : 'off';
    let text;
    if (st.temp >= 125) text = 'Boiling over! Steam is escaping. Pull over and switch off. The engine can be badly damaged.';
    else if (st.temp >= P.ENGINE.warnC) text = 'Overheating: the warning light is on. ' + ({ 'thermostat-closed': 'The stuck-closed thermostat never lets coolant reach the radiator.', 'fan-failed': 'With the fan dead and no airflow, the radiator cannot shed the heat.', 'low-coolant': 'With too little coolant, less heat is carried to the radiator.', 'clogged-radiator': 'A clogged radiator cannot pass enough heat to the air.' }[st.fault] || 'Heat is being made faster than it is removed. Raise the road speed, lower the load, or let the fan help.');
    else if (st.temp < 70) text = st.fault === 'thermostat-open' ? 'Stuck-open thermostat: coolant always goes through the radiator, so the engine struggles to warm up.' : 'Cold engine: the thermostat is closed, so coolant takes the bypass and skips the radiator. That helps the engine warm up quickly.';
    else if (st.fault === 'thermostat-closed') text = 'The thermostat is stuck closed: no coolant reaches the radiator, so the temperature will keep climbing.';
    else if (r.open < 0.03 && st.fault !== 'thermostat-open') text = 'Almost warm: the thermostat is still closed, so coolant keeps taking the bypass. It starts to open at about 86 °C.';
    else if (st.fault === 'thermostat-open') text = 'The engine is warm, but a stuck-open thermostat means it runs cooler than it should and wastes fuel.';
    else text = 'Warm and steady: the thermostat opens just enough for the radiator to remove exactly the heat the engine makes.';
    if (msg.textContent !== text) msg.textContent = text;
    if (st.temp >= P.ENGINE.warnC && !warned) { warned = true; announce('Overheating warning.'); } else if (st.temp < 105) warned = false;
    if (st.temp >= 125 && !boiled) { boiled = true; announce('Coolant boiling over.'); } else if (st.temp < 120) boiled = false;
    onUpdate && onUpdate({ ...st, ...r });
  }
  const motor = createMotor((dt) => {
    simulate(dt);
    if (!motor.reduced) { st.spin = (st.spin + (st.fanOn ? 900 : 0) * dt) % 360; pumpBlades.setAttribute('transform', `translate(320 240) rotate(${(performance.now() / 4) % 360})`); }
    for (const l of Object.values(lines)) { l.flow.setAnimate(!motor.reduced); l.flow.tick(dt); }
    render();
  }, { host, label: 'animation' });
  simulate(0.01); render();
}
