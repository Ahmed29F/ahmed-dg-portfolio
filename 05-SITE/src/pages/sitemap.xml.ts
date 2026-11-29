import type { APIRoute } from 'astro';
import { ALL_PROJECTS } from '../lib/projects';
import { localeHref } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://example.github.io';
  const paths = [
    localeHref('ar'),
    localeHref('en'),
    localeHref('ar', 'work/'),
    localeHref('en', 'work/'),
    ...ALL_PROJECTS.map((p) => localeHref('ar', `work/${p.slug}/`)),
    ...ALL_PROJECTS.map((p) => localeHref('en', `work/${p.slug}/`)),
  ];

  const urls = paths
    .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
