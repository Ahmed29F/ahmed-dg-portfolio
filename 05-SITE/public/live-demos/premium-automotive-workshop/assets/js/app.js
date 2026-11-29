(function () {
  'use strict';

  var FALLBACK_CATALOG = {
    xrayHotspots: [
      {
        id: 'hs-rotor',
        code: 'PT-01',
        x: 34,
        y: 24,
        spec: 'DEMO 390 × 36 MM',
        title: { ar: 'قرص كربون-سيراميك مثقّب', en: 'Cross-Drilled Carbon-Ceramic Rotor (Concept)' },
        metricLabel: { ar: 'قراءة تصوّرية للسماحية والانحراف', en: 'Simulated Tolerance & Runout' },
        metricValue: '0.02 mm / 920 °C (DEMO)',
        detail: {
          ar: 'فحص الانحراف السطحي بالميكرومتر الرقمي قبل تثبيت الإطار لضمان كبح خالٍ من الاهتزاز على السرعات العالية.',
          en: 'Dial-indicator face runout example tolerance demonstrated prior to wheel mounting for vibration-free braking.'
        }
      },
      {
        id: 'hs-caliper',
        code: 'PT-02',
        x: 50,
        y: 50,
        spec: 'DEMO 6-PISTON',
        title: { ar: 'كاليبر أحادي الكتلة بستة مكابس', en: 'Forged 6-Piston Monobloc Caliper' },
        metricLabel: { ar: 'بيانات ضغط افتراضية للعرض', en: 'Simulated Hydraulic Benchmark' },
        metricValue: '142 BAR / DOT 5.1 (DEMO)',
        detail: {
          ar: 'معايرة توازن الضغط بين المكابس الستة واستبدال سائل الفرامل تحت تفريغ آلي لمنع أي فقاعات هواء.',
          en: 'Concept demonstration of vacuum-assisted high-boiling bleed cycle verifying equal piston retraction.'
        }
      },
      {
        id: 'hs-lugs',
        code: 'PT-03',
        x: 34,
        y: 50,
        spec: 'DEMO 135 N·m TI',
        title: { ar: 'صواميل تيتانيوم بعزم معاير', en: 'Titanium Hub Bolts — Demo Spec' },
        metricLabel: { ar: 'العزم التصوّري للعرض', en: 'Concept Reference Torque' },
        metricValue: '135.0 N·m (DEMO)',
        detail: {
          ar: 'ربط نجمي على مرحلتين بمفك عزم رقمي معاير يحمي فلنجة الهوب من الإجهاد غير المتكافئ.',
          en: 'Concept illustration of two-stage star-pattern tightening protecting hub flange concentricity.'
        }
      },
      {
        id: 'hs-upright',
        code: 'PT-04',
        x: 74,
        y: 51,
        spec: 'DEMO BILLET 7075',
        title: { ar: 'حامل تعليق ألمنيوم مُشكّل بالـ CNC', en: 'CNC Billet Upright & Link' },
        metricLabel: { ar: 'نطاق افتراضي للكامبر والتوازي', en: 'Simulated Camber & Toe Spec' },
        metricValue: '-2.10° / 0.04° (DEMO)',
        detail: {
          ar: 'ضبط زوايا المحور بالليزر مع توزيع وزن الزوايا الأربع للحصول على استجابة توجيه حادة.',
          en: 'Conceptual demonstration of laser-indexed suspension alignment paired with corner balance calibration.'
        }
      }
    ],
    bays: [
      {
        code: 'BAY 01',
        image: './assets/images/workshop-architectural.webp',
        tag: { ar: 'الميزان بالليزر', en: 'LASER CHASSIS BAY' },
        title: { ar: 'وزنية الشاصي والمحاور بالليزر', en: 'Laser Chassis & Corner Weighting' },
        metric: '±0.02° CAMBER (DEMO)',
        detail: {
          ar: 'أرضية مستوية بالملّي مع موازين زوايا لاسلكية لضبط الكامبر والتو حسب أسلوب قيادتك.',
          en: 'Flush optical bay floor paired with wireless corner scales to dial in camber, caster, and cross-weight balance.'
        },
        alt: { ar: 'مسار الفحص المعماري في الورشة بأرضية خرسانية وإضاءة خطية', en: 'Minimalist honed concrete performance workshop bay' }
      },
      {
        code: 'BAY 02',
        image: './assets/images/xray-brake-plate.webp',
        tag: { ar: 'منظومة الكبح', en: 'CARBON BRAKE LAB' },
        title: { ar: 'فحص وهندسة منظومة الفرامل', en: 'Carbon-Ceramic & Hydraulic Calibration' },
        metric: 'DEMO 135 N·m / 0.02 MM',
        detail: {
          ar: 'قياس انحراف الأقراص، فحص خطوط الستانلس، وتبديل السوائل عالية التحمل لضمان ثبات الكبح.',
          en: 'Rotor runout gauging, braided line inspection, and high-temp vacuum fluid bleeding for repeatable pedal feel.'
        },
        alt: { ar: 'قرص فرامل كربون سيراميك وكاليبر بستة مكابس', en: 'Orthogonal studio view of carbon-ceramic rotor and 6-piston caliper' }
      },
      {
        code: 'BAY 03',
        image: './assets/images/bay-suspension-detail.webp',
        tag: { ar: 'نظام التعليق', en: 'COILOVER & DAMPER BENCH' },
        title: { ar: 'تعديل ومعايرة المساعدات الرياضية', en: 'Billet Coilover & Valving Setup' },
        metric: '24-CLICK REBOUND',
        detail: {
          ar: 'ضبط ارتفاع المركبة ومعدل الارتداد والضغط على طاولة التجميع قبل التجربة الميدانية.',
          en: 'Pre-load, ride height, and 24-click compression/rebound indexing calibrated to road or circuit surface.'
        },
        alt: { ar: 'مساعد رياضي ألمنيوم مُخرط بدقة على طاولة فولاذية', en: 'CNC billet aluminum coilover damper and titanium collar macro' }
      },
      {
        code: 'BAY 04',
        image: './assets/images/bay-tools-precision.webp',
        tag: { ar: 'الداينو والقياس', en: 'DYNO & TELEMETRY CELL' },
        title: { ar: 'قياس العزم وتحليل القراءات الحية', en: 'Load-Cell Dyno & ECU Telemetry' },
        metric: '0.1 MS LOGGING',
        detail: {
          ar: 'رصد نسبة الخليط، حرارة السحب، ومنحنى العزم الفعلي تحت الحمل المتدرج للتحقق من السلامة والأداء.',
          en: 'Synchronized AFR, intake temperature, and wheel-torque logging under controlled load sweeps.'
        },
        alt: { ar: 'مفك عزم رقمي وميكرومتر وصواميل تيتانيوم', en: 'Calibrated digital torque wrench, micrometer, and titanium lugs' }
      }
    ],
    dynoModes: [
      {
        id: 'street',
        label: { ar: 'معايرة الطريق (STREET)', en: 'STREET SPEC' },
        torque: '640 N·m',
        power: '520 HP',
        camber: '-1.2°',
        bias: '66 / 34',
        torquePath: 'M 20 185 C 90 175, 130 95, 220 82 C 310 74, 380 86, 460 112',
        powerPath: 'M 20 205 C 120 185, 220 120, 320 72 C 390 44, 430 48, 460 58',
        note: {
          ar: 'توصيل عزم سلس على الدورات المنخفضة مع زوايا تعليق تحافظ على عمر الإطارات في الاستخدام اليومي.',
          en: 'Smooth low-RPM torque delivery paired with conservative camber for daily tire longevity and compliant ride.'
        }
      },
      {
        id: 'track',
        label: { ar: 'معايرة الحلبة (TRACK)', en: 'TRACK SPEC' },
        torque: '745 N·m',
        power: '635 HP',
        camber: '-2.6°',
        bias: '70 / 30',
        torquePath: 'M 20 182 C 85 150, 140 62, 240 48 C 330 42, 400 54, 460 76',
        powerPath: 'M 20 204 C 110 170, 210 92, 330 40 C 395 22, 435 24, 460 32',
        note: {
          ar: 'استجابة فورية في الخروج من المنعطفات مع كامبر هجومي وتوزيع كبح أمامي حاد لتحمل الكبح المتكرر.',
          en: 'Sharp mid-range torque shelf with aggressive negative camber and forward brake bias for late-braking stability.'
        }
      },
      {
        id: 'endurance',
        label: { ar: 'معايرة التحمل (ENDURANCE)', en: 'ENDURANCE' },
        torque: '695 N·m',
        power: '590 HP',
        camber: '-2.0°',
        bias: '68 / 32',
        torquePath: 'M 20 184 C 95 160, 145 76, 235 64 C 335 58, 405 64, 460 88',
        powerPath: 'M 20 204 C 115 178, 220 108, 335 54 C 395 34, 435 36, 460 44',
        note: {
          ar: 'منحنى عزم مسطّح يحافظ على ثبات حرارة الزيت والفرامل خلال الجولات الطويلة وأجواء المملكة الحارة.',
          en: 'Flat thermal-safe torque plateau tuned to protect oil and rotor temperatures across extended high-ambient sessions.'
        }
      }
    ]
  };

  var STRINGS = {
    ar: {
      'brand.name': 'مِحور للأداء',
      'brand.tag': 'هندسة وضبط السيارات — مشروع تجريبي',
      'nav.xray': 'مختبر الأشعة CAD',
      'nav.bays': 'مسارات الورشة والداينو',
      'nav.garage': 'المعدات والمعايرة',
      'nav.booking': 'حجز الفحص',
      'nav.cta': 'احجز مسار الفحص',
      'hero.telemetryRight': 'CONCEPT PROJECT // DEMO TELEMETRY',
      'hero.kicker': 'هندسة تعليق وفرامل وأداء — بدون تخمين',
      'hero.titleMain': 'أرقام على الداينو،',
      'hero.titleAccent': 'مو كلام تسويقي.',
      'hero.subtitle': 'في مِحور للأداء ما نبدّل قطع على العمياني؛ نقيس انحراف الأقراص بالملّي، نضبط زوايا المحاور بالليزر، ونختبر العزم الفعلي على الداينو تحت حمل مضبوط.',
      'hero.ctaPrimary': 'احجز جلسة فحص ومعايرة',
      'hero.ctaSecondary': 'جرّب فحص أشعة الكاليبر',
      'xray.title': 'اكشف الهندسة الداخلية بالمقياس الميكانيكي',
      'xray.lead': 'اسحب شريط المعايرة أو اختر نقطة الفحص لمطابقة الهاردوير الحقيقي مع مخطط التفاوتات الهندسية (CAD).',
      'xray.preset0': '0% واقعي',
      'xray.preset50': '45% تشخيص',
      'xray.preset100': '100% مخطط CAD',
      'xray.sliderLabel': 'نسبة الكشف بالأشعة السينية',
      'bays.title': 'مسارات الورشة ومنحنى الأداء تحت الحمل',
      'dyno.title': 'اختبر أنماط المعايرة على الداينو (محاكاة تفاعلية)',
      'dyno.torqueLabel': 'أقصى عزم (محاكاة)',
      'dyno.powerLabel': 'القوة عند العجل (محاكاة)',
      'dyno.camberLabel': 'زاوية الكامبر',
      'dyno.biasLabel': 'توزيع الكبح',
      'garage.title': 'بيئة خرسانية نظيفة وأدوات معايرة بالملّي',
      'garage.lead': 'انضباط مساحة العمل ينعكس مباشرة على جودة التجميع: أرضيات مستوية لقياس الارتفاع، ومفاتيح عزم رقمية معتمدة لكل مسمار.',
      'garage.spec1Key': 'دقة استواء أرضية الميزان (تصوّري)',
      'garage.spec2Key': 'مرجع معايرة العزم (عرض تصوّري)',
      'garage.spec3Key': 'توثيق التسليم',
      'garage.spec3Val': 'تقرير قراءات تجريبي قبل وبعد الفحص',
      'booking.title': 'جاهز تدخل سيارتك مسار الفحص الهندسي؟',
      'booking.lead': 'احجز موعداً فردياً لمسار التعليق، فحص الفرامل الكربونية، أو جلسة معايرة كاملة على الداينو.',
      'booking.locLabel': 'الموقع المفاهيمي',
      'booking.locVal': 'الرياض — حي القيروان / منطقة الأداء',
      'booking.hoursLabel': 'ساعات العمل',
      'booking.hoursVal': 'السبت – الخميس | ١٢:٠٠ ظهراً – ٩:٠٠ مساءً',
      'booking.cta': 'طلب حجز مسار الفحص',
      'footer.desc': 'عرض مفاهيمي لورشة هندسة وأداء سيارات فاخرة',
      'footer.conceptNote': 'مشروع عرض غير تجاري',
      'footer.provenance': 'البيانات الفنية والقياسات المعروضة جزء من المشروع التصوّري وليست قياسات لعميل حقيقي.',
      'modal.title': 'حجز مسار فحص ومعايرة',
      'modal.subtitle': 'نموذج تجريبي تفاعلي لمعاينة تجربة حجز الورشة.',
      'modal.carLabel': 'طراز السيارة والسنة',
      'modal.phoneLabel': 'رقم الجوال',
      'modal.bayLabel': 'المسار المطلوب',
      'modal.opt1': 'BAY 01 — وزنية الشاصي والمحاور بالليزر',
      'modal.opt2': 'BAY 02 — فحص منظومة الفرامل الكربونية',
      'modal.opt3': 'BAY 03 — معايرة المساعدات والتعليق',
      'modal.opt4': 'BAY 04 — جلسة قياس العزم على الداينو',
      'modal.submit': 'تسجيل الطلب التجريبي'
    },
    en: {
      'brand.name': 'MIHWAR PERFORMANCE',
      'brand.tag': 'Motorsport Engineering — Concept Project',
      'nav.xray': 'CAD X-Ray Lab',
      'nav.bays': 'Bay Rail & Dyno',
      'nav.garage': 'Tooling & Specs',
      'nav.booking': 'Reserve Bay',
      'nav.cta': 'Book Diagnostic Bay',
      'hero.telemetryRight': 'CONCEPT PROJECT // DEMO TELEMETRY',
      'hero.kicker': 'Chassis, Carbon Brakes & Dyno Calibration — Zero Guesswork',
      'hero.titleMain': 'Verified torque figures,',
      'hero.titleAccent': 'never showroom hype.',
      'hero.subtitle': 'At Mihwar Performance, we never swap parts blindly. Every vehicle starts with dial-indicator rotor checks, laser chassis geometry, and load-cell dyno telemetry.',
      'hero.ctaPrimary': 'Book Diagnostic Session',
      'hero.ctaSecondary': 'Inspect CAD Brake X-Ray',
      'xray.title': 'Peel Back Hardware to Expose CAD Tolerances',
      'xray.lead': 'Drag the mechanical caliper slider or pick a checkpoint to cross-reference live brake hardware against CAD engineering tolerances.',
      'xray.preset0': '0% Photoreal',
      'xray.preset50': '45% Split Scan',
      'xray.preset100': '100% CAD Blueprint',
      'xray.sliderLabel': 'CAD X-Ray Split Ratio',
      'bays.title': 'Horizontal Workshop Bays & Load-Cell Dyno',
      'dyno.title': 'Switch Live Dyno Calibration Profiles (Simulation)',
      'dyno.torqueLabel': 'Peak Torque (Demo)',
      'dyno.powerLabel': 'Wheel Power (Demo)',
      'dyno.camberLabel': 'Target Camber',
      'dyno.biasLabel': 'Brake Bias',
      'garage.title': 'Honed Concrete Bay & Calibrated Concept Tooling',
      'garage.lead': 'Clean bay discipline translates directly to assembly precision: laser-leveled scales and digital torque wrenches logged per fastener.',
      'garage.spec1Key': 'Scale Pad Floor Level (Demo)',
      'garage.spec2Key': 'Torque Reference Spec (Demo)',
      'garage.spec3Key': 'Handover Dossier',
      'garage.spec3Val': 'Simulated Before & After Report',
      'booking.title': 'Ready to bring your chassis into the diagnostic bay?',
      'booking.lead': 'Schedule an individual laser alignment, carbon-ceramic brake check, or full load-cell dyno calibration session.',
      'booking.locLabel': 'Concept Facility',
      'booking.locVal': 'Riyadh — Al-Qirawan Performance District',
      'booking.hoursLabel': 'Bay Hours',
      'booking.hoursVal': 'Sat – Thu | 12:00 PM – 9:00 PM',
      'booking.cta': 'Reserve Diagnostic Bay',
      'footer.desc': 'Editorial concept flagship for a precision automotive performance workshop',
      'footer.conceptNote': 'Non-commercial concept showcase',
      'footer.provenance': 'Technical figures shown are fictional demonstration data created for this concept project.',
      'modal.title': 'Reserve a Diagnostic Bay',
      'modal.subtitle': 'Interactive concept prototype demonstrating workshop booking.',
      'modal.carLabel': 'Vehicle Make, Model & Year',
      'modal.phoneLabel': 'Mobile Number',
      'modal.bayLabel': 'Requested Bay',
      'modal.opt1': 'BAY 01 — Laser Chassis & Corner Weighting',
      'modal.opt2': 'BAY 02 — Carbon-Ceramic Brake Lab',
      'modal.opt3': 'BAY 03 — Billet Coilover & Damper Setup',
      'modal.opt4': 'BAY 04 — Load-Cell Dyno Calibration',
      'modal.submit': 'Submit Concept Request'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
    xrayPct: 45,
    activeHotspotId: 'hs-rotor',
    activeBayIdx: 0,
    activeDynoId: 'street',
    catalog: FALLBACK_CATALOG
  };

  function setXraySplit(pct) {
    var clamped = Math.max(0, Math.min(100, parseInt(pct, 10) || 0));
    state.xrayPct = clamped;
    var stage = document.getElementById('xrayStage');
    var range = document.getElementById('xrayRange');
    var label = document.getElementById('xrayPct');
    if (stage) stage.style.setProperty('--xray-split', clamped + '%');
    if (range) range.value = String(clamped);
    if (label) label.textContent = clamped + '%';

    document.querySelectorAll('[data-xray-preset]').forEach(function (btn) {
      var val = parseInt(btn.getAttribute('data-xray-preset') || '0', 10);
      btn.classList.toggle('is-active', Math.abs(val - clamped) <= 4);
    });
  }

  function ensureHotspotsBuilt() {
    var wrap = document.getElementById('xrayHotspots');
    var pills = document.getElementById('hotspotPills');
    if (!wrap || !pills) return;

    if (wrap.children.length === 0) {
      state.catalog.xrayHotspots.forEach(function (hs, idx) {
        var pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'hotspot-pin';
        pin.style.insetInlineStart = hs.x + '%';
        pin.style.insetBlockStart = hs.y + '%';
        pin.dataset.hotspotId = hs.id;
        var core = document.createElement('span');
        core.className = 'hotspot-pin-core';
        core.textContent = '0' + (idx + 1);
        pin.appendChild(core);
        wrap.appendChild(pin);

        var pbtn = document.createElement('button');
        pbtn.type = 'button';
        pbtn.className = 'hotspot-pill-btn bidi-ltr';
        pbtn.setAttribute('role', 'tab');
        pbtn.dataset.hotspotId = hs.id;
        pbtn.textContent = hs.code;
        pills.appendChild(pbtn);
      });

      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.hotspot-pin');
        if (btn) selectHotspot(btn.dataset.hotspotId);
      });

      pills.addEventListener('click', function (e) {
        var btn = e.target.closest('.hotspot-pill-btn');
        if (btn) selectHotspot(btn.dataset.hotspotId);
      });
    }

    Array.prototype.forEach.call(wrap.children, function (pin) {
      var hs = state.catalog.xrayHotspots.find(function (item) { return item.id === pin.dataset.hotspotId; });
      var active = pin.dataset.hotspotId === state.activeHotspotId;
      pin.classList.toggle('is-active', active);
      if (hs) pin.setAttribute('aria-label', hs.title[state.lang]);
    });

    Array.prototype.forEach.call(pills.children, function (btn) {
      var active = btn.dataset.hotspotId === state.activeHotspotId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function selectHotspot(hsId) {
    var hs = state.catalog.xrayHotspots.find(function (item) { return item.id === hsId; });
    if (!hs) return;
    state.activeHotspotId = hsId;

    var codeEl = document.getElementById('hotspotCode');
    var specEl = document.getElementById('hotspotSpec');
    var titleEl = document.getElementById('hotspotTitle');
    var labelEl = document.getElementById('hotspotMetricLabel');
    var valEl = document.getElementById('hotspotMetricVal');
    var detailEl = document.getElementById('hotspotDetail');

    if (codeEl) codeEl.textContent = hs.code;
    if (specEl) specEl.textContent = hs.spec;
    if (titleEl) titleEl.textContent = hs.title[state.lang];
    if (labelEl) labelEl.textContent = hs.metricLabel[state.lang];
    if (valEl) valEl.textContent = hs.metricValue;
    if (detailEl) detailEl.textContent = hs.detail[state.lang];

    ensureHotspotsBuilt();
  }

  function renderBays() {
    var track = document.getElementById('bayTrack');
    var tabs = document.getElementById('bayTabsRow');
    if (!track || !tabs) return;

    track.innerHTML = '';
    tabs.innerHTML = '';

    state.catalog.bays.forEach(function (bay, idx) {
      var slide = document.createElement('article');
      slide.className = 'bay-slide';

      var media = document.createElement('div');
      media.className = 'bay-slide-media';
      var img = document.createElement('img');
      img.src = bay.image;
      img.alt = bay.alt[state.lang];
      img.loading = 'eager';
      img.width = 1200;
      img.height = 800;
      media.appendChild(img);

      var body = document.createElement('div');
      body.className = 'bay-slide-body';
      var tag = document.createElement('span');
      tag.className = 'mono-kicker';
      tag.textContent = bay.code + ' // ' + bay.tag[state.lang];
      var h3 = document.createElement('h3');
      h3.className = 'bay-slide-title';
      h3.textContent = bay.title[state.lang];
      var metric = document.createElement('span');
      metric.className = 'bay-slide-metric bidi-ltr';
      metric.textContent = bay.metric;
      var p = document.createElement('p');
      p.className = 'dyno-note';
      p.textContent = bay.detail[state.lang];

      body.appendChild(tag);
      body.appendChild(h3);
      body.appendChild(metric);
      body.appendChild(p);
      slide.appendChild(media);
      slide.appendChild(body);
      track.appendChild(slide);

      var tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'bay-tab-btn' + (idx === state.activeBayIdx ? ' is-active' : '');
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', idx === state.activeBayIdx ? 'true' : 'false');
      tab.dataset.bayIdx = String(idx);

      var tabTitle = document.createElement('span');
      tabTitle.textContent = bay.tag[state.lang];
      var tabCode = document.createElement('span');
      tabCode.className = 'bidi-ltr';
      tabCode.textContent = '0' + (idx + 1);
      tab.appendChild(tabTitle);
      tab.appendChild(tabCode);
      tabs.appendChild(tab);
    });

    selectBay(state.activeBayIdx);
  }

  function selectBay(idx) {
    var total = state.catalog.bays.length;
    state.activeBayIdx = (idx + total) % total;
    var track = document.getElementById('bayTrack');
    var counter = document.getElementById('bayCounter');
    if (track) track.style.setProperty('--bay-idx', String(state.activeBayIdx));
    if (counter) counter.textContent = 'BAY 0' + (state.activeBayIdx + 1) + ' / 0' + total;

    document.querySelectorAll('.bay-tab-btn').forEach(function (btn, i) {
      var active = i === state.activeBayIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function ensureDynoModesBuilt() {
    var wrap = document.getElementById('dynoModes');
    if (!wrap) return;

    if (wrap.children.length === 0) {
      state.catalog.dynoModes.forEach(function (mode) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dyno-mode-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.dynoId = mode.id;
        wrap.appendChild(btn);
      });

      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.dyno-mode-btn');
        if (btn) selectDynoMode(btn.dataset.dynoId);
      });
    }

    Array.prototype.forEach.call(wrap.children, function (btn) {
      var mode = state.catalog.dynoModes.find(function (m) { return m.id === btn.dataset.dynoId; });
      if (!mode) return;
      var active = mode.id === state.activeDynoId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = mode.label[state.lang];
    });
  }

  var dynoRafId = 0;

  function animateNumericReadout(el, targetStr, suffix, reduced) {
    if (!el) return;
    var targetVal = parseInt(targetStr, 10);
    if (isNaN(targetVal) || reduced) {
      el.textContent = targetStr;
      return;
    }
    var currentVal = parseInt(el.textContent, 10);
    if (isNaN(currentVal) || currentVal === targetVal) {
      el.textContent = targetStr;
      return;
    }
    var start = performance.now();
    var duration = 340;
    function tick(now) {
      var progress = Math.max(0, Math.min(1, (now - start) / duration));
      var eased = 1 - Math.pow(1 - progress, 3);
      var val = Math.round(currentVal + (targetVal - currentVal) * eased);
      el.textContent = val + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        el.textContent = targetStr;
      }
    }
    window.requestAnimationFrame(tick);
  }

  function selectDynoMode(modeId, animateTrace) {
    var mode = state.catalog.dynoModes.find(function (m) { return m.id === modeId; });
    if (!mode) return;
    var switched = state.activeDynoId !== modeId || animateTrace === true;
    state.activeDynoId = modeId;

    var tPath = document.getElementById('dynoTorquePath');
    var pPath = document.getElementById('dynoPowerPath');
    var maskRect = document.getElementById('dynoMaskRect');
    var tVal = document.getElementById('dynoTorqueVal');
    var pVal = document.getElementById('dynoPowerVal');
    var cVal = document.getElementById('dynoCamberVal');
    var bVal = document.getElementById('dynoBiasVal');
    var note = document.getElementById('dynoModeNote');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (tPath) tPath.setAttribute('d', mode.torquePath);
    if (pPath) pPath.setAttribute('d', mode.powerPath);

    if (switched && !reduced && tPath && typeof tPath.getTotalLength === 'function') {
      if (dynoRafId) window.cancelAnimationFrame(dynoRafId);
      var len = Math.ceil(tPath.getTotalLength());
      tPath.style.transition = 'none';
      tPath.style.strokeDasharray = len + ' ' + len;
      tPath.style.strokeDashoffset = String(len);
      if (maskRect) maskRect.setAttribute('width', '0');
      tPath.getBoundingClientRect();
      var start = performance.now();
      var duration = 380;
      var step = function (now) {
        var t = Math.max(0, Math.min(1, (now - start) / duration));
        var ease = 1 - Math.pow(1 - t, 3);
        tPath.style.strokeDashoffset = Math.max(0, len * (1 - ease)).toFixed(1);
        if (maskRect) maskRect.setAttribute('width', Math.max(0, 480 * ease).toFixed(1));
        if (t < 1) {
          dynoRafId = window.requestAnimationFrame(step);
        } else {
          tPath.style.strokeDasharray = '';
          tPath.style.strokeDashoffset = '0';
          if (maskRect) maskRect.setAttribute('width', '480');
        }
      };
      dynoRafId = window.requestAnimationFrame(step);
    } else {
      if (tPath) {
        tPath.style.strokeDasharray = '';
        tPath.style.strokeDashoffset = '0';
      }
      if (maskRect) maskRect.setAttribute('width', '480');
    }

    animateNumericReadout(tVal, mode.torque, ' N·m', reduced || !switched);
    animateNumericReadout(pVal, mode.power, ' HP', reduced || !switched);
    if (cVal) cVal.textContent = mode.camber;
    if (bVal) bVal.textContent = mode.bias;
    if (note) note.textContent = mode.note[state.lang];

    ensureDynoModesBuilt();
  }

  function updateAriaLabels(lang) {
    var headerNav = document.querySelector('.header-nav');
    var menuBtn = document.getElementById('mobileMenuBtn');
    var drawerClose = document.getElementById('drawerCloseBtn');
    var drawerPanel = document.querySelector('.drawer-panel');
    var langBtn = document.getElementById('langToggle');
    var modalClose = document.querySelector('#bookingModal .drawer-close-btn');
    var prevBtn = document.getElementById('bayPrevBtn');
    var nextBtn = document.getElementById('bayNextBtn');
    var prevArrow = document.getElementById('bayPrevArrow');
    var nextArrow = document.getElementById('bayNextArrow');

    if (headerNav) headerNav.setAttribute('aria-label', lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation');
    if (menuBtn) menuBtn.setAttribute('aria-label', lang === 'ar' ? 'فتح القائمة' : 'Open menu');
    if (drawerClose) drawerClose.setAttribute('aria-label', lang === 'ar' ? 'إغلاق القائمة' : 'Close menu');
    if (drawerPanel) drawerPanel.setAttribute('aria-label', lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation');
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (modalClose) modalClose.setAttribute('aria-label', lang === 'ar' ? 'إغلاق النافذة' : 'Close dialog');
    if (prevBtn) prevBtn.setAttribute('aria-label', lang === 'ar' ? 'المسار السابق' : 'Previous Bay');
    if (nextBtn) nextBtn.setAttribute('aria-label', lang === 'ar' ? 'المسار التالي' : 'Next Bay');
    if (prevArrow) prevArrow.textContent = lang === 'ar' ? '→' : '←';
    if (nextArrow) nextArrow.textContent = lang === 'ar' ? '←' : '→';
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('mihwar_auto_lang', state.lang); } catch (e) {}

    document.title = state.lang === 'ar'
      ? 'مِحور للأداء — ورشة هندسة وضبط السيارات | مشروع تجريبي'
      : 'MIHWAR PERFORMANCE — Motorsport Engineering & Dyno Lab | Concept Project';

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

    var carInput = document.getElementById('vehicleModel');
    if (carInput) {
      carInput.placeholder = state.lang === 'ar'
        ? carInput.getAttribute('data-placeholder-ar')
        : carInput.getAttribute('data-placeholder-en');
    }

    updateAriaLabels(state.lang);
    selectHotspot(state.activeHotspotId);
    renderBays();
    selectDynoMode(state.activeDynoId);
  }

  function setupOverlays() {
    var drawer = document.getElementById('mobileNavDrawer');
    var menuBtn = document.getElementById('mobileMenuBtn');
    var modal = document.getElementById('bookingModal');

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
      var input = document.getElementById('vehicleModel');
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

    var form = document.getElementById('bookingForm');
    var feedback = document.getElementById('formFeedback');
    var carInput = document.getElementById('vehicleModel');
    var phoneInput = document.getElementById('ownerPhone');

    [carInput, phoneInput].forEach(function (inp) {
      if (inp) {
        inp.addEventListener('input', function () {
          inp.removeAttribute('aria-invalid');
        });
      }
    });

    if (form && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var carVal = carInput ? carInput.value.trim() : '';
        var phoneVal = phoneInput ? phoneInput.value.trim() : '';

        if (!carVal && carInput) carInput.setAttribute('aria-invalid', 'true');
        if (!phoneVal && phoneInput) phoneInput.setAttribute('aria-invalid', 'true');

        if (!carVal || !phoneVal) {
          feedback.removeAttribute('hidden');
          feedback.classList.add('is-error');
          feedback.textContent = state.lang === 'ar'
            ? 'يرجى إدخال طراز السيارة ورقم الجوال لمعاينة تأكيد الموعد.'
            : 'Please enter vehicle model and mobile number to preview the bay confirmation.';
          return;
        }

        if (carInput) carInput.removeAttribute('aria-invalid');
        if (phoneInput) phoneInput.removeAttribute('aria-invalid');
        feedback.removeAttribute('hidden');
        feedback.classList.remove('is-error');
        feedback.textContent = state.lang === 'ar'
          ? 'تم تسجيل طلب الفحص التجريبي لمركبة ' + carVal + ' (نموذج عرض مفاهيمي).'
          : 'Concept bay reservation logged for ' + carVal + ' (interactive prototype demonstration only).';
        form.reset();
      });
    }
  }

  function setupInteractions() {
    var range = document.getElementById('xrayRange');
    if (range) {
      range.addEventListener('input', function (e) {
        setXraySplit(e.target.value);
      });
    }

    document.querySelectorAll('[data-xray-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setXraySplit(btn.getAttribute('data-xray-preset'));
      });
    });

    var prevBtn = document.getElementById('bayPrevBtn');
    var nextBtn = document.getElementById('bayNextBtn');
    var tabsRow = document.getElementById('bayTabsRow');
    if (prevBtn) prevBtn.addEventListener('click', function () { selectBay(state.activeBayIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { selectBay(state.activeBayIdx + 1); });
    if (tabsRow) {
      tabsRow.addEventListener('click', function (e) {
        var btn = e.target.closest('.bay-tab-btn');
        if (btn) selectBay(parseInt(btn.dataset.bayIdx || '0', 10));
      });
    }

    // CSS 3D Hero Card Pointer Tilt (Fine Pointers Only)
    var stage3d = document.getElementById('heroStage3d');
    var card3d = document.getElementById('heroCard3d');
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (stage3d && card3d && fine && !reduced) {
      stage3d.addEventListener('pointermove', function (e) {
        var r = stage3d.getBoundingClientRect();
        var rx = (((e.clientY - r.top) / r.height) - 0.5) * -6;
        var ry = (((e.clientX - r.left) / r.width) - 0.5) * 6;
        card3d.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        card3d.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      }, { passive: true });
      stage3d.addEventListener('pointerleave', function () {
        card3d.style.setProperty('--rx', '0deg');
        card3d.style.setProperty('--ry', '0deg');
      });
    }

    // Global Scroll Progress
    var progressBar = document.getElementById('scrollProgressBar');
    var ticking = false;
    var updateScroll = function () {
      ticking = false;
      var scrollTop = window.scrollY || window.pageYOffset || 0;
      var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      if (progressBar) progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();
  }

  function init() {
    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ar' ? 'en' : 'ar');
      });
    }

    applyLanguage(state.lang);
    setXraySplit(45);
    setupOverlays();
    setupInteractions();

    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('./data/catalog.json')
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && Array.isArray(data.xrayHotspots) && Array.isArray(data.bays) && Array.isArray(data.dynoModes)) {
            state.catalog = data;
            selectHotspot(state.activeHotspotId);
            renderBays();
            selectDynoMode(state.activeDynoId);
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
