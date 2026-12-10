// New Life Church Litein — progressive interactive enhancements.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = document.documentElement.dataset.wa || '254741277938';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Toast region ----------
  const toastRegion = document.createElement('div');
  toastRegion.className = 'toast-region';
  toastRegion.setAttribute('aria-live', 'polite');
  toastRegion.setAttribute('aria-atomic', 'true');
  document.body.appendChild(toastRegion);

  const notify = msg => {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastRegion.replaceChildren(el);
    clearTimeout(notify._t);
    notify._t = setTimeout(() => { if (el.parentNode) el.remove(); }, 2600);
  };

  // ---------- Focus trap helper ----------
  const trapFocus = (container, e) => {
    if (e.key !== 'Tab') return;
    const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter(el => !el.hidden && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  // ---------- Scroll progress, header, mobile CTA, back-to-top ----------
  const progressWrap = document.createElement('div');
  progressWrap.className = 'scroll-progress';
  progressWrap.setAttribute('aria-hidden', 'true');
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress__bar';
  progressWrap.appendChild(progressBar);
  document.body.appendChild(progressWrap);

  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  document.body.appendChild(toTop);

  const header = $('[data-header]'), cta = $('[data-mobile-cta]');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    progressBar.style.width = `${Math.min(100, Math.max(0, (y / max) * 100))}%`;
    if (header) {
      header.classList.toggle('is-scrolled', y > 8);
      if (!document.body.classList.contains('menu-open')) header.classList.toggle('is-hidden', y > 400 && y > lastY);
    }
    cta?.classList.toggle('is-visible', y > 600);
    toTop.classList.toggle('is-visible', y > 520);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  header?.addEventListener('focusin', () => header.classList.remove('is-hidden'));

  // ---------- Mobile menu ----------
  const btn = $('[data-menu-btn]'), nav = $('[data-nav]');
  const setMenu = open => {
    if (!btn || !nav) return;
    btn.setAttribute('aria-expanded', open);
    const label = btn.querySelector('span');
    if (label) label.textContent = open ? 'Close' : 'Menu';
    btn.querySelector('use')?.setAttribute('href', open ? '#i-close' : '#i-menu');
    nav.style.setProperty('--nav-top', (header?.getBoundingClientRect().bottom || 72) + 'px');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) nav.querySelector('a')?.focus();
  };
  btn?.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => {
    if (nav?.classList.contains('is-open')) {
      if (e.key === 'Escape') { setMenu(false); btn?.focus(); }
      else trapFocus(nav, e);
    }
  });
  nav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  matchMedia('(min-width: 1080px)').addEventListener('change', () => setMenu(false));

  // ---------- Scroll reveal ----------
  let io = null;
  if (!reduce && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]').forEach(el => io.observe(el));
  } else {
    $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
  }
  const forceReveal = root => $$('[data-reveal]', root).concat(root.hasAttribute?.('data-reveal') ? [root] : []).forEach(el => {
    el.classList.add('is-in');
    io?.unobserve(el);
  });

  // ---------- Nairobi live schedule & office status ----------
  const getNairobiNow = () => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Nairobi', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      day: days[map.weekday] ?? 0,
      hour: Number(map.hour) % 24,
      minute: Number(map.minute),
      dateStr: `${map.year}-${String(map.month).padStart(2, '0')}-${String(map.day).padStart(2, '0')}`
    };
  };

  const updateLiveStatus = () => {
    const now = getNairobiNow();
    const mins = now.hour * 60 + now.minute;
    let state = 'upcoming', text = 'Sunday 9:00 AM · Prayer 8:00 PM', shortText = 'Sun 9 AM · Prayer 8 PM', href = '/visit#times';

    if (now.day === 0 && mins >= 540 && mins < 780) {
      state = 'live';
      text = mins >= 570 ? 'Live now · Sunday Worship' : 'In service now · Live stream 9:30 AM';
      shortText = 'Live now';
      href = mins >= 570 ? 'https://www.youtube.com/@pastorrop/live' : '/watch';
    } else if (mins >= 1200 && mins < 1260) {
      state = 'live';
      text = 'Live now · Nightly Prayer';
      shortText = 'Live now';
      href = 'https://www.youtube.com/@pastorrop/live';
    } else if (now.day === 3 && mins >= 900 && mins < 1140) {
      state = 'live';
      text = 'Happening now · Midweek Fellowship';
      shortText = 'Fellowship now';
      href = '/ministries#groups';
    } else if (mins < 1200) {
      const diff = 1200 - mins;
      const h = Math.floor(diff / 60), m = diff % 60;
      text = h > 0 ? `Prayer live tonight at 8:00 PM (in ${h}h ${m}m)` : `Prayer live in ${m}m (8:00 PM)`;
      shortText = 'Prayer 8 PM';
      href = '/watch';
    }

    $$('[data-live-status]').forEach(el => {
      const isLight = el.classList.contains('live-pill--light');
      el.className = `live-pill${isLight ? ' live-pill--light' : ''}${state === 'live' ? ' live-pill--live' : ''}`;
      if (el.tagName === 'A') {
        el.href = href;
        if (href.startsWith('http')) { el.target = '_blank'; el.rel = 'noopener'; }
        else { el.removeAttribute('target'); el.removeAttribute('rel'); }
      }
      let fullEl = el.querySelector('.live-pill__full');
      let shortEl = el.querySelector('.live-pill__short');
      if (!fullEl || !shortEl) {
        const legacy = el.querySelector('span:last-child');
        fullEl = document.createElement('span');
        fullEl.className = 'live-pill__full';
        shortEl = document.createElement('span');
        shortEl.className = 'live-pill__short';
        if (legacy) legacy.replaceWith(fullEl, shortEl);
        else el.append(fullEl, shortEl);
      }
      if (fullEl.textContent !== text) fullEl.textContent = text;
      if (shortEl.textContent !== shortText) shortEl.textContent = shortText;
    });

    // Watch buttons: point at a live stream only while one is actually on.
    let w = { href: '/watch#latest', long: 'Watch latest message', short: 'Watch', live: false };
    if (now.day === 0 && mins >= 570 && mins < 780) w = { href: 'https://www.youtube.com/@pastorrop/live', long: 'Watch Sunday live', short: 'Live now', live: true };
    else if (mins >= 1200 && mins < 1260) w = { href: 'https://www.youtube.com/@pastorrop/live', long: 'Join prayer live', short: 'Pray live', live: true };
    $$('[data-watch-cta]').forEach(el => {
      el.href = w.href;
      if (w.live) { el.target = '_blank'; el.rel = 'noopener'; } else { el.removeAttribute('target'); el.removeAttribute('rel'); }
      const label = el.querySelector('span');
      if (label) label.textContent = el.hasAttribute('data-watch-long') ? w.long : w.short;
      el.classList.toggle('is-live', w.live);
    });

    const officeEl = $('[data-office-status]');
    if (officeEl) {
      const isWeekday = now.day >= 1 && now.day <= 5;
      const isOpen = isWeekday && mins >= 480 && mins < 900;
      officeEl.classList.toggle('is-open', isOpen);
      officeEl.textContent = isOpen ? 'Open now · until 3:00 PM EAT' : 'Closed now · Mon–Fri, 8:00 AM – 3:00 PM';
    }
  };
  updateLiveStatus();
  setInterval(updateLiveStatus, 60000);

  // ---------- Global Quick-Search Modal (Ctrl+K / /) ----------
  const SEARCH_INDEX = [
    { title: 'Plan your Sunday visit', desc: 'Service times 9:00 AM – 1:00 PM, parking & what to expect', url: '/visit#plan', tag: 'Visit' },
    { title: 'Directions & Map (Litein)', desc: 'Opposite Koiwa Road junction, near Litein Shopping Centre', url: '/visit#location', tag: 'Location' },
    { title: 'Give via M-PESA (Till 6887385)', desc: 'Copy Till 6887385 or request an official receipt', url: '/give', tag: 'Give', copy: '6887385' },
    { title: 'Watch Latest Sermon & Archive', desc: 'Filter messages by series, speaker, or take notes', url: '/watch#archive', tag: 'Watch' },
    { title: 'Shine Jesus FM Radio', desc: 'Listen live — low-data English & Kiswahili audio stream', url: '/watch#radio', tag: 'Radio' },
    { title: 'Request Prayer or Counselling', desc: 'Confidential WhatsApp prayer form with Pastor Rop', url: '/connect#prayer', tag: 'Prayer' },
    { title: 'Upcoming Events & Programmes', desc: 'Holy Communion, Night Vigils & calendar downloads', url: '/events', tag: 'Events' },
    { title: 'Kids & Sunday School', desc: 'Sundays 10:30 AM – 12:30 PM · Nursery to Teens + Child Safety', url: '/ministries#kids', tag: 'Ministries' },
    { title: 'Choirs & Midweek Fellowship', desc: 'Wednesdays 3:00 – 7:00 PM at the church', url: '/ministries#choir', tag: 'Ministries' },
    { title: 'Healing & Deliverance', desc: 'Prayer for healing and restoration during Sunday services', url: '/ministries#healing', tag: 'Ministries' },
    { title: 'Join a Fellowship / Serve', desc: 'Connect with groups, ushers, choirs, baptism & membership', url: '/connect', tag: 'Connect' },
    { title: 'Meet Pastor Patrick Rop', desc: 'Senior Pastor story, leadership & beliefs', url: '/about#leadership', tag: 'About' },
    { title: 'Contact Church Office', desc: 'Call or WhatsApp 0741 277 938 (Mon–Fri, 8 AM – 3 PM)', url: '/contact', tag: 'Contact' },
    { title: 'Frequently Asked Questions', desc: 'What to wear, children, giving, parking & languages', url: '/visit#faq', tag: 'FAQ' },
    { title: 'Filming & Livestream Notice', desc: 'Public notice by Shine Jesus Media Department · 0741 277 938', url: '/filming-notice', tag: 'Notice' }
  ];

  let searchModal = null, lastFocus = null;
  const closeSearch = () => {
    if (!searchModal) return;
    searchModal.hidden = true;
    document.body.classList.remove('menu-open');
    lastFocus?.focus();
  };

  const openSearch = () => {
    lastFocus = document.activeElement;
    if (!searchModal) {
      searchModal = document.createElement('div');
      searchModal.className = 'cmd-modal';
      searchModal.setAttribute('role', 'dialog');
      searchModal.setAttribute('aria-modal', 'true');
      searchModal.setAttribute('aria-label', 'Quick search');
      searchModal.innerHTML = `
        <div class="cmd-box">
          <div class="cmd-head">
            <svg class="i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input type="search" placeholder="Search services, till 6887385, sermons, kids, prayer…" aria-label="Search site">
            <button type="button" class="cmd-close">Esc</button>
          </div>
          <div class="cmd-results" role="listbox"></div>
        </div>`;
      document.body.appendChild(searchModal);

      const input = searchModal.querySelector('input');
      const resultsEl = searchModal.querySelector('.cmd-results');
      let activeIdx = 0;

      const render = () => {
        const q = input.value.trim().toLowerCase();
        const matches = SEARCH_INDEX.filter(it => !q || `${it.title} ${it.desc} ${it.tag}`.toLowerCase().includes(q));
        activeIdx = 0;
        resultsEl.replaceChildren();
        if (!matches.length) {
          const empty = document.createElement('p');
          empty.className = 'cmd-empty';
          empty.textContent = 'No quick match found. Try "prayer", "till", "kids", or "watch".';
          resultsEl.appendChild(empty);
          return;
        }
        matches.forEach((it, idx) => {
          const a = document.createElement('a');
          a.className = `cmd-item${idx === 0 ? ' is-active' : ''}`;
          a.href = it.url;
          a.setAttribute('role', 'option');
          const main = document.createElement('span');
          main.className = 'cmd-item__main';
          const b = document.createElement('b'); b.textContent = it.title;
          const sm = document.createElement('small'); sm.textContent = it.desc;
          main.append(b, sm);
          const tag = document.createElement('span');
          tag.className = 'cmd-item__tag';
          tag.textContent = it.copy ? `Copy ${it.copy}` : it.tag;
          if (it.copy) {
            tag.addEventListener('click', ev => {
              ev.preventDefault(); ev.stopPropagation();
              copyText(it.copy, `Copied M-PESA till ${it.copy}`);
            });
          }
          a.append(main, tag);
          a.addEventListener('click', () => closeSearch());
          resultsEl.appendChild(a);
        });
      };

      input.addEventListener('input', render);
      searchModal.querySelector('.cmd-close').addEventListener('click', closeSearch);
      searchModal.addEventListener('click', e => { if (e.target === searchModal) closeSearch(); });
      searchModal.addEventListener('keydown', e => {
        const items = $$('.cmd-item', resultsEl);
        if (e.key === 'Escape') { e.preventDefault(); closeSearch(); return; }
        if (e.key === 'ArrowDown' && items.length) {
          e.preventDefault();
          items[activeIdx]?.classList.remove('is-active');
          activeIdx = (activeIdx + 1) % items.length;
          items[activeIdx]?.classList.add('is-active');
          items[activeIdx]?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp' && items.length) {
          e.preventDefault();
          items[activeIdx]?.classList.remove('is-active');
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          items[activeIdx]?.classList.add('is-active');
          items[activeIdx]?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter' && items[activeIdx]) {
          e.preventDefault();
          items[activeIdx].click();
        } else {
          trapFocus(searchModal, e);
        }
      });
      render();
    }
    searchModal.hidden = false;
    document.body.classList.add('menu-open');
    const inp = searchModal.querySelector('input');
    inp.value = '';
    inp.dispatchEvent(new Event('input'));
    setTimeout(() => inp.focus(), 10);
  };

  // Ensure a search trigger exists in the header on every page
  const headerInner = $('.header__inner');
  if (headerInner && !$('[data-search-open]', headerInner)) {
    const sb = document.createElement('button');
    sb.type = 'button';
    sb.className = 'search-btn';
    sb.setAttribute('data-search-open', '');
    sb.setAttribute('aria-label', 'Quick search (Ctrl+K)');
    sb.innerHTML = '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span><kbd>Ctrl K</kbd>';
    const menuBtn = $('[data-menu-btn]', headerInner);
    if (menuBtn) {
      const wrap = document.createElement('div');
      wrap.className = 'header__actions';
      menuBtn.parentNode.insertBefore(wrap, menuBtn);
      wrap.append(sb, menuBtn);
    } else headerInner.appendChild(sb);
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-search-open]')) openSearch(); });
  addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
    if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey)) {
      e.preventDefault();
      openSearch();
    }
  });

  // ---------- Clipboard copy with fallback + toast ----------
  const copyText = async (text, toastMsg = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { ta.remove(); notify('Could not copy automatically.'); return false; }
      ta.remove();
    }
    notify(toastMsg);
    return true;
  };

  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const text = b.dataset.copy;
    const ok = await copyText(text, b.dataset.copyToast || `Copied: ${text}`);
    if (!ok) return;
    const label = b.querySelector('.sr-only, [data-copy-label]') || b;
    const was = label.textContent;
    b.classList.add('is-done');
    label.textContent = 'Copied';
    setTimeout(() => { b.classList.remove('is-done'); label.textContent = was; }, 2000);
  });

  // ---------- Mutual-exclusion media manager (YouTube embeds + Radio) ----------
  let activeEmbed = null;
  const restoreEmbed = () => {
    if (!activeEmbed) return;
    const { container, placeholder } = activeEmbed;
    if (container.isConnected) {
      container.replaceChildren(...placeholder);
      container.setAttribute('data-embed', activeEmbed.src);
      container.style.cursor = 'pointer';
    }
    activeEmbed = null;
  };

  const radioAudio = $('#radio audio');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-embed]');
    if (!b) return;
    restoreEmbed();
    if (radioAudio && !radioAudio.paused) radioAudio.pause();

    const src = b.dataset.embed;
    const placeholder = [...b.childNodes].map(n => n.cloneNode(true));
    const f = document.createElement('iframe');
    f.src = src;
    f.title = b.getAttribute('aria-label') || 'Embedded content';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.loading = 'lazy';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    b.replaceChildren(f);
    b.removeAttribute('data-embed');
    b.style.cursor = 'auto';
    f.focus();
    if (src.includes('youtube')) activeEmbed = { container: b, placeholder, src };
  });

  // ---------- Custom Shine Jesus FM radio controls & sticky mini-bar ----------
  const radioWrap = $('[data-radio-player]');
  if (radioWrap && radioAudio) {
    const playBtn = $('[data-radio-toggle]', radioWrap);
    const statusEl = $('[data-radio-status]', radioWrap);
    let miniBar = null;

    const syncRadioUI = (playing, label) => {
      radioWrap.classList.toggle('is-playing', playing);
      if (playBtn) playBtn.textContent = playing ? 'Pause radio' : 'Play Shine Jesus FM';
      if (statusEl && label) statusEl.textContent = label;
      if (miniBar) {
        const mb = miniBar.querySelector('button[data-mini-toggle]');
        if (mb) mb.textContent = playing ? 'Pause' : 'Play';
      }
    };

    const toggleRadio = () => {
      if (radioAudio.paused) {
        restoreEmbed();
        syncRadioUI(false, 'Connecting to Shine Jesus FM…');
        radioAudio.play().catch(() => syncRadioUI(false, 'Could not start stream — try Zeno.FM link'));
      } else {
        radioAudio.pause();
      }
    };

    playBtn?.addEventListener('click', toggleRadio);
    radioAudio.addEventListener('play', () => {
      restoreEmbed();
      if (!miniBar) {
        miniBar = document.createElement('div');
        miniBar.className = 'radio-mini';
        miniBar.innerHTML = '<span>Shine Jesus FM</span><button type="button" class="btn btn--primary btn--sm" style="min-height:32px;padding:.3rem .75rem" data-mini-toggle>Pause</button><button type="button" class="cmd-close" aria-label="Close radio mini player">×</button>';
        miniBar.querySelector('[data-mini-toggle]').addEventListener('click', toggleRadio);
        miniBar.querySelector('.cmd-close').addEventListener('click', () => { radioAudio.pause(); miniBar.hidden = true; });
        document.body.appendChild(miniBar);
      }
      miniBar.hidden = false;
      syncRadioUI(true, 'Connecting…');
    });
    radioAudio.addEventListener('playing', () => syncRadioUI(true, 'Live · Shine Jesus FM'));
    radioAudio.addEventListener('pause', () => syncRadioUI(false, 'Paused'));
    radioAudio.addEventListener('waiting', () => syncRadioUI(true, 'Buffering…'));
    radioAudio.addEventListener('error', () => syncRadioUI(false, 'Stream interrupted — press Play to retry'));
  }

  // ---------- Lightbox (photo mosaics + event posters) ----------
  let lbEl = null, lbItems = [], lbIdx = 0, lbPrevFocus = null;
  const closeLightbox = () => {
    if (!lbEl) return;
    lbEl.hidden = true;
    document.body.classList.remove('menu-open');
    lbPrevFocus?.focus();
  };
  const showLightboxItem = idx => {
    lbIdx = (idx + lbItems.length) % lbItems.length;
    const item = lbItems[lbIdx];
    const img = lbEl.querySelector('.lightbox__img');
    const cap = lbEl.querySelector('.lightbox__caption');
    const act = lbEl.querySelector('.lightbox__action');
    img.src = item.src;
    img.alt = item.alt || '';
    cap.textContent = item.caption || item.alt || '';
    if (item.actionHref) {
      act.hidden = false;
      act.href = item.actionHref;
      act.textContent = item.actionLabel || 'Open link';
    } else act.hidden = true;
    $$('.lightbox__nav', lbEl).forEach(n => n.hidden = lbItems.length < 2);
  };
  const openLightbox = (items, startIdx = 0) => {
    lbPrevFocus = document.activeElement;
    lbItems = items;
    if (!lbEl) {
      lbEl = document.createElement('div');
      lbEl.className = 'lightbox';
      lbEl.setAttribute('role', 'dialog');
      lbEl.setAttribute('aria-modal', 'true');
      lbEl.setAttribute('aria-label', 'Image viewer');
      lbEl.innerHTML = `
        <button type="button" class="lightbox__close" aria-label="Close viewer"><svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        <button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous image">‹</button>
        <div class="lightbox__dialog">
          <img class="lightbox__img" src="" alt="">
          <div class="lightbox__bar">
            <p class="lightbox__caption"></p>
            <a class="btn btn--primary btn--sm lightbox__action" target="_blank" rel="noopener" hidden></a>
          </div>
        </div>
        <button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next image">›</button>`;
      document.body.appendChild(lbEl);
      lbEl.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
      lbEl.querySelector('.lightbox__nav--prev').addEventListener('click', () => showLightboxItem(lbIdx - 1));
      lbEl.querySelector('.lightbox__nav--next').addEventListener('click', () => showLightboxItem(lbIdx + 1));
      lbEl.addEventListener('click', e => { if (e.target === lbEl) closeLightbox(); });
      lbEl.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') showLightboxItem(lbIdx - 1);
        else if (e.key === 'ArrowRight') showLightboxItem(lbIdx + 1);
        else trapFocus(lbEl, e);
      });
    }
    lbEl.hidden = false;
    document.body.classList.add('menu-open');
    showLightboxItem(startIdx);
    lbEl.querySelector('.lightbox__close').focus();
  };

  $$('.mosaic').forEach(mosaic => {
    const photos = $$('.photo img', mosaic);
    const items = photos.map(img => ({ src: img.currentSrc || img.src, alt: img.alt, caption: img.alt }));
    photos.forEach((img, i) => {
      const box = img.closest('.photo');
      box.setAttribute('tabindex', '0');
      box.setAttribute('role', 'button');
      box.setAttribute('aria-label', `Enlarge photo: ${img.alt}`);
      box.addEventListener('click', () => openLightbox(items, i));
      box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(items, i); } });
    });
  });

  document.addEventListener('click', e => {
    const poster = e.target.closest('.invite__poster, .event__poster');
    if (!poster) return;
    const img = poster.querySelector('img');
    if (!img) return;
    e.preventDefault();
    openLightbox([{
      src: img.currentSrc || img.src,
      alt: img.alt,
      caption: img.alt,
      actionHref: poster.href,
      actionLabel: 'Get directions on Google Maps'
    }], 0);
  });

  // ---------- Calendar (.ics) generator ----------
  const downloadICS = ({ title, start, end, location, description, url }) => {
    const clean = d => d.replace(/-/g, '') + 'T090000';
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//New Life Church Litein//Events//EN', 'BEGIN:VEVENT',
      `UID:${(title || 'event').toLowerCase().replace(/[^a-z0-9]+/g, '-')}@newlife-litein.pages.dev`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART;TZID=Africa/Nairobi:${clean(start)}`,
      `DTEND;TZID=Africa/Nairobi:${(end || start).replace(/-/g, '')}T130000`,
      `SUMMARY:${(title || 'New Life Church Event').replace(/[,;]/g, '\\$&')}`,
      `LOCATION:${(location || 'New Life Church, Litein').replace(/[,;]/g, '\\$&')}`,
      `DESCRIPTION:${(description || '').replace(/[\r\n]+/g, ' ').replace(/[,;]/g, '\\$&')}`,
      url ? `URL:${url}` : '',
      'END:VEVENT', 'END:VCALENDAR'
    ].filter(Boolean).join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(title || 'event').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    notify('Calendar event downloaded');
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ics]');
    if (!b) return;
    downloadICS({
      title: b.dataset.title,
      start: b.dataset.start,
      end: b.dataset.end,
      location: b.dataset.location,
      description: b.dataset.desc,
      url: location.href
    });
  });

  // ---------- Events: Upcoming vs Past tabs + dynamic status badges ----------
  const previewDateParam = new URLSearchParams(location.search).get('previewDate');
  const getToday = () => {
    const d = previewDateParam && /^\d{4}-\d{2}-\d{2}$/.test(previewDateParam) ? new Date(previewDateParam + 'T12:00:00') : new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const eventList = $('[data-events]');
  if (eventList) {
    const today = getToday();
    const cards = $$(':scope > [data-end]', eventList);
    const tabsWrap = $('[data-events-tabs]');
    const emptyEl = $('[data-events-empty]');
    let upCount = 0, pastCount = 0;

    cards.forEach(c => {
      const start = new Date((c.dataset.start || c.dataset.end) + 'T00:00:00');
      const end = new Date(c.dataset.end + 'T23:59:59');
      const isPast = end < today;
      c.dataset.status = isPast ? 'past' : 'upcoming';
      if (isPast) pastCount++; else upCount++;

      const body = $('.event__body', c);
      if (body && !$('[data-event-badge]', body)) {
        const badge = document.createElement('span');
        badge.setAttribute('data-event-badge', '');
        if (isPast) {
          badge.className = 'event__badge event__badge--past';
          badge.textContent = 'Past programme';
        } else if (start <= today && end >= today) {
          badge.className = 'event__badge event__badge--now';
          badge.textContent = 'Happening now';
        } else {
          const days = Math.ceil((start - today) / 86400000);
          badge.className = 'event__badge';
          badge.textContent = days === 1 ? 'Starts tomorrow' : `Starts in ${days} days`;
        }
        body.prepend(badge);
      }
    });

    const showTab = mode => {
      let visible = 0;
      cards.forEach(c => {
        const match = mode === 'all' || c.dataset.status === mode;
        c.hidden = !match;
        if (match) { visible++; forceReveal(c); }
      });
      if (emptyEl) emptyEl.hidden = visible > 0;
      $$('[data-events-tab]', tabsWrap || document).forEach(t => {
        t.setAttribute('aria-selected', t.dataset.eventsTab === mode ? 'true' : 'false');
      });
    };

    if (tabsWrap) {
      const uCountEl = $('[data-count="upcoming"]', tabsWrap);
      const pCountEl = $('[data-count="past"]', tabsWrap);
      if (uCountEl) uCountEl.textContent = `(${upCount})`;
      if (pCountEl) pCountEl.textContent = `(${pastCount})`;
      tabsWrap.addEventListener('click', e => {
        const t = e.target.closest('[data-events-tab]');
        if (t) showTab(t.dataset.eventsTab);
      });
    }
    showTab(upCount > 0 ? 'upcoming' : 'all');
  }

  // ---------- Sermon archive filter, URL sync, series chips & personal notes ----------
  const filter = $('[data-sermon-filter]');
  if (filter) {
    const items = $$('[data-sermons] > *');
    const countEl = $('[data-sermon-count]');
    const emptyEl = $('[data-sermon-empty]');
    const chipsWrap = $('[data-series-chips]');

    // Restore URL params
    const params = new URLSearchParams(location.search);
    if (params.has('q')) filter.q.value = params.get('q');
    if (params.has('series')) filter.series.value = params.get('series');
    if (params.has('speaker')) filter.speaker.value = params.get('speaker');

    const runFilter = () => {
      const q = filter.q.value.trim().toLowerCase();
      const se = filter.series.value;
      const sp = filter.speaker.value;
      let n = 0;
      items.forEach(it => {
        const spVal = it.dataset.speaker || '';
        const matchSp = !sp || (sp === '_other' ? spVal === '' : spVal === sp);
        const show = (!q || (it.dataset.text || '').includes(q)) && (!se || it.dataset.series === se) && matchSp;
        it.hidden = !show;
        if (show) { n++; forceReveal(it); }
      });
      if (countEl) countEl.textContent = `${n} of ${items.length} messages`;
      if (emptyEl) emptyEl.hidden = n > 0;
      if (chipsWrap) {
        $$('[data-series-chip]', chipsWrap).forEach(ch => {
          const active = ch.dataset.seriesChip === se;
          ch.classList.toggle('is-active', active);
          ch.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      const next = new URLSearchParams();
      if (q) next.set('q', filter.q.value.trim());
      if (se) next.set('series', se);
      if (sp) next.set('speaker', sp);
      const qs = next.toString();
      history.replaceState(null, '', qs ? `?${qs}${location.hash}` : location.pathname + location.hash);
    };

    filter.addEventListener('input', runFilter);
    filter.addEventListener('submit', e => e.preventDefault());
    chipsWrap?.addEventListener('click', e => {
      const ch = e.target.closest('[data-series-chip]');
      if (!ch) return;
      filter.series.value = ch.dataset.seriesChip;
      runFilter();
    });
    $('[data-sermon-reset]')?.addEventListener('click', () => {
      filter.reset();
      runFilter();
      filter.q.focus();
    });

    // Personal sermon notes saved in localStorage
    items.forEach(it => {
      const embedBtn = $('[data-embed]', it);
      const body = $('.sermon__body', it);
      const title = $('h3', it)?.textContent || 'Sermon';
      const match = (embedBtn?.dataset.embed || '').match(/embed\/([^?&]+)/);
      const vid = match ? match[1] : '';
      if (!vid || !body) return;
      const key = `nll_note_${vid}`;
      let saved = '';
      try { saved = localStorage.getItem(key) || ''; } catch {}

      const links = $('.sermon__links', body);
      const btnNote = document.createElement('button');
      btnNote.type = 'button';
      btnNote.className = `sermon__notes-btn${saved ? ' has-note' : ''}`;
      btnNote.setAttribute('aria-expanded', 'false');
      btnNote.textContent = saved ? 'Edit note' : 'Take notes';

      if (links) {
        links.className = 'sermon__actions';
        links.appendChild(btnNote);
      } else body.appendChild(btnNote);

      const box = document.createElement('div');
      box.className = 'sermon-note-box';
      box.hidden = true;
      box.innerHTML = `
        <label style="font-size:.85rem">Personal sermon notes <span class="opt">(saved on this device)</span>
          <textarea placeholder="Key verses, prayer points, takeaways…"></textarea>
        </label>
        <div class="sermon-note-box__foot">
          <span data-note-status>${saved ? 'Saved locally' : 'Type to auto-save'}</span>
          <div style="display:flex;gap:.4rem">
            <button type="button" class="btn btn--ghost btn--sm" style="min-height:34px;padding:.3rem .7rem;font-size:.8rem" data-note-copy>Copy</button>
            <a class="btn btn--primary btn--sm" style="min-height:34px;padding:.3rem .7rem;font-size:.8rem" target="_blank" rel="noopener" data-note-wa>WhatsApp</a>
          </div>
        </div>`;
      const shareBar = $('.share', body);
      body.insertBefore(box, shareBar || null);

      const ta = box.querySelector('textarea');
      const status = box.querySelector('[data-note-status]');
      const waLink = box.querySelector('[data-note-wa]');
      ta.value = saved;

      const syncWa = () => {
        const txt = `Notes — ${title}\n${ta.value.trim()}`;
        waLink.href = `https://wa.me/?text=${encodeURIComponent(txt)}`;
      };
      syncWa();

      btnNote.addEventListener('click', () => {
        box.hidden = !box.hidden;
        btnNote.setAttribute('aria-expanded', String(!box.hidden));
        if (!box.hidden) ta.focus();
      });
      ta.addEventListener('input', () => {
        const val = ta.value;
        try {
          if (val.trim()) localStorage.setItem(key, val);
          else localStorage.removeItem(key);
        } catch {}
        const has = !!val.trim();
        btnNote.classList.toggle('has-note', has);
        btnNote.textContent = has ? 'Edit note' : 'Take notes';
        status.textContent = has ? 'Saved on this device' : 'Cleared';
        syncWa();
      });
      box.querySelector('[data-note-copy]').addEventListener('click', () => {
        if (!ta.value.trim()) { notify('Write a note first'); return; }
        copyText(`${title}\n\n${ta.value.trim()}`, 'Sermon notes copied');
      });
    });

    runFilter();
  }

  // ---------- Plan Your Visit: upcoming Sunday pills & conditional kids ages ----------
  const sundayPills = $('[data-sunday-pills]');
  const pvDate = $('#pv-date');
  if (sundayPills && pvDate) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const fmtISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    pvDate.min = fmtISO(today);

    const d = new Date(today);
    const diff = (7 - d.getDay()) % 7;
    d.setDate(d.getDate() + diff);
    for (let i = 0; i < 4; i++) {
      const iso = fmtISO(d);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.sundayVal = iso;
      const label = i === 0 && diff === 0 ? 'Today (Sun)' : i === 0 ? 'This Sunday' : d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short' });
      b.textContent = `${label} · ${d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short' })}`.replace(`${label} · ${label}`, label);
      if (i === 0 && diff !== 0) b.textContent = `This Sun, ${d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short' })}`;
      b.addEventListener('click', () => {
        pvDate.value = iso;
        $$('[data-sunday-val]', sundayPills).forEach(x => x.classList.toggle('is-active', x === b));
      });
      sundayPills.appendChild(b);
      d.setDate(d.getDate() + 7);
    }
    pvDate.addEventListener('change', () => {
      $$('[data-sunday-val]', sundayPills).forEach(x => x.classList.toggle('is-active', x.dataset.sundayVal === pvDate.value));
    });
  }

  // Conditional form fields
  $$('[data-show-when]').forEach(box => {
    const [targetId, expected] = box.dataset.showWhen.split('=');
    const ctrl = document.getElementById(targetId);
    if (!ctrl) return;
    const sync = () => {
      const active = ctrl.type === 'checkbox' ? (ctrl.checked ? 'true' : 'false') === expected : ctrl.value === expected;
      box.hidden = !active;
      if (!active) $$('input[type="checkbox"]', box).forEach(cb => cb.checked = false);
    };
    ctrl.addEventListener('change', sync);
    sync();
  });

  // ---------- Prayer topic chips & Connect quick prefill ----------
  const prayerTags = $('[data-prayer-tags]');
  const prayerMsg = $('#pr-msg');
  if (prayerTags && prayerMsg) {
    const selected = new Set();
    let hiddenInput = $('#pr-topics');
    if (!hiddenInput) {
      hiddenInput = document.createElement('input');
      hiddenInput.type = 'hidden';
      hiddenInput.id = 'pr-topics';
      hiddenInput.dataset.label = 'Prayer focus';
      prayerTags.appendChild(hiddenInput);
    }
    prayerTags.addEventListener('click', e => {
      const b = e.target.closest('button[data-tag]');
      if (!b) return;
      const t = b.dataset.tag;
      if (selected.has(t)) selected.delete(t); else selected.add(t);
      b.classList.toggle('is-active', selected.has(t));
      b.setAttribute('aria-pressed', selected.has(t) ? 'true' : 'false');
      hiddenInput.value = [...selected].join(', ');
    });
  }

  // ---------- Forms → WhatsApp with fallback & edit/reset ----------
  $$('form[data-wa]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (form.querySelector('.hp input')?.value) return;
      let ok = true;
      $$('[data-validate]', form).forEach(f => {
        const err = form.querySelector(`#${f.id}-error`);
        let msg = '';
        if (f.required && f.value.trim().length < (+f.dataset.min || 1)) msg = f.dataset.msg || 'Please fill in this field.';
        else if (f.type === 'tel' && f.value.trim() && !/^\+?[\d\s()-]{9,16}$/.test(f.value.trim())) msg = 'Please enter a valid phone number, e.g. 0712 345 678.';
        else if (f.type === 'email' && f.value.trim() && !f.checkValidity()) msg = 'Please enter a valid email address.';
        f.setAttribute('aria-invalid', !!msg);
        if (err) err.textContent = msg;
        if (msg && ok) { f.focus(); ok = false; }
      });
      if (!ok) return;

      const lines = [form.dataset.wa];
      const groups = new Map();
      $$('[data-label]', form).forEach(f => {
        if (f.closest('[hidden]')) return;
        const lbl = f.dataset.label;
        if (f.type === 'checkbox') {
          if (f.checked) {
            if (f.value && f.value !== 'on') {
              if (!groups.has(lbl)) groups.set(lbl, []);
              groups.get(lbl).push(f.value);
            } else lines.push(`${lbl}: Yes`);
          }
        } else {
          const v = f.value.trim();
          if (v) lines.push(`${lbl}: ${v}`);
        }
      });
      groups.forEach((vals, lbl) => lines.push(`${lbl}: ${vals.join(', ')}`));

      const waUrl = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener');

      const done = form.nextElementSibling;
      if (done?.classList.contains('form-success')) {
        form.hidden = true;
        done.hidden = false;
        let actions = done.querySelector('.form-actions');
        if (!actions) {
          actions = document.createElement('div');
          actions.className = 'form-actions';
          const openA = document.createElement('a');
          openA.className = 'btn btn--ink btn--sm';
          openA.target = '_blank'; openA.rel = 'noopener';
          openA.setAttribute('data-wa-fallback', '');
          openA.textContent = 'Open WhatsApp manually';
          const resetB = document.createElement('button');
          resetB.type = 'button';
          resetB.className = 'btn btn--ghost btn--sm';
          resetB.textContent = 'Edit / send another';
          resetB.addEventListener('click', () => {
            done.hidden = true;
            form.hidden = false;
            form.querySelector('input, textarea, select')?.focus();
          });
          actions.append(openA, resetB);
          if (form.id === 'visit-form' || form.querySelector('#pv-date')) {
            const calBtn = document.createElement('a');
            calBtn.className = 'btn btn--ghost btn--sm';
            calBtn.href = '/sunday-service.ics';
            calBtn.textContent = 'Add Sunday to calendar';
            actions.appendChild(calBtn);
          }
          done.appendChild(actions);
        }
        const fb = done.querySelector('[data-wa-fallback]');
        if (fb) fb.href = waUrl;
        done.focus();
      }
    });
  });

  // ---------- Ministries category filter ----------
  const minFilter = $('[data-ministry-filter]');
  if (minFilter) {
    const rows = $$('.ministry[data-cat]');
    const countEl = $('[data-ministry-count]');
    const apply = cat => {
      let n = 0;
      rows.forEach(r => {
        const cats = (r.dataset.cat || '').split(/\s+/);
        const show = !cat || cats.includes(cat);
        r.hidden = !show;
        if (show) { n++; forceReveal(r); }
      });
      if (countEl) countEl.textContent = cat ? `Showing ${n} of ${rows.length} ministries` : `Showing all ${rows.length} ministries`;
      $$('[data-ministry-cat]', minFilter).forEach(b => {
        const on = b.dataset.ministryCat === cat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    };
    minFilter.addEventListener('click', e => {
      const b = e.target.closest('[data-ministry-cat]');
      if (b) apply(b.dataset.ministryCat);
    });
    apply('');
  }

  // ---------- Generic accessible tabs (Kids programme, About timeline) ----------
  $$('[data-tabs]').forEach(wrap => {
    const tabs = $$('[role="tab"]', wrap);
    const panels = $$('[role="tabpanel"]', wrap);
    const activate = id => {
      tabs.forEach(t => {
        const on = t.getAttribute('aria-controls') === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(p => { p.hidden = p.id !== id; });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => activate(t.getAttribute('aria-controls')));
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
          next.focus();
          activate(next.getAttribute('aria-controls'));
        }
      });
    });
    if (tabs[0]) activate(tabs[0].getAttribute('aria-controls'));
  });

  // ---------- Give page interactive M-PESA assistant ----------
  const giveAssistant = $('[data-give-assistant]');
  if (giveAssistant) {
    const purposeSel = $('#rc-purpose');
    const amountInp = $('#rc-amount');
    const stepAmount = $('[data-step-amount]');
    let chosenPurpose = 'Tithe';

    giveAssistant.addEventListener('click', e => {
      const p = e.target.closest('[data-give-purpose]');
      if (p) {
        chosenPurpose = p.dataset.givePurpose;
        $$('[data-give-purpose]', giveAssistant).forEach(b => {
          b.classList.toggle('is-active', b === p);
          b.setAttribute('aria-pressed', b === p ? 'true' : 'false');
        });
        if (purposeSel) purposeSel.value = chosenPurpose;
      }
      const amt = e.target.closest('[data-give-amt]');
      if (amt) {
        $$('[data-give-amt]', giveAssistant).forEach(b => b.classList.toggle('is-active', b === amt));
        if (amountInp) amountInp.value = amt.dataset.giveAmt;
        if (stepAmount) stepAmount.textContent = `KES ${Number(amt.dataset.giveAmt).toLocaleString()} (${chosenPurpose})`;
      }
    });

    $$('.steps--interactive li').forEach(li => {
      li.setAttribute('tabindex', '0');
      const toggle = () => li.classList.toggle('is-checked');
      li.addEventListener('click', toggle);
      li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  }

  // ---------- FAQ search & expand/collapse all ----------
  const faqTools = $('[data-faq-tools]');
  const faqList = $('.faq');
  if (faqTools && faqList) {
    const items = $$('details', faqList);
    const search = $('input[type="search"]', faqTools);
    const toggleAll = $('[data-faq-toggle]', faqTools);
    let allOpen = false;

    search?.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      items.forEach(d => {
        const hit = !q || d.textContent.toLowerCase().includes(q);
        d.hidden = !hit;
        if (q && hit) d.open = true;
      });
    });
    toggleAll?.addEventListener('click', () => {
      allOpen = !allOpen;
      items.forEach(d => { if (!d.hidden) d.open = allOpen; });
      toggleAll.textContent = allOpen ? 'Collapse all' : 'Expand all';
    });
  }

  // ---------- Expiring sections, home invite fallback & copyright year ----------
  const todayRef = getToday();
  $$('[data-expires]').forEach(el => {
    if (new Date(el.dataset.expires + 'T23:59:59') < todayRef) el.hidden = true;
  });
  const inviteSlot = $('[data-invite-slot]');
  if (inviteSlot) {
    const timed = $$('[data-end]', inviteSlot)
      .filter(el => new Date(el.dataset.end + 'T23:59:59') >= todayRef)
      .sort((a, b) => (a.dataset.start || a.dataset.end).localeCompare(b.dataset.start || b.dataset.end));
    const fb = $('[data-invite-fallback]', inviteSlot);
    if (timed.length) {
      timed.forEach((el, idx) => { el.hidden = idx !== 0; if (idx === 0) forceReveal(el); });
      if (fb) fb.hidden = true;
    } else if (fb) {
      fb.hidden = false;
      forceReveal(fb);
    }
  }
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // ---------- Service Worker registration ----------
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
})();
