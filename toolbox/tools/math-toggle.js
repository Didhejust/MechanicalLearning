// Global "Show the math" switch. Persists in localStorage, toggles body.show-math.
const KEY = 'ml:show-math';
export function mathEnabled() { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } }
export function mountMathToggle(host) {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'toggle';
  const apply = (on) => {
    document.body.classList.toggle('show-math', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = 'Show the math';
    document.dispatchEvent(new CustomEvent('mathchange', { detail: on }));
  };
  btn.addEventListener('click', () => {
    const on = !document.body.classList.contains('show-math');
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {}
    apply(on);
  });
  host.append(btn);
  apply(mathEnabled());
  return btn;
}
