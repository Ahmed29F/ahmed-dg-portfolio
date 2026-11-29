(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js-ready');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var dirSign = root.getAttribute('dir') === 'rtl' ? -1 : 1;
  var springOmega = isTouch ? 16.5 : 14.2;

  function smoothstep(x) {
    var t = Math.min(1, Math.max(0, x));
    return t * t * (3 - 2 * t);
  }

  function stepSpring(pos, vel, target, omega, dt) {
    var f = 1 + 2 * dt * omega;
    var oo = omega * omega;
    var hoo = dt * oo;
    var hhoo = dt * hoo;
    var detInv = 1 / (f + hhoo);
    var nextPos = (f * pos + dt * vel + hhoo * target) * detInv;
    var nextVel = (vel + hoo * (target - pos)) * detInv;
    return [nextPos, nextVel];
  }

  var smoothScrollRaf = 0;
  function cancelSmoothScroll() {
    if (smoothScrollRaf) {
      window.cancelAnimationFrame(smoothScrollRaf);
      smoothScrollRaf = 0;
    }
  }
  window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
  window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

  function smoothScrollTo(targetY, durationMs) {
    cancelSmoothScroll();
    var destY = Math.min(metrics.maxScroll, Math.max(0, Math.round(targetY)));
    if (reducedMotion || durationMs <= 0) {
      window.scrollTo(0, destY);
      return;
    }
    var startY = window.scrollY || 0;
    var diff = destY - startY;
    if (Math.abs(diff) < 2) {
      window.scrollTo(0, destY);
      return;
    }
    var t0 = performance.now();
    var step = function (now) {
      var u = Math.min(1, (now - t0) / durationMs);
      var eased = 1 - Math.pow(1 - u, 3);
      window.scrollTo(0, Math.round(startY + diff * eased));
      if (u < 1) {
        smoothScrollRaf = window.requestAnimationFrame(step);
      } else {
        smoothScrollRaf = 0;
      }
    };
    smoothScrollRaf = window.requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     1. Cached Scroll Geometry (Zero getBoundingClientRect Inside rAF)
     ------------------------------------------------------------------------ */
  var progressBar = document.querySelector('[data-scroll-progress]');
  var overtureTrack = document.querySelector('[data-overture-stage]');
  var heroMonument = document.querySelector('[data-hero-monument]');
  var heroArtboard = overtureTrack ? overtureTrack.querySelector('[data-hero-artboard]') : null;

  var corridorTrack = document.querySelector('[data-z-corridor]');
  var corridorAura = corridorTrack ? corridorTrack.querySelector('[data-corridor-aura]') : null;
  var corridorGhost = corridorTrack ? corridorTrack.querySelector('[data-corridor-ghost]') : null;
  var zStage = corridorTrack ? corridorTrack.querySelector('[data-z-stage]') : null;
  var zCards = corridorTrack ? Array.prototype.slice.call(corridorTrack.querySelectorAll('[data-z-card]')) : [];
  var zPills = corridorTrack ? Array.prototype.slice.call(corridorTrack.querySelectorAll('[data-z-pill]')) : [];
  var zCounter = corridorTrack ? corridorTrack.querySelector('[data-z-counter]') : null;
  var zPrevBtn = corridorTrack ? corridorTrack.querySelector('[data-z-prev]') : null;
  var zNextBtn = corridorTrack ? corridorTrack.querySelector('[data-z-next]') : null;

  var tomeTrack = document.querySelector('[data-flip-tome]');
  var flipDeck = tomeTrack ? tomeTrack.querySelector('[data-flip-deck]') : null;
  var flipPages = tomeTrack ? Array.prototype.slice.call(tomeTrack.querySelectorAll('[data-flip-page]')) : [];
  var flipPills = tomeTrack ? Array.prototype.slice.call(tomeTrack.querySelectorAll('[data-flip-pill]')) : [];
  var flipCounter = tomeTrack ? tomeTrack.querySelector('[data-flip-counter]') : null;

  var panoStage = document.querySelector('[data-panorama-stage]');
  var ribbonA = panoStage ? panoStage.querySelector('[data-ribbon-a]') : null;
  var ribbonB = panoStage ? panoStage.querySelector('[data-ribbon-b]') : null;

  var chapterSections = Array.prototype.slice.call(document.querySelectorAll('[data-chapter-section]'));
  var chapterCrumb = document.querySelector('[data-chapter-crumb]');
  var chapterRail = document.querySelector('[data-chapter-rail]');
  var chapterRailDots = [];
  var chapterRailLabel = null;

  if (chapterRail && chapterSections.length >= 3) {
    chapterRailLabel = document.createElement('span');
    chapterRailLabel.className = 'chapter-rail-label bidi-ltr';
    chapterRailLabel.textContent = '01 / 0' + chapterSections.length;
    chapterRail.appendChild(chapterRailLabel);

    chapterSections.forEach(function (sec, idx) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'chapter-rail-dot' + (idx === 0 ? ' is-active' : '');
      var lbl = sec.getAttribute('data-chapter-label') || 'Chapter ' + (idx + 1);
      dot.setAttribute('aria-label', lbl);
      dot.setAttribute('title', lbl);
      dot.addEventListener('click', function () {
        var topTarget = idx === 0 ? 0 : getDocTop(sec) - 60;
        smoothScrollTo(topTarget, 280);
      });
      chapterRail.appendChild(dot);
      chapterRailDots.push(dot);
    });
    chapterRail.removeAttribute('hidden');
  }

  var metrics = {
    vh: window.innerHeight || 800,
    maxScroll: 1,
    overtureStart: 0,
    overtureSpan: 1,
    corridorStart: 0,
    corridorSpan: 1,
    tomeStart: 0,
    tomeSpan: 1,
    ribbonAHalf: 1200,
    ribbonBHalf: 1200,
    chapters: [],
  };

  function getDocTop(el) {
    var top = 0;
    var cur = el;
    while (cur) {
      top += cur.offsetTop || 0;
      cur = cur.offsetParent;
    }
    return top;
  }

  function measureAll() {
    var vh = window.innerHeight || 800;
    var headerOffset = 64;
    metrics.vh = vh;
    metrics.maxScroll = Math.max(1, root.scrollHeight - vh);

    if (overtureTrack) {
      metrics.overtureStart = getDocTop(overtureTrack);
      metrics.overtureSpan = Math.max(vh, overtureTrack.offsetHeight);
    }
    if (corridorTrack) {
      metrics.corridorStart = getDocTop(corridorTrack) - headerOffset;
      metrics.corridorSpan = Math.max(1, corridorTrack.offsetHeight - (vh - headerOffset));
    }
    if (tomeTrack) {
      metrics.tomeStart = getDocTop(tomeTrack) - headerOffset;
      metrics.tomeSpan = Math.max(1, tomeTrack.offsetHeight - (vh - headerOffset));
    }
    if (ribbonA && ribbonA.scrollWidth > 0) {
      metrics.ribbonAHalf = Math.max(400, ribbonA.scrollWidth / 2);
    }
    if (ribbonB && ribbonB.scrollWidth > 0) {
      metrics.ribbonBHalf = Math.max(400, ribbonB.scrollWidth / 2);
    }
    metrics.chapters = chapterSections.map(function (el) {
      return {
        top: getDocTop(el) - vh * 0.42,
        label: el.getAttribute('data-chapter-label') || '',
      };
    });
  }

  /* ------------------------------------------------------------------------
     2. Critically-Damped Spring + Post-Pass Relaxation & Zero-G Drift Loop
     ------------------------------------------------------------------------ */
  var stageVisible = {
    overture: true,
    corridor: false,
    tome: false,
  };

  if ('IntersectionObserver' in window) {
    var trackVisibility = function (el, key) {
      if (!el) return;
      new IntersectionObserver(
        function (entries) {
          stageVisible[key] = Boolean(entries[0] && entries[0].isIntersecting);
          if (stageVisible[key]) {
            state.lastWakeAt = performance.now();
            requestCinemaTick();
          }
        },
        { threshold: 0.01 }
      ).observe(el);
    };
    trackVisibility(overtureTrack, 'overture');
    trackVisibility(corridorTrack, 'corridor');
    trackVisibility(tomeTrack, 'tome');
  }

  var initNow = performance.now();
  var state = {
    overtureP: 0,
    overtureV: 0,
    corridorP: 0,
    corridorV: 0,
    tomeP: 0,
    tomeV: 0,
    lastY: window.scrollY || 0,
    signedVel: 0,
    panoBoost: 0,
    lastScrollAt: initNow,
    lastWakeAt: initNow,
    elapsed: 0,
    lastZActive: -1,
    lastFlipActive: -1,
    lastChapter: '',
  };

  function renderOverture(p, drift, t) {
    if (heroMonument) {
      var fadeOut = p > 0.65 ? Math.max(0.25, 1 - (p - 0.65) * 1.4) : 1;
      heroMonument.style.opacity = fadeOut.toFixed(3);
    }
    if (!heroArtboard) return;
    var eased = smoothstep(Math.min(1, p));
    var floatY = Math.sin(t * 1.35) * 5.2 * drift * (1 - p);
    var offsetY = -eased * 26 + floatY;
    var tiltX = eased * 4.5 + Math.cos(t * 1.05) * 1.2 * drift;
    heroArtboard.style.transform =
      'perspective(950px) translate3d(0, ' +
      offsetY.toFixed(1) +
      'px, 0) rotateX(' +
      tiltX.toFixed(2) +
      'deg)';
  }

  function renderCorridor(p, drift, t) {
    if (zCards.length === 0) return;
    var count = zCards.length;
    var camPos = p * (count - 1);
    var activeIdx = Math.min(count - 1, Math.max(0, Math.round(camPos)));
    var isSmall = window.innerWidth <= 860;
    var xSpread = isSmall ? 32 : 175;
    var yawScale = isSmall ? 6.5 : 7.0;

    zCards.forEach(function (card, i) {
      var rel = i - camPos;
      if (rel > 2.2 || rel < -0.58) {
        card.style.opacity = '0';
        card.style.visibility = 'hidden';
        card.style.pointerEvents = 'none';
        card.style.transform = 'translate3d(0, 0, -2200px) scale(0.45)';
        return;
      }

      card.style.visibility = 'visible';
      var z = rel < 0 ? -rel * (isSmall ? 340 : 580) : -rel * (isSmall ? 420 : 580);
      var x;
      var y;
      var scale;
      var alpha;
      var yaw;
      var floatRoll = 0;

      if (rel < 0) {
        x = rel * (isSmall ? 175 : 260) * dirSign;
        y = rel * (isSmall ? -30 : -24);
        scale = 1 + Math.abs(rel) * 0.16;
        alpha = Math.max(0, 1 - Math.pow(Math.abs(rel) / 0.42, 1.45));
        yaw = -rel * (isSmall ? 12.5 : 7.0) * dirSign;
      } else {
        var floatX = Math.cos(t * 1.0 + i * 0.85) * 3.6 * drift;
        var floatY = Math.sin(t * 1.4 + i * 1.15) * 5.2 * drift;
        floatRoll = Math.sin(t * 0.88 + i) * 0.48 * drift;
        x = rel * xSpread * dirSign + floatX;
        y = (isSmall ? -rel * 28 : -rel * 22) + floatY;
        scale = isSmall ? Math.max(0.68, 1 - rel * 0.14) : Math.max(0.56, 1 - rel * 0.19);
        alpha = rel <= 0.45 ? 1 : Math.max(0, 1 - (rel - 0.45) * 0.72);
        yaw = -rel * yawScale * dirSign;
      }

      var pitch = state.signedVel * 4.5 * Math.max(0, 1 - Math.abs(rel));

      card.style.transform =
        'translate3d(' +
        x.toFixed(1) +
        'px, ' +
        y.toFixed(1) +
        'px, ' +
        z.toFixed(1) +
        'px) rotateY(' +
        yaw.toFixed(2) +
        'deg) rotateX(' +
        pitch.toFixed(2) +
        'deg) rotateZ(' +
        floatRoll.toFixed(2) +
        'deg) scale(' +
        scale.toFixed(3) +
        ')';
      card.style.opacity = alpha.toFixed(3);
      card.style.zIndex = String(Math.round(50 - Math.abs(rel) * 10));
      card.style.pointerEvents = Math.abs(rel) < 0.42 ? 'auto' : 'none';
    });

    if (activeIdx !== state.lastZActive) {
      state.lastZActive = activeIdx;
      if (zCounter) zCounter.textContent = '0' + (activeIdx + 1) + ' / 0' + count;
      zPills.forEach(function (pill, i) {
        pill.setAttribute('aria-pressed', i === activeIdx ? 'true' : 'false');
      });
      var activeCard = zCards[activeIdx];
      if (activeCard) {
        var rgb = activeCard.getAttribute('data-project-rgb');
        var ghost = activeCard.getAttribute('data-project-ghost');
        if (corridorAura && rgb) {
          corridorAura.style.setProperty('--aura-rgb', rgb);
        }
        if (corridorGhost && ghost) {
          corridorGhost.textContent = ghost;
        }
      }
    }
  }

  function renderTome(p, drift, t) {
    if (flipPages.length === 0) return;
    var count = flipPages.length;
    var turns = count - 1;
    var progress = smoothstep(p) * turns;
    var activeIdx = Math.min(count - 1, Math.max(0, Math.floor(progress + 0.35)));
    var isSmall = window.innerWidth <= 860;

    flipPages.forEach(function (page, i) {
      if (i === count - 1) {
        var lastFloat = progress >= turns - 0.12 ? Math.sin(t * 1.25 + i) * 4.2 * drift : 0;
        page.style.visibility = 'visible';
        page.style.opacity = '1';
        page.style.boxShadow = 'none';
        page.style.transform = 'translate3d(0, ' + lastFloat.toFixed(1) + 'px, 0) rotateX(0deg)';
        page.style.pointerEvents = progress >= turns - 0.5 ? 'auto' : 'none';
        return;
      }
      var local = Math.min(1, Math.max(0, progress - i));
      if (local >= 0.96) {
        page.style.opacity = '0';
        page.style.visibility = 'hidden';
        page.style.pointerEvents = 'none';
        page.style.boxShadow = 'none';
        page.style.transform = 'translate3d(0, -32%, 0) rotateX(104deg)';
        return;
      }
      page.style.visibility = 'visible';
      var deg = local * 96;
      var restFloat = local < 0.06 ? Math.sin(t * 1.25 + i) * 3.2 * drift : 0;
      var peelPct = -local * 3;
      var liftZ = Math.sin(local * Math.PI) * (isSmall ? 16 : 26);
      var swingScale = 1 - Math.sin(local * Math.PI) * 0.05;
      var alpha = local < 0.58 ? 1 : Math.max(0, 1 - (local - 0.58) / 0.36);
      var shadowAlpha = local > 0.02 ? Math.sin(local * Math.PI) * 0.52 : 0;
      page.style.boxShadow =
        shadowAlpha > 0.01 ? '0 28px 56px rgba(0, 0, 0, ' + shadowAlpha.toFixed(3) + ')' : 'none';
      page.style.transform =
        'translate3d(0, calc(' +
        peelPct.toFixed(2) +
        '% + ' +
        restFloat.toFixed(1) +
        'px), ' +
        liftZ.toFixed(1) +
        'px) rotateX(' +
        deg.toFixed(2) +
        'deg) scale(' +
        swingScale.toFixed(3) +
        ')';
      page.style.opacity = alpha.toFixed(3);
      page.style.pointerEvents = local < 0.32 && Math.abs(progress - i) < 0.6 ? 'auto' : 'none';
    });

    if (activeIdx !== state.lastFlipActive) {
      state.lastFlipActive = activeIdx;
      if (flipCounter) flipCounter.textContent = '0' + (activeIdx + 1) + ' / 0' + count;
      flipPills.forEach(function (pill, i) {
        pill.setAttribute('aria-pressed', i === activeIdx ? 'true' : 'false');
      });
    }
  }

  function updateChapterCrumb(y) {
    if (metrics.chapters.length === 0) return;
    var activeChapterIdx = 0;
    var currentLabel = metrics.chapters[0].label;
    for (var i = 0; i < metrics.chapters.length; i++) {
      if (y >= metrics.chapters[i].top) {
        currentLabel = metrics.chapters[i].label;
        activeChapterIdx = i;
      }
    }
    if (chapterCrumb && currentLabel && currentLabel !== state.lastChapter) {
      state.lastChapter = currentLabel;
      chapterCrumb.textContent = currentLabel;
    }
    if (chapterRailLabel) {
      chapterRailLabel.textContent = '0' + (activeChapterIdx + 1) + ' / 0' + metrics.chapters.length;
    }
    if (chapterRailDots.length > 0) {
      chapterRailDots.forEach(function (dot, i) {
        var isAct = i === activeChapterIdx;
        dot.classList.toggle('is-active', isAct);
        if (isAct) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }
  }

  var cinemaRaf = 0;
  var lastTickNow = performance.now();
  function tickCinema(now) {
    var ts = now || performance.now();
    var dt = Math.min(0.05, Math.max(0.001, (ts - lastTickNow) / 1000));
    lastTickNow = ts;
    state.elapsed += dt;

    var y = window.scrollY || 0;
    var rawDy = y - state.lastY;
    state.lastY = y;

    if (Math.abs(rawDy) > 0.25) {
      var normVel = Math.max(-1, Math.min(1, rawDy / Math.max(12, dt * 1600)));
      state.signedVel += (normVel - state.signedVel) * (1 - Math.exp(-10 * dt));
      state.panoBoost = Math.min(2.5, Math.max(state.panoBoost, Math.abs(rawDy) * 0.032));
    } else {
      state.signedVel *= Math.exp(-5.5 * dt);
    }

    if (progressBar) {
      var ratio = Math.min(1, Math.max(0, y / metrics.maxScroll));
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    updateChapterCrumb(y);

    var idleScrollSec = Math.max(0, (ts - state.lastScrollAt) / 1000);
    var relaxFactor = smoothstep((idleScrollSec - 0.14) / 0.46);
    var anyStageOnScreen = stageVisible.overture || stageVisible.corridor || stageVisible.tome;
    var driftEnv = anyStageOnScreen ? relaxFactor * (1 - smoothstep((idleScrollSec - 1.1) / 1.3)) : 0;

    var rawOverture = Math.min(1, Math.max(0, (y - metrics.overtureStart) / metrics.overtureSpan));
    var rawCorridor = Math.min(1, Math.max(0, (y - metrics.corridorStart) / metrics.corridorSpan));
    var rawTome = Math.min(1, Math.max(0, (y - metrics.tomeStart) / metrics.tomeSpan));

    var targetCorridor = rawCorridor;
    if (zCards.length > 1 && rawCorridor > 0.02 && rawCorridor < 0.98) {
      var nearestZ = Math.round(rawCorridor * (zCards.length - 1)) / (zCards.length - 1);
      targetCorridor = rawCorridor + (nearestZ - rawCorridor) * (0.82 * relaxFactor);
    }

    var targetTome = rawTome;
    if (flipPages.length > 1 && rawTome > 0.02 && rawTome < 0.98) {
      var nearestFlip = Math.round(rawTome * (flipPages.length - 1)) / (flipPages.length - 1);
      targetTome = rawTome + (nearestFlip - rawTome) * (0.76 * relaxFactor);
    }

    var nextOv = stepSpring(state.overtureP, state.overtureV, rawOverture, springOmega, dt);
    state.overtureP = nextOv[0];
    state.overtureV = nextOv[1];

    var nextCor = stepSpring(state.corridorP, state.corridorV, targetCorridor, springOmega, dt);
    state.corridorP = nextCor[0];
    state.corridorV = nextCor[1];

    var nextTome = stepSpring(state.tomeP, state.tomeV, targetTome, springOmega, dt);
    state.tomeP = nextTome[0];
    state.tomeV = nextTome[1];

    if (!reducedMotion) {
      if (stageVisible.overture) renderOverture(state.overtureP, driftEnv, state.elapsed);
      if (stageVisible.corridor || (rawCorridor > 0 && rawCorridor < 1) || Math.abs(targetCorridor - state.corridorP) > 0.001) {
        renderCorridor(state.corridorP, driftEnv, state.elapsed);
      }
      if (stageVisible.tome || (rawTome > 0 && rawTome < 1) || Math.abs(targetTome - state.tomeP) > 0.001) {
        renderTome(state.tomeP, driftEnv, state.elapsed);
      }
    }

    if (isTouch && !reducedMotion && Math.abs(rawDy) > 0.25) {
      var sweepX = (50 + Math.sin(y * 0.008) * 34).toFixed(1) + '%';
      var sweepY = (45 + Math.cos(y * 0.006) * 26).toFixed(1) + '%';
      document.querySelectorAll('.is-touch-lit').forEach(function (litCard) {
        litCard.style.setProperty('--spot-x', sweepX);
        litCard.style.setProperty('--spot-y', sweepY);
      });
    }

    var springMoving =
      Math.abs(rawOverture - state.overtureP) > 0.0005 ||
      Math.abs(state.overtureV) > 0.001 ||
      Math.abs(targetCorridor - state.corridorP) > 0.0005 ||
      Math.abs(state.corridorV) > 0.001 ||
      Math.abs(targetTome - state.tomeP) > 0.0005 ||
      Math.abs(state.tomeV) > 0.001;

    var moving = springMoving || Math.abs(state.signedVel) > 0.004 || driftEnv > 0.005;
    cinemaRaf = moving ? window.requestAnimationFrame(tickCinema) : 0;
  }

  function requestCinemaTick() {
    if (!cinemaRaf) {
      lastTickNow = performance.now();
      cinemaRaf = window.requestAnimationFrame(tickCinema);
    }
  }

  measureAll();
  if (!reducedMotion) {
    renderOverture(0, 0, 0);
    renderCorridor(0, 0, 0);
    renderTome(0, 0, 0);
  }
  tickCinema(performance.now());

  window.addEventListener(
    'scroll',
    function () {
      var now = performance.now();
      state.lastScrollAt = now;
      state.lastWakeAt = now;
      requestCinemaTick();
    },
    { passive: true }
  );

  var lastWakeBump = 0;
  var wakeIdleDrift = function () {
    var now = performance.now();
    if (now - lastWakeBump < 200) return;
    lastWakeBump = now;
    state.lastWakeAt = now;
    requestCinemaTick();
  };
  window.addEventListener('touchstart', wakeIdleDrift, { passive: true });
  var resizeTimer = 0;
  window.addEventListener(
    'resize',
    function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        measureAll();
        requestCinemaTick();
      }, 120);
    },
    { passive: true }
  );
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      measureAll();
      requestCinemaTick();
    });
  }

  /* ------------------------------------------------------------------------
     4. Continuous Infinite Dual-Ribbon Marquee (Paused When Offscreen)
     ------------------------------------------------------------------------ */
  if (panoStage && ribbonA && ribbonB && !reducedMotion) {
    var panoVisible = false;
    var panoRaf = 0;
    var offsetA = 0;
    var offsetB = 0;
    var lastPanoNow = performance.now();

    var tickPano = function (now) {
      if (!panoVisible || document.hidden) {
        panoRaf = 0;
        return;
      }
      var dt = Math.min(0.05, Math.max(0.001, (now - lastPanoNow) / 1000));
      lastPanoNow = now;
      var speed = 26 + state.panoBoost * 145;
      state.panoBoost *= Math.exp(-1.45 * dt);

      offsetA = (offsetA + speed * dt) % metrics.ribbonAHalf;
      offsetB = (offsetB + speed * dt) % metrics.ribbonBHalf;

      var skewDeg = Math.max(-1.6, Math.min(1.6, state.signedVel * 1.6));
      ribbonA.style.transform =
        'translate3d(' + (-dirSign * offsetA).toFixed(1) + 'px, 0, 0) skewX(' + skewDeg.toFixed(2) + 'deg)';
      ribbonB.style.transform =
        'translate3d(' +
        (-dirSign * (metrics.ribbonBHalf - offsetB)).toFixed(1) +
        'px, 0, 0) skewX(' +
        (-skewDeg).toFixed(2) +
        'deg)';

      panoRaf = window.requestAnimationFrame(tickPano);
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        function (entries) {
          panoVisible = Boolean(entries[0] && entries[0].isIntersecting);
          if (panoVisible && !panoRaf) {
            lastPanoNow = performance.now();
            panoRaf = window.requestAnimationFrame(tickPano);
          }
        },
        { threshold: 0.02 }
      ).observe(panoStage);
    }

    var panoTouchX = null;
    panoStage.addEventListener(
      'touchstart',
      function (ev) {
        if (ev.touches && ev.touches[0]) panoTouchX = ev.touches[0].clientX;
      },
      { passive: true }
    );
    panoStage.addEventListener(
      'touchmove',
      function (ev) {
        if (panoTouchX === null || !ev.touches || !ev.touches[0]) return;
        var dx = ev.touches[0].clientX - panoTouchX;
        panoTouchX = ev.touches[0].clientX;
        state.panoBoost = Math.min(2.5, Math.max(state.panoBoost, Math.abs(dx) * 0.06));
        state.signedVel = Math.max(-1, Math.min(1, dx * 0.03));
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. Z-Corridor & Tome Jump Controls (Smooth Scroll Sync)
     ------------------------------------------------------------------------ */
  function jumpToZCard(idx) {
    if (!corridorTrack || zCards.length === 0) return;
    var clamped = Math.min(zCards.length - 1, Math.max(0, idx));
    var targetY = Math.round(metrics.corridorStart + metrics.corridorSpan * (clamped / Math.max(1, zCards.length - 1)));
    smoothScrollTo(targetY, 220);
  }

  function jumpToTomePage(idx) {
    if (!tomeTrack || flipPages.length === 0) return;
    var clamped = Math.min(flipPages.length - 1, Math.max(0, idx));
    var targetY = Math.round(metrics.tomeStart + metrics.tomeSpan * (clamped / Math.max(1, flipPages.length - 1)));
    smoothScrollTo(targetY, 220);
  }

  zPills.forEach(function (pill, idx) {
    pill.addEventListener('click', function () {
      jumpToZCard(idx);
    });
  });
  if (zPrevBtn) {
    zPrevBtn.addEventListener('click', function () {
      jumpToZCard(Math.max(0, state.lastZActive - 1));
    });
  }
  if (zNextBtn) {
    zNextBtn.addEventListener('click', function () {
      jumpToZCard(Math.min(zCards.length - 1, state.lastZActive + 1));
    });
  }

  if (zStage && zCards.length > 0) {
    var zTouchX = null;
    var zTouchY = null;
    zStage.addEventListener(
      'touchstart',
      function (ev) {
        if (ev.touches && ev.touches[0]) {
          zTouchX = ev.touches[0].clientX;
          zTouchY = ev.touches[0].clientY;
        }
      },
      { passive: true }
    );
    zStage.addEventListener(
      'touchend',
      function (ev) {
        if (zTouchX === null || !ev.changedTouches || !ev.changedTouches[0]) return;
        var dx = ev.changedTouches[0].clientX - zTouchX;
        var dy = ev.changedTouches[0].clientY - (zTouchY || 0);
        zTouchX = null;
        zTouchY = null;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          var step = (dx < 0 ? 1 : -1) * dirSign;
          jumpToZCard(Math.min(zCards.length - 1, Math.max(0, state.lastZActive + step)));
        }
      },
      { passive: true }
    );
  }

  flipPills.forEach(function (pill, idx) {
    pill.addEventListener('click', function () {
      jumpToTomePage(idx);
    });
  });

  if (flipDeck && flipPages.length > 0) {
    var flipTouchX = null;
    var flipTouchY = null;
    flipDeck.addEventListener(
      'touchstart',
      function (ev) {
        if (ev.touches && ev.touches[0]) {
          flipTouchX = ev.touches[0].clientX;
          flipTouchY = ev.touches[0].clientY;
        }
      },
      { passive: true }
    );
    flipDeck.addEventListener(
      'touchend',
      function (ev) {
        if (flipTouchX === null || !ev.changedTouches || !ev.changedTouches[0]) return;
        var dx = ev.changedTouches[0].clientX - flipTouchX;
        var dy = ev.changedTouches[0].clientY - (flipTouchY || 0);
        flipTouchX = null;
        flipTouchY = null;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          var step = (dx < 0 ? 1 : -1) * dirSign;
          jumpToTomePage(Math.min(flipPages.length - 1, Math.max(0, state.lastFlipActive + step)));
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     6. Scroll-to-Archive Bottom Portal (Deliberate Overscroll Warp)
     ------------------------------------------------------------------------ */
  var portalDock = document.querySelector('[data-scroll-portal]');
  if (portalDock && !reducedMotion) {
    var portalTarget = portalDock.getAttribute('data-portal-target');
    var portalFill = portalDock.querySelector('[data-portal-fill]');
    var portalPct = portalDock.querySelector('[data-portal-pct]');
    var portalEnergy = 0;
    var decayTimer = 0;
    var navigating = false;

    var updatePortalUI = function () {
      var ratio = Math.min(1, Math.max(0, portalEnergy / 100));
      if (portalFill) portalFill.style.transform = 'scaleX(' + ratio.toFixed(3) + ')';
      if (portalPct) portalPct.textContent = Math.round(ratio * 100) + '%';
      if (portalEnergy >= 100 && portalTarget && !navigating) {
        navigating = true;
        window.location.href = portalTarget;
      }
    };

    var chargePortal = function (amount) {
      if ((window.scrollY || 0) < metrics.maxScroll - 16) return;
      portalEnergy = Math.min(100, portalEnergy + amount);
      updatePortalUI();
      window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(function () {
        portalEnergy = 0;
        updatePortalUI();
      }, 900);
    };

    window.addEventListener(
      'wheel',
      function (ev) {
        if (ev.deltaY > 18) chargePortal(26);
      },
      { passive: true }
    );

    var touchStartY = null;
    window.addEventListener(
      'touchstart',
      function (ev) {
        if (ev.touches && ev.touches[0]) touchStartY = ev.touches[0].clientY;
      },
      { passive: true }
    );
    window.addEventListener(
      'touchend',
      function (ev) {
        if (touchStartY === null || !ev.changedTouches || !ev.changedTouches[0]) return;
        var dy = touchStartY - ev.changedTouches[0].clientY;
        touchStartY = null;
        if (dy > 40) chargePortal(34);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Locale Persistence & Mobile Drawer
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-set-locale]').forEach(function (el) {
    el.addEventListener('click', function () {
      var target = el.getAttribute('data-set-locale');
      if (target) {
        try {
          window.localStorage.setItem('ahmed_dg_locale', target);
        } catch (err) {
          /* ignore */
        }
      }
    });
  });

  var drawer = document.querySelector('[data-mobile-drawer]');
  var openBtn = document.querySelector('[data-mobile-menu-open]');
  var closeBtns = document.querySelectorAll('[data-mobile-menu-close]');
  var drawerLinks = drawer ? drawer.querySelectorAll('a') : [];
  var lastFocused = null;

  function setDrawerOpen(open) {
    if (!drawer || !openBtn) return;
    if (open) {
      lastFocused = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var firstFocusable = drawer.querySelector('button, a');
      if (firstFocusable) firstFocusable.focus();
    } else {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }
  }

  if (openBtn && drawer) {
    openBtn.addEventListener('click', function () {
      setDrawerOpen(!drawer.classList.contains('is-open'));
    });
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
    drawerLinks.forEach(function (lnk) {
      lnk.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Editorial Intersection Reveals & Work Filters & On-Demand Video
     ------------------------------------------------------------------------ */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length > 0 && 'IntersectionObserver' in window && !reducedMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.86) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  var filterBtns = document.querySelectorAll('[data-filter-cat]');
  var workCards = document.querySelectorAll('[data-work-card]');
  var workCountEl = document.querySelector('[data-work-visible-count]');
  var emptyStateEl = document.querySelector('[data-work-empty]');

  if (filterBtns.length > 0 && workCards.length > 0) {
    var applyFilter = function (cat, updateUrl) {
      var visible = 0;
      filterBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-filter-cat') === cat;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      workCards.forEach(function (card) {
        var cardCat = card.getAttribute('data-work-cat');
        var match = cat === 'all' || cardCat === cat;
        if (match) {
          card.removeAttribute('hidden');
          visible += 1;
        } else {
          card.setAttribute('hidden', '');
        }
      });
      if (workCountEl) workCountEl.textContent = String(visible);
      if (emptyStateEl) {
        if (visible === 0) emptyStateEl.removeAttribute('hidden');
        else emptyStateEl.setAttribute('hidden', '');
      }
      try {
        window.localStorage.setItem('ahmed_dg_filter', cat);
      } catch (err) {
        /* ignore */
      }
      if (updateUrl && window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        if (cat === 'all') url.searchParams.delete('category');
        else url.searchParams.set('category', cat);
        window.history.replaceState({}, '', url.toString());
      }
    };

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter-cat') || 'all', true);
      });
    });

    var params = new URLSearchParams(window.location.search);
    var urlCat = params.get('category');
    var validCats = Array.prototype.map.call(filterBtns, function (b) {
      return b.getAttribute('data-filter-cat');
    });
    if (urlCat && validCats.indexOf(urlCat) !== -1) {
      applyFilter(urlCat, false);
    } else {
      try {
        var saved = window.localStorage.getItem('ahmed_dg_filter');
        if (saved && validCats.indexOf(saved) !== -1 && !urlCat) {
          applyFilter(saved, false);
        }
      } catch (err) {
        /* ignore */
      }
    }
  }

  document.querySelectorAll('[data-video-trigger]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var container = trigger.closest('[data-video-frame]');
      if (!container) return;
      var src = trigger.getAttribute('data-video-src');
      var poster = trigger.getAttribute('data-video-poster');
      if (!src) return;
      var video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = 'metadata';
      if (poster) video.poster = poster;
      var source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.appendChild(source);
      container.innerHTML = '';
      container.appendChild(video);
      video.focus();
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          /* native controls stay visible */
        });
      }
    });
  });

  var topBtn = document.querySelector('[data-scroll-top]');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      smoothScrollTo(0, 320);
    });
  }

  /* ------------------------------------------------------------------------
     9. Full-Screen Media Lightbox & One-Click Portfolio Link Copy
     ------------------------------------------------------------------------ */
  var lightboxModal = document.querySelector('[data-lightbox-modal]');
  var lightboxStage = lightboxModal ? lightboxModal.querySelector('[data-lightbox-stage]') : null;
  var lightboxCaption = lightboxModal ? lightboxModal.querySelector('[data-lightbox-caption]') : null;
  var lightboxCloseBtns = lightboxModal ? lightboxModal.querySelectorAll('[data-lightbox-close]') : [];
  var lastLightboxFocus = null;

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    if (lightboxStage) lightboxStage.innerHTML = '';
    document.body.style.overflow = '';
    if (lastLightboxFocus && typeof lastLightboxFocus.focus === 'function') {
      lastLightboxFocus.focus();
    }
  }

  if (lightboxModal && lightboxStage) {
    document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var src = trigger.getAttribute('data-lightbox-src');
        var alt = trigger.getAttribute('data-lightbox-alt') || '';
        if (!src) return;
        lastLightboxFocus = document.activeElement;
        lightboxStage.innerHTML = '';
        var img = document.createElement('img');
        img.src = src;
        img.alt = alt;
        lightboxStage.appendChild(img);
        if (lightboxCaption) lightboxCaption.textContent = alt;
        lightboxModal.classList.add('is-open');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        var closeFocus = lightboxModal.querySelector('.lightbox-close-btn');
        if (closeFocus) closeFocus.focus();
      });
    });

    lightboxCloseBtns.forEach(function (btn) {
      btn.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && lightboxModal.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  document.querySelectorAll('[data-copy-link], [data-copy-value]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var labelSpan = btn.querySelector('span') || btn;
      var valToCopy = btn.getAttribute('data-copy-value') || window.location.href;
      var doneText = btn.getAttribute('data-copy-done') || 'Copied';
      var origText = btn.getAttribute('data-copy-orig') || labelSpan.textContent || '';
      btn.setAttribute('data-copy-orig', origText);
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(valToCopy).catch(function () {
          /* ignore clipboard denial */
        });
      }
      labelSpan.textContent = doneText;
      window.setTimeout(function () {
        labelSpan.textContent = origText;
      }, 1800);
    });
  });

  /* ------------------------------------------------------------------------
     10. Cached Pointer Spotlight (Desktop Pointer + Mobile Viewport Sweep)
     ------------------------------------------------------------------------ */

  var spotCards = Array.prototype.slice.call(
    document.querySelectorAll('[data-spotlight-card], [data-card-glow], .cert-card')
  );
  if (finePointer && !reducedMotion) {
    spotCards.forEach(function (card) {
      var cachedRect = null;
      card.addEventListener(
        'pointerenter',
        function () {
          cachedRect = card.getBoundingClientRect();
        },
        { passive: true }
      );
      card.addEventListener(
        'pointerleave',
        function () {
          cachedRect = null;
        },
        { passive: true }
      );
      card.addEventListener(
        'pointermove',
        function (ev) {
          var rect = cachedRect || card.getBoundingClientRect();
          cachedRect = rect;
          var px = (((ev.clientX - rect.left) / Math.max(1, rect.width)) * 100).toFixed(1) + '%';
          var py = (((ev.clientY - rect.top) / Math.max(1, rect.height)) * 100).toFixed(1) + '%';
          card.style.setProperty('--spot-x', px);
          card.style.setProperty('--spot-y', py);
        },
        { passive: true }
      );
    });
  } else if (isTouch && !reducedMotion && spotCards.length > 0 && 'IntersectionObserver' in window) {
    var spotIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('is-touch-lit', entry.isIntersecting);
          if (entry.isIntersecting) {
            entry.target.style.setProperty('--spot-x', '50%');
            entry.target.style.setProperty('--spot-y', '42%');
          }
        });
      },
      { threshold: 0.35 }
    );
    spotCards.forEach(function (card) {
      spotIo.observe(card);
    });
  }

  /* ------------------------------------------------------------------------
     11. Embedded Live Site Studio Viewport Switcher (Desktop / Tablet / Mobile + AR/EN)
     ------------------------------------------------------------------------ */
  var liveInspector = document.querySelector('[data-live-inspector]');
  if (liveInspector) {
    var vpButtons = Array.prototype.slice.call(liveInspector.querySelectorAll('[data-inspector-vp]'));
    var vpStage = liveInspector.querySelector('[data-inspector-stage]');
    var vpFrame = liveInspector.querySelector('[data-inspector-viewport]');
    var vpIframe = liveInspector.querySelector('[data-inspector-iframe]');
    var vpLangBtn = liveInspector.querySelector('[data-inspector-lang-toggle]');
    var openLink = liveInspector.querySelector('[data-inspector-open-link]');
    var launchBtn = document.querySelector('[data-live-launch-btn]');
    var activeMode = 'desktop';

    var applyInspectorScale = function () {
      if (!vpStage || !vpFrame || !vpIframe) return;
      var stageStyle = window.getComputedStyle(vpStage);
      var padX =
        (parseFloat(stageStyle.paddingInlineStart) || 0) +
        (parseFloat(stageStyle.paddingInlineEnd) || 0);
      var availW = Math.max(240, (vpStage.clientWidth || 320) - padX);

      vpFrame.classList.remove('is-mobile-vp', 'is-tablet-vp', 'is-scaled-vp');
      vpFrame.style.width = '';
      vpFrame.style.height = '';
      vpIframe.style.width = '';
      vpIframe.style.height = '';
      vpIframe.style.transform = '';
      vpIframe.style.transformOrigin = '';

      var targetW = activeMode === 'mobile' ? 390 : activeMode === 'tablet' ? 768 : 1280;
      var targetH = activeMode === 'mobile' ? 740 : activeMode === 'tablet' ? 820 : 780;

      if (activeMode === 'mobile') {
        vpFrame.classList.add('is-mobile-vp');
      } else if (activeMode === 'tablet') {
        vpFrame.classList.add('is-tablet-vp');
      }

      if (availW < targetW - 2) {
        var scale = availW / targetW;
        var scaledH = Math.round(targetH * scale);
        vpFrame.classList.add('is-scaled-vp');
        vpFrame.style.width = Math.round(availW) + 'px';
        vpFrame.style.height = scaledH + 'px';
        vpIframe.style.width = targetW + 'px';
        vpIframe.style.height = targetH + 'px';
        vpIframe.style.transformOrigin = root.getAttribute('dir') === 'rtl' ? '100% 0%' : '0% 0%';
        vpIframe.style.transform = 'scale(' + scale.toFixed(4) + ')';
      }
    };

    if (vpButtons.length > 0 && vpFrame) {
      vpButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeMode = btn.getAttribute('data-inspector-vp') || 'desktop';
          vpButtons.forEach(function (b) {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          applyInspectorScale();
        });
      });

      applyInspectorScale();
      if ('ResizeObserver' in window && vpStage) {
        new ResizeObserver(applyInspectorScale).observe(vpStage);
      } else {
        window.addEventListener('resize', applyInspectorScale, { passive: true });
      }
    }

    if (vpLangBtn && vpIframe) {
      vpLangBtn.addEventListener('click', function () {
        var baseDemo = liveInspector.getAttribute('data-base-demo-url') || '';
        if (!baseDemo) return;
        var curLang = liveInspector.getAttribute('data-demo-lang') === 'en' ? 'en' : 'ar';
        var nextLang = curLang === 'en' ? 'ar' : 'en';
        var nextUrl = baseDemo + '?lang=' + nextLang;
        liveInspector.setAttribute('data-demo-lang', nextLang);
        vpLangBtn.textContent = nextLang === 'ar' ? 'EN' : 'AR';
        vpIframe.src = nextUrl;
        if (openLink) openLink.href = nextUrl;
        if (launchBtn) launchBtn.href = nextUrl;
      });
    }
  }
})();
