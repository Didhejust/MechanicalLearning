// Station 3 rig: a mock scan tool's live data. Compare readings with normal ranges at idle, cruise and acceleration, then diagnose.
import { announce } from '../../../toolbox/tools/announce.js';
import { PIDS } from '../specs/pids.js';
import { SCENARIOS } from '../specs/scenarios.js';
import { CONDITIONS, flagPid, normalRange } from './physics.js';

const KEY = 'ml:livedata:sensors';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
const el = (tag, props = {}, kids = []) => { const n = document.createElement(tag); Object.assign(n, props); for (const k of [].concat(kids)) n.append(k); return n; };
const FLAG = { ok: 'OK', low: '▼ LOW', high: '▲ HIGH', wrong: '✗ WRONG' };

export function mountLiveDataRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const st = { sc: SCENARIOS.find((s) => !s.reference), cond: 'idle', seen: new Set(), result: null };
  const pick = el('div', { role: 'group' }); pick.setAttribute('aria-label', 'Choose a car'); pick.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.5rem';
  const pb = {};
  for (const s of SCENARIOS) { const b = el('button', { type: 'button', className: 'toggle', id: 'sc-' + s.id, textContent: s.reference ? 'Healthy reference car' : s.title }); b.addEventListener('click', () => { st.sc = s; st.cond = 'idle'; st.seen = new Set(['idle']); st.result = null; render(); announce(s.title); }); pb[s.id] = b; pick.append(b); }
  const sym = el('p', { id: 'symptom' });
  const cg = el('div', { role: 'group' }); cg.setAttribute('aria-label', 'Driving condition'); cg.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin:.4rem 0';
  const cb = {}; for (const c of CONDITIONS) { const b = el('button', { type: 'button', className: 'toggle', id: 'cond-' + c.id, textContent: c.label }); b.addEventListener('click', () => { st.cond = c.id; st.seen.add(c.id); render(); announce(c.label); }); cb[c.id] = b; cg.append(b); }
  const tableWrap = el('div'); tableWrap.style.overflowX = 'auto';
  const dx = el('div', { id: 'dx' });
  const out = el('div', { id: 'result', tabIndex: -1 }); out.hidden = true; out.style.cssText = 'margin:.8rem 0;padding:.8rem;border:3px solid var(--text);border-radius:var(--radius);background:var(--surface)';
  host.append(pick, sym, cg, tableWrap, dx, out);
  const hint = el('p', { textContent: 'Tip: switch between idle, cruise and acceleration. Some faults only show in one condition.' }); hint.style.cssText = 'font-size:.9rem;margin:.4rem 0'; host.insertBefore(hint, tableWrap);

  function renderTable() {
    const d = st.sc.data[st.cond], table = el('table', { id: 'pids' }); table.style.cssText = 'width:100%;border-collapse:collapse;font-size:.95rem';
    table.append(el('caption', { textContent: `Live data: ${CONDITIONS.find((c) => c.id === st.cond).label}`, style: 'text-align:left;font-weight:700;padding:.3rem 0' }));
    const th = el('tr'); ['Item', 'Reading', 'Normal', 'Check'].forEach((h) => th.append(el('th', { textContent: h, scope: 'col', style: 'text-align:left;padding:.3rem;border-bottom:2px solid var(--text)' }))); table.append(el('thead', {}, th));
    const body = el('tbody');
    for (const p of PIDS) {
      const v = d[p.id], flag = flagPid(p, st.cond, v), rng = normalRange(p, st.cond), tr = el('tr', { id: 'pid-' + p.id, className: flag === 'ok' ? '' : 'pid-bad' });
      tr.append(el('th', { textContent: p.label, scope: 'row', style: 'text-align:left;font-weight:600;padding:.3rem;border-bottom:1px solid var(--border)' }), el('td', { textContent: `${v}${p.unit ? ' ' + p.unit : ''}`, style: 'padding:.3rem;border-bottom:1px solid var(--border);font-family:var(--mono)' }), el('td', { textContent: rng ? `${rng[0]} to ${rng[1]}${p.unit ? ' ' + p.unit : ''}` : p.text, style: 'padding:.3rem;border-bottom:1px solid var(--border);color:var(--text-soft)' }), el('td', { textContent: FLAG[flag], className: 'flag', style: `padding:.3rem;border-bottom:1px solid var(--border);font-weight:${flag === 'ok' ? 400 : 800}` }));
      if (flag !== 'ok') tr.style.background = 'var(--warn-bg)'; body.append(tr);
    }
    table.append(body); tableWrap.replaceChildren(table);
  }
  function renderDx() {
    dx.replaceChildren();
    if (st.sc.reference) { dx.append(el('p', { textContent: st.sc.explain, className: 'callout' })); return; }
    const fs = el('fieldset', { id: 'dxset' }); fs.style.cssText = 'margin:.8rem 0;border:2px solid var(--border);border-radius:var(--radius);padding:.6rem'; fs.append(el('legend', { textContent: 'What is wrong with this car?', style: 'font-weight:700;padding:0 .4rem' }));
    st.sc.options.forEach((o) => { const lab = el('label', { style: 'display:block;padding:.25rem 0' }); lab.append(el('input', { type: 'radio', name: 'dx', value: o.id, id: 'dx-' + o.id, style: 'margin-right:.5rem', disabled: !!st.result }), document.createTextNode(o.label)); fs.append(lab); });
    const sub = el('button', { type: 'button', className: 'btn', id: 'submit', textContent: 'Submit diagnosis', disabled: true }); fs.addEventListener('change', () => { sub.disabled = !!st.result; });
    sub.addEventListener('click', () => { const v = fs.querySelector('input:checked'); if (v) submit(v.value); });
    if (st.result) sub.disabled = true; dx.append(fs, sub);
  }
  function submit(id) {
    const ok = id === st.sc.answer, lookedAt = st.seen.size; st.result = { ok, lookedAt }; const best = load(); if (ok) { best[st.sc.id] = true; save(best); }
    out.hidden = false; out.replaceChildren(el('h2', { textContent: ok ? '✓ Correct' : '✗ Not quite', style: 'margin:0 0 .3rem' }),
      el('p', { id: 'score', textContent: ok ? `Well done. You looked at ${lookedAt} of 3 driving conditions.` : `The answer was: ${st.sc.options.find((o) => o.id === st.sc.answer).label}.` }), el('p', { textContent: st.sc.explain }));
    const links = el('p'); links.append(document.createTextNode('Review: ')); st.sc.learn.forEach((l, i) => { if (i) links.append(document.createTextNode(' · ')); links.append(el('a', { href: '../../' + l.file, textContent: l.label })); }); out.append(links);
    announce(ok ? 'Correct' : 'Not quite'); render(); out.focus(); onUpdate && onUpdate({ scenario: st.sc.id, ok });
  }
  function render() {
    const best = load();
    Object.entries(pb).forEach(([id, b]) => { b.setAttribute('aria-pressed', String(id === st.sc.id)); const s = SCENARIOS.find((x) => x.id === id); b.textContent = (best[id] ? '✓ ' : '') + (s.reference ? 'Healthy reference car' : s.title); });
    Object.entries(cb).forEach(([id, b]) => b.setAttribute('aria-pressed', String(id === st.cond)));
    sym.textContent = `Complaint: ${st.sc.symptom}`; renderTable(); renderDx(); if (!st.result) out.hidden = true;
  }
  st.seen.add('idle'); render();
}
