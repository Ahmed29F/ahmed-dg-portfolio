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
          get('/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,category_id,platform,is_concept,factual_proof,live_url,archived&order=created_at.asc'),
          get('/rest/v1/dg_entity_translations?select=entity_id,locale,revision,state,slug,title,short_name,description,hero,body,faq,alt_text,cta_text,whatsapp_template'),
          get('/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash'),
          get('/rest/v1/dg_categories?select=id,parent_id,slug,title_ar,title_en,sort_order&order=sort_order.asc'),
          get('/rest/v1/dg_project_categories?select=entity_id,category_id'),
          get('/rest/v1/dg_offer_terms?select=entity_id,locale,mode,currency,minor_units,approved'),
          get('/rest/v1/dg_site_settings?id=eq.default&select=*'),
          get('/rest/v1/dg_media_assets?select=id,storage_path,public_url,kind,mime_type,width,height,byte_size,alt_ar,alt_en,rights_note,usage_refs'),
          get('/rest/v1/dg_campaigns?select=id,locale,campaign_key,channel,cta_text,terms_summary,active'),
          get('/rest/v1/dg_search_briefs?select=entity_id,locale,primary_intent,canonical_path,seo_title,seo_description,indexable'),
        ]);

        const trMap = new Map(translations.map((t) => [`${t.entity_id}:${t.locale}:${t.revision}`, t]));
        const ptrMap = new Map(pointers.map((p) => [`${p.entity_id}:${p.locale}`, p]));
        const pcMap = new Map();
        for (const pc of projCats) {
          if (!pcMap.has(pc.entity_id)) pcMap.set(pc.entity_id, []);
          pcMap.get(pc.entity_id).push(pc.category_id);
        }

        const siteSettings = settingsArr[0] || null;
        const deletedSet = new Set(Array.isArray(siteSettings?.deleted_legacy_ids) ? siteSettings.deleted_legacy_ids : []);
        const snapEntities = [];
        for (const e of entities) {
          if (e.archived || e.factual_proof?.trashed) {
            if (e.legacy_id) deletedSet.add(e.legacy_id);
            if (e.id) deletedSet.add(e.id);
            continue;
          }
          const arPtr = ptrMap.get(`${e.id}:ar`);
          const enPtr = ptrMap.get(`${e.id}:en`);
          snapEntities.push({
            ...e,
            category_ids: pcMap.get(e.id) || (e.category_id ? [e.category_id] : []),
            ar: arPtr ? trMap.get(`${e.id}:ar:${arPtr.published_revision}`) || null : null,
            en: enPtr ? trMap.get(`${e.id}:en:${enPtr.published_revision}`) || null : null,
          });
        }

        const snap = {
          categories,
          siteSettings,
          mediaAssets,
          offers,
          campaigns,
          seoBriefs,
          deletedProjectIds: Array.from(deletedSet),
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

const deletedSet = new Set(Array.isArray(liveCms.deletedProjectIds) ? liveCms.deletedProjectIds : []);
const allProjects = [...historicalProjects.filter((p) => !deletedSet.has(p.id) && !deletedSet.has(p.slug)), ...liveCms.extraProjects];
const allServices = [...baseServices, ...liveCms.extraServices];

const hasV7HomeAr = Array.isArray(liveCms.home?.ar?.body) && liveCms.home.ar.body.length > 0;
const hasV7HomeEn = Array.isArray(liveCms.home?.en?.body) && liveCms.home.en.body.length > 0;
const arHomeTitle = hasV7HomeAr && liveCms.home?.ar?.title ? `${liveCms.home.ar.title} — AHMED DG` : 'AHMED DG — أحمد | تصميم وبرمجة وتجارب رقمية';
const arHomeDesc = hasV7HomeAr && liveCms.home?.ar?.lead ? liveCms.home.ar.lead : 'أنا أحمد. أصمّم وأبرمج وأصنع تجارب رقمية متكاملة — مواقع ومتاجر وأدوات برمجية وإعلانات، من الفكرة إلى التنفيذ.';
const enHomeTitle = hasV7HomeEn && liveCms.home?.en?.title ? `${liveCms.home.en.title} — AHMED DG` : 'AHMED DG — Design, Engineering & Digital Experiences';
const enHomeDesc = hasV7HomeEn && liveCms.home?.en?.lead ? liveCms.home.en.lead : 'I’m Ahmed. I design websites, build custom digital tools and produce product advertising — from concept to launch.';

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

addPage('home', 'ar', 'ar/', arHomeTitle, arHomeDesc, 'هلا أحمد، اطلعت على موقعك وأرغب ببدء مشروع جديد معك.');
addPage('home', 'en', 'en/', enHomeTitle, enHomeDesc, 'Hi Ahmed, I viewed your website and would like to discuss a new project.');
addPage('services-hub', 'ar', 'ar/services/', 'الخدمات والتخصصات — AHMED DG', 'ست عائلات خدمات متخصصة — من مواقع الشركات والمتاجر الإلكترونية إلى الأدوات البرمجية والإعلانات المرئية.');
addPage('services-hub', 'en', 'en/services/', 'Services Directory — AHMED DG', 'Six specialized service families spanning web design, e-commerce, custom software tools, video ads, motion, and product visuals.');
addPage('about', 'ar', 'ar/about/', 'عن أحمد — AHMED DG', 'تصميم، برمجة، وإنتاج مرئي تحت إشراف واحد.');
addPage('about', 'en', 'en/about/', 'About Ahmed — AHMED DG', 'Design, engineering, and visual production under one roof.');
addPage('contact', 'ar', 'ar/contact/', 'تواصل معي — AHMED DG', 'أخبرني باختصار عن فكرتك أو مشروعك وسأرد عليك بأنسب مسار وتقدير مبدئي.');
addPage('contact', 'en', 'en/contact/', 'Contact — AHMED DG', 'Share a brief note about your project and I will reply with the clearest path forward and a quote outline.');
for (const s of allServices) {
  const arSlug = s.slugs?.ar || s.slug;
  const enSlug = s.slugs?.en || s.slug;
  const arOv = liveCms.serviceOverrides?.[s.id]?.ar;
  const enOv = liveCms.serviceOverrides?.[s.id]?.en;
  const cleanArDraft = (arOv?.whatsappDraft && !arOv.whatsappDraft.includes('اختيارياً')) ? arOv.whatsappDraft : s.ar.whatsappDraft;
  addPage(s.id, 'ar', `ar/services/${arSlug}/`, `${arOv?.title || s.ar.title} — AHMED DG`, arOv?.description || s.ar.description, cleanArDraft);
  addPage(s.id, 'en', `en/services/${enSlug}/`, `${enOv?.title || s.en.title} — AHMED DG`, enOv?.description || s.en.description, enOv?.whatsappDraft || s.en.whatsappDraft);
}
addPage('work-hub', 'ar', 'ar/work/', 'معرض الأعمال — AHMED DG', 'استكشف الأعمال المصمَّمة والمنفّذة حسب المجال أو المنصة — مواقع، متاجر، إعلانات، موشن جرافيك، ومرئيات منتجات.');
addPage('work-hub', 'en', 'en/work/', 'Portfolio — AHMED DG', 'Browse completed and independent work by discipline or platform — websites, storefronts, ads, motion, and product visuals.');
for (const p of allProjects) {
  const arSlug = p.slugs?.ar || p.slug;
  const enSlug = p.slugs?.en || p.slug;
  addPage(p.id, 'ar', `ar/work/${arSlug}/`, `${p.title.ar} — AHMED DG`, p.summary.ar);
  addPage(p.id, 'en', `en/work/${enSlug}/`, `${p.title.en} — AHMED DG`, p.summary.en);
}

fs.mkdirSync(path.dirname(expectedOut), { recursive: true });
fs.writeFileSync(expectedOut, JSON.stringify(expected, null, 2) + '\n', 'utf8');
console.log(`SNAPSHOT_V6_OK count=${expected.length} projects=${allProjects.length} services=${allServices.length} base=${basePath} staging=${JSON.stringify(stagingStats)}`);
