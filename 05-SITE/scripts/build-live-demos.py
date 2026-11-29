#!/usr/bin/env python3
"""
Copy the 6 canonical landing-page source websites from ../02-WORK/01-LANDING-PAGES/
into 05-SITE/public/live-demos/<slug>/ (read-only source), strip internal markdown docs,
normalize false-positive substrings, and inject the Sovereign 60fps Celestial Canvas +
Scroll Choreography + Pointer/Touch Spotlight + Mobile Quick-Jump + Live Studio Dock.
"""

from __future__ import annotations

import pathlib
import re
import shutil

SITE_DIR = pathlib.Path(__file__).resolve().parent.parent
WORKSPACE_ROOT = SITE_DIR.parent
SRC_LP_ROOT = WORKSPACE_ROOT / "02-WORK" / "01-LANDING-PAGES"
OUT_DEMO_ROOT = SITE_DIR / "public" / "live-demos"

LANDING_PAGES = [
    {
        "folder": "dar-al-qiyas",
        "slug": "saudi-luxury-tailor",
        "rgb": "201, 164, 107",
        "accent": "#C9A46B",
        "hero_dark": True,
        "page_dark": True,
    },
    {
        "folder": "mihwar-performance",
        "slug": "premium-automotive-workshop",
        "rgb": "217, 93, 36",
        "accent": "#D95D24",
        "hero_dark": False,
        "page_dark": False,
    },
    {
        "folder": "suhad",
        "slug": "luxury-arabic-fragrance-house",
        "rgb": "199, 146, 176",
        "accent": "#C792B0",
        "hero_dark": True,
        "page_dark": True,
    },
    {
        "folder": "waqd",
        "slug": "specialty-coffee-brand",
        "rgb": "194, 122, 74",
        "accent": "#C27A4A",
        "hero_dark": True,
        "page_dark": True,
    },
    {
        "folder": "matn",
        "slug": "interior-furniture-studio",
        "rgb": "140, 133, 123",
        "accent": "#8A8275",
        "hero_dark": True,
        "page_dark": False,
    },
    {
        "folder": "nabr-m1",
        "slug": "premium-technology-product",
        "rgb": "94, 146, 204",
        "accent": "#5E92CC",
        "hero_dark": True,
        "page_dark": True,
    },
]

