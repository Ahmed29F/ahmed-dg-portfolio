// Exports approved live snapshot from Supabase staging (V6 complete schema)
// using the single reviewed projection module scripts/project-snapshot.mjs
// and generates expected.json BEFORE reading dist HTML.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectSnapshot } from './project-snapshot.mjs';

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
const expectedOut = getArg('--expected-out', path.join(dgRoot, '.run', 'v6', 'expected.json'));
const snapshotOnly = args.includes('--skip-remote');

const phone = '966507432678';
const historicalProjects = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'normalized-projects.json'), 'utf8'));
const baseServices = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'services.json'), 'utf8'));

let liveCms = {
  schemaVersion: 6,
  categories: [],
  siteSettings: null,
  mediaAssets: [],
  navigation: { ar: [], en: [] },
  home: { ar: null, en: null },
  homeBlocks: { ar: null, en: null },
  extraProjects: [],
  extraServices: [],
  extraPages: [],
  projectOverrides: {},
  serviceOverrides: {},
  campaigns: [],
  seoBriefs: [],
};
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
          if (!r.ok) return [];
          return r.json();
        };
        const [entities, translations, pointers, categories, projCats, offers, settingsArr, mediaAssets, campaigns, seoBriefs] = await Promise.all([
          get('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,category_id,platform,is_concept,factual_proof,live_url&order=created_at.asc'),
          get('/rest/v1/dg_entity_translations?select=entity_id,locale,revision,state,slug,title,short_name,description,hero,body,faq,alt_text,cta_text,whatsapp_template'),
          get('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
          get('/rest/v1/dg_categories?select=id,parent_id,slug,title_ar,title_en,sort_order&order=sort_order.asc'),
          get('/rest/v1/dg_project_categories?select=entity_id,category_id'),
          get('/rest/v1/dg_offer_terms?select=entity_id,locale,mode,currency,minor_units,approved'),
          get('/rest/v1/dg_site_settings?id=eq.default&select=*'),
          get('/rest/v1/dg_media_assets?select=id,storage_path,public_url,kind,mime_type,width,height,byte_size,alt_ar,alt_en,rights_note,usage_refs'),
          get('/rest/v1/dg_campaigns?select=id,locale,campaign_key,channel,cta_text,terms,active'),
          get('/rest/v1/dg_search_briefs?select=entity_id,locale,primary_intent,canonical_path,seo_title,seo_description,indexable'),
        ]);

        const trMap = new Map(translations.map((t) => [`${t.entity_id}:${t.locale}:${t.revision}`, t]));
        const ptrMap = new Map(pointers.map((p) => [`${p.entity_id}:${p.locale}`, p]));
        const pcMap = new Map();
        for (const pc of projCats) {
          if (!pcMap.has(pc.entity_id)) pcMap.set(pc.entity_id, []);
          pcMap.get(pc.entity_id).push(pc.category_id);
        }

        const snapEntities = entities.map((e) => {
          const arPtr = ptrMap.get(`${e.id}:ar`);
          const enPtr = ptrMap.get(`${e.id}:en`);
          return {
            ...e,
            category_ids: pcMap.get(e.id) || (e.category_id ? [e.category_id] : []),
            ar: arPtr ? trMap.get(`${e.id}:ar:${arPtr.published_revision}`) || null : null,
            en: enPtr ? trMap.get(`${e.id}:en:${enPtr.published_revision}`) || null : null,
          };
        });

        const snap = {
          categories,
          siteSettings: settingsArr[0] || null,
          mediaAssets,
          offers,
          campaigns,
          seoBriefs,
          entities: snapEntities,
        };

        liveCms = projectSnapshot(snap, historicalProjects);
        fs.writeFileSync(path.join(siteDir, 'src', 'data', 'live-cms.json'), JSON.stringify(liveCms, null, 2) + '\n', 'utf8');

        stagingStats = {
          entity_count: entities.length,
          live_pointer_count: pointers.length,
          category_count: categories.length,
          extra_projects: liveCms.extraProjects.length,
          extra_services: liveCms.extraServices.length,
          extra_pages: liveCms.extraPages.length,
          exported_at: new Date().toISOString(),
        };
      }
    }
  } catch (err) {
    console.warn('Snapshot export skipped:', err.message);
  }
}

