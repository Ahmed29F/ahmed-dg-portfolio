import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { sanitizePlacement, resolvePlacementsForPage, checkCategoryCycle, validateSlug } from '../src/lib/cms-schema.mjs';

test('Placements stay empty on homepage by default and resolve deterministically when explicitly added', () => {
  assert.deepEqual(resolvePlacementsForPage([], 'home', 'ar', 'before-closing'), []);
  const sample = [
    { id: 'pl-1', entityId: 'mukth-oud', entityKind: 'project', targetPages: ['work', 'services/salla-store-design'], slot: 'before-closing', order: 2, locale: 'both', visible: true },
    { id: 'pl-2', entityId: 'top-store', entityKind: 'project', targetPages: ['home'], slot: 'before-closing', order: 1, locale: 'ar', visible: true },
    { id: 'pl-3', entityId: 'hidden-one', entityKind: 'project', targetPages: ['home'], slot: 'before-closing', order: 0, locale: 'ar', visible: false },
  ];
  assert.equal(resolvePlacementsForPage(sample, 'home', 'en', 'before-closing').length, 0);
  const homeAr = resolvePlacementsForPage(sample, 'home', 'ar', 'before-closing');
  assert.equal(homeAr.length, 1);
  assert.equal(homeAr[0].entityId, 'top-store');
  const svc = resolvePlacementsForPage(sample, 'services/salla-store-design', 'en', 'before-closing');
  assert.equal(svc[0].entityId, 'mukth-oud');
});

test('Invalid placements, slugs, and category cycles are rejected', () => {
  assert.equal(sanitizePlacement({ entityId: '../evil', targetPages: ['home'] }), null);
  assert.equal(validateSlug('admin'), false);
  assert.equal(validateSlug('salla-perfume'), true);
  const cats = [{ id: 'a', parent_id: null }, { id: 'b', parent_id: 'a' }, { id: 'c', parent_id: 'b' }];
  assert.equal(checkCategoryCycle(cats, 'a', 'c'), true);
  assert.equal(checkCategoryCycle(cats, 'c', 'a'), false);
});

test('Public dist contains zero admin folder or admin labels (run after build)', () => {
  const distDir = path.resolve(process.cwd(), 'dist');
  if (!fs.existsSync(distDir)) return;
  assert.equal(fs.existsSync(path.join(distDir, 'admin')), false, 'dist/admin must not exist on public GitHub Pages');
  for (const rel of ['ar/index.html', 'en/index.html', 'ar/services/index.html', 'ar/work/index.html']) {
    const p = path.join(distDir, rel);
    if (!fs.existsSync(p)) continue;
    const html = fs.readFileSync(p, 'utf-8');
    assert.equal(html.includes('لوحة الإدارة'), false, `Arabic admin label leaked in ${rel}`);
    assert.equal(html.includes('Admin Console'), false, `English admin label leaked in ${rel}`);
    assert.equal(/href="[^"]*\/admin\/"/.test(html), false, `Admin link leaked in ${rel}`);
  }
});
