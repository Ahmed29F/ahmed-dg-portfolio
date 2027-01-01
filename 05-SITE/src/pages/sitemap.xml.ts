import type { APIRoute } from 'astro';
import { withBase } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://ahmed29f.github.io';
  const lastmod = '2026-12-31';
  const children = ['sitemap-ar.xml', 'sitemap-en.xml']
    .map((name) => `  <sitemap><loc>${origin}${withBase(name)}</loc><lastmod>${lastmod}</lastmod></sitemap>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${children}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
