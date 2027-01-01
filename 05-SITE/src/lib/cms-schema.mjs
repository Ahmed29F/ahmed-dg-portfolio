// Unified AHMED DG V7 CMS Schema & Complete Typed Block Registry
// Shared across /admin/ editor, live preview, project-snapshot.mjs, and Astro rendering.

export const BLOCK_TYPES = [
  'hero',
  'positioning',
  'capabilities',
  'solutions',
  'why-ahmed',
  'timeline',
  'trust-proof',
  'faq',
  'about',
  'contact-closing',
  'featured-portfolio',
  'service-directory',
  'heading',
  'paragraph',
  'cta',
  'full-bleed-image',
  'image-gallery',
  'video',
  'video-gallery',
  'before-after',
  'offers',
  'testimonials',
  'layout-group',
];

export const BLOCK_LABELS = {
  hero: { ar: 'الافتتاحية السينمائية (Hero + 3D)', en: 'Cinematic Hero & 3D' },
  positioning: { ar: 'الموقع الشخصي (من أحمد)', en: 'Personal Positioning' },
  capabilities: { ar: 'التخصصات التفاعلية', en: 'Explore Capabilities' },
  solutions: { ar: 'حلول حسب حاجة العميل', en: 'Solutions by Customer Need' },
  'why-ahmed': { ar: 'لماذا العمل مع أحمد', en: 'Why Work With Ahmed' },
  timeline: { ar: 'مراحل العمل', en: 'Working Process Timeline' },
  'trust-proof': { ar: 'الاطمئنان والثقة', en: 'Trust & Reassurance' },
  faq: { ar: 'أسئلة شائعة (Q&A)', en: 'FAQ Accordion (Q&A)' },
  about: { ar: 'نبذة عن أحمد', en: 'About Summary' },
  'contact-closing': { ar: 'الخاتمة والتواصل السريع', en: 'Conversion Finale' },
  'featured-portfolio': { ar: 'أعمال مختارة (featuredIds)', en: 'Featured Portfolio' },
  'service-directory': { ar: 'دليل الخدمات', en: 'Service Directory' },
  heading: { ar: 'عنوان فرعي', en: 'Heading' },
  paragraph: { ar: 'فقرة نصية', en: 'Paragraph' },
  cta: { ar: 'زر واتساب مباشر', en: 'Direct WhatsApp CTA' },
  'full-bleed-image': { ar: 'صورة بعرض كامل', en: 'Full-Bleed Image' },
  'image-gallery': { ar: 'معرض صور', en: 'Image Gallery' },
  video: { ar: 'فيديو واحد', en: 'Single Video' },
  'video-gallery': { ar: 'معرض فيديو', en: 'Video Gallery' },
  'before-after': { ar: 'مقارنة قبل وبعد', en: 'Before / After' },
  offers: { ar: 'الباقات والعروض', en: 'Offers & Packages' },
  testimonials: { ar: 'آراء العملاء الموثّقة', en: 'Verified Testimonials' },
  'layout-group': { ar: 'مجموعة تخطيط قابلة لإعادة الاستخدام', en: 'Reusable Layout Group' },
};

export const SAFE_PALETTES = {
  petrolDark: { bg: '#091116', surface: '#0D191F', elevated: '#13252C', deep: '#10353B', muted: '#286A70', silver: '#A8BCC2', ivory: '#F3F4F1', secondary: '#BBC9CD', accent: '#73BBB5' },
  obsidian: { bg: '#0B0F12', surface: '#12181D', elevated: '#1A232A', deep: '#172E34', muted: '#33666B', silver: '#B2C0C6', ivory: '#F4F4F1', secondary: '#C4CDD0', accent: '#80C2BC' },
  slate: { bg: '#0E1418', surface: '#151E24', elevated: '#1E2A32', deep: '#16353B', muted: '#2D6C72', silver: '#AEC0C6', ivory: '#F4F3EF', secondary: '#C0CDD1', accent: '#6DB3AD' },
};

