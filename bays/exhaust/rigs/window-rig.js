// Station 2 rig (two tabs): the three-way converter window with oxygen sensors, and closed-loop fuel trim.
import { el, lbl, mkSlider, btnGroup, presetRow, readoutBox, messageBox } from './ui.js';
import { announce } from '../../../toolbox/tools/announce.js';
import { mountTabs } from '../../../toolbox/tools/tabs.js';
import * as P from './physics.js';

export function mountWindowRig(host, { onUpdate } = {}) {
  host.classList.add('rig');
  let ready = false;
  const svg = el('svg', { viewBox: '0 0 640 320', role: 'img', 'aria-label': 'For the selected tab: a chart of how well the converter removes each pollutant at each air-fuel ratio with the oxygen sensor readings, or a bar showing how much fuel the computer is adding or taking away.' });
  host.append(svg);
  const st = { tab: 'window', afr: 14.7, temp: 500, cond: 'new', misfire: 0, err: 0, loop: 'closed' };
  // window tab
  const sA = mkSlider('sl-afr', 'Air-fuel ratio (air : fuel)', 12, 17.5, 0.1, 14.7, '', (v) => v.toFixed(1)), sT = mkSlider('sl-cat', 'Converter temperature', 100, 900, 10, 500, '°C'), sM = mkSlider('sl-misfire', 'Misfiring cylinders', 0, 10, 1, 0, '%');
  const gCond = btnGroup('Converter condition', Object.fromEntries(Object.entries(P.CONDITIONS).map(([k, v]) => [k, v[0]])), 'cd', (k) => { st.cond = k; render(); });
  const rowW = presetRow([['p-ideal', 'Ideal mixture', {}], ['p-rich', 'Running rich', { afr: 13.2 }], ['p-lean', 'Running lean', { afr: 16 }], ['p-cold', 'Cold start', { temp: 150 }], ['p-worn', 'Worn converter', { cond: 'worn' }], ['p-miss', 'Misfiring badly', { misfire: 10, temp: 750 }]], (vals) => {
    Object.assign(st, { afr: 14.7, temp: 500, cond: 'new', misfire: 0 }, vals); sA.set(st.afr, true); sT.set(st.temp, true); sM.set(st.misfire, true); render();
  });
  const winRoot = document.createElement('div'); winRoot.append(rowW, sA.el, sT.el, sM.el, gCond.g);
  // trim tab
  const sE = mkSlider('sl-err', 'How lean (+) or rich (−) the engine runs on its own', -35, 35, 1, 0, '%');
  const gLoop = btnGroup('Control', { closed: 'Closed loop', open: 'Open loop (no feedback)' }, 'lp', (k) => { st.loop = k; render(); });
  const rowT = presetRow([['p-fine', 'Healthy engine', { err: 0, loop: 'closed' }], ['p-leak', 'Small vacuum leak', { err: 15, loop: 'closed' }], ['p-big', 'Big vacuum leak', { err: 30, loop: 'closed' }], ['p-richer', 'Leaking injector', { err: -28, loop: 'closed' }], ['p-open', 'Leak, but no feedback', { err: 15, loop: 'open' }]], (vals) => {
    Object.assign(st, { err: 0, loop: 'closed' }, vals); sE.set(st.err, true); render();
  });
  const trimRoot = document.createElement('div'); trimRoot.append(rowT, sE.el, gLoop.g);
  mountTabs(host, { label: 'Converter topics', tabs: [{ id: 'window', label: 'Converter window', root: winRoot }, { id: 'trim', label: 'Fuel trim', root: trimRoot }], onChange: (i, id) => { st.tab = id; if (ready) render(); } });
  const ro = readoutBox(), msg = messageBox('window-msg'); host.append(ro.el, msg);
  let last = '';
  const f2 = (v) => v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3);
  function renderWindow() {
    const h = P.CONDITIONS[st.cond][1], lam = P.lambdaFromAfr(st.afr), temp = P.catTempC(st.temp, st.misfire), t = P.tailpipe({ lambda: lam, tempC: temp, health: h }), ratio = P.rearSwingRatio(h);
    const X0 = 40, W = 360, Y0 = 70, H = 170, X = (a) => X0 + ((a - 12) / 5.5) * W, Y = (e) => Y0 + H - e * H;
    const kids = [lbl(220, 18, 'How much of each gas the converter removes', 'middle', 13)];
    kids.push(el('rect', { x: X(14.7 * 0.99), y: Y0, width: X(14.7 * 1.01) - X(14.7 * 0.99), height: H, fill: 'var(--good)', 'fill-opacity': 0.2 }), lbl(X(14.7), Y0 - 8, 'window', 'middle', 11, true, 'var(--good)'));
    kids.push(el('line', { x1: X0, y1: Y0 + H, x2: X0 + W, y2: Y0 + H, stroke: 'var(--text)' }), el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 + H, stroke: 'var(--text)' }), lbl(X0 - 6, Y0 + 4, '100%', 'end', 10, false), lbl(X0 - 6, Y0 + H, '0', 'end', 10, false));
    const cur = [['nox', 'NOx', 'var(--accent)'], ['co', 'CO', 'var(--bad)'], ['hc', 'HC', 'var(--oil)']];
    for (const [k, n, c] of cur) { let d = ''; for (let a = 12; a <= 17.51; a += 0.1) { const e = P.converterEfficiency({ lambda: P.lambdaFromAfr(a), tempC: temp, health: h })[k]; d += `${d ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(e).toFixed(1)}`; } kids.push(el('path', { d, fill: 'none', stroke: c, 'stroke-width': 3, 'stroke-dasharray': k === 'hc' ? '3 4' : k === 'co' ? '8 4' : null })); }
    [12, 13, 14.7, 16, 17.5].forEach((a) => kids.push(lbl(X(a), Y0 + H + 16, a.toString(), 'middle', 10, false)));
    kids.push(lbl(X0 + W / 2, Y0 + H + 32, 'air-fuel ratio', 'middle', 11, false), lbl(X0 + 10, Y0 + 18, '— NOx', 'start', 11, true, 'var(--accent)'), lbl(X0 + 10, Y0 + 32, '– – CO', 'start', 11, true, 'var(--bad)'), lbl(X0 + 10, Y0 + 46, '··· HC', 'start', 11, true, 'var(--oil)'));
    kids.push(el('line', { x1: X(st.afr), y1: Y0 - 2, x2: X(st.afr), y2: Y0 + H, stroke: 'var(--text)', 'stroke-width': 3 }), el('circle', { cx: X(st.afr), cy: Y0 + H, r: 6, fill: 'var(--text)' }));
    // sensors
    const fv = P.narrowbandV(lam), rv = 0.45 + (fv - 0.45) * ratio, sx = [460, 550], sy = 70, sh = 170;
    [['Front O₂', fv], ['Rear O₂', rv]].forEach(([n, v], i) => { const x = sx[i]; kids.push(el('rect', { x, y: sy, width: 40, height: sh, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }), el('rect', { x, y: sy + sh - v * sh, width: 40, height: v * sh, fill: v > 0.55 ? 'var(--bad)' : v < 0.35 ? 'var(--accent)' : 'var(--good)', 'fill-opacity': 0.8 }), lbl(x + 20, sy - 8, n, 'middle', 11), lbl(x + 20, sy + sh + 16, `${v.toFixed(2)} V`, 'middle', 11)); });
    kids.push(lbl(520, 276, 'high = rich, low = lean', 'middle', 10, false));
    svg.replaceChildren(...kids);
    gCond.mark(st.cond);
    ro.set([['lambda', 'Lambda', lam.toFixed(2)], ['co', 'CO at the tailpipe', `${f2(t.out.co)} g/km`], ['hc', 'HC at the tailpipe', `${f2(t.out.hc)} g/km`], ['nox', 'NOx at the tailpipe', `${f2(t.out.nox)} g/km`], ['result', 'Against the limits', t.pass ? 'Pass' : 'Fail'], ['ratio', 'Rear to front swing', `${Math.round(ratio * 100)} %`], ['cattemp', 'Converter temperature', `${Math.round(temp)} °C`]]);
    const bits = [`At ${st.afr.toFixed(1)} to 1 (lambda ${lam.toFixed(2)}) with the converter at ${Math.round(temp)} °C the tailpipe gives ${f2(t.out.co)} g/km of CO, ${f2(t.out.hc)} g/km of HC and ${f2(t.out.nox)} g/km of NOx against limits of ${P.LIMITS.co}, ${P.LIMITS.hc} and ${P.LIMITS.nox}. Result: ${t.pass ? 'pass' : 'fail'}.`];
    if (temp < 300) bits.push('The converter is below its light-off temperature, so it is doing very little.');
    else if (lam < 0.99) bits.push('Rich: there is not enough oxygen to clean the CO and HC.'); else if (lam > 1.01) bits.push('Lean: the converter cannot reduce the NOx.');
    if (ratio >= P.P0420_RATIO) bits.push('The rear sensor now copies the front one, so the computer would set P0420.');
    if (temp >= P.CAT_DAMAGE_C) bits.push('This temperature is high enough to melt the converter. Misfires must be fixed quickly.');
    return bits.join(' ');
  }
  function renderTrim() {
    const r = P.fuelTrim({ errorPct: st.err, loop: st.loop }), X0 = 70, W = 500, X = (p) => X0 + ((p + 35) / 70) * W;
    const kids = [lbl(320, 18, 'Fuel the computer adds or takes away', 'middle', 13)];
    kids.push(el('rect', { x: X(-35), y: 110, width: X(-25) - X(-35), height: 36, fill: 'var(--bad)', 'fill-opacity': 0.2 }), el('rect', { x: X(25), y: 110, width: X(35) - X(25), height: 36, fill: 'var(--bad)', 'fill-opacity': 0.2 }), el('rect', { x: X(-25), y: 110, width: X(25) - X(-25), height: 36, fill: 'var(--surface-2)', stroke: 'var(--text)', 'stroke-width': 2 }));
    kids.push(el('line', { x1: X(0), y1: 104, x2: X(0), y2: 152, stroke: 'var(--text)', 'stroke-width': 2 }));
    const x1 = X(0), x2 = X(r.trim); kids.push(el('rect', { x: Math.min(x1, x2), y: 118, width: Math.abs(x2 - x1), height: 20, fill: Math.abs(r.trim) >= 20 ? 'var(--bad)' : 'var(--accent)', 'fill-opacity': 0.85 }));
    [-25, -10, 0, 10, 25].forEach((p) => kids.push(lbl(X(p), 170, `${p > 0 ? '+' : ''}${p}%`, 'middle', 11, false)));
    kids.push(lbl(X(-25), 100, 'limit', 'middle', 10, false), lbl(X(25), 100, 'limit', 'middle', 10, false), lbl(X(0), 100, 'no change', 'middle', 10, false));
    const lamC = Math.abs(r.lambda - 1) < 0.02 ? 'var(--good)' : 'var(--bad)';
    kids.push(lbl(320, 215, `Mixture after correction: lambda ${r.lambda.toFixed(2)}`, 'middle', 14, true, lamC), lbl(320, 240, r.code ? `Code set: ${r.code}` : st.loop === 'open' ? 'No feedback: nothing is correcting the mixture' : 'No code', 'middle', 13, true, r.code ? 'var(--bad)' : 'var(--text)'));
    svg.replaceChildren(...kids);
    gLoop.mark(st.loop);
    ro.set([['trim', 'Fuel trim', `${r.trim > 0 ? '+' : ''}${r.trim.toFixed(0)} %`], ['tl', 'Lambda after correction', r.lambda.toFixed(2)], ['tstate', 'Trim', r.state], ['tcode', 'Code', r.code || 'None']]);
    const bits = [st.err === 0 ? 'The engine runs right on its own, so the computer has nothing to correct.' : `Left alone, the engine would run ${Math.abs(st.err)} percent ${st.err > 0 ? 'lean' : 'rich'}.`];
    if (st.loop === 'open') bits.push('With no feedback, such as in a cold start before the sensor is hot, the computer cannot correct and the mixture stays off.');
    else if (r.code) bits.push(`The computer has reached its limit of 25 percent and cannot fully correct it. It sets ${r.code} and the check-engine light comes on. Look for a vacuum leak, a dirty air-flow sensor or a weak fuel pump for lean, or a leaking injector or high fuel pressure for rich.`);
    else if (Math.abs(r.trim) >= 10) bits.push('The computer is correcting for a real fault. The warning is not on yet, but it is worth finding the cause.');
    return bits.join(' ');
  }
  function render() {
    const text = st.tab === 'window' ? renderWindow() : renderTrim(); if (msg.textContent !== text) msg.textContent = text;
    const key = `${st.tab}|${text.slice(0, 60)}`; if (key !== last && ready) { last = key; announce(text.split('. ')[0]); }
    onUpdate && onUpdate({ ...st });
  }
  for (const [s, k, f] of [[sA, 'afr'], [sT, 'temp'], [sM, 'misfire'], [sE, 'err']]) s.el.addEventListener('change', (e) => { st[k] = e.detail.value; render(); });
  ready = true; render();
}
