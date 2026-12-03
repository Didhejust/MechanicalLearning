// Metric / imperial display switch. The lessons compute everything in metric; this module only changes what is SHOWN
// inside the interactive rigs (slider values, readouts, diagram labels and messages). Explanatory prose keeps its units.
const KEY = 'ml:units';
// metric unit -> [imperial unit, factor, offset applied after the factor]
const TABLE = {
  '°C': ['°F', 9 / 5, 32],
  'km/h': ['mph', 0.621371, 0],
  'kPa': ['psi', 0.145038, 0],
  'bar': ['psi', 14.5038, 0],
  'N·m': ['lb·ft', 0.737562, 0],
  'kg': ['lb', 2.20462, 0],
  'cm': ['in', 0.393701, 0],
  'mm': ['in', 0.0393701, 0],
  'm': ['ft', 3.28084, 0],
};
const NUM = '[-−]?\\d+(?:\\.\\d+)?';
const UNIT_RE = new RegExp(`(${NUM})(?:(\\s?(?:to|and|–)\\s?)(${NUM}))?(\\s?)(°C|km/h|kPa|bar|N·m|kg|cm|mm|m)(?![\\w/²³·])`, 'g');
let system = 'metric';
try { if (typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'imperial') system = 'imperial'; } catch {}
const listeners = new Set();

export const getUnits = () => system;
export function setUnits(next) {
  if (next !== 'metric' && next !== 'imperial') return;
  system = next;
  try { localStorage.setItem(KEY, next); } catch {}
  listeners.forEach((fn) => fn(next));
}
export const onUnitsChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

function decimals(s) { const i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; }
/** Convert one value written in a metric unit. Returns { text, unit }. */
export function convertValue(valueText, unit, sys = system) {
  if (sys !== 'imperial' || !TABLE[unit]) return { text: valueText, unit };
  const [u2, f, off] = TABLE[unit], v = parseFloat(String(valueText).replace('−', '-')), c = v * f + off, a = Math.abs(c);
  if (v === 0 && unit !== '°C') return { text: '0', unit: u2 };
  const dp = unit === '°C' ? (decimals(valueText) ? 1 : 0) : unit === 'mm' ? (a < 1 ? 2 : 1) : a < 1 ? 2 : a >= 100 ? 0 : a >= 10 ? (decimals(valueText) ? 1 : 0) : 1;
  return { text: c.toFixed(dp), unit: u2 };
}
/** Rewrite every "number metric-unit" pair in a piece of text, for example "30 °C" becomes "86 °F". */
export function convertText(text, sys = system) {
  if (sys !== 'imperial' || !text) return text;
  const one = (num, unit) => { const r = convertValue(num, unit, sys); return r.text.replace(/^-/, '−'); };
  return String(text).replace(UNIT_RE, (m, n1, sep, n2, sp, unit) => `${one(n1, unit)}${sep ? sep + one(n2, unit) : ''}${sp}${TABLE[unit][0]}`);
}

// ---- keep the rigs' text in step with the setting (browser only) ----
const SKIP = '[data-no-units], .slider output, .site-header, script, style, textarea, select, option';
const tracked = new Map(); // text node -> { orig, shown }
function process(node) {
  if (node.nodeType !== 3 || !node.parentElement || node.parentElement.closest(SKIP) || !node.parentElement.closest('.rig')) return;
  const m = tracked.get(node);
  if (m && node.data === m.shown) return;
  const orig = node.data, conv = convertText(orig);
  if (conv !== orig) { tracked.set(node, { orig, shown: conv }); node.data = conv; } else tracked.delete(node);
}
function walk(root) { const w = document.createTreeWalker(root, 4); let n; while ((n = w.nextNode())) process(n); }
function refreshAll() {
  for (const [node, m] of tracked) {
    if (!node.isConnected) { tracked.delete(node); continue; }
    const conv = convertText(m.orig); m.shown = conv; node.data = conv;
    if (conv === m.orig) tracked.delete(node);
  }
  document.querySelectorAll('.rig').forEach(walk);
}
export function initUnits() {
  if (typeof document === 'undefined' || initUnits.done) return; initUnits.done = true;
  onUnitsChange(refreshAll);
  new MutationObserver((muts) => {
    for (const mu of muts) {
      if (mu.type === 'characterData') process(mu.target);
      else mu.addedNodes.forEach((n) => { if (n.nodeType === 3) process(n); else if (n.nodeType === 1) walk(n); });
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  if (system === 'imperial') document.querySelectorAll('.rig').forEach(walk);
}
