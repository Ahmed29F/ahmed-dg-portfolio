(function () {
  'use strict';

  var FALLBACK_CATALOG = {
    chapters: [
      {
        id: 'top',
        index: '01',
        angle: 35,
        theme: 'top',
        phase: { ar: 'النوتات العليا — وميض الافتتاحية', en: 'TOP CHAPTER — FIRST RADIANCE' },
        title: { ar: 'البرغموت الأبيض والزعفران المضيء', en: 'White Bergamot, Saffron Thread & Pink Pepper' },
        poetic: {
          ar: 'انفتاحٌ صافٍ يشبه ملامسة الضوء البارد لحواف الزجاج؛ انتعاشٌ جاف يتهيّأ فيه الفلفل الوردي مع خيوط الزعفران.',
          en: 'An unhurried crystalline opening where dry pink peppercorn and sunlit bergamot meet saffron thread along translucent glass.'
        },
        accordTags: {
          ar: ['برغموت أبيض (تصوّري)', 'زعفران جاف (تصوّري)', 'فلفل وردي (تصوّري)'],
          en: ['White Bergamot (Concept)', 'Dry Saffron Thread (Concept)', 'Pink Peppercorn (Concept)']
        },
        density: { ar: 'شفافية عليا · انكسار خفيف', en: 'UPPER TRANSPARENCY · LOW REFRACTION' },
        wavePath: 'M 20 130 Q 115 35, 220 95 T 440 85'
      },
      {
        id: 'heart',
        index: '02',
        angle: 95,
        theme: 'heart',
        phase: { ar: 'القلب العطري — دفء التكوين', en: 'HEART CHAPTER — WARM CORE' },
        title: { ar: 'بتلات الورد وضباب اللبان والأرز', en: 'Rose Petal Accord, Pale Olibanum & Cedar' },
        poetic: {
          ar: 'في منتصف الأثر يتكاثف الضوء داخل السائل العنبري؛ يمتزج الورد الخفيف بصفاء اللبان وخشب الأرز الممسوح.',
          en: 'As refraction deepens through amber liquid, a dry rose accord settles beside pale olibanum mist and pale cedarwood.'
        },
        accordTags: {
          ar: ['نوتة الورد (تصوّري)', 'لبان فاتح (تصوّري)', 'خشب الأرز (تصوّري)'],
          en: ['Rose Accord (Concept)', 'Olibanum Mist (Concept)', 'Pale Cedarwood (Concept)']
        },
        density: { ar: 'تشبّع وسطي · دفء متوازن', en: 'MID-DEPTH EQUILIBRIUM · AMBER CORE' },
        wavePath: 'M 20 150 C 110 140, 145 45, 240 60 C 335 75, 370 110, 440 50'
      },
      {
        id: 'base',
        index: '03',
        angle: 155,
        theme: 'base',
        phase: { ar: 'القاعدة — سكون الأثر العميق', en: 'BASE CHAPTER — DEEP SILLAGE' },
        title: { ar: 'راتنج العنبر والعود والمسك المعدني', en: 'Smoked Amber Resin, Oud Accord & Mineral Musk' },
        poetic: {
          ar: 'الطبقة الهادئة التي تستقر في الظل البرقوقي؛ دفء الراتنج والعود المتزن يترك انطباعاً مخملياً لا يزاحم الحواس.',
          en: 'A quiet nocturnal anchor in deep plum shadow where smoked amber resin and an oud accord rest upon soft mineral musk.'
        },
        accordTags: {
          ar: ['عنبر مدخّن (تصوّري)', 'أكورد العود (تصوّري)', 'مسك معدني (تصوّري)'],
          en: ['Smoked Amber Resin (Concept)', 'Oud Accord (Concept)', 'Mineral Musk (Concept)']
        },
        density: { ar: 'عمق قاعدي · استقرار دافئ', en: 'DEEP RESONANCE · NOCTURNAL PLUM' },
        wavePath: 'M 20 175 C 95 170, 165 130, 250 118 C 335 106, 390 124, 440 132'
      }
    ],
    macroGallery: [
      {
        id: 'macro-glass',
        code: 'PLATE // 01',
        image: './assets/images/glass-macro.webp',
        title: { ar: 'سماكة الزجاج المضلّع', en: 'Fluted Smoked Crystal Wall' },
        caption: {
          ar: 'حواف زجاجية مصقولة تحبس الضوء العنبري وتكسر الظلال البرقوقية عبر جدار القنينة الثقيل.',
          en: 'Thick beveled crystal flutes catch warm amber luminescence across smoked edges.'
        },
        alt: { ar: 'تفصيل ماكرو لحواف زجاج العطر المضلّع وانكسار السائل العنبري', en: 'Macro view of fluted amber crystal bottle glass and light refraction' }
      },
      {
        id: 'macro-cap',
        code: 'PLATE // 02',
        image: './assets/images/cap-detail.webp',
        title: { ar: 'غطاء الحجر الطبيعي والنحاس المؤكسد', en: 'Bone Stone Cap & Oxidized Brass' },
        caption: {
          ar: 'تلاقي ملمس الترافرتين العاجي غير المصقول مع طوق نحاسي دافئ بفرشاة خطية دقيقة.',
          en: 'Porous cream travertine crowns a finely brushed oxidized brass collar.'
        },
        alt: { ar: 'تفصيل ماكرو لغطاء الحجر العاجي وطوق النحاس المؤكسد', en: 'Macro study of travertine stone bottle cap and brushed brass collar' }
      },
      {
        id: 'macro-refraction',
        code: 'PLATE // 03',
        image: './assets/images/refraction-study.webp',
        title: { ar: 'تشتّت الضوء عبر السائل', en: 'Optical Caustic Projection' },
        caption: {
          ar: 'انكسار شعاع ضوئي جانبي يرسُم هالة دافئة على سطح الحجر الجيري حول قاعدة الزجاجة.',
          en: 'Low-angle studio beam projecting sculpted amber caustics onto honed stone.'
        },
        alt: { ar: 'دراسة انكسار الضوء الذهبي حول قاعدة زجاجة العطر على الحجر', en: 'Optical caustic light study casting golden refraction patterns around glass bottle' }
      }
    ],
    studies: [
      {
        id: 'suhad-01',
        code: 'SUHAD 01',
        name: { ar: 'سُهاد — أثر الضوء', en: 'SUHAD I — Sillage of Light' },
        family: { ar: 'عنبر خشبي مضيء (تركيبة تصوّرية)', en: 'Luminous Woody Amber (Concept Study)' },
        image: './assets/images/atmosphere-composition.webp',
        alt: { ar: 'قنينة سُهاد الأولى في ضوء مائل داخل ركن حجري برقوقي', en: 'SUHAD bottle resting in angled golden shaft against plum shadow' },
        notes: {
          ar: 'التكوين العطري الرئيسي: برغموت أبيض، بتلات ورد جافة، وعنبر مدخّن مستقر.',
          en: 'Primary conceptual composition: crisp white bergamot, dry rose petal accord, and calm smoked amber.'
        },
        accords: { woody: 78, floral: 46, resinous: 88 }
      },
      {
        id: 'suhad-02',
        code: 'SUHAD 02',
        name: { ar: 'سُهاد — ظِلّ الرقّ', en: 'SUHAD II — Vellum Shade' },
        family: { ar: 'لبان وزهور هادئة (تركيبة تصوّرية)', en: 'Olibanum & Soft Iris (Concept Study)' },
        image: './assets/images/ingredient-still-life.webp',
        alt: { ar: 'تكوين حسي لمكونات العطر التصورية من راتنج وبتلات على حجر عاجي', en: 'Overhead still life of resin tears, saffron threads, and rose petals on limestone' },
        notes: {
          ar: 'دراسة نهارية أخفّ توازن بين خيوط الزعفران واللبان الفاتح وخشب الأرز الأبيض.',
          en: 'A quieter daylight balance weaving saffron threads, pale olibanum, and pale cedarwood.'
        },
        accords: { woody: 62, floral: 74, resinous: 64 }
      },
      {
        id: 'suhad-03',
        code: 'SUHAD 03',
        name: { ar: 'سُهاد — سكون الحجر', en: 'SUHAD III — Stone Stillness' },
        family: { ar: 'عود راتنجي ومسك معدني (تركيبة تصوّرية)', en: 'Resinous Wood & Mineral (Concept Study)' },
        image: './assets/images/hero-bottle.webp',
        alt: { ar: 'قنينة سُهاد الكريستالية فوق حجر داكن تحت شعاع ذهبي مائل', en: 'SUHAD crystal amber vessel perched on sculpted limestone under golden beam' },
        notes: {
          ar: 'قراءة مسائية مركّزة على أكورد العود الجاف والمسك المعدني الدافئ بدون ثقل دخاني.',
          en: 'Restrained evening nuance centered on dry oud accord and warm mineral skin musk without heavy smoke.'
        },
        accords: { woody: 92, floral: 28, resinous: 84 }
      }
    ]
  };

  var STRINGS = {
    ar: {
      'brand.name': 'سُهاد',
      'brand.tag': 'مشروع تصوّري · دار عطور',
      'nav.indexBtn': 'الفهرس العطري',
      'nav.close': 'إغلاق',
      'nav.hero': 'عتبة الضوء والزجاج',
      'nav.olfactory': 'تدرّج الرائحة والانكسار',
      'nav.macro': 'تفاصيل القنينة والحجر',
      'nav.statement': 'فكرة الدار والتركيبات',
      'nav.discover': 'اكتشف الرائحة',
      'hero.kicker': 'مشروع تصوّري · العطر بصفته ضوءاً وأثراً',
      'hero.title': 'الضوء يعبر الزجاج قبل أن يبدأ العطر.',
      'hero.subtitle': 'دراسة حسّية في سكون الظل البرقوقي ودفء الحجر الجيري؛ تتبدّل درجات النغمات فيه مثل حركة شعاعٍ يعبر قارورة من الزجاج المدخّن.',
      'hero.ctaPrimary': 'تتبّع تدرّج النغمات',
      'hero.ctaSecondary': 'اكتشف الرائحة',
      'olfactory.title': 'رحلة العطر عبر تبدّل الضوء والحرارة',
      'olfactory.lead': 'حرّك زاوية انكسار الضوء أو انتقل بين الفصول الثلاثة لترى كيف يتغيّر مناخ الصفحة ونغمة التركيبة التصوّرية من إشراقة الافتتاحية إلى سكون القاعدة.',
      'olfactory.angleLabel': 'زاوية الضوء',
      'olfactory.waveBanner': 'موجة الانتشار العطري · عرض تصوّري',
      'olfactory.sliderLabel': 'زاوية انكسار الضوء البصري',
      'macro.title': 'الحِرفة في سماكة الزجاج ومساحات الحجر',
      'macro.lead': 'قراءة قريبة لتفاصيل القنينة التصوّرية: انكسار الحافة المضلّعة، مسام الترافرتين غير اللامع، وهالة الضوء الساقطة على السطح.',
      'statement.quote': '«دارُ سُهاد لا تصوغ عطراً يسبق حضورك، بل أثراً هادئاً يبقى بعد انطفاء الكلام.»',
      'statement.body': 'هذا المفهوم التصوّري يختبر التقاء الهندسة المعاصرة بالحس العربي الهادئ: قنينة واحدة بهوية مادية صافية، مع ثلاث دراسات تكوينية افتراضية تستكشف توازن الخشب والزهر والراتنج.',
      'statement.barWoody': 'الطابع الخشبي (تصوّري)',
      'statement.barFloral': 'البُعد الزهري (تصوّري)',
      'statement.barResinous': 'الراتنج والعنبر (تصوّري)',
      'discover.title': 'حين يصبح الصمت مساحةً للأثر.',
      'discover.lead': 'جرّب نموذج الدعوة التصوّرية لاستكشاف عينة «سُهاد» واستعراض تدرّج النغمات في الهدوء.',
      'discover.cta': 'اكتشف الرائحة',
      'footer.desc': 'عرض رقمي مفاهيمي لدار عطور عربية معاصرة',
      'footer.conceptNote': 'مشروع تصوّري غير تجاري',
      'footer.provenance': 'النوتات العطرية والدراسات الثلاث وقراءات التوازن المعروضة هي مفاهيم فنية متخيّلة ضمن مشروع العرض التصوّري، ولا تمثل علامة تجارية قائمة أو ادعاءات مخبرية حقيقية.',
      'modal.title': 'اكتشف الرائحة — دعوة معاينة تصوّرية',
      'modal.subtitle': 'نموذج تجريبي تفاعلي لتوثيق تجربة اختيار النغمة العطرية.',
      'modal.nameLabel': 'الاسم',
      'modal.emailLabel': 'البريد الإلكتروني',
      'modal.studyLabel': 'الدراسة التصوّرية المفضلة',
      'modal.opt1': 'SUHAD 01 — أثر الضوء (التركيبة الرئيسية)',
      'modal.opt2': 'SUHAD 02 — ظِلّ الرقّ (دراسة نهارية)',
      'modal.opt3': 'SUHAD 03 — سكون الحجر (دراسة مسائية)',
      'modal.submit': 'تسجيل الاهتمام التجريبي'
    },
    en: {
      'brand.name': 'SUHAD',
      'brand.tag': 'CONCEPT PROJECT · PERFUMERY',
      'nav.indexBtn': 'Olfactory Index',
      'nav.close': 'Close',
      'nav.hero': 'Refractive Threshold',
      'nav.olfactory': 'Scent Chapters & Optics',
      'nav.macro': 'Vessel & Stone Macro',
      'nav.statement': 'Concept & Accord Studies',
      'nav.discover': 'Discover the Scent',
      'hero.kicker': 'CONCEPT PROJECT · SCENT AS LIGHT & SILLAGE',
      'hero.title': 'Light moves through glass before scent unfolds.',
      'hero.subtitle': 'An editorial study resting between deep plum shadow and warm bone limestone—evolving across temperature like a slow ray refracting through amber crystal.',
      'hero.ctaPrimary': 'Explore Olfactory Chapters',
      'hero.ctaSecondary': 'Discover the Scent',
      'olfactory.title': 'Notes Unfolding Through Temperature & Glass',
      'olfactory.lead': 'Shift the optical light angle or move across the three conceptual chapters to experience atmosphere, density, and accord character deepen.',
      'olfactory.angleLabel': 'LIGHT ANGLE',
      'olfactory.waveBanner': 'OPTICAL SILLAGE WAVE // CONCEPT',
      'olfactory.sliderLabel': 'Optical Light Refraction Angle',
      'macro.title': 'Crafted Thickness in Crystal, Brass & Stone',
      'macro.lead': 'Unrushed architectural crops across fluted smoked glass, porous bone travertine, and grazing amber caustic projections.',
      'statement.quote': '“Suhad does not compose a scent to enter ahead of you, only a quiet trace lingering after words soften.”',
      'statement.body': 'This non-commercial concept pairs contemporary architectural clarity with Arabic restraint: a single sculptural vessel accompanied by three fictional accord studies.',
      'statement.barWoody': 'Woody Resonance (Concept)',
      'statement.barFloral': 'Floral Lift (Concept)',
      'statement.barResinous': 'Amber & Resin (Concept)',
      'discover.title': 'Where stillness becomes the room for sillage.',
      'discover.lead': 'Preview the conceptual scent discovery invitation for the SUHAD glass flacon and its fictional note studies.',
      'discover.cta': 'Discover the Scent',
      'footer.desc': 'Editorial digital concept for a contemporary Arabic fragrance house',
      'footer.conceptNote': 'Non-commercial concept project',
      'footer.provenance': 'Fragrance notes, accord ratios, and three studies shown are fictional artistic concepts created strictly for this portfolio demonstration, not a live house or lab claims.',
      'modal.title': 'Discover the Scent — Concept Invitation',
      'modal.subtitle': 'Interactive prototype demonstrating a calm sample preview request.',
      'modal.nameLabel': 'Name',
      'modal.emailLabel': 'Email Address',
      'modal.studyLabel': 'Conceptual Accord Study',
      'modal.opt1': 'SUHAD 01 — Sillage of Light (Hero Study)',
      'modal.opt2': 'SUHAD 02 — Vellum Shade (Daylight Study)',
      'modal.opt3': 'SUHAD 03 — Stone Stillness (Evening Study)',
      'modal.submit': 'Submit Concept Request'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
    activeChapterId: 'top',
    angle: 35,
    userScrubbed: false,
    activeStudyId: 'suhad-01',
    catalog: FALLBACK_CATALOG
  };

  var waveRafId = 0;

  function runIntroSequence() {
    var root = document.documentElement;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (root.getAttribute('data-capture') === 'stitch' || reduced) {
      root.classList.add('hero-lit', 'hero-title-in', 'intro-done');
      return;
    }
    window.setTimeout(function () { root.classList.add('hero-lit'); }, 600);
    window.setTimeout(function () { root.classList.add('hero-title-in'); }, 1500);
    window.setTimeout(function () { root.classList.add('intro-done'); }, 2200);
  }

  function updateOpticalSvg(deg, modulateWave) {
    var clamped = Math.max(15, Math.min(175, parseInt(deg, 10) || 35));
    var rangeEl = document.getElementById('refractionRange');
    var angleLabel = document.getElementById('refractionAngleVal');
    var ray = document.getElementById('refractRay');
    var ring1 = document.getElementById('auraRing1');
    var ring2 = document.getElementById('auraRing2');
    var ring3 = document.getElementById('auraRing3');
    var caustic = document.getElementById('causticSpot');
    var wavePath = document.getElementById('scentWavePath');

    if (rangeEl) rangeEl.value = String(clamped);
    if (angleLabel) angleLabel.textContent = clamped + '°';

    var norm = (clamped - 15) / 160;
    if (ray) {
      var x2 = 90 + norm * 300;
      ray.setAttribute('x1', (60 + norm * 90).toFixed(1));
      ray.setAttribute('x2', x2.toFixed(1));
    }
    if (caustic) caustic.setAttribute('cx', (25 + norm * 48).toFixed(1) + '%');
    if (ring1) ring1.setAttribute('r', (38 + norm * 16).toFixed(1));
    if (ring2) ring2.setAttribute('r', (70 + norm * 24).toFixed(1));
    if (ring3) ring3.setAttribute('r', (100 + norm * 30).toFixed(1));

    if (modulateWave && wavePath) {
      var yMid = 135 - Math.sin(norm * Math.PI) * 72 + (norm - 0.5) * 44;
      var yEnd = 78 + (1 - norm) * 68;
      var yCtrl = Math.max(24, Math.min(220, 42 + norm * 150));
      wavePath.setAttribute(
        'd',
        'M 20 ' + (120 + (norm - 0.5) * 32).toFixed(1) +
        ' Q 130 ' + yCtrl.toFixed(1) +
        ', 235 ' + yMid.toFixed(1) +
        ' T 440 ' + yEnd.toFixed(1)
      );
    }
  }

  function applyRefractionAngle(deg, animateWave) {
    var clamped = Math.max(15, Math.min(175, parseInt(deg, 10) || 35));
    state.angle = clamped;
    if (animateWave) state.userScrubbed = true;

    updateOpticalSvg(clamped, !!animateWave);

    var targetChapter = clamped < 70 ? 'top' : (clamped < 128 ? 'heart' : 'base');
    if (targetChapter !== state.activeChapterId) {
      selectChapter(targetChapter, false);
    }
  }

  function animateWavePath(pathEl, dStr, reduced) {
    if (!pathEl) return;
    pathEl.setAttribute('d', dStr);
    if (reduced || typeof pathEl.getTotalLength !== 'function') {
      pathEl.style.strokeDasharray = '';
      pathEl.style.strokeDashoffset = '0';
      return;
    }
    if (waveRafId) window.cancelAnimationFrame(waveRafId);
    var len = Math.ceil(pathEl.getTotalLength());
    pathEl.style.strokeDasharray = len + ' ' + len;
    pathEl.style.strokeDashoffset = String(len);
    var start = performance.now();
    var duration = 420;
    var step = function (now) {
      var t = Math.max(0, Math.min(1, (now - start) / duration));
      var ease = 1 - Math.pow(1 - t, 3);
      pathEl.style.strokeDashoffset = Math.max(0, len * (1 - ease)).toFixed(1);
      if (t < 1) {
        waveRafId = window.requestAnimationFrame(step);
      } else {
        pathEl.style.strokeDasharray = '';
        pathEl.style.strokeDashoffset = '0';
      }
    };
    waveRafId = window.requestAnimationFrame(step);
  }

  function ensureChapterTabs() {
    var wrap = document.getElementById('chapterTabs');
    if (!wrap) return;

    if (wrap.children.length === 0) {
      state.catalog.chapters.forEach(function (ch) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chapter-tab';
        btn.setAttribute('role', 'tab');
        btn.dataset.chapterId = ch.id;
        wrap.appendChild(btn);
      });

      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.chapter-tab');
        if (btn) selectChapter(btn.dataset.chapterId, true);
      });
    }

    Array.prototype.forEach.call(wrap.children, function (btn) {
      var ch = state.catalog.chapters.find(function (c) { return c.id === btn.dataset.chapterId; });
      if (!ch) return;
      var active = ch.id === state.activeChapterId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (state.lang === 'ar') {
        btn.textContent = ch.id === 'top' ? '01 الافتتاحية' : (ch.id === 'heart' ? '02 القلب' : '03 الأثر');
      } else {
        btn.textContent = ch.id === 'top' ? '01 TOP' : (ch.id === 'heart' ? '02 HEART' : '03 BASE');
      }
    });
  }

  function selectChapter(chapterId, syncAngle) {
    var ch = state.catalog.chapters.find(function (c) { return c.id === chapterId; });
    if (!ch) return;
    var changed = state.activeChapterId !== chapterId;
    state.activeChapterId = chapterId;

    var sec = document.getElementById('act-olfactory');
    if (sec) sec.setAttribute('data-theme', ch.theme);

    var phaseEl = document.getElementById('chapterPhase');
    var idxEl = document.getElementById('chapterIndex');
    var titleEl = document.getElementById('chapterTitle');
    var poeticEl = document.getElementById('chapterPoetic');
    var densityEl = document.getElementById('chapterDensity');
    var waveCodeEl = document.getElementById('waveChapterCode');
    var pillsEl = document.getElementById('accordPills');
    var wavePath = document.getElementById('scentWavePath');

    var chLabel = state.lang === 'ar' ? ('الفصل ' + ch.index) : ('CHAPTER ' + ch.index);
    if (phaseEl) phaseEl.textContent = ch.phase[state.lang];
    if (idxEl) idxEl.textContent = chLabel;
    if (titleEl) titleEl.textContent = ch.title[state.lang];
    if (poeticEl) poeticEl.textContent = ch.poetic[state.lang];
    if (densityEl) densityEl.textContent = ch.density[state.lang];
    if (waveCodeEl) waveCodeEl.textContent = chLabel;

    if (pillsEl) {
      pillsEl.innerHTML = '';
      ch.accordTags[state.lang].forEach(function (label) {
        var span = document.createElement('span');
        span.className = 'accord-pill';
        span.textContent = label;
        pillsEl.appendChild(span);
      });
    }

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (wavePath && (changed || !wavePath.getAttribute('d'))) {
      animateWavePath(wavePath, ch.wavePath, reduced || !changed);
    }

    if (syncAngle) {
      state.userScrubbed = false;
      state.angle = ch.angle;
      updateOpticalSvg(ch.angle, false);
    }

    ensureChapterTabs();
  }

  function renderMacroTriptych() {
    var wrap = document.getElementById('macroTriptych');
    if (!wrap) return;
    wrap.innerHTML = '';

    state.catalog.macroGallery.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'macro-plate';

      var media = document.createElement('div');
      media.className = 'macro-media';
      var img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt[state.lang];
      img.width = 1200;
      img.height = 900;
      media.appendChild(img);

      var body = document.createElement('div');
      body.className = 'macro-body';
      var code = document.createElement('span');
      code.className = 'macro-code bidi-ltr';
      code.textContent = item.code;
      var title = document.createElement('h3');
      title.className = 'macro-title';
      title.textContent = item.title[state.lang];
      var cap = document.createElement('p');
      cap.className = 'macro-caption';
      cap.textContent = item.caption[state.lang];

      body.appendChild(code);
      body.appendChild(title);
      body.appendChild(cap);
      card.appendChild(media);
      card.appendChild(body);
      wrap.appendChild(card);
    });
  }

  function ensureStudiesBuilt() {
    var wrap = document.getElementById('studySelector');
    if (!wrap) return;

    if (wrap.children.length === 0) {
      state.catalog.studies.forEach(function (st) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'study-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.studyId = st.id;
        wrap.appendChild(btn);
      });

      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.study-btn');
        if (btn) selectStudy(btn.dataset.studyId);
      });
    }

    Array.prototype.forEach.call(wrap.children, function (btn) {
      var st = state.catalog.studies.find(function (s) { return s.id === btn.dataset.studyId; });
      if (!st) return;
      var active = st.id === state.activeStudyId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = st.code;
    });
  }

  function selectStudy(studyId) {
    var st = state.catalog.studies.find(function (s) { return s.id === studyId; });
    if (!st) return;
    state.activeStudyId = studyId;

    var nameEl = document.getElementById('studyName');
    var codeEl = document.getElementById('studyCode');
    var famEl = document.getElementById('studyFamily');
    var notesEl = document.getElementById('studyNotes');
    var imgEl = document.getElementById('studyImage');

    var wBar = document.getElementById('woodyBar');
    var fBar = document.getElementById('floralBar');
    var rBar = document.getElementById('resinousBar');
    var wPct = document.getElementById('woodyPct');
    var fPct = document.getElementById('floralPct');
    var rPct = document.getElementById('resinousPct');

    if (nameEl) nameEl.textContent = st.name[state.lang];
    if (codeEl) codeEl.textContent = st.code;
    if (famEl) famEl.textContent = st.family[state.lang];
    if (notesEl) notesEl.textContent = st.notes[state.lang];
    if (imgEl) {
      imgEl.src = st.image;
      imgEl.alt = st.alt[state.lang];
    }

    if (wBar) wBar.style.transform = 'scaleX(' + (st.accords.woody / 100).toFixed(2) + ')';
    if (fBar) fBar.style.transform = 'scaleX(' + (st.accords.floral / 100).toFixed(2) + ')';
    if (rBar) rBar.style.transform = 'scaleX(' + (st.accords.resinous / 100).toFixed(2) + ')';
    if (wPct) wPct.textContent = st.accords.woody + '%';
    if (fPct) fPct.textContent = st.accords.floral + '%';
    if (rPct) rPct.textContent = st.accords.resinous + '%';

    ensureStudiesBuilt();
  }

  function updateAria(lang) {
    var wordmark = document.querySelector('.nav-wordmark');
    var langBtn = document.getElementById('langToggle');
    var idxOpen = document.getElementById('indexOpenBtn');
    var idxClose = document.getElementById('indexCloseBtn');
    var idxDialog = document.querySelector('#indexOverlay .index-panel');
    var idxNav = document.querySelector('.index-links');
    var modalClose = document.querySelector('#scentModal .modal-close');

    if (wordmark) wordmark.setAttribute('aria-label', lang === 'ar' ? 'سُهاد' : 'SUHAD');
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (idxOpen) idxOpen.setAttribute('aria-label', lang === 'ar' ? 'فهرس الفصول العطرية' : 'Open Olfactory Index');
    if (idxClose) idxClose.setAttribute('aria-label', lang === 'ar' ? 'إغلاق الفهرس' : 'Close index');
    if (idxDialog) idxDialog.setAttribute('aria-label', lang === 'ar' ? 'فهرس التجربة الحسية' : 'Olfactory Index Menu');
    if (idxNav) idxNav.setAttribute('aria-label', lang === 'ar' ? 'أقسام التجربة' : 'Experience Chapters');
    if (modalClose) modalClose.setAttribute('aria-label', lang === 'ar' ? 'إغلاق النافذة' : 'Close dialog');
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('suhad_fragrance_lang', state.lang); } catch (e) {}

    document.title = state.lang === 'ar'
      ? 'سُهاد — دار عطور عربية معاصرة | مشروع تصوّري'
      : 'SUHAD — Contemporary Arabic Fragrance House | Concept Project';

    var toggleLabel = document.getElementById('langToggleLabel');
    if (toggleLabel) toggleLabel.textContent = state.lang === 'ar' ? 'EN' : 'AR';

    var dict = STRINGS[state.lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    var waveBanner = document.getElementById('waveBannerText');
    if (waveBanner && dict['olfactory.waveBanner']) {
      waveBanner.textContent = dict['olfactory.waveBanner'];
      waveBanner.setAttribute('x', state.lang === 'ar' ? '440' : '20');
      waveBanner.setAttribute('text-anchor', state.lang === 'ar' ? 'end' : 'start');
    }
    var waveChapterCode = document.getElementById('waveChapterCode');
    if (waveChapterCode) {
      waveChapterCode.setAttribute('x', state.lang === 'ar' ? '20' : '440');
      waveChapterCode.setAttribute('text-anchor', state.lang === 'ar' ? 'start' : 'end');
    }

    document.querySelectorAll('[data-alt-ar]').forEach(function (img) {
      img.alt = state.lang === 'ar' ? img.getAttribute('data-alt-ar') : img.getAttribute('data-alt-en');
    });

    var nameInput = document.getElementById('guestName');
    if (nameInput) {
      nameInput.placeholder = state.lang === 'ar'
        ? nameInput.getAttribute('data-placeholder-ar')
        : nameInput.getAttribute('data-placeholder-en');
    }

    updateAria(state.lang);
    selectChapter(state.activeChapterId, false);
    renderMacroTriptych();
    selectStudy(state.activeStudyId);
  }

  function setupOverlays() {
    var overlay = document.getElementById('indexOverlay');
    var idxOpen = document.getElementById('indexOpenBtn');
    var modal = document.getElementById('scentModal');
    var form = document.getElementById('scentForm');
    var feedback = document.getElementById('scentFeedback');
    var nameInput = document.getElementById('guestName');
    var emailInput = document.getElementById('guestEmail');
    var lastOpener = null;

    var savedHtmlOverflow = '';
    var savedBodyOverflow = '';

    function lockPageScroll() {
      savedHtmlOverflow = document.documentElement.style.overflow;
      savedBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    function unlockPageScroll() {
      document.documentElement.style.overflow = savedHtmlOverflow;
      document.body.style.overflow = savedBodyOverflow;
    }

    function trapFocus(container, e) {
      if (e.key !== 'Tab' || !container || !container.classList.contains('is-open')) return;
      var nodes = Array.prototype.slice.call(
        container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function openOverlay() {
      if (!overlay) return;
      lockPageScroll();
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      if (idxOpen) idxOpen.setAttribute('aria-expanded', 'true');
      var closeBtn = document.getElementById('indexCloseBtn');
      if (closeBtn) {
        closeBtn.focus();
        window.requestAnimationFrame(function () { closeBtn.focus(); });
      }
    }

    function closeOverlay() {
      if (!overlay || !overlay.classList.contains('is-open')) return;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      unlockPageScroll();
      if (idxOpen) {
        idxOpen.setAttribute('aria-expanded', 'false');
        idxOpen.focus();
      }
    }

    function openModal(opener) {
      if (!modal) return;
      lastOpener = opener || null;
      lockPageScroll();
      if (feedback) {
        feedback.hidden = true;
        feedback.textContent = '';
        feedback.classList.remove('is-error');
      }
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
      unlockPageScroll();
      if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus();
    }

    if (idxOpen) idxOpen.addEventListener('click', openOverlay);
    document.querySelectorAll('[data-close-index]').forEach(function (el) {
      el.addEventListener('click', closeOverlay);
    });
    document.querySelectorAll('[data-open-modal="scentModal"]').forEach(function (btn) {
      btn.addEventListener('click', function () { openModal(btn); });
    });
    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
        closeOverlay();
      } else if (e.key === 'Tab') {
        if (modal && modal.classList.contains('is-open')) trapFocus(modal, e);
        else if (overlay && overlay.classList.contains('is-open')) trapFocus(overlay, e);
      }
    });

    if (form && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameVal = nameInput ? nameInput.value.trim() : '';
        var emailVal = emailInput ? emailInput.value.trim() : '';

        if (!nameVal && nameInput) nameInput.setAttribute('aria-invalid', 'true');
        if (!emailVal && emailInput) emailInput.setAttribute('aria-invalid', 'true');

        if (!nameVal || !emailVal) {
          feedback.removeAttribute('hidden');
          feedback.classList.add('is-error');
          feedback.textContent = state.lang === 'ar'
            ? 'يرجى إدخال الاسم والبريد الإلكتروني لمعاينة تأكيد الطلب التصوّري.'
            : 'Please enter your name and email address to preview the concept invitation.';
          return;
        }

        if (nameInput) nameInput.removeAttribute('aria-invalid');
        if (emailInput) emailInput.removeAttribute('aria-invalid');
        feedback.removeAttribute('hidden');
        feedback.classList.remove('is-error');
        feedback.textContent = state.lang === 'ar'
          ? 'تم تسجيل طلب معاينة العينة التصوّرية لـ ' + nameVal + ' (عرض تفاعلي غير تجاري).'
          : 'Concept fragrance sample request previewed for ' + nameVal + ' (interactive demonstration only).';
        form.reset();
      });
    }
  }

  function setupInteractions() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = anchor.getAttribute('href').slice(1);
        if (!id) return;
        var targetEl = document.getElementById(id);
        if (!targetEl) return;
        e.preventDefault();
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + id);
        }
        targetEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    });

    var range = document.getElementById('refractionRange');
    if (range) {
      range.addEventListener('input', function (e) {
        applyRefractionAngle(e.target.value, true);
      });
    }

    var hero = document.getElementById('act-hero');
    var aura = document.getElementById('causticAura');
    var frame = document.getElementById('heroFlaconFrame');
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (hero && aura && fine && !reduced) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var lx = ((e.clientX - r.left) / r.width) * 100;
        var ly = ((e.clientY - r.top) / r.height) * 100;
        hero.style.setProperty('--light-x', lx.toFixed(1) + '%');
        hero.style.setProperty('--light-y', ly.toFixed(1) + '%');
        if (frame) {
          var px = (((e.clientX - r.left) / r.width) - 0.5) * 10;
          var py = (((e.clientY - r.top) / r.height) - 0.5) * 8;
          frame.style.setProperty('--parallax-x', px.toFixed(1) + 'px');
          frame.style.setProperty('--parallax-y', py.toFixed(1) + 'px');
        }
      }, { passive: true });
    }

    var progressBar = document.getElementById('scentProgressBar');
    var olfSec = document.getElementById('act-olfactory');
    var ticking = false;
    var onScroll = function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.max(0, Math.min(1, y / maxY));
      if (progressBar) progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

      // Mobile / touch equivalent: scroll shifts Act 1 caustic beam AND progresses Act 2 optical ray
      if (!fine && !reduced) {
        if (hero) {
          var scrollLight = Math.max(25, Math.min(78, 35 + ratio * 110));
          hero.style.setProperty('--light-x', scrollLight.toFixed(1) + '%');
        }
        if (olfSec && !state.userScrubbed) {
          var oRect = olfSec.getBoundingClientRect();
          if (oRect.top < window.innerHeight && oRect.bottom > 0) {
            var span = Math.max(1, oRect.height + window.innerHeight * 0.4);
            var localProg = Math.max(0, Math.min(1, (window.innerHeight - oRect.top) / span));
            var baseDeg = state.activeChapterId === 'top' ? 35 : (state.activeChapterId === 'heart' ? 92 : 148);
            var scrollDeg = Math.max(18, Math.min(172, Math.round(baseDeg + (localProg - 0.35) * 42)));
            updateOpticalSvg(scrollDeg, false);
          }
        }
      }
    };

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    onScroll();
  }

  function init() {
    runIntroSequence();

    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ar' ? 'en' : 'ar');
      });
    }

    applyLanguage(state.lang);
    applyRefractionAngle(35, false);
    setupOverlays();
    setupInteractions();

    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('./data/catalog.json')
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && Array.isArray(data.chapters) && Array.isArray(data.macroGallery) && Array.isArray(data.studies)) {
            state.catalog = data;
            selectChapter(state.activeChapterId, false);
            renderMacroTriptych();
            selectStudy(state.activeStudyId);
          }
        })
        .catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
