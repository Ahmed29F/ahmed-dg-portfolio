# CONTENT AUDIT — AHMED DG PORTFOLIO

- **Generated:** 2026-11-29 08:14 UTC
- **Authoritative Sources:** `04-DATA/projects.json`, `04-DATA/featured-work.json`, `04-DATA/categories.json`, `04-DATA/media-manifest.json`, `03-CONTENT/*.json`, and `02-WORK/*/project.json`.
- **Canonical Project Count:** **27 / 27** (0 duplicates, 0 excluded IDs).

## Verified Category Counts

| Category ID | Expected | Verified | Status |
|---|---:|---:|---|
| `web` | 6 | 6 | PASSED |
| `stores` | 3 | 3 | PASSED |
| `product-visuals` | 5 | 5 | PASSED |
| `advertising` | 8 | 8 | PASSED |
| `motion` | 5 | 5 | PASSED |
| **Total** | **27** | **27** | **PASSED** |

## Featured Work Order (`04-DATA/featured-work.json`)

1. `lp-05`
2. `lp-06`
3. `lp-03`
4. `watch-verne`
5. `perfume-solith`
6. `ad-perfume`
7. `ad-shemagh`
8. `st-02`

## Exclusion Verification

- `pv-01` through `pv-06`: **Excluded (0 present)**
- `ad-01`: **Excluded (0 present)**
- `st-03` (Mazagg): **Excluded (0 present)**
- `99-ARCHIVE/*` & rejected glass DG logo: **Excluded (0 present)**
- Former store references: **Excluded (0 present)**

## Schema Differences & Normalization Decisions

1. **Nested vs. Flat Bilingual Keys:** `web` and `stores` use `title.{ar,en}` and `summary.{ar,en}`; `product-visuals` use `title_ar`/`title_en` and `shortDescription_ar`/`shortDescription_en`; `advertising` and `motion` use `title.{ar,en}` with `videoMeta` and `videos[]` without `summary` fields. All 27 records were normalized into `05-SITE/src/data/normalized-projects.json`.
2. **Stale Path Rejection:** Inherited `./optimized-assets/...`, `./design-systems/...`, and `./projects/...` relative strings in `lp-01..lp-06` and `st-01..st-04` were bypassed; verified physical files inside each project's `canonicalPath` under `02-WORK/` were resolved instead.
3. **Truthful Classification:** `st-01`, `st-02`, and `st-04` carry `isConcept: false` (`Real Store` / `متجر حقيقي`); the remaining 24 projects carry `isConcept: true` (`Concept Project` / `مشروع تصوّري`).
4. **Placeholder Scrubbing:** Internal `PROJECT_INFO_REQUIRED` strings in `st-01` and `st-02` `scope` fields were replaced with conservative storefront-only framing so no internal placeholder leaks into built HTML.

### Per-Project Normalization Log

- `lp-01` (`web`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/01-LANDING-PAGES/dar-al-qiyas`).
- `lp-02` (`web`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/01-LANDING-PAGES/mihwar-performance`).
- `lp-03` (`web`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/01-LANDING-PAGES/suhad`).
- `lp-04` (`web`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/01-LANDING-PAGES/waqd`).
- `lp-05` (`web`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/01-LANDING-PAGES/matn`).
- `lp-06` (`web`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/01-LANDING-PAGES/nabr-m1`).
- `st-01` (`stores`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/02-REAL-STORES/mukth-oud`).
- `st-02` (`stores`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/02-REAL-STORES/top-store`).
- `st-04` (`stores`): nested rich schema (`title.{ar,en}`, `summary.{ar,en}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `02-WORK/02-REAL-STORES/al-siriya-automotive`).
- `perfume-solith` (`product-visuals`): flat bilingual schema (`title_ar`/`title_en`, `shortDescription_ar`/`shortDescription_en`, `sourceType: concept-project`).
- `headphones-koma-a1` (`product-visuals`): flat bilingual schema (`title_ar`/`title_en`, `shortDescription_ar`/`shortDescription_en`, `sourceType: concept-project`).
- `sneaker-vectra-09` (`product-visuals`): flat bilingual schema (`title_ar`/`title_en`, `shortDescription_ar`/`shortDescription_en`, `sourceType: concept-project`).
- `skincare-nura` (`product-visuals`): flat bilingual schema (`title_ar`/`title_en`, `shortDescription_ar`/`shortDescription_en`, `sourceType: concept-project`).
- `watch-verne` (`product-visuals`): flat bilingual schema (`title_ar`/`title_en`, `shortDescription_ar`/`shortDescription_en`, `sourceType: concept-project`).
- `ad-perfume` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-watch` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-headphones` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-shemagh` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-burger` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-sneaker` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-skincare` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `ad-dessert-cup` (`advertising`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `motion-instagram-social` (`motion`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `motion-digital-identity` (`motion`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `motion-furniture-moving` (`motion`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `motion-salla-store` (`motion`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).
- `motion-chatgpt-plus` (`motion`): video-reel schema (`title.{ar,en}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).

## Unresolved Factual Gaps (`REQUIRES USER APPROVAL`)

- `st-01` (Mukth Oud): `scope` was `PROJECT_INFO_REQUIRED` in source metadata; conservative storefront-only framing applied.
- `st-02` (TOP Store): `scope` was `PROJECT_INFO_REQUIRED` in source metadata; conservative storefront-only framing applied.
- `03-CONTENT/contact.json`: `status` is `pending-user-confirmation`; no verified email, phone, or social links exist yet (`REQUIRES USER APPROVAL`).
- `01-BRAND/README.md`: Final logo asset is `pending`; interim architectural wordmark `AHMED DG` used.
