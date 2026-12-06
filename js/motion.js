// Storybook motion: title letters pop in, the chibi hops and throws sparkles when poked,
// cards and chapters enter in sequence. Everything stays still under reduced motion.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Title: one span per letter so they can pop in one after another.
  const name = document.querySelector('.hero-name');
  if (name && !still) {
    name.innerHTML = [...name.textContent].map((ch, i) =>
      ch === ' ' ? ' ' : `<span class="ch" style="--i:${i}">${ch}</span>`).join('');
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
