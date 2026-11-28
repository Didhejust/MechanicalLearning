// <dfn data-term="pressure">pressure</dfn> gets a tap/hover/focus tooltip from the terms object.
export function initGlossary(terms, root = document) {
  let tip = null, owner = null;
  const hide = () => { tip?.remove(); tip = null; owner = null; };
  const show = (node) => {
    const def = terms[node.dataset.term];
    if (!def) return;
    hide();
    tip = document.createElement('div');
    tip.className = 'gloss-tip'; tip.setAttribute('role', 'tooltip'); tip.id = 'gloss-tip';
    tip.textContent = def;
    document.body.append(tip);
    const r = node.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(r.left + scrollX, scrollX + innerWidth - 296)) + 'px';
    tip.style.top = (r.bottom + scrollY + 6) + 'px';
    node.setAttribute('aria-describedby', 'gloss-tip');
    owner = node;
  };
  root.querySelectorAll('dfn[data-term]').forEach((n) => {
    n.tabIndex = 0;
    n.addEventListener('mouseenter', () => show(n));
    n.addEventListener('mouseleave', () => { if (document.activeElement !== n) hide(); });
    n.addEventListener('focus', () => show(n));
    n.addEventListener('blur', hide);
    n.addEventListener('click', () => (owner === n ? hide() : show(n)));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
}
