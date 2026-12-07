// Storybook motion: title letters pop in, the chibi hops and throws sparkles when poked,
// cards and chapters enter in sequence. Everything stays still under reduced motion.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Title: one span per letter so they can pop in one after another.
  const name = document.querySelector('.hero-name');
  if (name && !still && !CLEAN) {
    // letters are wrapped per word so a word never breaks across lines
    let i = 0;
    name.innerHTML = name.textContent.split(' ').map(w =>
      `<span class="word">${[...w].map(ch => `<span class="ch" style="--i:${i++}">${ch}</span>`).join('')}</span>`).join(' ');
  }

  // Chibi: click or tap = a jump plus a burst of sparkles.
  const chibi = document.querySelector('.chibi-wrap');
  const colors = ['#FFCF5C', '#F6B9B5', '#A9CFEA', '#C8915F'];
  function burst() {
    if (still) return;
    chibi.classList.remove('jump'); void chibi.offsetWidth; chibi.classList.add('jump');
    for (let i = 0; i < 9; i++) {
      const s = document.createElement('span');
      s.className = 'spark-pop';
      s.textContent = '✦';
      const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.4;
      const r = 70 + Math.random() * 60;
      s.style.setProperty('--x', `${Math.cos(a) * r}px`);
      s.style.setProperty('--y', `${Math.sin(a) * r - 40}px`);
      s.style.color = colors[i % colors.length];
      chibi.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  }
  if (chibi) chibi.addEventListener('click', burst);

  // Stagger: cards and shipped games enter one after another when their section shows.
  document.querySelectorAll('.bento .card, .credits .credit, .skill-slots li, .tool-slots li').forEach((el, i, all) => {
    const siblings = [...el.parentElement.children];
    el.style.setProperty('--d', `${siblings.indexOf(el) * 60}ms`);
  });
})();

// Pencil lines between chapters: each one draws itself as it scrolls through the viewport.
(() => {
  const links = [...document.querySelectorAll('.pencil-link')].map(el => ({ el, path: el.querySelector('path'), star: el.querySelector('.pencil-end'), len: 0 }));
  // The svg is stretched (preserveAspectRatio="none") and the stroke does not scale, so dash lengths are in screen
  // pixels: measure the path on screen, and pin the star to where the line really ends.
  function measure() {
    for (const l of links) {
      const svg = l.path.ownerSVGElement, box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const sx = box.width / vb.width, sy = box.height / vb.height, total = l.path.getTotalLength();
      let len = 0, prev = null;
      for (let i = 0; i <= 80; i++) {
        const q = l.path.getPointAtLength(total * i / 80), pt = { x: q.x * sx, y: q.y * sy };
        if (prev) len += Math.hypot(pt.x - prev.x, pt.y - prev.y);
        prev = pt;
      }
      l.len = len;
      l.path.style.strokeDasharray = len;
      if (l.star) {
        const host = l.el.getBoundingClientRect();
        l.star.style.left = `${box.left - host.left + prev.x - 9}px`;
        l.star.style.top = `${box.top - host.top + prev.y - 2}px`;
        l.star.style.bottom = 'auto';
      }
    }
  }
  measure();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf = 0;
  function draw() {
    raf = 0;
    const vh = innerHeight;
    for (const { el, path, len } of links) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height + vh * 0.3)));
      path.style.strokeDashoffset = len * (1 - p);
      el.classList.toggle('done', p >= 0.98);
    }
  }
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
  addEventListener('resize', () => { measure(); draw(); });
  draw();
})();

// Hero painting: the painting sits to the right of the hero text, the girl's outstretched arm
// aimed at the "See my work" button (her hand points along its line, it does not have to touch it).
(() => {
  const img = document.querySelector('.hero-duck');
  const btn = document.querySelector('.scene-hero .hero-actions .btn-main');
  const text = document.querySelector('.scene-hero .hero-text');
  const backing = document.querySelector('.hero-duck-backing');
  if (!img || !btn || !text) return;
  const TIP_X = 0.109, TIP_Y = 0.674, RATIO = 853 / 1400;   // fingertip as a fraction of the image; its height / width
  const SLOPE = 0.48;                                       // her forearm drops 0.48px per px toward the left
  function place() {
    if (innerWidth <= 640) { img.removeAttribute('style'); if (backing) backing.removeAttribute('style'); return; }
    const hero = img.parentElement.getBoundingClientRect();
    // right edge of the text: the lead and buttons size the painting, the name (longer in Vietnamese) only nudges it right,
    // so the painting is the same size in both languages
    const rightOf = sel => {
      let r = 0;
      text.querySelectorAll(sel).forEach(el => {
        const range = document.createRange(); range.selectNodeContents(el);
        for (const q of range.getClientRects()) r = Math.max(r, q.right - hero.left);
      });
      return r;
    };
    const baseRight = rightOf('p, .btn'), nameRight = rightOf('h1');
    const b = btn.getBoundingClientRect();
    const bx = b.left + b.width / 2 - hero.left, by = b.top + b.height / 2 - hero.top;
    const tx0 = baseRight + 36;                              // fingertip just past the lead and buttons
    const ty = by - SLOPE * (tx0 - bx);                      // on the line of her arm through the button
    let w = Math.min(1400, (hero.width - 16 - tx0) / (1 - TIP_X));
    w = Math.min(w, (ty - 20) / (TIP_Y * RATIO), (hero.height + 120 - ty) / ((1 - TIP_Y) * RATIO));
    w *= 0.95;
    // keep the girl's face clear of a long name: slide right (the tail may run off the edge a little)
    const tx = Math.max(tx0, nameRight + 24 - (0.204 - TIP_X) * w);
    img.style.cssText = `width:${w}px;left:${tx - TIP_X * w}px;top:${ty - TIP_Y * w * RATIO}px;right:auto;translate:none`;
    if (backing) backing.style.cssText = img.style.cssText;   // the cream backing follows the painting exactly
    lift();
  }
  // on top of the header only while the page is at the top; once scrolling it slides under the header like the rest
  const lift = () => img.classList.toggle('over-header', scrollY < 8);
  addEventListener('scroll', lift, { passive: true });
  addEventListener('resize', place);
  if (img.complete) place(); else img.addEventListener('load', place);
  document.fonts && document.fonts.ready.then(place);
  onLang.push(place);
})();
