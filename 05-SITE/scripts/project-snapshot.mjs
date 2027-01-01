// Single reviewed public projection module transforming ahmed-dg-v7-snapshot -> live-cms.json.
// Shared by BOTH local export-staging-snapshot.mjs AND CI .github/workflows/staging-validate.yml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sanitizeBlock, sanitizePlacement } from '../src/lib/cms-schema.mjs';

function toMediaImage(entry, fallbackW = 1024, fallbackH = 640) {
  if (!entry) return null;
  if (typeof entry === 'string') {
    return { src_rel: entry, out_rel: entry, width: fallbackW, height: fallbackH, orig_width: fallbackW, orig_height: fallbackH, orig_bytes: 0, out_bytes: 0 };
  }
  const url = entry.url || entry.out_rel || entry.src_rel || '';
  if (!url) return null;
  const w = Number(entry.width) || fallbackW;
  const h = Number(entry.height) || fallbackH;
  return { src_rel: url, out_rel: url, width: w, height: h, orig_width: w, orig_height: h, orig_bytes: Number(entry.bytes) || 0, out_bytes: Number(entry.bytes) || 0 };
}

function toMediaVideo(entry) {
  if (!entry) return null;
  if (typeof entry === 'string') {
    return { src_rel: entry, out_rel: entry, bytes: 0, mb: 0, label_ar: 'فيديو المشروع', label_en: 'Project video' };
  }
  const url = entry.url || entry.out_rel || entry.src_rel || '';
  if (!url) return null;
  return {
    src_rel: url, out_rel: url, bytes: Number(entry.bytes) || 0, mb: Number(entry.mb) || 0,
    label_ar: entry.label_ar || 'فيديو المشروع', label_en: entry.label_en || 'Project video',
  };
}

