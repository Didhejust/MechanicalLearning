// Station 4 rig: four real-world machines on an accessible tablist, all using physics.js.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const stroke = { stroke: 'var(--text)', 'stroke-width': 3 };
const txt = (x, y, s, o = {}) => el('text', { x, y, 'font-size': 13, 'font-weight': 700, ...o }, [s]);
const rad = (d) => (d * Math.PI) / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function readoutRow(items) {
  const wrap = document.createElement('div'); wrap.className = 'readouts';
  const out = {};
  for (const [k, label] of items) {
    const d = document.createElement('div'); d.className = 'readout';
    d.innerHTML = `<b>–</b><span></span>`; d.querySelector('span').textContent = label;
    out[k] = d.querySelector('b'); wrap.append(d);
  }
  return { wrap, out };
}
function button(text, onClick, { id, pressed } = {}) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = pressed === undefined ? 'btn' : 'toggle'; b.textContent = text;
  if (id) b.id = id;
  if (pressed !== undefined) b.setAttribute('aria-pressed', String(pressed));
  b.addEventListener('click', onClick); return b;
}
function callout() { const p = document.createElement('p'); p.className = 'callout'; p.setAttribute('role', 'status'); return p; }
function svgBox(label, vb) { return el('svg', { viewBox: vb, role: 'img', 'aria-label': label }); }

// ---------------------------------------------------------------- floor jack
function floorJack() {
  const root = document.createElement('div');
  const svg = svgBox('Floor jack: a handle pumps oil from a small piston into a large ram that lifts a car.', '0 0 520 300');
  const D1 = 0.025, D2 = 0.05, LEVER = 10, STROKE_CM = 4, LOAD_KG = 600;
  const a1 = P.areaFromDiameter(D1), a2 = P.areaFromDiameter(D2);
  const ground = el('line', { x1: 0, y1: 270, x2: 520, y2: 270, ...stroke });
  const ram = el('rect', { x: 330, width: 36, ...stroke, fill: 'var(--text-soft)' });
  const ramBody = el('rect', { x: 310, y: 190, width: 76, height: 80, fill: 'var(--oil)', 'fill-opacity': 0.6, ...stroke });
  const car = el('g', {}, [el('rect', { x: 250, y: 0, width: 200, height: 40, rx: 8, fill: 'var(--accent)', ...stroke }), txt(350, 25, `Car (${LOAD_KG} kg on this jack)`, { 'text-anchor': 'middle', fill: 'var(--accent-text)', 'font-size': 12 })]);
  car.querySelector('text').style.fill = 'var(--accent-text)';
  const pumpBody = el('rect', { x: 110, y: 215, width: 30, height: 55, fill: 'var(--oil)', 'fill-opacity': 0.6, ...stroke });
  const plunger = el('rect', { x: 120, width: 10, height: 40, fill: 'var(--text)' });
  const handle = el('line', { x1: 125, y1: 200, x2: 20, y2: 130, stroke: 'var(--text)', 'stroke-width': 9, 'stroke-linecap': 'round' });
  const line = el('path', { d: 'M140 258 H310', stroke: 'var(--pressure)', 'stroke-width': 6, fill: 'none', 'stroke-dasharray': '16 5' });
  const valve = el('circle', { cx: 230, cy: 258, r: 9, fill: 'var(--surface)', ...stroke });
  svg.append(ground, line, pumpBody, ramBody, plunger, ram, car, handle, valve, txt(125, 292, 'Pump piston', { 'text-anchor': 'middle', 'font-size': 12 }), txt(348, 292, 'Ram', { 'text-anchor': 'middle', 'font-size': 12 }), txt(230, 245, 'Release valve', { 'text-anchor': 'middle', 'font-size': 12 }));
  const st = { f: 200, lift: 0, phase: 0, releasing: false, jammed: false };
  const sl = createSlider({ label: 'Push on handle', min: 50, max: 400, step: 10, value: st.f, unit: 'N', valueText: (v) => `${v} newtons` });
  sl.el.id = 'jack-force';
  sl.el.addEventListener('change', (e) => { st.f = e.detail.value; render(); });
  const msg = callout();
  const pumpBtn = button('Pump the handle', () => {
    if (st.phase > 0) return;
    st.phase = 0.001;
    if (!canLift()) { announce('Not enough force to lift the car. Push harder.'); }
  }, { id: 'jack-pump' });
  const relBtn = button('Open release valve', () => { st.releasing = true; announce('Release valve open. The car lowers.'); }, { id: 'jack-release' });
  const ro = readoutRow([['f', 'Force on the ram'], ['p', 'Oil pressure'], ['h', 'Car lifted'], ['d', 'Handle stroke → lift per stroke']]);
  const controls = document.createElement('div'); controls.className = 'controls';
  controls.append(sl.el, pumpBtn, relBtn);
  root.append(svg, controls, ro.wrap, msg);
  const canLift = () => P.nToKgf(P.outputForce(st.f * LEVER, a1, a2)) >= LOAD_KG;
  function render() {
    const fPiston = st.f * LEVER, pa = P.pressure(fPiston, a1), fRam = P.outputForce(fPiston, a1, a2);
    const kg = P.nToKgf(fRam), perStroke = P.outputDistance(STROKE_CM, a1, a2);
    const liftPx = st.lift * 4;
    const topY = 200 - liftPx;
    car.setAttribute('transform', `translate(0 ${topY - 80})`);
    ram.setAttribute('y', topY - 40); ram.setAttribute('height', 240 - topY + 40 - 10);
    ram.setAttribute('y', topY - 40); ram.setAttribute('height', 270 - (topY - 40));
    const swing = Math.sin(st.phase * Math.PI) * 14;
    handle.setAttribute('y2', 130 + swing * -1 + 14); plunger.setAttribute('y', 215 + swing);
    plunger.setAttribute('height', 40);
    ro.out.f.textContent = `${Math.round(fRam).toLocaleString()} N (≈ ${Math.round(kg)} kg)`;
    ro.out.p.textContent = `${P.paToBar(pa).toFixed(0)} bar`;
    ro.out.h.textContent = `${st.lift.toFixed(1)} cm`;
    ro.out.d.textContent = `${STROKE_CM} cm → ${perStroke.toFixed(2)} cm`;
    const t = canLift() ? `Each stroke pushes a little oil into the big ram. The car rises ${perStroke.toFixed(1)} cm per stroke while the handle moves ${STROKE_CM} cm: force is multiplied, distance is traded away.`
      : `Only ≈ ${Math.round(kg)} kg of lifting force, and the car share needs ${LOAD_KG} kg. Push harder on the handle.`;
    if (!st.releasing && msg.textContent !== t) msg.textContent = t;
    if (st.releasing) msg.textContent = 'Release valve open: oil flows back to the reservoir and the car lowers.';
  }
  return { root, render, tick(dt, reduced) {
    if (st.phase > 0) {
      st.phase += dt / 0.5 * (reduced ? 4 : 1);
      if (st.phase >= 1) { st.phase = 0; if (canLift() && !st.releasing) st.lift = Math.min(30, st.lift + P.outputDistance(STROKE_CM, a1, a2)); }
    }
    if (st.releasing) { st.lift = Math.max(0, st.lift - 6 * dt * (reduced ? 1 : 1)); if (st.lift === 0) st.releasing = false; }
    render();
  } };
}

