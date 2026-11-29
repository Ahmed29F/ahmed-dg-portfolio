import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(SITE_DIR, 'dist');
const SHOT_DIR = path.join(SITE_DIR, 'qa-screenshots');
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
        const notFound = path.join(rootDir, '404.html');
        if (fs.existsSync(notFound)) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          fs.createReadStream(notFound).pipe(res);
          return;
        }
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

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568 },
  { name: '360x800', width: 360, height: 800 },
  { name: '375x812', width: 375, height: 812 },
  { name: '390x844', width: 390, height: 844 },
  { name: '412x915', width: 412, height: 915 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
];

async function waitStable(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.loading === 'lazy') {
          img.loading = 'eager';
        }
        if (img.complete) return Promise.resolve();
        return new Promise((res) => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
        });
      })
    );
  });
  await page.waitForTimeout(250);
}

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const { server, baseUrl } = await startStaticServer(DIST_DIR);
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });

  const report = {
    viewports: [],
    interactions: {},
    errors: [],
    screenshots: [],
  };

  try {
    // 1. Test all 9 viewports in AR and EN
    for (const vp of VIEWPORTS) {
      for (const locale of ['ar', 'en']) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
        });
        const page = await context.newPage();
        const consoleErrors = [];
        const failedRequests = [];

        page.on('console', (msg) => {
          if (msg.type() === 'error') consoleErrors.push(msg.text());
        });
        page.on('pageerror', (err) => consoleErrors.push(err.message));
        page.on('requestfailed', (req) => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

        await page.goto(`${baseUrl}/${locale}/`, { waitUntil: 'networkidle' });
        await waitStable(page);

        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const imgs = Array.from(document.querySelectorAll('img'));
          const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
          const drawer = document.querySelector('[data-mobile-drawer]');
          const drawerVisible = drawer ? getComputedStyle(drawer).visibility : 'none';
          const header = document.querySelector('.site-header');
          const headerRect = header ? header.getBoundingClientRect() : null;
          return {
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
            overflow: doc.scrollWidth > doc.clientWidth,
            brokenImgs,
            drawerVisible,
            headerHeight: headerRect ? Math.round(headerRect.height) : 0,
          };
        });

        const entry = {
          viewport: vp.name,
          locale,
          overflow: metrics.overflow,
          scrollWidth: metrics.scrollWidth,
          clientWidth: metrics.clientWidth,
          headerHeight: metrics.headerHeight,
          drawerClosedByDefault: metrics.drawerVisible === 'hidden',
          brokenImgs: metrics.brokenImgs.length,
          consoleErrors: consoleErrors.length,
          failedRequests: failedRequests.length,
        };
        report.viewports.push(entry);

        if (
          metrics.overflow ||
          metrics.brokenImgs.length > 0 ||
          consoleErrors.length > 0 ||
          failedRequests.length > 0 ||
          metrics.drawerVisible !== 'hidden'
        ) {
          report.errors.push({ viewport: vp.name, locale, metrics, consoleErrors, failedRequests });
        }

        await context.close();
      }
    }

    // 2. Capture Mobile 390x844 Evidence Screenshots & Test Mobile Interactions
    {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await context.newPage();

      await page.goto(`${baseUrl}/ar/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-home.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-home.png');

      await page.locator('[data-z-corridor]').scrollIntoViewIfNeeded();
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-selected.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-selected.png');

      await page.click('[data-z-pill]:nth-child(2)');
      await page.waitForTimeout(750);
      const mobileCorridorCheck = await page.evaluate(() => {
        const sticky = document.querySelector('.corridor-sticky');
        const hud = document.querySelector('.corridor-hud-bottom');
        const ghost = document.querySelector('.corridor-ghost-word');
        const counter = document.querySelector('[data-z-counter]');
        const activeCard = document.querySelectorAll('[data-z-card]')[1];
        const cardStyle = activeCard ? getComputedStyle(activeCard) : null;
        const rect = activeCard ? activeCard.getBoundingClientRect() : null;
        return {
          stickyPosition: sticky ? getComputedStyle(sticky).position : '',
          hudVisible: hud ? getComputedStyle(hud).display !== 'none' : false,
          ghostVisible: ghost ? getComputedStyle(ghost).display !== 'none' : false,
          zCounter: counter ? counter.textContent.trim() : '',
          has3dTransform: cardStyle ? cardStyle.transform !== 'none' && cardStyle.transform.includes('matrix') : false,
          fitsViewport: rect ? rect.left >= -24 && rect.right <= window.innerWidth + 24 : false,
        };
      });
      report.interactions.mobileCorridor3d = mobileCorridorCheck;
      if (
        mobileCorridorCheck.stickyPosition !== 'sticky' ||
        !mobileCorridorCheck.hudVisible ||
        !mobileCorridorCheck.ghostVisible ||
        mobileCorridorCheck.zCounter !== '02 / 08' ||
        !mobileCorridorCheck.has3dTransform
      ) {
        report.errors.push({ viewport: '390x844', locale: 'ar', issue: 'Mobile 3D Z-Corridor parity check failed', mobileCorridorCheck });
      }

      await page.evaluate(() => {
        const tome = document.querySelector('[data-flip-tome]');
        if (tome) window.scrollTo(0, tome.offsetTop + tome.offsetHeight * 0.42);
      });
      await page.waitForTimeout(750);
      const mobileTomeCheck = await page.evaluate(() => {
        const sticky = document.querySelector('.tome-sticky');
        const pills = document.querySelector('.tome-pills');
        const counter = document.querySelector('[data-flip-counter]');
        const pages = Array.from(document.querySelectorAll('[data-flip-page]'));
        const transformedPages = pages.filter((el) => {
          const s = getComputedStyle(el);
          return s.position === 'absolute' && s.transform && s.transform !== 'none';
        }).length;
        return {
          stickyPosition: sticky ? getComputedStyle(sticky).position : '',
          pillsVisible: pills ? getComputedStyle(pills).display !== 'none' : false,
          flipCounter: counter ? counter.textContent.trim() : '',
          transformedPages,
        };
      });
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-categories.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-categories.png');
      if (
        mobileTomeCheck.stickyPosition !== 'sticky' ||
        !mobileTomeCheck.pillsVisible ||
        mobileTomeCheck.transformedPages !== 5 ||
        mobileTomeCheck.flipCounter === '01 / 05'
      ) {
        report.errors.push({ viewport: '390x844', locale: 'ar', issue: 'Mobile 3D Tome page-flip parity check failed', mobileTomeCheck });
      }
      report.interactions.mobileTome3d = mobileTomeCheck;

      await page.locator('#services').scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-services.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-services.png');

      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-contact.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-contact.png');

      // Mobile drawer open + Escape dismiss
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);
      await page.click('[data-mobile-menu-open]');
      await page.waitForTimeout(260);
      const drawerOpenState = await page.locator('[data-mobile-drawer]').evaluate((el) => el.classList.contains('is-open'));
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-menu.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-menu.png');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(220);
      const drawerAfterEsc = await page.locator('[data-mobile-drawer]').evaluate((el) => el.classList.contains('is-open'));
      report.interactions.mobileDrawer = { opened: drawerOpenState, closedOnEscape: !drawerAfterEsc };

      // Language switch preservation
      await page.click('[data-set-locale="en"]');
      await page.waitForLoadState('networkidle');
      await waitStable(page);
      const switchedUrl = page.url();
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-mobile-home.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-mobile-home.png');
      report.interactions.langSwitch = { url: switchedUrl, ok: switchedUrl.endsWith('/en/') };

      // Mobile Parity: Check Live Launch buttons, pinned 3D stages, visible chapter rail, and direct WhatsApp + Email
      const mobileParity = await page.evaluate(() => {
        const brandLive = document.querySelector('.brand-live-sub');
        const rail = document.querySelector('[data-chapter-rail]');
        const zCards = Array.from(document.querySelectorAll('[data-z-card]'));
        const flipPages = Array.from(document.querySelectorAll('[data-flip-page]'));
        const waEl = document.querySelector('[data-contact-whatsapp]');
        const mailEl = document.querySelector('[data-contact-email]');
        return {
          brandLiveVisible: brandLive ? getComputedStyle(brandLive).display !== 'none' : false,
          railVisibleOnMobile: rail ? getComputedStyle(rail).display === 'flex' : false,
          zCardsCount: zCards.length,
          zCardsAbsolute: zCards.every((el) => getComputedStyle(el).position === 'absolute'),
          flipPagesAbsolute: flipPages.every((el) => getComputedStyle(el).position === 'absolute'),
          corridorLiveCount: document.querySelectorAll('[data-corridor-live-launch]').length,
          webglCanvasCount: document.querySelectorAll('#hero-3d-canvas canvas, #finale-3d-globe canvas').length,
          waHref: waEl ? waEl.getAttribute('href') : '',
          mailHref: mailEl ? mailEl.getAttribute('href') : '',
        };
      });
      report.interactions.mobileParity = mobileParity;
      if (
        !mobileParity.brandLiveVisible ||
        !mobileParity.railVisibleOnMobile ||
        mobileParity.zCardsCount !== 8 ||
        !mobileParity.zCardsAbsolute ||
        !mobileParity.flipPagesAbsolute ||
        mobileParity.corridorLiveCount !== 3 ||
        mobileParity.webglCanvasCount !== 2 ||
        mobileParity.waHref !== 'https://wa.me/966507432678' ||
        mobileParity.mailHref !== 'mailto:ahmed.fathi.smaili2009@gmail.com'
      ) {
        report.errors.push({ viewport: '390x844', locale: 'en', issue: 'Mobile parity check failed', mobileParity });
      }

      // Mobile Work Index Live Launch Buttons
      await page.goto(`${baseUrl}/ar/work/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      const mobileWorkLiveCount = await page.locator('[data-card-live-launch]').count();
      const mobileWorkOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-work-live.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-work-live.png');
      report.interactions.mobileWorkLive = { count: mobileWorkLiveCount, overflow: mobileWorkOverflow };
      if (mobileWorkLiveCount !== 6 || mobileWorkOverflow) {
        report.errors.push({ viewport: '390x844', locale: 'ar', issue: 'Mobile work live buttons check failed', mobileWorkLiveCount, mobileWorkOverflow });
      }

      // Advertising detail + on-demand video playback
      await page.goto(`${baseUrl}/ar/work/ad-perfume/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      const videoCountBefore = await page.locator('video').count();
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-mobile-ad-detail.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-mobile-ad-detail.png');
      await page.click('[data-video-trigger]');
      await page.waitForTimeout(350);
      const videoCountAfter = await page.locator('video').count();
      report.interactions.onDemandVideo = { beforeClick: videoCountBefore, afterClick: videoCountAfter };

      // Product Visuals detail + Full-Screen Lightbox check
      await page.goto(`${baseUrl}/en/work/verne-luxury-watch/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-mobile-pv-detail.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-mobile-pv-detail.png');
      await page.click('.detail-hero-frame[data-lightbox-src]');
      await page.waitForTimeout(220);
      const lightboxOpened = await page.locator('#media-lightbox').evaluate((el) => el.classList.contains('is-open'));
      await page.keyboard.press('Escape');
      await page.waitForTimeout(220);
      const lightboxClosedOnEsc = await page.locator('#media-lightbox').evaluate((el) => !el.classList.contains('is-open'));
      report.interactions.lightbox = { lightboxOpened, lightboxClosedOnEsc };
      if (!lightboxOpened || !lightboxClosedOnEsc) {
        report.errors.push({ viewport: '390x844', locale: 'en', issue: 'Lightbox open/close check failed' });
      }

      await context.close();
    }

    // 3. Desktop 1440x900 Screenshots + All Work Filters + Reduced Motion
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();

      await page.goto(`${baseUrl}/ar/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await page.screenshot({ path: path.join(SHOT_DIR, 'ar-desktop-home.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/ar-desktop-home.png');

      await page.goto(`${baseUrl}/en/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-desktop-home.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-desktop-home.png');

      // Hero Monument Stage + Z-Corridor + Tome pill verification
      const heroMonumentVisible = await page.locator('[data-hero-monument]').isVisible();

      await page.click('[data-z-pill]:nth-child(2)');
      await page.waitForTimeout(650);
      const zCounter = await page.locator('[data-z-counter]').textContent();
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-desktop-corridor.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-desktop-corridor.png');
      await page.click('[data-z-next]');
      await page.waitForTimeout(650);
      const zThirdActive = await page.locator('[data-z-pill]:nth-child(3)').getAttribute('aria-pressed');

      await page.evaluate(() => {
        const tome = document.querySelector('[data-flip-tome]');
        if (tome) window.scrollTo(0, tome.offsetTop + tome.offsetHeight * 0.45);
      });
      await page.waitForTimeout(550);
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-desktop-categories.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-desktop-categories.png');
      const flipCounter = await page.locator('[data-flip-counter]').textContent();
      const webglCanvasCount = await page.locator('#hero-3d-canvas canvas, #finale-3d-globe canvas').count();

      await page.locator('#services').scrollIntoViewIfNeeded();
      await page.waitForTimeout(380);
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-desktop-services.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-desktop-services.png');

      const spotlightCardsCount = await page.locator('[data-spotlight-card]').count();
      const heroArtboardCardsCount = await page.locator('.hero-artboard-card').count();
      const purityForbidden = [
        'SecureVault',
        'OmniVault',
        'StoreSalesDeck',
        'GitHub',
        'Zooniverse',
        'Vanderbilt',
        'Cybersecurity',
        'Python',
        'بايثون',
        'سيبراني',
        'شهادات',
        'تطوع',
        'بيشة',
        'علوم الحاسب',
      ];
      const enLeakedTerms = await page.evaluate((terms) => {
        const txt = (document.body.innerText || '').toLowerCase();
        return terms.filter((t) => txt.includes(t.toLowerCase()));
      }, purityForbidden);

      await page.goto(`${baseUrl}/ar/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      const arLeakedTerms = await page.evaluate((terms) => {
        const txt = (document.body.innerText || '').toLowerCase();
        return terms.filter((t) => txt.includes(t.toLowerCase()));
      }, purityForbidden);

      const leakedTerms = Array.from(new Set([...enLeakedTerms, ...arLeakedTerms]));
      report.interactions.commercialPurity = {
        spotlightCardsCount,
        heroArtboardCardsCount,
        leakedTerms,
      };
      if (spotlightCardsCount !== 4 || heroArtboardCardsCount !== 4 || leakedTerms.length > 0) {
        report.errors.push({
          viewport: '1440x900',
          locale: 'ar/en',
          issue: `Commercial purity check failed: spotlight=${spotlightCardsCount}, artboard=${heroArtboardCardsCount}, leaked=${leakedTerms.join(',')}`,
        });
      }

      report.interactions.cinemaAndDoF = {
        heroMonumentVisible,
        zCounter: zCounter?.trim(),
        zThirdActive: zThirdActive === 'true',
        flipCounter: flipCounter?.trim(),
        webglCanvasCount,
      };

      // Work page filters + Desktop Live Launch Buttons
      await page.goto(`${baseUrl}/en/work/`, { waitUntil: 'networkidle' });
      await waitStable(page);
      const desktopWorkLiveCount = await page.locator('[data-card-live-launch]').count();
      if (desktopWorkLiveCount !== 6) {
        report.errors.push({ viewport: '1440x900', locale: 'en', issue: `Expected 6 live launch buttons on /en/work/, got ${desktopWorkLiveCount}` });
      }
      const allCount = await page.locator('[data-work-card]:not([hidden])').count();
      await page.click('[data-filter-cat="web"]');
      const webCount = await page.locator('[data-work-card]:not([hidden])').count();
      await page.click('[data-filter-cat="stores"]');
      const storesCount = await page.locator('[data-work-card]:not([hidden])').count();
      await page.click('[data-filter-cat="product-visuals"]');
      const pvCount = await page.locator('[data-work-card]:not([hidden])').count();
      await page.click('[data-filter-cat="advertising"]');
      const adCount = await page.locator('[data-work-card]:not([hidden])').count();
      await page.click('[data-filter-cat="motion"]');
      const motionCount = await page.locator('[data-work-card]:not([hidden])').count();
      await page.click('[data-filter-cat="all"]');
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(SHOT_DIR, 'en-desktop-work.png'), fullPage: false });
      report.screenshots.push('qa-screenshots/en-desktop-work.png');

      report.interactions.workFilters = { allCount, webCount, storesCount, pvCount, adCount, motionCount };

      // Reduced motion check
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${baseUrl}/ar/`, { waitUntil: 'networkidle' });
      const hiddenSections = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('[data-reveal]')).filter(
          (el) => parseFloat(getComputedStyle(el).opacity) < 0.99
        ).length;
      });
      report.interactions.reducedMotion = { hiddenSections };

      await context.close();
    }

    // 4. Live Landing Pages (6) on Mobile 375x812 (AR), 390x844 (AR) and Desktop 1440x900 (EN)
    {
      const demoSlugs = [
        'saudi-luxury-tailor',
        'premium-automotive-workshop',
        'luxury-arabic-fragrance-house',
        'specialty-coffee-brand',
        'interior-furniture-studio',
        'premium-technology-product',
      ];
      const demoRuns = [
        { name: '375x812', width: 375, height: 812, lang: 'ar' },
        { name: '390x844', width: 390, height: 844, lang: 'ar' },
        { name: '1440x900', width: 1440, height: 900, lang: 'en' },
      ];
      report.liveDemos = [];
      for (const slug of demoSlugs) {
        for (const run of demoRuns) {
          const context = await browser.newContext({ viewport: { width: run.width, height: run.height } });
          const page = await context.newPage();
          const consoleErrors = [];
          page.on('console', (msg) => {
            if (msg.type() === 'error') consoleErrors.push(msg.text());
          });
          page.on('pageerror', (err) => consoleErrors.push(err.message));
          await page.goto(`${baseUrl}/live-demos/${slug}/?lang=${run.lang}`, { waitUntil: 'networkidle' });
          await waitStable(page);
          await page.waitForTimeout(400);
          const m = await page.evaluate(() => {
            const doc = document.documentElement;
            const imgs = Array.from(document.querySelectorAll('img'));
            return {
              overflow: doc.scrollWidth > doc.clientWidth,
              scrollWidth: doc.scrollWidth,
              brokenImgs: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
              canvasCount: document.querySelectorAll('[data-sovereign-demo-canvas]').length,
              backPill: document.querySelectorAll('[data-back-to-portfolio]').length,
              mobileNav: document.querySelectorAll('[data-demo-mobile-nav]').length,
              depthSections: document.querySelectorAll('.sovereign-depth-section').length,
              studioDock: document.querySelectorAll('[data-sovereign-dock]').length,
            };
          });
          const entry = {
            slug,
            viewport: run.name,
            overflow: m.overflow,
            scrollWidth: m.scrollWidth,
            brokenImgs: m.brokenImgs.length,
            consoleErrors: consoleErrors.length,
            canvasCount: m.canvasCount,
            backPill: m.backPill,
            mobileNav: m.mobileNav,
            depthSections: m.depthSections,
            studioDock: m.studioDock,
          };
          report.liveDemos.push(entry);
          if (slug === 'interior-furniture-studio' && run.name !== '375x812') {
            const shotName = run.width < 768 ? 'ar-mobile-lp-live.png' : 'en-desktop-lp-live.png';
            await page.screenshot({ path: path.join(SHOT_DIR, shotName), fullPage: false });
            report.screenshots.push(`qa-screenshots/${shotName}`);
          }
          if (
            m.overflow ||
            m.brokenImgs.length > 0 ||
            consoleErrors.length > 0 ||
            m.canvasCount !== 1 ||
            m.backPill !== 1 ||
            m.studioDock !== 1 ||
            m.depthSections < 2
          ) {
            report.errors.push({ issue: 'Live demo check failed', entry, brokenList: m.brokenImgs, consoleErrors });
          }
          await context.close();
        }
      }
    }

    // 5. Case Study Live Inspector on Desktop, Tablet, and Mobile (375px & 390px)
    {
      report.interactions.liveInspector = {};
      for (const vp of [
        { key: 'desktop', width: 1440, height: 900, shot: 'ar-desktop-lp-inspector.png' },
        { key: 'mobile390', width: 390, height: 844, shot: 'ar-mobile-lp-inspector.png' },
        { key: 'mobile375', width: 375, height: 812, shot: null },
      ]) {
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await context.newPage();
        await page.goto(`${baseUrl}/ar/work/interior-furniture-studio/`, { waitUntil: 'networkidle' });
        await waitStable(page);
        const launchVisible = await page.locator('[data-live-launch-btn]').isVisible();
        await page.locator('#live-inspector').scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);

        const desktopIframeScale = await page.locator('[data-inspector-iframe]').evaluate((el) => getComputedStyle(el).transform);
        await page.click('[data-inspector-vp="tablet"]');
        await page.waitForTimeout(300);
        const tabletVpActive = await page
          .locator('[data-inspector-viewport]')
          .evaluate((el) => el.classList.contains('is-tablet-vp'));

        await page.click('[data-inspector-vp="mobile"]');
        await page.waitForTimeout(450);
        const mobileVpActive = await page
          .locator('[data-inspector-viewport]')
          .evaluate((el) => el.classList.contains('is-mobile-vp'));

        await page.click('[data-inspector-lang-toggle]');
        await page.waitForTimeout(350);
        const demoLangAfterToggle = await page.locator('[data-live-inspector]').getAttribute('data-demo-lang');

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
        if (vp.shot) {
          await page.screenshot({ path: path.join(SHOT_DIR, vp.shot), fullPage: false });
          report.screenshots.push(`qa-screenshots/${vp.shot}`);
        }
        report.interactions.liveInspector[vp.key] = {
          launchVisible,
          desktopIframeScale,
          tabletVpActive,
          mobileVpActive,
          demoLangAfterToggle,
          overflow,
        };
        if (!launchVisible || !tabletVpActive || !mobileVpActive || demoLangAfterToggle !== 'en' || overflow) {
          report.errors.push({
            issue: `Live inspector check failed (${vp.key})`,
            launchVisible,
            tabletVpActive,
            mobileVpActive,
            demoLangAfterToggle,
            overflow,
          });
        }
        await context.close();
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  fs.writeFileSync(
    path.join(SITE_DIR, 'browser-qa-report.json'),
    JSON.stringify(report, null, 2),
    'utf-8'
  );
  console.log(JSON.stringify(report, null, 2));

  if (
    report.errors.length > 0 ||
    !report.interactions.mobileDrawer?.opened ||
    !report.interactions.mobileDrawer?.closedOnEscape ||
    !report.interactions.langSwitch?.ok ||
    report.interactions.onDemandVideo?.beforeClick !== 0 ||
    report.interactions.onDemandVideo?.afterClick !== 1 ||
    report.interactions.workFilters?.allCount !== 27 ||
    report.interactions.workFilters?.webCount !== 6 ||
    report.interactions.workFilters?.storesCount !== 3 ||
    report.interactions.workFilters?.pvCount !== 5 ||
    report.interactions.workFilters?.adCount !== 8 ||
    report.interactions.workFilters?.motionCount !== 5 ||
    report.interactions.reducedMotion?.hiddenSections !== 0
  ) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