SOVEREIGN_MOTION_CSS = """/* Sovereign Live Demo Motion, Visual Depth & Responsive Parity Layer */
html, body {
  overflow-x: clip;
  max-width: 100%;
}

main > section:first-of-type {
  position: relative;
  overflow: hidden;
}

main > section:first-of-type > .container {
  position: relative;
  z-index: 4;
}

.sovereign-demo-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}

/* Subtle Full-Page Ambient Constellation Grid & Dual Glow Orbs */
.sovereign-ambient-aura {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-size: 54px 54px, 54px 54px, 100% 100%, 100% 100%;
  background-image:
    linear-gradient(90deg, rgba(var(--sovereign-demo-rgb, 212, 175, 122), 0.045) 1px, transparent 1px),
    linear-gradient(180deg, rgba(var(--sovereign-demo-rgb, 212, 175, 122), 0.045) 1px, transparent 1px),
    radial-gradient(50% 44% at 18% 22%, rgba(var(--sovereign-demo-rgb, 212, 175, 122), 0.14) 0%, transparent 72%),
    radial-gradient(46% 42% at 84% 78%, rgba(var(--sovereign-demo-rgb, 212, 175, 122), 0.12) 0%, transparent 72%);
  opacity: 0.95;
}

/* Mobile Typography, Header & Plate Stack Bulletproofing Across All 6 Demos */
html[dir="rtl"] h1,
html[dir="rtl"] .hero-title {
  line-height: 1.32 !important;
}

section[id] {
  scroll-margin-block-start: 84px !important;
}

@media (max-width: 640px) {
  .floating-nav {
    inset-block-start: 0 !important;
    inset-inline: 0 !important;
    border-inline: 0 !important;
    border-block-start: 0 !important;
    padding-block: 10px !important;
    padding-inline: 14px !important;
  }
}

@media (max-width: 540px) {
  .hardware-plate {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 4px !important;
  }
}

body[data-has-studio-dock="true"] {
  padding-block-end: 68px;
}

/* Optional Top Scroll Hairline for Demos Without Built-In Progress Bar */
.sovereign-scroll-track {
  position: fixed;
  inset-block-start: 0;
  inset-inline: 0;
  height: 2px;
  z-index: 120;
  pointer-events: none;
  background: transparent;
}

.sovereign-scroll-bar {
  width: 100%;
  height: 100%;
  background-color: var(--sovereign-demo-accent, #D4AF7A);
  transform: scaleX(0);
  transform-origin: 0% 50%;
  will-change: transform;
}

html[dir="rtl"] .sovereign-scroll-bar {
  transform-origin: 100% 50%;
}

/* Full-Page Scroll-Scrubbed Depth Polish (Never Locks Opacity at 0) */
.sovereign-depth-section,
.sovereign-depth-plate {
  will-change: transform;
}

/* Tactile Micro-Lift & Radial Spotlight Sheen on Interactive Cards */
.sovereign-hover-lift {
  position: relative;
  transition:
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 240ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sovereign-hover-lift::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  opacity: 0;
  background: radial-gradient(
    360px circle at var(--sov-x, 50%) var(--sov-y, 50%),
    rgba(var(--sovereign-demo-rgb, 212, 175, 122), 0.14),
    transparent 65%
  );
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 2;
}

@media (hover: hover) and (pointer: fine) {
  .sovereign-hover-lift:hover {
    transform: translate3d(0, -4px, 0);
  }

  .sovereign-hover-lift:hover::after {
    opacity: 1;
  }
}

.sovereign-hover-lift.is-touch-lit::after {
  opacity: 0.85;
}

/* Mobile Quick-Section Jump Bar (Polarity-Aware) */
.sovereign-mobile-pills {
  display: none;
}

@media (max-width: 860px) {
  .sovereign-mobile-pills {
    position: relative;
    z-index: 15;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    padding-block: 10px;
    padding-inline: 14px;
    background-color: rgba(11, 13, 23, 0.95);
    border-block: 1px solid rgba(255, 255, 255, 0.14);
    scrollbar-width: none;
  }

  body[data-demo-page-dark="false"] .sovereign-mobile-pills {
    background-color: rgba(244, 243, 239, 0.94);
    border-block: 1px solid rgba(24, 26, 24, 0.12);
  }

  .sovereign-mobile-pills::-webkit-scrollbar {
    display: none;
  }

  .sovereign-mobile-pill {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    padding-block: 6px;
    padding-inline: 12px;
    border-radius: 999px;
    background-color: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #F4F6FB;
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
      color 180ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  body[data-demo-page-dark="false"] .sovereign-mobile-pill {
    background-color: rgba(24, 26, 24, 0.06);
    border-color: rgba(24, 26, 24, 0.16);
    color: #181A18;
  }

  .sovereign-mobile-pill.is-active {
    background-color: var(--sovereign-demo-accent, #D4AF7A);
    border-color: var(--sovereign-demo-accent, #D4AF7A);
    color: #07070C;
  }

  body[data-demo-page-dark="false"] .sovereign-mobile-pill.is-active {
    background-color: #181A18;
    border-color: #181A18;
    color: #F4F3EF;
  }
}

/* Floating Live Studio Dock (Full-Tab Inspection Only) */
.sovereign-studio-dock {
  position: fixed;
  inset-block-end: 12px;
  inset-inline-end: 12px;
  z-index: 9990;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100vw - 24px);
  padding: 6px;
  border-radius: 999px;
  background-color: rgba(11, 13, 23, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(212, 175, 122, 0.42);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.48);
  font-family: system-ui, -apple-system, sans-serif;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (max-width: 767px) {
  .sovereign-studio-dock.is-tucked {
    transform: translate3d(0, 140%, 0);
  }
}

.sovereign-dock-back,
.sovereign-dock-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px;
  padding-block: 6px;
  padding-inline: 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
    background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sovereign-dock-back {
  background-color: var(--sovereign-demo-accent, #D4AF7A);
  color: #07070C;
}

.sovereign-dock-btn {
  background-color: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.16);
  color: #F4F6FB;
}

.sovereign-dock-back:hover,
.sovereign-dock-btn:hover {
  transform: translate3d(0, -1px, 0);
  border-color: var(--sovereign-demo-accent, #D4AF7A);
}

.sovereign-dock-mobile-btn {
  display: none;
}

@media (min-width: 768px) {
  .sovereign-dock-mobile-btn {
    display: inline-flex;
  }
}

@media (max-width: 479px) {
  .sovereign-studio-dock {
    inset-inline-start: 12px;
    inset-inline-end: 12px;
    justify-content: space-between;
  }

  .sovereign-dock-back {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sovereign-dock-btn {
    padding-inline: 10px;
    font-size: 0.74rem;
  }
}

/* True 390px Interactive Mobile Simulator Modal Inside Full-Tab Desktop View */
.sovereign-phone-modal {
  position: fixed;
  inset: 0;
  z-index: 10020;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  background-color: rgba(7, 7, 12, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1), visibility 220ms linear;
}

.sovereign-phone-modal.is-open {
  visibility: visible;
  opacity: 1;
  pointer-events: auto;
}

.sovereign-phone-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: min(100%, 402px);
  padding: 8px 14px;
  border-radius: 999px;
  background-color: #10121E;
  border: 1px solid rgba(212, 175, 122, 0.38);
  color: #F4F6FB;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
}

.sovereign-phone-close {
  min-height: 32px;
  padding-inline: 12px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #F4F6FB;
  cursor: pointer;
  font: inherit;
}

.sovereign-phone-shell {
  width: 390px;
  max-width: 100%;
  height: min(780px, calc(100dvh - 100px));
  border-radius: 28px;
  border: 6px solid #1C2036;
  overflow: hidden;
  background-color: #07070C;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
}

.sovereign-phone-shell iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

html[data-capture="stitch"] .sovereign-demo-canvas,
html[data-capture="stitch"] .sovereign-ambient-aura,
html[data-capture="stitch"] .sovereign-scroll-track,
html[data-capture="stitch"] .sovereign-mobile-pills,
html[data-capture="stitch"] .sovereign-studio-dock,
html[data-capture="stitch"] .sovereign-phone-modal {
  display: none !important;
}

@media (prefers-reduced-motion: reduce) {
  .sovereign-demo-canvas,
  .sovereign-ambient-aura {
    display: none !important;
  }

  .sovereign-hover-lift,
  .sovereign-depth-section,
  .sovereign-depth-plate {
    transition: none !important;
    transform: none !important;
  }
}
"""

