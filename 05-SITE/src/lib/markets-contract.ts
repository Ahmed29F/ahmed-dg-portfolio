// Application port of the AHMED DG V4 pure markets contract (mirrors DG/v4/markets.mjs)
import { createHash } from 'node:crypto';

export const SUPPORTED_LOCALES = ['ar', 'en'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export type TranslationState = 'draft' | 'review' | 'approved' | 'published' | 'archived';

export interface OfferTerms {
  mode: 'quote' | 'exact' | 'from';
  currency?: 'SAR' | 'USD';
  minor?: number;
  approved?: boolean;
}

export interface LocaleDraft {
  locale: SupportedLocale;
  revision: number;
  state: TranslationState;
  slug: string;
  title: string;
  description: string;
  cta: string;
  offer?: OfferTerms;
}

export interface PairedEntity {
  id: string;
  ar: LocaleDraft;
  en: LocaleDraft;
}

function need(ok: unknown, msg: string): asserts ok {
  if (!ok) throw new Error(msg);
}

function assertLocale(l: string): asserts l is SupportedLocale {
  need((SUPPORTED_LOCALES as readonly string[]).includes(l), 'locale');
}

function canonicalize(x: unknown): unknown {
  if (Array.isArray(x)) return x.map(canonicalize);
  if (x && typeof x === 'object') {
    const rec = x as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(rec)
        .sort()
        .map((k) => [k, canonicalize(rec[k])])
    );
  }
  return x;
}

export function entityHash(x: unknown): string {
  return createHash('sha256').update(JSON.stringify(canonicalize(x))).digest('hex');
}

export function editLocale(
  record: PairedEntity,
  locale: SupportedLocale,
  changes: Partial<Omit<LocaleDraft, 'locale' | 'revision' | 'state'>> & Record<string, unknown>
): PairedEntity {
  assertLocale(locale);
  need(
    !['locale', 'id', 'revision', 'state'].some((k) => Object.prototype.hasOwnProperty.call(changes, k)),
    'protected'
  );
  const next = structuredClone(record);
  next[locale] = {
    ...next[locale],
    ...(structuredClone(changes) as Partial<LocaleDraft>),
    locale,
    state: 'draft',
    revision: record[locale].revision + 1,
  };
  return next;
}

export function resolveOfferPrice(o?: OfferTerms): OfferTerms {
  if (!o || o.approved !== true || o.mode === 'quote') return { mode: 'quote' };
  need(
    (o.mode === 'exact' || o.mode === 'from') &&
      (o.currency === 'SAR' || o.currency === 'USD') &&
      Number.isSafeInteger(o.minor) &&
      (o.minor as number) > 0,
    'price'
  );
  return { mode: o.mode, currency: o.currency, minor: o.minor };
}

export function validateSlug(slug: string): boolean {
  const reserved = new Set(['admin', 'api', 'auth', 'preview', '_astro', 'media']);
  if (typeof slug !== 'string' || !slug.trim()) return false;
  if (!/^[\p{L}\p{N}\p{M}-]+$/u.test(slug)) return false;
  if (reserved.has(slug.toLowerCase())) return false;
  return true;
}

function validateDraft(d: LocaleDraft | undefined, locale: SupportedLocale): asserts d is LocaleDraft {
  need(
    d &&
      d.locale === locale &&
      d.state === 'approved' &&
      d.title.trim().length > 0 &&
      d.description.trim().length > 0 &&
      d.cta.trim().length > 0,
    'incomplete'
  );
  need(validateSlug(d.slug), 'slug');
  resolveOfferPrice(d.offer);
}

export function publishLocales(
  live: PairedEntity,
  candidate: PairedEntity,
  selected: SupportedLocale[],
  parentHash: string
): PairedEntity {
  need(entityHash(live) === parentHash, 'stale');
  need(selected.length > 0 && new Set(selected).size === selected.length, 'selection');
  need(live.id === candidate.id, 'identity');
  const next = structuredClone(live);
  for (const locale of selected) {
    assertLocale(locale);
    validateDraft(candidate[locale], locale);
    next[locale] = structuredClone(candidate[locale]);
    const resolved = resolveOfferPrice(next[locale].offer);
    next[locale].offer = resolved.mode === 'quote' ? resolved : { ...resolved, approved: true };
  }
  for (const locale of SUPPORTED_LOCALES) {
    validateDraft(next[locale], locale);
  }
  return next;
}

export function buildLocaleLinks(item: PairedEntity, base: string) {
  const b = new URL(base);
  need(b.protocol === 'https:' && b.pathname.endsWith('/') && !b.search && !b.hash, 'base');
  const paths = Object.fromEntries(
    SUPPORTED_LOCALES.map((locale) => {
      validateDraft(item[locale], locale);
      const href = new URL(`${locale}/services/${encodeURIComponent(item[locale].slug.normalize('NFC'))}/`, b).href;
      return [locale, href];
    })
  ) as Record<SupportedLocale, string>;
  return {
    ar: { canonical: paths.ar, alternates: { ...paths }, dir: 'rtl' as const },
    en: { canonical: paths.en, alternates: { ...paths }, dir: 'ltr' as const },
  };
}

export function safeRate(k: number, n: number): number | null {
  return Number.isInteger(k) && Number.isInteger(n) && n > 0 && k >= 0 && k <= n ? k / n : null;
}

export function buildWhatsAppHref(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/[^0-9]/g, '');
  need(/^[0-9]{9,15}$/.test(cleanPhone), 'phone');
  const text = message.trim();
  need(text.length > 0, 'empty_draft');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
