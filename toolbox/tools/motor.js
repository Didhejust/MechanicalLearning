// requestAnimationFrame loop helper. Respects prefers-reduced-motion and offers pause/play.
// Under reduced motion the loop ticks at ~4 steps/second (no smooth animation) and
// callers should keep flow dashes static (check motor.reduced).
export function createMotor(onTick, { host, label = 'animation' } = {}) {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = true, last = 0, raf = 0, timer = 0;
  const motor = {
    get reduced() { return mq.matches; },
    get playing() { return playing; },
    play() { if (playing && (raf || timer)) return; playing = true; update(); },
    pause() { playing = false; stop(); update(); },
    toggle() { playing ? motor.pause() : motor.play(); },
    button: null,
  };
  function stop() { cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0; }
  function frame(t) {
    const dt = Math.min((t - last) / 1000, 0.25);
    last = t;
    onTick(dt);
    schedule();
  }
  function schedule() {
    if (!playing) return;
    if (mq.matches) timer = setTimeout(() => { raf = requestAnimationFrame(frame); }, 250);
    else raf = requestAnimationFrame(frame);
  }
  function update() {
    if (motor.button) {
      motor.button.textContent = playing ? 'Pause ' + label : 'Play ' + label;
      motor.button.setAttribute('aria-pressed', String(!playing));
    }
    if (playing) { stop(); last = performance.now(); schedule(); }
  }
  if (host) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'toggle motion-btn';
    b.addEventListener('click', () => motor.toggle());
    host.append(b);
    motor.button = b;
  }
  mq.addEventListener?.('change', () => { if (playing) update(); });
  update();
  return motor;
}
