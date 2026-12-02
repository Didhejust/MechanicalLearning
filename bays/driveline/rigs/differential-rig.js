// Station 2 rig: differential cutaway, cornering wheel speeds, and the one-wheel-on-ice problem.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const RAD = Math.PI / 180, SPEED = 10, TIRE_R = 0.33, ICE = 50, GRIP = 600;
const TYPE_LABEL = { open: 'Open differential', lsd: 'Limited-slip', locker: 'Locker' };
export function mountDifferentialRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 490', role: 'group', 'aria-label': 'Left: a car seen from above turning left, with the speed of each rear wheel. Right: a cutaway of the differential showing the pinion, ring gear, carrier, spider gears and two side gears, and bars for the torque each wheel can use.' });
  host.append(svg);
  const st = { radius: 12, type: 'open', scen: 'turn', torque: 400, ang: { c: 0, s: 0, l: 0, r: 0 } };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mkGroup = (label, items, key, idp) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center'; const sp = document.createElement('span'); sp.textContent = label + ':'; sp.style.fontWeight = 600; g.append(sp); const btn = {}; for (const [k, t] of items) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = idp + k; b.textContent = t; b.addEventListener('click', () => { st[key] = k; render(); }); btn[k] = b; g.append(b); } return { g, btn }; };
  const scen = mkGroup('Scenario', [['turn', 'Cornering'], ['ice', 'One wheel on ice']], 'scen', 'sc-');
  const type = mkGroup('Differential', [['open', 'Open'], ['lsd', 'Limited-slip'], ['locker', 'Locker']], 'type', 'dt-');
  const sR = createSlider({ label: 'Turn radius', min: 4, max: 100, step: 1, value: st.radius, unit: 'm', valueText: (v) => `${v} metres, ${v >= 100 ? 'almost straight' : 'turning left'}` });
  const sT = createSlider({ label: 'Engine torque to the axle', min: 100, max: 600, step: 25, value: st.torque, unit: 'N·m' });
  sR.el.id = 'sl-radius'; sT.el.id = 'sl-torque';
  const animHost = document.createElement('div');
  controls.append(scen.g, type.g, sR.el, sT.el, animHost);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['left', 'Left wheel speed'], ['right', 'Right wheel speed'], ['carrier', 'Carrier (average)'], ['spider', 'Spider gear spin'], ['tl', 'Left wheel torque'], ['tr', 'Right wheel torque'], ['go', 'Result'], ['scrub', 'Tire scrub']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'diff-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  const hint = document.createElement('p'); hint.style.cssText = 'margin:.3rem 0;font-size:.9rem'; hint.textContent = 'Click or tab to a part of the differential in the diagram to learn about it.';
  host.append(controls, ro, msg, hint, panelEl);

  const rpmOf = (v) => P.wheelRpmFromSpeed(v * 3.6, TIRE_R);
  function calc() {
    if (st.scen === 'turn') {
      const s = P.wheelSpeeds({ speedMs: SPEED, turnRadiusM: st.radius >= 100 ? Infinity : st.radius, turn: 'left' });
      const lw = rpmOf(s.left), rw = rpmOf(s.right), car = P.diffCarrierSpeed(lw, rw), spi = P.spiderSpeed(lw, rw);
      const scrub = P.scrubPct(st.type, s.left, s.right);
      const t = P.driveTorques({ type: st.type, inputTorque: st.torque, tractionL: GRIP, tractionR: GRIP });
      let ll = lw, rr = rw, sp = spi;
      if (st.type === 'locker') { ll = rr = car; sp = 0; }                     // locked wheels share one speed
      else if (st.type === 'lsd') { ll = car + (lw - car) * 0.75; rr = car + (rw - car) * 0.75; sp = P.spiderSpeed(ll, rr); }
      return { left: ll, right: rr, carrier: car, spider: sp, tl: t.left, tr: t.right, total: t.total, go: true, scrub };
    }
    const t = P.driveTorques({ type: st.type, inputTorque: st.torque, tractionL: ICE, tractionR: GRIP }), mv = P.moves(t.total), car = 100, ratios = P.iceWheelRatios({ type: st.type, moving: mv });
    const ll = car * ratios.fast, rr = car * ratios.slow, sp = P.spiderSpeed(ll, rr);
    const l = st.type === 'open' && !mv ? ll : car, r = st.type === 'open' && !mv ? rr : car;
    return { left: l, right: r, carrier: P.diffCarrierSpeed(l, r), spider: P.spiderSpeed(l, r), tl: t.left, tr: t.right, total: t.total, go: mv, scrub: 0 };
  }
  let c = calc(), lastKey = '';
  function draw() {
    const kids = [];
    // ----- car from above (left panel)
    if (st.scen === 'turn') {
      const bend = Math.min(110, 480 / Math.max(4, st.radius)); // tighter turn = more curve in the drawing
      kids.push(lbl(150, 22, 'Turning left (seen from above)', 'middle', 13),
        el('path', { d: `M95 70 Q${95 - bend} 200 95 340`, fill: 'none', stroke: 'var(--text-soft)', 'stroke-width': 3, 'stroke-dasharray': '6 5' }));
    }
    const carX = 150, carY = 200;
    kids.push(el('rect', { x: carX - 45, y: carY - 90, width: 90, height: 190, rx: 16, fill: 'var(--accent)', 'fill-opacity': 0.25, stroke: 'var(--text)', 'stroke-width': 3 }));
    const wheel = (x, y, name, rpm, driven) => [el('rect', { x: x - 10, y: y - 28, width: 20, height: 56, rx: 5, fill: 'var(--text)', 'fill-opacity': driven ? 1 : 0.5 }), lbl(x, y + 46, name, 'middle', 11), lbl(x, y + 60, `${Math.round(rpm)} rpm`, 'middle', 11, false)];
    kids.push(...wheel(carX - 56, carY - 50, 'Front L', 0, false).slice(0, 1), ...wheel(carX + 56, carY - 50, 'Front R', 0, false).slice(0, 1));
    kids.push(...wheel(carX - 56, carY + 60, 'Rear left', c.left, true), ...wheel(carX + 56, carY + 60, 'Rear right', c.right, true));
    kids.push(lbl(carX, carY + 10, 'Rear-drive car', 'middle', 11));
    if (st.scen === 'ice') kids.push(el('rect', { x: carX - 90, y: carY + 30, width: 54, height: 100, fill: 'var(--return)', 'fill-opacity': 0.35, stroke: 'var(--text)', 'stroke-dasharray': '4 3' }), lbl(carX - 63, carY + 150, 'ICE', 'middle', 12));
    // ----- differential cutaway (right panel)
    const cx = 470, cy = 180, a = st.ang;
    const pinion = el('g', {}, [el('rect', { x: cx - 10, y: 40, width: 20, height: 56, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: cx - 16, y: 96, width: 32, height: 16, fill: 'var(--accent)', 'fill-opacity': 0.6, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(cx + 24, 62, 'Pinion', 'start', 11), lbl(cx, 32, 'from driveshaft', 'middle', 11, false)]);
    const ring = el('g', { transform: `rotate(${a.c} ${cx} ${cy})` }, [el('circle', { cx, cy, r: 92, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), ...Array.from({ length: 24 }, (_, i) => el('line', { x1: cx + 92 * Math.cos(i * 15 * RAD), y1: cy + 92 * Math.sin(i * 15 * RAD), x2: cx + 100 * Math.cos(i * 15 * RAD), y2: cy + 100 * Math.sin(i * 15 * RAD), stroke: 'var(--text)', 'stroke-width': 4 })), lbl(cx, cy - 98 - 6, '', 'middle', 1)]);
    const carrier = el('g', { transform: `rotate(${a.c} ${cx} ${cy})` }, [el('circle', { cx, cy, r: 62, fill: 'var(--surface)', stroke: 'var(--text)', 'stroke-width': 4 })]);
    const spiderG = (ang) => el('g', { transform: `rotate(${a.c} ${cx} ${cy})` }, [0, 90].map((k) => { const px = cx + 36 * Math.sin((k) * RAD), py = cy - 36 * Math.cos(k * RAD); return el('g', { transform: `rotate(${a.s} ${px} ${py})` }, [el('circle', { cx: px, cy: py, r: 16, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 3 }), el('line', { x1: px - 12, y1: py, x2: px + 12, y2: py, stroke: 'var(--text)', 'stroke-width': 2 }), el('circle', { cx: px, cy: py, r: 2, fill: 'var(--text)' })]); }));
    const spiders = spiderG();
    const side = el('g', {}, [el('rect', { x: cx - 120, y: cy - 14, width: 58, height: 28, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('rect', { x: cx + 62, y: cy - 14, width: 58, height: 28, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('line', { x1: cx - 160, y1: cy, x2: cx - 120, y2: cy, stroke: 'var(--text)', 'stroke-width': 8 }), el('line', { x1: cx + 120, y1: cy, x2: cx + 160, y2: cy, stroke: 'var(--text)', 'stroke-width': 8 }),
      lbl(cx - 91, cy - 22, 'Side gear', 'middle', 10, false), lbl(cx + 91, cy - 22, 'Side gear', 'middle', 10, false)]);
    const carrierLbl = lbl(cx, cy + 124, 'Carrier + spider gears inside the ring gear', 'middle', 11, false);
    kids.push(ring, carrier, spiders, side, pinion, carrierLbl, lbl(cx - 125, cy + 30, 'To left wheel', 'middle', 10, false), lbl(cx + 125, cy + 30, 'To right wheel', 'middle', 10, false));
    // torque bars
    const bx = 330, bw = 280, by = 372, scale = bw / 600;
    const bar = (y, name, v, cap) => [lbl(bx, y - 4, `${name}: ${Math.round(v)} N·m`, 'start', 12), el('rect', { x: bx, y, width: bw, height: 16, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x: bx, y, width: Math.max(0, v) * scale, height: 16, fill: 'var(--accent)', 'fill-opacity': 0.85 }), ...(cap < 600 ? [el('line', { x1: bx + cap * scale, y1: y - 4, x2: bx + cap * scale, y2: y + 20, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-dasharray': '3 2' }), lbl(bx + cap * scale + 4, y + 30, `grip limit ${cap}`, 'start', 10, false)] : [])];
    kids.push(...bar(by - 30 + 4, 'Left wheel torque', c.tl, st.scen === 'ice' ? ICE : GRIP), ...bar(by + 24, 'Right wheel torque', c.tr, GRIP));
    kids.push(lbl(470, by + 84, st.scen === 'ice' ? (c.go ? '✓ The car pulls away' : '✗ STUCK: the icy wheel spins, the other has torque but gets none') : (st.type === 'locker' && c.scrub > 5 ? 'Locked wheels must scrub the tires in the turn' : 'Each wheel turns at the speed it needs'), 'middle', 12));
    svg.replaceChildren(...kids);
    panel.bind(pinion, 'pinion'); panel.bind(ring, 'ring'); panel.bind(carrier, 'carrier'); panel.bind(spiders, 'spider'); panel.bind(side, 'side');
  }
  function render() {
    c = calc(); draw();
    Object.entries(type.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.type))); Object.entries(scen.btn).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.scen)));
    sR.el.hidden = st.scen !== 'turn'; sT.el.hidden = false;
    $('left').textContent = `${c.left.toFixed(0)} rpm`; $('right').textContent = `${c.right.toFixed(0)} rpm`; $('carrier').textContent = `${c.carrier.toFixed(0)} rpm`; $('spider').textContent = `${Math.abs(c.spider).toFixed(0)} rpm`;
    $('tl').textContent = `${Math.round(c.tl)} N·m`; $('tr').textContent = `${Math.round(c.tr)} N·m`; $('go').textContent = st.scen === 'ice' ? (c.go ? 'Moves' : 'STUCK') : 'Turning'; $('scrub').textContent = `${c.scrub.toFixed(0)}%`;
    const text = st.scen === 'turn'
      ? (st.type === 'locker' ? 'The locker forces both wheels to the same speed, but in a turn the outer wheel needs to travel farther than the inner wheel. The tires have to scrub on the road, which is hard on the tires and makes the car resist turning on pavement.'
        : st.type === 'lsd' ? 'The limited-slip differential lets the wheels differ, but resists it a little. Normal driving still works well.'
        : 'The outer wheel turns faster than the inner wheel. The carrier turns at their average, and the spider gears spin to allow the difference.')
      : st.type === 'open' ? 'With an open differential both wheels get the same torque, and the icy wheel can hold almost none. So the icy wheel spins (twice the carrier speed) while the wheel with grip gets almost no torque. The car is stuck.'
      : st.type === 'lsd' ? 'The limited-slip differential resists the speed difference, so the wheel with grip can deliver up to about three times the torque of the icy wheel. The car pulls away.'
      : 'The locker forces both wheels to turn together, so the wheel with grip gets nearly all the torque. The car pulls away.';
    const key = `${st.scen}-${st.type}`; if (msg.textContent !== text) msg.textContent = text;
    if (key !== lastKey) { lastKey = key; announce(`${TYPE_LABEL[st.type]}, ${st.scen === 'ice' ? 'one wheel on ice' : 'cornering'}`); }
    onUpdate && onUpdate({ ...st, ...c });
  }
  for (const [s, k] of [[sR, 'radius'], [sT, 'torque']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  const motor = createMotor((dt) => { st.ang.c += c.carrier * 0.15 * dt * 6; st.ang.s += c.spider * 0.15 * dt * 6; draw(); }, { host: animHost, label: 'animation' });
  if (motor.reduced) motor.pause();
  render();
}
