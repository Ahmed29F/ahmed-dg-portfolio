// AHMED DG V8.5 — Distinct Editorial Motion Choreography (transform & opacity only, reduced-motion safe)
// Animates COMPLETE Arabic/English phrases (never splits connected Arabic shaping!).
export function mountMotionV7(main = document.querySelector('main')) {
  if (!main || !Element.prototype.animate || !window.IntersectionObserver) return () => {};
  const q = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isRtl = document.documentElement.dir === 'rtl';
  const live = new Map();
  const seen = new WeakSet();
  let io;
  let scrollRaf = 0;

  function isPaused() {
    return q.matches || document.documentElement.dataset.motion === 'off';
  }

  function play(el, frames, duration, delay = 0, easing = 'cubic-bezier(0.22, 0.78, 0.24, 1)') {
    if (isPaused() || !el || seen.has(el) || document.hidden) return;
    seen.add(el);
    const a = el.animate(frames, { duration, delay, easing, fill: 'backwards' });
    live.set(el, a);
    a.onfinish = a.oncancel = () => live.delete(el);
  }

  function reset() {
    io?.disconnect();
    if (scrollRaf) { cancelAnimationFrame(scrollRaf); scrollRaf = 0; }
    for (const a of live.values()) a.cancel();
    live.clear();
  }

  function updateHeroParallax() {
    scrollRaf = 0;
    if (isPaused() || document.hidden || window.scrollY === 0) return;
    const fg = main.querySelector('.v7-hero-fg');
    const hero = main.querySelector('.v7-hero');
    if (!fg || !hero) return;
    const y = Math.min(window.scrollY, hero.offsetHeight || 700);
    const ratio = Math.max(0, Math.min(1, y / Math.max(400, hero.offsetHeight || 700)));
    fg.style.transform = `translate3d(0, ${(ratio * 24).toFixed(1)}px, 0)`;
    fg.style.opacity = String(Math.max(0.55, 1 - ratio * 0.42).toFixed(3));
  }

  function onScroll() {
    if (!scrollRaf && !isPaused()) {
      scrollRaf = requestAnimationFrame(updateHeroParallax);
    }
  }

  function setup() {
    reset();
    if (isPaused()) return;
    if (window.scrollY < 48 && !window.location.hash) {
      const phrases = [...main.querySelectorAll('[data-dg-phrase]')];
      phrases.forEach((el, i) => play(el, [{ transform: 'translateY(-22px)', opacity: 0.76 }, { transform: 'translateY(0)', opacity: 1 }], 640, i * 80));
      main.querySelectorAll('[data-dg-hero-sub]').forEach((el, i) => play(el, [{ transform: 'translateY(18px)', opacity: 0.72 }, { transform: 'translateY(0)', opacity: 1 }], 540, 160 + i * 75));
    }

    const slideX = isRtl ? 14 : -14;
    let stepIdx = 0;

    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        io.unobserve(el);

        if (el.hasAttribute('data-dg-heading')) {
          el.classList.add('v84-revealed');
          play(el, [{ transform: `translateX(${slideX}px)`, opacity: 0.72 }, { transform: 'translateX(0)', opacity: 1 }], 440);
        } else if (el.hasAttribute('data-dg-divider')) {
          el.classList.add('v85-sweep-active');
          play(el, [{ transform: 'scaleX(0.08)', opacity: 0.25 }, { transform: 'scaleX(1)', opacity: 1 }], 720);
        } else if (el.matches('#process .v7-panel')) {
          const delay = Math.min(stepIdx * 70, 350);
          stepIdx++;
          el.classList.add('v85-step-active');
          play(el, [{ transform: 'translateY(20px) scale(0.985)', opacity: 0.65 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], 480, delay);
        } else if (el.matches('.work-card')) {
          const img = el.querySelector('img');
          if (img) play(img, [{ transform: 'scale(1.045)', opacity: 0.82 }, { transform: 'scale(1)', opacity: 1 }], 520);
          play(el, [{ transform: 'translateY(14px)', opacity: 0.78 }, { transform: 'translateY(0)', opacity: 1 }], 400);
        } else {
          play(el, [{ transform: 'translateY(16px)', opacity: 0.78 }, { transform: 'translateY(0)', opacity: 1 }], 420);
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });

    main.querySelectorAll('[data-dg-heading], [data-dg-reveal], [data-dg-divider], .v85-featured-grid .work-card').forEach((el) => io.observe(el));
    if (window.scrollY > 0) updateHeroParallax();
  }

  function onFocus(e) {
    for (const [el, a] of live) if (el.contains(e.target)) a.cancel();
  }
  function onVis() { if (document.hidden) reset(); else setup(); }

  setup();
  q.addEventListener('change', setup);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVis);
  main.addEventListener('focusin', onFocus);

  return () => {
    reset();
    q.removeEventListener('change', setup);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVis);
    main.removeEventListener('focusin', onFocus);
  };
}