SOVEREIGN_MOTION_JS = """(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  if (!body || root.getAttribute('data-capture') === 'stitch') return;

  /* Guarantee instant visibility of hero & nav across all demos */
  root.classList.add('intro-done', 'hero-title-in', 'hero-steam', 'room-lit', 'room-settled', 'hero-ready', 'hero-assemble', 'hero-locked');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var slug = body.getAttribute('data-demo-slug') || '';
  var rgb = body.getAttribute('data-demo-rgb') || '212, 175, 122';
  var accent = body.getAttribute('data-demo-accent') || '#D4AF7A';
  var heroDark = body.getAttribute('data-demo-hero-dark') !== 'false';

  var DEMO_ORDER = [
    'saudi-luxury-tailor',
    'premium-automotive-workshop',
    'luxury-arabic-fragrance-house',
    'specialty-coffee-brand',
    'interior-furniture-studio',
    'premium-technology-product'
  ];

  root.style.setProperty('--sovereign-demo-accent', accent);
  root.style.setProperty('--sovereign-demo-rgb', rgb);

  var getLoc = function () {
    return (root.lang || '').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ar';
  };

  /* 0. Subtle Ambient Aura + Fallback Scroll Hairline */
  if (!reduced) {
    var aura = document.createElement('div');
    aura.className = 'sovereign-ambient-aura';
    aura.setAttribute('aria-hidden', 'true');
    body.insertBefore(aura, body.firstChild);
  }

  var existingProgress = document.querySelector('#scrollProgressBar, #scentProgressBar, #thermalProgressBar, #datumProgressBar');
  var fallbackBar = null;
  if (!existingProgress) {
    var track = document.createElement('div');
    track.className = 'sovereign-scroll-track';
    track.setAttribute('aria-hidden', 'true');
    fallbackBar = document.createElement('div');
    fallbackBar.className = 'sovereign-scroll-bar';
    track.appendChild(fallbackBar);
    body.appendChild(track);
  }

  /* 1. Floating Live Studio Dock (Only in top-level full tab, never inside iframes) */
  if (window.self === window.top && slug) {
    body.setAttribute('data-has-studio-dock', 'true');
    var dock = document.createElement('div');
    dock.className = 'sovereign-studio-dock';
    dock.setAttribute('data-sovereign-dock', 'true');

    var lastDockY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      var curY = window.scrollY || 0;
      var atBottom = curY + (window.innerHeight || 800) >= root.scrollHeight - 80;
      if (curY > 140 && curY > lastDockY + 8 && !atBottom) {
        dock.classList.add('is-tucked');
      } else if (curY < lastDockY - 6 || curY <= 140 || atBottom) {
        dock.classList.remove('is-tucked');
      }
      lastDockY = curY;
    }, { passive: true });

    var backPill = document.createElement('a');
    backPill.className = 'sovereign-dock-back';
    backPill.setAttribute('data-back-to-portfolio', 'true');

    var mobileToggleBtn = document.createElement('button');
    mobileToggleBtn.type = 'button';
    mobileToggleBtn.className = 'sovereign-dock-btn sovereign-dock-mobile-btn';

    var dockLangBtn = document.createElement('button');
    dockLangBtn.type = 'button';
    dockLangBtn.className = 'sovereign-dock-btn';

    var nextDemoLink = document.createElement('a');
    nextDemoLink.className = 'sovereign-dock-btn';

    var phoneModal = document.createElement('div');
    phoneModal.className = 'sovereign-phone-modal';
    phoneModal.setAttribute('role', 'dialog');
    phoneModal.setAttribute('aria-modal', 'true');
    phoneModal.setAttribute('aria-hidden', 'true');

    var phoneBar = document.createElement('div');
    phoneBar.className = 'sovereign-phone-bar';
    var phoneTitle = document.createElement('span');
    var phoneClose = document.createElement('button');
    phoneClose.type = 'button';
    phoneClose.className = 'sovereign-phone-close';
    phoneBar.appendChild(phoneTitle);
    phoneBar.appendChild(phoneClose);

    var phoneShell = document.createElement('div');
    phoneShell.className = 'sovereign-phone-shell';
    phoneModal.appendChild(phoneBar);
    phoneModal.appendChild(phoneShell);

    var updateDockCopy = function () {
      var loc = getLoc();
      var isEn = loc === 'en';
      var curIdx = DEMO_ORDER.indexOf(slug);
      var nextSlug = DEMO_ORDER[(curIdx + 1) % DEMO_ORDER.length];

      backPill.href = '../../' + loc + '/work/' + slug + '/';
      backPill.textContent = isEn ? '← Portfolio · AHMED DG' : 'العودة للمعرض · AHMED DG';

      mobileToggleBtn.textContent = isEn ? '390px Mobile' : 'معاينة جوال 390px';
      dockLangBtn.textContent = isEn ? 'عربي' : 'EN';
      nextDemoLink.href = '../' + nextSlug + '/?lang=' + loc;
      nextDemoLink.textContent = isEn ? 'Next Site ↻' : 'الموقع التالي ↻';

      phoneTitle.textContent = isEn ? 'Live Mobile Viewport (390 × 844)' : 'معاينة الجوال الحية (390 × 844)';
      phoneClose.textContent = isEn ? 'Close' : 'إغلاق';
    };
    updateDockCopy();

    dock.appendChild(backPill);
    dock.appendChild(mobileToggleBtn);
    dock.appendChild(dockLangBtn);
    dock.appendChild(nextDemoLink);
    body.appendChild(dock);
    body.appendChild(phoneModal);

    var closePhoneModal = function () {
      phoneModal.classList.remove('is-open');
      phoneModal.setAttribute('aria-hidden', 'true');
      phoneShell.innerHTML = '';
      body.style.overflow = '';
    };

    mobileToggleBtn.addEventListener('click', function () {
      var loc = getLoc();
      phoneShell.innerHTML = '';
      var frame = document.createElement('iframe');
      frame.src = window.location.pathname + '?lang=' + loc;
      frame.title = 'Mobile 390px Live Preview';
      phoneShell.appendChild(frame);
      phoneModal.classList.add('is-open');
      phoneModal.setAttribute('aria-hidden', 'false');
      body.style.overflow = 'hidden';
    });

    phoneClose.addEventListener('click', closePhoneModal);
    phoneModal.addEventListener('click', function (ev) {
      if (ev.target === phoneModal) closePhoneModal();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && phoneModal.classList.contains('is-open')) {
        closePhoneModal();
      }
    });

    var pageLangBtn = document.getElementById('langToggle');
    dockLangBtn.addEventListener('click', function () {
      if (pageLangBtn) {
        pageLangBtn.click();
        window.setTimeout(updateDockCopy, 40);
      } else {
        var nextLoc = getLoc() === 'en' ? 'ar' : 'en';
        window.location.search = '?lang=' + nextLoc;
      }
    });

    if (pageLangBtn) {
      pageLangBtn.addEventListener('click', function () {
        window.setTimeout(updateDockCopy, 40);
      });
    }
  }

  /* 2. Hero 60fps Celestial Astrolabe, Harmonic Silk Waves & 3D Z-Depth Stardust Canvas */
  var mainEl = document.querySelector('main') || body;
  var heroSec = mainEl.querySelector('section');
  if (heroSec && !reduced) {
    var canvas = document.createElement('canvas');
    canvas.className = 'sovereign-demo-canvas';
    canvas.setAttribute('data-sovereign-demo-canvas', 'true');
    canvas.setAttribute('aria-hidden', 'true');
    heroSec.insertBefore(canvas, heroSec.firstChild);

    var ctx = canvas.getContext('2d', { alpha: true });
    if (ctx) {
      var w = 0;
      var h = 0;
      var isMobile = false;
      var dpr = 1;

      var resize = function () {
        w = heroSec.clientWidth || window.innerWidth || 1200;
        h = heroSec.clientHeight || window.innerHeight || 720;
        isMobile = w <= 768;
        dpr = Math.min(window.devicePixelRatio || 1, 1.35);
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      if ('ResizeObserver' in window) {
        new ResizeObserver(resize).observe(heroSec);
      } else {
        window.addEventListener('resize', resize, { passive: true });
      }

      var moteCount = isMobile ? 38 : 68;
      var motes = [];
      for (var i = 0; i < moteCount; i++) {
        motes.push({
          x: (Math.random() - 0.5) * 2.1,
          y: (Math.random() - 0.5) * 1.9,
          z: 0.14 + Math.random() * 0.86,
          s: 0.04 + (i % 5) * 0.014,
          a: 0.22 + (i % 5) * 0.09
        });
      }

      var tx = 0;
      var ty = 0;
      var smoothTx = 0;
      var smoothTy = 0;

      if (finePointer) {
        window.addEventListener(
          'pointermove',
          function (ev) {
            tx = (ev.clientX / (window.innerWidth || 1) - 0.5) * 0.85;
            ty = (ev.clientY / (window.innerHeight || 1) - 0.5) * 0.5;
          },
          { passive: true }
        );
      } else {
        window.addEventListener(
          'touchmove',
          function (ev) {
            if (ev.touches && ev.touches[0]) {
              tx = (ev.touches[0].clientX / (window.innerWidth || 1) - 0.5) * 0.6;
              ty = (ev.touches[0].clientY / (window.innerHeight || 1) - 0.5) * 0.35;
            }
          },
          { passive: true }
        );
      }

      var visible = true;
      var rafId = 0;
      var phase = 0;
      var elapsed = 0;
      var energy = 0;
      var lastScroll = window.scrollY || 0;
      var lastNow = performance.now();

      var drawAstrolabe = function (cx, cy, rx, ry, tilt, spin, stroke, nodeCol, count) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.05;
        ctx.stroke();

        for (var n = 0; n < count; n++) {
          var ang = spin + (n * Math.PI * 2) / count;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * rx, Math.sin(ang) * ry, n === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
          ctx.fillStyle = nodeCol;
          ctx.fill();
        }
        ctx.restore();
      };

      var draw = function (now) {
        if (!visible || document.hidden) {
          rafId = 0;
          return;
        }
        var dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
        lastNow = now;
        elapsed += dt;

        var sy = window.scrollY || 0;
        var ds = Math.abs(sy - lastScroll);
        lastScroll = sy;
        energy = Math.min(1.3, energy + ds * 0.0035);
        energy *= Math.exp(-1.7 * dt);
        phase += dt * (0.76 + energy * 1.45);

        var damp = 1 - Math.exp(-5.0 * dt);
        smoothTx += (tx - smoothTx) * damp;
        smoothTy += (ty - smoothTy) * damp;

        ctx.clearRect(0, 0, w, h);

        var cx = w * 0.5;
        var cy = h * 0.5;
        var alphaMul = heroDark ? 1.0 : 0.48;

        /* 3D Z-Depth Stardust */
        var speedMul = 1 + energy * 2.0;
        for (var m = 0; m < motes.length; m++) {
          var pt = motes[m];
          pt.z -= pt.s * speedMul * dt;
          if (pt.z <= 0.07) {
            pt.z = 1.0;
            pt.x = (Math.random() - 0.5) * 2.1;
            pt.y = (Math.random() - 0.5) * 1.9;
          }
          var persp = 0.68 / pt.z;
          var px = cx + (pt.x + smoothTx * 0.14) * w * 0.5 * persp;
          var py = cy + (pt.y + smoothTy * 0.14) * h * 0.5 * persp;
          if (px < -4 || px > w + 4 || py < -4 || py > h + 4) continue;
          var dotAlpha = Math.min(0.68, (1 - pt.z) * pt.a * 1.4) * alphaMul;
          var dotSize = (1 - pt.z) * 2.0 + 0.65;
          ctx.fillStyle = 'rgba(' + rgb + ', ' + dotAlpha.toFixed(3) + ')';
          ctx.fillRect(px, py, dotSize, dotSize);
        }

        /* Dual Tilted Astrolabe Ellipses */
        var ringRx = Math.min(w * 0.42, 480);
        var ringRy = Math.max(44, Math.abs(ringRx * (0.28 + Math.sin(elapsed * 0.25) * 0.02 + smoothTy * 0.07)));
        drawAstrolabe(
          cx + smoothTx * 20,
          cy + smoothTy * 14,
          ringRx,
          ringRy,
          -0.22 + smoothTx * 0.1,
          elapsed * (0.2 + energy * 0.35),
          'rgba(' + rgb + ', ' + (0.17 * alphaMul).toFixed(3) + ')',
          'rgba(' + rgb + ', ' + (0.68 * alphaMul).toFixed(3) + ')',
          3
        );
        drawAstrolabe(
          cx - smoothTx * 14,
          cy - smoothTy * 10,
          ringRx * 0.84,
          Math.max(38, ringRy * 1.15),
          0.32 - smoothTx * 0.08,
          -elapsed * (0.16 + energy * 0.26) + 1.0,
          'rgba(' + rgb + ', ' + (0.13 * alphaMul).toFixed(3) + ')',
          'rgba(' + rgb + ', ' + (0.52 * alphaMul).toFixed(3) + ')',
          2
        );

        /* Upper & Lower Perimeter Harmonic Silk Ribbons */
        var ribbonCount = isMobile ? 6 : 9;
        var stepX = isMobile ? 24 : 28;
        for (var r = 0; r < ribbonCount; r++) {
          var isTop = r < Math.floor(ribbonCount / 2);
          var ratio = isTop
            ? r / Math.max(1, Math.floor(ribbonCount / 2))
            : (r - Math.floor(ribbonCount / 2)) / Math.max(1, ribbonCount - Math.floor(ribbonCount / 2));
          var yBase = isTop ? h * (0.1 + ratio * 0.15) : h * (0.75 + ratio * 0.17);
          var amp = h * (0.02 + ratio * 0.012) * (1 + energy * 0.38);

          ctx.beginPath();
          for (var x = 0; x <= w + stepX; x += stepX) {
            var nx = x / Math.max(1, w);
            var y =
              yBase +
              Math.sin(nx * 4.2 + phase + r * 0.6) * amp +
              Math.cos(nx * 2.2 - phase * 0.6 + r) * amp * 0.48 +
              smoothTy * (isTop ? -12 : 14);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          var lineAlpha = (0.08 + ratio * 0.09) * alphaMul;
          ctx.strokeStyle = 'rgba(' + rgb + ', ' + lineAlpha.toFixed(3) + ')';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        rafId = window.requestAnimationFrame(draw);
      };

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(
          function (entries) {
            visible = Boolean(entries[0] && entries[0].isIntersecting);
            if (visible && !rafId) {
              lastNow = performance.now();
              rafId = window.requestAnimationFrame(draw);
            }
          },
          { threshold: 0.02 }
        ).observe(heroSec);
      }

      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && visible && !rafId) {
          lastNow = performance.now();
          rafId = window.requestAnimationFrame(draw);
        }
      });

      rafId = window.requestAnimationFrame(draw);
    }
  }

  /* 3. Interactive Micro-Lift & Radial Spotlight Sheen (Desktop Pointer + Mobile Scroll/Touch) */
  var interactiveSelectors = 'article, figure, [class*="card"], [class*="frame"], [class*="dossier"], .spec-cell, .telemetry-cell';
  var cards = Array.prototype.slice.call(document.querySelectorAll(interactiveSelectors));
  cards.forEach(function (el) {
    el.classList.add('sovereign-hover-lift');
    if (finePointer && !reduced) {
      var cachedRect = null;
      el.addEventListener('pointerenter', function () {
        cachedRect = el.getBoundingClientRect();
      }, { passive: true });
      el.addEventListener('pointerleave', function () {
        cachedRect = null;
      }, { passive: true });
      el.addEventListener('pointermove', function (ev) {
        var rect = cachedRect || el.getBoundingClientRect();
        cachedRect = rect;
        var px = (((ev.clientX - rect.left) / Math.max(1, rect.width)) * 100).toFixed(1) + '%';
        var py = (((ev.clientY - rect.top) / Math.max(1, rect.height)) * 100).toFixed(1) + '%';
        el.style.setProperty('--sov-x', px);
        el.style.setProperty('--sov-y', py);
      }, { passive: true });
    }
  });

  /* 4. Full-Page 60fps Scroll-Scrubbed Choreography & Mobile Quick-Jump Scroll-Spy */
  var allSections = Array.prototype.slice.call(mainEl.querySelectorAll('section'));
  var depthSections = allSections.slice(1);
  depthSections.forEach(function (s) {
    s.classList.add('sovereign-depth-section');
  });

  var mediaPlates = Array.prototype.slice.call(
    mainEl.querySelectorAll('section:not(:first-of-type) figure, section:not(:first-of-type) [class*="plate-frame"], section:not(:first-of-type) [class*="slot-frame"]')
  );
  mediaPlates.forEach(function (p) {
    p.classList.add('sovereign-depth-plate');
  });

  var sectionsWithId = Array.prototype.slice.call(mainEl.querySelectorAll('section[id]')).slice(0, 5);
  var pills = [];
  var headerEl = document.querySelector('header');
  var updateNavOffset = function () {
    if (!headerEl) return;
    var hRect = headerEl.offsetHeight || 66;
    var extra = headerEl.classList.contains('floating-nav') ? 10 : 0;
    root.style.setProperty('--sovereign-nav-offset', (hRect + extra) + 'px');
  };
  updateNavOffset();

  if (sectionsWithId.length >= 2 && heroSec) {
    var nav = document.createElement('nav');
    nav.className = 'sovereign-mobile-pills';
    nav.setAttribute('data-demo-mobile-nav', 'true');
    nav.setAttribute('aria-label', getLoc() === 'en' ? 'Section quick navigation' : 'التنقل السريع للأقسام');

    sectionsWithId.forEach(function (sec, idx) {
      var a = document.createElement('a');
      a.className = 'sovereign-mobile-pill' + (idx === 0 ? ' is-active' : '');
      a.href = '#' + sec.id;
      var heading = sec.querySelector('h1, h2');
      var navMatch = document.querySelector('header nav a[href="#' + sec.id + '"]');
      var rawLabel = navMatch && navMatch.textContent
        ? navMatch.textContent.trim()
        : (idx === 0
            ? (getLoc() === 'en' ? 'Overview' : 'الواجهة')
            : (heading && heading.textContent ? heading.textContent.trim().slice(0, 22) : '0' + (idx + 1)));
      a.textContent = rawLabel;
      a.addEventListener('click', function () {
        pills.forEach(function (p) {
          p.classList.toggle('is-active', p === a);
        });
      });
      nav.appendChild(a);
      pills.push(a);
    });

    heroSec.insertAdjacentElement('afterend', nav);
  }

  var getDocTop = function (el) {
    var t = 0;
    var cur = el;
    while (cur) {
      t += cur.offsetTop || 0;
      cur = cur.offsetParent;
    }
    return t;
  };

  var layoutCache = {
    vh: window.innerHeight || 800,
    maxScroll: 1,
    secTops: [],
    depthTops: [],
    plateTops: []
  };

  var measureLayout = function () {
    updateNavOffset();
    layoutCache.vh = window.innerHeight || 800;
    layoutCache.maxScroll = Math.max(1, root.scrollHeight - layoutCache.vh);
    layoutCache.secTops = sectionsWithId.map(function (s) {
      return getDocTop(s) - layoutCache.vh * 0.38;
    });
    layoutCache.depthTops = depthSections.map(function (s) {
      return { el: s, top: getDocTop(s), h: Math.max(240, s.offsetHeight) };
    });
    layoutCache.plateTops = mediaPlates.map(function (p) {
      return { el: p, top: getDocTop(p), h: Math.max(160, p.offsetHeight) };
    });
  };

  measureLayout();
  window.addEventListener('resize', measureLayout, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureLayout);
  }

  var scrollRaf = 0;
  var smoothY = window.scrollY || 0;
  var scrollVel = 0;
  var lastScrollTick = performance.now();

  var renderScrollMotion = function (now) {
    var dt = Math.min(0.05, Math.max(0.001, (now - lastScrollTick) / 1000));
    lastScrollTick = now;

    var targetY = window.scrollY || 0;
    var omega = 15.0;
    var f = 1 + 2 * dt * omega;
    var oo = omega * omega;
    var hoo = dt * oo;
    var hhoo = dt * hoo;
    var detInv = 1 / (f + hhoo);
    var nextY = (f * smoothY + dt * scrollVel + hhoo * targetY) * detInv;
    var nextV = (scrollVel + hoo * (targetY - smoothY)) * detInv;
    smoothY = nextY;
    scrollVel = nextV;

    if (fallbackBar) {
      var ratio = Math.min(1, Math.max(0, smoothY / layoutCache.maxScroll));
      fallbackBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    if (pills.length > 0 && layoutCache.secTops.length > 0) {
      var activePill = 0;
      for (var i = 0; i < layoutCache.secTops.length; i++) {
        if (smoothY >= layoutCache.secTops[i]) activePill = i;
      }
      pills.forEach(function (p, idx) {
        p.classList.toggle('is-active', idx === activePill);
      });
    }

    if (!reduced) {
      var vh = layoutCache.vh;
      layoutCache.depthTops.forEach(function (item) {
        var dist = item.top - (smoothY + vh * 0.78);
        if (dist > 0 && dist < vh * 0.9) {
          var prog = Math.min(1, dist / (vh * 0.9));
          var dy = prog * 18;
          var sc = 1 - prog * 0.015;
          item.el.style.transform = 'translate3d(0, ' + dy.toFixed(1) + 'px, 0) scale(' + sc.toFixed(4) + ')';
        } else {
          item.el.style.transform = '';
        }
      });

      layoutCache.plateTops.forEach(function (item) {
        var center = item.top + item.h * 0.5;
        var viewCenter = smoothY + vh * 0.5;
        var delta = (center - viewCenter) / Math.max(1, vh);
        var clamped = Math.max(-1, Math.min(1, delta));
        if (Math.abs(delta) < 1.35) {
          var py = clamped * -10;
          var pScale = 1 - Math.abs(clamped) * 0.025;
          item.el.style.transform = 'translate3d(0, ' + py.toFixed(1) + 'px, 0) scale(' + pScale.toFixed(4) + ')';
          if (isTouch) {
            var lit = Math.abs(clamped) < 0.35;
            item.el.classList.toggle('is-touch-lit', lit);
            item.el.style.setProperty('--sov-x', (50 + clamped * 22).toFixed(1) + '%');
            item.el.style.setProperty('--sov-y', (50 - clamped * 18).toFixed(1) + '%');
          }
        } else {
          item.el.style.transform = '';
          if (isTouch) item.el.classList.remove('is-touch-lit');
        }
      });
    }

    if (Math.abs(targetY - smoothY) > 0.4 || Math.abs(scrollVel) > 1.2) {
      scrollRaf = window.requestAnimationFrame(renderScrollMotion);
    } else {
      scrollRaf = 0;
    }
  };

  renderScrollMotion(performance.now());
  window.addEventListener(
    'scroll',
    function () {
      if (!scrollRaf) {
        lastScrollTick = performance.now();
        scrollRaf = window.requestAnimationFrame(renderScrollMotion);
      }
    },
    { passive: true }
  );
})();
"""


