# AHMED DG V4 — Design System & Creative Direction

## Selected Direction: Treatment A (Warm Paper Editorial)

After comparing two static comps built with the identical real project asset (`luxury-arabic-fragrance-house/hero.webp`) and exact Arabic buyer seed copy at `390x844` and `1440x900`:

- **Treatment A — Warm Paper Editorial (Selected):**
  - Palette: `--bg-paper: #F8F7F4`, `--bg-surface: #FFFFFF`, `--ink: #191A18`, `--ink-quiet: #50534F`, `--line: #D7D7CF`, `--accent-ink: #173A56`.
  - Contrast: Ink on paper `#191A18` on `#F8F7F4` > 16:1; quiet text `#50534F` on `#F8F7F4` > 7.2:1; CTA `#F8F7F4` on `#173A56` > 10.5:1 (all exceed WCAG 2.2 AA/AAA).
  - Measured comps: `comp-a-390.png` (`overflow=0, h1Top=88, imgBottom=597`), `comp-a-1440.png` (`overflow=0, h1Top=211, imgBottom=560`).
  - Flaw found in initial Comp A: Caption slightly close to bottom border; fix: add `padding-inline: 8px; padding-block: 10px 6px;` and keep figure crisp without nested boxes.
- **Treatment B — Graphite Studio (Rejected for Public Default):**
  - Measured comps: `comp-b-390.png` (`overflow=0, h1Top=88, imgBottom=551`), `comp-b-1440.png` (`overflow=0, h1Top=88, imgBottom=830`).
  - Reason rejected: Dark ground competes with luxury warm-toned client photography and pushes desktop image tight to fold (`imgBottom=830`); baseline site also suffered from aurora orbs and 32 small-text warnings.

## Typography Scale (WCAG & Mobile Readability)

- **Arabic Family:** `IBM Plex Sans Arabic`, system fallbacks (`Segoe UI`, `Tahoma`, sans-serif). Line-height: `1.75` for body, `1.20` for headings. Zero forced Arabic letter-spacing or fake italic.
- **English Family:** `Plus Jakarta Sans`, system sans fallbacks. Line-height: `1.55` for body, `1.12` for headings.
- **Strict Minimum Sizes (fixes all 32 baseline small-text warnings):**
  - Body copy: `17px–19px` (`clamp(1.0625rem, 1rem + 0.15vw, 1.1875rem)`)
  - Functional labels, nav links, buttons, badges: **>= `16px`** (`1rem`)
  - Utility captions & meta notes: **>= `14px`** (`0.875rem`)
  - Hero H1: `clamp(2.125rem, 5vw, 3.75rem)` (`34px` mobile, up to `60px` desktop)
- **Layout Rules:** Logical CSS properties (`margin-inline`, `padding-inline`, `border-start`), safe-area insets, fluid spacing, comfortable measure (`<= 62ch`), full reflow at `320px` and `200%` zoom.

## First-Screen Composition (AR & EN Separate)

- Header height: `60px`, wordmark `AHMED DG`, concise navigation, language switch (`EN` / `عربي` — **never country flags**), accessible mobile menu.
- **Arabic First Screen:** Natural Gulf/Saudi lead `"عندك متجر سلة وتبي ترتّب واجهته؟"` + primary in-flow WhatsApp CTA `"أرسل رابط متجري لأحمد"` (URL optional, prefilled draft) + plain work link `"شاهد نماذج العمل"` + sharp real hero visual visible above fold.
- **English First Screen:** Native English lead `"A storefront that works in Arabic and English."` + primary CTA `"Discuss my storefront"` + direct email alternative (`ahmed.fathi.smaili2009@gmail.com`) beside WhatsApp + sharp real hero visual.

## Explicit Rejects (Removed from Baseline)

- Aurora/floating background orbs (`cosmos-aurora-bg`) and competing dark glass-over-glass layers.
- Decorative live LED dots (`hero-live-dot`) and fake online indicators.
- Debug footers (`27 CANONICAL WORKS · STATIC SSG`) and future founding dates (`2027+`).
- Rainbow/gradient text, pill swarms, invented stats, fake urgency, scroll hijacking, or hidden hover-only content.
- WhatsApp links without non-empty prefilled context drafts.
- Country flags used as language labels.
