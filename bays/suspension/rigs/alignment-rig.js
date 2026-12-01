// Station 2 rig: camber, caster and toe sliders -> tire wear pattern and pulling symptoms.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const EX = 4; // angles are exaggerated this many times in the drawing
export function mountAlignmentRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 440', role: 'img', 'aria-label': 'Four small diagrams: the front wheels showing camber, the wear across each tire tread, a top view of the wheels showing toe, and a side view of the steering pivot lines showing caster. Angles are exaggerated.' });
  host.append(svg);
  const st = { camL: 0, camR: 0, toe: 0, casL: 4, casR: 4 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const mkS = (id, label, min, max, step, v, unit, fmt) => { const s = createSlider({ label, min, max, step, value: v, unit, format: fmt || ((x) => x.toFixed(1)) }); s.el.id = id; return s; };
  const sCL = mkS('sl-camL', 'Left camber', -3, 3, 0.1, 0, '°'), sCR = mkS('sl-camR', 'Right camber', -3, 3, 0.1, 0, '°');
  const sT = mkS('sl-toe', 'Toe (total; positive = toe-in)', -0.6, 0.6, 0.05, 0, '°', (x) => x.toFixed(2));
  const sKL = mkS('sl-casL', 'Left caster', 0, 8, 0.5, 4, '°'), sKR = mkS('sl-casR', 'Right caster', 0, 8, 0.5, 4, '°');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sCL.set(st.camL, true); sCR.set(st.camR, true); sT.set(st.toe, true); sKL.set(st.casL, true); sKR.set(st.casR, true); render(); }); row.append(b); };
  preset('p-spec', 'Factory settings', { camL: 0, camR: 0, toe: 0, casL: 4, casR: 4 });
  preset('p-curb', 'Hit a curb (left side)', { camL: 2.5, camR: 0, toe: 0, casL: 2, casR: 4 });
  preset('p-toe', 'Too much toe-in', { camL: 0, camR: 0, toe: 0.5, casL: 4, casR: 4 });
  preset('p-sag', 'Sagging springs', { camL: -2.5, camR: -2.5, toe: 0, casL: 4, casR: 4 });
  controls.append(row, sCL.el, sCR.el, sT.el, sKL.el, sKR.el);
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['pull', 'The car pulls'], ['wearL', 'Left tire wears'], ['wearR', 'Right tire wears'], ['life', 'Tire life vs perfect'], ['center', 'Wheels return to straight']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'align-msg';
  host.append(controls, ro, msg);

  const edgeText = (w) => (w.edge === 'even' ? 'evenly' : `on the ${w.edge} edge`) + (w.feathered ? ', feathered' : '');
  let lastPull = '';
  function wearBars(x0, name, cam, side) {
    const prof = P.wearProfile(cam, st.toe), g = el('g'), labels = side === 'left' ? ['Outer', 'Middle', 'Inner'] : ['Inner', 'Middle', 'Outer'];
    const order = side === 'left' ? [prof[2], prof[1], prof[0]] : [prof[0], prof[1], prof[2]];
    g.append(lbl(x0 + 64, 18, name, 'middle', 13));
    order.forEach((v, i) => { const h = v * 50, x = x0 + i * 46; g.append(el('rect', { x, y: 150 - h, width: 36, height: h, fill: v > 1.2 ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.8, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(x + 18, 150 - h - 4, `${Math.round(v * 100)}%`, 'middle', 12), lbl(x + 18, 168, labels[i], 'middle', 11, false)); });
    return g;
  }
  function render() {
    const kids = [];
    // front view
    const wheel = (cx, camDeg, side) => { const rot = (side === 'left' ? -camDeg : camDeg) * EX; return el('g', { transform: `translate(${cx} 170) rotate(${rot})` }, [el('rect', { x: -18, y: -90, width: 36, height: 90, rx: 6, fill: 'var(--text)' }), el('line', { x1: 0, y1: -90, x2: 0, y2: 0, stroke: 'var(--surface)', 'stroke-width': 2, 'stroke-dasharray': '3 3' })]); };
    kids.push(lbl(150, 18, 'Front view (from behind the car)', 'middle', 13), el('line', { x1: 20, y1: 170, x2: 290, y2: 170, stroke: 'var(--text-soft)', 'stroke-width': 3 }),
      el('rect', { x: 95, y: 40, width: 110, height: 40, rx: 8, fill: 'var(--accent)', 'fill-opacity': 0.3, stroke: 'var(--text)', 'stroke-width': 2 }),
      el('line', { x1: 80, y1: 20, x2: 80, y2: 170, stroke: 'var(--text-soft)', 'stroke-dasharray': '2 4' }), el('line', { x1: 220, y1: 20, x2: 220, y2: 170, stroke: 'var(--text-soft)', 'stroke-dasharray': '2 4' }),
      wheel(80, st.camL, 'left'), wheel(220, st.camR, 'right'), lbl(80, 188, `Left ${st.camL > 0 ? '+' : ''}${st.camL.toFixed(1)}°`, 'middle', 12), lbl(220, 188, `Right ${st.camR > 0 ? '+' : ''}${st.camR.toFixed(1)}°`, 'middle', 12));
    kids.push(wearBars(330, 'Left tire wear', st.camL, 'left'), wearBars(490, 'Right tire wear', st.camR, 'right'));
    // top view toe
    const toeRot = (st.toe / 2) * EX * 3;
    kids.push(lbl(150, 232, 'Top view (front of car is up)', 'middle', 13),
      el('g', { transform: `translate(90 330) rotate(${toeRot})` }, [el('rect', { x: -9, y: -45, width: 18, height: 90, rx: 4, fill: 'var(--text)' }), el('line', { x1: 0, y1: -45, x2: 0, y2: -100, stroke: 'var(--text-soft)', 'stroke-dasharray': '4 3', 'stroke-width': 2 })]),
      el('g', { transform: `translate(210 330) rotate(${-toeRot})` }, [el('rect', { x: -9, y: -45, width: 18, height: 90, rx: 4, fill: 'var(--text)' }), el('line', { x1: 0, y1: -45, x2: 0, y2: -100, stroke: 'var(--text-soft)', 'stroke-dasharray': '4 3', 'stroke-width': 2 })]),
      lbl(150, 410, st.toe > 0.02 ? 'Toe-in: fronts point toward each other' : st.toe < -0.02 ? 'Toe-out: fronts point apart' : 'Toe straight', 'middle', 12));
    // caster side view
    const side = (cx, caster, name) => el('g', {}, [el('circle', { cx, cy: 330, r: 40, fill: 'none', stroke: 'var(--text)', 'stroke-width': 5 }), el('line', { x1: cx - caster * 3, y1: 330 + 60 * 0, x2: cx + caster * 3.2 * 0, y2: 330, stroke: 'none' }),
      el('line', { x1: cx + Math.tan(caster * Math.PI / 180) * 70, y1: 260, x2: cx - Math.tan(caster * Math.PI / 180) * 40, y2: 370, stroke: 'var(--accent)', 'stroke-width': 4 }), el('line', { x1: cx - 60, y1: 370, x2: cx + 60, y2: 370, stroke: 'var(--text-soft)', 'stroke-width': 2 }),
      el('circle', { cx: cx - Math.tan(caster * Math.PI / 180) * 40, cy: 370, r: 4, fill: 'var(--text)' }), lbl(cx, 396, `${name} caster ${caster.toFixed(1)}°`, 'middle', 12)]);
    kids.push(lbl(480, 232, 'Side view: steering pivot line', 'middle', 13), side(410, st.casL, 'Left'), side(550, st.casR, 'Right'));
    kids.push(lbl(320, 432, 'Angles are exaggerated so you can see them.', 'middle', 11, false));
    svg.replaceChildren(...kids);
    const wL = P.wearPattern(st.camL, st.toe), wR = P.wearPattern(st.camR, st.toe), pull = P.pullDirection({ camberL: st.camL, camberR: st.camR, casterL: st.casL, casterR: st.casR });
    const life = Math.min(P.tireLifePercent(st.camL, st.toe), P.tireLifePercent(st.camR, st.toe));
    $('pull').textContent = pull.direction === 'none' ? 'Straight' : pull.direction === 'left' ? 'To the left' : 'To the right';
    $('wearL').textContent = edgeText(wL); $('wearR').textContent = edgeText(wR); $('life').textContent = `${life}%`;
    $('center').textContent = `${Math.round((P.selfCentering(st.casL) + P.selfCentering(st.casR)) * 50)}% (caster)`;
    const bits = [];
    if (pull.direction !== 'none') bits.push(`The car pulls to the ${pull.direction} because the ${pull.direction} side has ${Math.abs(st.camL - st.camR) > 0.3 ? 'more positive camber' : 'less caster'} than the other. You would feel the steering wheel tugging that way on a flat road.`);
    if (wL.edge !== 'even' || wR.edge !== 'even') bits.push(`Camber wears one edge of the tire: ${wL.edge !== 'even' ? `left tire ${wL.edge} edge` : ''}${wL.edge !== 'even' && wR.edge !== 'even' ? ', ' : ''}${wR.edge !== 'even' ? `right tire ${wR.edge} edge` : ''}.`);
    if (wL.feathered) bits.push('Toe is off, so the tires scrub sideways as they roll. The tread blocks become feathered and the tires wear out quickly.');
    const text = bits.length ? bits.join(' ') : 'Everything is close to factory settings. The car tracks straight and the tires wear evenly.';
    if (msg.textContent !== text) msg.textContent = text;
    if (pull.direction !== lastPull) { lastPull = pull.direction; announce(pull.direction === 'none' ? 'The car tracks straight' : `The car pulls to the ${pull.direction}`); }
    onUpdate && onUpdate({ ...st, pull, wL, wR, life });
  }
  for (const [s, k] of [[sCL, 'camL'], [sCR, 'camR'], [sT, 'toe'], [sKL, 'casL'], [sKR, 'casR']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