export const SERVICE_FAMILIES = [
  { id: 'websites', ar: 'تصميم المواقع', en: 'Website Design', num: '01', accent: '#73BBB5' },
  { id: 'ecommerce', ar: 'المتاجر الإلكترونية', en: 'E-Commerce', num: '02', accent: '#68A8B3' },
  { id: 'programming', ar: 'البرمجة والتطوير', en: 'Programming & Development', num: '03', accent: '#7DA8C4' },
  { id: 'video-ads', ar: 'الإعلانات المرئية', en: 'Video Advertising', num: '04', accent: '#B8A889' },
  { id: 'motion', ar: 'الموشن جرافيك', en: 'Motion Graphics', num: '05', accent: '#9BB8A8' },
  { id: 'product-visuals', ar: 'مرئيات المنتجات', en: 'Product Visuals', num: '06', accent: '#A8BCC2' },
];

export const DEFAULT_HOME_BLOCKS_AR = [
  { id: 'blk-hero', type: 'hero', visible: true, align: 'center', spacing: 'normal', motionMode: 'cinematic', text: 'أنا أحمد — أصمّم وأبرمج وأصنع تجارب رقمية.', subtext: 'مواقع ومتاجر وأدوات برمجية وإعلانات، من الفكرة إلى التنفيذ.', primaryCta: 'استكشف خدماتي', secondaryCta: 'ابدأ مشروعك' },
  { id: 'blk-pos', type: 'positioning', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', text: 'صانع مستقل يجمع التصميم والبرمجة والإنتاج المرئي في مسار واحد.' },
  { id: 'blk-cap', type: 'capabilities', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', text: 'استكشف التخصصات' },
  { id: 'blk-sol', type: 'solutions', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'وش النتيجة اللي تحتاجها؟' },
  { id: 'blk-why', type: 'why-ahmed', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'ليش تشتغل معي؟' },
  { id: 'blk-time', type: 'timeline', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', text: 'كيف يمشي المشروع؟' },
  { id: 'blk-trust', type: 'trust-proof', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'وضوح قبل أي التزام' },
  {
    id: 'blk-faq', type: 'faq', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'أسئلة تتكرر قبل البدء',
    items: [
      { q: 'هل أستلم كامل الملفات والحسابات باسمي؟', a: 'نعم. النطاق، الاستضافة، حسابات المنصات، والشيفرة المصدرية تبقى ملكًا كاملًا لك عند التسليم.' },
      { q: 'هل السعر يشمل اشتراكات المنصات أو القوالب؟', a: 'لا. رسوم المنصات والاستضافة وبوابات الدفع تُدفع مباشرة منك لمزود الخدمة لتبقى الملكية واضحة لك.' },
      { q: 'كم جولة تعديل مشمولة في المشروع؟', a: 'يُتفق على عدد الجولات كتابيًا قبل البدء — غالبًا جولتان مركزتان لضمان السرعة وجودة النتيجة.' },
      { q: 'كيف أبدأ لو ما عندي رابط موقع أو متجر حاليًا؟', a: 'يكفي ترسل فكرتك باختصار عبر واتساب، وسأقترح عليك أنسب مسار وتكلفة مبدئية.' },
    ],
  },
  { id: 'blk-about', type: 'about', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'نبذة عن أحمد' },
  { id: 'blk-close', type: 'contact-closing', visible: true, align: 'start', spacing: 'normal', motionMode: 'cinematic', text: 'وش حاب نشتغل عليه؟' },
];

export const DEFAULT_HOME_BLOCKS_EN = [
  { id: 'blk-hero', type: 'hero', visible: true, align: 'center', spacing: 'normal', motionMode: 'cinematic', text: '', subtext: 'Websites, storefronts, custom tools, and product advertising — from idea to launch.', primaryCta: 'Explore services', secondaryCta: 'Start a project' },
  { id: 'blk-pos', type: 'positioning', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', text: 'One independent creator unifying design, engineering, and visual production.' },
  { id: 'blk-cap', type: 'capabilities', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', text: 'Explore Capabilities' },
  { id: 'blk-sol', type: 'solutions', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'Choose by Outcome' },
  { id: 'blk-why', type: 'why-ahmed', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'Why Work With Ahmed' },
  { id: 'blk-time', type: 'timeline', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', text: 'How Projects Move' },
  { id: 'blk-trust', type: 'trust-proof', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'Clarity Before Commitment' },
  {
    id: 'blk-faq', type: 'faq', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'Common Questions',
    items: [
      { q: 'Do I own all accounts, domains, and source files?', a: 'Yes. Domains, hosting, store accounts, and delivered code stay fully under your ownership.' },
      { q: 'Are platform subscriptions or paid themes included?', a: 'No. Third-party plans, hosting, and payment gateways are billed directly to you for full independence.' },
      { q: 'How are revisions handled?', a: 'Revision rounds are written into the scope up front — typically two focused rounds per milestone.' },
      { q: 'Can we talk before I have a live website or full brief?', a: 'Of course. Send a short message with your idea and I will outline the cleanest path forward.' },
    ],
  },
  { id: 'blk-about', type: 'about', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', text: 'About Ahmed' },
  { id: 'blk-close', type: 'contact-closing', visible: true, align: 'start', spacing: 'normal', motionMode: 'cinematic', text: 'What would you like to build?' },
];

export const ALLOWED_ALIGN = new Set(['start', 'center', 'end']);
export const ALLOWED_SPACING = new Set(['compact', 'normal', 'spacious']);
export const ALLOWED_MOTION = new Set(['off', 'subtle', 'editorial', 'cinematic']);

export function sanitizeBlock(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const type = BLOCK_TYPES.includes(raw.type) ? raw.type : 'paragraph';
  const id = typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{2,52}$/.test(raw.id) ? raw.id : `blk-${Date.now()}-${fallbackIdx}`;
  return {
    id,
    type,
    visible: raw.visible !== false,
    align: ALLOWED_ALIGN.has(raw.align) ? raw.align : 'start',
    spacing: ALLOWED_SPACING.has(raw.spacing) ? raw.spacing : 'normal',
    motionMode: ALLOWED_MOTION.has(raw.motionMode) ? raw.motionMode : 'subtle',
    text: typeof raw.text === 'string' ? raw.text.slice(0, 2000) : '',
    subtext: typeof raw.subtext === 'string' ? raw.subtext.slice(0, 1200) : '',
    primaryCta: typeof raw.primaryCta === 'string' ? raw.primaryCta.slice(0, 120) : '',
    secondaryCta: typeof raw.secondaryCta === 'string' ? raw.secondaryCta.slice(0, 120) : '',
    mediaUrl: typeof raw.mediaUrl === 'string' && /^(\/|https:\/\/)/.test(raw.mediaUrl) ? raw.mediaUrl : '',
    secondaryUrl: typeof raw.secondaryUrl === 'string' && /^(\/|https:\/\/)/.test(raw.secondaryUrl) ? raw.secondaryUrl : '',
    href: typeof raw.href === 'string' && /^(#|\/|https:\/\/wa\.me\/|mailto:|https:\/\/)/.test(raw.href) ? raw.href : '',
    items: Array.isArray(raw.items) ? raw.items.slice(0, 30) : [],
    featuredIds: Array.isArray(raw.featuredIds) ? raw.featuredIds.filter((s) => typeof s === 'string').slice(0, 12) : [],
  };
}

export function validateSlug(slug) {
  if (typeof slug !== 'string') return false;
  const s = slug.trim().toLowerCase();
  if (!s || /[^a-z0-9-]/.test(s)) return false;
  if (['admin', 'api', 'auth', 'preview', '_astro', 'media'].includes(s)) return false;
  return true;
}

export function checkCategoryCycle(categories, targetId, proposedParentId) {
  if (!proposedParentId) return false;
  if (targetId && proposedParentId === targetId) return true;
  const byId = new Map((categories || []).map((c) => [c.id, c]));
  let cur = proposedParentId;
  let guard = 0;
  while (cur && guard < 32) {
    if (targetId && cur === targetId) return true;
    cur = byId.get(cur)?.parent_id || null;
    guard++;
  }
  return guard >= 32;
}

export function getDescendantCategoryIds(categories, rootId) {
  const result = new Set([rootId]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const c of categories || []) {
      if (c.parent_id && result.has(c.parent_id) && !result.has(c.id)) {
        result.add(c.id);
        changed = true;
      }
    }
  }
  return result;
}