export function projectSnapshot(snap, historicalProjects) {
  const histIds = new Set((historicalProjects || []).map((p) => p.id));
  const categories = Array.isArray(snap.categories) ? snap.categories : [];
  const catMap = new Map(categories.map((c) => [c.id, c]));
  const settings = snap.siteSettings || null;

  // Anti-resurrection set: deleted/archived/trashed IDs never return from legacy datasets or stale pointers.
  const deletedSet = new Set();
  const addDeleted = (v) => { if (typeof v === 'string' && v.trim()) deletedSet.add(v.trim()); };
  for (const id of Array.isArray(snap.deletedProjectIds) ? snap.deletedProjectIds : []) addDeleted(id);
  for (const id of Array.isArray(settings?.deleted_legacy_ids) ? settings.deleted_legacy_ids : []) addDeleted(id);
  for (const e of snap.entities || []) {
    if (e?.archived || e?.factual_proof?.trashed) {
      addDeleted(e.legacy_id);
      addDeleted(e.id);
    }
  }

  const rawPlacements = Array.isArray(settings?.placements)
    ? settings.placements.map((p, i) => sanitizePlacement(p, i)).filter(Boolean)
    : (Array.isArray(snap.placements) ? snap.placements.map((p, i) => sanitizePlacement(p, i)).filter(Boolean) : []);
  const rawFeaturedIds = Array.isArray(settings?.hero_3d_config?.featuredIds)
    ? settings.hero_3d_config.featuredIds
    : (Array.isArray(snap.featuredIds) ? snap.featuredIds : null);

  const out = {
    schemaVersion: 8,
    deletedProjectIds: Array.from(deletedSet),
    categories,
    siteSettings: settings,
    placements: rawPlacements.filter((p) => !deletedSet.has(p.entityId)),
    featuredIds: rawFeaturedIds ? rawFeaturedIds.filter((id) => !deletedSet.has(id)) : null,
    mediaAssets: Array.isArray(snap.mediaAssets) ? snap.mediaAssets : [],
    navigation: {
      ar: Array.isArray(settings?.navigation?.ar) ? settings.navigation.ar : [],
      en: Array.isArray(settings?.navigation?.en) ? settings.navigation.en : [],
    },
    home: { ar: null, en: null },
    homeBlocks: { ar: null, en: null },
    extraProjects: [],
    extraServices: [],
    extraPages: [],
    projectOverrides: {},
    serviceOverrides: {},
    campaigns: Array.isArray(snap.campaigns) ? snap.campaigns : [],
    seoBriefs: Array.isArray(snap.seoBriefs) ? snap.seoBriefs : [],
  };

  let nextIdx = histIds.size + 1;
  const baseServiceIds = new Set([
    'svc-salla-store-design', 'svc-salla-store-redesign', 'svc-product-launch-video',
    'svc-web-design', 'svc-product-visuals', 'svc-programming-tools',
    'svc-woocommerce-store', 'svc-custom-storefront', 'svc-motion-graphics',
    'salla-store-design', 'salla-store-redesign', 'product-launch-video',
    'web-design', 'product-visuals', 'programming-tools',
    'woocommerce-store', 'custom-storefront', 'motion-graphics',
  ]);

  for (const e of snap.entities || []) {
    if (e?.archived || e?.factual_proof?.trashed) continue;
    if (deletedSet.has(e?.legacy_id) || deletedSet.has(e?.id)) continue;
    const arBlocks = Array.isArray(e.ar?.body) ? e.ar.body.map(sanitizeBlock).filter(Boolean) : [];
    const enBlocks = Array.isArray(e.en?.body) ? e.en.body.map(sanitizeBlock).filter(Boolean) : [];

    if (e.entity_kind === 'page' && e.legacy_id === 'page-home') {
      if (e.ar) {
        out.home.ar = { title: e.ar.title, lead: e.ar.description, cta: e.ar.cta_text, draft: e.ar.whatsapp_template, body: arBlocks };
        if (Array.isArray(e.ar.body)) out.homeBlocks.ar = arBlocks;
      }
      if (e.en) {
        out.home.en = { title: e.en.title, lead: e.en.description, cta: e.en.cta_text, draft: e.en.whatsapp_template, body: enBlocks };
        if (Array.isArray(e.en.body)) out.homeBlocks.en = enBlocks;
      }
      // Pull featuredIds if explicitly authored on a featured-portfolio block
      const fpBlk = [...arBlocks, ...enBlocks].find((b) => b.type === 'featured-portfolio' && b.featuredIds?.length > 0);
      if (fpBlk) out.featuredIds = fpBlk.featuredIds;
    } else if (e.entity_kind === 'page' && e.ar && e.en) {
      out.extraPages.push({
        id: e.legacy_id || e.id,
        ar: { slug: e.ar.slug, title: e.ar.title, description: e.ar.description, ctaText: e.ar.cta_text, whatsappDraft: e.ar.whatsapp_template, body: arBlocks },
        en: { slug: e.en.slug, title: e.en.title, description: e.en.description, ctaText: e.en.cta_text, whatsappDraft: e.en.whatsapp_template, body: enBlocks },
      });
    } else if (e.entity_kind === 'project') {
      const catIds = Array.isArray(e.category_ids) && e.category_ids.length > 0 ? e.category_ids : (e.category_id ? [e.category_id] : []);
      const proof = e.factual_proof || {};

      if (histIds.has(e.legacy_id)) {
        const ov = { categoryIds: catIds, categorySlugs: catIds.map((cid) => catMap.get(cid)?.slug).filter(Boolean) };
        if (e.ar) ov.ar = { title: e.ar.title, summary: e.ar.description, body: arBlocks, slug: e.ar.slug };
        if (e.en) ov.en = { title: e.en.title, summary: e.en.description, body: enBlocks, slug: e.en.slug };
        out.projectOverrides[e.legacy_id] = ov;
      } else if (e.ar && e.en) {
        const heroUrl = e.ar.hero?.imageUrl || e.en.hero?.imageUrl || '';
        const primaryCat = catIds.length > 0 ? catMap.get(catIds[0]) : null;
        const desktop = Array.isArray(proof.desktop) ? proof.desktop.map((x) => toMediaImage(x, 1280, 800)).filter(Boolean) : [];
        const mobile = Array.isArray(proof.mobile) ? proof.mobile.map((x) => toMediaImage(x, 390, 844)).filter(Boolean) : [];
        const gallery = Array.isArray(proof.gallery) ? proof.gallery.map((x) => toMediaImage(x, 1024, 768)).filter(Boolean) : [];
        const boards = Array.isArray(proof.boards) ? proof.boards.map((x) => toMediaImage(x, 1200, 900)).filter(Boolean) : [];
        const videos = Array.isArray(proof.videos) ? proof.videos.map(toMediaVideo).filter(Boolean) : [];
        const heroImg = toMediaImage(heroUrl, 1024, 640) || { src_rel: '', out_rel: '', width: 1024, height: 640, orig_width: 1024, orig_height: 640, orig_bytes: 0, out_bytes: 0 };

        out.extraProjects.push({
          index: nextIdx++,
          id: e.legacy_id || e.id,
          slug: e.ar.slug,
          slugs: { ar: e.ar.slug, en: e.en.slug || e.ar.slug },
          siteCategory: e.site_category || primaryCat?.slug || 'web',
          categoryIds: catIds,
          categorySlugs: catIds.map((cid) => catMap.get(cid)?.slug).filter(Boolean),
          categoryPath: primaryCat ? { ar: primaryCat.title_ar, en: primaryCat.title_en, slug: primaryCat.slug } : null,
          featured: Boolean(proof.featured),
          featuredOrder: null,
          isConcept: Boolean(e.is_concept),
          classification: e.is_concept ? { ar: 'مشروع مستقل', en: 'Independent project' } : { ar: 'عمل عميل', en: 'Client work' },
          year: Number(proof.year) || 2026,
          industry: e.site_category || 'web',
          platform: e.platform || '',
          liveUrl: e.live_url || '',
          title: { ar: e.ar.title, en: e.en.title },
          summary: { ar: e.ar.description, en: e.en.description },
          creativeDirection: { ar: proof.direction_ar || '', en: proof.direction_en || '' },
          scope: { ar: proof.scope_ar || '', en: proof.scope_en || '' },
          challenge: { ar: proof.challenge_ar || '', en: proof.challenge_en || '' },
          solution: { ar: proof.solution_ar || '', en: proof.solution_en || '' },
          alt: { ar: e.ar.alt_text || e.ar.title, en: e.en.alt_text || e.en.title },
          bodyBlocks: { ar: arBlocks, en: enBlocks },
          tools: Array.isArray(proof.tools) ? proof.tools : [],
          services: Array.isArray(proof.services) ? proof.services : [],
          tags: Array.isArray(proof.tags) ? proof.tags : [],
          videoMeta: proof.videoMeta || null,
          atmosphere: { rgb: '9,17,22', accent: '#73BBB5', label: 'editorial' },
          media: { hero: heroImg, thumbnail: toMediaImage(heroUrl, 720, 450) || heroImg, desktop, mobile, gallery, boards, videos },
          canonicalPath: `/ar/work/${e.ar.slug}/`,
        });
      }
    } else if (e.entity_kind === 'service' && e.legacy_id) {
      const arOffer = (snap.offers || []).find((o) => o.entity_id === e.id && o.locale === 'ar' && o.approved) || null;
      const enOffer = (snap.offers || []).find((o) => o.entity_id === e.id && o.locale === 'en' && o.approved) || null;
      const arObj = e.ar ? { slug: e.ar.slug, title: e.ar.title, shortName: e.ar.short_name || e.ar.title, description: e.ar.description, heroLead: e.ar.description, ctaText: e.ar.cta_text, whatsappDraft: e.ar.whatsapp_template, body: arBlocks, offer: arOffer } : null;
      const enObj = e.en ? { slug: e.en.slug, title: e.en.title, shortName: e.en.short_name || e.en.title, description: e.en.description, heroLead: e.en.description, ctaText: e.en.cta_text, whatsappDraft: e.en.whatsapp_template, body: enBlocks, offer: enOffer } : null;

      if (baseServiceIds.has(e.legacy_id)) {
        out.serviceOverrides[e.legacy_id] = { ar: arObj, en: enObj };
      } else if (arObj && enObj) {
        out.extraServices.push({
          id: e.legacy_id,
          slug: arObj.slug,
          slugs: { ar: arObj.slug, en: enObj.slug },
          family: e.factual_proof?.family || 'websites',
          parentServiceId: e.factual_proof?.parentServiceId || null,
          platform: e.platform || 'Custom',
          siteCategory: e.site_category || 'web',
          offer: { mode: 'quote', approved: false },
          relatedProjectSlugs: Array.isArray(e.factual_proof?.relatedProjectSlugs) ? e.factual_proof.relatedProjectSlugs : [],
          ar: {
            ...arObj, scope: arObj.description,
            inclusions: Array.isArray(e.factual_proof?.inclusions_ar) ? e.factual_proof.inclusions_ar : [],
            exclusions: Array.isArray(e.factual_proof?.exclusions_ar) ? e.factual_proof.exclusions_ar : [],
            thirdPartyFees: e.factual_proof?.fees_ar || 'رسوم الاستضافة والمنصة والنطاق تُدفع مباشرة من العميل.',
            ownershipNote: 'ملكية كاملة للعميل عند التسليم.',
            timeline: e.factual_proof?.timeline_ar || 'تُحدّد حسب النطاق المكتوب.',
            revisionPolicy: e.factual_proof?.revisions_ar || 'جولتا مراجعة مركزتان ضمن النطاق المتفق عليه.',
            clientInputs: [], faq: Array.isArray(e.ar?.faq) ? e.ar.faq : [],
          },
          en: {
            ...enObj, scope: enObj.description,
            inclusions: Array.isArray(e.factual_proof?.inclusions_en) ? e.factual_proof.inclusions_en : [],
            exclusions: Array.isArray(e.factual_proof?.exclusions_en) ? e.factual_proof.exclusions_en : [],
            thirdPartyFees: e.factual_proof?.fees_en || 'Hosting, domain, and platform fees are billed directly to the client.',
            ownershipNote: 'Full client ownership upon handover.',
            timeline: e.factual_proof?.timeline_en || 'Confirmed in the written scope.',
            revisionPolicy: e.factual_proof?.revisions_en || 'Two focused revision rounds included in scope.',
            clientInputs: [], faq: Array.isArray(e.en?.faq) ? e.en.faq : [],
          },
          bodyBlocks: { ar: arBlocks, en: enBlocks },
        });
      }
    }
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [inFile, outFile] = process.argv.slice(2);
  if (!inFile || !outFile) throw new Error('Usage: project-snapshot.mjs <snapshot.json> <live-cms.json>');
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const hist = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'data', 'normalized-projects.json'), 'utf8'));
  const snap = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  const projected = projectSnapshot(snap, hist);
  fs.writeFileSync(outFile, JSON.stringify(projected, null, 2) + '\n', 'utf8');
  console.log(`PROJECTED_V7_OK entities=${(snap.entities || []).length} extraProjects=${projected.extraProjects.length} extraServices=${projected.extraServices.length} extraPages=${projected.extraPages.length}`);
}
