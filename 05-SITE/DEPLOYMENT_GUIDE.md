# DEPLOYMENT GUIDE — AHMED DG PORTFOLIO (GITHUB PAGES)

## 1. Architecture Summary

- **Site Source:** `05-SITE/`
- **Build Engine:** Astro Static Site Generation (`output: 'static'`)
- **Build Output:** `05-SITE/dist/` (60 pre-rendered HTML pages + `.nojekyll` + `404.html` + `robots.txt` + `sitemap.xml` + `/media/*`)
- **GitHub Actions Workflow:** `.github/workflows/deploy.yml` (monorepo root, installs and builds inside `05-SITE/`, publishes ONLY `05-SITE/dist`).

## 2. Local Preview Commands

From `05-SITE/`:

```powershell
# 1. Install dependencies (if needed)
npm.cmd install

# 2. Build static site (root path /)
npm.cmd run build

# 3. Preview locally
npm.cmd run preview
```

### Subpath Build Verification (Repository Subpath Hosting)

If hosting under `https://<username>.github.io/<repo-name>/`:

```powershell
$env:SITE_URL = "https://<username>.github.io"
$env:BASE_PATH = "/<repo-name>/"
npm.cmd run build
```

## 3. Publishing Steps (Requires Explicit User Approval)

1. Confirm pending items first:
   - Official contact channels in `03-CONTENT/contact.json` (`email`, `whatsapp`, `socials`)
   - Final production logo in `01-BRAND/` (if replacing the interim `AHMED DG` wordmark)
   - Target GitHub repository name and custom domain (if any)
2. Push this workspace to GitHub (`main` branch).
3. In the GitHub repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` automatically detects `origin` and `base_path` from `actions/configure-pages@v5` and publishes `05-SITE/dist/`.

## 4. Artifact Size & GitHub Pages Limits

- Published `05-SITE/dist/media/` size: `153.71 MB` (`8.31 MB` WebPs + `145.40 MB` MP4s).
- Largest single file: `24.86 MB` (`ad-shemagh/final.mp4`), safely below GitHub's 100 MB per-file limit and 1 GB Pages artifact limit.
