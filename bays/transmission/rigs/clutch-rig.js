// Station 3 rig: manual friction clutch vs automatic torque converter.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const SLOW = 0.06;
const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };

function spinner(cx, cy, label, color) {
  const g = el('g');
  const body = el('circle', { cx, cy, r: 72, fill: color, 'fill-opacity': 0.5, ...stroke });
  const rot = el('g', { transform: `translate(${cx} ${cy})` }, [
    el('line', { x1: 0, y1: 0, x2: 0, y2: -66, stroke: 'var(--text)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
    el('line', { x1: 0, y1: 0, x2: 57, y2: 33, stroke: 'var(--text-soft)', 'stroke-width': 3 }), el('line', { x1: 0, y1: 0, x2: -57, y2: 33, stroke: 'var(--text-soft)', 'stroke-width': 3 }),
  ]);
  g.append(body, rot, el('circle', { cx, cy, r: 8, fill: 'var(--text)' }), el('text', { x: cx, y: cy + 100, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 14 }, [label]));
  return { g, body, rot, cx, cy };
}

export function mountClutchRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 270', role: 'img', 'aria-label': 'Engine side on the left and gearbox side on the right, joined by either a friction clutch or an oil-filled torque converter.' });
  host.append(svg);
  const eng = spinner(110, 120, 'Engine side', 'var(--accent)');
  const out = spinner(530, 120, 'Gearbox side', 'var(--oil)');
  const face1 = el('rect', { y: 70, width: 14, height: 100, fill: 'var(--text-soft)', ...stroke });
  const face2 = el('rect', { y: 70, width: 14, height: 100, fill: 'var(--surface)', ...stroke });
  const spring = el('path', { d: 'M345 85 l12 8 l-24 10 l24 10 l-24 10 l24 10 l-12 8', fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 });
  const clutchLabel = el('text', { x: 320, y: 215, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 }, ['Friction clutch']);
  const oil = el('g', {}, [el('path', { d: 'M215 90 Q320 40 425 90', fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 4, 'stroke-dasharray': '10 6' }),
    el('path', { d: 'M425 150 Q320 200 215 150', fill: 'none', stroke: 'var(--return)', 'stroke-width': 4, 'stroke-dasharray': '3 8' }),
    el('text', { x: 320, y: 125, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 }, ['Oil carries the drive']),
    el('text', { x: 320, y: 215, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 }, ['Torque converter'])]);
  svg.append(eng.g, out.g, face1, face2, spring, clutchLabel, oil);

  const st = { mode: 'clutch', rpm: 2500, kmh: 0, eng: 0.3, a1: 0, a2: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const modeGrp = document.createElement('div'); modeGrp.setAttribute('role', 'group'); modeGrp.setAttribute('aria-label', 'Transmission type'); modeGrp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const modeBtns = {};
  for (const [id, name] of [['clutch', 'Manual clutch'], ['converter', 'Automatic torque converter']]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'mode-' + id; b.textContent = name;
    b.addEventListener('click', () => { st.mode = id; update(); announce(name + ' selected.'); }); modeBtns[id] = b; modeGrp.append(b);
  }
  const sRpm = createSlider({ label: 'Engine speed', min: 700, max: 6000, step: 100, value: st.rpm, unit: 'rpm' });
  const sSpd = createSlider({ label: 'Car speed (in 1st gear)', min: 0, max: 40, step: 1, value: st.kmh, unit: 'km/h' });
  const sEng = createSlider({ label: 'Clutch engagement (pedal released)', min: 0, max: 100, step: 5, value: st.eng * 100, unit: '%', valueText: (v) => `${v} percent engaged` });
  sRpm.el.id = 'sl-rpm'; sSpd.el.id = 'sl-speed'; sEng.el.id = 'sl-engage';
  sRpm.el.addEventListener('change', (e) => { st.rpm = e.detail.value; update(); });
  sSpd.el.addEventListener('change', (e) => { st.kmh = e.detail.value; update(); });
  sEng.el.addEventListener('change', (e) => { st.eng = e.detail.value / 100; update(); });
  controls.append(modeGrp, sRpm.el, sSpd.el, sEng.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  host.append(controls, readouts);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); host.append(msg);

  let lastStall = false;
  let derived = {};
  function update() {
    const clutchMode = st.mode === 'clutch';
    for (const [k, b] of Object.entries(modeBtns)) b.setAttribute('aria-pressed', String(k === st.mode));
    sEng.el.hidden = !clutchMode;
    face1.setAttribute('visibility', clutchMode ? 'visible' : 'hidden'); face2.setAttribute('visibility', clutchMode ? 'visible' : 'hidden'); spring.setAttribute('visibility', clutchMode ? 'visible' : 'hidden'); clutchLabel.setAttribute('visibility', clutchMode ? 'visible' : 'hidden');
    oil.setAttribute('visibility', clutchMode ? 'hidden' : 'visible');
    const plateRpm = P.rpmFromSpeed(P.kmhToMs(st.kmh), P.CAR.gears[0]);
    let rows, text;
    if (clutchMode) {
      const c = P.clutchState({ engineRpm: st.rpm, plateRpm, engagement: st.eng });
      const gap = (1 - st.eng) * 36;
      face1.setAttribute('x', 288); face2.setAttribute('x', 288 + 14 + gap);
      const heat = Math.min(1, c.heatW / 20000);
      const hot = `color-mix(in srgb, var(--bad) ${Math.round(heat * 90)}%, var(--surface))`;
      face2.setAttribute('fill', hot); face1.setAttribute('fill', `color-mix(in srgb, var(--bad) ${Math.round(heat * 90)}%, var(--text-soft))`);
      spring.setAttribute('transform', `translate(${gap} 0)`);
      rows = [['Gearbox side speed', `${Math.round(plateRpm)} rpm`], ['Slip speed', `${Math.round(c.slipRpm)} rpm`], ['Torque passed', `${Math.round(c.passed)} N·m`], ['Heat made in clutch', `${(c.heatW / 1000).toFixed(1)} kW`]];
      if (c.stalls) text = 'Engine stall! The clutch is fully engaged while the car is stopped and the engine is at low revs, so the engine cannot keep turning. Raise the revs or ease the clutch in slowly.';
      else if (st.eng === 0) text = 'Pedal down: the plates are apart, so no torque reaches the gearbox. This is how you change gear or sit still in gear.';
      else if (c.locked) text = 'Clutch locked: both sides turn together, no slip, no heat, and all the engine torque passes through.';
      else text = `Slipping: the plates rub at different speeds, passing ${Math.round(c.passed)} N·m and turning ${(c.heatW / 1000).toFixed(1)} kW into heat. That is how you pull away smoothly, but do not slip it for long.`;
      derived = { clutch: c, plateRpm };
      if (c.stalls && !lastStall) announce('Engine stalls.'); lastStall = c.stalls;
    } else {
      const sr = Math.min(1, plateRpm / st.rpm), tr = P.converterTorqueRatio(sr), eff = P.converterEfficiency(sr);
      rows = [['Turbine speed', `${Math.round(plateRpm)} rpm`], ['Speed ratio', sr.toFixed(2)], ['Torque multiplication', `${tr.toFixed(2)} ×`], ['Efficiency', `${Math.round(eff * 100)}%`]];
      text = sr < 0.1 ? `Near stall: the pump spins but the turbine barely moves. The converter multiplies engine torque by about ${tr.toFixed(1)}×, so the car pulls away without a clutch pedal.`
        : sr < 0.85 ? `Torque multiplication is fading (${tr.toFixed(2)}×) as the turbine speeds up.` : 'Coupling point: the turbine nearly matches the pump, torque is 1:1 and efficiency is high. Many converters then lock up with a small clutch.';
      derived = { sr, tr, eff, plateRpm };
    }
    readouts.innerHTML = rows.map(([n, v]) => `<div class="readout"><b>${v}</b><span>${n}</span></div>`).join('');
    msg.textContent = text;
    onUpdate && onUpdate({ ...st, ...derived });
  }
  const draw = () => {
    eng.rot.setAttribute('transform', `translate(${eng.cx} ${eng.cy}) rotate(${(st.a1 * 180) / Math.PI})`);
    out.rot.setAttribute('transform', `translate(${out.cx} ${out.cy}) rotate(${(st.a2 * 180) / Math.PI})`);
  };
  const motor = createMotor((dt) => {
    if (motor.reduced) return;
    st.a1 += P.rpmToRadS(st.rpm) * dt * SLOW;
    const plate = st.mode === 'clutch' ? (derived.clutch?.locked ? st.rpm : derived.plateRpm) : derived.plateRpm;
    st.a2 += P.rpmToRadS(plate || 0) * dt * SLOW; draw();
  }, { host, label: 'animation' });
  update(); draw();
}
