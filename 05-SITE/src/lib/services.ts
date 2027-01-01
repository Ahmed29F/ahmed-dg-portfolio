import rawServices from '../data/services.json';
import rawLiveCms from '../data/live-cms.json';
import type { Locale } from './paths';

export interface ServiceLocaleCopy {
  title: string;
  shortName: string;
  heroLead: string;
  description: string;
  ctaText: string;
  whatsappDraft: string;
  scope: string;
  inclusions: string[];
  exclusions: string[];
  thirdPartyFees: string;
  ownershipNote: string;
  timeline: string;
  revisionPolicy: string;
  clientInputs: string[];
  faq: Array<{ q: string; a: string }>;
}

export interface ServiceItem {
  id: string;
  slug: string;
  slugs?: { ar: string; en: string };
  family?: string;
  parentServiceId?: string | null;
  platform: string;
  siteCategory: string;
  offer: {
    mode: 'quote' | 'exact' | 'from';
    currency?: 'SAR' | 'USD';
    minor?: number;
    approved: boolean;
  };
  relatedProjectSlugs: string[];
  ar: ServiceLocaleCopy & { offer?: ServiceItem['offer'] };
  en: ServiceLocaleCopy & { offer?: ServiceItem['offer'] };
  bodyBlocks?: { ar: Array<{ type: string; text: string }>; en: Array<{ type: string; text: string }> };
}

const LIVE = (rawLiveCms || {}) as any;
const SERVICE_OVERRIDES = (LIVE.serviceOverrides || {}) as Record<string, any>;
const EXTRA_SERVICES = (Array.isArray(LIVE.extraServices) ? LIVE.extraServices : []) as ServiceItem[];

const MERGED_BASE: ServiceItem[] = (rawServices as ServiceItem[]).map((s) => {
  const ov = SERVICE_OVERRIDES[s.id];
  if (!ov) return s;
  return {
    ...s,
    slugs: { ar: ov.ar?.slug || s.slug, en: ov.en?.slug || s.slug },
    ar: ov.ar
      ? {
          ...s.ar,
          title: ov.ar.title || s.ar.title,
          shortName: ov.ar.shortName || s.ar.shortName,
          description: ov.ar.description || s.ar.description,
          ctaText: (ov.ar.ctaText && ov.ar.ctaText !== 'أرسل رابط متجري لأحمد') ? ov.ar.ctaText : s.ar.ctaText,
          whatsappDraft: (ov.ar.whatsappDraft && !ov.ar.whatsappDraft.includes('اختيارياً')) ? ov.ar.whatsappDraft : s.ar.whatsappDraft,
          offer: ov.ar.offer?.approved
            ? { mode: ov.ar.offer.mode, currency: ov.ar.offer.currency, minor: ov.ar.offer.minor_units, approved: true }
            : s.offer,
        }
      : s.ar,
    en: ov.en
      ? {
          ...s.en,
          title: ov.en.title || s.en.title,
          shortName: ov.en.shortName || s.en.shortName,
          description: ov.en.description || s.en.description,
          ctaText: ov.en.ctaText || s.en.ctaText,
          whatsappDraft: ov.en.whatsappDraft || s.en.whatsappDraft,
          offer: ov.en.offer?.approved
            ? { mode: ov.en.offer.mode, currency: ov.en.offer.currency, minor: ov.en.offer.minor_units, approved: true }
            : s.offer,
        }
      : s.en,
    bodyBlocks: { ar: ov.ar?.body || [], en: ov.en?.body || [] },
  };
});

export const ALL_SERVICES: ServiceItem[] = [...MERGED_BASE, ...EXTRA_SERVICES];
export const OFFICIAL_WHATSAPP_DIGITS = '966507432678';
export const OFFICIAL_WHATSAPP_DISPLAY = '+966 50 743 2678';
export const OFFICIAL_EMAIL = 'ahmed.fathi.smaili2009@gmail.com';

export function getServiceBySlug(slug: string, locale?: Locale): ServiceItem | undefined {
  return ALL_SERVICES.find((s) =>
    s.slug === slug ||
    (locale ? s.slugs?.[locale] === slug : (s.slugs?.ar === slug || s.slugs?.en === slug))
  );
}

