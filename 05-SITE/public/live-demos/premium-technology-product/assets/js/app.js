(function () {
  'use strict';

  var FALLBACK_CATALOG = {
    assemblyPresets: [
      {
        id: 'sealed',
        pct: 0,
        index: '01',
        label: { ar: '01 مُغلق · 0%', en: '01 SEALED · 0%' },
        title: { ar: 'تطابق الهيكل عند نقطة التجميع', en: 'Flush Seam Tolerance at Rest' },
        copy: {
          ar: 'في الوضع المغلق تلتقي الشبكة المنسوجة مع إطار الألمنيوم وقاعدة العزل في كتلة واحدة بفاصل سطحي منعدم.',
          en: 'In its sealed resting geometry, woven grille, machined shell, and weighted isolation plinth sit flush along a single unbroken datum.'
        },
        offsetMm: '0.0 mm ~ DEMO',
        layerNote: {
          ar: 'حالة مرجعية: تلامس محيطي كامل بدون مسامير ظاهرة.',
          en: 'Concept Baseline: perimeter contact lock with zero exposed fasteners.'
        }
      },
      {
        id: 'core',
        pct: 50,
        index: '02',
        label: { ar: '02 النواة · 50%', en: '02 CORE · 50%' },
        title: { ar: 'انفصال الحاجز عن الغلاف المصقول', en: 'Chassis Separation & Acoustic Chamber' },
        copy: {
          ar: 'عند منتصف المسار تنفتح الفجوة بين الواجهة المنسوجة وهيكل الألمنيوم المسفوع بالرمل لتوضيح الحجرة الداخلية.',
          en: 'Mid-stroke separation opens clean architectural daylight between the front acoustic textile and bead-blasted enclosures.'
        },
        offsetMm: '9.0 mm ~ DEMO',
        layerNote: {
          ar: 'مسار وسطي: موازنة الكتلة الداخلية مع فتحات التهوية الخلفية.',
          en: 'Mid Span: balanced mass distribution along the isolated aluminum core.'
        }
      },
      {
        id: 'exploded',
        pct: 100,
        index: '03',
        label: { ar: '03 مُفكّك · 100%', en: '03 EXPLODED · 100%' },
        title: { ar: 'تفكيك كامل للطبقات الثلاث على محور واحد', en: 'Full Three-Tier Datum Separation' },
        copy: {
          ar: 'تباعد كامل يكشف ترتيب المكونات التصوّري: شبكة صوتية أمامية، جسم ألمنيوم أحادي القطعة، وقرص ارتكاز سفلي.',
          en: 'Full displacement reveals the conceptual hardware stack: tensioned front textile, monoblock shell, and weighted elastomer base.'
        },
        offsetMm: '18.0 mm ~ DEMO',
        layerNote: {
          ar: 'تفكيك تام: رؤية صريحة لتسلسل التجميع الميكانيكي على محور واحد.',
          en: 'Full Stack: axial separation exposing machined grille, aluminum cavity, and weighted plinth.'
        }
      }
    ],
    acousticModes: [
      {
        id: 'near-field',
        label: { ar: 'نطاق المكتب', en: 'NEAR-FIELD' },
        slotImage: './assets/images/signal-visual.webp',
        alt: {
          ar: 'دراسة إضاءة استوديو وبعد قريب لنطاق المكتب أمام جهاز نَبْر M1 على خلفية أردوازية داكنة',
          en: 'Near-field three-quarter acoustic presence study of NABR M1 framed against subtle radial studio lighting falloff'
        },
        title: { ar: 'تركيز مباشر نحو مساحة العمل', en: 'Focused Dispersion Across Desk Reach' },
        copy: {
          ar: 'توجيه متوازن يحصر انتشار الموجة في مدى الجلوس القريب بدون انعكاسات مشتّتة على الجدران الجانبية.',
          en: "Tight propagation profile concentrating tonal coherence at arm's reach without energizing empty room corners."
        },
        radii: [34, 62, 88],
        strokeWidth: 2.4,
        spanTag: 'ARC 45° ~ DEMO'
      },
      {
        id: 'open-room',
        label: { ar: 'المساحة المفتوحة', en: 'OPEN ROOM' },
        slotImage: './assets/images/wide-cinematic.webp',
        alt: {
          ar: 'مشهد معماري واسع لجهاز نَبْر M1 على سطح حجري مطفّى في استوديو نهاري هادئ',
          en: 'Wide architectural desk view of NABR M1 resting cleanly on a honed stone studio table under calm daylight'
        },
        title: { ar: 'اتساع متجانس بدون تضخيم مصطنع', en: 'Even Room Fill Without Boomy Exaggeration' },
        copy: {
          ar: 'انفتاح تدريجي في الموجة الصادرة يملأ المكان بهدوء متساوٍ حتى عند الابتعاد عن سطح المكتب.',
          en: 'Expanded radial envelope sustaining balanced presence across shared architectural spaces without artificial low-end bloat.'
        },
        radii: [42, 74, 102],
        strokeWidth: 2.0,
        spanTag: 'ARC 110° ~ DEMO'
      },
      {
        id: 'quiet-night',
        label: { ar: 'سكون الليل', en: 'QUIET NIGHT' },
        slotImage: './assets/images/product-side.webp',
        alt: {
          ar: 'المنظور الجانبي لحواف الألمنيوم المشطوفة وقاعدة العزل الداكنة في نَبْر M1',
          en: 'NABR M1 side profile elevation showcasing 4mm chamfered anodized shell and dark elastomer plinth'
        },
        title: { ar: 'وضوح منخفض الصوت بدون إجهاد', en: 'Low-Volume Detail Preserved at Night' },
        copy: {
          ar: 'تخفيف حدة الأطراف عند المستويات الهادئة لتبقى التفاصيل الصوتية واضحة ومريحة للسمع المتواصل.',
          en: 'Restrained low-output contour preserving subtle midrange clarity comfortably during quiet evening work.'
        },
        radii: [26, 48, 70],
        strokeWidth: 1.6,
        spanTag: 'CONTOUR LOW ~ DEMO'
      }
    ],
    materials: [
      {
        id: 'aluminum',
        label: { ar: 'ألمنيوم مؤكسد', en: 'ANODIZED ALUMINUM' },
        slotImage: './assets/images/material-detail.webp',
        alt: {
          ar: 'تفاصيل معدن الألمنيوم المسفوع بالرمل والزاوية المشطوفة مع قاعدة البوليمر العازلة',
          en: 'Bead-blasted anodized aluminum chamfer meeting the matte dark elastomer base collar seam'
        },
        code: 'SPEC MAT-01 // CONCEPT',
        title: { ar: 'قشرة ألمنيوم مطفّية مسفوعة بدقة', en: 'Bead-Blasted Matte Alloy Shell' },
        copy: {
          ar: 'معالجة سطحية غير عاكسة تقاوم البصمات وتمنح الجهاز ملمساً بارداً ومتزناً على الطاولة.',
          en: 'Fine mineral blasting diffuses ambient desk glare into an even satin gray texture that wears gracefully over years.'
        }
      },
      {
        id: 'textile',
        label: { ar: 'نسيج صوتي', en: 'ACOUSTIC TEXTILE' },
        slotImage: './assets/images/product-macro.webp',
        alt: {
          ar: 'ماكرو النسيج الصوتي الداكن المنسوج بدقة في الواجهة الأمامية لجهاز نَبْر M1',
          en: 'Macro view of multi-ply dark charcoal woven acoustic textile tucked into the beveled aluminum chamfer'
        },
        code: 'SPEC MAT-02 // CONCEPT',
        title: { ar: 'نسيج محبوك يسمح بمرور الموجة بحرية', en: 'Open-Weave Tensioned Acoustic Fabric' },
        copy: {
          ar: 'خيوط متداخلة تخفّف الانعكاس السطحي وتندمج لونياً مع الجرافيت الداكن بدون شبكات معدنية قاسية.',
          en: 'Precision multi-ply weave eliminating harsh front diffraction while softening the transition into dark slate trim.'
        }
      },
      {
        id: 'polymer',
        label: { ar: 'بوليمر ومطّاط عازل', en: 'MATTE POLYMER' },
        slotImage: './assets/images/object-study.webp',
        alt: {
          ar: 'لقطة ماكرو للالتقاء السفلي بين الألمنيوم المشطوف وهيكل البوليمر المطفّى وقاعدة العزل الداكنة',
          en: 'Low macro detail of NABR M1 lower chamfer seam, matte slate polymer sub-chassis, anodized alignment pin, and elastomer base'
        },
        code: 'SPEC MAT-03 // CONCEPT',
        title: { ar: 'عزل اهتزازي مدمج في القاعدة', en: 'Damped Elastomer & Polymer Base Ring' },
        copy: {
          ar: 'قاعدة عازلة ناعمة الملمس تفصل هيكل الجهاز عن سطح المكتب الخشبي أو المعدني وتمنع انتقال الرنين.',
          en: 'Soft-durometer isolation foot ring mechanically decouples enclosure resonance from solid wood or metal desks.'
        }
      }
    ]
  };

  var STRINGS = {
    ar: {
      'brand.name': 'نَبْر M1',
      'brand.tag': 'مشروع تصوّري · تقنية مكتبية',
      'nav.exploded': 'تفكيك الطبقات',
      'nav.signal': 'استجابة الصوت',
      'nav.materials': 'الخامات والدقّة',
      'nav.cta': 'طلب معاينة',
      'hero.kicker': 'مشروع تصوّري · هندسة صوتية مكتبية',
      'hero.title': 'الصوت المضبوط يبدأ من دقّة التجميع.',
      'hero.subtitle': 'وحدة صوتية مكتبية أحادية الكتلة مصممة بتسامحات دقيقة بين الألمنيوم المسفوع والنسيج الصوتي وقاعدة العزل — حضور هادئ ومنضبط على سطح المكتب.',
      'hero.ctaPrimary': 'استكشف تفكيك الطبقات',
      'hero.ctaSecondary': 'معاينة الاهتمام التجريبي',
      'exploded.title': 'تفكيك الطبقات: كيف تجتمع الكتلة الواحدة',
      'exploded.lead': 'اسحب شريط التباعد أو اختر نقطة تثبيت لتعاين انفصال الشبكة الأمامية عن هيكل الألمنيوم وقاعدة الارتكاز بمحاذاة ثلاثية الأبعاد.',
      'exploded.layer1': 'الشبكة الصوتية المنسوجة',
      'exploded.layer2': 'جسم الألمنيوم وقرص التحكّم',
      'exploded.layer3': 'قاعدة العزل السفلية',
      'exploded.gapLabel': 'تباعد الطبقات',
      'exploded.sliderLabel': 'نسبة تباعد الطبقات التصوّرية',
      'signal.title': 'استجابة المجال: صوت يتشكّل حسب المسافة',
      'signal.lead': 'بدلاً من أشرطة التردد التقليدية، بدّل بين أنماط الانتشار لتعاين هندسة الضغط الموجي حول الجهاز على المكتب أو في الغرفة.',
      'signal.svgBanner': 'مخطط الانتشار التصوّري · DEMO',
      'materials.title': 'مختبر الخامات: ملمس صلب بدون لمعان مزعج',
      'materials.lead': 'افحص الخامات الثلاث الأساسية المصمّمة للجهاز: الألمنيوم المسفوع، النسيج الصوتي المحبوك، وقاعدة البوليمر العازلة.',
      'closing.title': 'حضور مكتبي هادئ ينسجم مع المكان.',
      'closing.lead': 'كتلة مصمّمة لتستقر بثبات على سطح العمل الحجري أو الخشبي دون أسلاك مزعجة أو إضاءة تشتّت الانتباه.',
      'closing.cta': 'افتح نموذج المعاينة التجريبي',
      'footer.desc': 'هندسة صوتية مكتبية وتجربة منتج تصوّرية',
      'footer.disclaimer': 'تنويه: نَبْر M1 مشروع عرض تصوّري غير تجاري لهندسة الواجهة والمنتج. لا توجد أي قياسات صوتية مخبرية حقيقية أو براءات اختراع أو علامة تجارية فعلية أو حجوزات بيع حقيقية.',
      'modal.title': 'نَبْر M1 — معاينة الاهتمام التجريبي',
      'modal.subtitle': 'نموذج محاكاة واجهة حجز أو استفسار مبدئي غير تجاري.',
      'modal.nameLbl': 'الاسم',
      'modal.emailLbl': 'البريد الإلكتروني',
      'modal.finishLbl': 'الخامة المفضّلة (تصوّري)',
      'modal.opt1': 'ألمنيوم مؤكسد مطفّى (Concept)',
      'modal.opt2': 'تشطيب جرافيت ونسيج صوتي (Concept)',
      'modal.submit': 'معاينة تأكيد التسجيل التجريبي'
    },
    en: {
      'brand.name': 'NABR M1',
      'brand.tag': 'CONCEPT PROJECT · HARDWARE',
      'nav.exploded': 'Exploded Stack',
      'nav.signal': 'Acoustic Field',
      'nav.materials': 'Surface Specimens',
      'nav.cta': 'Request Preview',
      'hero.kicker': 'CONCEPT PROJECT · ACOUSTIC DESK HARDWARE',
      'hero.title': 'Tonal precision starts inside mechanical fit.',
      'hero.subtitle': 'A monolithic near-field desktop audio object separating cleanly across woven textile, bead-blasted alloy, and vibration damping.',
      'hero.ctaPrimary': 'Inspect Exploded Stack',
      'hero.ctaSecondary': 'Preview Allocation Request',
      'exploded.title': 'Exploded Assembly: Three Aligned Datum Layers',
      'exploded.lead': 'Scrub the separation axis or snap between presets to inspect how grille textile, machined enclosure, and isolation dial separate in depth.',
      'exploded.layer1': 'Woven Acoustic Front Grille',
      'exploded.layer2': 'Monoblock Shell & Knurled Dial',
      'exploded.layer3': 'Weighted Isolation Plinth',
      'exploded.gapLabel': 'EXPLODE SPAN',
      'exploded.sliderLabel': 'Exploded assembly separation percentage',
      'signal.title': 'Signal Response: Physical Wave Geometry Over Desk',
      'signal.lead': 'Replace generic equalizer bars with concentric wave propagation contours shaped across near-field focus or open room presence.',
      'signal.svgBanner': 'PHYSICAL FIELD CONTOUR // DEMO',
      'materials.title': 'Surface Specimens: Matte Metals & Tensioned Weave',
      'materials.lead': 'Inspect three tactile enclosure finishes free of glossy plastics or decorative chrome: bead-blasted aluminum, open weave textile, and elastomer base.',
      'closing.title': 'Calm architectural presence anchored to the desk.',
      'closing.lead': 'Engineered as a quiet monolithic acoustic instrument resting solidly on stone or timber without distracting glow or cable clutter.',
      'closing.cta': 'Open Concept Preview Form',
      'footer.desc': 'Editorial near-field desktop audio concept',
      'footer.disclaimer': 'Disclaimer: NABR M1 is a non-commercial portfolio concept exploring industrial product engineering. Zero laboratory dB claims, battery metrics, patents, or real retail reservations are asserted.',
      'modal.title': 'NABR M1 — Concept Preview Request',
      'modal.subtitle': 'Interactive demonstration interface (non-commercial concept study).',
      'modal.nameLbl': 'Name',
      'modal.emailLbl': 'Email Address',
      'modal.finishLbl': 'Conceptual Finish',
      'modal.opt1': 'Bead-Blasted Silver Aluminum (Concept)',
      'modal.opt2': 'Graphite Trim & Acoustic Weave (Concept)',
      'modal.submit': 'Submit Concept Preview'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
    explodePct: 50,
    presetId: 'core',
    signalId: 'near-field',
    materialId: 'aluminum',
    catalog: FALLBACK_CATALOG
  };

  function runHeroAssembly() {
    var root = document.documentElement;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (root.getAttribute('data-capture') === 'stitch' || reduced) {
      root.classList.add('hero-assemble', 'hero-locked', 'intro-done');
      return;
    }
    window.setTimeout(function () { root.classList.add('hero-assemble'); }, 180);
    window.setTimeout(function () { root.classList.add('hero-locked'); }, 650);
    window.setTimeout(function () { root.classList.add('intro-done'); }, 1150);
  }

  function ensureAssemblyTabs() {
    var wrap = document.getElementById('assemblyPresetTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.assemblyPresets.forEach(function (pr) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.presetId = pr.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.tab-btn');
        if (b) {
          var found = state.catalog.assemblyPresets.find(function (p) { return p.id === b.dataset.presetId; });
          if (found) setExplodeFactor(found.pct);
        }
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var pr = state.catalog.assemblyPresets.find(function (p) { return p.id === btn.dataset.presetId; });
      if (!pr) return;
      var active = pr.id === state.presetId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = pr.label[state.lang];
    });
  }

  function setExplodeFactor(val) {
    var pct = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
    state.explodePct = pct;
    var stage = document.getElementById('explodedStage3D');
    var range = document.getElementById('explodeRange');
    var readout = document.getElementById('explodeOffsetVal');

    if (stage) stage.style.setProperty('--explode', (pct / 100).toFixed(2));
    if (range) range.value = String(pct);
    var mm = ((pct / 100) * 18).toFixed(1);
    if (readout) readout.textContent = mm + ' mm ~ DEMO';

    var presetId = pct < 25 ? 'sealed' : (pct < 75 ? 'core' : 'exploded');
    state.presetId = presetId;
    var pr = state.catalog.assemblyPresets.find(function (p) { return p.id === presetId; });
    if (pr) {
      var idxEl = document.getElementById('assemblyIndexTag');
      var titleEl = document.getElementById('assemblyTitle');
      var copyEl = document.getElementById('assemblyCopy');
      var noteEl = document.getElementById('assemblyNote');
      if (idxEl) idxEl.textContent = 'STAGE ' + pr.index + ' // ' + pct + '%';
      if (titleEl) titleEl.textContent = pr.title[state.lang];
      if (copyEl) copyEl.textContent = pr.copy[state.lang];
      if (noteEl) noteEl.textContent = pr.layerNote[state.lang];
    }

    ensureAssemblyTabs();
  }

  function ensureSignalTabs() {
    var wrap = document.getElementById('signalModeTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.acousticModes.forEach(function (md) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.signalId = md.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.tab-btn');
        if (b) selectAcousticMode(b.dataset.signalId);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var md = state.catalog.acousticModes.find(function (m) { return m.id === btn.dataset.signalId; });
      if (!md) return;
      var active = md.id === state.signalId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = md.label[state.lang];
    });
  }

  function swapSlotImage(imgEl, nextSrc, nextAlt) {
    if (!imgEl) return;
    if (imgEl.getAttribute('src') === nextSrc) {
      imgEl.alt = nextAlt;
      return;
    }
    imgEl.classList.add('is-swapping');
    var clearSwap = function () {
      imgEl.classList.remove('is-swapping');
    };
    imgEl.onload = clearSwap;
    imgEl.onerror = clearSwap;
    imgEl.src = nextSrc;
    imgEl.alt = nextAlt;
    if (imgEl.complete) clearSwap();
  }

  function selectAcousticMode(id) {
    var md = state.catalog.acousticModes.find(function (m) { return m.id === id; });
    if (!md) return;
    state.signalId = id;

    var r1 = document.getElementById('waveRing1');
    var r2 = document.getElementById('waveRing2');
    var r3 = document.getElementById('waveRing3');
    var span = document.getElementById('signalSvgSpan');
    var titleEl = document.getElementById('signalTitle');
    var copyEl = document.getElementById('signalCopy');
    var imgEl = document.getElementById('signalSlotImg');

    if (r1 && md.radii) { r1.setAttribute('r', String(md.radii[0])); r1.setAttribute('stroke-width', String(md.strokeWidth)); }
    if (r2 && md.radii) r2.setAttribute('r', String(md.radii[1]));
    if (r3 && md.radii) r3.setAttribute('r', String(md.radii[2]));
    if (span) span.textContent = md.spanTag;
    if (titleEl) titleEl.textContent = md.title[state.lang];
    if (copyEl) copyEl.textContent = md.copy[state.lang];
    swapSlotImage(imgEl, md.slotImage, md.alt[state.lang]);

    ensureSignalTabs();
  }

  function ensureMaterialTabs() {
    var wrap = document.getElementById('materialTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.materials.forEach(function (mt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.materialId = mt.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.tab-btn');
        if (b) selectMaterial(b.dataset.materialId);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var mt = state.catalog.materials.find(function (m) { return m.id === btn.dataset.materialId; });
      if (!mt) return;
      var active = mt.id === state.materialId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = mt.label[state.lang];
    });
  }

  function selectMaterial(id) {
    var mt = state.catalog.materials.find(function (m) { return m.id === id; });
    if (!mt) return;
    state.materialId = id;

    var img = document.getElementById('materialSlotImg');
    var code = document.getElementById('materialSpecCode');
    var title = document.getElementById('materialTitle');
    var copy = document.getElementById('materialCopy');

    swapSlotImage(img, mt.slotImage, mt.alt[state.lang]);
    if (code) code.textContent = mt.code;
    if (title) title.textContent = mt.title[state.lang];
    if (copy) copy.textContent = mt.copy[state.lang];

    ensureMaterialTabs();
  }

  function updateAria(lang) {
    var brandLink = document.querySelector('.brand-mark-link');
    var langBtn = document.getElementById('langToggle');
    var closeBtn = document.getElementById('modalCloseBtn');
    var nav = document.querySelector('.desktop-links');
    var explodedTabs = document.getElementById('assemblyPresetTabs');
    var signalTabs = document.getElementById('signalModeTabs');
    var matTabs = document.getElementById('materialTabs');
    var waveSvg = document.querySelector('.acoustic-svg');
    if (brandLink) brandLink.setAttribute('aria-label', lang === 'ar' ? 'نَبْر' : 'NABR');
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (closeBtn) closeBtn.setAttribute('aria-label', lang === 'ar' ? 'إغلاق' : 'Close dialog');
    if (nav) nav.setAttribute('aria-label', lang === 'ar' ? 'أقسام الجهاز' : 'Hardware Sections');
    if (explodedTabs) explodedTabs.setAttribute('aria-label', lang === 'ar' ? 'حالات تفكيك الجهاز' : 'Hardware Assembly States');
    if (signalTabs) signalTabs.setAttribute('aria-label', lang === 'ar' ? 'أنماط الانتشار الصوتي' : 'Acoustic Dispersion Modes');
    if (matTabs) matTabs.setAttribute('aria-label', lang === 'ar' ? 'خامات الجهاز' : 'Material Specimens');
    if (waveSvg) waveSvg.setAttribute('aria-label', lang === 'ar' ? 'تمثيل هندسي للمجال الصوتي التصوّري' : 'Conceptual acoustic field contour diagram');
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('nabr_tech_lang', state.lang); } catch (e) {}

    document.title = state.lang === 'ar'
      ? 'نَبْر M1 — هندسة صوتية مكتبية | مشروع تصوّري'
      : 'NABR M1 — Acoustic Desk Monitor | Concept Project';

    var toggleLbl = document.getElementById('langToggleLabel');
    if (toggleLbl) toggleLbl.textContent = state.lang === 'ar' ? 'EN' : 'AR';

    var dict = STRINGS[state.lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    document.querySelectorAll('[data-alt-ar]').forEach(function (img) {
      img.alt = state.lang === 'ar' ? img.getAttribute('data-alt-ar') : img.getAttribute('data-alt-en');
    });

    var nameInput = document.getElementById('guestName');
    if (nameInput) {
      nameInput.placeholder = state.lang === 'ar'
        ? nameInput.getAttribute('data-placeholder-ar')
        : nameInput.getAttribute('data-placeholder-en');
    }

    var sigBanner = document.getElementById('signalSvgBanner');
    var sigSpan = document.getElementById('signalSvgSpan');
    if (sigBanner) {
      sigBanner.textContent = dict['signal.svgBanner'];
      sigBanner.setAttribute('x', state.lang === 'ar' ? '436' : '24');
      sigBanner.setAttribute('text-anchor', state.lang === 'ar' ? 'end' : 'start');
    }
    if (sigSpan) {
      sigSpan.setAttribute('x', state.lang === 'ar' ? '24' : '436');
      sigSpan.setAttribute('text-anchor', state.lang === 'ar' ? 'start' : 'end');
    }

    updateAria(state.lang);
    setExplodeFactor(state.explodePct);
    selectAcousticMode(state.signalId);
    selectMaterial(state.materialId);
  }

  function setupModal() {
    var modal = document.getElementById('reserveModal');
    var form = document.getElementById('reserveForm');
    var feedback = document.getElementById('modalFeedback');
    var nameInput = document.getElementById('guestName');
    var emailInput = document.getElementById('guestEmail');
    var lastOpener = null;
    var savedHtmlOv = '';
    var savedBodyOv = '';

    function lockScroll() {
      savedHtmlOv = document.documentElement.style.overflow;
      savedBodyOv = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    function unlockScroll() {
      document.documentElement.style.overflow = savedHtmlOv;
      document.body.style.overflow = savedBodyOv;
    }

    function trapFocus(e) {
      if (e.key !== 'Tab' || !modal || !modal.classList.contains('is-open')) return;
      var nodes = Array.prototype.slice.call(
        modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function openModal(opener) {
      if (!modal) return;
      lastOpener = opener || null;
      lockScroll();
      if (feedback) { feedback.hidden = true; feedback.textContent = ''; feedback.classList.remove('is-error'); }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (nameInput) {
        nameInput.focus();
        window.requestAnimationFrame(function () { nameInput.focus(); });
      }
    }

    function closeModal() {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      unlockScroll();
      if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus();
    }

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open-modal="reserveModal"]');
      if (opener) {
        e.preventDefault();
        openModal(opener);
        return;
      }
      if (e.target.closest('[data-close-modal]')) {
        e.preventDefault();
        closeModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'Tab') trapFocus(e);
    });

    if (form && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nVal = nameInput ? nameInput.value.trim() : '';
        var eVal = emailInput ? emailInput.value.trim() : '';
        var eValid = eVal && (!emailInput || emailInput.checkValidity());
        if (nameInput) {
          if (nVal) nameInput.removeAttribute('aria-invalid');
          else nameInput.setAttribute('aria-invalid', 'true');
        }
        if (emailInput) {
          if (eValid) emailInput.removeAttribute('aria-invalid');
          else emailInput.setAttribute('aria-invalid', 'true');
        }
        if (!nVal || !eValid) {
          feedback.removeAttribute('hidden');
          feedback.classList.add('is-error');
          feedback.textContent = state.lang === 'ar'
            ? 'يرجى إدخال الاسم وبريد إلكتروني صحيح لمعاينة النموذج التجريبي.'
            : 'Please enter a valid name and email address to preview confirmation.';
          return;
        }
        feedback.removeAttribute('hidden');
        feedback.classList.remove('is-error');
        feedback.textContent = state.lang === 'ar'
          ? 'تم تسجيل طلب المعاينة التجريبي باسم ' + nVal + ' (عرض مفاهيمي غير تجاري).'
          : 'Concept preview request recorded for ' + nVal + ' (non-commercial demo).';
        form.reset();
      });
    }
  }

  function setupInteractions() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    document.querySelectorAll('[role="tablist"]').forEach(function (tablist) {
      tablist.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
        var idx = tabs.indexOf(document.activeElement);
        if (idx === -1 || !tabs.length) return;
        var isRtl = document.documentElement.dir === 'rtl';
        var step = (e.key === 'ArrowRight') ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
        var next = tabs[(idx + step + tabs.length) % tabs.length];
        if (next) {
          e.preventDefault();
          next.focus();
          next.click();
        }
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = anchor.getAttribute('href').slice(1);
        if (!id) return;
        var el = document.getElementById(id);
        if (!el) return;
        e.preventDefault();
        if (window.history && window.history.replaceState) window.history.replaceState(null, '', '#' + id);
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    });

    var range = document.getElementById('explodeRange');
    if (range) {
      range.addEventListener('input', function (e) {
        setExplodeFactor(e.target.value);
      });
    }

    var stage = document.getElementById('explodedStage3D');
    if (stage && fine && !reduced) {
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        var tx = (((e.clientY - r.top) / r.height) - 0.5) * -5;
        var ty = (((e.clientX - r.left) / r.width) - 0.5) * 6;
        stage.style.setProperty('--tilt-x', tx.toFixed(2) + 'deg');
        stage.style.setProperty('--tilt-y', ty.toFixed(2) + 'deg');
      }, { passive: true });
      stage.addEventListener('pointerleave', function () {
        stage.style.setProperty('--tilt-x', '0deg');
        stage.style.setProperty('--tilt-y', '0deg');
      });
    }

    var bar = document.getElementById('datumProgressBar');
    var ticking = false;
    var onScroll = function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.max(0, Math.min(1, y / maxY));
      if (bar) bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  function init() {
    runHeroAssembly();
    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ar' ? 'en' : 'ar');
      });
    }
    applyLanguage(state.lang);
    setupModal();
    setupInteractions();

    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('./data/catalog.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (data && Array.isArray(data.assemblyPresets) && Array.isArray(data.acousticModes) && Array.isArray(data.materials)) {
            state.catalog = data;
            setExplodeFactor(state.explodePct);
            selectAcousticMode(state.signalId);
            selectMaterial(state.materialId);
          }
        })
        .catch(function () {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
