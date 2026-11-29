# QA REPORT — AHMED DG PORTFOLIO

## 1. Automated Validation Summary (`05-SITE/scripts/validate-site.py`)

- **Overall Status:** `PASSED` (`0` errors)
- **Canonical Checksums Verified (`00-CONTROL/CANONICAL_CHECKSUMS.json`):** `41 / 41` (`PASSED`)
- **Data Integrity:** `27 / 27` unique projects (`6` web, `3` stores, `5` product-visuals, `8` advertising, `5` motion); `8 / 8` featured IDs present in approved editorial order (`lp-05`, `lp-06`, `lp-03`, `watch-verne`, `perfume-solith`, `ad-perfume`, `ad-shemagh`, `st-02`); `0` excluded/archived IDs (`pv-01..06`, `ad-01`, `st-03`, Mazagg, Vigitex, `PROJECT_INFO_REQUIRED`).
- **Static Build Output (`dist/`):** `60` HTML pages, `1,724` internal references checked, `0` broken references.
- **Subpath Build Verification (`BASE_PATH=/ahmed-dg-portfolio/`):** `PASSED` (`0` errors via `validate-site.py`).
- **`e-c-d` Static Hygiene Audit (`05-SITE/src/`):**
  - Physical CSS leaks (`margin-left/right`, `padding-left/right`, `border-left/right`, `text-align: left/right`, `left/right`): **0** (`PASSED`)
  - Banned neon hexes: **0** (`PASSED`)
  - Hardcoded `.is-open` overlays in templates: **0** (`PASSED`)
  - `feTurbulence`, `transition: all`, `scroll-behavior: smooth`, `TODO/FIXME`, raw UI emojis, AI-slop copy clichés: **0** (`PASSED`)

## 2. Browser QA Interactions (`05-SITE/tests/browser-qa.mjs`)

- **Console / Page / Failed Request Errors Across All 18 Viewport×Locale Runs:** `0` (`PASSED`)
- **Broken Images (`naturalWidth === 0`):** `0` (`PASSED`)
- **Mobile Drawer:** Closed by default (`visibility: hidden`), opens on trigger (`opened: true`), closes on `Escape` (`closedOnEscape: true`) (`PASSED`)
- **Language Switch (`AR ↔ EN`):** Preserves equivalent route (`http://127.0.0.1:58811/en/`, `ok: true`) (`PASSED`)
- **Hero Live Preview Switcher:** Updates image, code (`02 / PREMIUM-TECHNOLOGY-PRODUCT`), link, and atmosphere tint (`PASSED`)
- **All Work Category Filters:** `All = 27`, `Web = 6`, `Stores = 3`, `Product Visuals = 5`, `Advertising = 8`, `Motion = 5` (`PASSED`)
- **On-Demand Video Playback (`ad-perfume`):** `0` `<video>` elements before click; `1` `<video>` element mounted and played after click (`PASSED`)
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `0` hidden `[data-reveal]` sections (`PASSED`)

## 3. Candid 15-Axis Visual Design Review (Based on Rendered Screenshots)

| # | Axis | Score | Observed Evidence & Notes |
|---:|---|---:|---|
| 1 | First Impression | 9.0/10 | Immediate 0.0s readable obsidian gallery stage with `MATN` Result-First preview directly above the fold on desktop and mobile. |
| 2 | Originality | 8.7/10 | Bespoke architectural exhibition framing (`1px` hairlines, `.bidi-ltr` monospace telemetry, Result-First switcher) without generic template cards or neon gradients. |
| 3 | Branding (`AHMED DG`) | 8.8/10 | Clean typographic `AHMED DG` wordmark + burnished brass dot; rejected glass logo avoided; final brand logo stays honestly pending. |
| 4 | Typography | 9.0/10 | `Readex Pro` + `IBM Plex Sans Arabic` in RTL and `Instrument Serif` italic + `Plus Jakarta Sans` in LTR render crisply after fixing Arabic eyebrow bidi split. |
| 5 | Art Direction | 9.0/10 | Matte obsidian (`#090A0D` / `#121419`) honors both bright (`MIHWAR`) and dark (`VERNE`) canonical works without visual clash. |
| 6 | Composition | 8.8/10 | Asymmetric 12-column Selected Work spreads break monotony across all 8 featured works. |
| 7 | Motion | 8.6/10 | `< 300ms` Emil Kowalski ease-out physics, top scroll hairline, and desktop-only pointer shelf light; verified reduced-motion fallback. |
| 8 | Work Presentation | 9.0/10 | All 27 canonical works accessible via Work Index and pre-rendered case-study pages with `< Prev / Next >` pagination. |
| 9 | Project Differentiation | 8.9/10 | Browser frames for Web/Stores, studio plinth proportions for Product Visuals, and 9:16 portrait cinema frames for Advertising/Motion. |
| 10 | Navigation | 9.2/10 | Clear 3-link header + `AR/EN` switch + `← All Work` + `01 / 27` counter; zero dead buttons (`contact` placeholders honestly disabled). |
| 11 | Mobile Quality | 9.1/10 | Verified across `320px–430px` in AR/EN after fixing mobile header CTA cascade; clean single-row `64px` header and zero overflow. |
| 12 | Accessibility | 8.6/10 | Semantic landmarks, skip link, keyboard-operable filters, `Escape` drawer dismiss, verified AA/AAA contrast tokens. Full screen-reader audit: `NOT MEASURED`. |
| 13 | Performance | 9.0/10 | Static SSG, `6.54 KB` client JS (`2.14 KB` gzip), `27.99 KB` CSS, `8.31 MB` optimized WebPs, zero homepage MP4 downloads. Field CWV: `NOT MEASURED`. |
| 14 | Commercial Appeal | 8.7/10 | Visitors grasp services, flagship work, and 5 disciplines well within 3 minutes; final commercial launch awaits approved contact endpoints. |
| 15 | Overall Impact | 8.9/10 | Disciplined, authentic portfolio honoring 100% of canonical workspace assets. |

## 4. Machine-Readable Summary

```json
{
  "validation": "PASSED",
  "browserQA": "PASSED",
  "viewportsTested": 18,
  "consoleErrors": 0,
  "horizontalOverflow": 0,
  "brokenImages": 0,
  "requiresUserApproval": [
    "03-CONTENT/contact.json (official email, WhatsApp, socials)",
    "01-BRAND/README.md (final production logo)",
    "GitHub repository push & GitHub Pages activation"
  ]
}
```
