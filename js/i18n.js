// EN / VI switch. English lives in the HTML and data.js; Vietnamese is here.
const VI = {
  'nav.profile': 'Hồ sơ',
  'nav.work': 'Dự án',
  'nav.contact': 'Liên hệ',
  'hero.role': 'Họa sĩ 2D game',
  'nav.shipped': 'Game',
  'story.c1': 'Chương 1 · Mình đã thành artist thế nào',
  'story.c2': 'Chương 2 · Những thế giới mình đã vẽ',
  'story.c3': 'Chương 3 · Từ trang giấy thành game',
  'story.c4': 'Phần kết · Cùng viết chương tiếp theo',
  'story.tbc': 'Còn tiếp…',
  'hero.hi': 'Chào, mình là Nga&nbsp;Mai!',
  'hero.scroll': 'Cuộn xuống để xem thêm',
  'scene.work': 'Mỗi dự án là một thế giới nhỏ mình ghim vào cuốn sổ vẽ.',
  'guide.profile': 'Chào! Mình nè',
  'guide.work': 'Truyện mình thích nhất!',
  'guide.shipped': 'Mấy game này đang chạy đó!',
  'guide.contact': 'Viết thư cho mình nha!',
  'hero.lead': 'UI game, icon và nhân vật cho game mobile và PC.',
  'stat.years': 'năm làm game',
  'stat.shipped': 'game đã phát hành',
  'stat.projects': 'dự án portfolio',
  'hero.work': 'Xem dự án',
  'hero.contact': 'Liên hệ',
  'profile.title': 'Hồ sơ',
  'sheet.class': 'Họa sĩ 2D game, Hà Nội',
  'about.text': 'Là một 2D game artist đầy đam mê với 4–5 năm kinh nghiệm, tôi chuyên thiết kế nhân vật và giao diện game. Tôi tập trung tạo ra những thiết kế chất lượng, cân bằng giữa thẩm mỹ và trải nghiệm người chơi.',
  'skills.title': 'Kỹ năng',
  'skills.ui': 'Thiết kế UI game',
  'skills.icons': 'Icon &amp; asset',
  'skills.concept': 'Concept art',
  'skills.character': 'Thiết kế nhân vật',
  'skills.ai': 'Công cụ AI cho workflow',
  'skills.unity': 'Dựng UI trong Unity',
  'tools.title': 'Công cụ',
  'exp.title': 'Kinh nghiệm',
  'exp.ezg.when': '2025 – nay',
  'exp.ezg1': 'Làm UI chính, art cho các event và phát triển tính năng cho các game của studio: Nightfall, Keep the Crown <em>(thủ thành)</em>, Decks &amp; Dungeons, Shadow Dungeon, Froggii’s Shop, Froggii Defense, Fury Striker, My Supermarket 3D, Supermarket Manager và My Car Empire.',
  'exp.ezg2': 'Tạo asset game, reskin animation trong Unity và làm VFX đơn giản.',
  'exp.ezg3': 'Làm technical UI artist trong Unity.',
  'exp.fl': 'UI artist tự do',
  'exp.fl1': 'Thiết kế UI event cho Zitga Studio <em>(game Summoners Era, Empire Warrior)</em>.',
  'exp.fl2': 'Thiết kế concept UI đầu tiên cho dự án The Sheep <em>(Zitga Studio)</em>.',
  'exp.fl3': 'Làm tài nguyên UI <em>(asset, icon kỹ năng và icon game)</em> cho các dự án outsource.',
  'exp.fl4': 'Phát triển concept và thiết kế UI cho nhiều game PC và mobile.',
  'exp.mk.when': '10/2023 – 06/2024',
  'exp.mk': 'Thiết kế đồ họa Marketing',
  'exp.mk1': 'Thiết kế và chỉnh sửa ấn phẩm truyền thông.',
  'exp.jr.when': '07/2021 – 01/2023',
  'exp.jr1': 'Tạo asset game, trang phục, concept môi trường và thiết kế nhân vật.',
  'edu.title': 'Học vấn',
  'edu.major': 'Thiết kế đồ họa',
  'edu.school': 'Đại học Mỹ thuật Công nghiệp, Hà Nội',
  'work.title': 'Dự án',
  'work.all': 'Tất cả',
  'work.more': 'Dự án khác',
  'feat.role': 'Vai trò',
  'feat.genre': 'Thể loại',
  'feat.work': 'Đã làm',
  'feat.tools': 'Công cụ',
  'feat.view': 'Xem dự án',
  'work.character': 'Nhân vật',
  'work.art': 'Tranh vẽ',
  'shipped.title': 'Game đã phát hành',
  'shipped.lead': 'EZG Studios, 2025 – nay. Art của các game này không được đăng, nên đây là link store.',
  'contact.title': 'Liên hệ',
  'contact.lead': 'Cần UI hay 2D art cho game? Gửi email cho tôi nhé.',
  'contact.send': 'Gửi email',
  'project.back': 'Quay lại',
  'project.all': 'Tất cả dự án',
  'project.next': 'Tiếp theo',
  'project.missing': 'Không tìm thấy dự án',
  'look.clean': 'Bản gọn',
  'look.story': 'Bản sổ vẽ',
};
const EN = {
  'feat.role': 'Role',
  'feat.genre': 'Genre',
  'feat.work': 'What I did',
  'feat.tools': 'Tools',
  'feat.view': 'View project',
  'project.back': 'Back',
  'project.all': 'All work',
  'project.next': 'Next',
  'project.missing': 'Project not found',
};

