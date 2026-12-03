// Labeled range input with live value + units. Emits a bubbling 'change' CustomEvent
// on the returned element: detail = { value }.
import { convertText, onUnitsChange } from './units.js';
let uid = 0;
export function createSlider({ label, min, max, step = 1, value, unit = '', format, valueText } = {}) {
  const id = 'slider-' + (++uid);
  const fmt = format || ((v) => String(v));
  const wrap = document.createElement('div');
  wrap.className = 'slider';
  wrap.innerHTML = `<label for="${id}"><span></span><output for="${id}"></output></label>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}">`;
  wrap.querySelector('label span').textContent = label;
  const input = wrap.querySelector('input');
  const out = wrap.querySelector('output');
  function render() {
    const v = Number(input.value);
    const text = convertText(`${fmt(v)}${unit ? ' ' + unit : ''}`);
    out.textContent = text;
    input.setAttribute('aria-valuetext', valueText ? convertText(valueText(v)) : text);
  }
  input.value = value;
  render();
  onUnitsChange(() => { if (wrap.isConnected) render(); });
  // The browser's own 'change' event (fired on release) would bubble and be mistaken for ours.
  input.addEventListener('change', (e) => e.stopPropagation());
  input.addEventListener('input', () => {
    render();
    wrap.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { value: Number(input.value) } }));
  });
  return {
    el: wrap, input,
    get value() { return Number(input.value); },
    set(v, silent = false) { input.value = v; render(); if (!silent) wrap.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { value: Number(input.value) } })); },
  };
}
