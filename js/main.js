// Home page: render the work bento and shipped games, wire the filter tabs.
const grid = document.getElementById('grid');
let filter = 'all';
const BIG = ['tennis-saga-ui-design'];   // "main dishes" of the bento
const CAT_LABEL = { ui: 'Game UI', character: 'work.character', art: 'work.art' };

function catLabel(cat) {
  const key = CAT_LABEL[cat];
  return key.startsWith('work.') ? (LANG === 'vi' ? VI[key] : { 'work.character': 'Character', 'work.art': 'Art' }[key]) : key;
}

function renderGrid() {
  grid.innerHTML = PROJECTS.map(p => {
    const x = projectText(p);
    const big = BIG.includes(p.slug) ? ' big' : '';
    return `
  <li class="card${big}" data-cat="${p.cat}"${filter !== 'all' && p.cat !== filter ? ' hidden' : ''}>
    <a href="project.html?p=${p.slug}" style="--tint: ${p.cover.tint || '#FFE6A8'}">
      <span class="card-tag">${catLabel(p.cat)}</span>
      <div class="card-img"><img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" loading="lazy" style="view-transition-name: cover-${p.slug}"></div>
      <div class="card-body">
        <div><h3>${x.title}</h3><p>${x.meta}</p></div>
        <span class="card-go" aria-hidden="true">◆</span>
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
      <a href="https://play.google.com/store/apps/details?id=${g.play}" target="_blank" rel="noopener">Google Play</a>
      ${g.ios ? `<a href="${g.ios}" target="_blank" rel="noopener">App Store</a>` : ''}
    </div>
  </li>`;
  }).join('');
}

onLang.push(renderGrid, renderShipped);
applyLang();

// Sections fade up once as they scroll into view.
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.section').forEach(s => { s.classList.add('reveal'); io.observe(s); });
