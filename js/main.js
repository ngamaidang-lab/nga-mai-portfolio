// Home page: render the work grid and shipped games, wire the filter tabs.
const grid = document.getElementById('grid');
let filter = 'all';

function renderGrid() {
  grid.innerHTML = PROJECTS.map(p => {
    const x = projectText(p);
    return `
  <li class="card" data-cat="${p.cat}"${filter !== 'all' && p.cat !== filter ? ' hidden' : ''}>
    <a href="project.html?p=${p.slug}">
      <div class="card-img"><img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" loading="lazy" style="view-transition-name: cover-${p.slug}"></div>
      <h3>${x.title}</h3>
      <p>${x.meta}</p>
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
    <h3>${g.name}</h3>
    ${role ? `<p>${role}</p>` : ''}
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
}), { threshold: 0.12 });
document.querySelectorAll('.section').forEach(s => { s.classList.add('reveal'); io.observe(s); });
