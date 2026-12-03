// Station 1 rig: the diagnostic loop as a clickable flowchart, plus a worked example you can step through.
import { el } from '../../../toolbox/tools/svg.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { NODES, LOOP_ORDER, EXAMPLE } from '../specs/loop.js';

const lbl = (x, y, t, a = 'middle', sz = 13, b = true) => el('text', { x, y, 'text-anchor': a, 'font-size': sz, 'font-weight': b ? 700 : 400, fill: 'var(--text)' }, [t]);
const POS = { verify: [30, 40], gather: [230, 40], theory: [430, 40], test: [430, 200], repair: [230, 200], confirm: [30, 200] };
const W = 180, H = 64;
export function mountLoopRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  const svg = el('svg', { viewBox: '0 0 640 310', role: 'group', 'aria-label': 'The diagnostic loop: verify the complaint, gather information, form a theory, test it, repair, and verify the repair. Dashed arrows show going back when a test fails or the fault is not fixed.' });
  host.append(svg);
  const st = { sel: null, step: EXAMPLE.start, visited: [EXAMPLE.start], detours: 0, done: false };
  const detail = document.createElement('div'); detail.className = 'callout'; detail.id = 'loop-detail'; detail.tabIndex = -1; detail.setAttribute('role', 'status');
  detail.textContent = 'Click or tab to a step in the flowchart to learn what it means.';
  const ex = document.createElement('div'); ex.id = 'example'; ex.style.cssText = 'margin-top:1rem;padding:.8rem;border:2px solid var(--border);border-radius:var(--radius);background:var(--surface)';
  const title = document.createElement('h2'); title.textContent = EXAMPLE.title; title.style.margin = '0 0 .4rem';
  const text = document.createElement('p'); text.id = 'example-text'; text.setAttribute('role', 'status');
  const choices = document.createElement('div'); choices.id = 'example-choices'; choices.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap';
  const prog = document.createElement('p'); prog.id = 'example-progress'; prog.style.cssText = 'margin:.5rem 0 0;font-size:.9rem';
  ex.append(title, text, choices, prog);
  host.append(detail, ex);

  const nodeGroups = {};
  function arrow(x1, y1, x2, y2, dashed, label, anchor = 'start') {
    const ang = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 10 * Math.cos(ang), hy = y2 - 10 * Math.sin(ang);
    return el('g', {}, [el('line', { x1, y1, x2: hx, y2: hy, stroke: 'var(--text)', 'stroke-width': 3, 'stroke-dasharray': dashed ? '6 5' : '' }), el('polygon', { points: `${x2},${y2} ${hx + 7 * Math.sin(ang)},${hy - 7 * Math.cos(ang)} ${hx - 7 * Math.sin(ang)},${hy + 7 * Math.cos(ang)}`, fill: 'var(--text)' }), ...(label ? [lbl((x1 + x2) / 2 + (anchor === 'start' ? 6 : -6), (y1 + y2) / 2 - 6, label, anchor, 11, false)] : [])]);
  }
  function draw() {
    const cur = EXAMPLE.steps[st.step] ? EXAMPLE.steps[st.step].node : null;
    const kids = [];
    kids.push(arrow(210, 72, 230, 72), arrow(410, 72, 430, 72), arrow(520, 104, 520, 200), arrow(430, 232, 410, 232), arrow(230, 232, 210, 232));
    kids.push(arrow(120, 200, 120, 104, true, 'not fixed? start again'), arrow(470, 200, 470, 104, true, 'test failed: new theory', 'end'));
    for (const id of LOOP_ORDER) {
      const [x, y] = POS[id], on = cur === id && !st.done, sel = st.sel === id;
      const g = el('g', { role: 'button', tabindex: '0', 'aria-label': `${NODES[id].label}: show details`, 'aria-pressed': String(sel), 'data-node': id, style: 'cursor:pointer' }, [
        el('rect', { x, y, width: W, height: H, rx: 10, fill: on ? 'var(--warn-bg)' : 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': sel || on ? 5 : 3 }),
        lbl(x + W / 2, y + H / 2 + 5, NODES[id].label, 'middle', 14), ...(on ? [lbl(x + W / 2, y - 6, '▼ you are here', 'middle', 11)] : [])]);
      g.addEventListener('click', () => select(id)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id); } });
      nodeGroups[id] = g; kids.push(g);
    }
    svg.replaceChildren(...kids);
  }
  function select(id) {
    st.sel = id; const n = NODES[id];
    detail.innerHTML = '<strong></strong><br><span></span><br><em></em>'; detail.querySelector('strong').textContent = n.label; detail.querySelector('span').textContent = n.does; detail.querySelector('em').textContent = 'Common mistake: ' + n.mistake;
    announce(n.label); draw();
    const g = svg.querySelector(`[data-node="${id}"]`); if (g) g.focus();
  }
  function goto(next, detour) {
    if (next === 'done') { st.done = true; announce('Loop complete'); } else { st.step = next; st.visited.push(next); if (detour) st.detours++; }
    renderExample(); draw();
  }
  function renderExample() {
    const s = EXAMPLE.steps[st.step];
    choices.replaceChildren();
    if (st.done) {
      text.textContent = 'Loop complete! You verified the complaint, gathered information, formed theories, tested them, repaired and verified. Notice that the loop can send you back when a test fails. That is normal.';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn secondary'; b.id = 'example-restart'; b.textContent = 'Walk through it again';
      b.addEventListener('click', () => { Object.assign(st, { step: EXAMPLE.start, visited: [EXAMPLE.start], detours: 0, done: false }); renderExample(); draw(); }); choices.append(b);
    } else {
      text.textContent = `${NODES[s.node].label}: ${s.text}`;
      const opts = s.choices || [{ label: 'Next step', next: s.next }];
      opts.forEach((o, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = i === 0 && !s.choices ? 'btn' : 'btn secondary'; b.id = s.choices ? `example-choice-${i}` : 'example-next'; b.textContent = o.label;
        b.addEventListener('click', () => { const tgt = EXAMPLE.steps[o.next]; const backward = tgt && LOOP_ORDER.indexOf(tgt.node) < LOOP_ORDER.indexOf(s.node); goto(o.next, backward); }); choices.append(b);
      });
    }
    prog.textContent = `Steps taken: ${st.visited.length}${st.detours ? ` · times sent back: ${st.detours}` : ''}`;
    onUpdate && onUpdate({ ...st });
  }
  draw(); renderExample();
}
