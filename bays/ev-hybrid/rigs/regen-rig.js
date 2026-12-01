// Station 3 rig (tabs): drive / coast / brake with regeneration blended into friction brakes, and series vs parallel hybrids.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const readouts = (items) => { const d = document.createElement('div'); d.className = 'readouts'; d.innerHTML = items.map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join(''); return { root: d, set: (k, v) => { d.querySelector('#ro-' + k).textContent = v; } }; };
const callout = (id) => { const p = document.createElement('p'); p.className = 'callout'; p.id = id; p.setAttribute('role', 'status'); return p; };
const setText = (n, t) => { if (n.textContent !== t) n.textContent = t; };
const bar = (x, y, w, label, frac, color, valueText) => [lbl(x, y - 4, label, 'start', 12), el('rect', { x, y, width: w, height: 16, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x, y, width: Math.max(0, Math.min(1, frac)) * w, height: 16, fill: color, 'fill-opacity': 0.85 }), lbl(x + w + 8, y + 13, valueText, 'start', 12)];

function drivePanel(onUpdate) {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'An electric car on a road with bars showing battery power, state of charge, and how the braking force is split between regeneration and friction brakes.' });
  const st = { throttle: 0, brake: 0, regenOn: true, car: { ...P.initialState(0.6), v: 0 }, road: 0 };
  const sT = createSlider({ label: 'Accelerator pedal', min: 0, max: 100, step: 5, value: 0, unit: '%' });
  const sB = createSlider({ label: 'Brake pedal', min: 0, max: 100, step: 5, value: 0, unit: '%' });
  sT.el.id = 'sl-throttle'; sB.el.id = 'sl-brake';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, text, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.id = id; b.textContent = text; b.addEventListener('click', fn); row.append(b); return b; };
  const bRegen = mk('regen', 'Regenerative braking on', 'toggle', () => { st.regenOn = !st.regenOn; render(); });
  const preset = (id, text, t, b) => mk(id, text, 'btn secondary', () => { sT.set(t); sB.set(b); });
  preset('p-accel', 'Accelerate', 60, 0); preset('p-coast', 'Coast', 0, 0); preset('p-gentle', 'Brake gently', 0, 25); preset('p-hard', 'Brake hard', 0, 85);
  mk('p-reset', 'Reset: 60% charge, stopped', 'btn secondary', () => { st.car = P.initialState(0.6); sT.set(0, true); sB.set(0, true); st.throttle = 0; st.brake = 0; render(); });
  const ro = readouts([['speed', 'Speed'], ['batt', 'Battery power'], ['soc', 'State of charge'], ['regen', 'Regen braking force'], ['fric', 'Friction braking force'], ['rec', 'Energy recovered']]);
  const msg = callout('regen-msg');
  const link = document.createElement('p'); link.innerHTML = 'Friction brakes are covered in the <a href="../../brakes/index.html">Braking bay</a>, and the battery and wiring in the <a href="../../electrical/index.html">Electrical bay</a>.';
  root.append(svg, sT.el, sB.el, row, ro.root, msg, link);
  let lastKey = '';
  function render() {
    const c = st.car;
    const kids = [el('rect', { x: 0, y: 100, width: 640, height: 34, fill: 'var(--surface-2)' }), el('line', { x1: 0, y1: 117, x2: 640, y2: 117, stroke: 'var(--text-soft)', 'stroke-width': 3, 'stroke-dasharray': '24 20', 'stroke-dashoffset': -(st.road % 44) }),
      el('g', { transform: 'translate(250 96)' }, [el('rect', { x: 0, y: -40, width: 140, height: 38, rx: 10, fill: 'var(--accent)', 'fill-opacity': 0.4, stroke: 'var(--text)', 'stroke-width': 3 }), el('path', { d: 'M24 -40 l20 -22 h60 l16 22', fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 }), el('circle', { cx: 30, cy: 0, r: 14, fill: 'var(--text)' }), el('circle', { cx: 110, cy: 0, r: 14, fill: 'var(--text)' }),
        ...(c.regenN > 50 ? [lbl(70, -12, '⚡ charging', 'middle', 12)] : [])]),
      lbl(320, 22, `${Math.round(c.v * 3.6)} km/h`, 'middle', 20)];
    const bw = 300, bx = 30;
    const zeroX = bx + bw * 0.25, kw = c.batteryKw, w = kw >= 0 ? (Math.min(kw, 150) / 150) * bw * 0.75 : (Math.min(-kw, 60) / 60) * bw * 0.25;
    kids.push(lbl(bx, 176, 'Battery power', 'start', 12), el('rect', { x: bx, y: 180, width: bw, height: 16, fill: 'var(--surface-2)', stroke: 'var(--text)' }),
      el('rect', { x: kw >= 0 ? zeroX : zeroX - w, y: 180, width: w, height: 16, fill: kw >= 0 ? 'var(--accent)' : 'var(--good)', 'fill-opacity': 0.85 }), el('line', { x1: zeroX, y1: 176, x2: zeroX, y2: 200, stroke: 'var(--text)', 'stroke-width': 2 }),
      lbl(bx + bw + 8, 193, `${kw >= 0 ? '+' : ''}${kw.toFixed(0)} kW ${kw < -0.5 ? '(charging)' : kw > 0.5 ? '(using)' : ''}`, 'start', 12));
    kids.push(...bar(bx, 232, bw, `State of charge ${Math.round(c.soc * 100)}%`, c.soc, 'var(--accent)', `${Math.round(c.soc * 100)}%`));
    // braking split
    const total = c.regenN + c.frictionN, bx2 = 30, by2 = 284;
    kids.push(lbl(bx2, by2 - 6, 'Braking force: regen (green) + friction (grey)', 'start', 12), el('rect', { x: bx2, y: by2, width: bw, height: 16, fill: 'var(--surface-2)', stroke: 'var(--text)' }),
      el('rect', { x: bx2, y: by2, width: bw * Math.min(1, c.regenN / 10000), height: 16, fill: 'var(--good)', 'fill-opacity': 0.9 }), el('rect', { x: bx2 + bw * Math.min(1, c.regenN / 10000), y: by2, width: bw * Math.min(1 - Math.min(1, c.regenN / 10000), c.frictionN / 10000), height: 16, fill: 'var(--text-soft)', 'fill-opacity': 0.9 }),
      lbl(bx2 + bw + 8, by2 + 13, `${Math.round(total)} N`, 'start', 12));
    kids.push(lbl(500, 176, 'Pedal feel stays the same:', 'middle', 11, false), lbl(500, 192, 'the computer blends', 'middle', 11, false), lbl(500, 208, 'regen + friction.', 'middle', 11, false));
    svg.replaceChildren(...kids);
    bRegen.setAttribute('aria-pressed', String(st.regenOn)); bRegen.textContent = st.regenOn ? 'Regenerative braking on' : 'Regenerative braking off';
    ro.set('speed', `${Math.round(c.v * 3.6)} km/h`); ro.set('batt', `${c.batteryKw.toFixed(0)} kW`); ro.set('soc', `${(c.soc * 100).toFixed(1)}%`); ro.set('regen', `${Math.round(c.regenN)} N`); ro.set('fric', `${Math.round(c.frictionN)} N`); ro.set('rec', `${(c.recoveredKwh * 1000).toFixed(0)} Wh`);
    const mode = st.brake > 0 && c.v > 0.1 ? (st.regenOn ? (c.frictionN > c.regenN ? 'blend-friction' : 'regen') : 'friction') : st.throttle > 0 ? 'drive' : c.v > 0.1 ? 'coast' : 'stopped';
    const text = { drive: 'Driving: the battery sends power to the motor and the car speeds up.', coast: 'Coasting: the motor is not driving, so no battery power is used. Drag and rolling resistance slow the car slowly.',
      regen: 'Braking with regeneration: the motor acts as a generator, slows the car and charges the battery. The friction brakes are barely needed.',
      'blend-friction': 'Hard braking: regeneration is limited by the motor and power limit, so the friction brakes make up the rest. The driver feels one smooth pedal.',
      friction: 'Regeneration is off, so all the braking is done by the friction brakes and the energy becomes heat.', stopped: 'Stopped. Press the accelerator to drive, then the brake to see regeneration. Regeneration fades away at very low speed, so friction brakes do the last bit.' }[mode];
    setText(msg, text);
    onUpdate && onUpdate({ recoveredKwh: c.recoveredKwh, soc: c.soc });
    if (mode !== lastKey) { lastKey = mode; announce(mode === 'regen' ? 'Regenerative braking' : mode === 'blend-friction' ? 'Blended braking' : mode); }
  }
  sT.el.addEventListener('change', (e) => { st.throttle = e.detail.value / 100; render(); });
  sB.el.addEventListener('change', (e) => { st.brake = e.detail.value / 100; render(); });
  return { root, render, tick(dt) { st.car = P.evStep(st.car, { throttle: st.throttle, brake: st.brake, regenOn: st.regenOn }, dt); st.road += st.car.v * dt * 10; render(); } };
}

function hybridPanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'img', 'aria-label': 'Power flow diagram for a hybrid car with an engine, battery, electric motor and wheels. Arrows show where power flows and how much, in kilowatts.' });
  const st = { type: 'series', mode: 'launch' };
  const mkGroup = (label, items, key, idp) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.4rem'; const sp = document.createElement('span'); sp.textContent = label + ':'; sp.style.fontWeight = 600; g.append(sp); const btn = {}; for (const [k, t] of items) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = idp + k; b.textContent = t; b.addEventListener('click', () => { st[key] = k; render(); }); btn[k] = b; g.append(b); } return { g, btn }; };
  const ty = mkGroup('Hybrid type', [['series', 'Series hybrid'], ['parallel', 'Parallel hybrid']], 'type', 'hy-');
  const mo = mkGroup('Driving', P.HYBRID_MODES.map((m) => [m.id, m.label]), 'mode', 'hm-');
  const ro = readouts([['demand', 'Wheels need'], ['eng', 'Engine'], ['bat', 'Battery'], ['path', 'How the wheels are driven']]);
  const msg = callout('hybrid-msg');
  root.append(ty.g, mo.g, svg, ro.root, msg);
  const box = (x, y, w, h, name, on) => [el('rect', { x, y, width: w, height: h, rx: 8, fill: on ? 'var(--good)' : 'var(--surface-2)', 'fill-opacity': on ? 0.5 : 1, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': on ? '' : '5 4' }), lbl(x + w / 2, y + h / 2 + 4, name, 'middle', 13)];
  function arrow(x1, y1, x2, y2, kw, color = 'var(--pressure)') {
    if (kw < 0) { [x1, y1, x2, y2] = [x2, y2, x1, y1]; }
    const g = el('g'), a = Math.abs(kw);
    if (a < 0.5) { g.append(el('line', { x1, y1, x2, y2, stroke: 'var(--text-soft)', 'stroke-width': 2, 'stroke-dasharray': '3 5' })); return g; }
    const w = 3 + a / 6, ang = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(ang), hy = y2 - 14 * Math.sin(ang);
    g.append(el('line', { x1, y1, x2: hx, y2: hy, stroke: color, 'stroke-width': w, 'stroke-linecap': 'butt' }), el('polygon', { points: `${x2},${y2} ${hx + 9 * Math.sin(ang)},${hy - 9 * Math.cos(ang)} ${hx - 9 * Math.sin(ang)},${hy + 9 * Math.cos(ang)}`, fill: color }),
      lbl((x1 + x2) / 2 + (y1 === y2 ? 0 : 22), (y1 + y2) / 2 - 8, `${a.toFixed(0)} kW`, 'middle', 12));
    return g;
  }
  function render() {
    const f = P.hybridFlows(st.type, st.mode), eg = f.engineKw > 0, kids = [];
    const engine = box(30, 40, 100, 56, 'Engine', eg), battery = box(280, 220, 100, 56, 'Battery', Math.abs(f.batteryKw) > 0.5), motor = box(280, 40, 100, 56, 'Motor', Math.abs(f.motorKw) > 0.5), wheels = box(500, 40, 100, 56, 'Wheels', true);
    kids.push(...engine, ...battery, ...motor, ...wheels);
    if (st.type === 'series') {
      kids.push(...box(160, 150, 100, 46, 'Generator', f.genKw > 0.5));
      kids.push(arrow(80, 96, 80, 173, f.engineKw), arrow(80, 173, 160, 173, f.engineKw));
      kids.push(arrow(260, 173, 330, 173, f.genKw));
      // battery and motor via hub at (330,173)
      kids.push(arrow(330, 220, 330, 176, f.batteryKw), arrow(330, 173, 330, 100, f.motorKw));
      kids.push(arrow(380, 68, 500, 68, f.demand > 0 ? f.demand : 0), ...(f.demand < 0 ? [arrow(500, 68, 380, 68, -f.demand, 'var(--good)')] : []));
    } else {
      kids.push(arrow(130, 68, 280, 68, f.mechKw), arrow(380, 68, 500, 68, f.demand > 0 ? f.mechKw + f.motorKw * 0.9 : 0), ...(f.demand < 0 ? [arrow(500, 68, 380, 68, -f.demand, 'var(--good)')] : []));
      kids.push(arrow(330, 220, 330, 100, f.batteryKw));
    }
    kids.push(lbl(320, 312, st.type === 'series' ? 'Series: engine → generator → electricity → motor → wheels' : 'Parallel: engine and motor can both turn the wheels', 'middle', 12, false));
    svg.replaceChildren(...kids);
    Object.entries(ty.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.type))); Object.entries(mo.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.mode)));
    ro.set('demand', f.demand > 0 ? `${f.demand} kW` : `Braking ${-f.demand} kW`); ro.set('eng', eg ? `ON, ${f.engineKw.toFixed(0)} kW` : 'OFF'); ro.set('bat', Math.abs(f.batteryKw) < 0.5 ? 'idle' : f.batteryKw > 0 ? `discharging ${f.batteryKw.toFixed(0)} kW` : `charging ${(-f.batteryKw).toFixed(0)} kW`);
    ro.set('path', f.demand < 0 ? 'Motor as generator' : st.type === 'series' ? 'Motor only' : f.mechKw > 0 && f.motorKw > 0 ? 'Engine + motor' : f.mechKw > 0 ? 'Engine only' : 'Motor only');
    const T = {
      series: { launch: 'Pulling away: the battery powers the motor and the engine stays off. This saves fuel in town.', cruise: 'Highway cruise: the engine runs at its most efficient point, making electricity for the motor and topping up the battery. The wheels are still turned only by the motor.', accelerate: 'Hard acceleration: the generator and the battery both feed the motor for extra power.', brake: 'Braking: the motor works as a generator and charges the battery.' },
      parallel: { launch: 'Pulling away: the motor drives the wheels alone and the engine is off.', cruise: 'Highway cruise: the engine drives the wheels directly through the gearbox. This avoids converting energy to electricity and back.', accelerate: 'Hard acceleration: the engine and the electric motor both turn the wheels together.', brake: 'Braking: the motor works as a generator and charges the battery.' },
    }[st.type][st.mode];
    setText(msg, T);
  }
  return { root, render, tick() {} };
}

export function mountRegenRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const panels = { drive: drivePanel(onUpdate), hybrid: hybridPanel() };
  const order = ['drive', 'hybrid'];
  const tabs = mountTabs(host, { label: 'Regeneration and hybrids', tabs: [
    { id: 'drive', label: 'Drive, coast, brake', root: panels.drive.root, onShow: () => panels.drive.render() },
    { id: 'hybrid', label: 'Hybrid layouts', root: panels.hybrid.root, onShow: () => panels.hybrid.render() },
  ] });
  const motorHost = document.createElement('div'); host.append(motorHost);
  createMotor((dt) => { const p = panels[order[tabs.current]]; p.tick && p.tick(dt); }, { host: motorHost, label: 'simulation' });
}
