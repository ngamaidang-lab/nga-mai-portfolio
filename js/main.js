// Home page: render the work grid from data.js and wire the filter tabs.
const grid = document.getElementById('grid');
grid.innerHTML = PROJECTS.map(p => `
  <li class="card" data-cat="${p.cat}">
    <a href="project.html?p=${p.slug}">
      <div class="card-img"><img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" loading="lazy"></div>
      <h3>${p.title}</h3>
      <p>${p.meta}</p>
    </a>
  </li>`).join('');

const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
  const f = tab.dataset.filter;
  grid.querySelectorAll('.card').forEach(c => { c.hidden = f !== 'all' && c.dataset.cat !== f; });
}));