const allProjects = [...historicalProjects, ...liveCms.extraProjects];
const allServices = [...baseServices, ...liveCms.extraServices];

const arHomeTitle = liveCms.home?.ar?.title ? `${liveCms.home.ar.title} — AHMED DG` : 'AHMED DG — أحمد | أصمّم وأبرمج وأصنع أفلامًا لعلامتك';
const arHomeDesc = liveCms.home?.ar?.lead || 'أنا أحمد. أصمّم المواقع والمتاجر، وأبرمج الأدوات، وأنتج إعلانات المنتجات بهوية بصرية واضحة وسريعة بالعربية والإنجليزية.';
const enHomeTitle = liveCms.home?.en?.title ? `${liveCms.home.en.title} — AHMED DG` : 'AHMED DG — Websites, Digital Tools & Product Films';
const enHomeDesc = liveCms.home?.en?.lead || 'I’m Ahmed. I design websites, build digital tools and direct product films with clear bilingual craft and full ownership.';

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

addPage('home', 'ar', 'ar/', arHomeTitle, arHomeDesc, 'هلا أحمد، شفت معرض أعمالك وأبغى أبدأ مشروع معك.');
addPage('home', 'en', 'en/', enHomeTitle, enHomeDesc, 'Hi Ahmed, I viewed your portfolio and would like to start a project.');
addPage('services-hub', 'ar', 'ar/services/', 'الخدمات ونطاق العمل — AHMED DG', 'تسع خدمات مستقلة تشمل المواقع، البرمجة، متاجر سلة وووكومرس والمتاجر المخصصة، الإعلانات، الموشن، ومرئيات المنتجات.');
addPage('services-hub', 'en', 'en/services/', 'Services & Scope — AHMED DG', 'Nine independent services spanning web design, custom tools, Salla/WooCommerce/custom stores, product films, motion, and visuals.');
for (const s of allServices) {
  const arSlug = s.slugs?.ar || s.slug;
  const enSlug = s.slugs?.en || s.slug;
  addPage(s.id, 'ar', `ar/services/${arSlug}/`, `${s.ar.title} — AHMED DG`, s.ar.description, s.ar.whatsappDraft);
  addPage(s.id, 'en', `en/services/${enSlug}/`, `${s.en.title} — AHMED DG`, s.en.description, s.en.whatsappDraft);
}
addPage('work-hub', 'ar', 'ar/work/', 'معرض الأعمال الكامل — AHMED DG', `${allProjects.length} عملًا موثّقًا تشمل مواقع وصفحات هبوط ومتاجر وتصوير منتجات وإعلانات وموشن جرافيك.`);
addPage('work-hub', 'en', 'en/work/', 'Complete Work Archive — AHMED DG', `${allProjects.length} documented works spanning web experiences, storefronts, product visuals, advertising, and motion.`);
for (const p of allProjects) {
  const arSlug = p.slugs?.ar || p.slug;
  const enSlug = p.slugs?.en || p.slug;
  addPage(p.id, 'ar', `ar/work/${arSlug}/`, `${p.title.ar} — AHMED DG`, p.summary.ar);
  addPage(p.id, 'en', `en/work/${enSlug}/`, `${p.title.en} — AHMED DG`, p.summary.en);
}

fs.mkdirSync(path.dirname(expectedOut), { recursive: true });
fs.writeFileSync(expectedOut, JSON.stringify(expected, null, 2) + '\n', 'utf8');
console.log(`SNAPSHOT_V6_OK count=${expected.length} projects=${allProjects.length} services=${allServices.length} base=${basePath} staging=${JSON.stringify(stagingStats)}`);
