// Общий код сайта MVP: ссылки в бота с меткой страницы, обложки, появление блоков, копирование.
(function () {
  const DEFAULT_BOT = 'bmvpbot', TRIBUTE = 'https://t.me/tribute/app?startapp=s1fF6';
  const q = new URLSearchParams(location.search), D = document;
  D.documentElement.classList.add('js');
  let store = null; try { store = localStorage; } catch (e) {}
  const bot = (q.get('b') || (store && store.getItem('mvp_bot')) || DEFAULT_BOT).replace(/[^A-Za-z0-9_]/g, '');
  if (q.get('b') && store) store.setItem('mvp_bot', bot);
  const page = (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  window.MVP = { bot, link: (g) => `https://t.me/${bot}?start=${g}_site_${page === 'index' ? 'lib' : page}` };
  const out = (a, h) => { a.href = h; a.target = '_blank'; a.rel = 'noopener'; };
  D.querySelectorAll('[data-bot]').forEach((a) => out(a, MVP.link(a.dataset.bot)));
  D.querySelectorAll('[data-pay]').forEach((a) => out(a, TRIBUTE));

  // Предметы на обложке: у каждого гайда свои. Расклад постоянный, чтобы обложка всегда выглядела одинаково.
  window.MVP.cover = (c) => {
    const [cls, words] = c.dataset.fx.split(':'), w = (words || '').split('|'); let s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    [['', +(c.dataset.n || 15)], ['front', 4]].forEach(([layer, n]) => {
      const b = D.createElement('div'); b.className = 'fx ' + layer; b.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < n; i++) {
        const u = D.createElement('u'), d = 9 + r() * 8; u.className = cls; u.textContent = w[i % w.length];
        const turn = cls === 'chip' ? `0,0,1` : `${r().toFixed(2)},${(r() + .2).toFixed(2)},${r().toFixed(2)}`;
        u.style.cssText = `--d:${d.toFixed(1)}s;--w:-${(d * (i + r()) / n).toFixed(1)}s;--x:${(layer ? (c.classList.contains('photo') ? [43, 47, 96, 100] : [43, 55, 93, 99])[i] : 38 + ((i * 37) % 60)).toFixed(0)}%;--z:${layer ? 8 : (-34 * r()).toFixed(0)}cqw;--s:${(-9 + r() * 12).toFixed(0)}cqw;--o:${layer ? .95 : (.45 + r() * .5).toFixed(2)};--a:${turn};--r:${cls === 'chip' ? (-14 + r() * 28).toFixed(0) : ((r() < .5 ? -1 : 1) * (48 + r() * 34)).toFixed(0)}deg`;
        b.appendChild(u);
      }
      c.appendChild(b);
    });
  };
  D.querySelectorAll('.cover[data-fx]').forEach(MVP.cover);

  const pr = D.getElementById('prog'), st = D.querySelector('.stick'), end = D.querySelector('.end');
  const sc = () => { const h = D.documentElement.scrollHeight - innerHeight; if (pr) pr.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (st) st.classList.toggle('on', scrollY > 420 && !(end && end.getBoundingClientRect().top < innerHeight - 120)); };
  addEventListener('scroll', sc, { passive: true }); sc();

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in');
    e.target.querySelectorAll('[data-n]').forEach((n) => { if (n.classList.contains('cover')) return; const to = +n.dataset.n, t0 = performance.now();
      const f = (t) => { const k = Math.min(1, (t - t0) / 1100); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('ru-RU'); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); }), { rootMargin: '0px 0px -8% 0px' });
  D.querySelectorAll('.rv').forEach((e) => io.observe(e));

  window.MVP.copy = async (b, t) => { const was = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Скопировано ✓'; } catch (e) { b.textContent = 'Выдели и скопируй'; } setTimeout(() => (b.textContent = was), 1700); };
  D.querySelectorAll('.msg').forEach((m) => { const t = m.textContent.trim(), b = D.createElement('button'); b.className = 'copy'; b.textContent = 'Скопировать'; b.onclick = () => MVP.copy(b, t); m.appendChild(b); });
})();
