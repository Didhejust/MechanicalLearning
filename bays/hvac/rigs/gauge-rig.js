// Station 2 rig: manifold gauges, refrigerant charge and faults. Read the pattern, find the fault.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const PATTERN = {
  normal: ['Looks healthy', 'Both gauges are in the normal range for this temperature and the vents are cold.'],
  undercharged: ['Low on refrigerant', 'Both gauges read low and the vents are only cool. There is not enough refrigerant, which almost always means a leak. Find and fix the leak before recharging.'],
  overcharged: ['Overcharged', 'Both gauges read high, the low side especially, and cooling suffers. Too much refrigerant floods the condenser. Recover the extra.'],
  restriction: ['Blocked expansion device', 'The low side is pulled into a vacuum while the high side is normal or a little high. Refrigerant cannot get through the blockage, so the vents are warm. Look for a clogged valve, orifice tube or drier.'],
  weak: ['Weak compressor', 'The low side is high and the high side is low: the pressures are trying to equalise because the compressor cannot build a pressure difference.'],
  blocked: ['Poor condenser airflow', 'The high side is very high. The condenser cannot shed heat: check the condenser fan, bent fins and debris in front of the radiator.'],
  air: ['Air or moisture in the system', 'The high side is high and the needle may flutter, with a mild rise in the low side. Air does not condense. The system has to be recovered, evacuated and recharged.'],
};
export function mountGaugeRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 420', role: 'img', 'aria-label': 'Two dial gauges for the low and high sides of an air conditioning system, with the normal range shaded, above a chart of refrigerant pressure against temperature with the evaporator and condenser operating points marked.' });
  host.append(svg);
  const st = { ambient: 30, charge: 100, fault: 'none' };
  const controls = document.createElement('div'); controls.className = 'controls';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Fault'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Fault:'; l0.style.fontWeight = 600; grp.append(l0);
  const fb = {}; for (const [k, v] of Object.entries(P.FAULTS)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'fl-' + k; b.textContent = v; b.addEventListener('click', () => { st.fault = k; render(); }); fb[k] = b; grp.append(b); }
  const sA = createSlider({ label: 'Outside air temperature', min: 10, max: 45, step: 1, value: st.ambient, unit: '°C' });
  const sC = createSlider({ label: 'Refrigerant charge (100% = correct)', min: 30, max: 150, step: 5, value: st.charge, unit: '%' });
  sA.el.id = 'sl-ambient'; sC.el.id = 'sl-charge';
  controls.append(grp, sA.el, sC.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['low', 'Low-side gauge'], ['high', 'High-side gauge'], ['vent', 'Air from the vents'], ['pattern', 'Gauge pattern']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const note = document.createElement('p'); note.style.cssText = 'margin:.3rem 0;font-size:.9rem'; note.textContent = 'Test conditions: engine at fast idle, car stationary, condenser fan on, A/C at maximum.';
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'gauge-msg';
  host.append(controls, note, ro, msg);

  const RAD = Math.PI / 180;
  function dial(cx, cy, r, value, min, max, name, normal, unit) {
    const ang = (v) => -120 + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * 240, pt = (a, rr) => [cx + rr * Math.sin(a * RAD), cy - rr * Math.cos(a * RAD)];
    const arc = (a0, a1, rr) => { const [x0, y0] = pt(a0, rr), [x1, y1] = pt(a1, rr); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rr} ${rr} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
    const g = el('g'); g.append(el('circle', { cx, cy, r: r + 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 4 }), el('path', { d: arc(-120, 120, r), fill: 'none', stroke: 'var(--border)', 'stroke-width': 10 }), el('path', { d: arc(ang(normal[0]), ang(normal[1]), r), fill: 'none', stroke: 'var(--good)', 'stroke-width': 10 }));
    const step = (max - min) / 6; for (let i = 0; i <= 6; i++) { const v = min + i * step, [x0, y0] = pt(ang(v), r - 8), [x1, y1] = pt(ang(v), r + 2), [tx, ty] = pt(ang(v), r - 22); g.append(el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: 'var(--text)', 'stroke-width': 2 }), el('text', { x: tx, y: ty + 4, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--text)' }, [String(Math.round(v))])); }
    const [nx, ny] = pt(ang(value), r - 14); g.append(el('line', { x1: cx, y1: cy, x2: nx, y2: ny, stroke: 'var(--bad)', 'stroke-width': 4, 'stroke-linecap': 'round' }), el('circle', { cx, cy, r: 6, fill: 'var(--text)' }), lbl(cx, cy + 38, name, 'middle', 13), lbl(cx, cy + 58, `${Math.round(value)} ${unit}`, 'middle', 16));
    return g;
  }
  let lastPattern = '';
  function render() {
    const opts = { ambientC: st.ambient, fault: st.fault, chargePct: st.charge, speedKmh: 0, fanOn: true };
    const g = P.gaugeReadings(opts), ref = P.gaugeReadings({ ambientC: st.ambient, speedKmh: 0, fanOn: true }), pat = P.gaugePattern(g, st.ambient, 0, true);
    const kids = [dial(150, 110, 78, g.lowPsi, -30, 120, 'LOW SIDE', [ref.lowPsi * 0.85, ref.lowPsi * 1.15], 'psi'), dial(450, 110, 78, g.highPsi, 0, 500, 'HIGH SIDE', [ref.highPsi * 0.85, ref.highPsi * 1.15], 'psi')];
    // P-T chart
    const X0 = 70, X1 = 610, Y0 = 400, Y1 = 238, tx = (t) => X0 + ((t + 30) / 110) * (X1 - X0), ps = (kpa) => Math.max(0, P.gaugePsi(kpa)), py = (psi) => Y0 - (Math.max(-10, psi) + 10) / 330 * (Y0 - Y1);
    kids.push(el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0, stroke: 'var(--text)' }), lbl(X0, Y1 - 8, 'Refrigerant pressure (psi gauge) at its boiling / condensing temperature', 'start', 11));
    for (const p of [0, 100, 200, 300]) kids.push(el('line', { x1: X0, y1: py(p), x2: X1, y2: py(p), stroke: 'var(--border)' }), lbl(X0 - 6, py(p) + 4, String(p), 'end', 11, false));
    for (const t of [-30, -10, 10, 30, 50, 70]) kids.push(lbl(tx(t), Y0 + 14, `${t} °C`, 'middle', 11, false));
    let d = ''; for (let t = -30; t <= 80; t += 2) d += `${d ? 'L' : 'M'}${tx(t).toFixed(1)} ${py(P.gaugePsi(P.satPressureKpa(t))).toFixed(1)}`;
    const eT = P.satTempC(g.lowKpa), cT = P.satTempC(g.highKpa);
    kids.push(el('path', { d, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 4 }), el('circle', { cx: tx(eT), cy: py(g.lowPsi), r: 7, fill: 'var(--return)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(tx(eT) + 10, py(g.lowPsi) - 8, `evaporator ${Math.round(eT)} °C`, 'start', 11),
      el('circle', { cx: tx(cT), cy: py(g.highPsi), r: 7, fill: 'var(--pressure)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(tx(cT) - 10, py(g.highPsi) - 8, `condenser ${Math.round(cT)} °C`, 'end', 11), lbl((X0 + X1) / 2, Y0 + 30, 'Temperature (°C)', 'middle', 11, false));
    svg.replaceChildren(...kids);
    Object.entries(fb).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.fault)));
    $('low').textContent = `${Math.round(g.lowPsi)} psi`; $('high').textContent = `${Math.round(g.highPsi)} psi`; $('vent').textContent = `${Math.round(g.ventC)} °C`; $('pattern').textContent = PATTERN[pat][0];
    const text = `${PATTERN[pat][1]} (A healthy system on a ${st.ambient} °C day reads about ${Math.round(ref.lowPsi)} psi low and ${Math.round(ref.highPsi)} psi high.)`; if (msg.textContent !== text) msg.textContent = text;
    if (pat !== lastPattern) { lastPattern = pat; announce(PATTERN[pat][0]); }
    onUpdate && onUpdate({ ...st, ...g, pattern: pat });
  }
  sA.el.addEventListener('change', (e) => { st.ambient = e.detail.value; render(); });
  sC.el.addEventListener('change', (e) => { st.charge = e.detail.value; render(); });
  render();
}
