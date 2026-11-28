// Drawer showing details for a clicked diagram part.
// parts: { id: { name, does, analogy, wrong } }
import { announce } from './announce.js';
export function mountPartsPanel(el, parts) {
  el.classList.add('parts-panel'); el.hidden = true;
  el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Part details'); el.tabIndex = -1;
  function show(id, { focus = true } = {}) {
    const p = parts[id]; if (!p) return;
    el.innerHTML = `<h3></h3><dl><dt>What it does</dt><dd></dd><dt>Everyday comparison</dt><dd></dd><dt>What goes wrong</dt><dd></dd></dl>
      <button type="button" class="btn secondary">Close</button>`;
    el.querySelector('h3').textContent = p.name;
    const dd = el.querySelectorAll('dd');
    dd[0].textContent = p.does; dd[1].textContent = p.analogy; dd[2].textContent = p.wrong;
    el.querySelector('button').addEventListener('click', hide);
    el.hidden = false;
    announce(`${p.name} details shown`);
    if (focus) el.focus();
  }
  function hide() { el.hidden = true; }
  /** Make an SVG node a keyboard-operable button opening this part. */
  function bind(node, id) {
    const p = parts[id];
    node.setAttribute('role', 'button'); node.setAttribute('tabindex', '0');
    node.setAttribute('aria-label', `${p.name}: show details`);
    node.addEventListener('click', () => show(id));
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(id); } });
  }
  return { show, hide, bind };
}
