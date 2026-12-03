// Generic case player: plays any case written in specs/cases.js. Pick tests, read results, diagnose, get scored.
import { announce } from '../../../toolbox/tools/announce.js';
import { canRun, lockedBy, testById, keyTests, scoreCase, totalMinutes } from './physics.js';

const KEY = 'ml:cases:diagnostics';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
const el = (tag, props = {}, kids = []) => { const n = document.createElement(tag); Object.assign(n, props); for (const k of [].concat(kids)) n.append(k); return n; };

export function mountCasePlayer(host, cases, { onUpdate } = {}) {
  host.classList.add('rig');
  const st = { c: null, done: [], result: null };
  const chooser = el('div', { id: 'chooser' }), play = el('div', { id: 'play' });
  play.hidden = true;
  host.append(chooser, play);

  function renderChooser() {
    const best = load(); chooser.replaceChildren(el('h2', { textContent: 'Choose a case file', style: 'margin:.2rem 0 .5rem' }));
    const ul = el('ul', { className: 'card-grid' }); ul.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(220px,1fr));margin:0';
    for (const c of cases) {
      const li = el('li'); const b = el('button', { type: 'button', className: 'card', id: 'case-' + c.id }); b.style.cssText = 'text-align:left;width:100%;cursor:pointer;font:inherit';
      b.append(el('span', { className: 'tag' + (best[c.id] != null ? ' done' : ''), textContent: best[c.id] != null ? `✓ Best score ${best[c.id]}` : c.bay }), el('h3', { textContent: c.title, style: 'margin:.4rem 0' }), el('span', { textContent: c.vehicle, style: 'font-size:.9rem' }));
      b.addEventListener('click', () => start(c)); li.append(b); ul.append(li);
    }
    chooser.append(ul);
  }
  function start(c) { st.c = c; st.done = []; st.result = null; chooser.hidden = true; play.hidden = false; renderPlay(); play.querySelector('h2').focus(); announce(`Case: ${c.title}`); }
  function renderPlay() {
    const c = st.c; play.replaceChildren();
    play.append(el('h2', { textContent: c.title, tabIndex: -1, style: 'margin:.2rem 0' }), el('p', { textContent: c.vehicle, style: 'margin:.1rem 0;font-weight:600' }), el('p', { textContent: `Complaint: ${c.complaint}`, id: 'complaint' }));
    const bar = el('p', { id: 'timebar', style: 'margin:.4rem 0;font-weight:600' }); play.append(bar);
    // tests
    play.append(el('h3', { textContent: 'Choose tests to run (each one takes workshop time)', style: 'margin:.6rem 0 .3rem' }));
    const tl = el('ul', { id: 'tests', style: 'list-style:none;padding:0;display:grid;gap:.3rem;margin:0' });
    for (const t of c.tests) {
      const li = el('li'); const done = st.done.includes(t.id), ok = canRun(t, st.done);
      const b = el('button', { type: 'button', className: 'btn secondary', id: 'test-' + t.id, textContent: `${done ? '✓ ' : ok ? '' : '🔒 '}${t.label} (${t.minutes} min)${!ok && !done ? ` · needs: ${lockedBy(c, t, st.done).join(', ')}` : ''}` });
      b.style.cssText = 'text-align:left;width:100%'; b.disabled = done || !ok; if (!ok && !done) b.setAttribute('aria-describedby', 'lockhelp');
      if (!st.result) b.addEventListener('click', () => run(t)); else b.disabled = true;
      li.append(b); tl.append(li);
    }
    play.append(tl, el('p', { id: 'lockhelp', textContent: '🔒 Some tests only make sense after an earlier one. Run the earlier test to unlock it.', style: 'font-size:.85rem;margin:.3rem 0' }));
    // log
    const log = el('ol', { id: 'log' }); log.setAttribute('aria-live', 'polite'); log.style.cssText = 'padding-left:1.2rem';
    st.done.forEach((id) => { const t = testById(c, id); const li = el('li', { style: 'margin:.3rem 0' }); li.append(el('strong', { textContent: t.label + ': ' }), document.createTextNode(t.result)); log.append(li); });
    play.append(el('h3', { textContent: 'Test log', style: 'margin:.6rem 0 .2rem' }), st.done.length ? log : el('p', { textContent: 'No tests run yet.', style: 'margin:0' }));
    // diagnosis
    if (!st.result) {
      const fs = el('fieldset', { id: 'dx', style: 'margin:.8rem 0;border:2px solid var(--border);border-radius:var(--radius);padding:.6rem' }); fs.append(el('legend', { textContent: 'Your diagnosis', style: 'font-weight:700;padding:0 .4rem' }));
      c.diagnoses.forEach((d) => { const lab = el('label', { style: 'display:block;padding:.25rem 0' }); lab.append(el('input', { type: 'radio', name: 'dx', value: d.id, id: 'dx-' + d.id, style: 'margin-right:.5rem' }), document.createTextNode(d.label)); fs.append(lab); });
      const sub = el('button', { type: 'button', className: 'btn', id: 'submit', textContent: 'Submit diagnosis', disabled: true });
      fs.addEventListener('change', () => { sub.disabled = false; });
      sub.addEventListener('click', () => { const v = fs.querySelector('input:checked'); if (v) submit(v.value); });
      play.append(fs, sub);
    } else renderResult();
    const back = el('button', { type: 'button', className: 'btn secondary', id: 'back', textContent: 'Back to the case list' }); back.style.marginTop = '.8rem';
    back.addEventListener('click', () => { play.hidden = true; chooser.hidden = false; renderChooser(); chooser.querySelector('button').focus(); });
    play.append(back);
    bar.textContent = `Time spent: ${totalMinutes(c, st.done)} minutes · Tests run: ${st.done.length}`;
    onUpdate && onUpdate({ caseId: c.id, done: [...st.done], result: st.result });
  }
  function run(t) { st.done.push(t.id); announce(`Result: ${t.result}`); renderPlay(); const next = play.querySelector('#tests button:not([disabled])'); if (next) next.focus({ preventScroll: true }); const log = play.querySelector('#log'); if (log) log.lastElementChild.scrollIntoView({ block: 'nearest' }); }
  function submit(id) {
    st.result = scoreCase(st.c, st.done, id); st.result.picked = id;
    const best = load(); if (best[st.c.id] == null || st.result.total > best[st.c.id]) { best[st.c.id] = st.result.total; save(best); }
    announce(st.result.correct ? `Correct. Score ${st.result.total}` : `Not quite. Score ${st.result.total}`); renderPlay(); play.querySelector('#result').focus();
  }
  function renderResult() {
    const c = st.c, r = st.result, box = el('div', { id: 'result', tabIndex: -1 }); box.style.cssText = 'margin:.8rem 0;padding:.8rem;border:3px solid var(--text);border-radius:var(--radius);background:var(--surface)';
    box.append(el('h3', { textContent: r.correct ? '✓ Correct diagnosis' : '✗ Not quite', style: 'margin:0 0 .3rem' }), el('p', { id: 'score', textContent: `Score: ${r.total} out of 100 · ${r.rating}`, style: 'font-weight:700;margin:.2rem 0' }));
    const ul = el('ul'); [`Diagnosis: ${r.diagnosisPoints} of 60${r.lucky ? ' (a lucky guess: you did not gather enough evidence first)' : ''}`, r.correct ? `Evidence and efficiency: ${r.bonus} of 40 (key tests found ${r.keyFound} of ${r.keyTotal}, ${r.wasted} minutes wasted on unhelpful tests)` : `Good process: ${r.processPoints} of 10 (key tests found ${r.keyFound} of ${r.keyTotal})`, `Total time: ${r.minutes} minutes`].forEach((t) => ul.append(el('li', { textContent: t })));
    box.append(ul, el('p', { textContent: `Why: ${r.explanation}` }));
    if (!r.correct) { const right = c.diagnoses.find((d) => d.correct); box.append(el('p', { textContent: `The right answer was: ${right.label}. ${right.why}` })); }
    box.append(el('p', { textContent: 'The key tests: ' + keyTests(c).map((t) => t.label).join(' → ') }));
    const links = el('p'); links.append(document.createTextNode('Review the system: ')); c.learn.forEach((l, i) => { if (i) links.append(document.createTextNode(' · ')); links.append(el('a', { href: '../../' + l.file, textContent: l.label })); }); box.append(links);
    const again = el('button', { type: 'button', className: 'btn', id: 'retry', textContent: 'Try this case again' }); again.addEventListener('click', () => start(c)); box.append(again);
    play.append(box);
  }
  renderChooser();
}
