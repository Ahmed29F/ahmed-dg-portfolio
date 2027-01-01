import { defineConfig } from 'astro/config';

// Private isolated Admin Studio build — NEVER merged into public GitHub Pages dist/
export default defineConfig({
  srcDir: './admin-src',
  outDir: './dist-admin',
  output: 'static',
  base: '/',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