// ---------------------------------------------------------------- car brakes
function carBrakes() {
  const root = document.createElement('div');
  const svg = svgBox('Car brakes: the pedal pushes the master cylinder, brake lines carry pressure to a caliper at each of four wheels.', '0 0 560 300');
  const MASTER_D = 0.022, PEDAL_RATIO = 4, CAL_A = 19.2e-4, PMAX = 55e5;
  const am = P.areaFromDiameter(MASTER_D);
  const pedal = el('rect', { x: 20, y: 80, width: 22, height: 90, rx: 4, fill: 'var(--text-soft)', ...stroke });
  const rod = el('rect', { x: 46, y: 118, height: 14, fill: 'var(--text)' });
  const master = el('rect', { x: 100, y: 105, width: 80, height: 40, fill: 'var(--oil)', 'fill-opacity': 0.7, ...stroke });
  const mpiston = el('rect', { y: 105, width: 8, height: 40, fill: 'var(--text)' });
  const bus = el('path', { d: 'M180 125 H500 M232 125 V172 M312 125 V172 M392 125 V172 M472 125 V172', fill: 'none', 'stroke-width': 6, 'stroke-dasharray': '16 5' });
  svg.append(bus, master, mpiston, rod, pedal, txt(22, 60, 'Brake pedal', { 'font-size': 12 }), txt(140, 95, 'Master cylinder', { 'text-anchor': 'middle', 'font-size': 12 }));
  const wheels = ['Front left', 'Front right', 'Rear left', 'Rear right'].map((name, i) => {
    const x = 232 + i * 80;
    const padL = el('rect', { y: 187, width: 8, height: 40 }), padR = el('rect', { y: 187, width: 8, height: 40 });
    const g = el('g', {}, [el('circle', { cx: x, cy: 207, r: 24, fill: 'var(--surface-2)', ...stroke }), el('circle', { cx: x, cy: 207, r: 6, fill: 'var(--text)' }), padL, padR, txt(x, 255, name, { 'text-anchor': 'middle', 'font-size': 11 })]);
    svg.append(g); return { x, padL, padR };
  });
  const bubbles = [0, 1, 2].map((i) => el('circle', { cx: 240 + i * 90, cy: 125, r: 6, fill: 'var(--surface)', ...{ stroke: 'var(--text)', 'stroke-width': 2 }, visibility: 'hidden' }));
  svg.append(...bubbles);
  const st = { f: 200, air: false };
  const sl = createSlider({ label: 'Foot force on pedal', min: 20, max: 400, step: 10, value: st.f, unit: 'N', valueText: (v) => `${v} newtons` });
  sl.el.id = 'brake-force';
  sl.el.addEventListener('change', (e) => { st.f = e.detail.value; render(); });
  const airBtn = button('Air bubble in the lines', () => {
    st.air = !st.air; airBtn.setAttribute('aria-pressed', String(st.air)); render();
    announce(st.air ? 'Air in the lines. The pedal feels spongy.' : 'Air bled out. The pedal feels firm.');
  }, { id: 'brake-air', pressed: false });
  const ro = readoutRow([['p', 'Line pressure'], ['c', 'Clamp force at each wheel'], ['t', 'Pedal travel']]);
  const msg = callout();
  const controls = document.createElement('div'); controls.className = 'controls'; controls.append(sl.el, airBtn);
  root.append(svg, controls, ro.wrap, msg);
  function render() {
    const fm = st.f * PEDAL_RATIO, pa = Math.min(PMAX, P.pressure(fm, am));
    const clamp_ = pa * CAL_A, frac = pa / PMAX;
    const travel = 30 + frac * 25 + (st.air ? 20 + frac * 55 : 0);
    const color = `color-mix(in srgb, var(--pressure) ${Math.round(frac * 100)}%, var(--return))`;
    bus.setAttribute('stroke', color);
    pedal.setAttribute('transform', `translate(${travel * 0.35 - 10} 0)`);
    rod.setAttribute('x', 46 + travel * 0.35 - 10); rod.setAttribute('width', 54 - travel * 0.35 + 10 + 0);
    mpiston.setAttribute('x', 100 + travel * 0.4);
    for (const w of wheels) {
      const gap = 6 + 14 * (1 - frac);
      w.padL.setAttribute('x', w.x - 24 - gap - 8); w.padR.setAttribute('x', w.x + 24 + gap);
      for (const p of [w.padL, w.padR]) { p.setAttribute('fill', color); p.setAttribute('stroke', 'var(--text)'); }
    }
    bubbles.forEach((b) => b.setAttribute('visibility', st.air ? 'visible' : 'hidden'));
    ro.out.p.textContent = `${P.paToBar(pa).toFixed(0)} bar`;
    ro.out.c.textContent = `${Math.round(clamp_).toLocaleString()} N`;
    ro.out.t.textContent = `${travel.toFixed(0)} mm${st.air ? ' (spongy)' : ''}`;
    msg.textContent = st.air ? 'Air in the lines: air compresses (remember Station 1), so the pedal sinks much further before the brakes bite. Bleeding the brakes removes the air.'
      : 'One foot, four wheels: the master cylinder sends the same pressure down every line, and each caliper piston turns it into a strong clamp on the disc.';
  }
  render();
  return { root, render, tick() {} };
}

