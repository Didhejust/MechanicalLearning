// Station 3 rig: leaking air, low-air warning, and spring brakes applying automatically (fail-safe).
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const SCALE = 5; // 1 real second = 5 seconds of truck time
const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);

export function mountSpringRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 430', role: 'img', 'aria-label': 'A truck driving on a road, a spring brake chamber showing the spring held back by air, and a pressure bar with the low-air warning at 60 psi and the zone where the spring brakes apply between 45 and 20 psi.' });
  host.append(svg);
  const st = { tank: 120, loaded: false, leak: 0, engine: true, park: false, v: 20, dist: 0, road: 0, hiss: false };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sL = createSlider({ label: 'Air leak', min: 0, max: 2, step: 0.05, value: 0, unit: 'psi per second', format: (v) => v.toFixed(2) });
  sL.el.id = 'sl-leak';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, t, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.id = id; b.textContent = t; b.addEventListener('click', fn); row.append(b); return b; };
  const bEng = mk('engine', 'Engine running (compressor on)', 'toggle', () => { st.engine = !st.engine; render(); });
  const bPark = mk('park', 'Pull the yellow parking knob', 'toggle', () => {
    if (!st.park) { st.park = true; st.hiss = true; announce('Parking knob pulled. Hiss: air leaves the spring brake chambers.'); }
    else if (P.canReleaseParking(st.tank)) { st.park = false; st.hiss = false; announce('Parking brake released'); }
    else { announce('Not enough air to release the parking brake'); }
    render();
  });
  mk('reset', 'Reset: refill air and start rolling', 'btn secondary', () => { Object.assign(st, { tank: 120, v: 20, dist: 0, park: false, hiss: false }); render(); });
  const animHost = document.createElement('div'); row.append(animHost);
  controls.append(sL.el, row);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['psi', 'Tank air pressure'], ['warn', 'Low-air warning'], ['springs', 'Spring brakes applied'], ['speed', 'Truck speed'], ['state', 'State']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const note = document.createElement('p'); note.style.cssText = 'margin:.3rem 0;font-size:.9rem'; note.textContent = 'Time runs fast: 1 second here is 5 seconds on the truck.';
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'spring-msg';
  host.append(controls, note, ro, msg);

  let lastWarn = null, lastState = '';
  const chamberPsi = () => (st.park ? 0 : st.tank);
  function render() {
    const cp = chamberPsi(), frac = P.springApply(cp), warn = P.lowAirWarning(st.tank), stopped = st.v <= 0.05;
    const kids = [];
    // road + truck
    kids.push(el('rect', { x: 0, y: 112, width: 640, height: 34, fill: 'var(--surface-2)' }), el('line', { x1: 0, y1: 129, x2: 640, y2: 129, stroke: 'var(--text-soft)', 'stroke-width': 3, 'stroke-dasharray': '24 20', 'stroke-dashoffset': -(st.road % 44) }));
    kids.push(el('g', { transform: 'translate(160 100)' }, [
      el('rect', { x: 0, y: -50, width: 170, height: 50, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('path', { d: 'M170 -36h40l16 22v14h-56z', fill: 'var(--accent)', 'fill-opacity': 0.5, stroke: 'var(--text)', 'stroke-width': 3 }),
      el('circle', { cx: 30, cy: 6, r: 12, fill: 'var(--text)' }), el('circle', { cx: 70, cy: 6, r: 12, fill: 'var(--text)' }), el('circle', { cx: 190, cy: 6, r: 12, fill: 'var(--text)' }),
      frac > 0 ? el('path', { d: `M${28 - 16} -10h6M${28 - 16} -4h8`, stroke: 'var(--bad)', 'stroke-width': 3 }) : el('g')]));
    kids.push(lbl(320, 20, stopped ? 'Truck stopped' : `Truck speed ${Math.round(st.v * 3.6)} km/h`, 'middle', 16), lbl(320, 40, frac > 0.05 ? `SPRING BRAKES APPLYING (${Math.round(frac * 100)}%)` : 'Spring brakes released', 'middle', 14));
    // spring chamber
    const cx = 120, cy = 215, compress = 1 - frac; // 1 = spring compressed by air
    const sw = 70 + 70 * (1 - compress);
    const zig = []; const n = 9; for (let i = 0; i <= n; i++) zig.push(`${cx + 30 + (sw * i) / n},${cy + (i % 2 ? -18 : 18)}`);
    kids.push(el('rect', { x: cx, y: cy - 40, width: 170, height: 80, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }),
      el('rect', { x: cx + 4, y: cy - 36, width: 20 + 50 * compress, height: 72, rx: 6, fill: 'var(--return)', 'fill-opacity': Math.min(0.7, cp / 80) }),
      el('polyline', { points: zig.join(' '), fill: 'none', stroke: 'var(--text)', 'stroke-width': 4 }),
      el('line', { x1: cx + 170, y1: cy, x2: cx + 210 + 40 * frac, y2: cy, stroke: 'var(--text)', 'stroke-width': 8, 'stroke-linecap': 'round' }),
      lbl(cx + 85, cy + 62, 'Spring brake chamber', 'middle', 12), lbl(cx + 85, cy + 78, cp > 45 ? 'air holds the spring back (brakes released)' : 'spring pushes the rod (brakes applied)', 'middle', 11, false),
      el('path', { d: `M${cx} ${cy}H${cx - 40}`, stroke: cp > 1 ? 'var(--accent)' : 'var(--text)', 'stroke-width': 7, 'stroke-dasharray': cp > 1 ? '8 6' : '' }), lbl(cx - 40, cy - 12, 'air', 'middle', 11, false));
    if (st.hiss) kids.push(lbl(cx - 70, cy - 28, 'psssshhh…', 'middle', 14));
    // dash lights
    kids.push(el('rect', { x: 400, y: 170, width: 220, height: 90, rx: 10, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(510, 190, 'Dashboard', 'middle', 13),
      el('circle', { cx: 440, cy: 225, r: 14, fill: warn ? 'var(--bad)' : 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(440, 256, warn ? 'LOW AIR + buzzer' : 'Air OK', 'middle', 11),
      el('circle', { cx: 540, cy: 225, r: 14, fill: st.park ? 'var(--warn-bg)' : 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(540, 256, st.park ? 'Parking brake ON' : 'Parking brake off', 'middle', 11));
    // pressure bar
    const X0 = 40, X1 = 600, Y = 345, px = (p) => X0 + (p / 130) * (X1 - X0);
    kids.push(el('rect', { x: px(P.SPRING_FULL), y: Y - 6, width: px(P.SPRING_START) - px(P.SPRING_FULL), height: 40, fill: 'var(--pressure)', 'fill-opacity': 0.35 }),
      el('rect', { x: X0, y: Y, width: px(st.tank) - X0, height: 28, fill: warn ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }),
      el('rect', { x: X0, y: Y, width: X1 - X0, height: 28, fill: 'none', stroke: 'var(--text)', 'stroke-width': 2 }),
      el('line', { x1: px(P.LOW_AIR), y1: Y - 10, x2: px(P.LOW_AIR), y2: Y + 38, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }), lbl(px(P.LOW_AIR), Y - 14, 'Low-air warning 60 psi', 'middle', 11),
      lbl((px(P.SPRING_FULL) + px(P.SPRING_START)) / 2, Y + 56, 'Springs apply (45 to 20 psi)', 'middle', 11), lbl(X0, Y + 56, '0', 'start', 11, false), lbl(X1, Y + 56, '125', 'end', 11, false),
      lbl(320, Y + 80, `Tank pressure ${Math.round(st.tank)} psi`, 'middle', 14));
    svg.replaceChildren(...kids);
    bEng.setAttribute('aria-pressed', String(st.engine)); bPark.setAttribute('aria-pressed', String(st.park)); bPark.textContent = st.park ? 'Push the yellow parking knob in' : 'Pull the yellow parking knob';
    $('psi').textContent = `${Math.round(st.tank)} psi`; $('warn').textContent = warn ? 'LOW AIR' : 'OK'; $('springs').textContent = `${Math.round(frac * 100)}%`; $('speed').textContent = `${Math.round(st.v * 3.6)} km/h`;
    const state = stopped ? 'Stopped' : frac > 0.05 ? 'Springs applying' : warn ? 'Low air: stop safely!' : 'Driving'; $('state').textContent = state;
    const text = st.park ? (st.hiss ? 'You pulled the yellow knob: the air left the spring brake chambers with a hiss, and the big springs clamp the brakes on. Push the knob in to release, but only if the tank has enough air (about 60 psi).' : '') + ''
      : stopped && frac > 0.05 ? 'The truck has been stopped by its own spring brakes after air was lost. Fail-safe means a failure leaves the brakes ON. Find and fix the leak, let the compressor rebuild the air, and only then release the brakes.'
      : frac > 0.05 ? 'Air has dropped so low the springs are overpowering it and applying the brakes. This is not a gentle stop, so the driver should have pulled over at the 60 psi warning.'
      : warn ? 'The low-air warning is on. The driver should stop safely now, before the spring brakes begin to apply around 45 psi.'
      : st.leak > 0 ? 'Air is leaking out of the system. Watch the pressure bar: the compressor is working to keep up.' : 'Air pressure is healthy, so the springs are held back and the brakes are released. Try adding a leak.';
    if (msg.textContent !== text) msg.textContent = text;
    if (lastWarn !== null && lastWarn !== warn) announce(warn ? 'Low air warning' : 'Air pressure OK');
    lastWarn = warn; if (state !== lastState) { lastState = state; if (frac > 0.05 && !stopped) announce('Spring brakes applying'); if (stopped) announce('Truck stopped'); }
    onUpdate && onUpdate({ ...st, frac, warn, stopped });
  }
  sL.el.addEventListener('change', (e) => { st.leak = e.detail.value; render(); });
  const motor = createMotor((dt) => {
    const d = dt * SCALE;
    st.loaded = P.governor(st.loaded, st.tank);
    st.tank = P.stepTank(st.tank, { loaded: st.engine && st.loaded, rpm: 1000, leak: st.leak, dt: d });
    const a = P.springDecel(chamberPsi());
    if (a > 0) st.v = Math.max(0, st.v - a * d); 
    st.dist += st.v * d; st.road += st.v * dt * 18;
    render();
  }, { host: animHost, label: 'simulation' });
  render();
}
