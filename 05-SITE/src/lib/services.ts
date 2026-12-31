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
  platform: string;
  siteCategory: string;
  offer: {
    mode: 'quote' | 'exact' | 'from';
    currency?: 'SAR' | 'USD';
    minor?: number;
    approved: boolean;
  };
  relatedProjectSlugs: string[];
  ar: ServiceLocaleCopy;
  en: ServiceLocaleCopy;
}

const SERVICE_OVERRIDES = ((rawLiveCms as any)?.serviceOverrides || {}) as Record<string, any>;
export const ALL_SERVICES = (rawServices as ServiceItem[]).map((s) => {
  const ov = SERVICE_OVERRIDES[s.id];
  if (!ov) return s;
  return {
    ...s,
    ar: ov.ar
      ? {
          ...s.ar,
          title: ov.ar.title || s.ar.title,
          description: ov.ar.description || s.ar.description,
          ctaText: ov.ar.ctaText || s.ar.ctaText,
          whatsappDraft: ov.ar.whatsappDraft || s.ar.whatsappDraft,
          offer: ov.ar.offer?.approved
            ? { mode: ov.ar.offer.mode, currency: ov.ar.offer.currency, minor: ov.ar.offer.minor_units, approved: true }
            : s.offer,
        }
      : s.ar,
    en: ov.en
      ? {
          ...s.en,
          title: ov.en.title || s.en.title,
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
export const OFFICIAL_WHATSAPP_DIGITS = '966507432678';
export const OFFICIAL_WHATSAPP_DISPLAY = '+966 50 743 2678';
export const OFFICIAL_EMAIL = 'ahmed.fathi.smaili2009@gmail.com';

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export function buildWaUrl(draft: string, phone = OFFICIAL_WHATSAPP_DIGITS): string {
  const clean = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(draft.trim())}`;
}

export function formatOfferPrice(offer: ServiceItem['offer'], locale: Locale): string {
  if (!offer || !offer.approved || offer.mode === 'quote' || !offer.currency || !offer.minor) {
    return locale === 'ar' ? 'عرض سعر حسب النطاق المكتوب' : 'Custom quote based on written scope';
  }
  const major = (offer.minor / 100).toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US');
  const label = offer.mode === 'from' ? (locale === 'ar' ? 'يبدأ من ' : 'From ') : '';
  return `${label}${major} ${offer.currency}`;
}
