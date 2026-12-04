/* Website MC Huyền Trang
 * Nội dung được đọc từ thư mục content/*.json — sửa qua trang /admin,
 * không cần đụng vào file này.
 */
(() => {
  'use strict';

  // ---------- Tiện ích ----------
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Đường dẫn ảnh: bỏ dấu "/" đầu để chạy được cả trên Netlify lẫn GitHub Pages
  const src = p => (p || '').replace(/^\/(?!\/)/, '');
  const load = name => fetch(`content/${name}.json`, { cache: 'no-cache' }).then(r => (r.ok ? r.json() : {})).catch(() => ({}));

  const ICONS = {
    mic: '<path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12h-2Z"/>',
    trophy: '<path d="M19 4h-2V3H7v1H5a2 2 0 0 0-2 2v1a4 4 0 0 0 3.6 4A5 5 0 0 0 11 14.9V18H8v2h8v-2h-3v-3.1A5 5 0 0 0 17.4 11 4 4 0 0 0 21 7V6a2 2 0 0 0-2-2ZM5 7V6h2v3a2 2 0 0 1-2-2Zm14 0a2 2 0 0 1-2 2V6h2v1Z"/>',
    music: '<path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3h-6Z"/>',
    school: '<path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm-6 9.2V16l6 3 6-3v-3.8l-6 3.3-6-3.3Z"/>',
    briefcase: '<path d="M10 3a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v3h20V8a2 2 0 0 0-2-2h-4V5a2 2 0 0 0-2-2h-4Zm0 2h4v1h-4V5Zm-8 8v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5h-8v2h-4v-2H2Z"/>',
    headphones: '<path d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h2v-8H5v-1a7 7 0 0 1 14 0v1h-3v8h2a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9Z"/>',
    star: '<path d="m12 2 3 6.6 7 .7-5.3 4.8 1.6 7L12 17.4 5.7 21l1.6-7L2 9.3l7-.7L12 2Z"/>',
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7L4 6v2l8 5 8-5V6l-8 5Z"/>',
    chat: '<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2Z"/>',
    facebook: '<path d="M14 8V6c0-.8.2-1.3 1.4-1.3H17V1.2C16.6 1.1 15.4 1 14 1c-3 0-5 1.8-5 5.1V8H6v3.6h3V23h4V11.6h3.2L17 8h-3Z"/>',
    tiktok: '<path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.4 1.3V6.5a4.5 4.5 0 0 1-4.4-4.5Z"/>',
    youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z"/>',
    play: '<path d="M8 5v14l11-7z"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${(ICONS[name] || ICONS.star).replaceAll('<path', '<path fill="currentColor"')}</svg>`;
  const telHref = p => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
  const zaloHref = p => 'https://zalo.me/' + String(p || '').replace(/\D/g, '');

  // ---------- Hiệu ứng xuất hiện ----------
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;
  const observe = (root = document) => root.querySelectorAll('.reveal:not(.is-visible)').forEach(el => (io ? io.observe(el) : el.classList.add('is-visible')));

  // ---------- Từng phần nội dung ----------
  function renderSettings(s) {
    document.querySelectorAll('[data-bind="settings.name"]').forEach(el => { if (s.name) el.textContent = s.name; });
    const tag = $('[data-bind="settings.tagline"]'); if (tag) tag.textContent = s.tagline || '';
    if (s.hero_image) $('#hero-img').src = src(s.hero_image);
    const badge = $('#hero-badge');
    if (badge) {
      if (s.badge_title || s.badge_text) {
        $('strong', badge).textContent = s.badge_title || '';
        $('span', badge).textContent = s.badge_text || '';
      } else badge.hidden = true;
    }
    if (s.short_name) document.title = `MC ${s.short_name} – ${(s.roles || []).join(' · ')}`;

    // Chữ chạy luân phiên ở hero
    const roles = (s.roles && s.roles.length) ? s.roles : ['MC'];
    const el = $('#role-rotator');
    let i = 0, ch = 0, del = false;
    const tick = () => {
      const word = roles[i % roles.length];
      ch += del ? -1 : 1;
      el.textContent = word.slice(0, ch);
      let wait = del ? 50 : 110;
      if (!del && ch === word.length) { del = true; wait = 1800; }
      else if (del && ch === 0) { del = false; i++; wait = 350; }
      setTimeout(tick, wait);
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) el.textContent = roles.join(' · ');
    else tick();

    // Liên hệ nhanh
    const contacts = [];
    if (s.phone) contacts.push({ ic: 'phone', label: 'Điện thoại', value: s.phone, href: telHref(s.phone) });
    if (s.zalo) contacts.push({ ic: 'chat', label: 'Zalo', value: s.zalo, href: zaloHref(s.zalo), ext: true });
    if (s.email) contacts.push({ ic: 'mail', label: 'Email', value: s.email, href: 'mailto:' + s.email });
    $('#hero-quick').innerHTML = contacts.filter(c => c.ic !== 'chat')
      .map(c => `<li><a href="${esc(c.href)}">${icon(c.ic)}${esc(c.value)}</a></li>`).join('');
    $('#contact-list').innerHTML = contacts
      .map(c => `<li><a href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ''}><span class="ic">${icon(c.ic)}</span><span><small>${esc(c.label)}</small><b>${esc(c.value)}</b></span></a></li>`).join('');

    const socials = ['facebook', 'tiktok', 'youtube'].filter(k => s[k]);
    $('#footer-social').innerHTML = socials.map(k => `<a href="${esc(s[k])}" target="_blank" rel="noopener" aria-label="${k}">${icon(k)}</a>`).join('');
    const fl = [];
    if (s.zalo) fl.push(`<a class="fl-zalo" href="${esc(zaloHref(s.zalo))}" target="_blank" rel="noopener" aria-label="Chat Zalo">Zalo</a>`);
    if (s.phone) fl.push(`<a class="fl-phone" href="${esc(telHref(s.phone))}" aria-label="Gọi điện">${icon('phone')}</a>`);
    $('#floating').innerHTML = fl.join('');

    const items = (s.marquee || []).map(t => `<span>${esc(t)}</span>`).join('');
    $('#marquee').innerHTML = items + items; // nhân đôi để chạy liền mạch
    window.__SETTINGS = s;
  }

  function renderAbout(a) {
    $('#about-heading').textContent = a.heading || '';
    if (a.image) $('#about-img').src = src(a.image);
    $('#about-bio').innerHTML = String(a.bio || '').split(/\n\s*\n/).filter(Boolean).map(p => `<p>${esc(p.trim())}</p>`).join('');
    $('#about-facts').innerHTML = (a.facts || []).map(f => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('');
    $('#about-stats').innerHTML = (a.stats || []).map(st =>
      `<li class="reveal"><strong data-count="${Number(st.number) || 0}" data-prefix="${esc(st.prefix || '')}" data-suffix="${esc(st.suffix || '')}">${esc(st.prefix || '')}0${esc(st.suffix || '')}</strong><span>${esc(st.label)}</span></li>`).join('');
    // Đếm số khi cuộn tới
    const counters = document.querySelectorAll('[data-count]');
    const run = el => {
      const end = +el.dataset.count, pre = el.dataset.prefix, suf = el.dataset.suffix, t0 = performance.now(), dur = 1400;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        el.textContent = pre + v + suf;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } }), { threshold: .6 });
      counters.forEach(c => co.observe(c));
    } else counters.forEach(run);
  }

  function renderServices(d) {
    $('#services').innerHTML = (d.items || []).map((s, i) => `
      <article class="service reveal" style="transition-delay:${(i % 3) * 0.1}s">
        <span class="service__num">0${i + 1}</span>
        <div class="service__icon">${icon(s.icon)}</div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
      </article>`).join('');
  }

  function renderAchievements(d) {
    const label = { award: 'Giải thưởng', training: 'Đào tạo', role: 'Vai trò' };
    $('#highlights').innerHTML = (d.highlights || []).map(h => `
      <li class="reveal">
        <span class="tag tag--${esc(h.type || 'role')}">${esc(label[h.type] || 'Nổi bật')}</span>
        <h4>${esc(h.title)}</h4>
        ${h.detail ? `<p>${esc(h.detail)}</p>` : ''}
      </li>`).join('');
    $('#activities').innerHTML = (d.activities || []).map(a => `<li>${esc(typeof a === 'string' ? a : a.text)}</li>`).join('');
  }

  function renderEvents(d) {
    const items = d.items || [];
    const cats = (d.categories && d.categories.length ? d.categories : [...new Set(items.map(e => e.category))])
      .filter(c => items.some(e => e.category === c));
    const catIcon = c => /cuộc thi/i.test(c) ? 'trophy' : /nhạc/i.test(c) ? 'music' : /truyền thông/i.test(c) ? 'headphones' : /sinh viên|cộng đồng/i.test(c) ? 'school' : 'mic';
    const filters = $('#event-filters');
    filters.innerHTML = ['Tất cả', ...cats].map((c, i) => `<button type="button" role="tab" class="${i ? '' : 'is-active'}" data-cat="${i ? esc(c) : ''}">${esc(c)}</button>`).join('');
    const draw = cat => {
      $('#events').innerHTML = items.filter(e => !cat || e.category === cat).map((e, i) => `
        <article class="event" style="animation-delay:${Math.min(i, 8) * 0.05}s">
          <div class="event__media">
            ${e.image ? `<img src="${esc(src(e.image))}" alt="${esc(e.title)}" loading="lazy">` : icon(catIcon(e.category))}
            <span class="event__cat">${esc(e.category)}</span>
          </div>
          <div class="event__body"><h3>${esc(e.title)}</h3>${e.description ? `<p>${esc(e.description)}</p>` : ''}</div>
        </article>`).join('');
    };
    filters.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      filters.querySelectorAll('button').forEach(x => x.classList.toggle('is-active', x === b));
      draw(b.dataset.cat);
    });
    draw('');
  }

  // Thư viện (có tab lọc) + lightbox
  let photos = [], current = 0;
  function renderGallery(d) {
    const all = (d.items || []).filter(p => p.image);
    const cats = (d.categories || []).filter(c => all.some(p => (p.tags || []).includes(c)));
    const PAGE = 12;
    const grid = $('#gallery'), more = $('#gallery-more'), filters = $('#gallery-filters');
    let shown = 0;
    const add = () => {
      const next = photos.slice(shown, shown + PAGE);
      grid.insertAdjacentHTML('beforeend', next.map((p, k) => `
        <button type="button" class="gallery__item reveal" data-i="${shown + k}">
          <img src="${esc(src(p.image))}" alt="${esc(p.caption || 'Ảnh MC Huyền Trang')}" loading="lazy">
          ${p.caption ? `<span>${esc(p.caption)}</span>` : ''}
        </button>`).join(''));
      shown += next.length;
      more.hidden = shown >= photos.length;
      observe(grid);
    };
    const draw = cat => {
      photos = cat ? all.filter(p => (p.tags || []).includes(cat)) : all;
      grid.innerHTML = ''; shown = 0; add();
    };
    if (cats.length) {
      filters.innerHTML = ['', ...cats].map((c, i) =>
        `<button type="button" data-cat="${esc(c)}"${i ? '' : ' class="is-active"'}>${c ? esc(c) : 'Tất cả'}</button>`).join('');
      filters.addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b) return;
        filters.querySelectorAll('button').forEach(x => x.classList.toggle('is-active', x === b));
        draw(b.dataset.cat);
      });
    } else filters.hidden = true;
    draw('');
    more.addEventListener('click', add);
    grid.addEventListener('click', e => { const b = e.target.closest('.gallery__item'); if (b) openLb(+b.dataset.i); });
  }
  const lb = $('#lightbox');
  const showLb = () => {
    const p = photos[current];
    $('img', lb).src = src(p.image); $('img', lb).alt = p.caption || '';
    $('figcaption', lb).textContent = `${p.caption || ''}  ·  ${current + 1}/${photos.length}`;
  };
  const openLb = i => { current = i; showLb(); lb.hidden = false; document.body.style.overflow = 'hidden'; };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; };
  const move = n => { current = (current + n + photos.length) % photos.length; showLb(); };
  $('.lightbox__close', lb).addEventListener('click', closeLb);
  $('.lightbox__prev', lb).addEventListener('click', () => move(-1));
  $('.lightbox__next', lb).addEventListener('click', () => move(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') move(-1); else if (e.key === 'ArrowRight') move(1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1); tx = null; });

  // Video YouTube (chỉ tải khi bấm) + báo chí
  const ytInfo = url => {
    try {
      const u = new URL(url);
      const id = u.hostname.includes('youtu.be') ? u.pathname.slice(1) : (u.searchParams.get('v') || (u.pathname.match(/\/(embed|shorts)\/([\w-]+)/) || [])[2]);
      const t = u.searchParams.get('t') || u.searchParams.get('start') || '';
      const m = String(t).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
      const start = m ? (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0)) : 0;
      return id ? { id, start } : null;
    } catch { return null; }
  };
  function renderMedia(d) {
    const card = v => {
      if (v.file) {
        return `<div class="video video--file${v.vertical ? ' video--vertical' : ''} reveal">
          <div class="video__frame">
            <video controls playsinline preload="none"${v.poster ? ` poster="${esc(src(v.poster))}"` : ''} src="${esc(src(v.file))}"></video>
          </div>
          <h3>${esc(v.title)}</h3>
        </div>`;
      }
      const y = ytInfo(v.url || ''); if (!y) return '';
      return `<div class="video video--wide reveal">
        <div class="video__frame" data-id="${esc(y.id)}" data-start="${y.start}">
          <img src="${v.poster ? esc(src(v.poster)) : `https://i.ytimg.com/vi/${esc(y.id)}/hqdefault.jpg`}" alt="" loading="lazy" onerror="this.onerror=null;this.src='images/uploads/san-khau-hue.jpg'">
          <button class="video__play" type="button" aria-label="Phát video ${esc(v.title)}"><span>${icon('play')}</span></button>
        </div>
        <h3>${esc(v.title)}</h3>
      </div>`;
    };
    const vids = d.videos || [];
    const wide = vids.filter(v => !v.vertical), tall = vids.filter(v => v.vertical);
    $('#videos').innerHTML = `<div class="videos__row">${wide.map(card).join('')}</div>` +
      (tall.length ? `<div class="videos__row videos__row--tall">${tall.map(card).join('')}</div>` : '');
    $('#videos').addEventListener('click', e => {
      const f = e.target.closest('.video__frame[data-id]'); if (!f || f.querySelector('iframe')) return;
      f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.dataset.id)}?autoplay=1&start=${+f.dataset.start || 0}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    });
    // Chỉ phát 1 video/audio tại một thời điểm
    document.addEventListener('play', e => {
      document.querySelectorAll('#video video, #video audio').forEach(m => { if (m !== e.target) m.pause(); });
    }, true);
    $('#audios').innerHTML = (d.audios || []).filter(a => a.file).map(a => `
      <div class="audio reveal">
        <span class="audio__icon">${icon('headphones')}</span>
        <div class="audio__body"><h3>${esc(a.title)}</h3><audio controls preload="none" src="${esc(src(a.file))}"></audio></div>
      </div>`).join('');
    $('#press').innerHTML = (d.press || []).map(p => `
      <a class="press__item reveal" href="${esc(p.url)}" target="_blank" rel="noopener">
        ${p.image ? `<img src="${esc(src(p.image))}" alt="" loading="lazy">` : '<span></span>'}
        <div><span class="press__src">Báo chí · ${esc(p.source)}</span><h3>${esc(p.title)}</h3></div>
        <span class="press__arrow">↗</span>
      </a>`).join('');
  }

  // ---------- Form đặt lịch (Netlify Forms) ----------
  const form = $('#booking-form'), status = $('#booking-status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; status.className = 'booking__status'; status.textContent = 'Đang gửi…';
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error(res.status);
      status.className = 'booking__status ok';
      status.textContent = 'Cảm ơn bạn! Trang đã nhận được yêu cầu và sẽ liên hệ lại sớm.';
      form.reset();
    } catch {
      const s = window.__SETTINGS || {};
      status.className = 'booking__status err';
      status.innerHTML = `Chưa gửi được. Bạn vui lòng liên hệ trực tiếp qua ${s.zalo ? `<a href="${esc(zaloHref(s.zalo))}" target="_blank" rel="noopener">Zalo</a>` : ''}${s.email ? ` hoặc <a href="mailto:${esc(s.email)}">email</a>` : ''} nhé.`;
    } finally { btn.disabled = false; }
  });

  // ---------- Điều hướng ----------
  const nav = $('#nav'), toggle = $('#nav-toggle'), links = $('#nav-links'), toTop = $('#to-top');
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40);
    toTop.classList.toggle('is-visible', y > 700);
    let active = '';
    document.querySelectorAll('main section[id]').forEach(s => { if (s.offsetTop - 120 <= y) active = s.id; });
    links.querySelectorAll('a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + active));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); } });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
  $('#year').textContent = new Date().getFullYear();

  // ---------- Khởi động ----------
  Promise.all(['settings', 'about', 'services', 'achievements', 'events', 'gallery', 'media'].map(load))
    .then(([settings, about, services, achievements, events, gallery, media]) => {
      const safe = (fn, d) => { try { fn(d); } catch (err) { console.error(err); } };
      safe(renderSettings, settings); safe(renderAbout, about); safe(renderServices, services);
      safe(renderAchievements, achievements); safe(renderEvents, events); safe(renderGallery, gallery); safe(renderMedia, media);
      observe(); onScroll();
    });
})();
