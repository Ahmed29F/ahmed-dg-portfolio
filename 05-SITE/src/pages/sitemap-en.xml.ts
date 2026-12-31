import type { APIRoute } from 'astro';
import { ALL_PROJECTS } from '../lib/projects';
import { ALL_SERVICES } from '../lib/services';
import { localeHref } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://ahmed29f.github.io';
  const lastmod = '2026-12-31';
  const paths = [
    localeHref('en'),
    localeHref('en', 'services/'),
    ...ALL_SERVICES.map((s) => localeHref('en', `services/${s.slug}/`)),
    localeHref('en', 'work/'),
    ...ALL_PROJECTS.map((p) => localeHref('en', `work/${p.slug}/`)),
  ];
  const urls = paths.map((p) => `  <url><loc>${origin}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
