// Flipbook draft: fills the pages from data.js / featured.js / shipped.js and turns
// one leaf per scroll step (the stage is sticky, the .snap blocks provide the scroll).
(() => {
  const $ = id => document.getElementById(id);
  const vi = (f, k) => (LANG === 'vi' && f[k + '_vi']) || f[k];
  const byslug = s => PROJECTS.find(p => p.slug === s);
  const title = (no, key, fallback) =>
    `<h2 class="fp-title"><span class="sec-no">${no}</span><span>${t(key) !== key ? t(key) : fallback}</span></h2>`;

  function card(p, big) {
    const x = projectText(p);
    return `<a class="fcard${big ? ' big' : ''}" href="project.html?p=${p.slug}">
      <img src="${p.cover.src}" alt="" loading="lazy">
      <span class="fcard-t">${x.title}</span><span class="fcard-m">${x.meta}</span></a>`;
  }

  function fill() {
    // profile: about + skills + tools, lifted from the home page markup
    $('p-profile').innerHTML = title('01', 'profile.title', 'Profile') + `
      <div class="fp-about"><span class="stamp"><img src="assets/img/avatar.webp" alt=""></span>
        <div><h3>Đặng Thị Mai Nga</h3><p>${t('sheet.class') !== 'sheet.class' ? t('sheet.class') : '2D game artist, Ha Noi'}</p></div></div>
      <p class="fp-text">${LANG === 'vi' ? VI['about.text'] : 'As a passionate 2D game artist with 4–5 years of experience, I specialize in creating characters and game interfaces. I focus on delivering high-quality designs that balance aesthetics with player experience.'}</p>
      <h3 class="fp-h">${LANG === 'vi' ? 'Kỹ năng' : 'Skills'}</h3>
      <p class="fp-chips"><span>Game UI</span><span>Icons &amp; assets</span><span>Concept art</span><span>Character design</span><span>UI in Unity</span><span>AI workflow</span></p>
      <h3 class="fp-h">${LANG === 'vi' ? 'Công cụ' : 'Tools'}</h3>
      <p class="fp-chips"><span>Photoshop</span><span>Illustrator</span><span>Figma</span><span>Unity</span><span>Spine</span></p>`;

    const jobs = [
      ['2025 – now', 'UI artist, EZG Studios', 'exp.ezg1'],
      ['2022 – 2025', 'Freelance UI artist', 'exp.fl1'],
      ['2023 – 2024', 'Marketing graphic designer', 'exp.mk1'],
      ['2021 – 2023', 'Junior 2D artist, SaiGon Dragon Studios', 'exp.jr1'],
    ];
    const EN_JOB = {
      'exp.ezg1': 'Core game UI, art events and new features for Night Fall, Keep the Crown and a supermarket sim; Unity UI, asset generation, simple VFX.',
      'exp.fl1': 'Event UI for Zitga Studio (Summoners Era, Empire Warrior), first UI concepts for The Sheep, icons and assets for outsourced games.',
      'exp.mk1': 'Designed and edited media publications.',
      'exp.jr1': 'Game assets, outfits, environment concepts and character designs.',
    };
    $('p-exp').innerHTML = title('', 'exp.title', 'Experience') + `<ol class="fp-jobs">${jobs.map(([w, h, k]) =>
      `<li><span class="when">${w}</span><h4>${h}</h4><p>${LANG === 'vi' && VI[k] ? VI[k] : EN_JOB[k]}</p></li>`).join('')}</ol>
      <p class="fp-edu"><b>${LANG === 'vi' ? 'Học vấn' : 'Education'}</b> ${LANG === 'vi' ? 'Thiết kế đồ họa, ĐH Mỹ thuật Công nghiệp' : 'Graphic design, University of Industrial Fine Arts'}</p>`;

    const feat = FEATURED.map(f => byslug(f.slug));
    $('p-work1').innerHTML = title('02', 'work.title', 'Work') + `<div class="fgrid two">${feat.slice(0, 2).map(p => card(p, true)).join('')}</div>`;
    $('p-work2').innerHTML = `<div class="fgrid two top">${feat.slice(2, 4).map(p => card(p, true)).join('')}</div>`;

    const rest = PROJECTS.filter(p => !FEATURED.some(f => f.slug === p.slug));
    $('p-more1').innerHTML = title('03', 'work.more', 'More projects') + `<div class="fgrid three">${rest.slice(0, 6).map(p => card(p)).join('')}</div>`;
    $('p-more2').innerHTML = `<div class="fgrid three top">${rest.slice(6).map(p => card(p)).join('')}</div>`;

    $('p-games').innerHTML = title('04', 'shipped.title', 'Shipped games') +
      `<p class="fp-text small">${LANG === 'vi' ? VI['shipped.lead'] : 'EZG Studios, 2025 – now. Art from these games can\'t be shown here, so here are the store links.'}</p>
      <div class="fgames">${SHIPPED.map(g => `<a href="https://play.google.com/store/apps/details?id=${g.play}" target="_blank" rel="noopener">
        <img src="assets/games/${g.play}.webp" alt=""><span>${g.name}</span></a>`).join('')}</div>`;
  }
  onLang.push(fill);
  applyLang();

  // ---- page turning ----
  const leaves = [...document.querySelectorAll('.fleaf')];
  const desktop = matchMedia('(min-width: 900px)');
  let raf = 0;
  function turn() {
    raf = 0;
    if (!desktop.matches) return;
    const p = scrollY / innerHeight;           // 0 = closed spread, 1 = first leaf turned, ...
    leaves.forEach((leaf, i) => {
      const k = Math.min(1, Math.max(0, p - i));
      const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;   // ease in-out
      leaf.style.transform = `rotateY(${-180 * e}deg)`;
      leaf.style.zIndex = e < .5 ? 50 - i : 50 + i;
      leaf.classList.toggle('turning', k > 0 && k < 1);
    });
  }
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(turn); }, { passive: true });
  addEventListener('resize', turn);
  turn();

  // nav: jump to a spread
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    scrollTo({ top: +a.dataset.go * innerHeight, behavior: 'smooth' });
  }));
})();
