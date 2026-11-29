# MOBILE QA REPORT — AHMED DG PORTFOLIO

- **Test Runner:** `05-SITE/tests/browser-qa.mjs` (Chromium via `playwright-core`)
- **Primary Mobile Target:** `390×844` (plus `320×568`, `360×800`, `375×812`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1440×900`)
- **Languages Tested:** Arabic (`RTL`, `/ar/`) and English (`LTR`, `/en/`)

## 1. Multi-Viewport Matrix (All 18 Runs PASSED)

| Viewport | Locale | ScrollWidth / ClientWidth | Overflow | Header Height | Drawer Closed by Default | Broken Images | Console / Network Errors | Status |
|---|---|---:|---|---:|---|---:|---:|---|
| `320×568` | AR | `320 / 320` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `320×568` | EN | `320 / 320` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `360×800` | AR | `360 / 360` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `360×800` | EN | `360 / 360` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `375×812` | AR | `375 / 375` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `375×812` | EN | `375 / 375` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `390×844` | AR | `390 / 390` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `390×844` | EN | `390 / 390` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `412×915` | AR | `412 / 412` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `412×915` | EN | `412 / 412` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `430×932` | AR | `430 / 430` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `430×932` | EN | `430 / 430` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `768×1024` | AR | `768 / 768` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `768×1024` | EN | `768 / 768` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `1024×768` | AR | `1024 / 1024` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `1024×768` | EN | `1024 / 1024` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `1440×900` | AR | `1440 / 1440` | `false` | `64px` | `true` | `0` | `0` | PASSED |
| `1440×900` | EN | `1440 / 1440` | `false` | `64px` | `true` | `0` | `0` | PASSED |

## 2. Mobile Visual Polish Applied During QA

- Fixed CSS cascade where `.btn-primary` overrode `.header-cta { display: none; }` below `901px`, restoring a spacious 3-item mobile header (`AHMED DG` + `AR/EN` toggle + `44×44px` menu button).
- Split `.bidi-ltr` strictly onto numeric index tokens (`01 //`, `02 //`, `08 / 27`) so Arabic eyebrow headings render naturally in `Readex Pro` without RTL word reversal.

## 3. Captured Mobile & Desktop Evidence (`05-SITE/qa-screenshots/`)

- `qa-screenshots/ar-mobile-home.png` (Arabic mobile hero + Result-First stage)
- `qa-screenshots/en-mobile-home.png` (English mobile hero + `Instrument Serif` editorial accent)
- `qa-screenshots/ar-mobile-menu.png` (Open mobile drawer + 4-way dismiss)
- `qa-screenshots/ar-mobile-selected.png` (Selected Work mobile spreads)
- `qa-screenshots/ar-mobile-categories.png` (5-World category rows with inline thumbnails)
- `qa-screenshots/ar-mobile-ad-detail.png` (9:16 portrait Advertising poster + on-demand Play trigger)
- `qa-screenshots/en-mobile-pv-detail.png` (VERNE Product Visuals case study)
- `qa-screenshots/ar-mobile-contact.png` (Contact CTA & footer)
- `qa-screenshots/ar-desktop-home.png` (1440×900 Arabic home)
- `qa-screenshots/en-desktop-home.png` (1440×900 English home)
- `qa-screenshots/en-desktop-work.png` (1440×900 All 27 Works + active filter state)