def scrub_text(text: str, folder: str) -> str:
    if folder == "suhad":
        text = re.sub(
            r"suhad-01",
            lambda m: "shd-01" if m.group(0).islower() else "SHD-01",
            text,
            flags=re.IGNORECASE,
        )
    return text


def inject_html(html: str, cfg: dict[str, object]) -> str:
    icon_tag = '  <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />\n'
    css_tag = '  <link rel="stylesheet" href="./assets/css/sovereign-motion.css" />\n'
    js_tag = '  <script src="./assets/js/sovereign-motion.js" defer></script>\n'

    if 'rel="icon"' not in html and "</head>" in html:
        html = html.replace("</head>", f"{icon_tag}</head>", 1)

    if "sovereign-motion.css" not in html and "</head>" in html:
        html = html.replace("</head>", f"{css_tag}</head>", 1)

    body_attrs = (
        f'data-demo-slug="{cfg["slug"]}" '
        f'data-demo-rgb="{cfg["rgb"]}" '
        f'data-demo-accent="{cfg["accent"]}" '
        f'data-demo-hero-dark="{"true" if cfg["hero_dark"] else "false"}" '
        f'data-demo-page-dark="{"true" if cfg["page_dark"] else "false"}"'
    )
    html = re.sub(r"<body([^>]*)>", rf"<body\1 {body_attrs}>", html, count=1)

    if "sovereign-motion.js" not in html and "</body>" in html:
        html = html.replace("</body>", f"{js_tag}</body>", 1)

    return html


