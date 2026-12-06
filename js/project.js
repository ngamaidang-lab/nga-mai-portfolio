// Project page: render one project from data.js (?p=<slug>).
const slug = new URLSearchParams(location.search).get('p');
const i = PROJECTS.findIndex(p => p.slug === slug);
const root = document.getElementById('project');

function media(b, inRow) {
  const narrow = !inRow && b.w < 700 ? ' narrow' : '';
  const el = b.t === 'video'
    ? `<video src="${b.src}" poster="${b.poster}" width="${b.w}" height="${b.h}" autoplay muted loop playsinline></video>`
    : `<img src="${b.src}" width="${b.w}" height="${b.h}" alt="${b.cap || ''}" loading="lazy">`;
  return `<figure class="shot${narrow}">${el}${b.cap ? `<figcaption>${b.cap}</figcaption>` : ''}</figure>`;
}

if (i < 0) {
  root.innerHTML = `<a class="back" href="index.html#work">Back to all work</a><h1 class="project-title">Project not found</h1>`;
} else {
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  document.title = `${p.title}, Nga Mai`;
  root.innerHTML = `
    <a class="back" href="index.html#work">Back to all work</a>
    <p class="project-meta">${p.meta}</p>
    <h1 class="project-title">${p.title}</h1>
    <p class="project-blurb">${p.blurb}</p>
    <div class="blocks">${p.blocks.map(b =>
      b.t === 'h' ? `<h2>${b.text}</h2>`
      : b.t === 'row' ? `<div class="row">${b.items.map(x => media(x, true)).join('')}</div>`
      : media(b, false)).join('')}
    </div>
    <div class="next">
      <a class="btn btn-light" href="index.html#work">All work</a>
      <a class="btn btn-pink" href="project.html?p=${next.slug}">Next: ${next.title}</a>
    </div>`;
}

// Click an image to see it full size.
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
root.addEventListener('click', e => {
  if (e.target.tagName !== 'IMG') return;
  boxImg.src = e.target.src;
  box.showModal();
});
box.addEventListener('click', () => box.close());
