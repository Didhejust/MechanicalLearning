// Station 3 rig: the cabin side. Blower, evaporator, heater core, blend door and mode doors, plus the fogging windshield.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const FOG = { clear: ['Clear', 'The glass is warmer than the dew point of the cabin air, so no water condenses on it.'], misting: ['Misting up', 'The glass is right at the dew point. A little more moisture or a little more cold and it will fog.'], fogged: ['FOGGED', 'The glass is colder than the dew point of the cabin air, so water vapour condenses on it as fog.'] };
export function mountClimateRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 360', role: 'img', 'aria-label': 'Left: the air path from the intake through the blower, the evaporator, the blend door and heater core to the outlets. Right: a side view of the car cabin with the windshield, which fogs up when its glass is colder than the dew point of the cabin air.' });
  host.append(svg);
  const st = { outside: 3, rh: 85, dial: 50, mode: 'feet', ac: false, recirc: true, blower: 3, people: 2, coolant: 90 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const presets = document.createElement('div'); presets.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, v) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, v); syncAll(); render(); }); presets.append(b); };
  preset('p-wet', 'Cold, wet morning', { outside: 3, rh: 85, dial: 50, mode: 'feet', ac: false, recirc: true, blower: 3, people: 2, coolant: 90 });
  preset('p-hot', 'Hot summer day', { outside: 35, rh: 50, dial: 0, mode: 'face', ac: true, recirc: true, blower: 4, people: 2, coolant: 90 });
  preset('p-cold-engine', 'Cold engine start', { outside: -5, rh: 70, dial: 100, mode: 'feet', ac: false, recirc: false, blower: 3, people: 1, coolant: 25 });
  const mkS = (id, label, min, max, step, key, unit, fmt) => { const s = createSlider({ label, min, max, step, value: st[key], unit, format: fmt }); s.el.id = id; s.el.addEventListener('change', (e) => { st[key] = e.detail.value; render(); }); return s; };
  const sOut = mkS('sl-outside', 'Outside temperature', -10, 40, 1, 'outside', '°C'), sRh = mkS('sl-rh', 'Outside humidity', 30, 100, 5, 'rh', '%'), sDial = mkS('sl-dial', 'Temperature dial (cold to hot)', 0, 100, 5, 'dial', '%');
  const sBl = mkS('sl-blower', 'Blower speed', 1, 5, 1, 'blower', ''), sPeople = mkS('sl-people', 'People in the car', 1, 4, 1, 'people', ''), sCool = mkS('sl-coolant', 'Engine coolant temperature (warm-up)', 20, 95, 5, 'coolant', '°C');
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Air direction'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const l0 = document.createElement('span'); l0.textContent = 'Air to:'; l0.style.fontWeight = 600; grp.append(l0);
  const mb = {}; for (const [k, v] of Object.entries(P.MODES)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'md-' + k; b.textContent = v; b.addEventListener('click', () => { st.mode = k; render(); }); mb[k] = b; grp.append(b); }
  const tg = document.createElement('div'); tg.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const bAc = document.createElement('button'); bAc.type = 'button'; bAc.className = 'toggle'; bAc.id = 'ac'; bAc.textContent = 'A/C on'; bAc.addEventListener('click', () => { st.ac = !st.ac; render(); });
  const bRec = document.createElement('button'); bRec.type = 'button'; bRec.className = 'toggle'; bRec.id = 'recirc'; bRec.textContent = 'Recirculate cabin air'; bRec.addEventListener('click', () => { st.recirc = !st.recirc; render(); });
  tg.append(bAc, bRec);
  controls.append(presets, sOut.el, sRh.el, sDial.el, grp, tg, sBl.el, sPeople.el, sCool.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['vent', 'Air from the vents'], ['cabin', 'Cabin temperature'], ['glass', 'Windshield glass'], ['dew', 'Dew point of cabin air'], ['rh', 'Cabin humidity'], ['fog', 'Windshield']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'climate-msg';
  host.append(controls, ro, msg);
  const sliders = { outside: sOut, rh: sRh, dial: sDial, blower: sBl, people: sPeople, coolant: sCool };
  function syncAll() { for (const [k, s] of Object.entries(sliders)) s.set(st[k], true); }

  const tempColor = (t) => (t > 38 ? 'var(--bad)' : t > 24 ? 'var(--pressure)' : t > 12 ? 'var(--warn-bg)' : 'var(--return)');
  let lastFog = '';
  function render() {
    const r = P.climate({ outsideC: st.outside, outsideRH: st.rh, dial: st.dial / 100, mode: st.mode, acOn: st.ac, recirc: st.recirc, blower: st.blower, occupants: st.people, coolantC: st.coolant }), kids = [];
    const box = (x, y, w, h, name, sub, fill) => [el('rect', { x, y, width: w, height: h, rx: 8, fill: fill || 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x + w / 2, y + h / 2 - (sub ? 2 : -4), name, 'middle', 12), ...(sub ? [lbl(x + w / 2, y + h / 2 + 13, sub, 'middle', 11, false)] : [])];
    const air = (d, color) => el('path', { d, fill: 'none', stroke: color, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.85 });
    kids.push(lbl(150, 18, 'Air path', 'middle', 13), ...box(10, 40, 70, 54, 'Intake', st.recirc ? 'recirculate' : 'fresh air'), ...box(100, 40, 60, 54, 'Blower', `speed ${st.blower}`), ...box(180, 40, 80, 54, 'Evaporator', st.ac ? 'A/C on: cold' : 'A/C off', st.ac ? 'var(--return)' : 'var(--surface-2)'), ...box(180, 150, 80, 54, 'Heater core', `coolant ${st.coolant} °C`, st.coolant > 60 ? 'var(--pressure)' : 'var(--surface-2)'));
    kids.push(air('M80 67 H100', tempColor(st.outside)), air('M160 67 H180', tempColor(st.outside)), air('M260 67 H290', tempColor(r.coldC)));
    const flap = -35 + (st.dial / 100) * 70; // blend door angle
    kids.push(el('g', { transform: `translate(290 110) rotate(${flap})` }, [el('rect', { x: -4, y: -42, width: 8, height: 84, rx: 3, fill: 'var(--text)' })]), lbl(318, 108, 'blend door', 'start', 11, false),
      el('path', { d: 'M290 67 V150 H260', fill: 'none', stroke: tempColor(r.coldC), 'stroke-width': 7, opacity: st.dial / 100 > 0.01 ? 0.7 : 0.2 }), air('M260 177 H320', tempColor(r.hotC)));
    kids.push(...box(330, 70, 60, 100, 'Mix', `${Math.round(r.ventC)} °C`, 'var(--surface)'), lbl(360, 190, 'mode door → ' + P.MODES[st.mode].split(' ')[0].toLowerCase(), 'middle', 11, false));
    // cabin side view
    const cx = 410, cy = 40;
    kids.push(el('path', { d: `M${cx} ${cy + 250} L${cx} ${cy + 130} L${cx + 40} ${cy + 80} L${cx + 120} ${cy + 80} L${cx + 220} ${cy + 130} L${cx + 220} ${cy + 250} Z`, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('path', { d: `M${cx + 6} ${cy + 124} L${cx + 42} ${cy + 86} L${cx + 112} ${cy + 86} L${cx + 190} ${cy + 124} Z`, fill: r.fog === 'clear' ? 'var(--surface)' : 'var(--text-soft)', 'fill-opacity': r.fog === 'clear' ? 1 : r.fog === 'misting' ? 0.35 : 0.8, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(cx + 110, cy + 74, `Windshield: ${FOG[r.fog][0]}`, 'middle', 12),
      lbl(cx + 110, cy + 160, `${Math.round(r.cabinC)} °C inside`, 'middle', 16), lbl(cx + 110, cy + 182, `${st.people} ${st.people > 1 ? 'people' : 'person'}`, 'middle', 11, false), lbl(cx + 110, cy + 275, `Outside ${st.outside} °C, ${st.rh}% humidity`, 'middle', 12, false));
    if (r.fog !== 'clear') for (let i = 0; i < (r.fog === 'fogged' ? 24 : 9); i++) kids.push(el('circle', { cx: cx + 30 + ((i * 53) % 140), cy: cy + 95 + ((i * 29) % 26), r: 3, fill: 'var(--text)', 'fill-opacity': 0.5 }));
    svg.replaceChildren(...kids);
    Object.entries(mb).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.mode))); bAc.setAttribute('aria-pressed', String(st.ac)); bRec.setAttribute('aria-pressed', String(st.recirc));
    $('vent').textContent = `${Math.round(r.ventC)} °C`; $('cabin').textContent = `${Math.round(r.cabinC)} °C`; $('glass').textContent = `${r.glassC.toFixed(1)} °C`; $('dew').textContent = `${r.dewC.toFixed(1)} °C`; $('rh').textContent = `${Math.round(r.rh)}%`; $('fog').textContent = FOG[r.fog][0];
    const tips = [];
    if (r.fog !== 'clear') tips.push(`${FOG[r.fog][1]} The glass is ${r.glassC.toFixed(1)} °C and the dew point is ${r.dewC.toFixed(1)} °C. To clear it: use defrost mode, turn the A/C on to dry the air, use fresh air instead of recirculation, and add heat.`);
    else tips.push(`${FOG[r.fog][1]} The glass is ${r.glassC.toFixed(1)} °C against a dew point of ${r.dewC.toFixed(1)} °C.`);
    if (st.coolant < 60 && st.dial > 30) tips.push('The engine is still cold, so the heater core cannot heat the air yet.');
    if (st.ac && st.dial > 60) tips.push('The A/C is cooling and drying the air, then the heater core warms it again. This is the standard way to demist.');
    const text = tips.join(' '); if (msg.textContent !== text) msg.textContent = text;
    if (r.fog !== lastFog) { lastFog = r.fog; announce(`Windshield ${FOG[r.fog][0]}`); }
    onUpdate && onUpdate({ ...st, ...r });
  }
  render();
}
