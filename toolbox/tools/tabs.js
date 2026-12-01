// Accessible tablist. tabs: [{ id, label, root, onShow }]. Buttons get id "tab-<id>", panels "panel-<id>".
// Arrow keys, Home and End move between tabs. Returns { select(index), get current() }.
export function mountTabs(host, { label = 'Topics', tabs, onChange } = {}) {
  const list = document.createElement('div');
  list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', label);
  list.style.cssText = 'display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.8rem';
  host.append(list);
  let current = 0;
  const items = tabs.map((t, i) => {
    const tab = document.createElement('button');
    tab.type = 'button'; tab.className = 'toggle'; tab.id = 'tab-' + t.id; tab.textContent = t.label;
    tab.setAttribute('role', 'tab'); tab.setAttribute('aria-controls', 'panel-' + t.id);
    tab.addEventListener('click', () => select(i, false));
    list.append(tab);
    const panel = document.createElement('div');
    panel.id = 'panel-' + t.id; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0; panel.append(t.root); host.append(panel);
    return { ...t, tab, panel };
  });
  function select(i, focus) {
    current = i;
    items.forEach((s, n) => { const on = n === i; s.tab.setAttribute('aria-selected', String(on)); s.tab.setAttribute('aria-pressed', String(on)); s.tab.tabIndex = on ? 0 : -1; s.panel.hidden = !on; });
    items[i].onShow && items[i].onShow();
    onChange && onChange(i, items[i].id);
    if (focus) items[i].tab.focus();
  }
  list.addEventListener('keydown', (e) => {
    const map = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: items.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault(); select((map[e.key] + items.length) % items.length, true);
  });
  select(0, false);
  return { select: (i) => select(i, false), get current() { return current; } };
}
