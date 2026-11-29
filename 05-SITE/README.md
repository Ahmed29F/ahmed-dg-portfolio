# AHMED DG — PORTFOLIO WEBSITE (`05-SITE`)

Static, bilingual (`AR` RTL / `EN` LTR) Astro portfolio built exclusively from verified workspace metadata (`../04-DATA/`, `../03-CONTENT/`, and `../02-WORK/`).

## Scripts

- `npm.cmd run sync` — Normalizes all 27 canonical projects and generates optimized WebP derivatives into `public/media/`.
- `npm.cmd run build` — Generates the static production output in `dist/`.
- `npm.cmd run preview` — Previews the built static site locally.
- `npm.cmd run validate` — Runs data integrity, `02-WORK/` SHA-256 checksum checks, built link verification, and `e-c-d` static hygiene checks.
- `npm.cmd run qa:browser` — Runs Chromium multi-viewport QA across 9 viewports in Arabic and English.
