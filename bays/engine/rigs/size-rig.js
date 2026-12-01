// Station 2 rig: bore / stroke / cylinders / chamber size -> displacement and compression ratio, plus knock.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const K = 1.7; // px per mm
export function mountSizeRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': 'One cylinder drawn to scale. The blue band is the swept volume the piston travels through, the orange band at the top is the combustion chamber that stays when the piston is at the top.' });
  host.append(svg);
  const st = { bore: 86, stroke: 86, cyl: 4, clear: 58, octane: 87 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sB = createSlider({ label: 'Bore (cylinder width)', min: 60, max: 110, step: 1, value: st.bore, unit: 'mm' });
  const sS = createSlider({ label: 'Stroke (piston travel)', min: 60, max: 110, step: 1, value: st.stroke, unit: 'mm' });
  const sC = createSlider({ label: 'Number of cylinders', min: 1, max: 8, step: 1, value: st.cyl, valueText: (v) => `${v} cylinder${v > 1 ? 's' : ''}` });
  const sV = createSlider({ label: 'Combustion chamber volume', min: 25, max: 90, step: 1, value: st.clear, unit: 'cc' });
  sB.el.id = 'sl-bore'; sS.el.id = 'sl-stroke'; sC.el.id = 'sl-cyl'; sV.el.id = 'sl-clear';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Fuel octane rating'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const lab = document.createElement('span'); lab.textContent = 'Fuel:'; lab.style.fontWeight = 600; grp.append(lab);
  const obtn = {};
  for (const o of [87, 91, 93]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'oct-' + o; b.textContent = o + ' octane'; b.addEventListener('click', () => { st.octane = o; sync(); render(); }); obtn[o] = b; grp.append(b); }
  const sync = () => Object.entries(obtn).forEach(([o, b]) => b.setAttribute('aria-pressed', String(Number(o) === st.octane)));
  controls.append(sB.el, sS.el, sC.el, sV.el, grp);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['cc', 'One cylinder sweeps'], ['disp', 'Engine displacement'], ['cr', 'Compression ratio'], ['limit', 'Knock-free limit for this fuel']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'knock-msg';
  host.append(controls, readouts, msg);
  sync();
  let lastKnock = null;
  function render() {
    const swept = P.cylinderVolumeCc(st.bore, st.stroke), disp = swept * st.cyl, cr = P.compressionRatio(swept, st.clear), lim = P.safeMaxRatio(st.octane), knock = P.knocks(cr, st.octane);
    const w = st.bore * K, h = st.stroke * K, x = 320 - w / 2, top = 40;
    const area = (Math.PI / 4) * st.bore * st.bore, clearMm = (st.clear * 1000) / area, ch = clearMm * K;
    svg.replaceChildren(
      el('rect', { x, y: top + ch, width: w, height: h, fill: 'var(--return)', 'fill-opacity': 0.5 }),
      el('rect', { x, y: top, width: w, height: ch, fill: 'var(--pressure)', 'fill-opacity': 0.8 }),
      el('path', { d: `M${x} ${top - 8} V${top + ch + h + 10} M${x + w} ${top - 8} V${top + ch + h + 10} M${x} ${top} H${x + w}`, stroke: 'var(--text)', 'stroke-width': 4, fill: 'none' }),
      el('rect', { x: x + 2, y: top + ch + h, width: w - 4, height: 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2.5 }),
      el('line', { x1: x - 18, y1: top + ch, x2: x - 18, y2: top + ch + h, stroke: 'var(--text)', 'stroke-width': 2, 'marker-end': '' }),
      el('text', { x: x - 26, y: top + ch + h / 2, 'text-anchor': 'end', 'font-size': 14, fill: 'var(--text)' }, [`Stroke ${st.stroke} mm`]),
      el('text', { x: 320, y: top + ch + h + 40, 'text-anchor': 'middle', 'font-size': 14, fill: 'var(--text)' }, [`Bore ${st.bore} mm`]),
      el('text', { x: x + w + 14, y: top + Math.max(12, ch / 2 + 5), 'font-size': 14, fill: 'var(--text)' }, [`Chamber ${st.clear} cc (orange)`]),
      el('text', { x: x + w + 14, y: top + ch + h / 2, 'font-size': 14, fill: 'var(--text)' }, [`Swept ${swept.toFixed(0)} cc (blue)`]),
      el('text', { x: 20, y: 30, 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, ['Piston shown at the bottom (BDC)']));
    $('cc').textContent = `${swept.toFixed(0)} cc`;
    $('disp').textContent = `${(disp / 1000).toFixed(2)} L (${disp.toFixed(0)} cc)`;
    $('cr').textContent = `${cr.toFixed(1)} : 1`;
    $('limit').textContent = `${lim.toFixed(1)} : 1`;
    msg.textContent = knock
      ? `⚠ Knock risk: ${cr.toFixed(1)}:1 is above the ${lim.toFixed(1)}:1 that ${st.octane} octane fuel can handle. The mixture can light by itself, which makes a pinging sound and can damage pistons. Use higher octane fuel or a lower ratio.`
      : `✓ No knock expected: ${cr.toFixed(1)}:1 is within the ${lim.toFixed(1)}:1 that ${st.octane} octane fuel can handle. A higher ratio squeezes more energy from the fuel, until knock sets in.`;
    msg.classList.toggle('warn', knock);
    if (lastKnock !== null && knock !== lastKnock) announce(knock ? 'Knock risk' : 'Knock risk cleared');
    lastKnock = knock;
    onUpdate && onUpdate({ ...st, swept, disp, cr, lim, knock });
  }
  for (const [s, k] of [[sB, 'bore'], [sS, 'stroke'], [sC, 'cyl'], [sV, 'clear']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
