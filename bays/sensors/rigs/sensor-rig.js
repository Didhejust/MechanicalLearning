// Station 1 rig: a sensor as a voltage divider. Vary the real quantity, add a wiring fault, see what the computer concludes.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const FAULT_LABEL = { ok: 'No fault', open: 'Open circuit (broken wire)', ground: 'Short to ground', drift: 'Corroded connector' };
export function mountSensorRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'img', 'aria-label': 'Left: a wiring diagram with a 5 volt supply, a fixed resistor and a sensor forming a voltage divider, with the signal wire going to the computer. Right: a chart of signal voltage against the measured quantity with the valid window shaded.' });
  host.append(svg);
  const st = { id: 'ect', input: P.SENSORS.ect.def, fault: 'ok' };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mkGroup = (label, items, key, idp) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center'; const sp = document.createElement('span'); sp.textContent = label + ':'; sp.style.fontWeight = 600; g.append(sp); const btn = {}; for (const [k, t] of items) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = idp + k; b.textContent = t; b.addEventListener('click', () => { st[key] = k; if (key === 'id') st.input = P.SENSORS[k].def; syncSlider(); render(); }); btn[k] = b; g.append(b); } return { g, btn }; };
  const sens = mkGroup('Sensor', Object.entries(P.SENSORS).map(([k, v]) => [k, v.short]), 'id', 'sn-');
  const flt = mkGroup('Wiring', P.FAULTS.map((f) => [f, FAULT_LABEL[f]]), 'fault', 'f-');
  let slider = null; const sliderHost = document.createElement('div');
  function syncSlider() {
    const s = P.SENSORS[st.id]; sliderHost.replaceChildren();
    const step = st.id === 'maf' ? 0.5 : 1;
    slider = createSlider({ label: `${s.short} (the real value)`, min: s.min, max: s.max, step, value: st.input, unit: s.unit, valueText: (v) => `${v} ${s.unit}` });
    slider.el.id = 'sl-input'; slider.el.addEventListener('change', (e) => { st.input = e.detail.value; render(); }); sliderHost.append(slider.el);
  }
  controls.append(sens.g, sliderHost, flt.g);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['real', 'Real value'], ['volts', 'Signal voltage'], ['ecu', 'Computer reads'], ['status', 'Signal check'], ['code', 'Code stored']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'sensor-msg';
  host.append(controls, ro, msg);
  syncSlider();

  let lastKey = '';
  function render() {
    const s = P.SENSORS[st.id], r = P.sensorState(st.id, st.input, st.fault), kids = [];
    // ----- wiring diagram
    const sigY = 150, sigColor = r.status === 'ok' ? 'var(--accent)' : 'var(--bad)';
    kids.push(el('rect', { x: 14, y: 40, width: 112, height: 220, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(70, 62, 'Engine computer', 'middle', 12),
      lbl(120, 96, '5 V', 'end', 12), lbl(120, sigY + 4, 'signal in', 'end', 11), lbl(120, 236, 'ground', 'end', 11),
      el('line', { x1: 126, y1: 92, x2: 220, y2: 92, stroke: 'var(--text)', 'stroke-width': 4 }), el('line', { x1: 126, y1: sigY, x2: 260, y2: sigY, stroke: sigColor, 'stroke-width': 4 }), el('line', { x1: 126, y1: 232, x2: 220, y2: 232, stroke: 'var(--text)', 'stroke-width': 4 }));
    // fixed resistor on top, sensor on the bottom
    kids.push(el('line', { x1: 220, y1: 92, x2: 220, y2: 108, stroke: 'var(--text)', 'stroke-width': 4 }), el('rect', { x: 208, y: 108, width: 24, height: 30, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(244, 128, 'fixed resistor', 'start', 11, false),
      el('line', { x1: 220, y1: 138, x2: 220, y2: sigY, stroke: 'var(--text)', 'stroke-width': 4 }), el('circle', { cx: 220, cy: sigY, r: 5, fill: 'var(--text)' }),
      el('line', { x1: 220, y1: sigY, x2: 220, y2: 172, stroke: 'var(--text)', 'stroke-width': 4 }), el('rect', { x: 208, y: 172, width: 24, height: 38, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('line', { x1: 200, y1: 214, x2: 240, y2: 168, stroke: 'var(--text)', 'stroke-width': 2.5 }), lbl(244, 196, 'sensor (varies)', 'start', 11, false),
      el('line', { x1: 220, y1: 210, x2: 220, y2: 232, stroke: 'var(--text)', 'stroke-width': 4 }), lbl(150, 292, 'Sensor + resistor split the 5 V:', 'start', 11, false), lbl(150, 308, 'the middle voltage is the signal.', 'start', 11, false));
    if (st.fault === 'open') kids.push(el('rect', { x: 150, y: sigY - 9, width: 30, height: 18, fill: 'var(--surface)' }), lbl(165, sigY - 14, '✂ broken', 'middle', 11));
    if (st.fault === 'ground') kids.push(el('line', { x1: 175, y1: sigY, x2: 175, y2: 232, stroke: 'var(--bad)', 'stroke-width': 4, 'stroke-dasharray': '6 4' }), lbl(182, 252, 'short to ground', 'start', 11));
    if (st.fault === 'drift') kids.push(el('rect', { x: 150, y: sigY - 10, width: 34, height: 20, rx: 3, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(167, sigY - 16, 'corroded plug', 'middle', 11));
    kids.push(el('rect', { x: 20, y: 270, width: 100, height: 56, rx: 6, fill: 'var(--surface)', stroke: sigColor, 'stroke-width': 3 }), lbl(70, 292, `${r.volts.toFixed(2)} V`, 'middle', 20), lbl(70, 316, r.status === 'ok' ? 'valid' : r.status === 'low' ? 'too low' : 'too high', 'middle', 11));
    // ----- chart
    const X0 = 360, X1 = 620, Y0 = 290, Y1 = 40, sx = (x) => X0 + ((x - s.min) / (s.max - s.min)) * (X1 - X0), sy = (v) => Y0 - (v / 5) * (Y0 - Y1);
    kids.push(el('rect', { x: X0, y: sy(P.V_HIGH), width: X1 - X0, height: sy(P.V_LOW) - sy(P.V_HIGH), fill: 'var(--good)', 'fill-opacity': 0.15 }), lbl(X1, sy(P.V_HIGH) + 14, 'valid window', 'end', 11, false),
      el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }));
    for (const v of [0, 1, 2, 3, 4, 5]) kids.push(lbl(X0 - 6, sy(v) + 4, String(v), 'end', 11, false));
    let d = ''; for (let i = 0; i <= 60; i++) { const x = s.min + ((s.max - s.min) * i) / 60; d += `${d ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(Math.min(5, s.toV(x))).toFixed(1)}`; }
    kids.push(el('path', { d, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }), el('circle', { cx: sx(st.input), cy: sy(r.volts), r: 8, fill: sigColor, stroke: 'var(--text)', 'stroke-width': 2 }),
      lbl((X0 + X1) / 2, Y0 + 20, `${s.short} (${s.unit})`, 'middle', 12, false), lbl(X0, Y1 - 12, 'Signal voltage (V)', 'start', 12, false), lbl(sx(s.min), Y0 + 36, String(s.min), 'start', 11, false), lbl(sx(s.max), Y0 + 36, String(s.max), 'end', 11, false));
    svg.replaceChildren(...kids);
    Object.entries(sens.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.id))); Object.entries(flt.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.fault)));
    $('real').textContent = `${st.input.toFixed(st.id === 'maf' ? 1 : 0)} ${s.unit}`; $('volts').textContent = `${r.volts.toFixed(2)} V`;
    $('ecu').textContent = r.ecuValue == null ? 'No valid reading' : `${r.ecuValue.toFixed(st.id === 'maf' ? 1 : 0)} ${s.unit}`;
    $('status').textContent = r.status === 'ok' ? 'In range' : r.status === 'low' ? 'Too LOW' : 'Too HIGH'; $('code').textContent = r.code || 'None';
    const off = r.error != null && Math.abs(r.error) > 0.06 * (s.max - s.min) ? ` The computer reads ${r.ecuValue.toFixed(0)} ${s.unit} when the real value is ${st.input.toFixed(0)}, but no code is stored because the voltage still looks plausible.` : '';
    const text = st.fault === 'ok' ? `${s.how} The computer turns the voltage back into a ${s.short.toLowerCase()} reading of ${r.ecuValue.toFixed(st.id === 'maf' ? 1 : 0)} ${s.unit}.`
      : st.fault === 'open' ? `An open circuit lets the computer's pull-up push the signal to 5 V, which is outside the valid window, so it stores ${r.code} and ignores the sensor.`
      : st.fault === 'ground' ? `A short to ground drags the signal to 0 V, which is outside the valid window, so it stores ${r.code} and ignores the sensor.`
      : `A corroded connector adds resistance and shifts the signal.${off || ' The reading is only a little off here.'} Wiring faults like this are hard to find from codes alone.`;
    if (msg.textContent !== text) msg.textContent = text;
    const key = `${st.id}-${st.fault}-${r.status}`; if (key !== lastKey) { lastKey = key; announce(r.code ? `${s.short}: code ${r.code}` : `${s.short} ${FAULT_LABEL[st.fault]}`); }
    onUpdate && onUpdate({ ...st, ...r });
  }
  render();
}
