import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(SITE_DIR, 'dist');
const RC1_DIR = path.join(SITE_DIR, 'qa-screenshots', 'rc1');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(rootDir, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      const range = req.headers.range;
      if (range && ext === '.mp4') {
        const stat = fs.statSync(filePath);
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': 'video/mp4',
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function waitStable(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    const imgs = Array.from(document.querySelectorAll('img'));
    imgs.forEach((img) => {
      img.loading = 'eager';
    });
    const maxH = document.body.scrollHeight;
    for (let y = 0; y <= maxH; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      imgs.map(async (img) => {
        if (!img.complete || img.naturalWidth === 0) {
          await new Promise((res) => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
            setTimeout(res, 3000);
          });
        }
        if (typeof img.decode === 'function') {
          await img.decode().catch(() => {});
        }
      })
    );
  });
  await page.waitForTimeout(300);
}

async function main() {
  fs.mkdirSync(RC1_DIR, { recursive: true });
  const { server, baseUrl } = await startStaticServer(DIST_DIR);
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });

  const consoleErrors = [];
  const failedRequests = [];
  const captured = [];

  function attachListeners(page, label) {
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${label}: ${msg.text()}`);
    });
    page.on('pageerror', (err) => consoleErrors.push(`${label}: ${err.message}`));
    page.on('requestfailed', (req) => {
      const errText = req.failure()?.errorText || '';
      if (errText === 'net::ERR_ABORTED' && req.url().endsWith('.mp4')) return;
      failedRequests.push(`${label}: ${req.url()} (${errText})`);
    });
  }

  async function shoot(page, filename, opts = {}) {
    const outPath = path.join(RC1_DIR, filename);
    await page.screenshot({ path: outPath, fullPage: Boolean(opts.fullPage) });
    captured.push(`qa-screenshots/rc1/${filename}`);
  }

  let adVideoCheck = null;
  let motionVideoCheck = null;

  try {
    // 1. Mobile 390x844 captures
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await ctx.newPage();
      attachListeners(page, 'mobile-390');

      // Arabic mobile homepage (viewport + fullpage + sections + drawer)
      await page.goto(`${baseUrl}/ar/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '01-ar-mobile-home.png');
      await shoot(page, '05-ar-mobile-home-fullpage.png', { fullPage: true });

      await page.locator('#selected-work').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await shoot(page, '07-ar-mobile-selected-work.png');

      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await shoot(page, '22-ar-mobile-contact.png');

      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);
      await page.click('[data-mobile-menu-open]');
      await page.waitForTimeout(280);
      await shoot(page, '21-ar-mobile-navigation.png');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);

      // English mobile homepage (viewport + fullpage)
      await page.goto(`${baseUrl}/en/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '02-en-mobile-home.png');
      await shoot(page, '06-en-mobile-home-fullpage.png', { fullPage: true });

      // All Work mobile
      await page.goto(`${baseUrl}/ar/work/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '09-ar-mobile-all-work.png');

      // Representative Web project (MATN) mobile
      await page.goto(`${baseUrl}/ar/work/interior-furniture-studio/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '12-ar-mobile-web-matn.png');

      // Representative Real Store (TOP Store) mobile
      await page.goto(`${baseUrl}/ar/work/top-store/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '14-ar-mobile-store-top.png');

      // Representative Product Visual (VERNE) mobile
      await page.goto(`${baseUrl}/ar/work/verne-luxury-watch/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '16-ar-mobile-pv-verne.png');

      // Representative Advertising with video (ad-perfume)
      await page.goto(`${baseUrl}/ar/work/ad-perfume/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      const adBefore = await page.locator('video').count();
      await shoot(page, '17-ar-mobile-ad-perfume-poster.png');
      await page.click('[data-video-trigger]');
      await page.waitForFunction(() => {
        const v = document.querySelector('video');
        return v && v.readyState >= 2;
      });
      await page.waitForTimeout(200);
      const adAfter = await page.locator('video').count();
      const adSrc = await page.locator('video source').getAttribute('src');
      const adReady = await page.locator('video').evaluate((v) => v.readyState);
      await shoot(page, '18-ar-mobile-ad-perfume-playing.png');
      adVideoCheck = { beforeClick: adBefore, afterClick: adAfter, readyState: adReady, src: adSrc };

      // Representative Motion with video (motion-digital-identity)
      await page.goto(`${baseUrl}/ar/work/motion-digital-identity/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      const moBefore = await page.locator('video').count();
      await shoot(page, '19-ar-mobile-motion-identity-poster.png');
      await page.click('[data-video-trigger]');
      await page.waitForFunction(() => {
        const v = document.querySelector('video');
        return v && v.readyState >= 2;
      });
      await page.waitForTimeout(200);
      const moAfter = await page.locator('video').count();
      const moSrc = await page.locator('video source').getAttribute('src');
      const moReady = await page.locator('video').evaluate((v) => v.readyState);
      await shoot(page, '20-ar-mobile-motion-identity-playing.png');
      motionVideoCheck = { beforeClick: moBefore, afterClick: moAfter, readyState: moReady, src: moSrc };

      await ctx.close();
    }

    // 2. Desktop 1440x900 captures
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      attachListeners(page, 'desktop-1440');

      await page.goto(`${baseUrl}/ar/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '03-ar-desktop-home.png');

      await page.goto(`${baseUrl}/en/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '04-en-desktop-home.png');

      await page.locator('#selected-work').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await shoot(page, '08-en-desktop-selected-work.png');

      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await shoot(page, '23-en-desktop-contact.png');

      await page.goto(`${baseUrl}/en/work/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '10-en-desktop-all-work.png');

      await page.goto(`${baseUrl}/en/work/interior-furniture-studio/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '11-en-desktop-web-matn.png');

      await page.goto(`${baseUrl}/en/work/top-store/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '13-en-desktop-store-top.png');

      await page.goto(`${baseUrl}/en/work/verne-luxury-watch/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await shoot(page, '15-en-desktop-pv-verne.png');

      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  const summary = {
    status: consoleErrors.length === 0 && failedRequests.length === 0 ? 'PASSED' : 'FAILED',
    screenshotCount: captured.length,
    screenshots: captured,
    adVideoCheck,
    motionVideoCheck,
    consoleErrors,
    failedRequests,
  };

  fs.writeFileSync(path.join(SITE_DIR, 'rc1-evidence-report.json'), JSON.stringify(summary, null, 2), 'utf-8');
  console.log(JSON.stringify(summary, null, 2));

  if (summary.status !== 'PASSED' || adVideoCheck?.afterClick !== 1 || motionVideoCheck?.afterClick !== 1) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
