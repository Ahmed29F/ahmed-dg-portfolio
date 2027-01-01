import type { APIRoute } from 'astro';
import { ALL_PROJECTS, EXTRA_PAGES, NESTED_CATEGORIES, SITE_CONTENT } from '../lib/projects';
import { ALL_SERVICES, getServiceSlug } from '../lib/services';
import { localeHref } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://ahmed29f.github.io';
  const lastmod = '2027-01-01';
  const catSlugs = Array.from(new Set([...SITE_CONTENT.categories.map((c) => c.id), ...NESTED_CATEGORIES.map((c) => c.slug)]));
  const paths = [
    localeHref('ar'),
    localeHref('ar', 'services/'),
    ...ALL_SERVICES.map((s) => localeHref('ar', `services/${getServiceSlug(s, 'ar')}/`)),
    localeHref('ar', 'work/'),
    ...catSlugs.map((slug) => localeHref('ar', `work/category/${slug}/`)),
    ...ALL_PROJECTS.map((p) => localeHref('ar', `work/${p.slugs?.ar || p.slug}/`)),
    localeHref('ar', 'about/'),
    localeHref('ar', 'contact/'),
    ...EXTRA_PAGES.map((pg: any) => localeHref('ar', `p/${pg.ar.slug}/`)),
  ];
  const urls = paths.map((p) => `  <url><loc>${origin}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
