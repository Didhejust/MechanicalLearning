// Shared aria-live="polite" region for announcing state changes.
let region;
export function announce(message) {
  if (!region) {
    region = document.createElement('div');
    region.className = 'sr-only';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('role', 'status');
    document.body.append(region);
  }
  if (region.textContent === message) return;
  region.textContent = message;
}
