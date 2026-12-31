// Exports approved live snapshot from Supabase staging (or local fallback when offline)
// and generates DG/.run/expected.json BEFORE reading dist HTML.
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
const projects = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'normalized-projects.json'), 'utf8'));
const services = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'services.json'), 'utf8'));
const arCopyText = {
  siteTitle: 'AHMED DG — تصميم متاجر سلة وواجهات عربية وإنجليزية',
  siteDescription:
    'عندك متجر سلة وتبي ترتّب واجهته؟ نصمم واجهات متاجر سلة واضحة على الجوال وفيديوهات إطلاق منتجات بنطاق عمل مكتوب وملكية كاملة.',
  workTitle: 'معرض الأعمال الكامل',
  workDesc: '27 عملاً موثقاً تشمل مواقع وصفحات هبوط ومتاجر وتصوير منتجات وإعلانات وموشن جرافيك.',
  servicesTitle: 'الخدمات ونطاق العمل',
  servicesDesc: 'خدمات متاجر سلة والواجهات ثنائية اللغة وفيديوهات إطلاق المنتجات مع سياسة تسعير واضحة.',
};
const enCopyText = {
  siteTitle: 'AHMED DG — Bilingual Storefronts & Product Launch Design',
  siteDescription:
    'A storefront that works in Arabic and English. Mobile-first Salla redesigns, bilingual web delivery, and product launch videos with clear scope and full ownership.',
  workTitle: 'Complete Work Archive',
  workDesc: '27 documented works spanning web experiences, storefronts, product visuals, advertising, and motion.',
  servicesTitle: 'Services & Scope',
  servicesDesc: 'Salla store builds, Arabic RTL storefront redesigns, and product launch videos with explicit scope and ownership terms.',
};

// Export live staging pointer snapshot when remote access is available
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
      const keys = JSON.parse(keysRaw);
      const serviceKey = keys.find((k) => k.name === 'service_role' || k.type === 'secret')?.api_key;
      if (serviceKey) {
        const hdr = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` };
        const [entRes, ptrRes] = await Promise.all([
          fetch(`https://${ref}.supabase.co/rest/v1/dg_entities?select=id,legacy_id,entity_kind,site_category,platform,is_concept`, { headers: hdr }),
          fetch(`https://${ref}.supabase.co/rest/v1/dg_locale_live_pointers?select=entity_id,locale,published_revision,parent_hash`, { headers: hdr }),
        ]);
        if (entRes.ok && ptrRes.ok) {
          const entities = await entRes.json();
          const pointers = await ptrRes.json();
          stagingStats = { ref, entity_count: entities.length, live_pointer_count: pointers.length, exported_at: new Date().toISOString() };
          fs.writeFileSync(
            path.join(siteDir, 'src', 'data', 'release-snapshot.json'),
            JSON.stringify({ meta: stagingStats, entities_count: entities.length, pointers }, null, 2) + '\n',
            'utf8'
          );
        }
      }
    }
  } catch (err) {
    console.warn('Snapshot export skipped:', err.message);
  }
}

// Generate expected.json directly from approved source data (never scraping built HTML)
const expected = [];
function addPage(id, locale, relPath, title, description, draft = undefined) {
  const cleanRel = relPath.replace(/^\/+/, '');
  const url = `${siteUrl}${basePath}${cleanRel}`;
  const file = `${cleanRel}index.html`;
  const row = { id, locale, file, url, title, description };
  if (draft) {
    row.phone = phone;
    row.draft = draft;
  }
  expected.push(row);
}

// Homes
addPage(
  'home',
  'ar',
  'ar/',
  arCopyText.siteTitle,
  arCopyText.siteDescription,
  'مرحباً أحمد، عندي متجر سلة وأرغب في ترتيب واجهته (الرابط اختياري):'
);
addPage(
  'home',
  'en',
  'en/',
  enCopyText.siteTitle,
  enCopyText.siteDescription,
  'Hi Ahmed, I would like to discuss a bilingual or RTL storefront project:'
);

// Services hubs
addPage('services-hub', 'ar', 'ar/services/', `${arCopyText.servicesTitle} — AHMED DG`, arCopyText.servicesDesc);
addPage('services-hub', 'en', 'en/services/', `${enCopyText.servicesTitle} — AHMED DG`, enCopyText.servicesDesc);

// 3 commercial services
for (const s of services) {
  addPage(s.id, 'ar', `ar/services/${s.slug}/`, `${s.ar.title} — AHMED DG`, s.ar.description, s.ar.whatsappDraft);
  addPage(s.id, 'en', `en/services/${s.slug}/`, `${s.en.title} — AHMED DG`, s.en.description, s.en.whatsappDraft);
}

// Work hubs
addPage('work-hub', 'ar', 'ar/work/', `${arCopyText.workTitle} — AHMED DG`, arCopyText.workDesc);
addPage('work-hub', 'en', 'en/work/', `${enCopyText.workTitle} — AHMED DG`, enCopyText.workDesc);

// 27 historical projects
for (const p of projects) {
  addPage(p.id, 'ar', `ar/work/${p.slug}/`, `${p.title.ar} — AHMED DG`, p.summary.ar);
  addPage(p.id, 'en', `en/work/${p.slug}/`, `${p.title.en} — AHMED DG`, p.summary.en);
}

fs.mkdirSync(path.dirname(expectedOut), { recursive: true });
fs.writeFileSync(expectedOut, JSON.stringify(expected, null, 2) + '\n', 'utf8');
console.log(`SNAPSHOT_AND_EXPECTED_OK count=${expected.length} base=${basePath} staging=${JSON.stringify(stagingStats)}`);
