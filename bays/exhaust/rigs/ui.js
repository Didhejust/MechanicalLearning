// Small helpers shared by the exhaust rigs.
import { el } from '../../../toolbox/tools/svg.js';
import { createSlider } from '../../../toolbox/tools/slider.js';
export { el };
export const lbl = (x, y, t, a = 'middle', sz = 12, b = true, fill = 'var(--text)') => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill }, [t]);
export const mkSlider = (id, label, min, max, step, v, unit, format) => { const s = createSlider({ label, min, max, step, value: v, unit, format }); s.el.id = id; return s; };
/** A group of toggle buttons where one is pressed. items: { key: text }. Returns { g, btns, mark(key) }. */
export function btnGroup(name, items, pre, onPick) {
  const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', name); g.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.3rem 0';
  const l = document.createElement('span'); l.textContent = name + ':'; l.style.fontWeight = 600; g.append(l);
  const btns = {};
  for (const [k, text] of Object.entries(items)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = `${pre}-${k}`; b.textContent = text; b.addEventListener('click', () => onPick(k)); g.append(b); btns[k] = b; }
  return { g, btns, mark: (key) => { for (const [k, b] of Object.entries(btns)) b.setAttribute('aria-pressed', String(k === key)); } };
}
export function presetRow(list, apply) {
  const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.4rem';
  for (const [id, text, vals] of list) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = id; b.textContent = text; b.addEventListener('click', () => apply(vals)); row.append(b); }
  return row;
}
export function toggleBtn(id, text, on) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle'; b.id = id; b.textContent = text; b.addEventListener('click', on); return b; }
export const readoutBox = () => { const d = document.createElement('div'); d.className = 'readouts'; return { el: d, set: (rows) => { d.innerHTML = rows.map(([k, n, v]) => `<div class="readout"><b id="ro-${k}">${v}</b><span>${n}</span></div>`).join(''); } }; };
export const messageBox = (id) => { const p = document.createElement('p'); p.className = 'callout'; p.setAttribute('role', 'status'); p.id = id; return p; };
