import { defineConfig } from 'astro/config';

const siteUrl = process.env.SITE_URL || 'https://example.github.io';
const basePath = process.env.BASE_PATH || '/';

export default defineConfig({
  output: 'static',
  site: siteUrl,
  base: basePath,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
