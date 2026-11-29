// Station 2 rig: disc vs drum brake, same hydraulic pressure, adjustable temperature (fade).
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const CAL_AREA = 19.2e-4, DISC_R = 0.12, WC_AREA = 4.5e-4, DRUM_R = 0.10;
const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
const arc = (r, a0, a1) => { // SVG arc path centered on origin, angles in degrees (0 = right, clockwise)
  const p = (a) => [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};

export function mountDiscDrumRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 270', role: 'img', 'aria-label': 'A disc brake on the left and a drum brake on the right, both pressed by the same hydraulic pressure.' });
  host.append(svg);
  const st = { bar: 50, temp: 25 };
  // disc (face-on)
  const rotor = el('circle', { cx: 160, cy: 125, r: 85, ...stroke });
  const hub = el('circle', { cx: 160, cy: 125, r: 22, fill: 'var(--surface)', ...stroke });
  const holes = [0, 60, 120, 180, 240, 300].map((a) => el('circle', { cx: 160 + Math.cos(a * Math.PI / 180) * 52, cy: 125 + Math.sin(a * Math.PI / 180) * 52, r: 6, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 2 }));
  const caliper = el('rect', { x: 205, y: 82, width: 60, height: 86, rx: 10, fill: 'var(--surface)', ...stroke });
  const pad = el('rect', { x: 222, y: 95, width: 22, height: 60, rx: 3, stroke: 'var(--text)', 'stroke-width': 2 });
  svg.append(rotor, ...holes, hub, caliper, pad,
    el('text', { x: 160, y: 235, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 15 }, ['Disc brake']),
    el('text', { x: 160, y: 255, 'text-anchor': 'middle', 'font-size': 12 }, ['Pads clamp the rotor from both sides']));
  // drum (cut away)
  const cx = 480, cy = 125;
  const drum = el('circle', { cx, cy, r: 85, ...stroke });
  const shoeL = el('path', { fill: 'none', 'stroke-width': 14, 'stroke-linecap': 'butt', transform: `translate(${cx} ${cy})` });
  const shoeR = el('path', { fill: 'none', 'stroke-width': 14, 'stroke-linecap': 'butt', transform: `translate(${cx} ${cy})` });
  const wc = el('rect', { x: cx - 20, y: cy - 82, width: 40, height: 14, fill: 'var(--oil)', ...{ stroke: 'var(--text)', 'stroke-width': 2 } });
  const anchor = el('rect', { x: cx - 18, y: cy + 66, width: 36, height: 12, fill: 'var(--text-soft)', ...{ stroke: 'var(--text)', 'stroke-width': 2 } });
  const spin = el('path', { d: `M${cx + 95} ${cy - 20} a98 98 0 0 1 -12 55`, fill: 'none', stroke: 'var(--text)', 'stroke-width': 3, 'marker-end': '' });
  const spinHead = el('path', { d: `M${cx + 83} ${cy + 35} l-3 -12 l12 3 z`, fill: 'var(--text)' });
  svg.append(drum, shoeL, shoeR, wc, anchor, spin, spinHead,
    el('text', { x: cx - 92, y: cy - 45, 'font-size': 11, 'text-anchor': 'end' }, ['Leading shoe']),
    el('text', { x: cx + 92, y: cy - 45, 'font-size': 11 }, ['Trailing shoe']),
    el('text', { x: cx, y: 235, 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 15 }, ['Drum brake']),
    el('text', { x: cx, y: 255, 'text-anchor': 'middle', 'font-size': 12 }, ['Shoes push outward on the drum']));

  const controls = document.createElement('div'); controls.className = 'controls';
  const sBar = createSlider({ label: 'Brake line pressure', min: 0, max: 100, step: 5, value: st.bar, unit: 'bar', valueText: (v) => `${v} bar` });
  const sTemp = createSlider({ label: 'Brake temperature', min: 25, max: 700, step: 25, value: st.temp, unit: '°C', valueText: (v) => `${v} degrees Celsius` });
  sBar.el.id = 'sl-bar'; sTemp.el.id = 'sl-temp';
  controls.append(sBar.el, sTemp.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['mu', 'Pad friction (μ)'], ['disc', 'Disc braking torque'], ['drum', 'Drum braking torque'], ['fd', 'Disc loses to heat'], ['fr', 'Drum loses to heat']]
    .map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status');
  host.append(controls, readouts, msg);

  let warned = false;
  function render() {
    const pa = st.bar * 1e5, mu = P.padMuAtTemp(st.temp), mu0 = P.padMuAtTemp(25);
    const clamp = pa * CAL_AREA, act = pa * WC_AREA;
    const discT = P.discTorque({ mu, clampN: clamp, effRadiusM: DISC_R });
    const drumT = P.drumTorque({ mu, actuationN: act, drumRadiusM: DRUM_R });
    const discCold = P.discTorque({ mu: mu0, clampN: clamp, effRadiusM: DISC_R });
    const drumCold = P.drumTorque({ mu: mu0, actuationN: act, drumRadiusM: DRUM_R });
    const frac = st.bar / 100, heat = Math.min(1, (st.temp - 25) / 650);
    const hot = `color-mix(in srgb, var(--bad) ${Math.round(heat * 70)}%, var(--surface-2))`;
    rotor.setAttribute('fill', hot); drum.setAttribute('fill', hot);
    const padColor = `color-mix(in srgb, var(--pressure) ${Math.round(frac * 100)}%, var(--text-soft))`;
    pad.setAttribute('fill', padColor);
    pad.setAttribute('x', 222 - frac * 10); pad.setAttribute('width', 22 + frac * 10);
    const open = 64 + frac * 17; // shoe radius grows as the wheel cylinder pushes them outward
    shoeL.setAttribute('d', arc(open, 100, 260)); shoeR.setAttribute('d', arc(open, -80, 80));
    shoeL.setAttribute('stroke', padColor); shoeR.setAttribute('stroke', padColor);
    $('mu').textContent = mu.toFixed(2);
    $('disc').textContent = `${Math.round(discT)} N·m`; $('drum').textContent = `${Math.round(drumT)} N·m`;
    const dd = discCold ? 100 * (1 - discT / discCold) : 0, dr = drumCold ? 100 * (1 - drumT / drumCold) : 0;
    $('fd').textContent = `${dd.toFixed(0)}%`; $('fr').textContent = `${dr.toFixed(0)}%`;
    msg.textContent = st.temp > 300
      ? `Brake fade: the pads are hot (${st.temp} °C) and have less grip. The same pedal push now brakes less. The drum loses ${dr.toFixed(0)}% against ${dd.toFixed(0)}% for the disc.`
      : 'Cold brakes: the pads grip well. The drum gets extra help from self-energizing, so a small wheel cylinder can still make a strong brake. Heat the brakes up to see fade.';
    if (st.temp > 500 && !warned) { warned = true; announce('Brakes very hot. Brake fade.'); } else if (st.temp <= 300) warned = false;
    onUpdate && onUpdate({ ...st, mu, clamp, act, discT, drumT, dd, dr, bfDisc: P.discBrakeFactor(mu), bfDrum: P.drumBrakeFactor(mu) });
  }
  sBar.el.addEventListener('change', (e) => { st.bar = e.detail.value; render(); });
  sTemp.el.addEventListener('change', (e) => { st.temp = e.detail.value; render(); });
  render();
}