def main() -> None:
    if OUT_DEMO_ROOT.exists():
        shutil.rmtree(OUT_DEMO_ROOT)
    OUT_DEMO_ROOT.mkdir(parents=True, exist_ok=True)

    for cfg in LANDING_PAGES:
        src_dir = SRC_LP_ROOT / str(cfg["folder"]) / "source-site"
        dst_dir = OUT_DEMO_ROOT / str(cfg["slug"])
        if not src_dir.exists():
            raise FileNotFoundError(f"Missing landing page source-site: {src_dir}")

        shutil.copytree(src_dir, dst_dir)

        # Strip internal documentation markdown files from public web output
        for md_file in list(dst_dir.rglob("*.md")):
            md_file.unlink()

        css_dir = dst_dir / "assets" / "css"
        js_dir = dst_dir / "assets" / "js"
        css_dir.mkdir(parents=True, exist_ok=True)
        js_dir.mkdir(parents=True, exist_ok=True)
        (css_dir / "sovereign-motion.css").write_text(SOVEREIGN_MOTION_CSS, encoding="utf-8")
        (js_dir / "sovereign-motion.js").write_text(SOVEREIGN_MOTION_JS, encoding="utf-8")

        for fp in dst_dir.rglob("*"):
            if not fp.is_file() or fp.suffix.lower() not in (".html", ".js"):
                continue
            raw = fp.read_text(encoding="utf-8")
            cleaned = scrub_text(raw, str(cfg["folder"]))
            if fp.name == "index.html":
                cleaned = inject_html(cleaned, cfg)
            fp.write_text(cleaned, encoding="utf-8")

        print(f"SYNCED live demo: /live-demos/{cfg['slug']}/ (from {cfg['folder']})")


if __name__ == "__main__":
    main()
