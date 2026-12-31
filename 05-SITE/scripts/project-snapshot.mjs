// Single reviewed public projection module transforming ahmed-dg-v4-snapshot -> live-cms.json.
// Shared by BOTH local export-staging-snapshot.mjs AND CI .github/workflows/staging-validate.yml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function projectSnapshot(snap, historicalProjects) {
  const histIds = new Set((historicalProjects || []).map((p) => p.id));
  const out = {
    categories: snap.categories || [],
    navigation: { ar: [], en: [] },
    home: { ar: null, en: null },
    extraProjects: [],
    projectOverrides: {},
    serviceOverrides: {},
  };
  const catMap = new Map((snap.categories || []).map((c) => [c.id, c]));
  let nextIdx = histIds.size + 1;

  for (const e of snap.entities || []) {
    if (e.entity_kind === 'page' && e.legacy_id === 'page-home') {
      if (e.ar) out.home.ar = { title: e.ar.title, lead: e.ar.description, cta: e.ar.cta_text, draft: e.ar.whatsapp_template, body: e.ar.body || [] };
      if (e.en) out.home.en = { title: e.en.title, lead: e.en.description, cta: e.en.cta_text, draft: e.en.whatsapp_template, body: e.en.body || [] };
    } else if (e.entity_kind === 'project') {
      if (histIds.has(e.legacy_id)) {
        const ov = {};
        if (e.ar) ov.ar = { title: e.ar.title, summary: e.ar.description, body: e.ar.body || [] };
        if (e.en) ov.en = { title: e.en.title, summary: e.en.description, body: e.en.body || [] };
        if (Object.keys(ov).length) out.projectOverrides[e.legacy_id] = ov;
      } else if (e.ar && e.en) {
        const heroUrl = e.ar.hero?.imageUrl || e.en.hero?.imageUrl || '';
        const catObj = e.category_id ? catMap.get(e.category_id) : null;
        out.extraProjects.push({
          index: nextIdx++,
          id: e.legacy_id || e.id,
          slug: e.ar.slug,
          siteCategory: e.site_category || 'web',
          categoryPath: catObj ? { ar: catObj.title_ar, en: catObj.title_en, slug: catObj.slug } : null,
          featured: Boolean(e.factual_proof?.featured),
          featuredOrder: null,
          isConcept: Boolean(e.is_concept),
          classification: e.is_concept ? { ar: 'نموذج مفهومي', en: 'Concept study' } : { ar: 'عمل عميل', en: 'Client work' },
          year: Number(e.factual_proof?.year) || 2026,
          industry: e.site_category || 'web',
          platform: e.platform || '',
          liveUrl: e.live_url || '',
          title: { ar: e.ar.title, en: e.en.title },
          summary: { ar: e.ar.description, en: e.en.description },
          creativeDirection: { ar: e.ar.description, en: e.en.description },
          scope: { ar: e.ar.description, en: e.en.description },
          challenge: { ar: e.ar.description, en: e.en.description },
          solution: { ar: e.ar.description, en: e.en.description },
          alt: { ar: e.ar.alt_text || e.ar.title, en: e.en.alt_text || e.en.title },
          bodyBlocks: { ar: e.ar.body || [], en: e.en.body || [] },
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
          canonicalPath: `/ar/work/${e.ar.slug}/`,
        });
      }
    } else if (e.entity_kind === 'service' && e.legacy_id) {
      const arOffer = (snap.offers || []).find((o) => o.entity_id === e.id && o.locale === 'ar' && o.approved) || null;
      const enOffer = (snap.offers || []).find((o) => o.entity_id === e.id && o.locale === 'en' && o.approved) || null;
      out.serviceOverrides[e.legacy_id] = {
        ar: e.ar ? { title: e.ar.title, description: e.ar.description, ctaText: e.ar.cta_text, whatsappDraft: e.ar.whatsapp_template, body: e.ar.body || [], offer: arOffer } : null,
        en: e.en ? { title: e.en.title, description: e.en.description, ctaText: e.en.cta_text, whatsappDraft: e.en.whatsapp_template, body: e.en.body || [], offer: enOffer } : null,
      };
    }
  }
  return out;
}

// Allow direct CLI usage in CI: node scripts/project-snapshot.mjs <in.json> <out.json>
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [inFile, outFile] = process.argv.slice(2);
  if (!inFile || !outFile) throw new Error('Usage: project-snapshot.mjs <snapshot.json> <live-cms.json>');
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const hist = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'normalized-projects.json'), 'utf8'));
  const snap = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  const projected = projectSnapshot(snap, hist);
  fs.writeFileSync(outFile, JSON.stringify(projected, null, 2) + '\n', 'utf8');
  console.log(`PROJECTED_OK entities=${(snap.entities || []).length} extraProjects=${projected.extraProjects.length}`);
}
