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

function render() {
  if (i < 0) {
    root.innerHTML = `<a class="back" href="index.html#work"><span class="back-arrow" aria-hidden="true"></span>${t('project.back')}</a><h1 class="project-title">${t('project.missing')}</h1>`;
    return;
  }
  const p = PROJECTS[i];
  const x = projectText(p);
  // each project page takes its mood (colours) from the project's own art
  if (p.theme) {
    const r = document.documentElement.style, c = p.theme;
    r.setProperty('--bg', c.bg); r.setProperty('--panel', c.panel); r.setProperty('--panel-hover', c.panel);
    r.setProperty('--red', c.accent); r.setProperty('--red-depth', c.deep);
    r.setProperty('--navy', c.deep); r.setProperty('--navy-soft', c.soft);
    r.setProperty('--on-dark', c.deep); r.setProperty('--on-dark-soft', c.soft);
    document.body.classList.add('themed');
  }
  // the page takes the project's own background colour, so the art runs straight into the page
  if (p.stage) {
    const r = document.documentElement.style;
    r.setProperty('--stage', p.stage.bg);
    document.body.classList.add('staged', p.stage.dark ? 'stage-dark' : 'stage-light');
  }
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  document.title = `${x.title}, Nga Mai`;
  root.innerHTML = `
    <a class="back" href="index.html#work"><span class="back-arrow" aria-hidden="true"></span>${t('project.back')}</a>
    ${p.hideCover ? '' : `<figure class="project-cover"><img src="${p.cover.src}" width="${p.cover.w}" height="${p.cover.h}" alt="" style="view-transition-name: cover-${p.slug}"></figure>`}
    <p class="project-meta">${x.meta}</p>
    <h1 class="project-title">${x.title}</h1>
    ${x.blurb ? `<p class="project-blurb">${x.blurb}</p>` : ''}
    <div class="blocks">${p.blocks.map(b =>
      b.t === 'h' ? `<h2>${b.text}</h2>`
      : b.t === 'row' ? `<div class="row">${b.items.map(m => media(m, true)).join('')}</div>`
      : b.t === 'phones' ? `<div class="phones">${b.items.map(m => media(m, true)).join('')}</div>`
      : b.logo ? `<figure class="shot logo-shot"><img src="${b.src}" alt=""></figure>`
      : media(b, false)).join('')}
    </div>
    <div class="next">
      <a class="btn btn-soft" href="index.html#work">${t('project.all')}</a>
      <a class="btn btn-main" href="project.html?p=${next.slug}">${t('project.next')}: ${projectText(next).title}</a>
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

onLang.push(render);
applyLang();
