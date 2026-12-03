// Station 1 rig: lamp type, wiring route and a corroded connector -> voltage at the lamp, current, heat and light.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountPartsPanel } from '../../../toolbox/tools/parts-panel.js';
import { PARTS } from '../specs/parts.js';
import * as P from './physics.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
export function mountLampRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 330', role: 'group', 'aria-label': 'Wiring diagram of a headlamp circuit: battery, fuse, relay, headlight switch and lamp. Select a part for details. The lamp glows brighter as more voltage reaches it.' });
  host.append(svg);
  const st = { lamp: 'halogen', route: 'relay', supply: 13.8, extra: 0 };
  const controls = document.createElement('div'); controls.className = 'controls';
  const group = (name, items, key, pre) => {
    const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center';
    const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l);
    const btns = {}; for (const [k, v] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = v; b.addEventListener('click', () => { st[key] = k; render(); }); btns[k] = b; g.append(b); }
    return { g, btns };
  };
  const gl = group('Lamp', Object.fromEntries(Object.entries(P.LAMPS).map(([k, v]) => [k, v.name])), 'lamp', 'lp'), gw = group('Wiring', Object.fromEntries(Object.entries(P.WIRING).map(([k, v]) => [k, v.name])), 'route', 'wr');
  const mk = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
  const sV = mk('sl-supply', 'Battery / alternator voltage', 11, 14.8, 0.1, 13.8, 'V', (x) => x.toFixed(1)), sX = mk('sl-extra', 'Corrosion in the lamp connector', 0, 1000, 50, 0, 'mΩ');
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const preset = (id, text, vals) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => { Object.assign(st, vals); sV.set(st.supply, true); sX.set(st.extra, true); render(); }); row.append(b); };
  preset('p-good', 'Healthy halogen circuit', { lamp: 'halogen', route: 'relay', supply: 13.8, extra: 0 });
  preset('p-old', 'Old car: no relay, corroded connector', { lamp: 'halogen', route: 'direct', supply: 13.2, extra: 500 });
  preset('p-weak', 'Weak battery, engine off', { lamp: 'halogen', route: 'relay', supply: 11.8, extra: 0 });
  preset('p-led', 'LED upgrade', { lamp: 'led', route: 'relay', supply: 13.8, extra: 0 });
  controls.append(row, gl.g, gw.g, sV.el, sX.el); gl.g.style.marginTop = '.4rem';
  const ro = document.createElement('div'); ro.className = 'readouts';
  ro.innerHTML = [['volts', 'Voltage at the lamp'], ['amps', 'Current'], ['bright', 'Light output'], ['lm', 'Light'], ['heat', 'Heat wasted in the wiring'], ['eff', 'Efficiency'], ['life', 'Bulb life']].map(([k, n]) => `<div class="readout"><b id="ro-${k}">–</b><span>${n}</span></div>`).join('');
  const $ = (k) => ro.querySelector('#ro-' + k);
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'lamp-msg';
  const panelEl = document.createElement('div'); const panel = mountPartsPanel(panelEl, PARTS);
  host.append(controls, ro, msg, panelEl);

  const box = (id, x, y, w, h, title, sub) => { const g = el('g', { class: 'part' }, [el('rect', { x, y, width: w, height: h, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(x + w / 2, y + h / 2 - 2, title, 'middle', 13), lbl(x + w / 2, y + h / 2 + 15, sub, 'middle', 11, false)]); panel.bind(g, id); return g; };
  let lastBand = '';
  function render() {
    for (const [k, b] of Object.entries(gl.btns)) b.setAttribute('aria-pressed', String(k === st.lamp));
    for (const [k, b] of Object.entries(gw.btns)) b.setAttribute('aria-pressed', String(k === st.route));
    const ohms = P.WIRING[st.route].ohms + st.extra / 1000, s = P.lampState({ lamp: st.lamp, supplyV: st.supply, seriesOhms: ohms });
    const kids = [], wire = (d, hot) => el('path', { d, fill: 'none', stroke: hot ? 'var(--pressure)' : 'var(--idle)', 'stroke-width': st.route === 'relay' || !hot ? 4 : 2, 'stroke-linecap': 'round' });
    const thick = st.route === 'relay' ? 6 : 2;
    kids.push(lbl(320, 18, 'Headlamp circuit', 'middle', 13));
    // heavy-current path: battery -> fuse -> relay -> lamp -> ground
    kids.push(el('path', { d: 'M100 100 H150', fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 6 }), el('path', { d: 'M230 100 H300', fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 6 }), el('path', { d: 'M390 100 H470', fill: 'none', stroke: 'var(--pressure)', 'stroke-width': 6 }), el('path', { d: 'M550 130 V230 H60 V130', fill: 'none', stroke: 'var(--idle)', 'stroke-width': 6, 'stroke-dasharray': '2 0' }));
    // control path: fuse tap -> switch -> relay coil
    kids.push(el('path', { d: `M190 130 V${st.route === 'relay' ? 175 : 175} H${st.route === 'relay' ? 255 : 255}`, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }), el('path', { d: 'M310 190 H345 V130', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
    kids.push(box('battery', 20, 70, 80, 60, 'Battery', `${st.supply.toFixed(1)} V`), box('fuse', 150, 70, 80, 60, 'Fuse', '15 A'), box('relay', 300, 70, 90, 60, 'Relay', st.route === 'relay' ? 'carries lamp current' : 'bypassed'), box('lamp', 470, 70, 80, 60, 'Lamp', P.LAMPS[st.lamp].name.split(' ')[0]), box('switch', 255, 160, 90, 60, 'Switch', 'tiny current'));
    // glow
    kids.push(el('circle', { cx: 590, cy: 100, r: 34, fill: 'var(--oil)', 'fill-opacity': Math.min(1, s.brightness) * 0.75, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(590, 150, `${Math.round(s.brightness * 100)}%`, 'middle', 13));
    kids.push(lbl(60, 255, 'Ground (car body)', 'start', 12), lbl(320, 285, st.route === 'relay' ? 'Heavy current uses short thick wires through the relay.' : 'No relay: the full lamp current goes through the long wires and the dash switch.', 'middle', 12, false),
      lbl(320, 308, `Resistance in the lamp path: ${(ohms * 1000).toFixed(0)} mΩ`, 'middle', 12));
    svg.replaceChildren(...kids);
    $('volts').textContent = `${s.lampV.toFixed(1)} V`; $('amps').textContent = `${s.current.toFixed(1)} A`; $('bright').textContent = `${Math.round(s.brightness * 100)}%`; $('lm').textContent = `${Math.round(s.lumens)} lm`;
    $('heat').textContent = `${s.wastedW.toFixed(1)} W`; $('eff').textContent = `${Math.round(P.efficacy(st.lamp))} lm/W`; $('life').textContent = `${Math.round(P.lifeYears(st.lamp))} years`;
    const band = s.brightness < 0.5 ? 'dim' : s.brightness < 0.8 ? 'weak' : 'ok';
    const bits = [`The ${P.LAMPS[st.lamp].name} lamp gets ${s.lampV.toFixed(1)} V and gives ${Math.round(s.brightness * 100)}% of its rated light.`];
    if (st.lamp === 'halogen' && s.brightness < 0.8) bits.push('Halogen light falls steeply with voltage: it goes with roughly the 3.4th power. A small loss in the wiring costs a lot of light.');
    if (st.lamp !== 'halogen') bits.push('The HID or LED driver holds the light steady down to a low voltage. The driver draws more current as the voltage falls, so the wiring loss is higher.');
    if (s.wastedW > 4) bits.push(`The wiring wastes ${s.wastedW.toFixed(1)} W as heat, which can warm and melt a connector.`);
    if (st.route === 'direct') bits.push('Without a relay, thin wires and the dash switch carry the whole current. Fitting a relay uses short thick wires and cuts that loss.');
    const text = bits.join(' ');
    if (msg.textContent !== text) msg.textContent = text;
    if (band !== lastBand) { lastBand = band; announce(band === 'ok' ? 'Lamp at full brightness' : band === 'weak' ? 'Lamp slightly dim' : 'Lamp very dim'); }
    onUpdate && onUpdate({ ...st, ohms, ...s });
  }
  for (const [s, k] of [[sV, 'supply'], [sX, 'extra']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  render();
}
