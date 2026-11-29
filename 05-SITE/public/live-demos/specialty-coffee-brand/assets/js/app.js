(function () {
  'use strict';

  var FALLBACK_CATALOG = {
    roastStages: [
      {
        id: 'green',
        index: '01',
        theme: 'green',
        image: './assets/images/green-bean-macro.webp',
        alt: {
          ar: 'حبوب قهوة خضراء غير محمّصة على حجر داكن بإضاءة صباحية',
          en: 'Raw unroasted green coffee beans spaced cleanly across dark slate stone'
        },
        chipLabel: { ar: '01 خضراء', en: '01 GREEN' },
        phaseLabel: {
          ar: 'بداية التحوّل · الحبة الخضراء (عرض تصوّري)',
          en: 'STAGE 01 · GREEN BEAN ENTRY (CONCEPT)'
        },
        title: {
          ar: 'برودة البذرة قبل ما تلمس النار',
          en: 'Cool Dense Seed Before Drum Heat'
        },
        copy: {
          ar: 'هنا الحبة محتفظة بكامل رطوبتها وكثافتها العشبية. ما فيه كراميل ولا دخان؛ مجرد بداية صافية تنتظر أول دفقة حرارة جافة.',
          en: 'Dense moisture holds tight inside pale cellular walls—clean botanical grip waiting to absorb the first dry charge of drum warmth.'
        },
        tempDisplay: '165°C ~ DEMO',
        timeDisplay: '01:40',
        dotCoords: { x: 68, y: 190 },
        curvePath: 'M 24 198 C 90 198, 160 192, 230 164 C 310 132, 390 105, 456 88',
        notes: {
          ar: ['قوام كثيف (تصوّري)', 'نضارة عشبية (تصوّري)', 'حرارة ابتدائية'],
          en: ['High Density (Concept)', 'Clean Botanical', 'Charge Heat']
        }
      },
      {
        id: 'yellowing',
        index: '02',
        theme: 'yellowing',
        image: './assets/images/roasting-heat-texture.webp',
        alt: {
          ar: 'حبوب قهوة تتقلّب داخل صينية التبريد المعدنية المصقولة مع وهج نحاسي دافئ',
          en: 'Coffee beans turning in brushed steel cooling drum tray bathed in copper ember light'
        },
        chipLabel: { ar: '02 الاصفرار', en: '02 YELLOWING' },
        phaseLabel: {
          ar: 'تبخّر الرطوبة · مرحلة الاصفرار (عرض تصوّري)',
          en: 'STAGE 02 · DRYING & MAILLARD SHIFT (CONCEPT)'
        },
        title: {
          ar: 'لما يتغيّر اللون وتطلع ريحة الخبز الدافي',
          en: 'Moisture Leaves and Toasted Warmth Begins'
        },
        copy: {
          ar: 'الحبة تفقد بخارها وتتحول من الأخضر الباهت للذهبي المطفّى. تبدأ السكريات تتفكك بهدوء وتستعد لأول طقّة في الحمصة.',
          en: 'Green fades through dry hay toward warm ambered gold as steam escapes and early toasted aromatics replace grassy resistance.'
        },
        tempDisplay: '184°C ~ DEMO',
        timeDisplay: '05:15',
        dotCoords: { x: 185, y: 162 },
        curvePath: 'M 24 198 C 95 194, 155 178, 225 142 C 305 102, 388 86, 456 68',
        notes: {
          ar: ['لوز محمّص (تصوّري)', 'خبز دافئ', 'تبخّر متزن'],
          en: ['Toasted Almond (Concept)', 'Warm Crust', 'Dry Shift']
        }
      },
      {
        id: 'first-crack',
        index: '03',
        theme: 'first-crack',
        image: './assets/images/first-crack-beans.webp',
        alt: {
          ar: 'حبوب قهوة محمصة عند الطقّة الأولى تظهر عليها الشقوق الدقيقة وإضاءة نحاسية على صخر بركاني',
          en: 'Medium-light roasted specialty beans fissuring at first crack under warm copper drum rim light'
        },
        chipLabel: { ar: '03 الطقّة الأولى', en: '03 FIRST CRACK' },
        phaseLabel: {
          ar: 'انفتاح الألياف · الطقّة الأولى (عرض تصوّري)',
          en: 'STAGE 03 · EXOTHERMIC FIRST CRACK (CONCEPT)'
        },
        title: {
          ar: 'اللحظة اللي ينكسر فيها صمت الحمصة',
          en: 'Steam Pressure Opens the Cellular Seams'
        },
        copy: {
          ar: 'يرتفع الضغط الداخلي وتنفتح الحبة بصوت مسموع، فتتضح إيحاءات قشر الحمضيات والكرز المجفف مع توازن حموضة ناعمة.',
          en: 'Built-up vapor releases through crisp audible fractures, lifting conceptual citrus peel clarity and dried cherry sweetness.'
        },
        tempDisplay: '198°C ~ DEMO',
        timeDisplay: '08:30',
        dotCoords: { x: 318, y: 106 },
        curvePath: 'M 24 198 C 100 188, 175 156, 265 118 C 340 86, 404 64, 456 48',
        notes: {
          ar: ['قشر حمضيات (تصوّري)', 'كرز مجفف (تصوّري)', 'حلاوة متزنة'],
          en: ['Citrus Peel (Concept)', 'Dried Cherry (Concept)', 'Crisp Balance']
        }
      },
      {
        id: 'development',
        index: '04',
        theme: 'development',
        image: './assets/images/roasted-bean-macro.webp',
        alt: {
          ar: 'حبوب قهوة محمصة بلون داكن غير لامع فوق صخر بركاني بإضاءة نحاسية',
          en: 'Matte medium-dark roasted coffee beans resting on porous volcanic charcoal stone'
        },
        chipLabel: { ar: '04 التطوير', en: '04 DEVELOPMENT' },
        phaseLabel: {
          ar: 'اكتمال القوام · التطوير النهائي (عرض تصوّري)',
          en: 'STAGE 04 · DEVELOPMENT & DROP (CONCEPT)'
        },
        title: {
          ar: 'ثبات الكاكاو والكرمل قبل التبريد المباشر',
          en: 'Cocoa Body Locked Right Before the Cooling Drop'
        },
        copy: {
          ar: 'نوقف الحرارة قبل ما يظهر أي احتراق أو زيت سطحي؛ تبقى الحبة مطفّية وناضجة بطعم الكاكاو الداكن ونعومة تدوم.',
          en: 'Dropped onto cool steel before harsh char or surface oil emerges—leaving dry matte texture anchored in cocoa nib and caramel depth.'
        },
        tempDisplay: '209°C ~ DEMO',
        timeDisplay: '10:15',
        dotCoords: { x: 438, y: 46 },
        curvePath: 'M 24 198 C 104 185, 195 148, 290 96 C 355 62, 412 48, 456 42',
        notes: {
          ar: ['كاكاو داكن (تصوّري)', 'كرمل ناعم (تصوّري)', 'سطح جاف متوازن'],
          en: ['Cocoa Depth (Concept)', 'Clean Caramel (Concept)', 'Matte Finish']
        }
      }
    ],
    brewModes: [
      {
        id: 'espresso',
        label: { ar: 'إسبريسو', en: 'ESPRESSO' },
        image: './assets/images/extraction-closeup.webp',
        alt: {
          ar: 'استخلاص إسبريسو بكريمة ذهبية متداخلة من بورتافلتر مكشوف في كوب سيراميك داكن',
          en: 'Tiger-striped honey espresso extracting from naked steel portafilter into matte charcoal ceramic cup'
        },
        title: { ar: 'ضغط مركّز يطلع الكريمة على أصولها', en: 'Compressed Honey Flow & Dense Crema' },
        copy: {
          ar: 'استخلاص قصير وكثيف ينزل بخيط عسلي متماسك، يركّز الكاكاو والكرمل في رشفة ثقيلة وموزونة داخل الفخار الداكن.',
          en: 'Cohesive honeyed viscosity falling cleanly out of brushed steel mesh to concentrate cocoa density and velvety texture.'
        },
        ratio: '1:2 DEMO',
        pressure: '9 BAR DEMO',
        duration: '28s DEMO',
        flowWidth: 3.4,
        bodyScore: 92,
        clarityScore: 64,
        sweetnessScore: 86,
        wavePath: 'M 20 38 C 130 38, 175 120, 230 165 C 285 205, 360 198, 440 202'
      },
      {
        id: 'v60',
        label: { ar: 'ترشيح مخروطي', en: 'POUR-OVER' },
        image: './assets/images/steam-cup-atmosphere.webp',
        alt: {
          ar: 'كوب سيراميك داكن بقهوة سوداء صافية يتصاعد منه بخار صباحي ناعم فوق حجر فاتح',
          en: 'Matte dark stoneware cup filled with clear filter black coffee steaming on pale honed limestone'
        },
        title: { ar: 'صفاء الفلتر الورقي وإشراقة الفاكهة', en: 'Paper-Filtered Clarity & Lifted Citrus' },
        copy: {
          ar: 'صبّ متقطع بالجاذبية عبر فلتر غير مبيّض يفصل الشوائب ويعطي كوب صافي يبين فيه قشر الحمضيات والكرز بوضوح.',
          en: 'Gravity-led percolation across unbleached paper separating oils cleanly to reveal translucent stone fruit and toasted almond.'
        },
        ratio: '1:16 DEMO',
        pressure: 'GRAVITY',
        duration: '02:45 DEMO',
        flowWidth: 1.9,
        bodyScore: 52,
        clarityScore: 94,
        sweetnessScore: 82,
        wavePath: 'M 20 55 C 120 75, 195 100, 270 132 C 345 162, 405 170, 440 175'
      },
      {
        id: 'cold-steep',
        label: { ar: 'تخمير بارد', en: 'COLD STEEP' },
        image: './assets/images/cold-steep-carafe.webp',
        alt: {
          ar: 'إبريق زجاجي بارد بقهوة مخمرة على البارد بجانب كوب فخاري داكن على حجر جيري',
          en: 'Chilled amber cold-steep brew inside unbranded glass carafe beside matte charcoal ceramic tasting cup'
        },
        title: { ar: 'نقع بارد بطيء بدون مرارة', en: 'Unhurried Ambient Immersion Without Sharpness' },
        copy: {
          ar: 'استخلاص طويل بدرجة الغرفة يسحب الحلاوة والكرمل بهدوء ويترك المرارة برا الكوب، ناعم ومستقر في التقديم.',
          en: 'Extended cool extraction drawing mellow cocoa sweetness with minimal sharp acidity for steady, clean pouring.'
        },
        ratio: '1:10 DEMO',
        pressure: 'IMMERSION',
        duration: '14h DEMO',
        flowWidth: 2.6,
        bodyScore: 76,
        clarityScore: 78,
        sweetnessScore: 90,
        wavePath: 'M 20 118 C 110 120, 210 130, 310 144 C 380 154, 415 156, 440 158'
      }
    ],
    releases: [
      {
        id: 'waqd-espresso',
        code: 'WAQD 01',
        title: { ar: 'وَقْد ٠١ — حمصة الإسبريسو', en: 'WAQD 01 — Espresso Roast' },
        tag: { ar: 'إصدار تصوّري · قوام ممتلئ', en: 'CONCEPT RELEASE · BALANCED CREMA' },
        image: './assets/images/roasted-bean-macro.webp',
        alt: {
          ar: 'حبوب وَقد الأولى بحمصة متوسطة داكنة مطفّية فوق حجر أسود',
          en: 'WAQD 01 matte medium-dark roasted coffee beans on dark basalt stone'
        },
        summary: {
          ar: 'حمص تصوّري موجّه للضغط العالي؛ كاكاو داكن، كرمل، ونهاية لوزية دافئة متماسكة في الكوب المفرد أو مع الحليب.',
          en: 'Conceptual profile developed specifically for high-pressure extraction—cocoa body, caramel roundness, and a clean toasted almond tail.'
        },
        notes: { ar: ['كاكاو (تصوّري)', 'كرمل', 'لوز محمّص'], en: ['Cocoa (Concept)', 'Caramel', 'Toasted Almond'] }
      },
      {
        id: 'waqd-filter',
        code: 'WAQD 02',
        title: { ar: 'وَقْد ٠٢ — حمصة الترشيح', en: 'WAQD 02 — Filter Roast' },
        tag: { ar: 'إصدار تصوّري · صفاء فاتح', en: 'CONCEPT RELEASE · PAPER FILTER' },
        image: './assets/images/ceramic-cup-detail.webp',
        alt: {
          ar: 'فنجان فخاري داكن بجوار ورق ترشيح أبيض طبيعي',
          en: 'Matte dark ceramic cup paired with unbleached paper filter fold on warm stone'
        },
        summary: {
          ar: 'تطوير أخف بعد الطقّة الأولى لإبراز نقاوة قشر الحمضيات وحلاوة الكرز المجفف عبر الصبّ اليدوي.',
          en: 'Stopped swiftly after first crack to keep paper-filtered clarity focused on citrus peel brightness and dried cherry sweetness.'
        },
        notes: { ar: ['قشر حمضيات (تصوّري)', 'كرز مجفف', 'حلاوة شاي'], en: ['Citrus Peel (Concept)', 'Dried Cherry', 'Crisp Tea Body'] }
      },
      {
        id: 'waqd-seasonal',
        code: 'WAQD 03',
        title: { ar: 'وَقْد ٠٣ — مفهوم موسمي هادئ', en: 'WAQD 03 — Seasonal Concept' },
        tag: { ar: 'دراسة تصوّرية · تحميص تجريبي', en: 'CONCEPT STUDY · DUAL PROFILE' },
        image: './assets/images/roasting-heat-texture.webp',
        alt: {
          ar: 'حبوب قهوة موسمية تصورية في صينية التبريد المعدنية المصقولة',
          en: 'Seasonal concept roasted coffee beans cooling on brushed perforated steel'
        },
        summary: {
          ar: 'توازن تجريبي يجمع نظافة الترشيح مع عمق القوام في القهوة السوداء أو التخمير البارد بدون تكلف.',
          en: 'Experimental middle-point curve engineered in this concept study to cross gracefully from morning filter to quiet cold steep.'
        },
        notes: { ar: ['توازن مزدوج (تصوّري)', 'فواكه داكنة', 'قوام متوسط'], en: ['Dual Balance (Concept)', 'Dark Orchard', 'Silky Medium'] }
      }
    ]
  };

  var STRINGS = {
    ar: {
      'brand.name': 'وَقْد',
      'brand.tag': 'مشروع تصوّري · تحميص واستخلاص',
      'nav.tastingBtn': 'منضدة التذوّق',
      'nav.hero': 'الصبّة الأولى',
      'nav.roast': 'منحنى التحميص',
      'nav.extraction': 'معايرة الاستخلاص',
      'nav.material': 'الخزف والإصدارات',
      'nav.ritual': 'طقوس الصباح',
      'hero.kicker': 'مشروع تصوّري · التحميص كحرارة واستخلاص',
      'hero.title': 'قبل ما يبدأ الصبّ… تبدأ الحرارة تحكي.',
      'hero.subtitle': 'دراسة حسّية لحركة القهوة من حبة خضراء باردة لين خيط كريمة ذهبية نازل في فخار أسود مطفّى. بدون مبالغة؛ بس حرارة مضبوطة، معدن، وبخار.',
      'hero.ctaPrimary': 'ادخل منحنى التحميص',
      'hero.ctaSecondary': 'جرّب دعوة التذوّق',
      'hero.stat1Label': 'مسار التحميص التصوّري',
      'hero.stat2Label': 'ضغط المعايرة الافتراضي',
      'roast.title': 'منحنى التحميص: كيف يتحوّل الأخضر لقوام داكن',
      'roast.lead': 'تنقّل بين مراحل الحمصة التصوّرية الأربع لتشوف تغيّر الحرارة، لون الحبة، والمنحنى الحراري لحظة بلحظة.',
      'roast.svgBanner': 'منحنى الحرارة التصوّري · DEMO',
      'extraction.title': 'الاستخلاص: توازن الضغط مع الوقت',
      'extraction.lead': 'اختر طريقة التحضير لتعاين كيف تتبدّل كثافة التدفق ونسبة العائد داخل الكوب الواحد في هذه التجربة التصوّرية.',
      'extraction.ratioLbl': 'النسبة (تصوّري)',
      'extraction.pressLbl': 'الضغط',
      'extraction.timeLbl': 'الزمن',
      'extraction.svgBanner': 'تدفق الاستخلاص · DEMO',
      'extraction.bodyMeter': 'القوام (تصوّري)',
      'extraction.clarityMeter': 'الصفاء (تصوّري)',
      'extraction.sweetMeter': 'الحلاوة (تصوّري)',
      'material.title': 'حِرفة الفخار الداكن وحمصات وَقد التصوّرية',
      'material.lead': 'خامات ملموسة تحفظ حرارة الكوب بدون تكلف: طين فخاري خام القاعدة، فلتر ورقي غير مبيّض، وثلاث قراءات تحميص مفاهيمية.',
      'material.plate1Title': 'ثبات الحرارة والبخار',
      'material.plate1Desc': 'سماكة الفخار تحفظ دفء القهوة وتوجّه البخار الصاعد بهدوء.',
      'material.plate2Title': 'حجر مسامي وورق طبيعي',
      'material.plate2Desc': 'التقاء الفخار الخام مع ملمس الورق غير المبيّض في ضوء الصباح.',
      'ritual.title': 'كوب الصباح ما يحتاج ضجة؛ يحتاج حرارة موزونة.',
      'ritual.lead': 'جرّب نموذج الدعوة التفاعلية لمنضدة تذوّق «وَقْد» وحدّد أسلوبك المفضّل لمعاينة رحلة الاختيار في هذه التجربة التصوّرية.',
      'ritual.cta': 'احجز تجربة منضدة التذوّق (عرض تجريبي)',
      'footer.desc': 'محمصة قهوة مختصة وتجربة استخلاص رقمية',
      'footer.conceptTag': 'مشروع تصوّري غير تجاري',
      'footer.provenance': 'تنويه: جميع منحنيات التحميص، درجات الحرارة، نسب التحضير، ونكهات التذوّق المعروضة هي بيانات افتراضية تصوّرية لأغراض عرض البورتفوليو فقط، ولا تمثّل محمصة قائمة أو ادعاءات منشأ ومزارع أو تقييمات SCA حقيقية.',
      'modal.title': 'منضدة التذوّق — معاينة تصوّرية',
      'modal.subtitle': 'نموذج تجريبي لاستعراض تجربة اختيار أسلوب التحضير.',
      'modal.nameLbl': 'الاسم',
      'modal.emailLbl': 'البريد الإلكتروني',
      'modal.releaseLbl': 'الإصدار التصوّري المفضّل',
      'modal.opt1': 'وَقْد ٠١ — حمصة الإسبريسو',
      'modal.opt2': 'وَقْد ٠٢ — حمصة الترشيح',
      'modal.opt3': 'وَقْد ٠٣ — مفهوم موسمي هادئ',
      'modal.submit': 'معاينة تأكيد الطلب التجريبي'
    },
    en: {
      'brand.name': 'WAQD',
      'brand.tag': 'CONCEPT PROJECT · ROAST & EXTRACTION',
      'nav.tastingBtn': 'Tasting Bar',
      'nav.hero': 'First Pour',
      'nav.roast': 'Roast Curve',
      'nav.extraction': 'Brew Calibration',
      'nav.material': 'Stoneware & Releases',
      'nav.ritual': 'Morning Ritual',
      'hero.kicker': 'CONCEPT PROJECT · HEAT, ROAST & EXTRACTION',
      'hero.title': 'Heat speaks long before the espresso meets ceramic.',
      'hero.subtitle': 'A tactile conceptual study following one coffee from cool green seed into viscous tiger-striped crema hitting matte charcoal stoneware.',
      'hero.ctaPrimary': 'Explore Roast Curve',
      'hero.ctaSecondary': 'Tasting Bar Preview',
      'hero.stat1Label': 'Conceptual Roast Window',
      'hero.stat2Label': 'Demo Calibration Target',
      'roast.title': 'Roast Curve: Watching Green Density Turn to Cocoa',
      'roast.lead': 'Step through four conceptual drum phases to shift thermal ambiance, bean photography, and curve coordinates live.',
      'roast.svgBanner': 'THERMAL ROAST CURVE // DEMO',
      'extraction.title': 'Extraction Ritual: Balancing Pressure & Time',
      'extraction.lead': 'Switch calibration profiles to inspect how stream viscosity, brew ratio, and flavor clarity shift across the single vessel.',
      'extraction.ratioLbl': 'RATIO (CONCEPT)',
      'extraction.pressLbl': 'PRESSURE',
      'extraction.timeLbl': 'DURATION',
      'extraction.svgBanner': 'EXTRACTION STREAM // DEMO',
      'extraction.bodyMeter': 'Body (Concept)',
      'extraction.clarityMeter': 'Clarity (Concept)',
      'extraction.sweetMeter': 'Sweetness (Concept)',
      'material.title': 'Dark Stoneware Craft & WAQD Concept Roasts',
      'material.lead': 'Honest tactile surfaces built to hold morning warmth: raw clay cup bases, unbleached paper folds, and three conceptual profiles.',
      'material.plate1Title': 'Thermal Ceramic Weight',
      'material.plate1Desc': 'Heavy matte walls preserve temperature while channeling delicate morning steam.',
      'material.plate2Title': 'Unglazed Clay & Paper',
      'material.plate2Desc': 'Porous terracotta base meeting folded natural filter paper in grazing daylight.',
      'ritual.title': 'Morning coffee needs no performance—only steady heat.',
      'ritual.lead': 'Open the interactive conceptual tasting invitation for WAQD to preview preferred roast calibration.',
      'ritual.cta': 'Preview Tasting Bar Request (Demo)',
      'footer.desc': 'Editorial specialty roastery & extraction concept',
      'footer.conceptTag': 'Non-commercial concept project',
      'footer.provenance': 'Disclaimer: All roast temperatures, brew ratios, tasting notes, and seasonal releases displayed are fictional demo data built solely for portfolio demonstration—not a live roastery, farm sourcing claim, harvest year, or SCA score.',
      'modal.title': 'Tasting Bar — Concept Preview',
      'modal.subtitle': 'Interactive prototype demonstrating a roast calibration inquiry.',
      'modal.nameLbl': 'Name',
      'modal.emailLbl': 'Email Address',
      'modal.releaseLbl': 'Preferred Concept Release',
      'modal.opt1': 'WAQD 01 — Espresso Roast',
      'modal.opt2': 'WAQD 02 — Filter Roast',
      'modal.opt3': 'WAQD 03 — Seasonal Concept',
      'modal.submit': 'Preview Concept Request'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
    roastId: 'green',
    brewId: 'espresso',
    releaseId: 'waqd-espresso',
    catalog: FALLBACK_CATALOG,
    userSelectedRoast: false
  };

  var curveRafId = 0;

  function runOpeningSequence() {
    var root = document.documentElement;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (root.getAttribute('data-capture') === 'stitch' || reduced) {
      root.classList.add('hero-steam', 'hero-title-in', 'intro-done');
      return;
    }
    window.setTimeout(function () { root.classList.add('hero-steam'); }, 450);
    window.setTimeout(function () { root.classList.add('hero-title-in'); }, 1150);
    window.setTimeout(function () { root.classList.add('intro-done'); }, 1950);
  }

  function drawAnimatedSvgPath(pathEl, dStr, instant) {
    if (!pathEl) return;
    pathEl.setAttribute('d', dStr);
    if (instant || typeof pathEl.getTotalLength !== 'function') {
      pathEl.style.strokeDasharray = '';
      pathEl.style.strokeDashoffset = '0';
      return;
    }
    if (curveRafId) window.cancelAnimationFrame(curveRafId);
    var len = Math.ceil(pathEl.getTotalLength());
    pathEl.style.strokeDasharray = len + ' ' + len;
    pathEl.style.strokeDashoffset = String(len);
    var start = performance.now();
    var dur = 480;
    var tick = function (now) {
      var p = Math.max(0, Math.min(1, (now - start) / dur));
      var ease = 1 - Math.pow(1 - p, 3);
      pathEl.style.strokeDashoffset = Math.max(0, len * (1 - ease)).toFixed(1);
      if (p < 1) {
        curveRafId = window.requestAnimationFrame(tick);
      } else {
        pathEl.style.strokeDasharray = '';
        pathEl.style.strokeDashoffset = '0';
      }
    };
    curveRafId = window.requestAnimationFrame(tick);
  }

  function ensureRoastChips() {
    var wrap = document.getElementById('roastChips');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.roastStages.forEach(function (st) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'roast-chip';
        btn.setAttribute('role', 'tab');
        btn.dataset.roastId = st.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.roast-chip');
        if (btn) {
          state.userSelectedRoast = true;
          selectRoastStage(btn.dataset.roastId, true);
        }
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var st = state.catalog.roastStages.find(function (s) { return s.id === btn.dataset.roastId; });
      if (!st) return;
      var active = st.id === state.roastId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = st.chipLabel[state.lang];
    });
  }

  function selectRoastStage(id, animate) {
    var st = state.catalog.roastStages.find(function (s) { return s.id === id; });
    if (!st) return;
    var changed = state.roastId !== id;
    state.roastId = id;

    var sec = document.getElementById('act-roast');
    if (sec) sec.setAttribute('data-roast', st.theme);
    document.documentElement.setAttribute('data-roast', st.theme);

    var img = document.getElementById('roastStageImg');
    var tempEl = document.getElementById('roastTempBadge');
    var timeEl = document.getElementById('roastTimeBadge');
    var phaseEl = document.getElementById('roastPhaseLabel');
    var titleEl = document.getElementById('roastStageTitle');
    var copyEl = document.getElementById('roastStageCopy');
    var notesEl = document.getElementById('roastNotesRow');
    var pathEl = document.getElementById('roastCurvePath');
    var dot = document.getElementById('roastMarkerDot');
    var halo = document.getElementById('roastMarkerHalo');
    var axisTxt = document.getElementById('roastSvgAxis');

    if (img) {
      img.src = st.image;
      img.alt = st.alt[state.lang];
    }
    if (tempEl) tempEl.textContent = st.tempDisplay;
    if (timeEl) timeEl.textContent = st.timeDisplay;
    if (phaseEl) phaseEl.textContent = st.phaseLabel[state.lang];
    if (titleEl) titleEl.textContent = st.title[state.lang];
    if (copyEl) copyEl.textContent = st.copy[state.lang];
    if (axisTxt) axisTxt.textContent = state.lang === 'ar' ? ('المرحلة ' + st.index) : ('STAGE ' + st.index);

    if (dot && st.dotCoords) {
      dot.setAttribute('cx', String(st.dotCoords.x));
      dot.setAttribute('cy', String(st.dotCoords.y));
    }
    if (halo && st.dotCoords) {
      halo.setAttribute('cx', String(st.dotCoords.x));
      halo.setAttribute('cy', String(st.dotCoords.y));
    }

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (pathEl && (changed || animate || !pathEl.getAttribute('d'))) {
      drawAnimatedSvgPath(pathEl, st.curvePath, reduced || (!changed && !animate));
    }

    if (notesEl) {
      notesEl.innerHTML = '';
      st.notes[state.lang].forEach(function (tag) {
        var span = document.createElement('span');
        span.className = 'note-pill';
        span.textContent = tag;
        notesEl.appendChild(span);
      });
    }

    ensureRoastChips();
  }

  function ensureBrewTabs() {
    var wrap = document.getElementById('brewTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.brewModes.forEach(function (bm) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'brew-tab';
        btn.setAttribute('role', 'tab');
        btn.dataset.brewId = bm.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.brew-tab');
        if (btn) selectBrewMode(btn.dataset.brewId);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var bm = state.catalog.brewModes.find(function (b) { return b.id === btn.dataset.brewId; });
      if (!bm) return;
      var active = bm.id === state.brewId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.textContent = bm.label[state.lang];
    });
  }

  function selectBrewMode(id) {
    var bm = state.catalog.brewModes.find(function (b) { return b.id === id; });
    if (!bm) return;
    state.brewId = id;

    var ratioEl = document.getElementById('brewRatioVal');
    var pressEl = document.getElementById('brewPressVal');
    var timeEl = document.getElementById('brewTimeVal');
    var titleEl = document.getElementById('brewTitle');
    var copyEl = document.getElementById('brewCopy');
    var photoEl = document.getElementById('brewPhoto');
    var flowEl = document.getElementById('brewFlowPath');
    var bFill = document.getElementById('bodyFill');
    var cFill = document.getElementById('clarityFill');
    var sFill = document.getElementById('sweetFill');
    var bPct = document.getElementById('bodyPct');
    var cPct = document.getElementById('clarityPct');
    var sPct = document.getElementById('sweetPct');

    if (ratioEl) ratioEl.textContent = bm.ratio;
    if (pressEl) pressEl.textContent = bm.pressure;
    if (timeEl) timeEl.textContent = bm.duration;
    if (titleEl) titleEl.textContent = bm.title[state.lang];
    if (copyEl) copyEl.textContent = bm.copy[state.lang];
    if (photoEl) {
      photoEl.src = bm.image;
      photoEl.alt = bm.alt[state.lang];
    }
    if (flowEl) {
      flowEl.setAttribute('d', bm.wavePath);
      flowEl.setAttribute('stroke-width', String(bm.flowWidth));
    }
    if (bFill) bFill.style.transform = 'scaleX(' + (bm.bodyScore / 100).toFixed(2) + ')';
    if (cFill) cFill.style.transform = 'scaleX(' + (bm.clarityScore / 100).toFixed(2) + ')';
    if (sFill) sFill.style.transform = 'scaleX(' + (bm.sweetnessScore / 100).toFixed(2) + ')';
    if (bPct) bPct.textContent = bm.bodyScore + '%';
    if (cPct) cPct.textContent = bm.clarityScore + '%';
    if (sPct) sPct.textContent = bm.sweetnessScore + '%';

    ensureBrewTabs();
  }

  function ensureReleaseTabs() {
    var wrap = document.getElementById('releaseTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.releases.forEach(function (rel) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'release-tab bidi-ltr';
        btn.setAttribute('role', 'tab');
        btn.dataset.releaseId = rel.id;
        btn.textContent = rel.code;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.release-tab');
        if (btn) selectRelease(btn.dataset.releaseId);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var active = btn.dataset.releaseId === state.releaseId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function selectRelease(id) {
    var rel = state.catalog.releases.find(function (r) { return r.id === id; });
    if (!rel) return;
    state.releaseId = id;

    var img = document.getElementById('releaseImg');
    var tagEl = document.getElementById('releaseTag');
    var titleEl = document.getElementById('releaseTitle');
    var sumEl = document.getElementById('releaseSummary');
    var pillsEl = document.getElementById('releasePills');

    if (img) {
      img.src = rel.image;
      img.alt = rel.alt[state.lang];
    }
    if (tagEl) tagEl.textContent = rel.tag[state.lang];
    if (titleEl) titleEl.textContent = rel.title[state.lang];
    if (sumEl) sumEl.textContent = rel.summary[state.lang];

    if (pillsEl) {
      pillsEl.innerHTML = '';
      rel.notes[state.lang].forEach(function (label) {
        var span = document.createElement('span');
        span.className = 'note-pill';
        span.textContent = label;
        pillsEl.appendChild(span);
      });
    }

    ensureReleaseTabs();
  }

  function updateAria(lang) {
    var brandLink = document.querySelector('.brand-lockup');
    var langBtn = document.getElementById('langToggle');
    var closeBtn = document.getElementById('modalCloseBtn');
    var roastTabs = document.getElementById('roastChips');
    var brewTabs = document.getElementById('brewTabs');
    var relTabs = document.getElementById('releaseTabs');
    var rail = document.getElementById('phaseRail');

    if (brandLink) brandLink.setAttribute('aria-label', lang === 'ar' ? 'وَقْد' : 'WAQD');
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (closeBtn) closeBtn.setAttribute('aria-label', lang === 'ar' ? 'إغلاق' : 'Close dialog');
    if (roastTabs) roastTabs.setAttribute('aria-label', lang === 'ar' ? 'مراحل التحميص' : 'Roast Curve Stages');
    if (brewTabs) brewTabs.setAttribute('aria-label', lang === 'ar' ? 'أنماط التحضير' : 'Brew Calibration Modes');
    if (relTabs) relTabs.setAttribute('aria-label', lang === 'ar' ? 'إصدارات وَقد التصوّرية' : 'WAQD Concept Releases');
    if (rail) rail.setAttribute('aria-label', lang === 'ar' ? 'مراحل الرحلة الحرارية' : 'Roast Thermal Chapters');
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('waqd_coffee_lang', state.lang); } catch (e) {}

    document.title = state.lang === 'ar'
      ? 'وَقْد — محمصة قهوة مختصة | مشروع تصوّري'
      : 'WAQD — Specialty Coffee Roastery | Concept Project';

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

    var roastBanner = document.getElementById('roastSvgLabel');
    var roastAxis = document.getElementById('roastSvgAxis');
    if (roastBanner) {
      roastBanner.textContent = dict['roast.svgBanner'];
      roastBanner.setAttribute('x', state.lang === 'ar' ? '456' : '24');
      roastBanner.setAttribute('text-anchor', state.lang === 'ar' ? 'end' : 'start');
    }
    if (roastAxis) {
      roastAxis.setAttribute('x', state.lang === 'ar' ? '24' : '456');
      roastAxis.setAttribute('text-anchor', state.lang === 'ar' ? 'start' : 'end');
    }

    var brewBanner = document.getElementById('brewSvgTag');
    if (brewBanner) {
      brewBanner.textContent = dict['extraction.svgBanner'];
      brewBanner.setAttribute('x', state.lang === 'ar' ? '440' : '20');
      brewBanner.setAttribute('text-anchor', state.lang === 'ar' ? 'end' : 'start');
    }

    updateAria(state.lang);
    selectRoastStage(state.roastId, false);
    selectBrewMode(state.brewId);
    selectRelease(state.releaseId);
  }

  function setupModal() {
    var modal = document.getElementById('tastingModal');
    var form = document.getElementById('tastingForm');
    var feedback = document.getElementById('modalFeedback');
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

    function trapFocus(e) {
      if (e.key !== 'Tab' || !modal || !modal.classList.contains('is-open')) return;
      var nodes = Array.prototype.slice.call(
        modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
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

    document.querySelectorAll('[data-open-modal="tastingModal"]').forEach(function (btn) {
      btn.addEventListener('click', function () { openModal(btn); });
    });
    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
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
        if (!nVal && nameInput) nameInput.setAttribute('aria-invalid', 'true');
        if (!eVal && emailInput) emailInput.setAttribute('aria-invalid', 'true');
        if (!nVal || !eVal) {
          feedback.removeAttribute('hidden');
          feedback.classList.add('is-error');
          feedback.textContent = state.lang === 'ar'
            ? 'يرجى كتابة الاسم والبريد لمعاينة نموذج منضدة التذوّق التصوّري.'
            : 'Please enter your name and email to preview the tasting bar confirmation.';
          return;
        }
        if (nameInput) nameInput.removeAttribute('aria-invalid');
        if (emailInput) emailInput.removeAttribute('aria-invalid');
        feedback.removeAttribute('hidden');
        feedback.classList.remove('is-error');
        feedback.textContent = state.lang === 'ar'
          ? 'تمت معاينة دعوة التذوّق التصوّرية باسم ' + nVal + ' (عرض تفاعلي غير تجاري).'
          : 'Tasting bar concept preview logged for ' + nVal + ' (non-commercial demo).';
        form.reset();
      });
    }
  }

  function setupScrollAndInteractions() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = anchor.getAttribute('href').slice(1);
        if (!id) return;
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + id);
        }
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    });

    var hero = document.getElementById('act-hero');
    if (hero && fine && !reduced) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var ex = ((e.clientX - r.left) / r.width) * 100;
        var ey = ((e.clientY - r.top) / r.height) * 100;
        hero.style.setProperty('--ember-x', ex.toFixed(1) + '%');
        hero.style.setProperty('--ember-y', ey.toFixed(1) + '%');
      }, { passive: true });
    }

    var progressFill = document.getElementById('thermalProgressBar');
    var conduit = document.getElementById('extractionConduit');
    var roastSec = document.getElementById('act-roast');
    var sections = ['act-hero', 'act-roast', 'act-extraction', 'act-material', 'act-ritual'].map(function (sid) {
      return document.getElementById(sid);
    }).filter(Boolean);
    var railDots = Array.prototype.slice.call(document.querySelectorAll('.phase-dot'));

    var ticking = false;
    var onScroll = function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.max(0, Math.min(1, y / maxY));

      if (progressFill) progressFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      if (conduit) conduit.style.transform = 'scaleY(' + Math.max(0.06, ratio).toFixed(4) + ')';

      // Mobile / touch thermal fallback & subtle roast progression on scroll
      if (!fine && !reduced) {
        if (hero) {
          var mx = Math.max(25, Math.min(80, 35 + ratio * 90));
          hero.style.setProperty('--ember-x', mx.toFixed(1) + '%');
        }
        if (roastSec && !state.userSelectedRoast) {
          var rr = roastSec.getBoundingClientRect();
          if (rr.top < window.innerHeight * 0.7 && rr.bottom > window.innerHeight * 0.25) {
            var p = Math.max(0, Math.min(0.99, (window.innerHeight * 0.7 - rr.top) / Math.max(1, rr.height * 0.75)));
            var autoIds = ['green', 'yellowing', 'first-crack', 'development'];
            var pick = autoIds[Math.min(3, Math.floor(p * 4))];
            if (pick && pick !== state.roastId) selectRoastStage(pick, false);
          }
        }
      }

      // Active checkpoint on desktop phase rail
      var currentId = 'act-hero';
      var markerY = window.innerHeight * 0.36;
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= markerY) currentId = sec.id;
      });
      railDots.forEach(function (dot) {
        dot.classList.toggle('is-active', dot.getAttribute('data-phase') === currentId);
      });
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
    runOpeningSequence();

    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ar' ? 'en' : 'ar');
      });
    }

    applyLanguage(state.lang);
    setupModal();
    setupScrollAndInteractions();

    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('./data/catalog.json')
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && Array.isArray(data.roastStages) && Array.isArray(data.brewModes) && Array.isArray(data.releases)) {
            state.catalog = data;
            selectRoastStage(state.roastId, false);
            selectBrewMode(state.brewId);
            selectRelease(state.releaseId);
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
