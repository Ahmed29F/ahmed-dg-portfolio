import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildLocaleLinks,
  buildWhatsAppHref,
  editLocale,
  entityHash,
  publishLocales,
  resolveOfferPrice,
  safeRate,
  validateSlug,
} from '../src/lib/markets-contract.ts';

const baseLive = {
  id: 'svc-salla-redesign',
  ar: {
    locale: 'ar',
    revision: 1,
    state: 'approved',
    slug: 'salla-store-redesign',
    title: 'إعادة تصميم متجر سلة',
    description: 'ترتيب واجهة المتجر للجوال ووضوح الطلب.',
    cta: 'أرسل رابط متجري لأحمد',
    offer: { mode: 'quote' },
  },
  en: {
    locale: 'en',
    revision: 1,
    state: 'approved',
    slug: 'salla-store-redesign',
    title: 'Salla Storefront Redesign',
    description: 'Mobile-first RTL/LTR storefront clarity.',
    cta: 'Discuss my storefront',
    offer: { mode: 'quote' },
  },
};

test('editing ar leaves en completely isolated', () => {
  const edited = editLocale(baseLive, 'ar', { title: 'تطوير واجهة سلة' });
  assert.equal(edited.ar.revision, 2);
  assert.equal(edited.ar.state, 'draft');
  assert.equal(edited.en.revision, 1);
  assert.equal(edited.en.state, 'approved');
  assert.equal(edited.en.title, baseLive.en.title);
});

test('protected fields cannot be overwritten via editLocale', () => {
  assert.throws(() => editLocale(baseLive, 'ar', { state: 'approved' }), /protected/);
  assert.throws(() => editLocale(baseLive, 'en', { revision: 99 }), /protected/);
});

test('publishing rejects draft or stale parent hash', () => {
  const draft = editLocale(baseLive, 'ar', { title: 'مسودة' });
  assert.throws(() => publishLocales(baseLive, draft, ['ar'], entityHash(baseLive)), /incomplete/);
  assert.throws(() => publishLocales(baseLive, baseLive, ['ar'], 'wrong-hash'), /stale/);
});

test('independent ar publish preserves en live counterpart', () => {
  const cand = structuredClone(baseLive);
  cand.ar.revision = 2;
  cand.ar.title = 'إعادة تصميم متجر سلة — نسخة 2';
  cand.en.state = 'draft';
  const next = publishLocales(baseLive, cand, ['ar'], entityHash(baseLive));
  assert.equal(next.ar.title, cand.ar.title);
  assert.equal(next.en.title, baseLive.en.title);
  assert.equal(next.en.state, 'approved');
});

test('offer pricing enforces explicit approval and rejects implicit FX', () => {
  assert.deepEqual(resolveOfferPrice({ mode: 'exact', currency: 'SAR', minor: 150000, approved: false }), { mode: 'quote' });
  assert.deepEqual(resolveOfferPrice({ mode: 'from', currency: 'SAR', minor: 150000, approved: true }), {
    mode: 'from',
    currency: 'SAR',
    minor: 150000,
  });
  assert.throws(() => resolveOfferPrice({ mode: 'exact', currency: 'EUR', minor: 1000, approved: true }), /price/);
  assert.throws(() => resolveOfferPrice({ mode: 'exact', currency: 'SAR', minor: -10, approved: true }), /price/);
});

test('slug validation blocks reserved and traversal paths', () => {
  assert.equal(validateSlug('salla-store-redesign'), true);
  assert.equal(validateSlug('admin'), false);
  assert.equal(validateSlug('../etc'), false);
  assert.equal(validateSlug('a/b'), false);
});

test('canonical and hreflang links match subpath base', () => {
  const res = buildLocaleLinks(baseLive, 'https://ahmed29f.github.io/ahmed-dg-portfolio/');
  assert.equal(res.ar.dir, 'rtl');
  assert.equal(res.en.dir, 'ltr');
  assert.equal(res.ar.canonical, 'https://ahmed29f.github.io/ahmed-dg-portfolio/ar/services/salla-store-redesign/');
  assert.equal(res.en.alternates.ar, res.ar.canonical);
});

test('safeRate returns null for zero denominator and buildWhatsAppHref encodes draft', () => {
  assert.equal(safeRate(0, 0), null);
  assert.equal(safeRate(3, 10), 0.3);
  const href = buildWhatsAppHref('+966 50 743 2678', 'مرحبا أحمد — أود مناقشة متجر سلة');
  assert.match(href, /^https:\/\/wa\.me\/966507432678\?text=%D9/);
  assert.throws(() => buildWhatsAppHref('966507432678', '   '), /empty_draft/);
});
