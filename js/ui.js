(() => {
  const root = document.documentElement;
  const now = new Date();
  const xmas = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 14) || /[?&]xmas\b/.test(location.search);
  const hat = '<g class="hat" transform="translate(0 2) rotate(-14 31 11)" stroke="none"><path class="hat-red" d="M15 11C17-2 26-10 38-10C46-10 51-5 53 2L49 4C46-1 43-2 41 0C39 3 41 7 46 11Z"/><path class="hat-fold" d="M38-10C46-10 51-5 53 2L49 4C47 0 45-2 42-1C44-5 42-9 38-10Z"/><rect class="hat-fur" x="12" y="7" width="37" height="8" rx="4"/><circle class="hat-fur" cx="52" cy="4" r="4.4"/></g>';
  const logo = `<svg viewBox="0 0 64 64" overflow="visible" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" aria-hidden="true"><g transform="translate(4 -1)"><circle cx="28" cy="30" r="16"/><path d="M44 14v38"/><circle cx="28" cy="30" r="3" fill="currentColor" stroke="none"/></g>${xmas ? hat : ''}</svg>`;
  const app = document.body.dataset.page === 'app';
  const ext = 'target="_blank" rel="noopener"';
  const R = root.dataset.root || '';
  const HOME = R || './';
  const head = document.head;
  if (!head.querySelector('link[rel="manifest"]')) head.insertAdjacentHTML('beforeend', `<link rel="manifest" href="${R}manifest.json">`);
  const tint = head.querySelector('meta[name="theme-color"]') || head.appendChild(Object.assign(document.createElement('meta'), { name: 'theme-color' }));

  const bell = '<div class="ntf" id="ntf" hidden><button class="icon-btn" id="bell" type="button" aria-expanded="false" aria-haspopup="true"><i class="bx bx-bell"></i><b class="ntf-n" id="bellN" hidden></b></button>' +
    '<div class="ntf-pop" id="ntfPop" hidden><div class="ntf-h"><b data-i18n="ntfH">Notifications</b><button class="btn sm ghost" id="ntfClear" type="button" data-i18n="ntfClear">Clear</button></div><div class="ntf-list" id="ntfList"></div></div></div>';

  document.getElementById('top').innerHTML = `<div class="bar wrap"><a class="brand" href="${HOME}">${logo}<span>analytics</span></a><div class="bar-r">${app ? '<button class="chip who" id="who" type="button"></button><button class="btn sm" id="out" type="button"><i class="bx bx-log-out"></i><span data-i18n="out">Sign out</span></button>' + bell : ''}<button class="icon-btn" id="theme" type="button"><i class="bx bx-sun"></i></button></div></div>`;
  document.getElementById('bottom').innerHTML = `<div class="foot wrap"><span>© 2026 cq analytics</span><nav class="links"><a href="${R}legal/?doc=privacy" ${ext} data-i18n="priv">Privacy</a><a href="${R}legal/?doc=terms" ${ext} data-i18n="tos">Terms</a></nav><div class="select" id="lang"><button class="select-btn" type="button" aria-haspopup="listbox" aria-expanded="false"><i class="bx bx-globe"></i><span id="langName">English</span><i class="bx bx-chevron-up"></i></button><ul class="select-list" role="listbox" hidden></ul></div></div>`;

  const snow = () => {
    const cv = document.createElement('canvas');
    cv.className = 'snow';
    document.body.prepend(cv);
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, raf = 0;
    const flakes = [];
    const mk = any => ({ x: Math.random() * w, y: any ? Math.random() * h : -6, r: .8 + Math.random() * 1.8, v: .25 + Math.random() * .6, s: Math.random() * 6.28, d: .3 + Math.random() * .5 });
    const size = () => {
      const r = devicePixelRatio || 1;
      w = innerWidth; h = innerHeight;
      cv.width = w * r; cv.height = h * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.min(70, Math.round(w / 22));
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = n;
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = root.dataset.theme === 'dark' ? 'rgba(255,255,255,.5)' : 'rgba(120,138,165,.38)';
      ctx.beginPath();
      flakes.forEach((f, i) => {
        f.y += f.v * f.r * .6 + .15; f.s += .01; f.x += Math.sin(f.s) * f.d * .4;
        if (f.y > h + 6) flakes[i] = mk(false);
        ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.29);
      });
      ctx.fill();
      raf = requestAnimationFrame(tick);
    };
    size();
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(tick); });
    raf = requestAnimationFrame(tick);
  };
  if (xmas) {
    root.classList.add('xmas');
    if (!app) {
      document.querySelector('#top .bar').insertAdjacentHTML('beforeend', '<div class="lights">' + '<i></i>'.repeat(44) + '</div>');
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('snowy'); snow(); }
    }
  }

  document.querySelectorAll('a[href*="legal/"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });

  const header = document.getElementById('top');
  const measure = () => {
    const top = parseFloat(getComputedStyle(header).top) || 0;
    root.style.setProperty('--stick', Math.round(header.offsetHeight + top + 12) + 'px');
  };
  measure();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(header); else addEventListener('resize', measure);

  const themeBtn = document.getElementById('theme');
  const paintTheme = () => {
    const dark = root.dataset.theme === 'dark';
    themeBtn.firstElementChild.className = 'bx ' + (dark ? 'bx-sun' : 'bx-moon');
    tint.content = dark ? '#101214' : '#f6f6f4';
  };
  const applyTheme = theme => {
    root.dataset.theme = theme;
    paintTheme();
    document.dispatchEvent(new Event('themechange'));
  };
  themeBtn.onclick = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (e) {}
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(() => applyTheme(next));
    else applyTheme(next);
  };
  paintTheme();

  const box = document.getElementById('lang');
  const btn = box.querySelector('.select-btn');
  const list = box.querySelector('.select-list');
  const open = v => {
    list.hidden = !v;
    btn.setAttribute('aria-expanded', String(v));
    if (v) (list.querySelector('[aria-selected="true"]') || list.querySelector('li'))?.focus();
  };
  const paintList = () => {
    list.innerHTML = '';
    I18N.langs.forEach(([code, label]) => {
      const li = document.createElement('li');
      li.tabIndex = -1; li.lang = code; li.dataset.code = code;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', code === I18N.cur);
      li.innerHTML = `<span>${label}</span>` + (code === I18N.cur ? '<i class="bx bx-check"></i>' : '');
      list.appendChild(li);
    });
    document.getElementById('langName').textContent = I18N.langs.find(l => l[0] === I18N.cur)[1];
  };
  btn.onclick = () => open(list.hidden);
  list.onclick = e => {
    const li = e.target.closest('li');
    if (li) { I18N.set(li.dataset.code); open(false); btn.focus(); }
  };
  list.onkeydown = e => {
    const li = document.activeElement;
    if (e.key === 'ArrowDown') (li.nextElementSibling || list.firstChild).focus();
    else if (e.key === 'ArrowUp') (li.previousElementSibling || list.lastChild).focus();
    else if (e.key === 'Enter' || e.key === ' ') li.click();
    else if (e.key === 'Escape' || e.key === 'Tab') { open(false); btn.focus(); }
    else return;
    e.preventDefault();
  };
  document.addEventListener('click', e => { if (!box.contains(e.target)) open(false); });
  document.addEventListener('langchange', paintList);

  addEventListener('storage', e => {
    if (e.key === 'lang' && e.newValue) I18N.set(e.newValue);
    if (e.key === 'theme' && e.newValue) applyTheme(e.newValue);
  });

  I18N.set(I18N.cur);

  const watch = el => new MutationObserver(() => {
    el.classList.remove('msg-in');
    if (el.textContent.trim()) { void el.offsetWidth; el.classList.add('msg-in'); }
  }).observe(el, { childList: true, characterData: true, subtree: true });
  document.querySelectorAll('[role="status"]').forEach(watch);

  const bars = document.getElementById('bars'), n = document.getElementById('liveN');
  if (bars) {
    const data = Array.from({ length: 24 }, () => 20 + Math.random() * 70);
    bars.innerHTML = '<i></i>'.repeat(24);
    const draw = () => {
      [...bars.children].forEach((b, i) => b.style.height = data[i] + '%');
      n.textContent = Math.max(1, Math.round(data[23] / 5));
    };
    draw();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => {
        data.push(Math.max(15, Math.min(95, data[23] + (Math.random() - .5) * 30)));
        data.shift();
        draw();
      }, 2200);
    }
  }
  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
