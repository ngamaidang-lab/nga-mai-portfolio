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

onLang.push(renderGrid);
applyLang();
