(function () {
  'use strict';

  var FALLBACK_CATALOG = {
    fabrics: [
      {
        id: 'obsidian-merino',
        code: 'FAB-01',
        theme: 'obsidian-merino',
        image: './assets/images/fabric-wool-macro.webp',
        name: {
          ar: 'صوف ميرينو سوبر ١٦٠ — أسود أوبسيديان',
          en: 'Super 160s Merino — Obsidian Twill'
        },
        origin: {
          ar: 'نسيج إيطالي بمواصفات مقصورة على الدار',
          en: 'Biella Mill — Atelier Exclusive Weave'
        },
        weight: {
          ar: '٢٧٠ جم / م² — خريف وشتاء',
          en: '270 GSM — Autumn & Winter'
        },
        finish: {
          ar: 'انسيابية عالية ومقاومة طبيعية للتجعد',
          en: 'High-twist matte finish with natural crease recovery'
        },
        description: {
          ar: 'قماش شتوي داكن بلمعة مطفية هادئة يحفظ حدة الكتف واستقامة الثوب من أول اليوم لآخره.',
          en: 'A dense matte twill engineered to hold a razor-sharp shoulder line and clean vertical drape from morning meetings through evening receptions.'
        },
        alt: {
          ar: 'لقطة ماكرو لنسيج صوف ميرينو داكن فاخر تحت إضاءة جانبية دافئة',
          en: 'Macro view of superfine obsidian merino wool twill under warm directional studio light'
        }
      },
      {
        id: 'najdi-ceremonial',
        code: 'FAB-02',
        theme: 'najdi-ceremonial',
        image: './assets/images/fabric-serge-macro.webp',
        name: {
          ar: 'صوف مناسبات ثقيل — رمادي فحمي',
          en: 'Ceremonial Charcoal Serge — Weighted Drape'
        },
        origin: {
          ar: 'غزل مزدوج البرم للمناسبات الرسمية',
          en: 'Double-Twisted Ceremonial Wool'
        },
        weight: {
          ar: '٣١٠ جم / م² — مناسبات رسمية',
          en: '310 GSM — Formal Evening'
        },
        finish: {
          ar: 'بنية متماسكة تبرز تفاصيل الياقة والأزرار المخفية',
          en: 'Structured architectural hand for crisp collar standing'
        },
        description: {
          ar: 'خامة مخصصة للمناسبات واللقاءات الرسمية، تمنح الثوب حضوراً متزناً وثباتاً واضحاً في الحركة.',
          en: 'Cut specifically for formal occasions where architectural posture, concealed placket precision, and weighted movement matter most.'
        },
        alt: {
          ar: 'لقطة ماكرو لنسيج صوف سيرج فحمي ثقيل للمناسبات بطيات معمارية حادة',
          en: 'Macro photograph of heavyweight ceremonial charcoal serge wool weave in architectural folds'
        }
      },
      {
        id: 'luminous-cotton-silk',
        code: 'FAB-03',
        theme: 'luminous-cotton-silk',
        image: './assets/images/fabric-summer-macro.webp',
        name: {
          ar: 'قطن مصري ممزوج بالحرير — عاجي رملي',
          en: 'Egyptian Cotton & Silk — Warm Ivory'
        },
        origin: {
          ar: 'نسيج صيفي فائق التهوية',
          en: 'Long-Staple Giza Cotton + Mulberry Silk'
        },
        weight: {
          ar: '١٦٥ جم / م² — ربيع وصيف',
          en: '165 GSM — Spring & Summer'
        },
        finish: {
          ar: 'ملمس بارد وانعكاس ضوئي ناعم يناسب أجواء المملكة',
          en: 'Cool-touch breathable weave tuned for Saudi daylight'
        },
        description: {
          ar: 'خفة مدروسة للصيف السعودي؛ يجمع برودة القطن الطويل التيلة مع لمسة حرير ناعمة بدون لمعان مبالغ فيه.',
          en: 'Engineered for high-heat Saudi days—combining breathable long-staple cotton crispness with a quiet mulberry silk luster.'
        },
        alt: {
          ar: 'لقطة مقربة لقماش قطن وحرير صيفي بلون عاجي رملي دافئ',
          en: 'Macro pleat detail of warm ivory Egyptian cotton-silk summer suiting fabric'
        }
      }
    ],
    craftSteps: [
      {
        number: '01',
        code: 'STAGE 01',
        image: './assets/images/fabric-wool-macro.webp',
        title: {
          ar: 'انتقاء النسيج وقراءة الاتجاه',
          en: 'Cloth Selection & Grain Reading'
        },
        detail: {
          ar: 'نبدأ بفحص وزن القماش واتجاه خيوطه تحت الإضاءة الدافئة حتى يتطابق النسيج مع موسمك وقوامك.',
          en: 'Every garment begins on the inspection cloth book—matching mill weight, twist recovery, and natural grain direction to season and posture.'
        },
        alt: {
          ar: 'تفاصيل نسيج الصوف الداكن تحت إضاءة جانبية دافئة',
          en: 'Close-up merino weave inspected under directional warm studio light'
        }
      },
      {
        number: '02',
        code: 'STAGE 02',
        image: './assets/images/hero-atelier.webp',
        title: {
          ar: 'قراءة القوام وأخذ ٣٢ قياساً',
          en: 'Posture Reading & 32-Point Measure'
        },
        detail: {
          ar: 'ما نعتمد مقاسات جاهزة؛ نحلّل ميلان الكتف، طول الذراع، وتوازن الوقفة عشان القصة تطلع مفصّلة عليك بالملّي.',
          en: 'Zero standard blocks. We map shoulder slope, sleeve pitch, and natural stance across 32 points so weight distributes effortlessly.'
        },
        alt: {
          ar: 'طاولة القص والتفصيل مع خطوط الطباشير والمقص النحاسي',
          en: 'Bespoke cutting bench with chalk draft lines and brass shears'
        }
      },
      {
        number: '03',
        code: 'STAGE 03',
        image: './assets/images/craft-tools-detail.webp',
        title: {
          ar: 'رسم الباترون والقص اليدوي',
          en: 'Individual Paper Pattern & Hand Shear'
        },
        detail: {
          ar: 'يُحفظ باترون ورقي خاص باسمك في الأرشيف، ويُقص القماش يدوياً بالمقص النحاسي لاحترام استقامة الخيط.',
          en: 'A dedicated paper pattern is drafted and archived under your name, then cut strictly by hand shears along the exact grain.'
        },
        alt: {
          ar: 'مقص نحاسي وأزرار قرن وخيوط حرير على حجر بازلتي',
          en: 'Brass tailoring shears, horn buttons, and silk spools on basalt'
        }
      },
      {
        number: '04',
        code: 'STAGE 04',
        image: './assets/images/fabric-summer-macro.webp',
        title: {
          ar: 'بناء الياقة والحشوة العائمة',
          en: 'Floating Canvas & Collar Architecture'
        },
        detail: {
          ar: 'تُشكّل الياقة والأساور بطبقات مدروسة تثبت شكلها مع الاستخدام والغسيل بدون قساوة مزعجة على الرقبة.',
          en: 'Multi-layer natural interlining builds crisp collar and cuff snap while staying supple against the neck.'
        },
        alt: {
          ar: 'طيات قماش القطن والحرير العاجي بدرجات ضوء دافئة',
          en: 'Pleated ivory cotton-silk interlining detail under warm directional light'
        }
      },
      {
        number: '05',
        code: 'STAGE 05',
        image: './assets/images/silhouette-editorial.webp',
        title: {
          ar: 'البروفة الخاصة وتشطيب الحرير',
          en: 'Private Basted Fitting & Silk Finish'
        },
        detail: {
          ar: 'بروفة منفردة في المجلس الخاص لضبط الطول والانسيابية قبل قفل الخياطة اليدوية وتركيب أزرار القرن الطبيعي.',
          en: 'An unhurried basted fitting refines sleeve length and vertical drape before final silk bar-tacking and horn button placement.'
        },
        alt: {
          ar: 'تفصيل الكتف والجبزور المخفي لثوب سعودي داكن مفصل بدقة',
          en: 'Headless silhouette showing sharp shoulder pitch and concealed placket stitching'
        }
      }
    ]
  };

  var STRINGS = {
    ar: {
      'brand.name': 'دار القياس',
      'brand.tag': 'مشغل تفصيل رجالي — مشروع تجريبي',
      'nav.archive': 'أرشيف الأقمشة',
      'nav.craft': 'مراحل التفصيل',
      'nav.lounge': 'المجلس الخاص',
      'nav.appointment': 'حجز قياس',
      'nav.cta': 'اطلب جلسة قياس',
      'rail.act1': 'طاولة القص',
      'hero.kicker': 'طاولة القص الخاصة — مشروع تجريبي',
      'hero.titleMain': 'الوقار في التفاصيل،',
      'hero.titleAccent': 'تفصيل يُرسم لقوامك.',
      'hero.subtitle': 'في دار القياس ما نشتغل على مقاسات جاهزة؛ نبدأ بقراءة كتفك ووقفتك ونختار لك أنسجة صوف الميرينو والحرير الطبيعي لتفصيل ثوب يثبت حضوره بهدوء.',
      'hero.ctaPrimary': 'احجز موعد القياس الخاص',
      'hero.ctaSecondary': 'تصفّح أرشيف الأقمشة',
      'hero.spec1Label': 'نظام الباترون',
      'hero.spec1Value': '٣٢ نقطة قياس فردية',
      'hero.spec2Label': 'خامات النسيج',
      'hero.spec2Value': 'ميرينو ١٦٠ وقطن حريري',
      'hero.spec3Label': 'مدة التفصيل',
      'hero.spec3Value': '١٠ – ١٤ يوم عمل',
      'hero.captionLeft': 'ورشة القص — إضاءة دافئة موجهة على قماش الميرينو',
      'archive.kicker': 'مختبر الخامات والأنسجة',
      'archive.title': 'أقمشة تُقرأ باللمس والضوء',
      'archive.lead': 'اختر الخامة لتعاين نسيجها تحت إضاءة الطاولة الموجهة وتفاصيل وزنها وملاءمتها لموسمك.',
      'archive.weightLabel': 'الكثافة والموسم',
      'archive.finishLabel': 'طابع النسيج',
      'craft.kicker': 'تسلسل التفصيل اليدوي',
      'craft.title': 'خمس محطات من الخيط إلى الوقفة',
      'craft.scrubHint': 'مرّر أو اختر المرحلة',
      'craft.ledger1Key': 'نقاط القياس الميداني',
      'craft.ledger1Val': '٣٢ قياساً تشريحياً',
      'craft.ledger2Key': 'الأزرار والخياطة',
      'craft.ledger2Val': 'قرن طبيعي وخيوط حرير',
      'craft.ledger3Key': 'بنية الياقة',
      'craft.ledger3Val': 'حشوة عائمة متعددة الطبقات',
      'lounge.kicker': 'المجلس الخاص والقصّة',
      'lounge.title': 'ضيافة هادئة في عمارة نجدية معاصرة',
      'lounge.lead': 'جلسة القياس عندنا بموعد منفرد داخل مجلس حجري دافئ، بعيد عن صخب الأسواق وبكامل خصوصيتك.',
      'lounge.cardTitle': 'توازن الكتف والجبزور',
      'lounge.cardText': 'خياطة مخفية لصف الأزرار مع تحديد هندسي للكم يحفظ انسيابية الذراع بدون شد.',
      'appointment.kicker': 'حجز جلسة القياس',
      'appointment.title': 'جاهز تفصّل قطعتك القادمة على مقاسك؟',
      'appointment.lead': 'احجز موعدك في المجلس الخاص أو اطلب زيارة الخيّاط المختص لمكتبك مع حقيبة عينات الأقمشة.',
      'appointment.locLabel': 'المقر المفاهيمي',
      'appointment.locVal': 'الرياض — حي السفارات / مجلس خاص',
      'appointment.timeLabel': 'أوقات الاستقبال',
      'appointment.timeVal': '١:٠٠ ظهراً – ١٠:٣٠ مساءً (بموعد مسبق)',
      'appointment.cta': 'تأكيد طلب الموعد الخاص',
      'footer.desc': 'عرض مفاهيمي لدار خياطة رجالية سعودية فاخرة',
      'footer.conceptNote': 'مشروع عرض غير تجاري',
      'modal.title': 'حجز جلسة قياس خاصة',
      'modal.subtitle': 'نموذج تفاعلي تجريبي لمعاينة تجربة الحجز.',
      'modal.nameLabel': 'الاسم الكامل',
      'modal.phoneLabel': 'رقم الجوال',
      'modal.fabricLabel': 'الخامة المفضلة للمعاينة',
      'modal.opt1': 'صوف ميرينو سوبر ١٦٠ — أسود أوبسيديان',
      'modal.opt2': 'صوف مناسبات ثقيل — رمادي فحمي',
      'modal.opt3': 'قطن مصري ممزوج بالحرير — عاجي رملي',
      'modal.submit': 'تسجيل الطلب التجريبي'
    },
    en: {
      'brand.name': 'Dar Al-Qiyas',
      'brand.tag': 'Bespoke Saudi Tailoring — Concept Project',
      'nav.archive': 'Cloth Archive',
      'nav.craft': 'Tailoring Sequence',
      'nav.lounge': 'Private Lounge',
      'nav.appointment': 'Appointments',
      'nav.cta': 'Book Private Fitting',
      'rail.act1': 'CUTTING BENCH',
      'hero.kicker': 'The Cutting Room — Concept Project',
      'hero.titleMain': 'Quiet authority,',
      'hero.titleAccent': 'cut strictly to posture.',
      'hero.subtitle': 'At Dar Al-Qiyas, we never work from standard blocks. Every bespoke thobe starts by reading shoulder slope and stance, sculpted from Super 160s merino and Giza cotton-silk.',
      'hero.ctaPrimary': 'Request a Private Fitting',
      'hero.ctaSecondary': 'Explore Cloth Archive',
      'hero.spec1Label': 'Pattern System',
      'hero.spec1Value': '32-Point Individual Draft',
      'hero.spec2Label': 'Milled Cloths',
      'hero.spec2Value': 'Super 160s Merino & Silk',
      'hero.spec3Label': 'Lead Time',
      'hero.spec3Value': '10 – 14 Atelier Days',
      'hero.captionLeft': 'Cutting table — warm tungsten key light over merino wool',
      'archive.kicker': 'Textile & Material Lab',
      'archive.title': 'Cloths Built for Light and Drape',
      'archive.lead': 'Select any swatch to inspect macro weave structure under directional workbench light, GSM weight, and seasonal balance.',
      'archive.weightLabel': 'Weight & Season',
      'archive.finishLabel': 'Hand & Finish',
      'craft.kicker': 'Tailoring Sequence',
      'craft.title': 'Five Stages from Thread to Posture',
      'craft.scrubHint': 'Scroll or select stage',
      'craft.ledger1Key': 'Anatomical Measure',
      'craft.ledger1Val': '32 Individual Points',
      'craft.ledger2Key': 'Trim & Thread',
      'craft.ledger2Val': 'Natural Horn & Raw Silk',
      'craft.ledger3Key': 'Collar Construction',
      'craft.ledger3Val': 'Floating Multi-Layer Canvas',
      'lounge.kicker': 'The Fitting Lounge',
      'lounge.title': 'Private Hospitality in Modern Najdi Stone',
      'lounge.lead': 'Every consultation takes place by private appointment inside a calm limestone salon—zero retail noise, complete discretion.',
      'lounge.cardTitle': 'Shoulder Pitch & Placket',
      'lounge.cardText': 'Concealed placket stitching paired with an angled sleeve head for clean, unstrained movement.',
      'appointment.kicker': 'Private Commission',
      'appointment.title': 'Ready to commission a piece cut solely for you?',
      'appointment.lead': 'Reserve an individual lounge fitting in Riyadh or request a master cutter visit with our seasonal cloth books.',
      'appointment.locLabel': 'Concept Atelier',
      'appointment.locVal': 'Riyadh — Diplomatic Quarter / Private Salon',
      'appointment.timeLabel': 'Salon Hours',
      'appointment.timeVal': '1:00 PM – 10:30 PM (By Appointment)',
      'appointment.cta': 'Reserve Private Fitting',
      'footer.desc': 'Editorial concept flagship for a Saudi bespoke menswear house',
      'footer.conceptNote': 'Non-commercial concept showcase',
      'modal.title': 'Request a Private Fitting',
      'modal.subtitle': 'Interactive concept prototype demonstrating the booking flow.',
      'modal.nameLabel': 'Full Name',
      'modal.phoneLabel': 'Mobile Number',
      'modal.fabricLabel': 'Preferred Swatch Book',
      'modal.opt1': 'Super 160s Merino — Obsidian Twill',
      'modal.opt2': 'Ceremonial Charcoal Serge — Weighted',
      'modal.opt3': 'Egyptian Cotton & Silk — Warm Ivory',
      'modal.submit': 'Submit Concept Request'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
    activeFabricId: 'obsidian-merino',
    activeCraftIdx: 0,
    manualCraftLockUntil: 0,
    catalog: FALLBACK_CATALOG
  };

  var wipeTimer = null;
  var morphTimer = null;

  function ensureFabricTabsBuilt() {
    var container = document.getElementById('fabricSelectorList');
    if (!container) return;

    if (container.children.length === 0) {
      state.catalog.fabrics.forEach(function (fab) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fabric-tab';
        btn.setAttribute('role', 'tab');
        btn.dataset.fabricId = fab.id;

        var codeSpan = document.createElement('span');
        codeSpan.className = 'fabric-tab-code bidi-ltr';
        codeSpan.textContent = fab.code;

        var infoWrap = document.createElement('span');
        var titleSpan = document.createElement('span');
        titleSpan.className = 'fabric-tab-name';
        var weightSpan = document.createElement('span');
        weightSpan.className = 'fabric-tab-weight';
        infoWrap.appendChild(titleSpan);
        infoWrap.appendChild(weightSpan);

        var arrowSpan = document.createElement('span');
        arrowSpan.className = 'bidi-ltr fabric-tab-arrow';

        btn.appendChild(codeSpan);
        btn.appendChild(infoWrap);
        btn.appendChild(arrowSpan);
        container.appendChild(btn);
      });

      container.addEventListener('click', function (e) {
        var targetBtn = e.target.closest('.fabric-tab');
        if (targetBtn && targetBtn.dataset.fabricId) {
          selectFabric(targetBtn.dataset.fabricId, true);
        }
      });
    }

    Array.prototype.forEach.call(container.children, function (btn) {
      var fab = state.catalog.fabrics.find(function (item) { return item.id === btn.dataset.fabricId; });
      if (!fab) return;
      var isActive = fab.id === state.activeFabricId;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.querySelector('.fabric-tab-name').textContent = fab.name[state.lang];
      btn.querySelector('.fabric-tab-weight').textContent = fab.weight[state.lang];
      btn.querySelector('.fabric-tab-arrow').textContent = state.lang === 'ar' ? '←' : '→';
    });
  }

  function selectFabric(fabricId, withWipe) {
    var fab = state.catalog.fabrics.find(function (item) { return item.id === fabricId; });
    if (!fab) return;
    state.activeFabricId = fabricId;

    var archiveSection = document.getElementById('act-archive');
    if (archiveSection) {
      archiveSection.setAttribute('data-fabric-theme', fab.theme);
    }

    var wipeFrame = document.getElementById('fabricWipeFrame');
    var img = document.getElementById('fabricStageImg');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (img) {
      if (withWipe && wipeFrame && !reduced) {
        if (wipeTimer) clearTimeout(wipeTimer);
        wipeFrame.classList.add('is-wiping');
        wipeTimer = setTimeout(function () {
          img.src = fab.image;
          img.alt = fab.alt[state.lang];
          wipeFrame.classList.remove('is-wiping');
        }, 140);
      } else {
        img.src = fab.image;
        img.alt = fab.alt[state.lang];
      }
    }

    var codeEl = document.getElementById('fabricStageCode');
    var originEl = document.getElementById('fabricStageOrigin');
    var nameEl = document.getElementById('fabricStageName');
    var weightEl = document.getElementById('fabricStageWeight');
    var finishEl = document.getElementById('fabricStageFinish');
    var descEl = document.getElementById('fabricStageDesc');

    if (codeEl) codeEl.textContent = fab.code;
    if (originEl) originEl.textContent = fab.origin[state.lang];
    if (nameEl) nameEl.textContent = fab.name[state.lang];
    if (weightEl) weightEl.textContent = fab.weight[state.lang];
    if (finishEl) finishEl.textContent = fab.finish[state.lang];
    if (descEl) descEl.textContent = fab.description[state.lang];

    ensureFabricTabsBuilt();
  }

  function ensureCraftPillsBuilt() {
    var pillsWrap = document.getElementById('craftStagePills');
    if (!pillsWrap) return;

    if (pillsWrap.children.length === 0) {
      state.catalog.craftSteps.forEach(function (step, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'craft-pill-btn bidi-ltr';
        btn.setAttribute('role', 'tab');
        btn.dataset.stepIdx = String(idx);
        btn.textContent = step.number;
        pillsWrap.appendChild(btn);
      });

      pillsWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.craft-pill-btn');
        if (!btn) return;
        var idx = parseInt(btn.dataset.stepIdx || '0', 10);
        state.manualCraftLockUntil = Date.now() + 900;
        selectCraftStage(idx, true);
      });
    }

    Array.prototype.forEach.call(pillsWrap.children, function (btn, idx) {
      var active = idx === state.activeCraftIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function selectCraftStage(idx, animate) {
    var steps = state.catalog.craftSteps;
    var clamped = Math.max(0, Math.min(steps.length - 1, idx));
    var changed = clamped !== state.activeCraftIdx;
    state.activeCraftIdx = clamped;

    var step = steps[clamped];
    var codeEl = document.getElementById('craftActiveCode');
    var titleEl = document.getElementById('craftActiveTitle');
    var detailEl = document.getElementById('craftActiveDetail');
    var badgeEl = document.getElementById('craftPlateBadge');
    var imgEl = document.getElementById('craftStageImg');
    var plateFrame = document.querySelector('.craft-plate-frame');
    var progressFill = document.getElementById('craftProgressFill');

    if (codeEl) codeEl.textContent = step.code + ' / 05';
    if (titleEl) titleEl.textContent = step.title[state.lang];
    if (detailEl) detailEl.textContent = step.detail[state.lang];
    if (badgeEl) badgeEl.textContent = step.number + ' / 05';
    if (progressFill) {
      progressFill.style.transform = 'scaleX(' + ((clamped + 1) / steps.length).toFixed(2) + ')';
    }

    if (imgEl) {
      imgEl.src = step.image;
      imgEl.alt = step.alt[state.lang];
      if (animate && changed && plateFrame) {
        if (morphTimer) clearTimeout(morphTimer);
        plateFrame.classList.add('is-morphing');
        morphTimer = setTimeout(function () {
          plateFrame.classList.remove('is-morphing');
        }, 160);
      }
    }

    ensureCraftPillsBuilt();
  }

  function updateAriaLabels(lang) {
    var headerNav = document.querySelector('.header-nav');
    var menuBtn = document.getElementById('mobileMenuBtn');
    var drawerClose = document.getElementById('drawerCloseBtn');
    var drawerPanel = document.querySelector('.drawer-panel');
    var ledger = document.querySelector('.craft-ledger');
    var langBtn = document.getElementById('langToggle');
    var modalClose = document.querySelector('#fittingModal .drawer-close-btn');
    var fabricList = document.getElementById('fabricSelectorList');
    var craftPills = document.getElementById('craftStagePills');

    if (headerNav) headerNav.setAttribute('aria-label', lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation');
    if (menuBtn) menuBtn.setAttribute('aria-label', lang === 'ar' ? 'فتح القائمة' : 'Open menu');
    if (drawerClose) drawerClose.setAttribute('aria-label', lang === 'ar' ? 'إغلاق القائمة' : 'Close menu');
    if (drawerPanel) drawerPanel.setAttribute('aria-label', lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation');
    if (ledger) ledger.setAttribute('aria-label', lang === 'ar' ? 'المواصفات الهندسية للتفصيل' : 'Tailoring Technical Ledger');
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (modalClose) modalClose.setAttribute('aria-label', lang === 'ar' ? 'إغلاق النافذة' : 'Close dialog');
    if (fabricList) fabricList.setAttribute('aria-label', lang === 'ar' ? 'قائمة الأقمشة' : 'Cloth Swatches');
    if (craftPills) craftPills.setAttribute('aria-label', lang === 'ar' ? 'مراحل التفصيل' : 'Tailoring Stages');
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('dar_alqiyas_lang', state.lang); } catch (e) {}

    document.title = state.lang === 'ar'
      ? 'دار القياس — مشغل خياطة رجالية سعودية فاخرة | مشروع تجريبي'
      : 'Dar Al-Qiyas — Saudi Bespoke Tailoring Atelier | Concept Project';

    var toggleLabel = document.getElementById('langToggleLabel');
    if (toggleLabel) toggleLabel.textContent = state.lang === 'ar' ? 'EN' : 'AR';

    var dict = STRINGS[state.lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-alt-ar]').forEach(function (img) {
      img.alt = state.lang === 'ar' ? img.getAttribute('data-alt-ar') : img.getAttribute('data-alt-en');
    });

    var nameInput = document.getElementById('clientName');
    if (nameInput) {
      nameInput.placeholder = state.lang === 'ar'
        ? nameInput.getAttribute('data-placeholder-ar')
        : nameInput.getAttribute('data-placeholder-en');
    }

    updateAriaLabels(state.lang);
    selectFabric(state.activeFabricId, false);
    selectCraftStage(state.activeCraftIdx, false);
  }

  function setupOverlays() {
    var drawer = document.getElementById('mobileNavDrawer');
    var menuBtn = document.getElementById('mobileMenuBtn');
    var modal = document.getElementById('fittingModal');

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }

    function openModal() {
      if (!modal) return;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      var input = document.getElementById('clientName');
      if (input) setTimeout(function () { input.focus(); }, 60);
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        if (drawer && drawer.classList.contains('is-open')) closeDrawer();
        else openDrawer();
      });
    }

    document.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });

    document.querySelectorAll('[data-open-modal]').forEach(function (btn) {
      btn.addEventListener('click', openModal);
    });

    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeDrawer();
        closeModal();
      }
    });

    var form = document.getElementById('fittingForm');
    var feedback = document.getElementById('formFeedback');
    var nameInput = document.getElementById('clientName');
    var phoneInput = document.getElementById('clientPhone');

    [nameInput, phoneInput].forEach(function (inp) {
      if (inp) {
        inp.addEventListener('input', function () {
          inp.removeAttribute('aria-invalid');
        });
      }
    });

    if (form && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameVal = nameInput ? nameInput.value.trim() : '';
        var phoneVal = phoneInput ? phoneInput.value.trim() : '';

        if (!nameVal && nameInput) nameInput.setAttribute('aria-invalid', 'true');
        if (!phoneVal && phoneInput) phoneInput.setAttribute('aria-invalid', 'true');

        if (!nameVal || !phoneVal) {
          feedback.removeAttribute('hidden');
          feedback.classList.add('is-error');
          feedback.textContent = state.lang === 'ar'
            ? 'يرجى إدخال الاسم ورقم الجوال لمعاينة تأكيد الطلب.'
            : 'Please enter a full name and mobile number to preview the booking confirmation.';
          return;
        }

        if (nameInput) nameInput.removeAttribute('aria-invalid');
        if (phoneInput) phoneInput.removeAttribute('aria-invalid');
        feedback.removeAttribute('hidden');
        feedback.classList.remove('is-error');
        feedback.textContent = state.lang === 'ar'
          ? 'تم تسجيل طلب المعاينة التجريبي باسم ' + nameVal + ' (هذا نموذج عرض لمشروع مفاهيمي).'
          : 'Concept fitting request recorded for ' + nameVal + ' (interactive prototype demonstration only).';
        form.reset();
      });
    }
  }

  function setupPointerAndLampMotion() {
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    // 1. Overscanned Hero Pointer Parallax
    var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-cursor-parallax]'));
    if (parallaxEls.length) {
      var tx = 0, ty = 0, cx = 0, cy = 0, pRaf = 0;
      var tickParallax = function () {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        parallaxEls.forEach(function (el) {
          var depth = parseFloat(el.getAttribute('data-cursor-parallax') || '1');
          var scale = el.tagName === 'IMG' ? 'scale(1.04) ' : '';
          el.style.transform = scale + 'translate3d(' + (cx * 9 * depth).toFixed(2) + 'px, ' + (cy * 6 * depth).toFixed(2) + 'px, 0)';
        });
        if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
          pRaf = window.requestAnimationFrame(tickParallax);
        } else {
          pRaf = 0;
        }
      };
      window.addEventListener('pointermove', function (e) {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!pRaf) pRaf = window.requestAnimationFrame(tickParallax);
      }, { passive: true });
    }

    // 2. Magnetic Primary CTAs
    document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
        btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    // 3. Optical Atelier Lamp Glow inside Cloth Archive
    var stage = document.getElementById('fabricStage');
    if (stage) {
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        stage.style.setProperty('--glow-x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        stage.style.setProperty('--glow-y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        stage.style.setProperty('--glow-intensity', '0.52');
      }, { passive: true });
      stage.addEventListener('pointerleave', function () {
        stage.style.setProperty('--glow-intensity', '0.22');
      });
    }
  }

  function setupScrollChoreography() {
    var progressBar = document.getElementById('scrollProgressBar');
    var railFill = document.getElementById('chapterRailFill');
    var railIdx = document.getElementById('chapterRailIndex');
    var railLabel = document.getElementById('chapterRailLabel');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Curtain reveal activation on initial load
    var curtainEls = document.querySelectorAll('.curtain-line');
    if (reduced) {
      curtainEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      window.requestAnimationFrame(function () {
        curtainEls.forEach(function (el) { el.classList.add('is-visible'); });
      });
    }

    // Reveal blocks
    var revealEls = document.querySelectorAll('.reveal-block');
    if ('IntersectionObserver' in window && !reduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    // Chapter Rail Observer
    var acts = Array.prototype.slice.call(document.querySelectorAll('[data-act-index]'));
    if ('IntersectionObserver' in window && acts.length) {
      var actIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (railIdx) railIdx.textContent = entry.target.getAttribute('data-act-index');
          if (railLabel) {
            railLabel.textContent = state.lang === 'ar'
              ? entry.target.getAttribute('data-act-label-ar')
              : entry.target.getAttribute('data-act-label-en');
          }
        });
      }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
      acts.forEach(function (sec) { actIo.observe(sec); });
    }

    // Damped rAF Scroll-Scrub Engine (--p & --p-smooth)
    var stages = Array.prototype.slice.call(document.querySelectorAll('[data-scroll-stage]')).map(function (el) {
      return { el: el, name: el.getAttribute('data-scroll-stage'), target: 0, current: 0 };
    });

    if (reduced) {
      stages.forEach(function (st) {
        st.el.style.setProperty('--p', '0.5');
        st.el.style.setProperty('--p-smooth', '0.5');
      });
      return;
    }

    var sampleTargets = function () {
      var vh = window.innerHeight || 1;
      stages.forEach(function (st) {
        var rect = st.el.getBoundingClientRect();
        if (st.name === 'lounge') {
          var span = vh + rect.height;
          st.target = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, span)));
        } else if (st.name === 'hero') {
          var heroSpan = Math.max(vh * 0.65, st.el.offsetHeight);
          st.target = Math.min(1, Math.max(0, -rect.top / heroSpan));
        } else {
          var total = Math.max(1, st.el.offsetHeight - vh);
          st.target = Math.min(1, Math.max(0, -rect.top / total));
        }
      });
    };

    var rafId = 0;
    var tick = function () {
      var moving = false;
      var scrollTop = window.scrollY || window.pageYOffset || 0;
      var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var docRatio = Math.min(1, Math.max(0, scrollTop / docHeight));

      if (progressBar) progressBar.style.transform = 'scaleX(' + docRatio.toFixed(4) + ')';
      if (railFill) railFill.style.transform = 'scaleY(' + docRatio.toFixed(4) + ')';

      stages.forEach(function (st) {
        var diff = st.target - st.current;
        if (Math.abs(diff) > 0.0005) {
          st.current += diff * 0.32;
          moving = true;
        } else {
          st.current = st.target;
        }
        st.el.style.setProperty('--p', st.target.toFixed(4));
        st.el.style.setProperty('--p-smooth', st.current.toFixed(4));

        if (st.name === 'craft' && window.innerWidth >= 901 && Date.now() > state.manualCraftLockUntil) {
          var totalSteps = state.catalog.craftSteps.length;
          var idx = Math.min(totalSteps - 1, Math.max(0, Math.floor(st.current * totalSteps)));
          if (idx !== state.activeCraftIdx) {
            selectCraftStage(idx, true);
          }
        }
      });

      rafId = moving ? window.requestAnimationFrame(tick) : 0;
    };

    var onScroll = function () {
      sampleTargets();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    sampleTargets();
    tick();
  }

  function init() {
    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ar' ? 'en' : 'ar');
      });
    }

    applyLanguage(state.lang);
    setupOverlays();
    setupPointerAndLampMotion();
    setupScrollChoreography();

    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('./data/catalog.json')
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && Array.isArray(data.fabrics) && Array.isArray(data.craftSteps)) {
            state.catalog = data;
            selectFabric(state.activeFabricId, false);
            selectCraftStage(state.activeCraftIdx, false);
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
