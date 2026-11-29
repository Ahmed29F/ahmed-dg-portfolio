# PERFORMANCE REPORT — AHMED DG PORTFOLIO

## 1. Measured Build & Bundle Metrics (`05-SITE/dist/`)

| Metric | Measured Value | Notes |
|---|---:|---|
| Pre-rendered HTML Pages | `60` (`683.0 KB` total) | `/ar/`, `/en/`, `/ar/work/`, `/en/work/`, `54` project pages, root redirect, `404.html` |
| Shared CSS Bundle | `27,992 B` (`27.3 KB`) | `dist/_astro/index.D_4ZVFym.css` |
| Client JS Bundle | `6,539 B` (`2.14 KB` gzip) | `dist/_astro/BaseLayout.*.js` (zero React, zero Three.js, zero heavy runtime) |
| Optimized Images (`public/media/`) | `170` WebP files (`8.31 MB`) | Compressed from `~77 MB` source assets; explicit `width`/`height` attributes set |
| Video Assets (`public/media/`) | `14` MP4 files (`145.40 MB`) | Never downloaded on homepage; mounted only on click via `OnDemandVideo.astro` |
| Total `dist/` Artifact Footprint | `154.42 MB` | Safely within GitHub Pages 1 GB artifact & 100 MB per-file limits |
| Hero LCP Asset Loading | `fetchpriority="high"`, `decoding="sync"` | Above-the-fold `MATN` hero image never lazy-loaded; below-the-fold images use `loading="lazy" decoding="async"` |

## 2. Core Web Vitals & Field Status

- **Real-World / Production Field CWV (`LCP`, `CLS`, `INP` under throttled 4G mobile):** `NOT MEASURED` (local static build only; not yet deployed to GitHub Pages).
- **Local Chromium Observations:**
  - `0` broken images across all 18 viewport×locale runs.
  - `0` horizontal layout overflow (`scrollWidth === clientWidth` at all 9 widths).
  - `0` `<video>` elements fetched on initial homepage or Advertising detail page load (`beforeClick: 0`, `afterClick: 1`).
