// Exports approved live snapshot from Supabase staging (including dynamic nested categories,
// newly created projects like #28, overrides, offers, and visual builder sections)
// into src/data/live-cms.json AND generates expected.json BEFORE reading dist HTML.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, '..');
const dgRoot = path.resolve(siteDir, '..', '..');

const args = process.argv.slice(2);
function getArg(name, fallback) {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const siteUrl = getArg('--site-url', 'https://ahmed29f.github.io').replace(/\/$/, '');
const rawBase = getArg('--base-path', '/');
const basePath = rawBase.startsWith('/') ? (rawBase.endsWith('/') ? rawBase : `${rawBase}/`) : `/${rawBase}/`;
const expectedOut = getArg('--expected-out', path.join(dgRoot, '.run', 'expected.json'));
const snapshotOnly = args.includes('--skip-remote');

const phone = '966507432678';
const historicalProjects = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'normalized-projects.json'), 'utf8'));
const services = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'services.json'), 'utf8'));
const historicalIds = new Set(historicalProjects.map((p) => p.id));

let liveCms = { categories: [], extraProjects: [], projectOverrides: {}, serviceOverrides: {} };
let stagingStats = null;

if (!snapshotOnly) {
  try {
    const supabaseExe = path.join(dgRoot, '.run', 'tools', 'node_modules', '@supabase', 'cli-windows-x64', 'bin', 'supabase.exe');
    const ref = 'hyrbjhgkmarybtedcujt';
    if (fs.existsSync(supabaseExe)) {
      const keysRaw = execFileSync(supabaseExe, ['projects', 'api-keys', '--project-ref', ref, '--output', 'json'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      const serviceKey = JSON.parse(keysRaw).find((k) => k.name === 'service_role' || k.type === 'secret')?.api_key;
      if (serviceKey) {
        const hdr = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` };
        const get = async (route) => {
          const r = await fetch(`https://${ref}.supabase.co${route}`, { headers: hdr });
          if (!r.ok) throw new Error(`${route} -> ${r.status}`);
          return r.json();
        };
        const [entities, translations, pointers, categories, offers] = await Promise.all([
          get('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,category_id,platform,is_concept,factual_proof,live_url&order=created_at.asc'),
          get('/rest/v1/dg_entity_translations?select=entity_id,locale,revision,state,slug,title,description,hero,body,alt_text,cta_text,whatsapp_template'),
          get('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
          get('/rest/v1/dg_categories?select=id,parent_id,slug,title_ar,title_en,sort_order&order=sort_order.asc'),
          get('/rest/v1/dg_offer_terms?select=entity_id,locale,mode,currency,minor_units,approved'),
        ]);

        const trMap = new Map(translations.map((t) => [`${t.entity_id}:${t.locale}:${t.revision}`, t]));
        const ptrMap = new Map(pointers.map((p) => [`${p.entity_id}:${p.locale}`, p]));
        const catMap = new Map(categories.map((c) => [c.id, c]));

        liveCms.categories = categories;
        let nextIdx = historicalProjects.length + 1;

        for (const e of entities) {
          const arPtr = ptrMap.get(`${e.id}:ar`);
          const enPtr = ptrMap.get(`${e.id}:en`);
          const arTr = arPtr ? trMap.get(`${e.id}:ar:${arPtr.published_revision}`) : null;
          const enTr = enPtr ? trMap.get(`${e.id}:en:${enPtr.published_revision}`) : null;

          if (e.entity_kind === 'project') {
            if (historicalIds.has(e.legacy_id)) {
              const ov = {};
              if (arTr) ov.ar = { title: arTr.title, summary: arTr.description, body: arTr.body || [] };
              if (enTr) ov.en = { title: enTr.title, summary: enTr.description, body: enTr.body || [] };
              if (Object.keys(ov).length) liveCms.projectOverrides[e.legacy_id] = ov;
            } else if (arTr && enTr) {
              const heroUrl = arTr.hero?.imageUrl || enTr.hero?.imageUrl || '/media/luxury-arabic-fragrance-house/hero.webp';
              const catObj = e.category_id ? catMap.get(e.category_id) : null;
              const slug = arTr.slug;
              liveCms.extraProjects.push({
                index: nextIdx++,
                id: e.legacy_id || e.id,
                slug,
                siteCategory: e.site_category || 'stores',
                categoryPath: catObj ? { ar: catObj.title_ar, en: catObj.title_en, slug: catObj.slug } : null,
                featured: Boolean(e.factual_proof?.featured),
                featuredOrder: null,
                isConcept: Boolean(e.is_concept),
                classification: e.is_concept
                  ? { ar: 'نموذج مفهومي', en: 'Concept study' }
                  : { ar: 'عمل عميل', en: 'Client work' },
                year: 2026,
                industry: e.site_category || 'stores',
                platform: e.platform || 'Salla',
                liveUrl: e.live_url || '',
                title: { ar: arTr.title, en: enTr.title },
                summary: { ar: arTr.description, en: enTr.description },
                creativeDirection: { ar: arTr.description, en: enTr.description },
                scope: { ar: arTr.description, en: enTr.description },
                challenge: { ar: arTr.description, en: enTr.description },
                solution: { ar: arTr.description, en: enTr.description },
                alt: { ar: arTr.alt_text || arTr.title, en: enTr.alt_text || enTr.title },
                bodyBlocks: { ar: arTr.body || [], en: enTr.body || [] },
                tools: [],
                services: [],
                tags: [],
                videoMeta: null,
                atmosphere: { rgb: '23,58,86', accent: '#173A56', label: 'editorial' },
                media: {
                  hero: { src_rel: heroUrl, out_rel: heroUrl, width: 1024, height: 640, orig_width: 1024, orig_height: 640, orig_bytes: 0, out_bytes: 0 },
                  thumbnail: { src_rel: heroUrl, out_rel: heroUrl, width: 720, height: 450, orig_width: 720, orig_height: 450, orig_bytes: 0, out_bytes: 0 },
                  desktop: [],
                  mobile: [],
                  gallery: [],
                  boards: [],
                  videos: [],
                },
                canonicalPath: `/ar/work/${slug}/`,
              });
            }
          } else if (e.entity_kind === 'service' && e.legacy_id) {
            const arOffer = offers.find((o) => o.entity_id === e.id && o.locale === 'ar' && o.approved);
            const enOffer = offers.find((o) => o.entity_id === e.id && o.locale === 'en' && o.approved);
            liveCms.serviceOverrides[e.legacy_id] = {
              ar: arTr ? { title: arTr.title, description: arTr.description, ctaText: arTr.cta_text, whatsappDraft: arTr.whatsapp_template, body: arTr.body || [], offer: arOffer || null } : null,
              en: enTr ? { title: enTr.title, description: enTr.description, ctaText: enTr.cta_text, whatsappDraft: enTr.whatsapp_template, body: enTr.body || [], offer: enOffer || null } : null,
            };
          }
        }

        fs.writeFileSync(path.join(siteDir, 'src', 'data', 'live-cms.json'), JSON.stringify(liveCms, null, 2) + '\n', 'utf8');
        stagingStats = {
          ref,
          entity_count: entities.length,
          live_pointer_count: pointers.length,
          category_count: categories.length,
          extra_projects: liveCms.extraProjects.length,
          exported_at: new Date().toISOString(),
        };
        fs.writeFileSync(
          path.join(siteDir, 'src', 'data', 'release-snapshot.json'),
          JSON.stringify({ meta: stagingStats, entities_count: entities.length, pointers }, null, 2) + '\n',
          'utf8'
        );
      }
    }
  } catch (err) {
    console.warn('Snapshot export skipped:', err.message);
  }
}

const allProjects = [...historicalProjects, ...liveCms.extraProjects];
const arCopyText = {
  siteTitle: 'AHMED DG — تصميم متاجر سلة وواجهات عربية وإنجليزية',
  siteDescription:
    'عندك متجر سلة وتبي ترتّب واجهته؟ نصمم واجهات متاجر سلة واضحة على الجوال وفيديوهات إطلاق منتجات بنطاق عمل مكتوب وملكية كاملة.',
  workTitle: 'معرض الأعمال الكامل',
  workDesc: `${allProjects.length} عملاً موثقاً تشمل مواقع وصفحات هبوط ومتاجر وتصوير منتجات وإعلانات وموشن جرافيك.`,
  servicesTitle: 'الخدمات ونطاق العمل',
  servicesDesc: 'خدمات متاجر سلة والواجهات ثنائية اللغة وفيديوهات إطلاق المنتجات مع سياسة تسعير واضحة.',
};
const enCopyText = {
  siteTitle: 'AHMED DG — Bilingual Storefronts & Product Launch Design',
  siteDescription:
    'A storefront that works in Arabic and English. Mobile-first Salla redesigns, bilingual web delivery, and product launch videos with clear scope and full ownership.',
  workTitle: 'Complete Work Archive',
  workDesc: `${allProjects.length} documented works spanning web experiences, storefronts, product visuals, advertising, and motion.`,
  servicesTitle: 'Services & Scope',
  servicesDesc: 'Salla store builds, Arabic RTL storefront redesigns, and product launch videos with explicit scope and ownership terms.',
};

const expected = [];
function addPage(id, locale, relPath, title, description, draft = undefined) {
  const cleanRel = relPath.replace(/^\/+/, '');
  const row = { id, locale, file: `${cleanRel}index.html`, url: `${siteUrl}${basePath}${cleanRel}`, title, description };
  if (draft) {
    row.phone = phone;
    row.draft = draft;
  }
  expected.push(row);
}

addPage('home', 'ar', 'ar/', arCopyText.siteTitle, arCopyText.siteDescription, 'مرحباً أحمد، عندي متجر سلة وأرغب في ترتيب واجهته (الرابط اختياري):');
addPage('home', 'en', 'en/', enCopyText.siteTitle, enCopyText.siteDescription, 'Hi Ahmed, I would like to discuss a bilingual or RTL storefront project:');
addPage('services-hub', 'ar', 'ar/services/', `${arCopyText.servicesTitle} — AHMED DG`, arCopyText.servicesDesc);
addPage('services-hub', 'en', 'en/services/', `${enCopyText.servicesTitle} — AHMED DG`, enCopyText.servicesDesc);
for (const s of services) {
  addPage(s.id, 'ar', `ar/services/${s.slug}/`, `${s.ar.title} — AHMED DG`, s.ar.description, s.ar.whatsappDraft);
  addPage(s.id, 'en', `en/services/${s.slug}/`, `${s.en.title} — AHMED DG`, s.en.description, s.en.whatsappDraft);
}
addPage('work-hub', 'ar', 'ar/work/', `${arCopyText.workTitle} — AHMED DG`, arCopyText.workDesc);
addPage('work-hub', 'en', 'en/work/', `${enCopyText.workTitle} — AHMED DG`, enCopyText.workDesc);
for (const p of allProjects) {
  addPage(p.id, 'ar', `ar/work/${p.slug}/`, `${p.title.ar} — AHMED DG`, p.summary.ar);
  addPage(p.id, 'en', `en/work/${p.slug}/`, `${p.title.en} — AHMED DG`, p.summary.en);
}

fs.mkdirSync(path.dirname(expectedOut), { recursive: true });
fs.writeFileSync(expectedOut, JSON.stringify(expected, null, 2) + '\n', 'utf8');
console.log(`SNAPSHOT_AND_EXPECTED_OK count=${expected.length} projects=${allProjects.length} base=${basePath} staging=${JSON.stringify(stagingStats)}`);
