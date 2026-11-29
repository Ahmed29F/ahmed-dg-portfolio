# RC1 REVIEW REPORT — AHMED DG PORTFOLIO

- **Frozen Timestamp:** 2026-11-29 14:04 UTC
- **Release Candidate:** `RC1` (`05-SITE/` + `.github/workflows/deploy.yml`)
- **Source Protection (`02-WORK/`):** Untouched (`41` / `41` `CANONICAL_CHECKSUMS.json` entries verified, `0` mismatches)

## 1. Automated Verification Results (Observed)

| Check | Status | Key Metrics |
|---|---|---|
| `npm.cmd run build` | `PASSED` | `60` static HTML pages + `sitemap.xml` built in `dist/` (`154.42 MB` total with MP4s) |
| `python scripts/validate-site.py` | `PASSED` | `66` HTML pages, `2097` refs checked, `0` errors |
| `node tests/browser-qa.mjs` | `PASSED` | `18` viewport×locale checks (`320px–1440px` AR/EN), `0` errors |
| `node tests/capture-rc1-evidence.mjs` | `PASSED` | `23` RC1 screenshots, `0` console/network errors, Advertising & Motion video click-mount verified |

## 2. GitHub Pages Deployment Artifact Boundary Audit

- **Status:** `PASSED`
- **Workflow Target (`.github/workflows/deploy.yml`):** Uploads ONLY `05-SITE/dist` (`workflowTargetsDistOnly: True`)
- **Files in `05-SITE/dist/`:** `354`
- **Boundary Leaks (source code, planning `.md` docs, `02-WORK/` raw assets, `00-CONTROL/`, `99-ARCHIVE/`, `.env`):** `0`

## 3. Canonical Checksum Coverage Gap

- `00-CONTROL/CANONICAL_CHECKSUMS.json` tracks `41` files (`14` control/data/content files + `27` `project.json` files inside `02-WORK/`).
- **`377` files** inside `02-WORK/` (canonical PNG/WebP renders, `14` MP4 videos, `design-system/`, `source-site/`, `README.md`) were NOT covered by `CANONICAL_CHECKSUMS.json`.
- Read-only SHA-256 hashes for all `377` uncovered canonical files are recorded in `05-SITE/UNCOVERED_SOURCE_CHECKSUMS.txt`.

## 4. Explicit Approvals Pending (`REQUIRES USER APPROVAL`)

1. **Contact Details (`03-CONTENT/contact.json`):** `status` is `pending-user-confirmation`; email and WhatsApp/social buttons remain safely disabled (`aria-disabled="true"`).
2. **Repository & Domain Configuration:** Final GitHub repository name, `SITE_URL`, `BASE_PATH`, and any custom domain (`CNAME`) await user confirmation; nothing has been pushed or published.
3. **Final Brand Logo (`01-BRAND/README.md`):** Pending final asset; interim `AHMED DG` wordmark + `AD` favicon are active.
4. **Store Scope Details (`st-01`, `st-02`):** `scope` in source metadata contained `PROJECT_INFO_REQUIRED`, replaced publicly with conservative live-capture wording.

## 5. Checks Performed vs. Tests NOT Performed & Remaining Limitations

- **Browser Checks Performed:** Local Chromium (`playwright-core`) across `9` viewports (`320×568`, `360×800`, `375×812`, `390×844`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1440×900`) in Arabic RTL and English LTR; mobile drawer open & `Escape` dismiss; language switch route preservation; Hero preview switcher; Work Index category filters (`27 / 6 / 3 / 5 / 8 / 5`); on-demand video mounting on `ad-perfume` and `motion-digital-identity`; `prefers-reduced-motion: reduce`.
- **Performance Metrics Actually Measured:** Build output sizes (`60` HTML = `683.0 KB`; CSS = `27,992 B`; JS = `6,539 B` / `2.14 KB` gzip; `170` WebPs = `8.31 MB`; `14` MP4s = `145.40 MB`; total `dist/` = `154.42 MB`), `0` homepage MP4 downloads, `0` broken images.
- **Tests NOT Performed:** Real-world Lighthouse / CrUX field Core Web Vitals (`LCP`, `CLS`, `INP` on throttled 4G mobile = `NOT MEASURED`), physical iOS Safari / Android Chrome device testing, NVDA / VoiceOver screen-reader audit, and live GitHub Pages deployment testing.
- **Note on Review Archive Size Optimization:** `AHMED-DG-RC1-REVIEW.zip` includes all `170` optimized WebP images (`8.31 MB`) and omits the `14` large MP4 binaries (`145.40 MB`, unchanged from `02-WORK/`), whose exact SHA-256 hashes are listed in `05-SITE/UNCOVERED_SOURCE_CHECKSUMS.txt` so reviewers can verify or copy them via `sync-portfolio.py`.
