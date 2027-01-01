// AHMED DG V7 — Motion System (perceptible intact phrase descent, one-shot reveals, reduced-motion safe)
// Animates COMPLETE Arabic/English phrases (never splits connected Arabic shaping!).
export function mountMotionV7(main = document.querySelector('main')) {
  if (!main || !Element.prototype.animate || !window.IntersectionObserver) return () => {};
  const q = window.matchMedia('(prefers-reduced-motion: reduce)');
  const live = new Map();
  const seen = new WeakSet();
  let io;

  function isPaused() {
    return q.matches || document.documentElement.dataset.motion === 'off';
  }

  function play(el, frames, duration, delay = 0) {
    if (isPaused() || !el || seen.has(el) || document.hidden) return;
    seen.add(el);
    const a = el.animate(frames, { duration, delay, easing: 'cubic-bezier(0.22, 0.78, 0.24, 1)', fill: 'backwards' });
    live.set(el, a);
    a.onfinish = a.oncancel = () => live.delete(el);
  }

  function reset() {
    io?.disconnect();
    for (const a of live.values()) a.cancel();
    live.clear();
  }

  function setup() {
    reset();
    if (isPaused()) return;
    if (window.scrollY < 48 && !window.location.hash) {
      const phrases = [...main.querySelectorAll('[data-dg-phrase]')];
      phrases.forEach((el, i) => play(el, [{ transform: 'translateY(-30px)', opacity: 0.72 }, { transform: 'translateY(0)', opacity: 1 }], 620, i * 85));
      main.querySelectorAll('[data-dg-hero-sub]').forEach((el, i) => play(el, [{ transform: 'translateY(22px)', opacity: 0.68 }, { transform: 'translateY(0)', opacity: 1 }], 560, 180 + i * 80));
    }

    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          const el = e.target;
          io.unobserve(el);
          if (el.hasAttribute('data-dg-heading')) {
            el.classList.add('v84-revealed');
          }
          if (el.hasAttribute('data-dg-divider')) {
            play(el, [{ transform: 'scaleX(0.15)', opacity: 0.3 }, { transform: 'scaleX(1)', opacity: 1 }], 640);
          } else {
            play(el, [{ transform: 'translateY(16px)', opacity: 0.82 }, { transform: 'translateY(0)', opacity: 1 }], 420);
          }
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });

    main.querySelectorAll('[data-dg-heading], [data-dg-reveal], [data-dg-divider]').forEach((el) => io.observe(el));
  }

  function onFocus(e) {
    for (const [el, a] of live) if (el.contains(e.target)) a.cancel();
  }
  function onVis() { if (document.hidden) reset(); else setup(); }

  setup();
  q.addEventListener('change', setup);
  document.addEventListener('visibilitychange', onVis);
  main.addEventListener('focusin', onFocus);

  return () => {
    reset();
    q.removeEventListener('change', setup);
    document.removeEventListener('visibilitychange', onVis);
    main.removeEventListener('focusin', onFocus);
  };
}
