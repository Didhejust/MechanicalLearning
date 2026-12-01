// Station 1 rig: gasoline vs diesel cylinders. Squeeze air and watch its temperature against each fuel's limit.
import { el } from '../../../toolbox/tools/svg.js';
import { createMotor } from '../../../toolbox/tools/motor.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { pistonDepth } from '../../engine/rigs/physics.js';
import * as P from './physics.js';

const STROKE = 80, ROD = 140, TOP = 70, PX = 1.6, TMAX = 800;
export function mountIgnitionRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 380', role: 'img', 'aria-label': 'Two cylinders side by side. In the gasoline cylinder the piston squeezes a fuel and air mix and a spark plug lights it. In the diesel cylinder the piston squeezes air only, the air gets hot, and sprayed fuel lights by itself. A temperature bar under each cylinder shows how hot the air gets compared with the limit.' });
  host.append(svg);
  const st = { crGas: 10, crDiesel: 16, airC: 20, warm: true, glow: false, psi: 180, hold: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const sG = createSlider({ label: 'Gasoline compression ratio', min: 6, max: 16, step: 0.5, value: st.crGas, format: (v) => v.toFixed(1) + ' : 1' });
  const sD = createSlider({ label: 'Diesel compression ratio', min: 6, max: 25, step: 0.5, value: st.crDiesel, format: (v) => v.toFixed(1) + ' : 1' });
  const sA = createSlider({ label: 'Outside air temperature', min: -30, max: 40, step: 1, value: st.airC, unit: '°C' });
  sG.el.id = 'sl-cr-gas'; sD.el.id = 'sl-cr'; sA.el.id = 'sl-air';
  const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-label', 'Engine temperature and glow plug'); grp.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
  const mk = (id, text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = text; b.addEventListener('click', fn); grp.append(b); return b; };
  const bWarm = mk('blk-warm', 'Warm engine', () => { st.warm = true; render(); });
  const bCold = mk('blk-cold', 'Cold engine', () => { st.warm = false; render(); });
  const bGlow = mk('glow', 'Glow plug on', () => { st.glow = !st.glow; render(); });
  const animHost = document.createElement('div');
  controls.append(sD.el, sG.el, sA.el, grp, animHost);
  const readouts = document.createElement('div'); readouts.className = 'readouts';
  readouts.innerHTML = [['tg', 'Gasoline: air at the top'], ['td', 'Diesel: air at the top'], ['eg', 'Gasoline efficiency (rough)'], ['ed', 'Diesel efficiency (rough)'], ['result', 'Diesel result']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => readouts.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'ign-msg';
  host.append(controls, readouts, msg);

  const blockC = () => (st.warm ? 90 : st.airC);
  const squeezeAt = (cr, psi) => cr / (1 + (cr - 1) * pistonDepth(psi, STROKE, ROD) / STROKE);
  const tempAt = (cr, psi) => P.tempAtSqueeze({ intakeC: st.airC, squeeze: squeezeAt(cr, psi), blockC: blockC() });
  const endTemp = (cr) => P.compressionTempC({ intakeC: st.airC, ratio: cr, blockC: blockC() });

  function cylinder(cx, cr, kind) {
    const depth = pistonDepth(st.psi, STROKE, ROD), crown = TOP + 24 + depth * PX;
    const T = tempAt(cr, st.psi) + (kind === 'diesel' && st.glow ? P.GLOW_PLUG_BOOST_C : 0), atTop = st.psi < 6;
    const limit = kind === 'diesel' ? P.DIESEL_IGNITES_C : P.GAS_KNOCK_C;
    const hot = T >= limit;
    const g = el('g');
    g.append(
      el('rect', { x: cx - 55, y: TOP, width: 110, height: Math.max(3, crown - TOP), fill: kind === 'diesel' ? 'var(--return)' : 'var(--oil)', 'fill-opacity': 0.5 }),
      el('path', { d: `M${cx - 55} ${TOP - 8}V270M${cx + 55} ${TOP - 8}V270M${cx - 55} ${TOP}H${cx + 55}`, stroke: 'var(--text)', 'stroke-width': 4, fill: 'none' }),
      el('rect', { x: cx - 53, y: crown, width: 106, height: 36, rx: 3, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }));
    if (kind === 'gas') g.append(el('rect', { x: cx - 6, y: TOP - 32, width: 12, height: 30, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2.5 }), el('text', { x: cx + 14, y: TOP - 14, 'font-size': 12, fill: 'var(--text)' }, ['Spark plug']));
    else {
      g.append(el('path', { d: `M${cx - 5} ${TOP - 32}h10v26l-5 8l-5 -8z`, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2.5 }), el('text', { x: cx - 12, y: TOP - 14, 'text-anchor': 'end', 'font-size': 12, fill: 'var(--text)' }, ['Injector']));
      g.append(el('rect', { x: cx + 18, y: TOP - 4, width: 14, height: 4, fill: st.glow ? 'var(--bad)' : 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 1.5 }));
      g.append(el('text', { x: cx + 36, y: TOP + 4, 'font-size': 11, fill: 'var(--text)' }, [st.glow ? 'Glow plug ON' : 'Glow plug']));
    }
    if (atTop && hot) g.append(el('path', { d: `M${cx - 30} ${crown - 4} l12 -22 l8 14 l10 -26 l10 24 l12 -12 l8 22z`, fill: 'var(--warn-bg)', stroke: 'var(--text)', 'stroke-width': 2.5 }));
    // temperature bar
    const bx = cx - 90, bw = 180, by = 300, tx = (t) => bx + Math.max(0, Math.min(1, (t + 40) / (TMAX + 40))) * bw;
    g.append(el('rect', { x: bx, y: by, width: bw, height: 16, fill: 'var(--surface-2)', stroke: 'var(--text)' }),
      el('rect', { x: bx, y: by, width: tx(T) - bx, height: 16, fill: hot ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }),
      el('line', { x1: tx(limit), y1: by - 6, x2: tx(limit), y2: by + 22, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': '4 3' }),
      el('text', { x: tx(limit), y: by + 36, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--text)' }, [`${kind === 'diesel' ? 'Fuel lights by itself' : 'Self-ignition (knock)'}: ${limit} °C`]),
      el('text', { x: cx, y: by - 10, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--text)' }, [`Air now: ${Math.round(T)} °C`]));
    return g;
  }
  let lastRes = '';
  function render() {
    const tg = endTemp(st.crGas), td = endTemp(st.crDiesel), ig = P.dieselIgnites(td, st.glow), kn = P.gasKnocks(tg);
    svg.replaceChildren(
      el('text', { x: 150, y: 24, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: 'var(--text)' }, ['Gasoline: squeezes fuel + air']),
      el('text', { x: 470, y: 24, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: 'var(--text)' }, ['Diesel: squeezes air only']),
      cylinder(150, st.crGas, 'gas'), cylinder(470, st.crDiesel, 'diesel'),
      el('text', { x: 150, y: 362, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, [kn ? 'At the top: KNOCK, fuel lights too early' : 'At the top: spark lights it']),
      el('text', { x: 470, y: 362, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--text)' }, [ig ? 'At the top: fuel ignites by itself' : 'At the top: too cold, no ignition']));
    bWarm.setAttribute('aria-pressed', String(st.warm)); bCold.setAttribute('aria-pressed', String(!st.warm)); bGlow.setAttribute('aria-pressed', String(st.glow));
    $('tg').textContent = `${Math.round(tg)} °C`; $('td').textContent = `${Math.round(td + (st.glow ? P.GLOW_PLUG_BOOST_C : 0))} °C`;
    $('eg').textContent = `${Math.round(P.realEfficiency(st.crGas) * 100)}%`; $('ed').textContent = `${Math.round(P.realEfficiency(st.crDiesel) * 100)}%`;
    $('result').textContent = ig ? 'Ignites' : 'No ignition';
    const text = (ig ? `Diesel: the air reaches ${Math.round(td + (st.glow ? 90 : 0))} °C, hotter than the ${P.DIESEL_IGNITES_C} °C needed, so the spray ignites with no spark. ` : `Diesel: the air only reaches ${Math.round(td + (st.glow ? 90 : 0))} °C, below ${P.DIESEL_IGNITES_C} °C, so the engine will not start. ${st.glow ? '' : 'Try the glow plug or a warm engine. '}`)
      + (kn ? `Gasoline at ${st.crGas}:1 reaches ${Math.round(tg)} °C, so the fuel would light itself early (knock). That is why gasoline engines keep the ratio lower.` : `Gasoline at ${st.crGas}:1 stays below its ${P.GAS_KNOCK_C} °C limit, so it waits for the spark.`);
    if (msg.textContent !== text) msg.textContent = text;
    const res = (ig ? 'ign' : 'no') + (kn ? 'k' : '');
    if (res !== lastRes) { lastRes = res; announce(ig ? 'Diesel ignites' : 'Diesel does not ignite'); }
    onUpdate && onUpdate({ ...st, tg, td, ig, kn, effG: P.realEfficiency(st.crGas), effD: P.realEfficiency(st.crDiesel) });
  }
  const redraw = () => render();
  for (const [s, k] of [[sG, 'crGas'], [sD, 'crDiesel'], [sA, 'airC']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; st.psi = 0; render(); });
  const motor = createMotor((dt) => {
    if (st.hold > 0) { st.hold -= dt; if (st.hold <= 0) st.psi = 180; redraw(); return; }
    st.psi -= dt * 110;
    if (st.psi <= 0) { st.psi = 0; st.hold = 1.4; }
    redraw();
  }, { host: animHost, label: 'animation' });
  if (motor.reduced) { st.psi = 0; motor.pause(); }
  render();
}