export function getServiceSlug(service: ServiceItem, locale: Locale): string {
  return service.slugs?.[locale] || service.slug;
}

export function buildWaUrl(draft: string, phone = OFFICIAL_WHATSAPP_DIGITS): string {
  const clean = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(draft.trim())}`;
}

export function buildProjectWaDraft(locale: Locale, projectTitle?: string, serviceName?: string): string {
  if (locale === 'ar') {
    if (projectTitle && serviceName) return `هلا أحمد، شاهدت مشروع ${projectTitle} وأرغب بتنفيذ ${serviceName} مشابه لنشاطي. ممكن توضح لي التفاصيل والتكلفة؟`;
    if (projectTitle) return `هلا أحمد، شاهدت مشروع ${projectTitle} وأرغب بتنفيذ مشروع مشابه لنشاطي. ممكن توضح لي التفاصيل والتكلفة؟`;
    if (serviceName) return `هلا أحمد، اطلعت على خدمة ${serviceName}، وأرغب بمعرفة التكلفة والمدة المطلوبة لمشروعي.`;
    return 'هلا أحمد، اطلعت على موقعك وأرغب ببدء مشروع جديد معك.';
  }
  if (projectTitle && serviceName) return `Hi Ahmed, I viewed ${projectTitle} and I’m interested in a similar ${serviceName}. Could you share the expected scope, timeline and quotation?`;
  if (projectTitle) return `Hi Ahmed, I viewed ${projectTitle} and would like to discuss a similar project. Could you share the next steps and quotation?`;
  if (serviceName) return `Hi Ahmed, I’m interested in your ${serviceName} service. Could you share the expected scope, timeline and quotation?`;
  return 'Hi Ahmed, I viewed your website and would like to discuss a new project.';
}

export const DEFAULT_CONTACT_TOPICS = {
  ar: ['تصميم موقع', 'متجر إلكتروني', 'أداة برمجية', 'إعلان منتج', 'موشن جرافيك', 'مرئيات منتجات'],
  en: ['Website', 'Storefront', 'Web tool', 'Product film', 'Motion graphics', 'Product visuals'],
};

export function getContactTopics(locale: Locale): string[] {
  const fromSettings = LIVE?.siteSettings?.contact_topics?.[locale];
  if (Array.isArray(fromSettings) && fromSettings.length > 0) {
    return fromSettings.filter((x: unknown) => typeof x === 'string' && x.trim().length > 0);
  }
  return DEFAULT_CONTACT_TOPICS[locale];
}

export function buildContactWaDraft(locale: Locale, topic?: string): string {
  const clean = (topic || '').trim();
  if (locale === 'ar') {
    return clean
      ? `هلا أحمد، أبي أستفسر عن ${clean} لنشاطي. وش تحتاج مني عشان تقدّر التكلفة والمدة؟`
      : 'هلا أحمد، اطلعت على موقعك وأرغب بمناقشة مشروع جديد معك. وش تحتاج مني عشان تقدّر النطاق والتكلفة؟';
  }
  if (!clean) {
    return 'Hi Ahmed, I viewed your website and would like to discuss a new project. What do you need from me to estimate scope and cost?';
  }
  const map: Record<string, string> = {
    'Website': 'a website for my business',
    'Storefront': 'an online storefront for my brand',
    'Web tool': 'a custom web tool for my workflow',
    'Product film': 'a product launch video',
    'Motion graphics': 'motion graphics for my campaign',
    'Product visuals': 'product visuals for my store',
  };
  const phrase = map[clean] || clean;
  return `Hi Ahmed, I’d like ${phrase}. What do you need from me to estimate scope, timeline and cost?`;
}

export function formatOfferPrice(offer: ServiceItem['offer'], locale: Locale): string {
  if (!offer || !offer.approved || offer.mode === 'quote' || !offer.currency || !offer.minor) {
    return locale === 'ar' ? 'عرض سعر حسب النطاق المكتوب' : 'Custom quote based on written scope';
  }
  const major = (offer.minor / 100).toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US');
  const label = offer.mode === 'from' ? (locale === 'ar' ? 'يبدأ من ' : 'From ') : '';
  return `${label}${major} ${offer.currency}`;
}
