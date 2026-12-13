// Site shell: skip link, header + breadcrumb, footer, theme toggle, home bay cards.
// Pages set <body data-root="../" data-bay="hydraulics" data-station="2" data-station-title="..." data-math>.
import { BAYS, CATEGORIES } from './bay-board.js';
import { TOOLS } from './workbench-board.js';
import { mountMathToggle } from './tools/math-toggle.js';
import { getProgress, isPassed } from './tools/station-nav.js';
import { getUnits, setUnits, initUnits } from './tools/units.js';
import { announce } from './tools/announce.js';
import { applyFilters, stateOf, parseParams, buildParams, countText, AREAS_ALL, AREA_TOOLS } from './tools/home-filter.js';
import { LAST_KEY, makeLast, readLast, relPath } from './tools/resume.js';
import { summarize } from './tools/progress-summary.js';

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

const barFor = (done, total) => `<span class="bar" aria-hidden="true"><span style="width:${total ? Math.round((Math.min(done, total) / total) * 100) : 0}%"></span></span>`;
function cardFor(b) {
  const li = document.createElement('li');
  li.dataset.cat = b.category;
  const open = b.status === 'open';
  const done = open ? Math.min(b.stations, getProgress(b.id).length) : 0;
  const inner = `<span class="card-top"><span class="decal"><img src="${root}${b.decal}" alt="" width="56" height="56"></span>
    <span class="tag${open && isPassed(b.id) ? ' done' : ''}">${open ? progressText(b) : 'Bay under construction'}</span></span>
    <h3>${b.title}</h3><p>${b.blurb}</p>${open ? barFor(isPassed(b.id) ? b.stations : done, b.stations) : ''}`;
  if (open) li.innerHTML = `<a class="card bay-card" href="${root}${b.path}index.html">${inner}</a>`;
  else li.innerHTML = `<div class="card bay-card coming-soon" aria-disabled="true">${inner}</div>`;
  return li;
}

function toolCardFor(t) {
  const li = document.createElement('li');
  li.dataset.cat = 'workbench';
  const open = t.status === 'open';
  const inner = `<span class="card-top"><span class="decal"><img src="${root}${t.decal}" alt="" width="56" height="56"></span><span class="tag">${open ? 'Calculator' : 'Coming soon'}</span></span><h3>${t.title}</h3><p>${t.blurb}</p>`;
  li.innerHTML = open ? `<a class="card bay-card" href="${root}${t.path}index.html">${inner}</a>` : `<div class="card bay-card coming-soon" aria-disabled="true">${inner}</div>`;
  return li;
}

// Remember the last station or tool page, for "Continue where you left off" on the home page.
function recordVisit() {
  const d = document.body.dataset;
  if (!d.bay && !d.tool) return;
  if (d.bay && !d.station) return;
  if (d.tool && !TOOLS.some((t) => t.id === d.tool)) return;
  const rel = relPath(location.pathname, new URL(root, location.href).pathname);
  const h1 = document.querySelector('h1');
  const rec = makeLast({ kind: d.tool ? 'tool' : 'station', id: d.tool || d.bay, rel, title: h1 ? h1.textContent : '', station: d.station ? Number(d.station) : null });
  if (rec) try { localStorage.setItem(LAST_KEY, JSON.stringify(rec)); } catch {}
}

const AREA_ITEMS = () => [[AREAS_ALL, 'All areas'], ...CATEGORIES.filter((c) => BAYS.some((b) => b.category === c.id)).map((c) => [c.id, c.label]), [AREA_TOOLS, 'Workbench tools']];
const STATUS_ITEMS = [['all', 'All'], ['new', 'Not started'], ['started', 'In progress'], ['passed', 'Passed']];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Hero extras: shop numbers and the "continue" panel.
function renderHero() {
  const sum = summarize(BAYS, CATEGORIES, { done: getProgress, passed: isPassed });
  const stats = document.getElementById('hero-stats');
  if (stats) stats.innerHTML = `<li><b>${sum.totals.bays}</b><span>bays</span></li><li><b>${sum.totals.stations}</b><span>stations</span></li><li><b>${TOOLS.filter((t) => t.status === 'open').length}</b><span>calculators</span></li>` + (sum.totals.done ? `<li class="mine"><b>${sum.totals.done}</b><span>stations you finished</span></li>` : '');
  const host = document.getElementById('resume'); if (!host) return;
  let last = null; try { last = readLast(localStorage.getItem(LAST_KEY), BAYS, TOOLS); } catch {}
  const label = last && (last.station ? last.title : last.title);
  if (last) {
    const bay = BAYS.find((b) => b.id === last.id), meta = bay ? `${esc(bay.title)} · ${Math.min(bay.stations, getProgress(bay.id).length)} of ${bay.stations} stations done` : 'Workbench';
    host.innerHTML = `<h2 id="resume-h">Continue where you left off</h2><p class="resume-title">${esc(label)}</p><p class="resume-meta">${meta}</p>
      <p class="resume-actions"><a class="btn" href="${root}${last.rel}">Continue</a> <a class="btn secondary" href="${root}${last.overview}">${bay ? 'Bay overview' : 'Workbench'}</a></p>`;
    host.hidden = false;
  } else if (sum.next && sum.totals.done) {
    host.innerHTML = `<h2 id="resume-h">Continue where you left off</h2><p class="resume-title">${esc(sum.next.title)}</p><p class="resume-meta">${sum.next.done} of ${sum.next.total} stations done</p><p class="resume-actions"><a class="btn" href="${root}${sum.next.path}index.html">Continue</a></p>`;
    host.hidden = false;
  }
  const intro = document.getElementById('new-here'); if (intro && !host.hidden) intro.hidden = true;
}