// ---------------------------------------------------------------- excavator
function excavator() {
  const root = document.createElement('div');
  const svg = svgBox('Excavator arm with boom, stick and bucket, each moved by a hydraulic cylinder.', '0 0 560 340');
  const BASE = { x: 130, y: 250 };
  const L = [150, 110, 50];
  const limits = { boom: [15, 75], stick: [30, 140], bucket: [20, 120] };
  const RATE = { boom: 22, stick: 30, bucket: 45 };
  const st = { boom: 40, stick: 80, bucket: 70, lev: { boom: 0, stick: 0, bucket: 0 } };
  const ground = el('line', { x1: 0, y1: 300, x2: 560, y2: 300, ...stroke });
  const track = el('rect', { x: 50, y: 270, width: 160, height: 30, rx: 14, fill: 'var(--text-soft)', ...stroke });
  const cab = el('rect', { x: 70, y: 225, width: 70, height: 45, rx: 6, fill: 'var(--accent)', ...stroke });
  const mk = (w, c) => el('line', { 'stroke-width': w, 'stroke-linecap': 'round', stroke: c });
  const boom = mk(16, 'var(--text)'), stick = mk(12, 'var(--text)'), bucket = mk(14, 'var(--accent)');
  const cyl = ['boom', 'stick', 'bucket'].map(() => ({ barrel: mk(10, 'var(--oil)'), rod: mk(5, 'var(--text-soft)') }));
  svg.append(ground, track, cab, ...cyl.flatMap((c) => [c.barrel, c.rod]), boom, stick, bucket);
  for (const c of cyl) { c.barrel.setAttribute('stroke-opacity', 0.9); }
  const joints = [BASE].map(() => 0);
  const pt = (p, ang, len) => ({ x: p.x + len * Math.cos(rad(ang)), y: p.y - len * Math.sin(rad(ang)) });
  const along = (a, b, f, off = 0) => { const dx = b.x - a.x, dy = b.y - a.y, n = Math.hypot(dx, dy) || 1; return { x: a.x + dx * f + (dy / n) * off, y: a.y + dy * f - (dx / n) * off }; };
  const seg = (ln, a, b) => { ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y); ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y); };
  const sliders = {}, ro = readoutRow([['boom', 'Boom flow share'], ['stick', 'Stick flow share'], ['bucket', 'Bucket flow share'], ['reach', 'Bucket tip reach']]);
  const controls = document.createElement('div'); controls.className = 'controls';
  for (const [k, name] of [['boom', 'Boom lever (down ↔ up)'], ['stick', 'Stick lever (in ↔ out)'], ['bucket', 'Bucket lever (curl ↔ dump)']]) {
    const s = createSlider({ label: name, min: -1, max: 1, step: 0.25, value: 0, format: (v) => (v === 0 ? 'center' : (v > 0 ? '+' : '') + v), valueText: (v) => (v === 0 ? 'centered, stopped' : `${Math.abs(v) * 100} percent ${v > 0 ? 'positive' : 'negative'} direction`) });
    s.el.id = 'ex-' + k; s.el.addEventListener('change', (e) => { st.lev[k] = e.detail.value; });
    sliders[k] = s; controls.append(s.el);
  }
  controls.append(button('Center all levers', () => { for (const k in sliders) { sliders[k].set(0); } }, {}));
  const msg = callout();
  root.append(svg, controls, ro.wrap, msg);
  let lastLimit = '';
  function render(share = { boom: 0, stick: 0, bucket: 0 }, limitHit = '') {
    const a1 = st.boom, a2 = a1 - st.stick, a3 = a2 - st.bucket;
    const E = pt(BASE, a1, L[0]), W = pt(E, a2, L[1]), T = pt(W, a3, L[2]);
    seg(boom, BASE, E); seg(stick, E, W); seg(bucket, W, T);
    const c1a = { x: BASE.x - 25, y: BASE.y + 25 }, c1b = along(BASE, E, 0.4, -22);
    const c2a = along(BASE, E, 0.85, -26), c2b = along(E, W, 0.25, -14);
    const c3a = along(E, W, 0.75, -14), c3b = along(W, T, 0.4, -14);
    [[c1a, c1b], [c2a, c2b], [c3a, c3b]].forEach(([a, b], i) => { const m = along(a, b, 0.55); seg(cyl[i].barrel, a, m); seg(cyl[i].rod, m, b); });
    ro.out.boom.textContent = Math.round(share.boom * 100) + '%'; ro.out.stick.textContent = Math.round(share.stick * 100) + '%'; ro.out.bucket.textContent = Math.round(share.bucket * 100) + '%';
    ro.out.reach.textContent = `${((T.x - BASE.x) / 100).toFixed(1)} m`;
    const text = limitHit ? `The ${limitHit} cylinder is at the end of its stroke, so it stops.` : 'One pump feeds all three cylinders. Move more than one lever and they share the pump\'s flow, so each one moves slower.';
    if (msg.textContent !== text) msg.textContent = text;
    if (limitHit !== lastLimit) { lastLimit = limitHit; if (limitHit) announce(`${limitHit} at its limit.`); }
  }
  render();
  return { root, render: () => render(), tick(dt, reduced) {
    const D = Math.abs(st.lev.boom) + Math.abs(st.lev.stick) + Math.abs(st.lev.bucket);
    const share = {}; let limitHit = '';
    for (const k of ['boom', 'stick', 'bucket']) {
      const demand = Math.abs(st.lev[k]);
      share[k] = D > 0 ? demand / Math.max(1, D) : 0;
      if (!demand) continue;
      const sign = Math.sign(st.lev[k]);
      const next = st[k] + sign * (k === 'boom' ? 1 : -1) * RATE[k] * share[k] * dt * 1;
      const [lo, hi] = limits[k]; const c = clamp(next, lo, hi);
      if (c !== next) limitHit = k;
      st[k] = c;
    }
    render(share, limitHit);
  } };
}

