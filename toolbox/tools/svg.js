// Tiny SVG helpers.
const NS = 'http://www.w3.org/2000/svg';
export function setAttrs(node, attrs = {}) {
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) node.removeAttribute(k);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  return node;
}
export function el(tag, attrs = {}, children = []) {
  const node = document.createElementNS(NS, tag);
  setAttrs(node, attrs);
  for (const c of [].concat(children)) node.append(typeof c === 'string' ? document.createTextNode(c) : c);
  return node;
}
/**
 * Flowing path: dashes travel along the path. Direction +1 / -1, speed in px/s (0 = still).
 * Call tick(dt) from the motor loop. When `animate` is false (reduced motion) the dashes stay
 * put, so the dash pattern itself acts as a static arrow/flow marker.
 */
export function flowingPath(pathEl, { dash = '10 8' } = {}) {
  pathEl.setAttribute('stroke-dasharray', dash);
  let offset = 0, speed = 0, dir = 1, animate = true;
  return {
    set(newSpeed, newDir = 1) { speed = newSpeed; dir = newDir; },
    setAnimate(a) { animate = a; },
    tick(dt) {
      if (!animate || !speed) return;
      offset -= dir * speed * dt;
      pathEl.setAttribute('stroke-dashoffset', String(offset % 1000));
    },
    get active() { return speed > 0; },
  };
}
