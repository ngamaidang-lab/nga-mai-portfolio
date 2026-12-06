// Hero paper scene: each layer drifts away from the pointer by its data-depth (px).
// Desktop pointers only; off when the user prefers reduced motion.
(() => {
  const stage = document.querySelector('.scene');
  if (!stage) return;
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const hero0 = stage.closest('.hero-scene') || stage;
  const layers = [...hero0.querySelectorAll('[data-depth]')].map(el => ({ el, d: +el.dataset.depth }));
  const hero = stage.closest('.hero-scene') || stage;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;

  function tick() {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    for (const { el, d } of layers) el.style.transform = `translate3d(${-x * d}px, ${-y * d}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
  }
  function aim(nx, ny) {
    tx = nx; ty = ny;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    aim(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
  });
  hero.addEventListener('pointerleave', () => aim(0, 0));
})();
