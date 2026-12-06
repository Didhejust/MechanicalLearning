// Site shell: skip link, header + breadcrumb, footer, theme toggle, home bay cards.
// Pages set <body data-root="../" data-bay="hydraulics" data-station="2" data-station-title="..." data-math>.
import { BAYS, CATEGORIES } from './bay-board.js';
import { TOOLS } from './workbench-board.js';
import { mountMathToggle } from './tools/math-toggle.js';
import { getProgress, isPassed } from './tools/station-nav.js';
import { getUnits, setUnits, initUnits } from './tools/units.js';
import { announce } from './tools/announce.js';

const root = document.body.dataset.root || './';
const THEME_KEY = 'ml:theme';

function applyTheme(t) { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }
try { applyTheme(localStorage.getItem(THEME_KEY)); } catch {}

function isDark() {
  const t = document.documentElement.dataset.theme;
  return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
}

function buildHeader() {
  const d = document.body.dataset;
  const header = document.createElement('header');
  header.className = 'site-header';
  const crumbs = ['<a href="' + root + 'index.html">Shop</a>'];
  const bay = BAYS.find((b) => b.id === d.bay);
  if (bay) {
    const bayHref = root + bay.path + 'index.html';
    crumbs.push(d.station ? `<a href="${bayHref}">${bay.title}</a>` : `<span aria-current="page">${bay.title}</span>`);
  }
  if (d.station) crumbs.push(`<span aria-current="page">Station ${d.station}</span>`);
  const tool = TOOLS.find((t) => t.id === d.tool);
  if (tool) crumbs.push(`<a href="${root}workbench/index.html">Workbench</a>`, `<span aria-current="page">${tool.title}</span>`);
  else if ('workbench' in d) crumbs.push('<span aria-current="page">Workbench</span>');
  else if ('progress' in d) crumbs.push('<span aria-current="page">Progress</span>');
  header.innerHTML = `<div class="wrap">
    <a class="site-name" href="${root}index.html">MechanicalLearning</a>
    <nav class="breadcrumb" aria-label="Breadcrumb">${crumbs.join(' › ')}</nav>
    <div class="header-tools"></div></div>`;
  const tools = header.querySelector('.header-tools');
  const wb = document.createElement('a'); wb.className = 'header-link'; wb.href = root + 'workbench/index.html'; wb.textContent = 'Workbench';
  if ('workbench' in d || d.tool) wb.setAttribute('aria-current', 'true');
  tools.append(wb);
  const pg = document.createElement('a'); pg.className = 'header-link'; pg.href = root + 'progress/index.html'; pg.textContent = 'Progress';
  if ('progress' in d) pg.setAttribute('aria-current', 'true');
  tools.append(pg);
  if ('math' in d) mountMathToggle(tools);
  const theme = document.createElement('button');
  theme.type = 'button'; theme.className = 'toggle';
  const sync = () => { theme.setAttribute('aria-pressed', String(isDark())); theme.textContent = 'Dark mode'; };
  theme.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    sync();
  });
  sync(); tools.append(theme);
  if (d.station || d.tool) {
    const units = document.createElement('button');
    units.type = 'button'; units.className = 'toggle'; units.id = 'units-toggle'; units.textContent = 'Imperial units';
    units.setAttribute('aria-describedby', 'units-note');
    const note = document.createElement('span'); note.id = 'units-note'; note.className = 'sr-only';
    note.textContent = 'Switches the numbers inside the interactive diagrams between metric and imperial. Explanatory text keeps its units.';
    const usync = () => units.setAttribute('aria-pressed', String(getUnits() === 'imperial'));
    units.addEventListener('click', () => { setUnits(getUnits() === 'imperial' ? 'metric' : 'imperial'); usync(); announce(getUnits() === 'imperial' ? 'Imperial units' : 'Metric units'); });
    usync(); tools.append(units, note);
  }
  return header;
}

function buildFooter() {
  const f = document.createElement('footer');
  f.className = 'site-footer';
  f.innerHTML = '<div class="wrap">MechanicalLearning — free, open lessons on how vehicles work. No tracking, no ads.</div>';
  return f;
}

function progressText(b) {
  if (isPassed(b.id)) return '★ Passed inspection';
  const n = getProgress(b.id).length;
  return n ? `${n} of ${b.stations} stations done` : 'Open';
}

function cardFor(b) {
  const li = document.createElement('li');
  const open = b.status === 'open';
  const inner = `<img src="${root}${b.decal}" alt="" width="56" height="56">
    <h3>${b.title}</h3><p>${b.blurb}</p>
    <span class="tag${open && isPassed(b.id) ? ' done' : ''}">${open ? progressText(b) : 'Bay under construction'}</span>`;
  if (open) li.innerHTML = `<a class="card" href="${root}${b.path}index.html">${inner}</a>`;
  else li.innerHTML = `<div class="card coming-soon" aria-disabled="true">${inner}</div>`;
  return li;
}

