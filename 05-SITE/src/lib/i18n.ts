import type { Locale } from './paths';

export interface UiDictionary {
  siteTitle: string;
  siteDescription: string;
  skipToContent: string;
  nav: {
    work: string;
    services: string;
    contact: string;
    exploreCta: string;
    menuOpen: string;
    menuClose: string;
    langSwitchLabel: string;
    langSwitchShort: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    previewLabel: string;
    openStudy: string;
    worksCountSuffix: string;
  };
  selected: {
    indexCode: string;
    title: string;
    subtitle: string;
    viewAll: string;
    openProject: string;
  };
  worlds: {
    indexCode: string;
    title: string;
    subtitle: string;
    exploreWorld: string;
    descriptors: Record<string, string>;
  };
  servicesAbout: {
    indexCode: string;
    servicesTitle: string;
    aboutTitle: string;
    positioningLabel: string;
  };
  contact: {
    indexCode: string;
    title: string;
    lead: string;
    statusBadge: string;
    statusMessage: string;
    pendingEmailLabel: string;
    pendingWhatsappLabel: string;
    browseWorkCta: string;
  };
  workPage: {
    indexCode: string;
    title: string;
    subtitle: string;
    allFilter: string;
    showingPrefix: string;
    showingSuffix: string;
    emptyState: string;
  };
  detail: {
    backToAll: string;
    conceptNote: string;
    realStoreNote: string;
    liveStoreLink: string;
    liveDemoCta: string;
    liveInspectBtn: string;
    liveDeviceBtn: string;
    liveStoreBtn: string;
    liveInspectorJump: string;
    liveInspectorTitle: string;
    vpDesktop: string;
    vpTablet: string;
    vpMobile: string;
    inspectorLangToggle: string;
    openFullscreen: string;
    creativeDirection: string;
    scope: string;
    challenge: string;
    solution: string;
    desktopScreens: string;
    mobileScreens: string;
    galleryTitle: string;
    boardsTitle: string;
    videoTitle: string;
    playVideo: string;
    videoSpecLabel: string;
    metadataPlatform: string;
    metadataIndustry: string;
    metadataYear: string;
    metadataTools: string;
    metadataServices: string;
    prevProject: string;
    nextProject: string;
  };
  footer: {
    tagline: string;
    rightsNote: string;
    backToTop: string;
  };
  notFound: {
    code: string;
    title: string;
    desc: string;
    homeAr: string;
    homeEn: string;
    allWork: string;
  };
}

