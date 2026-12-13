// Pure helpers for the progress page. `read` supplies the saved data so this stays testable without a browser:
// read.done(bayId) -> array of finished station ids, read.passed(bayId) -> true when the final inspection was passed.
export function summarize(bays, categories, read) {
  const open = bays.filter((b) => b.status === 'open');
  const rows = open.map((b) => {
    const done = Math.min(b.stations, new Set(read.done(b.id)).size), passed = !!read.passed(b.id);
    return { id: b.id, title: b.title, category: b.category, path: b.path, total: b.stations, done, passed, state: passed ? 'passed' : done > 0 ? 'started' : 'new' };
  });
  const groups = categories.map((c) => ({ id: c.id, label: c.label, rows: rows.filter((r) => r.category === c.id) })).filter((g) => g.rows.length);
  const totals = { bays: rows.length, stations: rows.reduce((n, r) => n + r.total, 0), done: rows.reduce((n, r) => n + r.done, 0), passed: rows.filter((r) => r.passed).length, started: rows.filter((r) => r.state === 'started').length };
  const next = rows.find((r) => r.state === 'started') || rows.find((r) => r.state === 'new') || null;
  return { rows, groups, totals, next };
}
export const percent = (done, total) => (total ? Math.round((done / total) * 100) : 0);
/** Every storage key this site uses for progress. Theme and unit choices are not progress and are left alone. */
export const isProgressKey = (k) => /^ml:(progress|passed):/.test(k) || k === 'ml:cases:diagnostics' || k === 'ml:last';
