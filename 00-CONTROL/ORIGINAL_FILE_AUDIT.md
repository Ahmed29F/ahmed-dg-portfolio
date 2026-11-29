# Ahmed DG — File Audit Report

## Scope
Audited:
1. Ahmed-DG-Product-Visuals(1).zip
2. ads(1).zip
3. portfolio-production.zip

The audit is based on actual extracted file contents, JSON parsing, file-path validation, archive integrity checks, media metadata, and duplicate hashing.

## 1) Product Visuals
- Actual files: 102
- Extracted size: 46.91 MB
- Projects: 5
  - SOLITH perfume
  - KOMA A1 headphones
  - VECTRA 09 sneaker
  - NURA skincare
  - VERNE watch
- Per-project structure: 19 files each
- Root/meta files: 7
- ASSET_MANIFEST entries: 77
- Broken catalog/manifest paths: 0
- Status: APPROVED FOR FINAL PORTFOLIO
- Important merge rule: this collection supersedes the old planned product-visual placeholders (pv-01..pv-06) inside portfolio-production metadata.

## 2) Advertising
- Actual files: 23
- Extracted size: 161.64 MB
- Video files: 14
- Still images: 9
- All videos are 1080x1920.
- Duration range: 7.50s to 30.00s
- Frame rates: 24, 30, or 60 fps.
- Folders with no standalone still image:
  - اعلان تصميم متجر
  - اعلان حساب انستا قديم
  - اعلان شات جي بي تي
- Dessert folder has two videos and no standalone still; a poster/thumbnail should be extracted from the selected final video.
- Status: APPROVED AS SOURCE COLLECTION, but needs curation + generated poster/thumbnail files before final site ingestion.

## 3) Portfolio Production
- Actual files: 419
- Extracted size: 78.47 MB
- Landing pages: 6 completed
  - lp-01 saudi-luxury-tailor
  - lp-02 premium-automotive-workshop
  - lp-03 luxury-arabic-fragrance-house
  - lp-04 specialty-coffee-brand
  - lp-05 interior-furniture-studio
  - lp-06 premium-technology-product
- Embedded final ZIP exports: 6
- Embedded ZIP corruption detected: 0
- Broken local refs in projects.json: 0
- Screenshot manifest captures: 69
  - PASS: 61
  - PARTIALLY_READY: 8
- E-commerce store presentation coverage:
  - TOP Store: 7 captures
  - Mukth Oud: 6 captures
  - Al-Siriya Automotive: 4 captures
  - Mazagg: audit-only maintenance captures; should NOT be displayed as a finished portfolio project until a valid live presentation exists.

## 4) Critical conflict found
portfolio-production/metadata/projects.json contains six obsolete/planned Product Visual records:
- pv-01 luxury-perfume
- pv-02 premium-watch
- pv-03 athletic-sneaker
- pv-04 premium-coffee-product
- pv-05 premium-headphones
- pv-06 premium-skincare

These entries have status `planned` and no assets.

They conflict with the separate, completed Ahmed-DG-Product-Visuals collection.

### Decision
DO NOT expose these old planned pv-01..pv-06 records to the final Antigravity workspace.
Replace them with the five completed Product Visual projects from Ahmed-DG-Product-Visuals.

## 5) Advertising placeholder conflict
portfolio-production contains:
- ad-01 advertising-project-01
- status: infrastructure_ready
- no media

This is infrastructure-only and is superseded by ads(1).zip.

### Decision
Do not keep ad-01 as a visible project record.
Build real advertising records from the 14 supplied videos.

## 6) Store status decisions
### Keep as portfolio-ready real project material
- Mukth Oud
- TOP Store
- Al-Siriya Automotive

### Archive / not featured
- Mazagg
Reason: capture is maintenance-state audit only and metadata status is `blocked`.

The three usable stores are marked `in_progress` because their scope fields are incomplete, not because the visual capture files are missing.

## 7) Duplicate-file findings
- 75 SHA-256 duplicate groups across all extracted data.
- 154 files participate in duplicate groups.
- No exact duplicate file was found across the three top-level archives.
- Most duplicates are intentional internal copies inside portfolio-production (project assets mirrored into optimized-assets/screenshots/design-system folders) or product thumbnail WebPs stored in both optimized/ and thumbnail/.
- These duplicates should NOT all be copied into the final Antigravity-readable site content tree.

## 8) Recommended final ingestion rules
### Antigravity should read
- One canonical project metadata file
- Final optimized WebP images
- Final videos
- Selected poster/thumbnail images
- Selected case studies / summaries
- Six final landing-page source directories only when needed for project detail/demo
- Three usable real-store presentation sets
- Five completed Product Visual projects
- Curated advertising projects

### Antigravity should NOT read by default
- old planned pv-01..pv-06 metadata
- advertising-project-01 infrastructure placeholder
- audit-captures/mazagg
- duplicated source/optimized copies when one canonical web asset exists
- QA screenshots not selected for display
- old planning state files as authoritative site content
- nested ZIP exports as content sources
- archive material unless explicitly requested

## 9) Final classification
### READY
- 6 Landing Pages
- 5 Product Visuals
- 3 Real Store presentation sets
- 14 Advertising videos as source media

### NEEDS PREPARATION BEFORE SITE
- Advertising: poster/thumbnail normalization and metadata
- Real stores: final curated project summaries/scope normalization
- Global single projects.json must be rebuilt to remove obsolete planned records and placeholder advertising record

### ARCHIVE / EXCLUDE FROM MAIN SITE
- Mazagg maintenance audit
- old product-visual plan entries
- ad-01 placeholder
- redundant internal copies
