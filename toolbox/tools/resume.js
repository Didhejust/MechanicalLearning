// "Continue where you left off": remember the last station or tool page visited, and read it back safely.
export const LAST_KEY = 'ml:last';
// Only site pages of the shapes we create are accepted, so stored data can never point anywhere else.
const SAFE_REL = /^(bays|workbench)\/[a-z0-9-]+(\/[a-z0-9-]+)*\/[a-z0-9-]+\.html$|^(bays|workbench)\/[a-z0-9-]+\/index\.html$/;
const clip = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
/** Build the record to save. kind is 'station' or 'tool'. Returns null if the path is not an ordinary site page. */
export function makeLast({ kind, id, rel, title, station }) {
  if ((kind !== 'station' && kind !== 'tool') || !SAFE_REL.test(rel || '') || !id || !/^[a-z0-9-]+$/.test(id)) return null;
  return { kind, id, rel, title: clip(title, 120), station: Number.isInteger(station) ? station : null };
}
/** Read a saved record back, checking it against the bays and tools that exist now. Returns null if it is stale or malformed. */
export function readLast(raw, bays, tools) {
  let o; try { o = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch { return null; }
  if (!o || typeof o !== 'object') return null;
  const clean = makeLast(o); if (!clean) return null;
  if (clean.kind === 'station') { const b = bays.find((x) => x.id === clean.id && x.status === 'open'); return b && clean.rel.startsWith(b.path) ? { ...clean, parent: b.title, overview: b.path + 'index.html' } : null; }
  const t = tools.find((x) => x.id === clean.id && x.status === 'open'); return t && clean.rel.startsWith(t.path) ? { ...clean, parent: 'Workbench', overview: t.path + 'index.html' } : null;
}
/** Path of the current page relative to the site root, or null when it cannot be worked out. */
export function relPath(pathname, basePathname) { return pathname.startsWith(basePathname) ? pathname.slice(basePathname.length) : null; }
