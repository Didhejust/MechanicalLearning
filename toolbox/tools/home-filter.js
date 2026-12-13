// Pure helpers for the home page search and filters, so they can be tested without a browser.
export const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ');
export const termsOf = (q) => norm(q).split(/[^a-z0-9]+/).filter(Boolean);
/** The text a search looks in: title, blurb, tags and area name. */
export const searchText = (item, areaLabel = '') => norm([item.title, item.blurb, item.tags || '', areaLabel].join(' '));
/** Every typed word must appear somewhere in the text (a word may be the start of a longer one). */
export const matchesQuery = (text, q) => termsOf(q).every((t) => text.includes(t));
export const stateOf = (passed, doneCount) => (passed ? 'passed' : doneCount > 0 ? 'started' : 'new');
export const AREAS_ALL = 'all', AREA_TOOLS = 'tools', STATUSES = ['all', 'new', 'started', 'passed'];
/**
 * Decide which bays and tools to show.
 * filters: { q, area ('all' | category id | 'tools'), status ('all' | 'new' | 'started' | 'passed') }
 * stateFor(bay) -> 'new' | 'started' | 'passed'
 */
export function applyFilters({ bays, tools, categories }, { q = '', area = AREAS_ALL, status = 'all' }, stateFor) {
  const label = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  const showBays = area !== AREA_TOOLS, showTools = (area === AREAS_ALL || area === AREA_TOOLS) && status === 'all';
  const b = showBays ? bays.filter((x) => (area === AREAS_ALL || x.category === area) && (status === 'all' || (x.status === 'open' && stateFor(x) === status)) && matchesQuery(searchText(x, label[x.category]), q)) : [];
  const t = showTools ? tools.filter((x) => matchesQuery(searchText(x, 'workbench calculator'), q)) : [];
  return { bays: b, tools: t };
}
export function parseParams(search, categories) {
  const p = new URLSearchParams(search), areas = new Set([AREAS_ALL, AREA_TOOLS, ...categories.map((c) => c.id)]);
  const area = p.get('area'), status = p.get('show');
  return { q: (p.get('q') || '').slice(0, 80), area: areas.has(area) ? area : AREAS_ALL, status: STATUSES.includes(status) ? status : 'all' };
}
export function buildParams({ q = '', area = AREAS_ALL, status = 'all' }) {
  const p = new URLSearchParams(); if (q.trim()) p.set('q', q.trim()); if (area !== AREAS_ALL) p.set('area', area); if (status !== 'all') p.set('show', status);
  const s = p.toString(); return s ? '?' + s : '';
}
export const countText = (nb, nt) => {
  if (!nb && !nt) return 'No matches';
  const parts = []; if (nb) parts.push(`${nb} ${nb === 1 ? 'bay' : 'bays'}`); if (nt) parts.push(`${nt} ${nt === 1 ? 'tool' : 'tools'}`);
  return `Showing ${parts.join(' and ')}`;
};
