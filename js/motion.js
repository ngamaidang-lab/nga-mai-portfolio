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
  const links = [...document.querySelectorAll('.pencil-link')].map(el => {
    const path = el.querySelector('path');
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    return { el, path, len };
  });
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
  addEventListener('resize', draw);
  draw();
})();

// Hero painting: the girl's outstretched fingertip points at the "See my work" button.
(() => {
  const img = document.querySelector('.hero-duck');
  const btn = document.querySelector('.scene-hero .hero-actions .btn-main');
  const name = document.querySelector('.hero-name');
  if (!img || !btn || !name) return;
  const TIP_X = 0.109, TIP_Y = 0.674, RATIO = 853 / 1400;   // fingertip as a fraction of the image; its height / width
  const FACE_X = 0.204;                                     // left edge of the girl's hair, as a fraction of the width
  function place() {
    if (innerWidth <= 640) { img.removeAttribute('style'); return; }
    const hero = img.parentElement.getBoundingClientRect();
    const r = btn.getBoundingClientRect();
    // the end of the longest line of the name (Vietnamese is longer): the girl's face must stay right of it
    const range = document.createRange(); range.selectNodeContents(name);
    const nameRight = Math.max(...[...range.getClientRects()].map(q => q.right)) - hero.left;
    const base = r.top - hero.top + 4;                       // the button's top edge sizes the painting
    let tx = r.right - hero.left + 30, w = 0;                // a little past the button's top-right corner
    for (let i = 0; i < 3; i++) {                            // size and position depend on each other: settle in a few passes
      w = Math.min(1400, (hero.width - 8 - tx) / (1 - TIP_X));
      w = Math.min(w, (base - 20) / (TIP_Y * RATIO), (hero.height + 200 - base) / ((1 - TIP_Y) * RATIO));
      w *= 0.88;                                             // a touch smaller than the space allows
      tx = Math.max(r.right - hero.left + 30, nameRight + 24 - (FACE_X - TIP_X) * w);
    }
    // then the whole painting is raised a bit (hand just above the button), keeping a 20px gap under the header
    const top = Math.max(20, base - TIP_Y * w * RATIO - 50);
    img.style.cssText = `width:${w}px;left:${tx - TIP_X * w}px;top:${top}px;right:auto;translate:none`;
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
