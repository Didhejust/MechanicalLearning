// Data-driven quiz. questions: [{ q, choices:[...], answer:index, explain, station? }]
// For true/false use choices ['True','False'].
// mountInspection(el, questions, { title, onComplete({score,total,missed}), stationLink(q)->{href,label} })
export function mountInspection(el, questions, { title = 'Inspection', onComplete, stationLink } = {}) {
  el.classList.add('inspection');
  let idx = 0, score = 0, missed = [];
  const heading = document.createElement('h2'); heading.textContent = title;
  const body = document.createElement('div');
  el.replaceChildren(heading, body);

  function show() {
    if (idx >= questions.length) return finish();
    const q = questions[idx];
    body.innerHTML = '';
    const fs = document.createElement('fieldset');
    const lg = document.createElement('legend');
    lg.textContent = `Question ${idx + 1} of ${questions.length}: ${q.q}`;
    fs.append(lg);
    const fb = document.createElement('div');
    fb.className = 'feedback'; fb.setAttribute('aria-live', 'polite'); fb.hidden = true;
    const btns = q.choices.map((c, n) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'choice'; b.textContent = c;
      b.addEventListener('click', () => answer(n));
      fs.append(b); return b;
    });
    function answer(n) {
      const ok = n === q.answer;
      if (ok) score++; else missed.push(q);
      btns.forEach((b, k) => {
        b.disabled = true;
        if (k === q.answer) b.classList.add('correct');
        else if (k === n) b.classList.add('wrong');
      });
      btns[q.answer].append(' ✓');
      if (!ok) btns[n].append(' ✗');
      fb.hidden = false;
      fb.textContent = (ok ? 'Correct! ' : 'Not quite. ') + (q.explain || '');
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button'; nextBtn.className = 'btn';
      nextBtn.textContent = idx + 1 < questions.length ? 'Next question' : 'See results';
      nextBtn.addEventListener('click', () => { idx++; show(); });
      body.append(nextBtn);
      nextBtn.focus();
    }
    body.append(fs, fb);
  }

  function finish() {
    body.innerHTML = '';
    const total = questions.length;
    const p = document.createElement('p');
    p.className = 'score';
    p.textContent = `You scored ${score} out of ${total}.`;
    body.append(p);
    if (missed.length) {
      const h = document.createElement('p'); h.textContent = 'Worth another look:';
      const div = document.createElement('div'); div.className = 'misses';
      for (const q of missed) {
        const row = document.createElement('p');
        row.textContent = q.q + ' ';
        const info = stationLink && stationLink(q);
        if (info) { const a = document.createElement('a'); a.href = info.href; a.textContent = info.label; row.append(a); }
        div.append(row);
      }
      body.append(h, div);
    } else {
      const g = document.createElement('p'); g.textContent = 'Perfect score. Nice work!'; body.append(g);
    }
    const again = document.createElement('button');
    again.type = 'button'; again.className = 'btn secondary'; again.textContent = 'Try again';
    again.addEventListener('click', () => { idx = 0; score = 0; missed = []; show(); });
    body.append(again);
    p.tabIndex = -1; p.focus();
    onComplete && onComplete({ score, total, missed });
  }
  show();
}
