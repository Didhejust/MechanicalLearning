// Station 3 rig (two tabs): automatic emergency braking against a driver's reaction, and stability control comparing steering with yaw.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const MU = { dry: 1.0, wet: 0.7, snow: 0.3, ice: 0.1 }, BAL = { under: ['Understeer-prone car', 0.02], neutral: ['Neutral car', 0.0], over: ['Oversteer-prone car', -0.012] };
export function mountAssistRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  let ready = false;
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'img', 'aria-label': 'For the selected tab: a road seen from above with the car, the car ahead and the points where the driver and the automatic braking would start to brake, or bars comparing the turn the driver asks for with the turn the car makes.' });
  host.append(svg);
  const st = { tab: 'aeb', speed: 90, gap: 55, ahead: 0, react: 1.5, weather: 'clear', dirty: false, aeb: true, espSpeed: 80, steer: 6, surface: 'dry', bal: 'under', esc: true };
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const tog = (id, text, on) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = text; b.addEventListener('click', on); return b; };
  const group = (name, items, key, pre, after) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.3rem 0'; const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l); const btns = {}; for (const [k, v] of Object.entries(items)) { const b = tog(`${pre}-${k}`, v, () => { st[key] = k; after(); }); btns[k] = b; g.append(b); } return { g, btns }; };
  const mkRoot = (...els) => { const d = document.createElement('div'); d.append(...els); return d; };
  // AEB controls
  const sV = mk('sl-speed', 'Your speed', 30, 130, 5, 90, 'km/h'), sG = mk('sl-gap', 'Gap to the car ahead', 15, 120, 5, 55, 'm'), sA = mk('sl-ahead', 'Speed of the car ahead (0 = stopped)', 0, 80, 5, 0, 'km/h'), sR = mk('sl-react', 'Driver reaction time', 0.7, 2.5, 0.1, 1.5, 's', (v) => v.toFixed(1));
  const gW = group('Weather', { clear: 'Clear', rain: 'Rain', fog: 'Fog' }, 'weather', 'wx', () => render()), dirtyBtn = tog('dirty', 'Dirty sensor or windshield', () => { st.dirty = !st.dirty; render(); }), aebBtn = tog('aeb', 'Automatic emergency braking on', () => { st.aeb = !st.aeb; render(); });
  const rowA = document.createElement('div'); rowA.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem';
  const pre = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { speed: 90, gap: 55, ahead: 0, react: 1.5, weather: 'clear', dirty: false, aeb: true }, vals); sV.set(st.speed, true); sG.set(st.gap, true); sA.set(st.ahead, true); sR.set(st.react, true); render(); }); rowA.append(b); };
  pre('p-city', 'Stopped traffic ahead', { speed: 50, gap: 30 }); pre('p-fast', 'Fast approach, fog', { speed: 120, gap: 70, weather: 'fog' }); pre('p-late', 'Distracted driver', { speed: 70, gap: 40, react: 2.2 }); pre('p-dirty', 'Fog and a dirty sensor', { speed: 120, gap: 70, weather: 'fog', dirty: true });
  const aebRoot = mkRoot(rowA, sV.el, sG.el, sA.el, sR.el, gW.g, dirtyBtn, aebBtn);
  // ESC controls
  const sS = mk('sl-espspeed', 'Speed', 20, 140, 5, 80, 'km/h'), sT = mk('sl-steer', 'Steering angle at the wheels', 1, 15, 0.5, 6, '°', (v) => v.toFixed(1));
  const gSf = group('Road', { dry: 'Dry', wet: 'Wet', snow: 'Snow', ice: 'Ice' }, 'surface', 'sf', () => render()), gB = group('Car', Object.fromEntries(Object.entries(BAL).map(([k, v]) => [k, v[0]])), 'bal', 'bl', () => render()), escBtn = tog('esc', 'Stability control (ESC) on', () => { st.esc = !st.esc; render(); });
  const rowE = document.createElement('div'); rowE.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem';
  const pre2 = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, { espSpeed: 80, steer: 6, surface: 'dry', bal: 'under', esc: true }, vals); sS.set(st.espSpeed, true); sT.set(st.steer, true); render(); }); rowE.append(b); };
  pre2('p-ok', 'Gentle bend, dry', { espSpeed: 50, steer: 3 }); pre2('p-push', 'Pushing wide on a wet bend', { espSpeed: 80, steer: 8, surface: 'wet' }); pre2('p-snap', 'Tail swinging out', { espSpeed: 80, steer: 2, bal: 'over' }); pre2('p-ice', 'Icy bend', { espSpeed: 60, steer: 6, surface: 'ice' });
  const escRoot = mkRoot(rowE, sS.el, sT.el, gSf.g, gB.g, escBtn);
  mountTabs(host, { label: 'Safety systems', tabs: [{ id: 'aeb', label: 'Automatic emergency braking', root: aebRoot }, { id: 'esc', label: 'Stability control', root: escRoot }], onChange: (i, id) => { st.tab = id; if (ready) render(); } });
  const ro = document.createElement('div'); ro.className = 'readouts'; const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'assist-msg'; host.append(ro, msg);
  const setRo = (rows) => { ro.innerHTML = rows.map(([k, n, v]) => `<div class="readout"><b id="ro-${k}">${v}</b><span>${n}</span></div>`).join(''); };
  let lastKey = '';
  function renderAeb() {
    const o = { speedKmh: st.speed, gapM: st.gap, targetKmh: st.ahead, reactionS: st.react, detection: st.weather, lensDirty: st.dirty }, withA = P.collisionRun({ ...o, aeb: st.aeb }), without = P.collisionRun({ ...o, aeb: false }), closing = P.kmhToMs(st.speed - st.ahead), range = P.DETECTION_M[st.weather] * (st.dirty ? 0.5 : 1);
    const kids = [lbl(320, 18, 'The road from above', 'middle', 13)], X0 = 40, X1 = 600, scale = (m) => X0 + ((st.gap - m) / st.gap) * (X1 - X0 - 30);
    kids.push(el('rect', { x: X0 - 10, y: 70, width: X1 - X0 + 20, height: 60, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('line', { x1: X0, y1: 100, x2: X1, y2: 100, stroke: 'var(--text-soft)', 'stroke-dasharray': '14 10', 'stroke-width': 2 }), el('rect', { x: X0, y: 82, width: 40, height: 36, rx: 6, fill: 'var(--accent)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(X0 + 20, 105, 'You', 'middle', 10), el('rect', { x: X1 - 30, y: 82, width: 40, height: 36, rx: 6, fill: 'var(--oil)', stroke: 'var(--text)', 'stroke-width': 2 }), lbl(X1 - 10, 105, st.ahead ? `${st.ahead}` : 'stopped', 'middle', 9));
    const driverGap = Math.max(0, st.gap - P.kmhToMs(st.speed) * st.react), aebGap = Math.min(range, closing * P.AEB_TTC_S);
    kids.push(el('line', { x1: scale(driverGap), y1: 60, x2: scale(driverGap), y2: 140, stroke: 'var(--bad)', 'stroke-width': 4 }), lbl(scale(driverGap), 56, 'driver brakes', 'middle', 11, true, 'var(--bad)'));
    if (st.aeb) kids.push(el('line', { x1: scale(aebGap), y1: 60, x2: scale(aebGap), y2: 140, stroke: 'var(--good)', 'stroke-width': 4 }), lbl(scale(aebGap), 154, aebGap < st.gap ? 'AEB trigger point' : 'AEB sees it at once', 'middle', 11, true, 'var(--good)'));
    kids.push(lbl(320, 190, `Sensor range ${Math.round(range)} m (${st.weather}${st.dirty ? ', dirty' : ''}). Gap ${st.gap} m. Time to collision ${P.ttcS(st.gap, closing) === Infinity ? '–' : P.ttcS(st.gap, closing).toFixed(1)} s`, 'middle', 12, false));
    const bar = (x, label, r, c) => { const v = r.collision ? r.impactKmh : 0; kids.push(el('rect', { x, y: 290 - Math.max(2, v * 0.4), width: 60, height: Math.max(2, v * 0.4), fill: r.collision ? c : 'var(--good)', 'fill-opacity': 0.85, stroke: 'var(--text)' }), lbl(x + 30, 306, label, 'middle', 11), lbl(x + 30, 290 - Math.max(2, v * 0.4) - 6, r.collision ? `${Math.round(v)} km/h` : 'no crash', 'middle', 12)); };
    kids.push(lbl(150, 218, 'Impact speed', 'middle', 13)); bar(80, 'Driver only', without, 'var(--bad)'); bar(180, st.aeb ? 'With AEB' : 'AEB off', withA, 'var(--oil)');
    svg.replaceChildren(...kids);
    dirtyBtn.setAttribute('aria-pressed', String(st.dirty)); aebBtn.setAttribute('aria-pressed', String(st.aeb)); for (const [k, b] of Object.entries(gW.btns)) b.setAttribute('aria-pressed', String(k === st.weather));
    setRo([['ttc', 'Time to collision', `${P.ttcS(st.gap, closing) === Infinity ? '–' : P.ttcS(st.gap, closing).toFixed(1) + ' s'}`], ['without', 'Driver only', without.collision ? `Crash at ${Math.round(without.impactKmh)} km/h` : 'No crash'], ['with', st.aeb ? 'With AEB' : 'AEB is off', withA.collision ? `Crash at ${Math.round(withA.impactKmh)} km/h` : 'No crash'], ['start', 'Braking starts', `${withA.brakeStartS.toFixed(2)} s`], ['range', 'Sensor range', `${Math.round(range)} m`]]);
    const bits = [`The driver alone ${without.collision ? `hits the car ahead at ${Math.round(without.impactKmh)} km/h` : 'stops in time'}.`];
    if (st.aeb) bits.push(withA.collision ? `With automatic emergency braking the impact is ${Math.round(withA.impactKmh)} km/h${without.collision ? `, ${Math.round(without.impactKmh - withA.impactKmh)} km/h less` : ''}. ${withA.byAeb ? '' : 'The driver braked before the system did.'}` : `With automatic emergency braking the crash is avoided: it brakes at ${withA.brakeStartS.toFixed(2)} s.`);
    if (st.weather !== 'clear' || st.dirty) bits.push('Fog, rain and a dirty sensor shorten the sensor range, so the system sees the hazard later and has less time to help.');
    bits.push('Assistance systems have limits. They do not replace attention and a speed that suits the conditions.');
    return bits.join(' ');
  }
  function renderEsc() {
    const o = { speedKmh: st.espSpeed, steerDeg: st.steer, understeerK: BAL[st.bal][1], mu: MU[st.surface] }, d = P.escDecision(o), cap = (MU[st.surface] * P.G / P.kmhToMs(st.espSpeed)) * 180 / Math.PI;
    const radius = d.want > 0 ? P.kmhToMs(st.espSpeed) / (d.want * Math.PI / 180) : Infinity, lim = P.limitSpeedKmh(radius, MU[st.surface]);
    const kids = [lbl(320, 18, 'Yaw rate: the turn you ask for and the turn you get', 'middle', 13)], bx = 90, by = 260, bh = 190, maxV = Math.max(40, d.want, d.have, cap) * 1.1, sc = bh / maxV;
    [['Driver asks for', d.want, 'var(--accent)'], ['Car actually does', d.have, d.state === 'ok' ? 'var(--good)' : 'var(--bad)'], ['Grip limit', cap, 'var(--oil)']].forEach(([n, v, c], i) => { const x = bx + i * 130; kids.push(el('rect', { x, y: by - Math.abs(v) * sc, width: 70, height: Math.abs(v) * sc, fill: c, 'fill-opacity': 0.85, stroke: 'var(--text)' }), lbl(x + 35, by + 16, n, 'middle', 11), lbl(x + 35, by - Math.abs(v) * sc - 6, `${v.toFixed(0)}°/s`, 'middle', 12)); });
    kids.push(lbl(500, 80, d.state === 'ok' ? 'No correction needed' : d.state === 'under' ? 'Understeer: brake the inside rear wheel' : 'Oversteer: brake the outside front wheel', 'middle', 12, true, d.state === 'ok' ? 'var(--good)' : 'var(--bad)'));
    const cx = 500, cy = 170; kids.push(el('rect', { x: cx - 28, y: cy - 55, width: 56, height: 110, rx: 14, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }));
    const wheels = { fl: [cx - 34, cy - 40], fr: [cx + 34, cy - 40], rl: [cx - 34, cy + 40], rr: [cx + 34, cy + 40] }, braked = st.esc && d.state === 'under' ? 'rl' : st.esc && d.state === 'over' ? 'fr' : null;
    for (const [k, [wx, wy]] of Object.entries(wheels)) kids.push(el('rect', { x: wx - 7, y: wy - 16, width: 14, height: 32, rx: 3, fill: k === braked ? 'var(--bad)' : 'var(--text)', stroke: 'var(--text)', 'stroke-width': 1 }));
    kids.push(lbl(cx, cy + 82, braked ? `ESC brakes ${braked === 'rl' ? 'the inside rear' : 'the outside front'} wheel` : st.esc ? 'ESC is watching' : 'ESC is off', 'middle', 11, false));
    svg.replaceChildren(...kids);
    escBtn.setAttribute('aria-pressed', String(st.esc)); for (const [k, b] of Object.entries(gSf.btns)) b.setAttribute('aria-pressed', String(k === st.surface)); for (const [k, b] of Object.entries(gB.btns)) b.setAttribute('aria-pressed', String(k === st.bal));
    setRo([['want', 'Driver asks for', `${d.want.toFixed(0)}°/s`], ['have', 'Car does', `${d.have.toFixed(0)}°/s`], ['err', 'Error', `${d.error.toFixed(0)}°/s`], ['dec', 'Decision', d.state === 'ok' ? 'No action' : d.state === 'under' ? 'Understeer' : 'Oversteer'], ['lim', 'Fastest this turn can be driven', `${Math.round(lim)} km/h`]]);
    const bits = [d.label + '.'];
    if (d.state !== 'ok' && !st.esc) bits.push('Stability control is off, so nothing corrects the skid.');
    if (d.want > cap) bits.push(`Even with ESC the tires cannot turn the car this much. The most that this turn can be driven at is about ${Math.round(lim)} km/h on this road, so slow down: no system can create grip that the tires do not have.`);
    return bits.join(' ');
  }
  function render() {
    const text = st.tab === 'aeb' ? renderAeb() : renderEsc(); if (msg.textContent !== text) msg.textContent = text;
    const key = `${st.tab}|${text.slice(0, 40)}`; if (key !== lastKey && ready) { lastKey = key; announce(text.split('. ')[0]); }
    onUpdate && onUpdate({ ...st });
  }
  for (const [s, k] of [[sV, 'speed'], [sG, 'gap'], [sA, 'ahead'], [sR, 'react'], [sS, 'espSpeed'], [sT, 'steer']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  ready = true; render();
}
