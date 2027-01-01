import rawProjects from '../data/normalized-projects.json';
import rawSiteContent from '../data/site-content.json';
import rawLiveCms from '../data/live-cms.json';

export interface MediaImage {
  src_rel: string;
  out_rel: string;
  width: number;
  height: number;
  orig_width: number;
  orig_height: number;
  orig_bytes: number;
  out_bytes: number;
}

export interface MediaVideo {
  src_rel: string;
  out_rel: string;
  bytes: number;
  mb: number;
  label_ar: string;
  label_en: string;
}

export interface NormalizedProject {
  index: number;
  id: string;
  slug: string;
  siteCategory: 'web' | 'stores' | 'product-visuals' | 'advertising' | 'motion';
  featured: boolean;
  featuredOrder: number | null;
  isConcept: boolean;
  classification: { ar: string; en: string };
  year: number;
  industry: string;
  platform: string;
  liveUrl: string;
  title: { ar: string; en: string };
  summary: { ar: string; en: string };
  creativeDirection: { ar: string; en: string };
  scope: { ar: string; en: string };
  challenge: { ar: string; en: string };
  solution: { ar: string; en: string };
  alt: { ar: string; en: string };
  tools: string[];
  services: string[];
  tags: string[];
  videoMeta: {
    width?: number;
    height?: number;
    duration?: number;
    fps?: string;
  } | null;
  atmosphere: {
    rgb: string;
    accent: string;
    label: string;
  };
  media: {
    hero: MediaImage;
    thumbnail: MediaImage;
    desktop: MediaImage[];
    mobile: MediaImage[];
    gallery: MediaImage[];
    boards: MediaImage[];
    videos: MediaVideo[];
  };
  canonicalPath: string;
}

export interface CategoryMeta {
  id: 'web' | 'stores' | 'product-visuals' | 'advertising' | 'motion';
  title_ar: string;
  title_en: string;
}

export interface SiteContent {
  brand: string;
  categories: CategoryMeta[];
  featuredIds: string[];
  about: { ar: string; en: string };
  services: { ar: string[]; en: string[] };
  contact: {
    status: string;
    note: string;
    email: string;
    whatsapp: string;
    whatsappDisplay?: string;
    whatsappUrl?: string;
    socials: Array<{ label: string; url: string }>;
  };
  counts: {
    total: number;
    byCategory: Record<string, number>;
  };
}

export interface BodyBlock {
  type: 'heading' | 'paragraph' | 'proof' | 'cta';
  text: string;
}

interface LiveCmsData {
  schemaVersion?: number;
  deletedProjectIds?: string[];
  categories: Array<{ id: string; parent_id: string | null; slug: string; title_ar: string; title_en: string; sort_order: number }>;
  siteSettings?: any;
  mediaAssets?: any[];
  homeBlocks?: { ar: any[] | null; en: any[] | null };
  extraProjects: NormalizedProject[];
  extraPages?: any[];
  projectOverrides: Record<string, { categoryIds?: string[]; ar?: { title?: string; summary?: string; body?: BodyBlock[]; slug?: string }; en?: { title?: string; summary?: string; body?: BodyBlock[]; slug?: string } }>;
}

const LIVE_CMS = (rawLiveCms || { categories: [], extraProjects: [], projectOverrides: {} }) as unknown as LiveCmsData;
export const DELETED_PROJECT_IDS = new Set<string>(Array.isArray(LIVE_CMS.deletedProjectIds) ? LIVE_CMS.deletedProjectIds : []);

const MERGED_HISTORICAL = (rawProjects as NormalizedProject[])
  .filter((p) => !DELETED_PROJECT_IDS.has(p.id) && !DELETED_PROJECT_IDS.has(p.slug))
  .map((p) => {
    const ov = LIVE_CMS.projectOverrides?.[p.id];
    if (!ov) return p;
    return {
      ...p,
      title: { ar: ov.ar?.title || p.title.ar, en: ov.en?.title || p.title.en },
      summary: { ar: ov.ar?.summary || p.summary.ar, en: ov.en?.summary || p.summary.en },
      bodyBlocks: { ar: ov.ar?.body || [], en: ov.en?.body || [] },
      categoryIds: Array.isArray(ov.categoryIds) ? ov.categoryIds : [],
      slugs: { ar: ov.ar?.slug || p.slug, en: ov.en?.slug || p.slug },
    } as NormalizedProject & { bodyBlocks?: { ar: BodyBlock[]; en: BodyBlock[] }; categoryIds?: string[]; slugs?: { ar: string; en: string } };
  });

