// Ссылки в бота с меткой «гайд_site_страница»: в /funnel видно, что человек пришёл из библиотеки.
// Бот можно переопределить параметром ?b=имя_бота (сохраняется между страницами).
(function () {
  const DEFAULT_BOT = 'tosttesterbot';   // при запуске заменить на боевого бота
  const q = new URLSearchParams(location.search);
  let bot = (q.get('b') || localStorage.getItem('mvp_bot') || DEFAULT_BOT).replace(/[^A-Za-z0-9_]/g, '');
  if (q.get('b')) localStorage.setItem('mvp_bot', bot);
  const page = (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  window.MVP_BOT_LINK = (guide) => `https://t.me/${bot}?start=${guide}_site_${page === 'index' ? 'lib' : page}`;
  document.querySelectorAll('[data-bot]').forEach((a) => { a.href = MVP_BOT_LINK(a.dataset.bot); a.target = '_blank'; a.rel = 'noopener'; });
})();
