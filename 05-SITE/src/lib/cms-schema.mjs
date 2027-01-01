// Unified AHMED DG Vision 6 CMS Schema & 21-Block Registry
// Shared between /admin/ editor, live preview, project-snapshot.mjs, and Astro rendering.

export const BLOCK_TYPES = [
  'hero',
  'selected-works',
  'expertise',
  'web-stores',
  'screening-room',
  'product-visuals',
  'programming',
  'work-archive-preview',
  'process',
  'trust-proof',
  'about',
  'contact-closing',
  'heading',
  'paragraph',
  'proof',
  'cta',
  'full-bleed-image',
  'before-after',
  'faq',
  'offers',
  'testimonials',
  'layout-group',
];

export const BLOCK_LABELS = {
  hero: { ar: 'المقدمة والهوية (Hero + DG 3D)', en: 'Hero & DG 3D Identity' },
  'selected-works': { ar: 'أعمال مختارة', en: 'Selected Works' },
  expertise: { ar: 'مجالات الخبرة التفاعلية', en: 'Interactive Expertise' },
  'web-stores': { ar: 'المواقع والمتاجر (جهازان)', en: 'Websites & Dual-Device Stores' },
  'screening-room': { ar: 'غرفة العرض (فيديو)', en: 'Screening Room (Video)' },
  'product-visuals': { ar: 'مرئيات المنتجات + Lightbox', en: 'Product Visuals & Lightbox' },
  programming: { ar: 'البرمجة والأدوات الرقمية', en: 'Programming & Digital Tools' },
  'work-archive-preview': { ar: 'معاينة المعرض الكامل', en: 'Work Archive Preview' },
  process: { ar: 'طريقة العمل', en: 'Working Process' },
  'trust-proof': { ar: 'الثقة والإثبات الموثّق', en: 'Trust & Verified Proof' },
  about: { ar: 'عن أحمد', en: 'About Ahmed' },
  'contact-closing': { ar: 'الختام والتواصل السريع', en: 'Closing & Quick Contact' },
  heading: { ar: 'عنوان فرعي', en: 'Heading' },
  paragraph: { ar: 'فقرة نصية', en: 'Paragraph' },
  proof: { ar: 'إثبات / نتيجة', en: 'Proof / Deliverable' },
  cta: { ar: 'زر واتساب مباشر', en: 'Direct WhatsApp CTA' },
  'full-bleed-image': { ar: 'صورة بعرض كامل', en: 'Full-Bleed Image' },
  'before-after': { ar: 'مقارنة قبل وبعد', en: 'Before / After Comparison' },
  faq: { ar: 'أسئلة شائعة', en: 'FAQ Accordion' },
  offers: { ar: 'الباقات والعروض', en: 'Offers & Packages' },
  testimonials: { ar: 'آراء العملاء الموثّقة', en: 'Verified Testimonials' },
  'layout-group': { ar: 'مجموعة تخطيط مرنة', en: 'Reusable Layout Group' },
};

export const SAFE_PALETTES = {
  petrol: { bg: '#14232C', surface: '#203941', ivory: '#F4F1E9', silver: '#B7C9CC', accent: '#72BDB7', paper: '#F4F1E9', ink: '#14232C' },
  obsidian: { bg: '#12161A', surface: '#1D252C', ivory: '#F4F1E9', silver: '#BCC5CA', accent: '#8CC4BD', paper: '#F5F3EE', ink: '#12161A' },
  mineral: { bg: '#192226', surface: '#26343B', ivory: '#F8F7F4', silver: '#C2CDD0', accent: '#62A8A3', paper: '#F8F7F4', ink: '#191A18' },
};

