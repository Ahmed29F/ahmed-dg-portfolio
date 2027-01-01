import type { APIRoute } from 'astro';
import { ALL_PROJECTS, EXTRA_PAGES, NESTED_CATEGORIES, SITE_CONTENT } from '../lib/projects';
import { ALL_SERVICES, getServiceSlug } from '../lib/services';
import { localeHref } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://ahmed29f.github.io';
  const lastmod = '2027-01-01';
  const catSlugs = Array.from(new Set([...SITE_CONTENT.categories.map((c) => c.id), ...NESTED_CATEGORIES.map((c) => c.slug)]));
  const paths = [
    localeHref('en'),
    localeHref('en', 'services/'),
    ...ALL_SERVICES.map((s) => localeHref('en', `services/${getServiceSlug(s, 'en')}/`)),
    localeHref('en', 'work/'),
    ...catSlugs.map((slug) => localeHref('en', `work/category/${slug}/`)),
    ...ALL_PROJECTS.map((p) => localeHref('en', `work/${p.slugs?.en || p.slug}/`)),
    localeHref('en', 'about/'),
    localeHref('en', 'contact/'),
    ...EXTRA_PAGES.map((pg: any) => localeHref('en', `p/${pg.en.slug}/`)),
  ];
  const urls = paths.map((p) => `  <url><loc>${origin}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