// Project text in Vietnamese, by slug: [title, meta, blurb]. Empty title keeps the English one.
const PROJECTS_VI = {
  'tennis-saga-ui-design': ['', 'Thiết kế UI · Outsource', 'Trọn bộ UI cho một game RPG tennis: màn chính, trận đấu, nhân vật, túi đồ, cửa hàng, chiến dịch, cốt truyện, cài đặt, cùng icon kỹ năng.'],
  'the-sheep-project-uiasset-outsource': ['', 'UI & asset · Zitga Studio', 'Concept UI đầu tiên cho dự án, sau đó làm tài nguyên outsource: vòng quay may mắn, dungeon, mastery, relic, trang bị và icon kỹ năng.'],
  'summoner-era-ariyuu-heros-event-ui-outsource': ['Summoners Era: Event tướng Ariyuu', 'UI event · Zitga Studio', 'Bộ event tướng: màn chủ đề, điểm danh hằng ngày, kho báu tướng, cửa hàng độc quyền, thử tướng và nhiệm vụ, cùng icon kỹ năng.'],
  'summoner-era-battle-pass-ui-outsource': ['', 'UI event · Zitga Studio', 'Battle pass theo mùa cho bốn tướng: Renak, Nero, Kazetsu và Grimm.'],
  'summoner-era-zodiac-challenge-ui-outsource': ['', 'UI event · Zitga Studio', 'Màn đổi thưởng arena, gói universe và nhiệm vụ universe cho event Zodiac.'],
  'empire-warrior-halloween-challenge-ui-outsource': ['', 'UI event · Zitga Studio', 'Event Halloween: màn chủ đề, đổi thưởng, gói bán và chiến dịch.'],
  'empire-warrior-battle-pass-ui-outsource': ['', 'UI event · Zitga Studio', 'Các màn battle pass cho Empire Warrior.'],
  'tangle-rope': ['', 'Thiết kế UI · Outsource', 'Thiết kế UI cho một game giải đố gỡ dây casual.'],
  'fruitpop-animationvfx': ['', 'Art & animation', 'Art màn loading, màn chọn level và gameplay cho một game mobile casual.'],
  'freelance-ui-pixel-2023': ['', 'UI & asset · Demo đầu · 2023', ''],
  'personal-project-2024': ['', 'Dự án cá nhân · 2024', 'Concept game cá nhân: nhân vật và UI.'],
  'personal-project-1': ['Dự án cá nhân 1', 'Dự án cá nhân', 'Concept game nông trại và phiêu lưu: nhân vật, menu chính, túi đồ và background.'],
  'character-design-1': ['Thiết kế nhân vật', 'Thiết kế nhân vật', 'Concept nhân vật.'],
  'personal-painting': ['Tranh cá nhân', 'Minh họa', 'Tranh vẽ cá nhân.'],
  'studyfanart': ['', 'Study', 'Bài study và fanart.'],
};

// the clean version swaps the storybook greeting for the plain name
const CLEAN = document.documentElement.classList.contains('clean');
// ...and shows her photo instead of the chibi avatar
if (CLEAN) document.querySelectorAll('[data-clean-src]').forEach(img => { img.src = img.dataset.cleanSrc; });
const CLEAN_TEXT = { 'hero.hi': '<span class="hn-top">Dang Thi</span><span class="hn-script">Mai Nga</span>' };

let LANG = (new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang')) === 'vi' ? 'vi' : 'en';
const t = key => (LANG === 'vi' && VI[key]) || EN[key] || key;
function projectText(p) {
  const v = LANG === 'vi' && PROJECTS_VI[p.slug];
  return v ? { title: v[0] || p.title, meta: v[1], blurb: v[2] } : p;
}

const onLang = [];   // pages register their re-render here
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    const key = el.dataset.i18n;
    el.innerHTML = CLEAN && CLEAN_TEXT[key] ? CLEAN_TEXT[key] : LANG === 'vi' && VI[key] ? VI[key] : el.dataset.en;
  });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  onLang.forEach(fn => fn());
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
  LANG = b.dataset.lang;
  localStorage.setItem('lang', LANG);
  applyLang();
}));

// Header tabs: the tab of the chapter in view pops up (project pages keep "Work" up).
(() => {
  const links = [...document.querySelectorAll('.nav a')];
  const byId = id => links.find(a => (a.getAttribute('href') || '').endsWith('#' + id));
  const setActive = a => links.forEach(l => l.classList.toggle('active', l === a));
  const ids = ['profile', 'work', 'shipped', 'contact'].filter(id => document.getElementById(id));
  if (!ids.length) { setActive(byId('work')); return; }
  const tick = () => {
    const line = innerHeight * 0.35;
    let cur = null;
    for (const id of ids) if (document.getElementById(id).getBoundingClientRect().top <= line) cur = id;
    setActive(cur ? byId(cur) : null);
  };
  addEventListener('scroll', tick, { passive: true });
  tick();
})();

// Floating top / bottom buttons: show once the reader has scrolled a bit.
(() => {
  const box = document.querySelector('.jump');
  if (!box) return;
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  box.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () =>
    scrollTo({ top: b.dataset.jump === 'top' ? 0 : document.documentElement.scrollHeight, behavior: smooth })));
  const tick = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    box.classList.toggle('show', y > innerHeight * 0.6);
    box.classList.toggle('at-end', y > max - 40);
  };
  addEventListener('scroll', tick, { passive: true });
  tick();
})();

// Footer switch between the storybook and the clean version, keeping the current page (?p=...).
document.querySelectorAll('.look-switch').forEach(a => {
  const u = new URLSearchParams(location.search);
  u.set('look', a.dataset.look);
  a.href = `?${u}${location.hash}`;
});
