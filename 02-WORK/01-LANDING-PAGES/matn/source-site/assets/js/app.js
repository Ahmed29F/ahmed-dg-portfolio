(function () {
  'use strict';

  var FALLBACK_CATALOG = {
    brand: { ar: 'مَتْن', en: 'MATN', classification: 'CONCEPT PROJECT' },
    materials: [
      {
        id: 'stone',
        polarity: 'chalk',
        index: '01',
        code: 'MAT 01 // HONED LIMESTONE',
        label: { ar: 'حجر جيري مصقول', en: 'HONED LIMESTONE' },
        image: './assets/images/material-stone-macro.webp',
        alt: {
          ar: 'ماكرو تلاقي الحجر الجيري المسامي الفاتح مع البلوط المدخّن وفاصل الظل المعدني',
          en: 'Porous honed limestone architectural seam meeting dark smoked-oak cabinetry with brushed steel reveal'
        },
        title: {
          ar: 'كتلة حجرية هادئة تحتفظ بمسامها الطبيعية',
          en: 'Quiet Porous Limestone Left Unvarnished'
        },
        copy: {
          ar: 'نترك سطح الحجر الجيري مطفياً بملمسه الترابي الطبيعي ليلتقط ضوء النهار القادم من الفتحات العالية بدون لمعان مزعج.',
          en: 'Honed flat with open mineral pores intact so grazing afternoon daylight softens along walls and plinths without specular glare.'
        },
        joineryNote: {
          ar: 'فاصل ظل بعرض موزون يفصل الكتلة الحجرية عن الخشب الداكن بوضوح معماري.',
          en: 'Architectural shadow-gap seam separating solid stone faces cleanly from dark timber planes.'
        }
      },
      {
        id: 'wood',
        polarity: 'walnut',
        index: '02',
        code: 'MAT 02 // SMOKED EUROPEAN OAK',
        label: { ar: 'بلوط أوروبي مدخّن', en: 'SMOKED OAK' },
        image: './assets/images/material-wood-macro.webp',
        alt: {
          ar: 'ماكرو تفاصيل البلوط الأوروبي المدخّن المصقول بالسلك المعدني ومفصل النجارة المعماري',
          en: 'Wire-brushed smoked European oak knife-edge joinery detail with dark steel shadow gap'
        },
        title: {
          ar: 'تعشيق خشبي داكن بحواف حادة وملمس مفتوح',
          en: 'Deep Smoked Timber with Open Brushed Grain'
        },
        copy: {
          ar: 'ألواح بلوط مدخّن بعمق لوني يمنح الغرفة ثباتاً بصرياً، مع تفريز دقيق يلتقي فيها الخشب بالستيل المصقول في خط واحد.',
          en: 'Wire-brushed dark European oak planks anchored with recessed dark steel tension reveals along crisp knife-edge miters.'
        },
        joineryNote: {
          ar: 'دراسة تصوّرية لتعشيق الحواف الخشبية بدون مسامير ظاهرة أو طلاء لامع.',
          en: 'Conceptual timber joinery plate highlighting dry-matte oil finish and flush vertical alignment.'
        }
      },
      {
        id: 'linen',
        polarity: 'softgray',
        index: '03',
        code: 'MAT 03 // RAW BELGIAN LINEN',
        label: { ar: 'كتّان خام غير مبيّض', en: 'RAW LINEN' },
        image: './assets/images/textile-linen-detail.webp',
        alt: {
          ar: 'ماكرو نسيج الكتّان البلجيكي الخام غير المبيّض مع الدرزة المستقيمة على حافة البلوط المدخّن',
          en: 'Raw unbleached Belgian linen upholstery weave and tailored French seam meeting dark smoked oak'
        },
        title: {
          ar: 'نسج ثقيل يخفّف حدّة الحجر والخشب',
          en: 'Heavy Unbleached Flax Softening Rigid Volumes'
        },
        copy: {
          ar: 'كتّان بلجيكي ثقيل بدرجة شوفان رمادية دافئة يوازن صرامة الحجر الجيري وعمق البلوط الداكن بدرزات مستقيمة هادئة.',
          en: 'Heavy-gauge unbleached Belgian linen introducing organic fiber irregularity and calm textile warmth against monolithic timber frames.'
        },
        joineryNote: {
          ar: 'درزة فرنسية مستقيمة تشد النسيج فوق الحافة الخشبية المدخّنة بدون طيّات فوضوية.',
          en: 'Straight tailored French piping holding woven tension cleanly along the smoked oak border.'
        }
      }
    ],
    objectViews: [
      {
        id: 'form',
        index: 'VIEW 01 // PROPORTION',
        label: { ar: '01 الشكل الكلي', en: '01 FORM' },
        image: './assets/images/signature-furniture-piece.webp',
        alt: {
          ar: 'مقعد وطاولة مَتْن المنحوتة من البلوط المدخّن على كتلتين من الحجر الجيري داخل قاعة هادئة',
          en: 'Sculptural MATN monolithic smoked-oak bench resting across two honed limestone block plinths'
        },
        title: {
          ar: 'مقعد وطاولة منخفضة بامتداد أفقي هادئ',
          en: 'Low Monolithic Plinth Bench in Two Balanced Volumes'
        },
        copy: {
          ar: 'قطعة نحتية منخفضة ترتكز على قاعدة حجر جيري مصقولة وتحمل لوحاً سميكاً من البلوط المدخّن بخطوط نظيفة بعيدة عن الزخرفة.',
          en: 'Low architectural seating-and-display slab resting directly on honed stone blocks so structural gravity carries the entire composition.'
        }
      },
      {
        id: 'joinery',
        index: 'VIEW 02 // SHADOW-GAP JOINT',
        label: { ar: '02 تفاصيل التعشيق', en: '02 JOINERY' },
        image: './assets/images/furniture-object-closeup.webp',
        alt: {
          ar: 'لقطة مقربة لتلاقي لوح البلوط المدخّن السميك مع قاعدة الحجر الجيري عبر فاصل الظل المعدني',
          en: 'Close-up of thick smoked-oak slab resting over honed limestone support via slim dark-steel shadow gap'
        },
        title: {
          ar: 'تلاقي الكتلتين عبر فجوة ظل معدنية دقيقة',
          en: 'Recessed Steel Tolerance Reveal Beneath the Oak Deck'
        },
        copy: {
          ar: 'نظرة مقربة توضّح كيف يفصل شريط الفولاذ المصقول بين ثقل الحجر المسامي وليونة تعشيق البلوط المدخّن دون بروز بصري.',
          en: 'Architectural inset joint separating carved stone support from cantilevered smoked-oak decking through a clean tactile shadow channel.'
        }
      },
      {
        id: 'board',
        index: 'VIEW 03 // MATERIAL TRIAD',
        label: { ar: '03 لوحة الخامات', en: '03 TRIAD' },
        image: './assets/images/material-library-composition.webp',
        alt: {
          ar: 'تكوين علوي لعيّنات الخامات الثلاثة: بلاطة الحجر الجيري، قطعة البلوط المدخّن، وقماش الكتّان الخام',
          en: 'Overhead architectural flat-lay of travertine stone tile, smoked-oak plank, and folded raw Belgian linen'
        },
        title: {
          ar: 'ثلاثية الملمس الكاملة للغرفة الواحدة',
          en: 'Honest Surface Pairings Across One Architectural Room'
        },
        copy: {
          ar: 'عينة المكتب المعماري التي تجمع شريحة الحجر الجيري، كتلة البلوط المدخّن، وقطعة الكتّان غير المبيّض في قراءة واحدة.',
          en: 'Studio specification composition uniting porous stone, dark oak grain, and unbleached linen prior to custom fabrication.'
        }
      }
    ]
  };

  var STRINGS = {
    ar: {
      'brand.name': 'مَتْن',
      'brand.sub': 'عمارة داخلية · أثاث نحتي',
      'nav.materials': 'مكتبة الخامات',
      'nav.walkthrough': 'مسار الضوء',
      'nav.object': 'القطعة النحتية',
      'nav.cta': 'طلب استشارة استوديو',
      'hero.kicker': 'مشروع تصوّري · الحجر والبلوط المدخّن',
      'hero.title': 'الفضاء يتحدّث بصدق الخامة، قبل أي قطعة أثاث.',
      'hero.subtitle': 'دراسة معمارية هادئة تلتقي فيها جدران الحجر الجيري المصقول مع البلوط الأوروبي المدخّن والكتّان الخام تحت ضوء النهار الطبيعي.',
      'hero.ctaPrimary': 'ادخل مكتبة الخامات',
      'hero.ctaSecondary': 'حجز معاينة تصوّرية',
      'materials.title': 'مكتبة الخامات: الحجر والخشب والكتّان في حوار واحد',
      'materials.lead': 'بدّل بين الثلاث خامات الأساسية للمشروع لتشهد انتقال المزاج المكاني، ملمس العينة المكبّرة، وتوصيف التعشيق.',
      'walkthrough.title': 'مسار الضوء: كيف يتحرّك الظل بين الجدران',
      'walkthrough.lead': 'تكوين معماري يتدرّج من الممر الضوئي الضيّق إلى اتساع جناح المعيشة الهادئ مع تحرّك التصفح.',
      'walkthrough.cap1': 'ممر الحجر الجيري وضوء الظهيرة القطري',
      'walkthrough.cap2': 'اتساع الجناح الداخلي ومنضدة البلوط المنخفضة',
      'object.title': 'القطعة النحتية: مقعد الحجر والبلوط المدخّن',
      'object.lead': 'افحص القطعة التصوّرية من ثلاث زوايا: الشكل العام، مفصل الظل الداخلي، ولوحة الخامات المجمّعة.',
      'closing.title': 'فضاء يكتمل بسكينة النسب وصدق الخامة.',
      'closing.lead': 'تجربة تصوّرية لعمارة المكان والأثاث المنحوت تجمع الحجر الجيري، البلوط المدخّن، والكتّان الخام في نسق ثنائي اللغة متوازن.',
      'closing.cta': 'افتح نموذج الاستشارة التجريبي',
      'footer.desc': 'عمارة داخلية وأثاث نحتي — مشروع تصوّري',
      'footer.disclaimer': 'هذا المشروع تصوّري بالكامل ضمن معرض الأعمال ولا يمثّل مكتباً هندسياً قائماً أو مشاريع منجزة على أرض الواقع.',
      'modal.title': 'طلب معاينة لمشروع مَتْن التصوّري',
      'modal.desc': 'نموذج تفاعلي للمعاينة — لن يتم إرسال أي بيانات أو حجز تجاري حقيقي.',
      'modal.nameLabel': 'الاسم',
      'modal.emailLabel': 'البريد الإلكتروني',
      'modal.scopeLabel': 'مجال الاهتمام التصوّري',
      'modal.opt1': 'تصميم فراغ معماري متكامل',
      'modal.opt2': 'قطعة أثاث نحتية مخصّصة',
      'modal.opt3': 'مراجعة مكتبة الخامات',
      'modal.submit': 'معاينة تأكيد الطلب'
    },
    en: {
      'brand.name': 'MATN',
      'brand.sub': 'Interior Architecture · Sculpted Objects',
      'nav.materials': 'Materials',
      'nav.walkthrough': 'Light Study',
      'nav.object': 'Monolith Piece',
      'nav.cta': 'Studio Inquiry',
      'hero.kicker': 'Concept Architecture Study · Stone & Smoked Oak',
      'hero.title': 'Proportion and material honesty speak before furniture arrives.',
      'hero.subtitle': 'A serene architectural study uniting honed limestone surfaces, smoked European oak planks, and unbleached Belgian linen in afternoon daylight.',
      'hero.ctaPrimary': 'Explore Material Library',
      'hero.ctaSecondary': 'Preview Consultation Brief',
      'materials.title': 'Material Library: Limestone, Smoked Oak & Raw Linen in Dialogue',
      'materials.lead': 'Switch across the three primary surfaces to observe spatial polarity shifts, macro craft grain, and architectural shadow-gap joinery notes.',
      'walkthrough.title': 'Light Corridor: Grazing Daylight Across Calm Plaster Planes',
      'walkthrough.lead': 'A gradual threshold sequence stepping from compressed corridor light out into the wide living pavilion.',
      'walkthrough.cap1': 'Honed limestone gallery corridor in diagonal afternoon light',
      'walkthrough.cap2': 'Wide pavilion opening with monolithic dark smoked-oak coffee slab',
      'object.title': 'Collectible Monolith: Carved Limestone & Smoked Oak Bench',
      'object.lead': 'Inspect the signature conceptual study across three perspectives: overall volume, shadow-gap joinery, and studio material board.',
      'closing.title': 'Where architectural restraint lets honest material endure.',
      'closing.lead': 'A bilingual spatial architecture and collectible furniture concept uniting honed limestone, dark smoked oak, and unbleached linen.',
      'closing.cta': 'Open Concept Consultation Form',
      'footer.desc': 'Interior Architecture & Collectible Objects — Concept Project',
      'footer.disclaimer': 'Presented strictly as a non-commercial portfolio concept study rather than an active architectural practice or built project roster.',
      'modal.title': 'MATN Concept Consultation Inquiry',
      'modal.desc': 'Interactive preview form only — no commercial inquiry is transmitted or logged.',
      'modal.nameLabel': 'Full Name',
      'modal.emailLabel': 'Email Address',
      'modal.scopeLabel': 'Study Scope Interest',
      'modal.opt1': 'Complete Interior Architecture',
      'modal.opt2': 'Collectible Monolith Piece',
      'modal.opt3': 'Material Specification Library',
      'modal.submit': 'Preview Confirmation'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
    catalog: FALLBACK_CATALOG,
    materialId: 'stone',
    objectViewId: 'form'
  };

  function runHeroChoreography() {
    var root = document.documentElement;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (root.getAttribute('data-capture') === 'stitch' || reduced) {
      root.classList.add('room-lit', 'room-settled', 'hero-ready', 'intro-done');
      return;
    }
    window.setTimeout(function () { root.classList.add('room-lit'); }, 400);
    window.setTimeout(function () { root.classList.add('room-settled'); }, 880);
    window.setTimeout(function () { root.classList.add('hero-ready', 'intro-done'); }, 1350);
  }

  function ensureMaterialTabs() {
    var wrap = document.getElementById('materialTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.materials.forEach(function (mat) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.materialId = mat.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.tab-btn');
        if (b) selectMaterial(b.dataset.materialId);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var mat = state.catalog.materials.find(function (m) { return m.id === btn.dataset.materialId; });
      if (!mat) return;
      var active = mat.id === state.materialId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
      btn.textContent = mat.label[state.lang];
    });
  }

  function swapPlateImage(img, src, alt) {
    if (!img) return;
    img.alt = alt;
    if (img.getAttribute('src') === src) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      img.src = src;
      return;
    }
    img.style.opacity = '0.45';
    window.requestAnimationFrame(function () {
      img.src = src;
      window.requestAnimationFrame(function () { img.style.opacity = '1'; });
    });
  }

  function selectMaterial(id) {
    var mat = state.catalog.materials.find(function (m) { return m.id === id; });
    if (!mat) return;
    state.materialId = id;

    var section = document.getElementById('act-materials');
    var img = document.getElementById('materialPlateImg');
    var code = document.getElementById('materialCodeTag');
    var idx = document.getElementById('materialIndexBadge');
    var title = document.getElementById('materialTitle');
    var copy = document.getElementById('materialCopy');
    var note = document.getElementById('materialJoinery');

    if (section) section.setAttribute('data-material-polarity', mat.polarity);
    swapPlateImage(img, mat.image, mat.alt[state.lang]);
    if (code) code.textContent = mat.code;
    if (idx) idx.textContent = mat.index + ' / 03';
    if (title) title.textContent = mat.title[state.lang];
    if (copy) copy.textContent = mat.copy[state.lang];
    if (note) note.textContent = mat.joineryNote[state.lang];

    ensureMaterialTabs();
  }

  function ensureObjectTabs() {
    var wrap = document.getElementById('objectViewTabs');
    if (!wrap) return;
    if (wrap.children.length === 0) {
      state.catalog.objectViews.forEach(function (v) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn';
        btn.setAttribute('role', 'tab');
        btn.dataset.viewId = v.id;
        wrap.appendChild(btn);
      });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.tab-btn');
        if (b) selectObjectView(b.dataset.viewId);
      });
    }
    Array.prototype.forEach.call(wrap.children, function (btn) {
      var v = state.catalog.objectViews.find(function (item) { return item.id === btn.dataset.viewId; });
      if (!v) return;
      var active = v.id === state.objectViewId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
      btn.textContent = v.label[state.lang];
    });
  }

  function selectObjectView(id) {
    var v = state.catalog.objectViews.find(function (item) { return item.id === id; });
    if (!v) return;
    state.objectViewId = id;

    var img = document.getElementById('objectPlateImg');
    var idx = document.getElementById('objectViewIndex');
    var title = document.getElementById('objectViewTitle');
    var copy = document.getElementById('objectViewCopy');

    swapPlateImage(img, v.image, v.alt[state.lang]);
    if (idx) idx.textContent = v.index;
    if (title) title.textContent = v.title[state.lang];
    if (copy) copy.textContent = v.copy[state.lang];

    ensureObjectTabs();
  }

  function updateAria(lang) {
    var brand = document.querySelector('.brand-lockup');
    var langBtn = document.getElementById('langToggle');
    var closeBtn = document.getElementById('modalCloseBtn');
    var nav = document.querySelector('.header-nav');
    var matTabs = document.getElementById('materialTabs');
    var objTabs = document.getElementById('objectViewTabs');
    if (brand) brand.setAttribute('aria-label', lang === 'ar' ? 'مَتْن' : 'MATN');
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (closeBtn) closeBtn.setAttribute('aria-label', lang === 'ar' ? 'إغلاق' : 'Close dialog');
    if (nav) nav.setAttribute('aria-label', lang === 'ar' ? 'فصول المعرض' : 'Gallery Sections');
    if (matTabs) matTabs.setAttribute('aria-label', lang === 'ar' ? 'اختيار خامة العينة' : 'Material Specimens');
    if (objTabs) objTabs.setAttribute('aria-label', lang === 'ar' ? 'زوايا فحص القطعة' : 'Monolith Inspection Angles');
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-lang', state.lang);
    try { localStorage.setItem('matn_studio_lang', state.lang); } catch (e) {}

    document.title = state.lang === 'ar'
      ? 'مَتْن — استوديو العمارة الداخلية والأثاث النحتي | مشروع تصوّري'
      : 'MATN — Interior Architecture & Sculpted Furniture | Concept Project';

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

    var nameInput = document.getElementById('clientName');
    if (nameInput) {
      nameInput.placeholder = state.lang === 'ar'
        ? nameInput.getAttribute('data-placeholder-ar')
        : nameInput.getAttribute('data-placeholder-en');
    }

    updateAria(state.lang);
    selectMaterial(state.materialId);
    selectObjectView(state.objectViewId);
  }

  function setupModal() {
    var modal = document.getElementById('studioModal');
    var form = document.getElementById('studioForm');
    var feedback = document.getElementById('modalFeedback');
    var nameInput = document.getElementById('clientName');
    var emailInput = document.getElementById('clientEmail');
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

    document.querySelectorAll('[data-open-modal="studioModal"]').forEach(function (btn) {
      btn.addEventListener('click', function () { openModal(btn); });
    });
    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }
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
            : 'Please provide a valid name and email address to preview the consultation brief.';
          return;
        }
        feedback.removeAttribute('hidden');
        feedback.classList.remove('is-error');
        feedback.textContent = state.lang === 'ar'
          ? 'تم تسجيل طلب الاستشارة التجريبي باسم ' + nVal + ' (عرض تصوّري غير تجاري).'
          : 'Concept consultation brief recorded for ' + nVal + ' (non-commercial demo).';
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

    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ar' ? 'en' : 'ar');
      });
    }

    var objStage = document.getElementById('objectPerspectiveStage');
    var objCard = document.getElementById('objectPlateCard');
    if (objStage && objCard && fine && !reduced) {
      objStage.addEventListener('pointermove', function (e) {
        var r = objStage.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width) - 0.5;
        var ny = ((e.clientY - r.top) / r.height) - 0.5;
        objCard.style.setProperty('--tilt-x', (ny * -4.2).toFixed(2) + 'deg');
        objCard.style.setProperty('--tilt-y', (nx * 4.8).toFixed(2) + 'deg');
      });
      objStage.addEventListener('pointerleave', function () {
        objCard.style.setProperty('--tilt-x', '0deg');
        objCard.style.setProperty('--tilt-y', '0deg');
      });
    }

    var wtSection = document.getElementById('act-walkthrough');
    var pBack = document.getElementById('parallaxBack');
    var pFront = document.getElementById('parallaxFront');
    var ticking = false;
    function updateParallax() {
      ticking = false;
      if (!wtSection || !pBack || !pFront || reduced || document.documentElement.getAttribute('data-capture') === 'stitch') return;
      var rect = wtSection.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (rect.bottom < 0 || rect.top > vh) return;
      var norm = ((rect.top + rect.height * 0.5) / vh) - 0.5;
      var amp = window.innerWidth <= 640 ? 8 : 14;
      pBack.style.transform = 'translate3d(0, ' + (norm * -amp).toFixed(2) + 'px, 0)';
      pFront.style.transform = 'translate3d(0, ' + (norm * amp).toFixed(2) + 'px, 0)';
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    }, { passive: true });
  }

  function hydrate() {
    if (window.location.protocol !== 'file:' && typeof fetch === 'function') {
      fetch('./data/catalog.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (data && data.materials) state.catalog = data;
          applyLanguage(state.lang);
        })
        .catch(function () { applyLanguage(state.lang); });
    } else {
      applyLanguage(state.lang);
    }
  }

  runHeroChoreography();
  setupModal();
  setupInteractions();
  hydrate();
})();
