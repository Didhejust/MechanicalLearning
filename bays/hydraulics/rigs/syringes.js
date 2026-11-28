// Station 1 rig: two syringe pairs, air vs oil. One shared "push" drives both left plungers.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';

const X0 = 50, TRAVEL = 150, X_R0 = 390;

function row(y, label, kind) {
  const g = el('g', { transform: `translate(0 ${y})` });
  const clipId = 'clip-' + kind;
  const vessel = 'M40 -25 H220 V-7 H380 V-25 H560 V25 H380 V7 H220 V25 H40 Z';
  g.append(el('clipPath', { id: clipId }, [el('path', { d: vessel })]));
  g.append(el('path', { d: vessel, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }));
  const fluid = el('rect', { y: -26, height: 52, 'clip-path': `url(#${clipId})`,
    fill: kind === 'oil' ? 'var(--oil)' : 'var(--accent)', 'fill-opacity': kind === 'oil' ? 0.85 : 0.18 });
  g.append(fluid);
  const lp = el('g'); lp.append(el('rect', { x: -6, y: -28, width: 12, height: 56, fill: 'var(--text)' }), el('rect', { x: -70, y: -4, width: 66, height: 8, fill: 'var(--text-soft)' }), el('rect', { x: -90, y: -22, width: 20, height: 44, rx: 6, fill: 'var(--accent)' }));
  const rp = el('g'); rp.append(el('rect', { x: -6, y: -28, width: 12, height: 56, fill: 'var(--text)' }), el('rect', { x: 6, y: -4, width: 60, height: 8, fill: 'var(--text-soft)' }));
  g.append(lp, rp);
  g.append(el('text', { x: 300, y: -40, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700 }, [label]));
  return { g, fluid, lp, rp };
}

export function mountSyringes(host) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 620 330', role: 'img', 'aria-label': 'Two syringe pairs joined by tubes. The top pair is filled with air, the bottom pair with oil.' });
  const air = row(80, 'Air', 'air');
  const oil = row(240, 'Oil', 'oil');
  svg.append(air.g, oil.g);
  host.append(svg);

  let push = 0, airOut = 0;
  function render() {
    const oilOut = push;
    air.lp.setAttribute('transform', `translate(${X0 + push * TRAVEL} 0)`);
    oil.lp.setAttribute('transform', `translate(${X0 + push * TRAVEL} 0)`);
    air.rp.setAttribute('transform', `translate(${X_R0 + airOut * TRAVEL} 0)`);
    oil.rp.setAttribute('transform', `translate(${X_R0 + oilOut * TRAVEL} 0)`);
    for (const [r, out] of [[air, airOut], [oil, oilOut]]) {
      const x1 = X0 + push * TRAVEL, x2 = X_R0 + out * TRAVEL;
      r.fluid.setAttribute('x', x1); r.fluid.setAttribute('width', Math.max(0, x2 - x1));
    }
    ro.air.textContent = Math.round(airOut * 100) + '%';
    ro.oil.textContent = Math.round(oilOut * 100) + '%';
  }

  const controls = document.createElement('div'); controls.className = 'controls';
  const slider = createSlider({ label: 'Push the left plungers', min: 0, max: 100, step: 1, value: 0, unit: '%',
    valueText: (v) => `pushed ${v} percent of the way` });
  controls.append(slider.el);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = '<div class="readout"><b data-r="air">0%</b><span>Air side: right plunger moved</span></div><div class="readout"><b data-r="oil">0%</b><span>Oil side: right plunger moved</span></div>';
  const ro = { air: readouts.querySelector('[data-r=air]'), oil: readouts.querySelector('[data-r=oil]') };
  const note = document.createElement('p'); note.className = 'callout';
  host.append(controls, readouts, note);

  slider.el.addEventListener('change', (e) => { push = e.detail.value / 100; render(); });
  // Pointer drag on either left plunger sets the same shared value.
  svg.addEventListener('pointerdown', (e) => {
    const r = svg.getBoundingClientRect();
    if ((e.clientX - r.left) / r.width * 620 > 230) return;
    svg.setPointerCapture(e.pointerId);
    const move = (ev) => {
      const x = (ev.clientX - r.left) / r.width * 620;
      slider.set(Math.round(Math.min(1, Math.max(0, (x - 70 - X0) / TRAVEL)) * 100));
    };
    move(e);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerup', () => svg.removeEventListener('pointermove', move), { once: true });
  });
  svg.style.touchAction = 'none';

  let noted = false;
  const motor = createMotor((dt) => {
    // Air squashes like a spring: the output only follows a fraction of the push, with lag.
    const target = push * 0.4;
    const k = motor.reduced ? 1 : 1 - Math.exp(-dt * 5);
    airOut += (target - airOut) * k;
    render();
    if (push > 0.5 && !noted) { noted = true; note.textContent = 'See how the air side hardly moves? The air is squashing instead of passing your push along. The oil side moves right away.'; announce('Air compresses; oil passes the push along at once.'); }
  }, { host, label: 'animation' });
  render();
}
