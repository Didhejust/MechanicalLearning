// Station 2 rig: pressure, load, temperature, tread depth and water -> contact patch, wear, fuel and hydroplaning.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const WEAR = {
  even: ['Even', 'The tire wears evenly across the tread, so it lasts as long as possible.'],
  centre: ['Down the centre', 'Too much pressure makes the tread bulge, so the centre carries the load and wears out first. The contact patch is short, which also reduces grip.'],
  edges: ['Both edges', 'Too little pressure lets the centre sag, so both outer edges carry the load and wear out first. The tire also flexes more, runs hot and wastes fuel.'],
};
export function mountPressureRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 440', role: 'img', 'aria-label': 'Three diagrams: the contact patch footprint of one tire on the road, bars showing how much each part of the tread wears, and a speed gauge showing the speed at which this tire starts to hydroplane on standing water.' });
  host.append(svg);
  const st = { pressure: 220, load: 400, temp: 20, tread: 8, water: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mk = (id, label, min, max, step, v, unit) => { const s = createSlider({ label, min, max, step, value: v, unit }); s.el.id = id; return s; };
  const sP = mk('sl-pressure', 'Pressure when set (at 20 °C)', 100, 380, 5, 220, 'kPa'), sL = mk('sl-load', 'Load on this tire', 250, 600, 10, 400, 'kg'), sTm = mk('sl-temp', 'Outside temperature now', -20, 40, 1, 20, '°C'), sTr = mk('sl-tread', 'Tread depth', 1, 8, 0.5, 8, 'mm'), sW = mk('sl-water', 'Standing water on the road', 0, 6, 0.5, 0, 'mm');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sP.set(st.pressure, true); sL.set(st.load, true); sTm.set(st.temp, true); sTr.set(st.tread, true); sW.set(st.water, true); render(); }); row.append(b); };
  preset('p-good', 'Correct pressure', { pressure: 220, load: 400, temp: 20, tread: 8, water: 0 });
  preset('p-low', 'Neglected tire', { pressure: 150, load: 400, temp: 20, tread: 5, water: 0 });
  preset('p-over', 'Over-inflated', { pressure: 320, load: 400, temp: 20, tread: 8, water: 0 });
  preset('p-storm', 'Worn tires in a downpour', { pressure: 180, load: 400, temp: 10, tread: 2, water: 4 });
  preset('p-frost', 'Frosty morning', { pressure: 220, load: 400, temp: -15, tread: 8, water: 0 });
  controls.append(row, sP.el, sL.el, sTm.el, sTr.el, sW.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['now', 'Pressure right now'], ['area', 'Contact patch'], ['wear', 'Wears first'], ['life', 'Tire life vs correct pressure'], ['fuel', 'Fuel use vs correct pressure'], ['hydro', 'Hydroplaning starts at'], ['tread', 'Tread']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'pressure-msg';
  host.append(controls, ro, msg);

  let lastWear = '';
  function render() {
    const now = P.pressureAtTempKpa(st.pressure, st.temp), area = P.patchAreaCm2(st.load, now), prof = P.wearProfile(now), pat = P.wearPattern(now);
    const hs = P.hydroplaneSpeedKmh({ pressureKpa: now, treadMm: st.tread, waterMm: st.water }), ts = P.treadStatus(st.tread);
    const kids = [];
    // contact patch: width fixed at 17 cm for 205 mm tire, length = area / width
    const widthCm = 17, lenCm = area / widthCm, pw = 120, ph = Math.min(150, (lenCm / 20) * 150);
    kids.push(lbl(100, 18, 'Contact patch (from below)', 'middle', 13), el('rect', { x: 100 - pw / 2, y: 160 - ph / 2, width: pw, height: ph, rx: 14, fill: 'var(--text)', 'fill-opacity': 0.85, stroke: 'var(--text)', 'stroke-width': 2 }),
      lbl(100, 255, `${Math.round(area)} cm²`, 'middle', 14), lbl(100, 273, `about ${Math.round(lenCm)} cm long`, 'middle', 11, false));
    // wear bars
    kids.push(lbl(320, 18, 'Wear across the tread', 'middle', 13));
    const names = ['Edge', 'Centre', 'Edge'];
    prof.forEach((v, i) => { const h = Math.min(130, v * 60), x = 250 + i * 50; kids.push(el('rect', { x, y: 170 - h, width: 40, height: h, fill: v > 1.15 ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(x + 20, 170 - h - 5, `${Math.round(v * 100)}%`, 'middle', 12), lbl(x + 20, 188, names[i], 'middle', 11, false)); });
    // pressure bar
    kids.push(lbl(320, 218, `Pressure now ${Math.round(now)} kPa `, 'middle', 12));
    const px0 = 230, pw2 = 180, scale = (k) => px0 + ((k - 100) / 300) * pw2;
    kids.push(el('rect', { x: px0, y: 228, width: pw2, height: 14, fill: 'var(--border)' }), el('rect', { x: scale(200), y: 228, width: scale(240) - scale(200), height: 14, fill: 'var(--good)', 'fill-opacity': 0.6 }), el('rect', { x: scale(now) - 4, y: 222, width: 8, height: 26, fill: 'var(--text)' }), lbl(px0, 262, '100 kPa', 'middle', 10, false), lbl(px0 + pw2, 262, '400 kPa', 'middle', 10, false));
    // hydroplane gauge
    kids.push(lbl(540, 18, 'Hydroplaning speed', 'middle', 13));
    const gx = 505, gy = 40, gh = 230, sMax = 160, yv = (v) => gy + gh - (Math.min(sMax, v) / sMax) * gh;
    kids.push(el('rect', { x: gx, y: gy, width: 70, height: gh, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }));
    if (hs !== null) kids.push(el('rect', { x: gx, y: yv(hs), width: 70, height: gh - (yv(hs) - gy), fill: 'var(--bad)', 'fill-opacity': 0.35 }), el('line', { x1: gx - 8, y1: yv(hs), x2: gx + 78, y2: yv(hs), stroke: 'var(--bad)', 'stroke-width': 4 }), lbl(gx + 35, yv(hs) - 6, `${Math.round(hs)} km/h`, 'middle', 12));
    else kids.push(lbl(gx + 35, gy + gh / 2, 'No standing', 'middle', 11), lbl(gx + 35, gy + gh / 2 + 14, 'water', 'middle', 11));
    for (const v of [0, 50, 100, 150]) kids.push(lbl(gx - 6, yv(v) + 4, `${v} km/h`, 'end', 10, false));
    // tread depth drawing
    kids.push(lbl(320, 298, 'Tread depth', 'middle', 13));
    const td = (st.tread / 8) * 40, ty = 38;
    for (let i = 0; i < 9; i++) kids.push(el('rect', { x: 120 + i * 45, y: 316 + ty - td, width: 30, height: td + 10, fill: 'var(--text)', 'fill-opacity': 0.85 }));
    kids.push(el('rect', { x: 110, y: 326 + ty, width: 410, height: 10, fill: 'var(--text)' }), lbl(320, 406, `${st.tread.toFixed(1)} mm: ${ts.label}`, 'middle', 12));
    if (st.water >= 1) kids.push(el('rect', { x: 110, y: 326 + ty - st.water * 5, width: 410, height: st.water * 5, fill: 'var(--accent)', 'fill-opacity': 0.35 }));
    kids.push(lbl(320, 428, 'Drawings are not to scale.', 'middle', 11, false));
    svg.replaceChildren(...kids);
    $('now').textContent = `${Math.round(now)} kPa`; $('area').textContent = `${Math.round(area)} cm²`; $('wear').textContent = WEAR[pat][0]; $('life').textContent = `${P.lifeAtPressurePct(now)}%`;
    const fp = P.fuelPenaltyPct(now); $('fuel').textContent = `${fp > 0.2 ? '+' : fp < -0.2 ? '−' : ''}${Math.abs(fp).toFixed(1)}%`; $('hydro').textContent = hs === null ? 'No standing water' : `${Math.round(hs)} km/h`; $('tread').textContent = ts.label;
    const bits = [WEAR[pat][1]];
    if (Math.abs(now - st.pressure) > 10) bits.push(`At ${st.temp} °C the pressure is ${Math.round(now)} kPa, not the ${st.pressure} kPa it was set to at 20 °C: the air shrinks and expands, changing the pressure by roughly a third of a percent for every degree Celsius.`);
    if (hs !== null) bits.push(`With ${st.water} mm of water and ${st.tread} mm of tread, this tire starts to ride up on the water at about ${Math.round(hs)} km/h.`);
    const text = bits.join(' ');
    if (msg.textContent !== text) msg.textContent = text;
    if (pat !== lastWear) { lastWear = pat; announce(`Wear pattern: ${WEAR[pat][0].toLowerCase()}`); }
    onUpdate && onUpdate({ ...st, now, area, hydroplane: hs, wear: pat, fuelPenalty: fp });
  }
  for (const [s, k] of [[sP, 'pressure'], [sL, 'load'], [sTm, 'temp'], [sTr, 'tread'], [sW, 'water']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