export const UI_COPY: Record<Locale, UiDictionary> = {
  ar: {
    siteTitle: 'AHMED DG — معرض الأعمال الإبداعي',
    siteDescription:
      'معرض أعمال Ahmed DG في تصميم التجارب الرقمية، المتاجر الإلكترونية، مرئيات المنتجات، الإعلانات والموشن.',
    skipToContent: 'تخطّ إلى المحتوى',
    nav: {
      work: 'الأعمال',
      services: 'الخدمات',
      contact: 'التواصل',
      exploreCta: 'تصفح الأعمال',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      langSwitchLabel: 'Switch to English',
      langSwitchShort: 'EN',
    },
    hero: {
      eyebrow: '01 // معرض أعمال إبداعي',
      headline: 'تصميم رقمي، متاجر، ومرئيات تجارية بدقة معمارية.',
      subheadline:
        'مختارات موثقة من صفحات الهبوط، المتاجر الحقيقية، تصوير المنتجات، الإعلانات والموشن — منظمة لتكتشف جوهر العمل في دقائق.',
      primaryCta: 'استكشف الأعمال',
      secondaryCta: 'الأعمال المختارة',
      previewLabel: 'معاينة فورية',
      openStudy: 'افتح دراسة الحالة',
      worksCountSuffix: 'عملاً',
    },
    selected: {
      indexCode: '02 // أعمال مختارة',
      title: 'ثماني محطات مختارة بعناية',
      subtitle: 'توليفة تمثّل الويب المفاهيمي، مرئيات الاستوديو، الحملات الإعلانية، والمتاجر الحقيقية.',
      viewAll: 'عرض جميع الأعمال (27)',
      openProject: 'عرض المشروع',
    },
    worlds: {
      indexCode: '03 // التخصصات الخمسة',
      title: 'خمسة مسارات بصرية',
      subtitle: 'كل مسار يحمل لغته الإخراجية الخاصة داخل نفس النظام المعماري.',
      exploreWorld: 'افتح المسار',
      descriptors: {
        web: 'صفحات هبوط وتجارب تفاعلية بهوية خاصة لكل علامة.',
        stores: 'متاجر إلكترونية سعودية حقيقية موثقة بلقطات حيّة.',
        'product-visuals': 'توجيه بصري وإضاءة استوديو لمنتجات فاخرة وتقنية.',
        advertising: 'أفلام إعلانية عمودية مصممة لإيقاع المنصات الحديثة.',
        motion: 'موشن جرافيك وتايبوغرافي حركي برسالة سريعة وواضحة.',
      },
    },
    servicesAbout: {
      indexCode: '04 // النطاق والتعريف',
      servicesTitle: 'ما أقدمه',
      aboutTitle: 'عن AHMED DG',
      positioningLabel: 'توجّه المعرض',
    },
    contact: {
      indexCode: '05 // الخطوة التالية',
      title: 'لبدء تعاون أو مشروع قادم',
      lead: 'تواصل مباشرة عبر واتساب أو البريد الإلكتروني لبدء مشروعك القادم في تصميم الواجهات، المتاجر الإلكترونية، مرئيات المنتجات، أو الحملات الإعلانية.',
      statusBadge: 'متاح للمشاريع والتعاون التجاري',
      statusMessage: 'قنوات التواصل المباشر مفعّلة ومؤكدة للرد السريع على طلبات المشاريع.',
      pendingEmailLabel: 'البريد الإلكتروني الرسمي',
      pendingWhatsappLabel: 'واتساب مباشر',
      browseWorkCta: 'استعرض جميع الأعمال (27)',
    },
    workPage: {
      indexCode: 'ARCH // 27',
      title: 'كامل الأعمال الموثقة',
      subtitle: '27 عملاً مصنفاً بين التجارب الرقمية، المتاجر الحقيقية، مرئيات المنتجات، الإعلانات، والموشن.',
      allFilter: 'الكل',
      showingPrefix: 'يعرض الآن',
      showingSuffix: 'عمل',
      emptyState: 'لا توجد مشاريع مطابقة لهذا التصنيف حالياً.',
    },
    detail: {
      backToAll: 'جميع الأعمال',
      conceptNote: 'مشروع تصوّري ضمن المختبر الإبداعي لـ Ahmed DG.',
      realStoreNote: 'متجر إلكتروني حقيقي موثّق بلقطات حيّة وبيانات منصة معتمدة.',
      liveStoreLink: 'زيارة المتجر المباشر',
      liveDemoCta: 'فحص الموقع الحي التفاعلي',
      liveInspectBtn: 'فحص الموقع الحي',
      liveDeviceBtn: 'كمبيوتر / جوال',
      liveStoreBtn: 'زيارة المتجر الحي',
      liveInspectorJump: 'معاينة حية (كمبيوتر / جوال)',
      liveInspectorTitle: 'المعاينة التفاعلية الحية للموقع',
      vpDesktop: 'سطح المكتب',
      vpTablet: 'تابلت 768px',
      vpMobile: 'الجوال 390px',
      inspectorLangToggle: 'تبديل لغة العرض (AR / EN)',
      openFullscreen: 'فتح بشاشة كاملة',
      creativeDirection: 'التوجّه الإبداعي',
      scope: 'النطاق الموثّق',
      challenge: 'التحدي',
      solution: 'المعالجة التصميمية',
      desktopScreens: 'معاينة سطح المكتب',
      mobileScreens: 'معاينة الجوال',
      galleryTitle: 'لقطات وتكوينات العمل',
      boardsTitle: 'لوحة العرض والنظام البصري',
      videoTitle: 'العرض المرئي (تشغيل عند الطلب)',
      playVideo: 'تشغيل الفيديو',
      videoSpecLabel: 'مواصفات اللقطة',
      metadataPlatform: 'المنصة / التقنية',
      metadataIndustry: 'المجال',
      metadataYear: 'السنة',
      metadataTools: 'الأدوات',
      metadataServices: 'الأدوار والمسؤوليات',
      prevProject: 'المشروع السابق',
      nextProject: 'المشروع التالي',
    },
    footer: {
      tagline: 'معرض أعمال إبداعي منسّق — نسخة ثابتة سريعة ومهيأة للنشر.',
      rightsNote: 'جميع الأعمال المعروضة محفوظة ضمن الأرشيف المعتمد لـ Ahmed DG.',
      backToTop: 'للأعلى',
    },
    notFound: {
      code: '404 // مسار غير موجود',
      title: 'هذه الصفحة غير متوفرة',
      desc: 'يمكنك العودة إلى الصفحة الرئيسية العربية أو الإنجليزية أو استعراض جميع الأعمال (27).',
      homeAr: 'الرئيسية (العربية)',
      homeEn: 'Home (English)',
      allWork: 'جميع الأعمال',
    },
  },
  en: {
    siteTitle: 'AHMED DG — Creative Portfolio',
    siteDescription:
      'Ahmed DG creative portfolio spanning digital experiences, real e-commerce stores, product visuals, advertising, and motion.',
    skipToContent: 'Skip to content',
    nav: {
      work: 'Work',
      services: 'Services',
      contact: 'Contact',
      exploreCta: 'Explore Work',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langSwitchLabel: 'التحويل إلى العربية',
      langSwitchShort: 'AR',
    },
    hero: {
      eyebrow: '01 // CURATED PORTFOLIO',
      headline: 'Digital experiences, storefronts, and commercial visuals with architectural restraint.',
      subheadline:
        'Twenty-seven verified works across concept web flagships, live Saudi storefronts, studio product direction, vertical ads, and motion.',
      primaryCta: 'Explore Work',
      secondaryCta: 'Selected Work',
      previewLabel: 'Live Stage Preview',
      openStudy: 'Open Case Study',
      worksCountSuffix: 'WORKS',
    },
    selected: {
      indexCode: '02 // SELECTED WORK',
      title: 'Eight Curated Flagships',
      subtitle: 'An edited sequence balancing concept web architecture, studio visualization, campaign reels, and live commerce.',
      viewAll: 'View All 27 Projects',
      openProject: 'View Project',
    },
    worlds: {
      indexCode: '03 // FIVE DISCIPLINES',
      title: 'Five Distinct Worlds',
      subtitle: 'Each craft discipline speaks its own visual language inside one disciplined exhibition shell.',
      exploreWorld: 'Explore Discipline',
      descriptors: {
        web: 'Bespoke bilingual landing experiences with distinct material palettes.',
        stores: 'Live Saudi e-commerce storefronts documented across desktop and mobile.',
        'product-visuals': 'Low-key studio lighting, material studies, and presentation boards.',
        advertising: 'Vertical 9:16 commercial spots engineered for immediate visual pull.',
        motion: 'Kinetic typography and structured pacing built for crisp clarity.',
      },
    },
    servicesAbout: {
      indexCode: '04 // CAPABILITIES & POSITIONING',
      servicesTitle: 'What I Do',
      aboutTitle: 'About AHMED DG',
      positioningLabel: 'Studio Focus',
    },
    contact: {
      indexCode: '05 // NEXT ACTION',
      title: 'Available for Select Creative Collaborations',
      lead: 'Reach out directly via WhatsApp or email to discuss bespoke web experiences, e-commerce storefronts, studio product visuals, or campaign direction.',
      statusBadge: 'Available for Select Commercial Projects',
      statusMessage: 'Direct WhatsApp and email endpoints are active for project inquiries.',
      pendingEmailLabel: 'Official Email',
      pendingWhatsappLabel: 'Direct WhatsApp',
      browseWorkCta: 'Browse All 27 Projects',
    },
    workPage: {
      indexCode: 'ARCH // 27',
      title: 'Complete Verified Archive',
      subtitle: 'All 27 canonical works indexed across Web, Real Stores, Product Visuals, Advertising, and Motion.',
      allFilter: 'All',
      showingPrefix: 'Showing',
      showingSuffix: 'projects',
      emptyState: 'No projects match this category filter.',
    },
    detail: {
      backToAll: 'All Work',
      conceptNote: 'Concept Project developed within the Ahmed DG creative lab.',
      realStoreNote: 'Real Storefront documented with verified live captures and platform details.',
      liveStoreLink: 'Visit Live Storefront',
      liveDemoCta: 'Launch Live Interactive Site',
      liveInspectBtn: 'Inspect Live Site',
      liveDeviceBtn: 'Desktop / Mobile',
      liveStoreBtn: 'Visit Live Store',
      liveInspectorJump: 'Live Preview (Desktop / Mobile)',
      liveInspectorTitle: 'Live Interactive Site Preview',
      vpDesktop: 'Desktop',
      vpTablet: 'Tablet 768px',
      vpMobile: 'Mobile 390px',
      inspectorLangToggle: 'Toggle Demo Language (AR / EN)',
      openFullscreen: 'Open Fullscreen',
      creativeDirection: 'Creative Direction',
      scope: 'Documented Scope',
      challenge: 'Challenge',
      solution: 'Design Solution',
      desktopScreens: 'Desktop Captures',
      mobileScreens: 'Mobile Captures',
      galleryTitle: 'Visual Studies & Frames',
      boardsTitle: 'Presentation & Design System',
      videoTitle: 'Commercial Film (On-Demand Playback)',
      playVideo: 'Load & Play Video',
      videoSpecLabel: 'Technical Specs',
      metadataPlatform: 'Platform / Stack',
      metadataIndustry: 'Industry',
      metadataYear: 'Year',
      metadataTools: 'Tools',
      metadataServices: 'Roles & Focus',
      prevProject: 'Previous Project',
      nextProject: 'Next Project',
    },
    footer: {
      tagline: 'Curated creative exhibition — fast static studio showcase.',
      rightsNote: 'Canonical archive maintained under Ahmed DG.',
      backToTop: 'Back to top',
    },
    notFound: {
      code: '404 // ROUTE NOT FOUND',
      title: 'This exhibition page does not exist',
      desc: 'Return to the Arabic or English homepage, or browse the complete 27-project archive.',
      homeAr: 'Arabic Home',
      homeEn: 'English Home',
      allWork: 'All 27 Works',
    },
  },
};

export function getCopy(locale: Locale): UiDictionary {
  return UI_COPY[locale];
}