function toolCardFor(t) {
  const li = document.createElement('li');
  const open = t.status === 'open';
  const inner = `<img src="${root}${t.decal}" alt="" width="56" height="56"><h3>${t.title}</h3><p>${t.blurb}</p><span class="tag">${open ? 'Open' : 'Coming soon'}</span>`;
  li.innerHTML = open ? `<a class="card" href="${root}${t.path}index.html">${inner}</a>` : `<div class="card coming-soon" aria-disabled="true">${inner}</div>`;
  return li;
}

function renderHome(host) {
  host.innerHTML = '';
  for (const c of CATEGORIES) {
    const bays = BAYS.filter((b) => b.category === c.id);
    if (!bays.length) continue;
    const sec = document.createElement('section');
    sec.className = 'category';
    sec.setAttribute('aria-labelledby', 'cat-' + c.id);
    sec.innerHTML = `<h2 id="cat-${c.id}">${c.label}</h2><ul class="card-grid"></ul>`;
    const ul = sec.querySelector('ul');
    bays.forEach((b) => ul.append(cardFor(b)));
    host.append(sec);
  }
  const wbSec = document.createElement('section');
  wbSec.className = 'category workbench-band'; wbSec.setAttribute('aria-labelledby', 'cat-workbench');
  wbSec.innerHTML = '<h2 id="cat-workbench">Workbench</h2><p>Practical calculators for real jobs. Everything runs in your browser.</p><ul class="card-grid"></ul>';
  TOOLS.forEach((t) => wbSec.querySelector('ul').append(toolCardFor(t)));
  host.append(wbSec);
}

// Landing page of the Workbench: <div id="tool-cards"></div>.
export function renderTools(host) { host.innerHTML = ''; const ul = document.createElement('ul'); ul.className = 'card-grid'; TOOLS.forEach((t) => ul.append(toolCardFor(t))); host.append(ul); }

// "Related bays" strip on a bay overview page (body has data-bay but no data-station).
function renderRelated() {
  const d = document.body.dataset;
  if (d.tool) { const tool = TOOLS.find((t) => t.id === d.tool), m = document.getElementById('main'); if (tool && m && tool.related.length) { const sec = document.createElement('section'); sec.className = 'related-bays'; sec.setAttribute('aria-labelledby', 'related-h'); sec.innerHTML = '<h2 id="related-h">Related bays</h2><ul class="card-grid"></ul>'; tool.related.forEach((id) => { const r = BAYS.find((b) => b.id === id); if (r) sec.querySelector('ul').append(cardFor(r)); }); m.append(sec); } return; }
  if (!d.bay || d.station) return;
  const bay = BAYS.find((b) => b.id === d.bay);
  const main = document.getElementById('main');
  if (!bay || !main || !(bay.related || []).length) return;
  const sec = document.createElement('section');
  sec.className = 'related-bays';
  sec.setAttribute('aria-labelledby', 'related-h');
  sec.innerHTML = '<h2 id="related-h">Related bays</h2><ul class="card-grid"></ul>';
  const ul = sec.querySelector('ul');
  for (const id of bay.related) {
    const r = BAYS.find((b) => b.id === id);
    if (r) ul.append(cardFor(r));
  }
  main.append(sec);
}

// Diagrams keep a readable size on phones: each rig SVG sits in a wrapper that scrolls sideways when the screen is narrower than the drawing.
function wrapSvg(svg) {
  if (svg.parentElement && svg.parentElement.classList.contains('svg-scroll')) return;
  const box = document.createElement('div'); box.className = 'svg-scroll';
  box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Diagram. Scrolls sideways on small screens.');
  const hint = document.createElement('p'); hint.className = 'svg-hint'; hint.hidden = true; hint.setAttribute('aria-hidden', 'true'); hint.textContent = '↔ Swipe the diagram sideways to see all of it';
  svg.replaceWith(box); box.append(svg); box.after(hint);
  const sync = () => { const over = box.scrollWidth > box.clientWidth + 1; hint.hidden = !over; if (over) box.tabIndex = 0; else box.removeAttribute('tabindex'); };
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(box); else sync();
}
function wrapAllSvgs(root) { root.querySelectorAll('.rig svg').forEach(wrapSvg); }
wrapAllSvgs(document);
new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches('svg') && n.closest('.rig')) wrapSvg(n); else wrapAllSvgs(n); } }).observe(document.body, { childList: true, subtree: true });

const skip = document.createElement('a');
skip.className = 'skip-link'; skip.href = '#main'; skip.textContent = 'Skip to main content';
document.body.prepend(skip, buildHeader());
initUnits();
document.body.append(buildFooter());
const home = document.getElementById('bay-cards');
if (home) renderHome(home);
const toolHost = document.getElementById('tool-cards');
if (toolHost) renderTools(toolHost);
renderRelated();
