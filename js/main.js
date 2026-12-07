// Home page: featured chapters, the work grid with hover peeks, shipped games, filter tabs.
const grid = document.getElementById('grid');
const chapters = document.getElementById('chapters');
let filter = 'all';
const CAT_LABEL = { ui: 'Game UI', character: 'work.character', art: 'work.art' };
const FEATURED_SLUGS = FEATURED.map(f => f.slug);

function catLabel(cat) {
  const key = CAT_LABEL[cat];
  return key.startsWith('work.') ? (LANG === 'vi' ? VI[key] : { 'work.character': 'Character', 'work.art': 'Art' }[key]) : key;
}
const vi = (f, k) => (LANG === 'vi' && f[k + '_vi']) || f[k];

function renderChapters() {
  chapters.innerHTML = FEATURED.map((f, n) => {
    const p = PROJECTS.find(x => x.slug === f.slug);
    const x = projectText(p);
    const thumbs = (p.thumbs || []).map(t =>
      `<img src="${t.src}" width="${t.w}" height="${t.h}" alt="" loading="lazy">`).join('');
    return `
  <article class="chapter${n % 2 ? ' flip' : ''}">
    <a class="chapter-art" href="project.html?p=${p.slug}" aria-label="${x.title}">
      <img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" loading="lazy" style="view-transition-name: cover-${p.slug}">
    </a>
    <div class="chapter-info">
      <p class="chapter-no">0${n + 1}</p>
      <h3>${x.title}</h3>
      ${x.blurb ? `<p class="chapter-blurb">${x.blurb}</p>` : ''}
      <dl class="chapter-facts">
        <dt>${t('feat.role')}</dt><dd>${vi(f, 'role')}</dd>
        <dt>${t('feat.genre')}</dt><dd>${vi(f, 'genre')}</dd>
        <dt>${t('feat.work')}</dt><dd>${vi(f, 'work')}</dd>
        <dt>${t('feat.tools')}</dt><dd>${f.tools}</dd>
      </dl>
      <div class="chapter-thumbs">${thumbs}</div>
      <a class="btn btn-main" href="project.html?p=${p.slug}">${t('feat.view')}</a>
    </div>
  </article>`;
  }).join('');
}

// three small screens per card, like the chapters; short lists are topped up from the page's own images
function cardThumbs(p) {
  const pics = [...(p.thumbs || [])];
  p.blocks.flatMap(b => b.items || [b]).forEach(b => {
    if (b.t !== 'img' || b.logo || pics.some(x => x.src === b.src)) return;
    pics.push(b);
  });
  // one very long page image can fill the row with its middle and lower parts
  const tall = pics.find(b => b.h > b.w * 3);
  for (const pos of ['50%', '100%']) if (tall && pics.length < 3) pics.push({ ...tall, pos });
  return pics.slice(0, 3).map(th =>
    `<img src="${th.src}" alt="" loading="lazy"${th.pos ? ` style="object-position: center ${th.pos}"` : ''}>`).join('');
}

function renderGrid() {
  grid.innerHTML = PROJECTS.filter(p => !FEATURED_SLUGS.includes(p.slug)).map(p => {
    const x = projectText(p);
    // stacked peek images cross-fade over the cover on hover
    const peek = (p.thumbs || []).slice(0, 2).map((th, i) =>
      `<img class="peek peek-${i + 1}" src="${th.src}" alt="" loading="lazy">`).join('');
    return `
  <li class="card" data-cat="${p.cat}"${filter !== 'all' && p.cat !== filter ? ' hidden' : ''}>
    <a href="project.html?p=${p.slug}">
      <span class="card-tag">${catLabel(p.cat)}</span>
      <div class="card-img"><img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" loading="lazy" style="view-transition-name: cover-${p.slug}">${peek}</div>
      <div class="card-thumbs">${cardThumbs(p)}</div>
      <div class="card-body">
        <div><h3>${x.title}</h3><p>${x.meta}</p></div>
        <span class="card-go" aria-hidden="true">↗</span>
      </div>
    </a>
  </li>`;
  }).join('');
}

const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(b => b.setAttribute('aria-selected', b === tab));
  filter = tab.dataset.filter;
  grid.querySelectorAll('.card').forEach(c => { c.hidden = filter !== 'all' && c.dataset.cat !== filter; });
}));

const shippedList = document.getElementById('shipped-list');
function renderShipped() {
  shippedList.innerHTML = SHIPPED.map(g => {
    const role = LANG === 'vi' ? g.role_vi || g.role : g.role;
    return `
  <li class="credit">
    <img class="credit-icon" src="assets/games/${g.play}.webp" width="128" height="128" alt="" loading="lazy">
    <div class="credit-text"><h3>${g.name}</h3>${role ? `<p>${role}</p>` : ''}</div>
    <div class="stores">
      <a href="https://play.google.com/store/apps/details?id=${g.play}${g.gl ? `&gl=${g.gl}` : ''}" target="_blank" rel="noopener">Google Play</a>
      ${g.ios ? `<a href="${g.ios}" target="_blank" rel="noopener">App Store</a>` : ''}
    </div>
  </li>`;
  }).join('');
}

onLang.push(renderChapters, renderGrid, renderShipped);
applyLang();

// Sections and chapters fade up once as they scroll into view.
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.section, .chapter').forEach(s => { s.classList.add('reveal'); io.observe(s); });