// ---------------------------------------------------------------- dump truck
function dumpTruck() {
  const root = document.createElement('div');
  const svg = svgBox('Dump truck bed raised by a three-stage telescoping hydraulic cylinder.', '0 -90 560 390');
  const PIV = { x: 460, y: 215 }, BED_L = 300, PUMP_LPM = 60, RELIEF = 250e5;
  const STAGES = [{ d: 0.16, to: 17 }, { d: 0.12, to: 33 }, { d: 0.09, to: 50 }].map((s) => ({ ...s, a: P.areaFromDiameter(s.d) }));
  const st = { load: 6, ang: 0, dir: 0 };
  const ground = el('line', { x1: 0, y1: 270, x2: 560, y2: 270, ...stroke });
  const chassis = el('rect', { x: 60, y: 215, width: 410, height: 20, fill: 'var(--text-soft)', ...stroke });
  const cab = el('path', { d: 'M60 215 V160 H120 L140 185 V215 Z', fill: 'var(--accent)', ...stroke });
  const wheels = [110, 360, 420].map((x) => el('circle', { cx: x, cy: 250, r: 22, fill: 'var(--text)' }));
  const bed = el('g'); 
  const bedBox = el('path', { d: `M${-BED_L} -75 V0 H0 V-60 Z`, fill: 'var(--surface-2)', ...stroke });
  const material = el('path', { fill: 'var(--oil)', 'fill-opacity': 0.8 });
  bed.append(material, bedBox);
  const cylParts = [18, 12, 7].map((w) => el('line', { 'stroke-width': w, 'stroke-linecap': 'round', stroke: 'var(--text)' }));
  cylParts.forEach((c, i) => c.setAttribute('stroke', ['var(--text)', 'var(--text-soft)', 'var(--oil)'][i]));
  const base = { x: 260, y: 215 };
  svg.append(ground, chassis, cab, ...wheels, ...cylParts, bed, el('circle', { cx: PIV.x, cy: PIV.y, r: 7, fill: 'var(--surface)', ...stroke }));
  const sl = createSlider({ label: 'Load in the bed', min: 0, max: 16, step: 1, value: st.load, unit: 't', valueText: (v) => `${v} tonnes` });
  sl.el.id = 'dump-load'; sl.el.addEventListener('change', (e) => { st.load = e.detail.value; });
  const group = document.createElement('div'); group.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap'; group.setAttribute('role', 'group'); group.setAttribute('aria-label', 'Bed control');
  const btns = {};
  for (const [id, name, d] of [['raise', 'Raise bed', 1], ['hold', 'Hold', 0], ['lower', 'Lower bed', -1]]) {
    btns[id] = button(name, () => { st.dir = d; Object.entries(btns).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === id))); announce(name + '.'); }, { id: 'dump-' + id, pressed: id === 'hold' });
    group.append(btns[id]);
  }
  const ro = readoutRow([['p', 'Cylinder pressure'], ['s', 'Telescoping stage'], ['a', 'Bed angle'], ['r', 'Relief valve']]);
  const msg = callout();
  const controls = document.createElement('div'); controls.className = 'controls'; controls.append(sl.el, group);
  root.append(svg, controls, ro.wrap, msg);
  let lastRelief = false;
  function stageAt(a) { return Math.max(0, STAGES.findIndex((s) => a < s.to)) ; }
  function calc() {
    const stage = a_ => (a_ >= 50 ? 2 : stageAt(a_));
    const idx = stage(st.ang), A = STAGES[idx].a;
    const k = 1.2 + 0.6 * Math.sin(rad(st.ang));
    const force = st.load * 1000 * P.G * k;
    const sp = P.systemPressure({ loadForceN: force, pistonAreaM2: A, reliefSettingPa: RELIEF });
    return { idx, A, force, ...sp };
  }
  function render() {
    const c = calc(); const th = st.ang;
    bed.setAttribute('transform', `translate(${PIV.x} ${PIV.y}) rotate(${th})`);
    const h = 60 * st.load / 16;
    material.setAttribute('d', `M-290 0 V${-Math.max(2, h)} H-10 V0 Z`); material.setAttribute('visibility', st.load ? 'visible' : 'hidden');
    const attach = { x: PIV.x - 190 * Math.cos(rad(th)), y: PIV.y - 190 * Math.sin(rad(th)) };
    const len = Math.hypot(attach.x - base.x, attach.y - base.y);
    [0.5, 0.75, 1].forEach((f, i) => { const e = { x: base.x + (attach.x - base.x) * f, y: base.y + (attach.y - base.y) * f }; cylParts[i].setAttribute('x1', base.x); cylParts[i].setAttribute('y1', base.y); cylParts[i].setAttribute('x2', e.x); cylParts[i].setAttribute('y2', e.y); });
    const bar = P.paToBar(c.pressurePa);
    ro.out.p.textContent = `${bar.toFixed(0)} bar`;
    ro.out.s.textContent = `${c.idx + 1} of 3`; ro.out.a.textContent = `${th.toFixed(0)}°`;
    ro.out.r.textContent = c.reliefOpen ? 'OPEN' : 'closed';
    let text = 'A telescoping cylinder has nested stages. The widest stage extends first, with low pressure and slow speed. The narrow top stage finishes the lift, so it needs much higher pressure for the same load.';
    if (c.reliefOpen && st.dir > 0) text = 'Relief valve open – bed too heavy. The pump oil is dumping back to the tank, so the bed stops rising. Reduce the load.';
    msg.textContent = text;
    return c;
  }
  render();
  return { root, render, tick(dt) {
    const c = calc();
    if (st.dir > 0 && !c.reliefOpen) st.ang = Math.min(50, st.ang + 8 * (STAGES[0].a / c.A) * dt);
    if (st.dir < 0) st.ang = Math.max(0, st.ang - 12 * dt);
    const after = render();
    const open = after.reliefOpen && st.dir > 0;
    if (open && !lastRelief) announce('Relief valve open – bed too heavy.');
    lastRelief = open;
  } };
}

