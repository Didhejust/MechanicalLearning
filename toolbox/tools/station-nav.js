// Prev/next links, progress dots and completion tracking (localStorage ml:progress:<bayId>).
const key = (bayId) => `ml:progress:${bayId}`;
export function getProgress(bayId) {
  try { return JSON.parse(localStorage.getItem(key(bayId))) || []; } catch { return []; }
}
export function markComplete(bayId, stationId) {
  const p = getProgress(bayId);
  if (!p.includes(stationId)) p.push(stationId);
  try { localStorage.setItem(key(bayId), JSON.stringify(p)); } catch {}
}
export function setPassed(bayId, passed) { try { localStorage.setItem(`ml:passed:${bayId}`, passed ? '1' : '0'); } catch {} }
export function isPassed(bayId) { try { return localStorage.getItem(`ml:passed:${bayId}`) === '1'; } catch { return false; } }

/** stations: [{id,title,href}] with hrefs relative to the current page. */
export function mountStationNav(el, { bayId, stations, current, bayHref = '../index.html' }) {
  const i = stations.findIndex((s) => s.id === current);
  const prev = stations[i - 1], next = stations[i + 1];
  const done = getProgress(bayId);
  el.className = 'station-nav';
  el.setAttribute('aria-label', 'Station navigation');
  el.innerHTML = '';
  const link = (s, text, cls) => {
    const a = document.createElement('a');
    a.className = 'btn ' + cls; a.href = s ? s.href : bayHref;
    a.textContent = text; return a;
  };
  el.append(prev ? link(prev, '← ' + prev.title, 'secondary') : link(null, '← Bay overview', 'secondary'));
  const ul = document.createElement('ul'); ul.className = 'dots'; ul.setAttribute('aria-label', 'Progress');
  stations.forEach((s, n) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = s.href; a.textContent = String(n + 1);
    const isDone = done.includes(s.id);
    if (isDone) a.classList.add('done');
    if (s.id === current) a.setAttribute('aria-current', 'step');
    a.setAttribute('aria-label', `Station ${n + 1}: ${s.title}${isDone ? ' (complete)' : ''}`);
    li.append(a); ul.append(li);
  });
  el.append(ul);
  el.append(next ? link(next, next.title + ' →', '') : link(null, 'Bay overview →', ''));
}