const ACTIVE_EXTRA_PROJECTS = (LIVE_CMS.extraProjects || []).filter((p) => !DELETED_PROJECT_IDS.has(p.id) && !DELETED_PROJECT_IDS.has(p.slug));

export const ALL_PROJECTS: Array<NormalizedProject & { bodyBlocks?: { ar: BodyBlock[]; en: BodyBlock[] }; categoryIds?: string[]; categorySlugs?: string[]; slugs?: { ar: string; en: string }; categoryPath?: { ar: string; en: string; slug: string } | null }> = [
  ...MERGED_HISTORICAL,
  ...ACTIVE_EXTRA_PROJECTS,
];
export const SITE_CONTENT = rawSiteContent as SiteContent;
export const NESTED_CATEGORIES = LIVE_CMS.categories || [];
export const SITE_SETTINGS = LIVE_CMS.siteSettings || null;
export const FEATURED_IDS: string[] | null = Array.isArray((LIVE_CMS as any).featuredIds) ? (LIVE_CMS as any).featuredIds : null;
export const HOME_BLOCKS = LIVE_CMS.homeBlocks || { ar: null, en: null };
export const EXTRA_PAGES = Array.isArray(LIVE_CMS.extraPages) ? LIVE_CMS.extraPages : [];
export const MEDIA_ASSETS = Array.isArray(LIVE_CMS.mediaAssets) ? LIVE_CMS.mediaAssets : [];
export const SITE_PLACEMENTS: any[] = (Array.isArray((LIVE_CMS as any).placements) ? (LIVE_CMS as any).placements : [])
  .filter((pl: any) => !DELETED_PROJECT_IDS.has(pl?.entityId));

export function getFeaturedProjects(): NormalizedProject[] {
  const byKey = new Map<string, NormalizedProject>();
  for (const p of ALL_PROJECTS) { byKey.set(p.id, p); byKey.set(p.slug, p); }
  // Distinguish explicitly empty [] from unset null/undefined (V8.1 req 02-04)
  if (Array.isArray(FEATURED_IDS)) {
    return FEATURED_IDS.map((id) => byKey.get(id)).filter((p): p is NormalizedProject => Boolean(p));
  }
  return SITE_CONTENT.featuredIds.map((id) => byKey.get(id)).filter((p): p is NormalizedProject => Boolean(p));
}

export function getProjectBySlug(slug: string): NormalizedProject | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug || p.slugs?.ar === slug || p.slugs?.en === slug);
}

export function getProjectById(id: string): NormalizedProject | undefined {
  return ALL_PROJECTS.find((p) => p.id === id);
}

export function getAdjacentProjects(index: number): {
  prev: NormalizedProject;
  next: NormalizedProject;
} {
  const pos = ALL_PROJECTS.findIndex((p) => p.index === index);
  const total = ALL_PROJECTS.length;
  const prev = ALL_PROJECTS[(pos - 1 + total) % total];
  const next = ALL_PROJECTS[(pos + 1) % total];
  return { prev, next };
}

export function getCategoryMeta(catId: string): CategoryMeta | undefined {
  return SITE_CONTENT.categories.find((c) => c.id === catId);
}

export function getCategoryLeadImage(catId: string): MediaImage {
  const preferredByCat: Record<string, string> = {
    web: 'lp-05',
    stores: 'st-02',
    'product-visuals': 'watch-verne',
    advertising: 'ad-shemagh',
    motion: 'motion-digital-identity',
  };
  const preferred = getProjectById(preferredByCat[catId] || '');
  if (preferred) return preferred.media.hero;
  const first = ALL_PROJECTS.find((p) => p.siteCategory === catId);
  return first ? first.media.hero : ALL_PROJECTS[0].media.hero;
}

export function getUncroppedPreviewImage(project: NormalizedProject): MediaImage {
  if (project.media.hero.width > project.media.hero.height) {
    return project.media.thumbnail;
  }
  return project.media.hero;
}

export function getProjectLiveDemoRel(project: NormalizedProject): string | null {
  return project.siteCategory === 'web' ? `live-demos/${project.slug}/` : null;
}
