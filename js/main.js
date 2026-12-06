// Home page: render the work grid from data.js and wire the filter tabs.
const grid = document.getElementById('grid');
let filter = 'all';

function renderGrid() {
  grid.innerHTML = PROJECTS.map(p => {
    const x = projectText(p);
    return `
  <li class="card" data-cat="${p.cat}"${filter !== 'all' && p.cat !== filter ? ' hidden' : ''}>
    <a href="project.html?p=${p.slug}">
      <div class="card-img"><img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" loading="lazy"></div>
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
  <li class="game">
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
