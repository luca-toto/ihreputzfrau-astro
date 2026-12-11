/*
 * Eigenes Frontend-Script (ohne jQuery, ohne Plugins).
 * Ersetzt: Einblend-Animationen, Burger-Menü, FAQ-Akkordeon, Zähler,
 * Hintergrundvideos, Lottie-Animationen und Flip-Boxen.
 */
(() => {
  'use strict';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const settingsOf = (el) => { try { return JSON.parse(el.dataset.settings || '{}'); } catch { return {}; } };

  /* ---------- Einblend-Animationen ---------- */
  const animated = [...document.querySelectorAll('.elementor-invisible, [data-settings*="animation"]')];
  const reveal = (el) => {
    const s = settingsOf(el);
    const name = s._animation || s.animation;
    const delay = +(s._animation_delay || s.animation_delay || 0);
    const run = () => { el.classList.remove('elementor-invisible'); if (name && name !== 'none') el.classList.add('animated', name); };
    delay && !reduceMotion ? setTimeout(run, delay) : run();
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { threshold: 0.05 });
    animated.forEach((el) => io.observe(el));
  } else animated.forEach((el) => el.classList.remove('elementor-invisible'));

  /* ---------- Burger-Menü ---------- */
  document.querySelectorAll('.elementor-widget-nav-menu').forEach((widget) => {
    const toggle = widget.querySelector('.elementor-menu-toggle');
    const dropdown = widget.querySelector('.elementor-nav-menu--dropdown');
    if (!toggle || !dropdown) return;
    const stretch = () => {
      if (!widget.classList.contains('elementor-nav-menu--stretch')) return;
      const left = widget.getBoundingClientRect().left;
      dropdown.style.top = toggle.offsetTop + toggle.offsetHeight + 'px';
      dropdown.style.width = document.documentElement.clientWidth + 'px';
      dropdown.style.left = -left + 'px';
    };
    const setOpen = (open) => {
      toggle.classList.toggle('elementor-active', open);
      toggle.setAttribute('aria-expanded', String(open));
      dropdown.setAttribute('aria-hidden', String(!open));
      dropdown.querySelectorAll('a').forEach((a) => (open ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
      if (open) stretch();
    };
    toggle.addEventListener('click', () => setOpen(!toggle.classList.contains('elementor-active')));
    toggle.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle.click(); } });
    dropdown.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('resize', stretch, { passive: true });
  });

  /* ---------- FAQ-Akkordeon ---------- */
  document.querySelectorAll('.eael-adv-accordion').forEach((acc) => {
    const single = acc.dataset.accordionType !== 'toggle';
    const headers = [...acc.querySelectorAll('.eael-accordion-header')];
    const set = (h, open) => {
      h.classList.toggle('show', open); h.classList.toggle('active', open);
      h.setAttribute('aria-expanded', String(open));
      const c = h.nextElementSibling; if (c) c.classList.toggle('active', open);
    };
    headers.forEach((h) => {
      h.setAttribute('role', 'button');
      h.setAttribute('aria-expanded', String(h.classList.contains('active-default')));
      if (h.classList.contains('active-default')) set(h, true);
      const act = () => { const open = !h.classList.contains('show'); if (single) headers.forEach((o) => o !== h && set(o, false)); set(h, open); };
      h.addEventListener('click', act);
      h.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
  });

  /* ---------- Zähler ---------- */
  document.querySelectorAll('.elementor-counter-number').forEach((el) => {
    const to = +el.dataset.toValue || 0, from = +el.dataset.fromValue || 0, dur = +el.dataset.duration || 2000;
    if (reduceMotion || !('IntersectionObserver' in window)) { el.textContent = to; return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(from + (to - from) * p); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(el);
  });

  /* ---------- Hintergrundvideos ---------- */
  document.querySelectorAll('[data-settings*="background_video_link"]').forEach((el) => {
    const s = settingsOf(el);
    const video = el.querySelector(':scope > .elementor-background-video-container video');
    if (!video || !s.background_video_link) return;
    if (matchMedia('(max-width: 767px)').matches && s.background_play_on_mobile !== 'yes') return;
    video.src = s.background_video_link;
    video.muted = true;
    video.play?.().catch(() => {});
  });

  /* ---------- Flip-Boxen (Touch: antippen zum Umdrehen) ---------- */
  document.querySelectorAll('.elementor-flip-box').forEach((box) => {
    box.addEventListener('click', () => { if (matchMedia('(hover: none)').matches) box.classList.toggle('is-flipped'); });
  });

  /* ---------- Lottie ---------- */
  const lotties = [...document.querySelectorAll('.elementor-widget-lottie')].filter((w) => w.offsetParent !== null || getComputedStyle(w).position === 'fixed');
  if (lotties.length) {
    const base = document.documentElement.dataset.base || '/';
    const load = () => new Promise((res, rej) => {
      if (window.lottie) return res(window.lottie);
      const sc = document.createElement('script'); sc.src = base + 'js/vendor/lottie_light.min.js';
      sc.onload = () => res(window.lottie); sc.onerror = rej; document.head.appendChild(sc);
    });
    const start = (widget, lottie) => {
      const s = settingsOf(widget);
      const holder = widget.querySelector('.e-lottie__animation');
      const url = s.source_json && s.source_json.url;
      if (!holder || !url) return;
      const scroll = s.trigger === 'bind_to_scroll';
      const anim = lottie.loadAnimation({
        container: holder, renderer: 'svg', path: url,
        loop: !scroll && s.loop === 'yes', autoplay: false,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true },
      });
      if (s.play_speed && s.play_speed.size) anim.setSpeed(+s.play_speed.size);
      anim.addEventListener('DOMLoaded', () => {
        if (reduceMotion) { anim.goToAndStop(scroll ? anim.totalFrames - 1 : 0, true); return; }
        if (scroll) {
          const vp = (s.viewport && s.viewport.sizes) || {};
          const vStart = (+vp.start || 0) / 100, vEnd = (vp.end === '' || vp.end == null ? 100 : +vp.end) / 100;
          let ticking = false;
          const update = () => {
            ticking = false;
            const r = widget.getBoundingClientRect(), vh = innerHeight;
            // 0 = Element betritt den Viewport unten, 1 = Element verlässt ihn oben
            let p = (vh - r.top) / (vh + r.height);
            p = Math.min(1, Math.max(0, (p - vStart) / Math.max(0.0001, vEnd - vStart)));
            anim.goToAndStop(p * (anim.totalFrames - 1), true);
          };
          addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
          addEventListener('resize', update, { passive: true });
          update();
        } else if (s.trigger === 'on_hover') {
          widget.addEventListener('mouseenter', () => anim.play());
          widget.addEventListener('mouseleave', () => anim.pause());
        } else {
          const io = new IntersectionObserver(([e]) => (e.isIntersecting ? anim.play() : anim.pause()));
          io.observe(widget);
        }
      });
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        load().then((l) => start(e.target, l)).catch(() => {});
      });
    }, { rootMargin: '400px 0px' });
    lotties.forEach((w) => io.observe(w));
  }

  /* ---------- Bewerber-Seite: horizontale Wolken-Strecke (Abschnitt 6) ---------- */
  document.querySelectorAll('.bw-s06').forEach((sec) => {
    const pin = sec.querySelector('.bw-s06-pin'), track = sec.querySelector('.bw-s06-track');
    if (!pin || !track) return;
    const mq = matchMedia('(max-width: 767px)'), ws = matchMedia('(min-width: 2560px)');
    const clouds = track.querySelectorAll('.bw-cloud');
    const fade = () => {
      const on = ws.matches && !mq.matches, pr = pin.getBoundingClientRect(), c = pr.left + pr.width / 2;
      const w = track.children[0] ? track.children[0].getBoundingClientRect().width : 0;
      clouds.forEach((cl) => {
        let o = '';
        if (on) { const b = cl.getBoundingClientRect(); const out = Math.abs(b.left + b.width / 2 - c) - (w - b.width) / 2; o = String(Math.max(0, Math.min(1, 1 - out / 400))); }
        cl.style.opacity = o;
      });
    };
    const upd = () => {
      if (mq.matches || reduceMotion) { track.style.transform = ''; fade(); return; }
      const r = sec.getBoundingClientRect(), total = sec.offsetHeight - pin.offsetHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      const n = track.children.length;
      track.style.transform = `translate3d(${-p * (n - 1) * 100 / n}%,0,0)`;
      fade();
    };
    addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    upd();
  });
})();
