// Packs the isolated dist-admin/ build into a single SHA-256-verified workspace-bundle.json
// meant EXCLUSIVELY for upload to the private Supabase Storage bucket `dg-admin-private`.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distAdmin = path.join(siteDir, 'dist-admin');
const htmlPath = path.join(distAdmin, 'index.html');
if (!fs.existsSync(htmlPath)) throw new Error('Run npm run build:admin first');

const fullHtml = fs.readFileSync(htmlPath, 'utf-8');
// Extract #app-view HTML block cleanly
const startIdx = fullHtml.indexOf('<div id="app-view"');
if (startIdx < 0) throw new Error('#app-view not found in dist-admin/index.html');
const scriptMarker = fullHtml.indexOf('<script type="module"', startIdx);
const appHtml = fullHtml.slice(startIdx, scriptMarker > 0 ? scriptMarker : fullHtml.indexOf('</body>', startIdx)).trim();

// Extract compiled stylesheet(s)
const styleMatches = Array.from(fullHtml.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)).map((m) => m[1]);
const cssLinks = Array.from(fullHtml.matchAll(/href="(\/_astro\/[^"]+\.css)"/gi)).map((m) => m[1]);
for (const rel of cssLinks) {
  const f = path.join(distAdmin, rel.replace(/^\//, ''));
  if (fs.existsSync(f)) styleMatches.push(fs.readFileSync(f, 'utf-8'));
}
const style = styleMatches.join('\n');

// Extract compiled module script
const jsMatch = fullHtml.match(/src="(\/_astro\/[^"]+\.js)"/i);
if (!jsMatch) throw new Error('Compiled admin module script not found');
const jsPath = path.join(distAdmin, jsMatch[1].replace(/^\//, ''));
const script = fs.readFileSync(jsPath, 'utf-8');

const sha256 = crypto.createHash('sha256').update(`${style}\n${appHtml}\n${script}`).digest('hex');
const out = {
  version: 'v8.4',
  builtAt: new Date().toISOString(),
  sha256,
  style,
  html: appHtml,
  script,
};

const outPath = path.join(distAdmin, 'workspace-bundle.json');
fs.writeFileSync(outPath, JSON.stringify(out), 'utf-8');
console.log(`PACKED_WORKSPACE_OK bytes=${fs.statSync(outPath).size} sha256=${sha256}`);