// ---------------------------------------------------------------- tabs
export function mountJobSite(host) {
  host.classList.add('rig');
  const tabs = [
    { id: 'jack', label: 'Floor jack', make: floorJack },
    { id: 'brakes', label: 'Car brakes', make: carBrakes },
    { id: 'excavator', label: 'Excavator arm', make: excavator },
    { id: 'dump', label: 'Dump truck', make: dumpTruck },
  ];
  const list = document.createElement('div'); list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', 'Machines');
  list.style.cssText = 'display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.8rem';
  host.append(list);
  let current = 0;
  const sims = tabs.map((t, i) => {
    const sim = t.make();
    const tab = document.createElement('button');
    tab.type = 'button'; tab.className = 'toggle'; tab.id = 'tab-' + t.id; tab.textContent = t.label;
    tab.setAttribute('role', 'tab'); tab.setAttribute('aria-controls', 'panel-' + t.id);
    tab.addEventListener('click', () => select(i, false));
    list.append(tab);
    const panel = document.createElement('div');
    panel.id = 'panel-' + t.id; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0; panel.append(sim.root); host.append(panel);
    return { ...sim, tab, panel };
  });
  function select(i, focus) {
    current = i;
    sims.forEach((s, n) => { const on = n === i; s.tab.setAttribute('aria-selected', String(on)); s.tab.setAttribute('aria-pressed', String(on)); s.tab.tabIndex = on ? 0 : -1; s.panel.hidden = !on; });
    sims[i].render();
    if (focus) sims[i].tab.focus();
  }
  list.addEventListener('keydown', (e) => {
    const map = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault(); select((map[e.key] + tabs.length) % tabs.length, true);
  });
  select(0, false);
  const motor = createMotor((dt) => sims[current].tick(dt, motor.reduced), { host, label: 'animation' });
}
