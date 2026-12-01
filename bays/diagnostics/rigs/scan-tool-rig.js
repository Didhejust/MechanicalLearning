// Station 2 rig: a mock OBD-II scan tool. Read stored codes on four vehicles, decode any code, jump to the right station.
import { announce } from '../../../toolbox/tools/announce.js';
import { CODES, VEHICLES } from '../specs/codes.js';
import { decodeCode, isValidCode } from './physics.js';

export function mountScanToolRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const st = { veh: VEHICLES[0].id, cleared: false, code: null };
  const el = (tag, props = {}, kids = []) => { const n = document.createElement(tag); Object.assign(n, props); for (const k of [].concat(kids)) n.append(k); return n; };
  const vehGroup = el('div', { role: 'group' }); vehGroup.setAttribute('aria-label', 'Choose a vehicle'); vehGroup.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.6rem';
  const vb = {};
  for (const v of VEHICLES) { const b = el('button', { type: 'button', className: 'toggle', id: 'veh-' + v.id, textContent: v.title }); b.addEventListener('click', () => { st.veh = v.id; st.cleared = false; render(); announce(v.title); }); vb[v.id] = b; vehGroup.append(b); }
  const note = el('p', { id: 'veh-note' }); note.style.margin = '.2rem 0 .6rem';
  const screen = el('div', { id: 'screen' }); screen.style.cssText = 'font-family:var(--mono);background:var(--surface-2);border:3px solid var(--text);border-radius:var(--radius);padding:.6rem .8rem;margin-bottom:.6rem';
  const list = el('ul', { id: 'code-list' }); list.style.cssText = 'list-style:none;padding:0;margin:.3rem 0;display:grid;gap:.3rem';
  const act = el('div'); act.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.4rem';
  const bClear = el('button', { type: 'button', className: 'btn secondary', id: 'clear', textContent: 'Clear codes' });
  const bRescan = el('button', { type: 'button', className: 'btn secondary', id: 'rescan', textContent: 'Drive and re-scan' });
  bClear.addEventListener('click', () => { st.cleared = true; render(); announce('Codes cleared'); });
  bRescan.addEventListener('click', () => { st.cleared = false; render(); announce('Codes returned'); });
  act.append(bClear, bRescan);
  screen.append(el('strong', { textContent: 'SCAN TOOL  ·  Read stored and pending codes' }), list, act);
  const form = el('form', { id: 'lookup' }); form.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:end;margin:.6rem 0';
  const label = el('label', { htmlFor: 'code-input', textContent: 'Or type any code to decode it (for example P0300, C0035, U0100)' }); label.style.cssText = 'display:block;font-weight:600;width:100%';
  const input = el('input', { type: 'text', id: 'code-input', maxLength: 5, autocomplete: 'off', spellcheck: false }); input.style.cssText = 'font-family:var(--mono);font-size:1.1rem;padding:.4rem;border:2px solid var(--border);border-radius:6px;width:8rem;text-transform:uppercase'; input.setAttribute('aria-describedby', 'decoded');
  const bDec = el('button', { type: 'submit', className: 'btn', id: 'decode', textContent: 'Decode' });
  form.append(label, input, bDec);
  form.addEventListener('submit', (e) => { e.preventDefault(); show(input.value); });
  const out = el('div', { id: 'decoded' }); out.setAttribute('role', 'status'); out.setAttribute('aria-live', 'polite'); out.style.cssText = 'padding:.8rem;border:2px solid var(--border);border-radius:var(--radius);background:var(--surface)';
  out.textContent = 'Pick a code from the scan tool above, or type one and press Decode.';
  const clue = el('p', { className: 'callout', textContent: 'A code is a clue, not a diagnosis. It tells you which system or circuit noticed a problem, not which part to replace. Always test before you repair.' });
  host.append(vehGroup, note, screen, form, out, clue);

  function show(raw) {
    st.code = String(raw).trim().toUpperCase(); const d = decodeCode(st.code); out.replaceChildren();
    if (!d) { out.append(el('p', { textContent: `“${st.code || ' '}” is not a valid trouble code. A code has five characters: a letter P, B, C or U, then a digit 0 to 3, then three more digits or letters (0 to 9, A to F). Try P0420.` })); announce('Not a valid code'); onUpdate && onUpdate({ code: st.code, valid: false }); return; }
    const row = el('div'); row.style.cssText = 'display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem'; row.setAttribute('aria-hidden', 'false');
    for (const p of d.parts) { const b = el('div'); b.style.cssText = 'border:2px solid var(--text);border-radius:8px;padding:.3rem .6rem;min-width:5rem;text-align:center;background:var(--surface-2)'; b.append(el('div', { textContent: p.ch, style: 'font:700 1.6rem var(--mono)' }), el('div', { textContent: p.what, style: 'font-size:.8rem' })); row.append(b); }
    out.append(el('h3', { textContent: `${d.code}: ${CODES[d.code] ? CODES[d.code].title : 'decoded'}`, style: 'margin:.2rem 0 .5rem' }), row);
    const dl = el('dl'); for (const [k, v] of [['System', d.systemName], ['Type', d.kindName], ...(d.subsystem ? [['Subsystem', d.subsystem]] : []), ['Fault number', `${d.faultNumber} (a specific fault within that group)`]]) { dl.append(el('dt', { textContent: k }), el('dd', { textContent: v })); } out.append(dl);
    const k = CODES[d.code];
    if (k) {
      out.append(el('p', { textContent: k.desc }));
      const ul = el('ul'); k.causes.forEach((c) => ul.append(el('li', { textContent: c }))); out.append(el('strong', { textContent: 'Common causes to test' }), ul);
      const a = el('a', { href: '../../' + k.link, textContent: `Learn more: ${k.label}` }); a.className = 'btn secondary'; a.id = 'learn-link'; out.append(a);
    } else out.append(el('p', { textContent: 'This code is not in our small list, but you can still read its structure above. Look the exact meaning up in the service information for the vehicle.' }));
    announce(`${d.code} decoded`); onUpdate && onUpdate({ code: d.code, valid: true, kind: d.kind, known: !!k });
  }
  function render() {
    const v = VEHICLES.find((x) => x.id === st.veh);
    Object.entries(vb).forEach(([id, b]) => b.setAttribute('aria-pressed', String(id === st.veh)));
    note.textContent = v.note; list.replaceChildren();
    if (st.cleared) { list.append(el('li', { textContent: 'No codes stored. (Codes cleared. The fault is still there, so they will come back after driving.)' })); }
    else v.codes.forEach(([code, status]) => { const li = el('li'); const b = el('button', { type: 'button', className: 'btn secondary', id: 'code-' + code, textContent: `${code}  ·  ${status.toUpperCase()}  ·  ${CODES[code].title}` }); b.style.cssText = 'text-align:left;width:100%'; b.addEventListener('click', () => { input.value = code; show(code); }); li.append(b); list.append(li); });
  }
  render();
}
