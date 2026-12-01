// Station 3 rig (tabs): rack-and-pinion geometry, and power assist (manual / hydraulic / electric).
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const readouts = (items) => { const d = document.createElement('div'); d.className = 'readouts'; d.innerHTML = items.map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join(''); return { root: d, set: (k, v) => { d.querySelector('#ro-' + k).textContent = v; } }; };
const callout = (id) => { const p = document.createElement('p'); p.className = 'callout'; p.id = id; p.setAttribute('role', 'status'); return p; };
const setText = (n, t) => { if (n.textContent !== t) n.textContent = t; };
const WHEELBASE = 2.7, ARM = 110;

function rackPanel(onUpdate) {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': 'Top view of rack-and-pinion steering. The steering wheel turns a small pinion gear, which slides a toothed rack sideways. Tie rods push and pull the front wheels so they turn.' });
  const st = { hw: 0, ratio: 16 };
  const sH = createSlider({ label: 'Steering wheel angle', min: -540, max: 540, step: 10, value: 0, unit: '°', valueText: (v) => (v === 0 ? 'straight ahead' : `${Math.abs(v)} degrees to the ${v < 0 ? 'left' : 'right'}`) });
  const sR = createSlider({ label: 'Steering ratio (quick ↔ slow)', min: 10, max: 22, step: 0.5, value: st.ratio, format: (v) => v.toFixed(1) + ' : 1', valueText: (v) => `${v.toFixed(1)} to 1` });
  sH.el.id = 'sl-hw'; sR.el.id = 'sl-ratio';
  const ro = readouts([['road', 'Road wheel angle'], ['rack', 'Rack moves'], ['radius', 'Turning radius (2.7 m wheelbase)'], ['l2l', 'Steering wheel turns lock to lock']]);
  const msg = callout('rack-msg');
  root.append(svg, sH.el, sR.el, ro.root, msg);
  function render() {
    const road = P.roadWheelFromHandwheel(st.hw, st.ratio), rack = (road * Math.PI / 180) * ARM, vis = Math.max(-1, Math.min(1, road / 35));
    const rackX = 320 + rack * 1.1, rad = P.turningRadiusM(WHEELBASE, road);
    const wheel = (cx) => el('g', { transform: `translate(${cx} 230) rotate(${-road})` }, [el('rect', { x: -12, y: -42, width: 24, height: 84, rx: 6, fill: 'var(--text)' })]);
    const kids = [
      el('g', { transform: `translate(320 60) rotate(${st.hw})` }, [el('circle', { r: 36, fill: 'none', stroke: 'var(--text)', 'stroke-width': 6 }), el('line', { x1: -36, y1: 0, x2: 36, y2: 0, stroke: 'var(--text)', 'stroke-width': 5 }), el('line', { x1: 0, y1: 0, x2: 0, y2: 36, stroke: 'var(--text)', 'stroke-width': 5 }), el('circle', { r: 6, fill: 'var(--accent)' }), el('rect', { x: -4, y: -42, width: 8, height: 12, fill: 'var(--accent)' })]),
      lbl(320, 14, 'Steering wheel', 'middle', 12), el('line', { x1: 320, y1: 96, x2: 320, y2: 150, stroke: 'var(--text)', 'stroke-width': 8 }), lbl(350, 130, 'Steering column', 'start', 11, false),
      el('circle', { cx: 320, cy: 160, r: 14, fill: 'var(--accent)', 'fill-opacity': 0.7, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(290, 158, 'Pinion', 'end', 12),
      el('rect', { x: rackX - 130, y: 168, width: 260, height: 22, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(rackX, 206, 'Rack', 'middle', 12),
      ...Array.from({ length: 14 }, (_, i) => el('line', { x1: rackX - 120 + i * 18, y1: 168, x2: rackX - 120 + i * 18, y2: 176, stroke: 'var(--text)', 'stroke-width': 2 })),
      el('line', { x1: rackX - 130, y1: 180, x2: 130, y2: 215, stroke: 'var(--text)', 'stroke-width': 5, 'stroke-linecap': 'round' }), el('line', { x1: rackX + 130, y1: 180, x2: 510, y2: 215, stroke: 'var(--text)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
      lbl(165, 234, 'Tie rod', 'middle', 11, false), lbl(475, 234, 'Tie rod', 'middle', 11, false),
      wheel(120), wheel(520), lbl(120, 290, 'Left wheel', 'middle', 12), lbl(520, 290, 'Right wheel', 'middle', 12),
    ];
    svg.replaceChildren(...kids);
    ro.set('road', `${road.toFixed(1)}°`); ro.set('rack', `${rack.toFixed(0)} mm`); ro.set('radius', rad === Infinity ? 'Straight' : `${rad.toFixed(1)} m`); ro.set('l2l', `${P.turnsLockToLock(st.ratio).toFixed(1)} turns`);
    setText(msg, `At a ratio of ${st.ratio.toFixed(1)}:1, turning the steering wheel ${Math.abs(st.hw)}° turns the road wheels ${Math.abs(road).toFixed(1)}°. A lower ratio is quicker (sporty, needs fewer turns), a higher ratio is slower but lighter and calmer. This car needs ${P.turnsLockToLock(st.ratio).toFixed(1)} turns lock to lock.`);
    onUpdate && onUpdate({ ...st, road, rack, rad });
  }
  sH.el.addEventListener('change', (e) => { st.hw = e.detail.value; render(); });
  sR.el.addEventListener('change', (e) => { st.ratio = e.detail.value; render(); });
  return { root, render };
}

function assistPanel() {
  const root = document.createElement('div');
  const svg = el('svg', { viewBox: '0 0 640 260', role: 'img', 'aria-label': 'Power steering layout showing the steering wheel, rack, and either a belt-driven hydraulic pump with hoses or an electric motor, plus a bar showing how much effort it takes to turn the wheel.' });
  const st = { type: 'hydraulic', speed: 0, power: true };
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Steering type'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.5rem';
  const tb = {};
  for (const [k, t] of [['manual', 'Manual'], ['hydraulic', 'Hydraulic assist'], ['electric', 'Electric assist']]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'as-' + k; b.textContent = t; b.addEventListener('click', () => { st.type = k; render(); }); tb[k] = b; grp.append(b); }
  const sS = createSlider({ label: 'Vehicle speed', min: 0, max: 130, step: 5, value: 0, unit: 'km/h' });
  sS.el.id = 'sl-speed';
  const bPow = document.createElement('button'); bPow.type = 'button'; bPow.className = 'toggle'; bPow.id = 'power';
  bPow.addEventListener('click', () => { st.power = !st.power; render(); });
  const ro = readouts([['effort', 'Effort at the steering wheel'], ['assist', 'Help from the assist'], ['vs', 'Compared with manual']]);
  const msg = callout('assist-msg');
  const link = document.createElement('p'); link.innerHTML = 'Hydraulic power steering is a small open-center hydraulic circuit like the one in <a href="../../hydraulics/stations/03-the-circuit.html">Hydraulics, station 3</a>.';
  root.append(grp, svg, sS.el, bPow, ro.root, msg, link);
  let lastMsg = '';
  function render() {
    const eff = P.steeringEffortNm({ type: st.type, speedKmh: st.speed, powerOn: st.power }), man = P.manualEffortNm(st.speed), frac = P.assistFraction({ type: st.type, speedKmh: st.speed, powerOn: st.power });
    const label = st.type === 'hydraulic' ? 'Engine running' : st.type === 'electric' ? 'Battery and motor OK' : 'No power needed';
    bPow.textContent = label; bPow.setAttribute('aria-pressed', String(st.power)); bPow.hidden = st.type === 'manual';
    Object.entries(tb).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.type)));
    const kids = [el('circle', { cx: 80, cy: 60, r: 34, fill: 'none', stroke: 'var(--text)', 'stroke-width': 6 }), lbl(80, 112, 'Steering wheel', 'middle', 12), el('line', { x1: 110, y1: 80, x2: 200, y2: 150, stroke: 'var(--text)', 'stroke-width': 8 }),
      el('rect', { x: 200, y: 140, width: 260, height: 24, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(330, 182, 'Steering rack', 'middle', 12)];
    if (st.type === 'hydraulic') kids.push(el('rect', { x: 480, y: 40, width: 120, height: 50, rx: 8, fill: st.power ? 'var(--good)' : 'var(--surface)', 'fill-opacity': st.power ? 0.5 : 1, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': st.power ? '' : '5 4' }), lbl(540, 70, 'Pump (belt drive)', 'middle', 12),
      el('path', { d: 'M480 70H400V140M520 90V150H460', stroke: st.power ? 'var(--pressure)' : 'var(--text-soft)', 'stroke-width': 5, fill: 'none', 'stroke-dasharray': st.power ? '8 5' : '3 6' }), lbl(540, 112, st.power ? 'engine is turning the pump' : 'engine off: no pressure', 'middle', 11, false));
    if (st.type === 'electric') kids.push(el('rect', { x: 230, y: 70, width: 90, height: 44, rx: 8, fill: st.power ? 'var(--good)' : 'var(--surface)', 'fill-opacity': st.power ? 0.5 : 1, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': st.power ? '' : '5 4' }), lbl(275, 98, 'Electric motor', 'middle', 12), el('line', { x1: 275, y1: 114, x2: 275, y2: 140, stroke: 'var(--text)', 'stroke-width': 6 }),
      lbl(480, 70, 'Computer sets the help', 'start', 12), lbl(480, 88, 'from vehicle speed', 'start', 12, false));
    const bx = 40, bw = 540, by = 215;
    kids.push(lbl(bx, by - 8, 'Effort to turn the steering wheel (N·m)', 'start', 12), el('rect', { x: bx, y: by, width: bw, height: 20, fill: 'var(--surface-2)', stroke: 'var(--text)' }), el('rect', { x: bx, y: by, width: bw * eff / 12, height: 20, fill: eff > 6 ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }), lbl(bx + bw * eff / 12 + 6, by + 15, `${eff.toFixed(1)}`, 'start', 13));
    svg.replaceChildren(...kids);
    ro.set('effort', `${eff.toFixed(1)} N·m`); ro.set('assist', `${Math.round(frac * 100)}%`); ro.set('vs', frac > 0 ? `${(man / eff).toFixed(1)}× lighter` : 'same');
    const text = st.type === 'manual' ? 'No assist: all the effort comes from your arms. It is heaviest when parked, because the tires grip and scrub on the road.'
      : !st.power ? `${st.type === 'hydraulic' ? 'The engine is off, so the pump is not turning and there is no hydraulic pressure.' : 'The assist motor has no power.'} The steering still works because the wheel is connected to the rack, but it is as heavy as a manual system. This is why steering gets very heavy if the engine stalls.`
      : st.type === 'hydraulic' ? 'The engine-driven pump sends pressure to one side of a piston on the rack, so the fluid does most of the pushing. Help is strong when parking.'
      : 'An electric motor adds torque. The computer reduces the help as speed rises, so the steering feels light for parking and steadier on the highway.';
    if (text !== lastMsg) { lastMsg = text; msg.textContent = text; }
  }
  sS.el.addEventListener('change', (e) => { st.speed = e.detail.value; render(); });
  return { root, render };
}

export function mountSteeringRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const panels = { rack: rackPanel(onUpdate), assist: assistPanel() };
  mountTabs(host, { label: 'Steering demos', tabs: [
    { id: 'rack', label: 'Rack and pinion', root: panels.rack.root, onShow: () => panels.rack.render() },
    { id: 'assist', label: 'Power assist', root: panels.assist.root, onShow: () => panels.assist.render() },
  ] });
}
