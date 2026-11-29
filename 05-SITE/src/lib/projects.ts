import rawProjects from '../data/normalized-projects.json';
import rawSiteContent from '../data/site-content.json';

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

export const ALL_PROJECTS = rawProjects as NormalizedProject[];
export const SITE_CONTENT = rawSiteContent as SiteContent;

export function getFeaturedProjects(): NormalizedProject[] {
  const byId = new Map(ALL_PROJECTS.map((p) => [p.id, p]));
  return SITE_CONTENT.featuredIds
    .map((id) => byId.get(id))
    .filter((p): p is NormalizedProject => Boolean(p));
}

export function getProjectBySlug(slug: string): NormalizedProject | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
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
