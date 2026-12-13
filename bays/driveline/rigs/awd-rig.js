// Station 3 rig: FWD / RWD / 4WD / AWD power flow, with driveline binding for part-time 4WD.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const NAMES = { fwd: 'Front-wheel drive (FWD)', rwd: 'Rear-wheel drive (RWD)', '4wd': 'Part-time 4WD (center locked)', awd: 'All-wheel drive (AWD)' };
const DESC = {
  fwd: 'Only the front wheels get power. Compact and efficient, and the weight of the engine sits over the driven wheels.',
  rwd: 'Only the rear wheels get power, which suits heavy loads, trucks and sports cars.',
  '4wd': 'A transfer case locks the front and rear driveshafts together so they are forced to turn at the same speed. Torque goes to whichever axle has grip, not an even split. It is built for slippery or rough ground.',
  awd: 'A center differential or clutch lets the front and rear axles turn at different speeds and sends more torque to the axle that has grip.',
};
export function mountAwdRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 400', role: 'img', 'aria-label': 'A car seen from above showing how engine power flows to the front and rear axles for the chosen drivetrain, with a gauge for driveline wind-up.' });
  host.append(svg);
  const st = { layout: 'rwd', surface: 'pavement', radius: 12, iceFront: false };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mkGroup = (label, items, key, idp) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center'; const sp = document.createElement('span'); sp.textContent = label + ':'; sp.style.fontWeight = 600; g.append(sp); const btn = {}; for (const [k, t] of items) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = idp + k; b.textContent = t; b.addEventListener('click', () => { st[key] = k; render(); }); btn[k] = b; g.append(b); } return { g, btn }; };
  const lay = mkGroup('Drivetrain', [['fwd', 'FWD'], ['rwd', 'RWD'], ['4wd', '4WD'], ['awd', 'AWD']], 'layout', 'lay-');
  const sf = mkGroup('Road surface', Object.entries(P.SURFACES).map(([k, v]) => [k, v.label]), 'surface', 'sf-');
  const sR = createSlider({ label: 'Turn radius', min: 5, max: 60, step: 1, value: st.radius, unit: 'm' });
  sR.el.id = 'sl-radius';
  const bIce = document.createElement('button'); bIce.type = 'button'; bIce.className = 'toggle'; bIce.id = 'ice-front'; bIce.textContent = 'Ice under the front wheels';
  bIce.addEventListener('click', () => { st.iceFront = !st.iceFront; render(); });
  controls.append(lay.g, sf.g, sR.el, bIce);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['split', 'Power split (idealised, front / rear)'], ['mismatch', 'Front axle travels farther by'], ['bind', 'Driveline wind-up'], ['driven', 'Driven wheels']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'awd-msg';
  host.append(controls, ro, msg);

  let lastBind = '';
  function render() {
    const grip = P.SURFACES[st.surface].grip, fg = st.iceFront ? 0.1 : grip, rg = grip;
    const [f, r] = P.torqueSplit(st.layout, { frontGrip: fg, rearGrip: rg });
    const mm = P.axleMismatchPct(st.radius), lvl = P.bindLevel(st.layout, mm, grip), bs = P.bindState(lvl);
    const cx = 215, top = 70, bot = 290;
    const kids = [lbl(cx + 40, 24, NAMES[st.layout], 'middle', 15)];
    kids.push(el('rect', { x: cx - 50, y: top - 30, width: 100, height: bot - top + 80, rx: 18, fill: 'var(--accent)', 'fill-opacity': 0.18, stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: cx - 30, y: top - 20, width: 60, height: 50, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(cx, top + 10, 'Engine', 'middle', 12));
    const wheel = (x, y, driven, iced) => [el('rect', { x: x - 11, y: y - 30, width: 22, height: 60, rx: 5, fill: driven ? 'var(--accent)' : 'var(--text)', 'fill-opacity': driven ? 0.9 : 0.45, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x + (x < cx ? -16 : 16), y + 4, driven ? 'driven' : 'not driven', x < cx ? 'end' : 'start', 11, false), ...(iced ? [lbl(x, y - 38, 'ICE', 'middle', 11)] : [])];
    kids.push(...wheel(cx - 62, top + 20, f > 0, st.iceFront), ...wheel(cx + 62, top + 20, f > 0, st.iceFront), ...wheel(cx - 62, bot - 20, r > 0, false), ...wheel(cx + 62, bot - 20, r > 0, false));
    // power flow arrows
    const flowW = (share) => Math.max(0, 4 + share * 12) * (share > 0 ? 1 : 0);
    if (f > 0) kids.push(el('path', { d: `M${cx - 62} ${top + 20}H${cx + 62}`, stroke: 'var(--pressure)', 'stroke-width': flowW(f), fill: 'none', 'stroke-linecap': 'round' }), lbl(cx, top + 8, `${Math.round(f * 100)}%`, 'middle', 12));
    if (r > 0) kids.push(el('path', { d: `M${cx - 62} ${bot - 20}H${cx + 62}`, stroke: 'var(--pressure)', 'stroke-width': flowW(r), fill: 'none', 'stroke-linecap': 'round' }), lbl(cx + 34, bot - 26, `${Math.round(r * 100)}%`, 'middle', 12));
    if (r > 0) kids.push(el('path', { d: `M${cx} ${top + 30}V${bot - 20}`, stroke: 'var(--pressure)', 'stroke-width': flowW(r), fill: 'none', 'stroke-dasharray': '10 6' }), lbl(cx + 10, (top + bot) / 2, 'driveshaft', 'start', 11, false));
    if (st.layout === '4wd' || st.layout === 'awd') kids.push(el('rect', { x: cx - 24, y: (top + bot) / 2 - 14, width: 48, height: 28, rx: 6, fill: st.layout === '4wd' ? 'var(--warn-bg)' : 'var(--good)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(cx, (top + bot) / 2 + 4, st.layout === '4wd' ? 'locked' : 'center', 'middle', 11));
    // wind-up gauge
    const gx = 380, gw = 230, gy = 120;
    kids.push(lbl(gx + gw / 2, gy - 28, 'Driveline wind-up', 'middle', 14), el('rect', { x: gx, y: gy, width: gw, height: 24, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }),
      el('rect', { x: gx, y: gy, width: Math.min(1, lvl / 3) * gw, height: 24, fill: bs === 'binding' ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }),
      el('line', { x1: gx + gw / 3, y1: gy - 6, x2: gx + gw / 3, y2: gy + 30, stroke: 'var(--text)', 'stroke-dasharray': '3 3', 'stroke-width': 2 }), el('line', { x1: gx + 2 * gw / 3, y1: gy - 6, x2: gx + 2 * gw / 3, y2: gy + 30, stroke: 'var(--text)', 'stroke-dasharray': '3 3', 'stroke-width': 2 }),
      lbl(gx, gy + 46, 'fine', 'start', 11, false), lbl(gx + gw / 2, gy + 46, 'noticeable', 'middle', 11, false), lbl(gx + gw, gy + 46, 'BINDING', 'end', 11),
      lbl(gx + gw / 2, gy + 80, st.layout === '4wd' ? (bs === 'binding' ? 'Tires cannot slip enough: the driveline winds up and hops' : bs === 'noticeable' ? 'Some wind-up, tires chirp or skip' : 'Slippery ground lets the tires slip: no problem') : 'Only part-time 4WD can bind', 'middle', 12, false));
    svg.replaceChildren(...kids);
    Object.entries(lay.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.layout))); Object.entries(sf.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.surface)));
    bIce.setAttribute('aria-pressed', String(st.iceFront)); bIce.hidden = st.layout === 'fwd' || st.layout === 'rwd' ? false : false;
    $('split').textContent = `${Math.round(f * 100)}% / ${Math.round(r * 100)}%`; $('mismatch').textContent = `${mm.toFixed(1)}%`; $('bind').textContent = st.layout === '4wd' ? { fine: 'Fine', noticeable: 'Noticeable', binding: 'BINDING' }[bs] : 'None possible'; $('driven').textContent = `${P.drivenWheels(st.layout)} of 4`;
    const base = DESC[st.layout];
    const extra = st.iceFront ? (st.layout === 'awd' ? ' With ice under the front wheels, the AWD sends most of the torque to the rear, where there is grip.' : st.layout === 'fwd' ? ' With ice under the driven front wheels there is almost no traction, so the car will struggle to move.' : st.layout === '4wd' ? ' The locked center still shares power equally, so the icy front wheels waste half of it, but the rear wheels still pull.' : ' The rear wheels are driven, so the ice under the front wheels does not stop the car from pulling.') : '';
    const bind = st.layout === '4wd' && bs !== 'fine' ? ` In a ${st.radius} m turn the front axle travels ${mm.toFixed(1)}% farther than the rear, but a locked center forces them to turn together. On ${P.SURFACES[st.surface].label.toLowerCase()} the tires cannot slip enough, so the driveline binds.` : '';
    const text = base + extra + bind; if (msg.textContent !== text) msg.textContent = text;
    if (bs !== lastBind) { lastBind = bs; if (bs === 'binding') announce('Driveline binding'); }
    onUpdate && onUpdate({ ...st, f, r, mm, lvl, bs });
  }
  sR.el.addEventListener('change', (e) => { st.radius = e.detail.value; render(); });
  render();
}
