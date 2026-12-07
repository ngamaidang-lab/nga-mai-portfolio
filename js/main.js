// Home page: featured chapters, the work grid with hover peeks, shipped games, filter tabs.
const grid = document.getElementById('grid');
const chapters = document.getElementById('chapters');
let filter = 'all';
const CAT_LABEL = { ui: 'Game UI', character: 'work.character', art: 'work.art' };
const FEATURED_SLUGS = FEATURED.map(f => f.slug);
const MORE_FIRST = ['tangle-rope', 'summoner-era-battle-pass-ui-outsource'];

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
  const rest = PROJECTS.filter(p => !FEATURED_SLUGS.includes(p.slug));
  // projects ngamai wants first in "More projects", the rest keep the data.js order
  const first = MORE_FIRST.map(slug => rest.find(p => p.slug === slug)).filter(Boolean);
  grid.innerHTML = [...first, ...rest.filter(p => !MORE_FIRST.includes(p.slug))].map(p => {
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
// store logos (simple-icons, monochrome, drawn in the button's text colour)
const STORE_ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>',
};
function renderShipped() {
  // two even columns: as many rows as half the list (rounded up)
  shippedList.style.gridTemplateRows = `repeat(${Math.ceil(SHIPPED.length / 2)}, auto)`;
  shippedList.innerHTML = SHIPPED.map(g => {
    const role = LANG === 'vi' ? g.role_vi || g.role : g.role;
    return `
  <li class="credit">
    <img class="credit-icon" src="assets/games/${g.play}.webp" width="128" height="128" alt="" loading="lazy">
    <div class="credit-text"><h3>${g.name}</h3>${role ? `<p>${role}</p>` : ''}</div>
    <div class="stores">
      <a href="https://play.google.com/store/apps/details?id=${g.play}${g.gl ? `&gl=${g.gl}` : ''}" target="_blank" rel="noopener">${STORE_ICON.play}Google Play</a>
      ${g.ios ? `<a href="${g.ios}" target="_blank" rel="noopener">${STORE_ICON.apple}App Store</a>` : ''}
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