export const DEFAULT_HOME_BLOCKS_AR = [
  { id: 'blk-hero', type: 'hero', visible: true, align: 'start', spacing: 'normal', motionMode: 'cinematic', focalPoint: 'center', text: 'أنا أحمد. أصمّم وأبرمج وأصنع أفلامًا لعلامتك.' },
  { id: 'blk-selected', type: 'selected-works', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', focalPoint: 'center', text: 'أعمال مختارة' },
  { id: 'blk-expertise', type: 'expertise', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'مجالات الخبرة' },
  { id: 'blk-stores', type: 'web-stores', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', focalPoint: 'center', text: 'المواقع والمتاجر' },
  { id: 'blk-film', type: 'screening-room', visible: true, align: 'start', spacing: 'normal', motionMode: 'cinematic', focalPoint: 'center', text: 'غرفة العرض' },
  { id: 'blk-visuals', type: 'product-visuals', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'مرئيات المنتجات' },
  { id: 'blk-code', type: 'programming', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'البرمجة والأدوات الرقمية' },
  { id: 'blk-archive', type: 'work-archive-preview', visible: true, align: 'start', spacing: 'compact', motionMode: 'subtle', focalPoint: 'center', text: 'معرض الأعمال الكامل' },
  { id: 'blk-process', type: 'process', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'طريقة العمل' },
  { id: 'blk-trust', type: 'trust-proof', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'الثقة والمخرجات الموثّقة' },
  { id: 'blk-about', type: 'about', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'عن أحمد' },
  { id: 'blk-closing', type: 'contact-closing', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'وش حاب نشتغل عليه؟' },
];

export const DEFAULT_HOME_BLOCKS_EN = [
  { id: 'blk-hero', type: 'hero', visible: true, align: 'start', spacing: 'normal', motionMode: 'cinematic', focalPoint: 'center', text: 'I’m Ahmed. I design websites, build digital tools and direct product films.' },
  { id: 'blk-selected', type: 'selected-works', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', focalPoint: 'center', text: 'Selected Work' },
  { id: 'blk-expertise', type: 'expertise', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'Disciplines' },
  { id: 'blk-stores', type: 'web-stores', visible: true, align: 'start', spacing: 'normal', motionMode: 'editorial', focalPoint: 'center', text: 'Websites & Storefronts' },
  { id: 'blk-film', type: 'screening-room', visible: true, align: 'start', spacing: 'normal', motionMode: 'cinematic', focalPoint: 'center', text: 'The Screening Room' },
  { id: 'blk-visuals', type: 'product-visuals', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'Product Visuals' },
  { id: 'blk-code', type: 'programming', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'Programming & Digital Tools' },
  { id: 'blk-archive', type: 'work-archive-preview', visible: true, align: 'start', spacing: 'compact', motionMode: 'subtle', focalPoint: 'center', text: 'Full Work Archive' },
  { id: 'blk-process', type: 'process', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'How We Work' },
  { id: 'blk-trust', type: 'trust-proof', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'Verified Output & Clarity' },
  { id: 'blk-about', type: 'about', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'About Ahmed' },
  { id: 'blk-closing', type: 'contact-closing', visible: true, align: 'start', spacing: 'normal', motionMode: 'subtle', focalPoint: 'center', text: 'What would you like to build?' },
];

export const ALLOWED_ALIGN = new Set(['start', 'center', 'end']);
export const ALLOWED_SPACING = new Set(['compact', 'normal', 'spacious']);
export const ALLOWED_MOTION = new Set(['off', 'subtle', 'editorial', 'cinematic']);
export const ALLOWED_FOCAL = new Set(['center', 'top', 'bottom', 'left', 'right']);

export function sanitizeBlock(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const type = BLOCK_TYPES.includes(raw.type) ? raw.type : 'paragraph';
  const id = typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{2,48}$/.test(raw.id) ? raw.id : `blk-${Date.now()}-${fallbackIdx}`;
  return {
    id,
    type,
    visible: raw.visible !== false,
    align: ALLOWED_ALIGN.has(raw.align) ? raw.align : 'start',
    spacing: ALLOWED_SPACING.has(raw.spacing) ? raw.spacing : 'normal',
    motionMode: ALLOWED_MOTION.has(raw.motionMode) ? raw.motionMode : 'subtle',
    focalPoint: ALLOWED_FOCAL.has(raw.focalPoint) ? raw.focalPoint : 'center',
    text: typeof raw.text === 'string' ? raw.text.slice(0, 2000) : '',
    mediaUrl: typeof raw.mediaUrl === 'string' && /^(\/|https:\/\/)/.test(raw.mediaUrl) ? raw.mediaUrl : '',
    secondaryUrl: typeof raw.secondaryUrl === 'string' && /^(\/|https:\/\/)/.test(raw.secondaryUrl) ? raw.secondaryUrl : '',
    href: typeof raw.href === 'string' && /^(#|\/|https:\/\/wa\.me\/|mailto:|https:\/\/)/.test(raw.href) ? raw.href : '',
    items: Array.isArray(raw.items) ? raw.items.slice(0, 20) : [],
    featuredIds: Array.isArray(raw.featuredIds) ? raw.featuredIds.filter((s) => typeof s === 'string').slice(0, 6) : [],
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
