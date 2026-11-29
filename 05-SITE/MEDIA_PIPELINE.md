# MEDIA PIPELINE — AHMED DG PORTFOLIO

- **Source Root (Read-Only):** `02-WORK/`
- **Build Output Root:** `05-SITE/public/media/<slug>/`
- **Pipeline Script:** `05-SITE/scripts/sync-portfolio.py`

## Rules & Optimization Strategy

1. **Zero Source Mutation:** `02-WORK/` is strictly read-only; all derivatives are written into `05-SITE/public/media/`.
2. **Image Derivatives (Pillow WebP, `quality=84`, `method=6`, EXIF-transposed):**
   - `hero.webp`: max width `1600px` (rendered above the fold with `fetchpriority="high"` on homepage hero).
   - `thumb.webp`: max width `720px` (for 27-item All Work grid and category previews).
   - `desktop-*.webp` & `gallery-*.webp` & `board-*.webp`: max width `1500px–1600px`.
   - `mobile-*.webp`: max width `900px`.
   - Exact intrinsic `width` and `height` are written into `normalized-projects.json` for `CLS = 0.00`.
3. **Video Delivery (On-Demand Poster-to-Video, Tier 3):**
   - All 14 MP4 files are copied verbatim to `public/media/<slug>/` without re-encoding.
   - Homepage never downloads any MP4 files.
   - Detail pages render `hero.webp` poster + accessible Play button; `<video controls preload="none">` is mounted/loaded only on user click.

## Size Summary

| Asset Class | Count | Source Size | Output Size |
|---|---:|---:|---:|
| Optimized WebP Images | 170 | 34.34 MB | 8.31 MB |
| MP4 Videos (Copied) | 14 | 145.40 MB | 145.40 MB |
| **Total Published Media** | **184** | — | **153.71 MB** |