function renderHome(host) {
  const st = parseParams(location.search, CATEGORIES);
  host.innerHTML = `<section class="home-tools" aria-labelledby="find-h"><h2 id="find-h">Find a bay</h2>
    <div class="search-row"><label for="home-q">Search bays and calculators</label>
      <div class="search-box"><input id="home-q" type="search" autocomplete="off" spellcheck="false" placeholder="Try brakes, airbag, turbo, oil change…" maxlength="80"><button type="button" class="btn secondary" id="home-clear" hidden>Clear</button></div></div>
    <div class="chip-row" role="group" aria-label="Filter by area" id="area-chips"></div>
    <div class="chip-row" role="group" aria-label="Filter by progress" id="status-chips"></div>
    <p id="home-count" class="home-count" role="status"></p></section><div id="home-results"></div>`;
  const q = host.querySelector('#home-q'), clear = host.querySelector('#home-clear'), count = host.querySelector('#home-count'), results = host.querySelector('#home-results');
  q.value = st.q;
  const chips = (id, items, key) => {
    const row = host.querySelector(id);
    for (const [v, text] of items) { const b = document.createElement('button'); b.type = 'button'; b.className = 'toggle chip'; b.dataset.value = v; b.textContent = text; b.addEventListener('click', () => { st[key] = v; update(true); }); row.append(b); }
  };
  chips('#area-chips', AREA_ITEMS(), 'area'); chips('#status-chips', STATUS_ITEMS, 'status');
  const stateFor = (b) => stateOf(isPassed(b.id), getProgress(b.id).length);
  let lastCount = '';
  function update(announceIt) {
    host.querySelectorAll('#area-chips .chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === st.area)));
    host.querySelectorAll('#status-chips .chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === st.status)));
    const r = applyFilters({ bays: BAYS, tools: TOOLS, categories: CATEGORIES }, st, stateFor);
    results.innerHTML = '';
    for (const c of CATEGORIES) {
      const bays = r.bays.filter((b) => b.category === c.id); if (!bays.length) continue;
      const sec = document.createElement('section'); sec.className = 'category'; sec.dataset.cat = c.id; sec.setAttribute('aria-labelledby', 'cat-' + c.id);
      sec.innerHTML = `<h2 id="cat-${c.id}">${c.label} <span class="cat-count">${bays.length}</span></h2><ul class="card-grid"></ul>`;
      bays.forEach((b) => sec.querySelector('ul').append(cardFor(b))); results.append(sec);
    }
    if (r.tools.length) {
      const wb = document.createElement('section'); wb.className = 'category workbench-band'; wb.dataset.cat = 'workbench'; wb.setAttribute('aria-labelledby', 'cat-workbench');
      wb.innerHTML = '<h2 id="cat-workbench">Workbench <span class="cat-count">' + r.tools.length + '</span></h2><p>Practical calculators for real jobs. Everything runs in your browser.</p><ul class="card-grid"></ul>';
      r.tools.forEach((t) => wb.querySelector('ul').append(toolCardFor(t))); results.append(wb);
    }
    if (!r.bays.length && !r.tools.length) {
      const e = document.createElement('div'); e.className = 'empty-state';
      e.innerHTML = '<p><strong>Nothing matches.</strong> Try fewer words, or a part name such as “brake”, “battery” or “turbo”.</p><button type="button" class="btn secondary" id="empty-clear">Clear search and filters</button>';
      e.querySelector('button').addEventListener('click', () => { st.q = ''; st.area = AREAS_ALL; st.status = 'all'; q.value = ''; update(true); q.focus(); });
      results.append(e);
    }
    clear.hidden = !(st.q || st.area !== AREAS_ALL || st.status !== 'all');
    const text = countText(r.bays.length, r.tools.length);
    if (text !== lastCount) { count.textContent = text; lastCount = text; }
    try { history.replaceState(null, '', location.pathname + buildParams(st) + location.hash); } catch {}
  }
  let timer; q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { st.q = q.value; update(); }, 150); });
  q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && q.value) { q.value = ''; st.q = ''; update(); } });
  clear.addEventListener('click', () => { st.q = ''; st.area = AREAS_ALL; st.status = 'all'; q.value = ''; update(); q.focus(); });
  update();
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
if (home) { renderHero(); renderHome(home); }
recordVisit();
const toolHost = document.getElementById('tool-cards');
if (toolHost) renderTools(toolHost);
renderRelated();
