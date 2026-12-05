// Station 4 rig (three tabs): an ISO 1219 symbol library, an excavator circuit that lights up the oil paths, and fault-finding cases.
import { el } from '../../../toolbox/tools/svg.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import { SYMBOLS } from '../specs/symbols.js';

const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
const draw = (shape) => { const [tag, attrs, kids] = shape; return el(tag, attrs, kids ? kids : []); };
export const BOOM = { up: 'Raise', neutral: 'Hold', down: 'Lower' }, BUCKET = { curl: 'Curl in', neutral: 'Hold', dump: 'Dump out' };
/** Which oil paths are active for the lever positions: pressure, return and a plain sentence. */
export function circuitPaths({ boom, bucket }) {
  const p = [], r = [], say = [];
  if (boom === 'up') { p.push('boomA'); r.push('boomB'); say.push('Boom raising: oil goes from the pump through the boom valve (P to A) to the cap end of the boom cylinder. Oil from the rod end returns (B to T) to the tank.'); }
  if (boom === 'down') { p.push('boomB'); r.push('boomA'); say.push('Boom lowering: oil goes P to B into the rod end of the boom cylinder, and the cap-end oil returns A to T to the tank.'); }
  if (bucket === 'curl') { p.push('bucketA'); r.push('bucketB'); say.push('Bucket curling in: oil goes P to A into the cap end of the bucket cylinder, and the rod-end oil returns B to T.'); }
  if (bucket === 'dump') { p.push('bucketB'); r.push('bucketA'); say.push('Bucket dumping: oil goes P to B into the rod end of the bucket cylinder, and the cap-end oil returns A to T.'); }
  const active = p.length > 0;
  return { pressure: p, ret: r, rail: active, relief: !active, text: active ? say.join(' ') : 'Both valves are in the middle: the oil is blocked at the valves. The pump flow goes back to the tank over the relief valve (or the pump reduces its flow to almost zero), so nothing moves.' };
}
export const FAULTS = [
  { id: 'relief', story: 'Nothing moves. The pump pressure gauge reads only 40 bar and will not rise, even with a lever held against its stop. A rush of oil is heard at the main relief valve and its return line is hot.', answer: 'relief', why: 'Pump flow is escaping over the relief valve at a low pressure: the valve is stuck open or set far too low. A dead pump would not make that rush of oil.' },
  { id: 'cylinder', story: 'The boom lifts at the normal speed and the pump pressure is normal, but when you release the lever the boom slowly sinks. The bucket cylinder holds perfectly.', answer: 'cylinder', why: 'The boom holds only if the cylinder and the valve seal. The bucket circuit is fine, so the leak is in the boom cylinder’s piston seals or its valve section.' },
  { id: 'pump', story: 'Every function is slow once the oil is hot. When stalled the pressure reaches the relief setting, but the flow at pressure is only 70% of the no-load flow.', answer: 'pump', why: 'The pressure comes up, so the relief valve works. Flow falling under pressure means the pump leaks internally: its parts are worn.' },
];
export const FAULT_CHOICES = { pump: 'The pump is worn', relief: 'The main relief valve is stuck open', cylinder: 'The boom cylinder seals are leaking', filter: 'The return filter is blocked' };
export function mountSchematicRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const st = { tab: 'lib', sym: 'pump-fixed', boom: 'neutral', bucket: 'neutral', pictorial: false, fault: 0, answered: null };
  const svg = el('svg', { viewBox: '0 0 640 340', role: 'group', 'aria-label': 'The drawing for the selected tab: a library of hydraulic symbols you can select, an excavator circuit with the active oil paths highlighted, or the same circuit for fault finding.' });
  host.append(svg);
  const mkRoot = (...els) => { const d = document.createElement('div'); d.append(...els); return d; };
  const msg = document.createElement('p'); msg.className = 'callout'; msg.setAttribute('role', 'status'); msg.id = 'sch-msg';
  const group = (name, items, key, pre) => { const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.3rem 0'; const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l); const btns = {}; for (const [k, v] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = v; b.addEventListener('click', () => { st[key] = k; render(); }); btns[k] = b; g.append(b); } return { g, btns }; };
  const libNote = document.createElement('p'); libNote.textContent = 'Select a symbol in the drawing to read what it means and how to spot it.';
  const gB = group('Boom lever', BOOM, 'boom', 'bm'), gK = group('Bucket lever', BUCKET, 'bucket', 'bk');
  const pic = document.createElement('button'); pic.type = 'button'; pic.className = 'toggle'; pic.id = 'pictorial'; pic.textContent = 'Show as a picture of the parts'; pic.addEventListener('click', () => { st.pictorial = !st.pictorial; render(); });
  const faultBox = document.createElement('div'); faultBox.id = 'fault-box';
  const lib = mkRoot(libNote), circ = mkRoot(gB.g, gK.g, pic), fault = mkRoot(faultBox);
  const tabs = mountTabs(host, { label: 'Schematic practice', tabs: [{ id: 'lib', label: 'Symbol library', root: lib }, { id: 'circuit', label: 'Excavator circuit', root: circ }, { id: 'fault', label: 'Find the fault', root: fault }], onChange: (i, id) => { st.tab = id; if (ready) render(); } });
  host.append(msg);
  let ready = false;
  function renderLib() {
    const kids = [lbl(320, 18, 'ISO 1219 symbols (select one)', 'middle', 13)], cols = 5, w = 120, h = 90;
    SYMBOLS.forEach((s, i) => { const x = 20 + (i % cols) * w, y = 30 + Math.floor(i / cols) * h, on = s.id === st.sym; const g = el('g', { transform: `translate(${x + 20} ${y})`, class: 'part', role: 'button', tabindex: '0', 'aria-label': `${s.name}: show details`, 'aria-pressed': String(on) }, [el('rect', { x: -14, y: -4, width: 108, height: 78, rx: 8, fill: on ? 'var(--accent)' : 'var(--surface)', 'fill-opacity': on ? 0.18 : 1, stroke: on ? 'var(--accent)' : 'var(--border)', 'stroke-width': on ? 3 : 2 }), ...s.shapes.map(draw), lbl(40, 72, s.name.length > 22 ? s.name.slice(0, 20) + '…' : s.name, 'middle', 9, false)]); const pick = () => { st.sym = s.id; render(); announce(`${s.name} selected`); }; g.addEventListener('click', pick); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } }); kids.push(g); });
    svg.replaceChildren(...kids);
    const s = SYMBOLS.find((x) => x.id === st.sym);
    return `${s.name}. How to spot it: ${s.spot} What it means: ${s.means}`;
  }
  function renderCircuit(faultMode = false) {
    const c = faultMode ? { pressure: [], ret: [], rail: false, relief: false, text: '' } : circuitPaths({ boom: st.boom, bucket: st.bucket }), kids = [lbl(320, 18, st.pictorial && !faultMode ? 'Excavator circuit as a picture' : 'Excavator circuit as a schematic', 'middle', 13)];
    const col = (name) => (c.pressure.includes(name) ? 'var(--pressure)' : c.ret.includes(name) ? 'var(--return)' : 'var(--idle)'), wd = (name) => (c.pressure.includes(name) || c.ret.includes(name) ? 7 : 3);
    const line = (d, color, w, dash) => el('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-dasharray': dash || null, 'stroke-linejoin': 'round' });
    const railC = c.rail ? 'var(--pressure)' : 'var(--idle)';
    // pump, relief, tank, rail
    kids.push(line('M110 90 H540', railC, c.rail ? 7 : 3), line('M80 305 H560', c.ret.length ? 'var(--return)' : 'var(--idle)', c.ret.length ? 7 : 3));
    if (st.pictorial && !faultMode) kids.push(el('rect', { x: 40, y: 70, width: 70, height: 50, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(75, 100, 'Pump', 'middle', 12)); else kids.push(el('circle', { cx: 75, cy: 95, r: 24, fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 }), el('polygon', { points: '75,78 69,88 81,88', fill: 'var(--text)' }), el('line', { x1: 56, y1: 112, x2: 94, y2: 76, stroke: 'var(--text)', 'stroke-width': 2 }), lbl(75, 135, 'Variable pump', 'middle', 10, false));
    kids.push(el('rect', { x: 150, y: 38, width: 52, height: 30, rx: 4, fill: c.relief ? 'var(--pressure)' : 'var(--surface-2)', 'fill-opacity': c.relief ? 0.4 : 1, stroke: 'var(--text)', 'stroke-width': 3 }), lbl(176, 58, 'Relief', 'middle', 11), line('M176 68 V90', railC, 3), line(c.relief ? 'M202 53 H225 V305' : 'M202 53 H225 V305', c.relief ? 'var(--return)' : 'var(--idle)', c.relief ? 6 : 3));
    kids.push(el('rect', { x: 30, y: 280, width: 70, height: 50, fill: 'none', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(65, 310, 'Tank', 'middle', 12), line('M100 305 H80', 'var(--idle)', 3));
    const valve = (x, name, labels, pos, key) => {
      const xs = [x, x + 36, x + 72], act = pos === 'up' || pos === 'curl' ? 0 : pos === 'down' || pos === 'dump' ? 2 : 1, g = [];
      xs.forEach((bx, i) => g.push(el('rect', { x: bx, y: 120, width: 36, height: 44, fill: i === act && !faultMode ? 'var(--accent)' : 'var(--surface)', 'fill-opacity': i === act && !faultMode ? 0.25 : 1, stroke: 'var(--text)', 'stroke-width': i === act && !faultMode ? 4 : 2 })));
      g.push(lbl(x + 54, 114, name, 'middle', 11), lbl(x + 18, 180, labels[0], 'middle', 9, false), lbl(x + 54, 180, labels[1], 'middle', 9, false), lbl(x + 90, 180, labels[2], 'middle', 9, false));
      return g;
    };
    if (st.pictorial && !faultMode) { kids.push(el('rect', { x: 255, y: 118, width: 110, height: 50, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(310, 148, 'Boom valve', 'middle', 12), el('rect', { x: 395, y: 118, width: 110, height: 50, rx: 8, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), lbl(450, 148, 'Bucket valve', 'middle', 12)); } else kids.push(...valve(255, 'Boom valve', ['raise', 'hold', 'lower'], st.boom, 'boom'), ...valve(395, 'Bucket valve', ['curl', 'hold', 'dump'], st.bucket, 'bucket'));
    // feeds
    kids.push(line('M310 90 V118', c.pressure.some((p) => p.startsWith('boom')) ? 'var(--pressure)' : railC, 5), line('M450 90 V118', c.pressure.some((p) => p.startsWith('bucket')) ? 'var(--pressure)' : railC, 5));
    // valve to cylinder lines
    const cyl = (x, name, key) => { const A = `${key}A`, B = `${key}B`; return [line(`M${x - 30} 168 V230 H${x + 5}`, col(A), wd(A)), line(`M${x + 90} 168 V240 H${x + 70}`, col(B), wd(B)), el('rect', { x, y: 220, width: 70, height: 40, rx: st.pictorial && !faultMode ? 10 : 2, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 3 }), el('line', { x1: x + 70, y1: 240, x2: x + 100, y2: 240, stroke: 'var(--text)', 'stroke-width': 6 }), lbl(x + 35, 245, name, 'middle', 11), lbl(x + 6, 276, 'cap', 'middle', 9, false), lbl(x + 64, 276, 'rod', 'middle', 9, false)]; };
    kids.push(...cyl(285, 'Boom', 'boom'), ...cyl(425, 'Bucket', 'bucket'));
    kids.push(line('M290 168 V305', c.ret.length && c.ret.some((r) => r.startsWith('boom')) ? 'var(--return)' : 'var(--idle)', c.ret.some((r) => r.startsWith('boom')) ? 6 : 3), line('M430 168 V305', c.ret.some((r) => r.startsWith('bucket')) ? 'var(--return)' : 'var(--idle)', c.ret.some((r) => r.startsWith('bucket')) ? 6 : 3));
    kids.push(lbl(560, 90, 'P', 'start', 12), lbl(560, 305, 'T', 'start', 12), lbl(320, 335, 'Red: pressure oil. Blue: return oil. Grey: not in use.', 'middle', 11, false));
    svg.replaceChildren(...kids);
    gB.btns.up && Object.entries(gB.btns).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.boom))); Object.entries(gK.btns).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === st.bucket))); pic.setAttribute('aria-pressed', String(st.pictorial));
    return c.text;
  }
  function renderFault() {
    const f = FAULTS[st.fault]; renderCircuit(true);
    faultBox.replaceChildren();
    const h3 = document.createElement('p'); h3.style.fontWeight = '600'; h3.textContent = `Case ${st.fault + 1} of ${FAULTS.length}`; const story = document.createElement('p'); story.id = 'fault-story'; story.textContent = f.story;
    const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'What is the fault?'); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin:.4rem 0';
    for (const [k, v] of Object.entries(FAULT_CHOICES)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = 'fc-' + k; b.textContent = v; b.setAttribute('aria-pressed', String(st.answered === k)); b.addEventListener('click', () => { st.answered = k; render(); }); g.append(b); }
    const next = document.createElement('button'); next.type = 'button'; next.className = 'btn secondary'; next.id = 'fault-next'; next.textContent = 'Next case'; next.addEventListener('click', () => { st.fault = (st.fault + 1) % FAULTS.length; st.answered = null; render(); });
    faultBox.append(h3, story, g, next);
    if (st.answered) return st.answered === f.answer ? `Correct. ${f.why}` : `Not quite: ${FAULT_CHOICES[st.answered].toLowerCase()} does not explain all the signs. Look again at the pressure and where the oil goes.`;
    return 'Read the case and choose the most likely fault.';
  }
  function render() {
    const text = st.tab === 'lib' ? renderLib() : st.tab === 'circuit' ? renderCircuit() : renderFault();
    if (msg.textContent !== text) msg.textContent = text;
    onUpdate && onUpdate({ ...st });
  }
  ready = true; render();
}
