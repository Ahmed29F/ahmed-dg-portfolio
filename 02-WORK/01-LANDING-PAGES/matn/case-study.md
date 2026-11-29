# Case Study (Level 3) — MATN (`مَتْن`) | Interior Architecture & Sculpted Objects

## Project
Landing Page 05 (`lp-05` — Interior Architecture & Bespoke Collectible Furniture Studio).

## Concept Project Label
**`CONCEPT PROJECT` (`مشروع تصوّري غير تجاري`)** — Built independently in architectural rhythm, palette polarity, typography, and tactile material interaction from Dar Al-Qiyas (`LP-01`), MIHWAR PERFORMANCE (`LP-02`), SUHAD (`LP-03`), WAQD (`LP-04`), and NABR M1 (`LP-06`). Zero fabricated awards, zero named real architects, and zero invented built commissions.

## Creative Direction
Eliminates boxed beige furniture cards and stock interior grids in favor of serene spatial volume and daylight clarity anchored in **Gallery Chalk (`#F4F3EF`)**, **Architectural Soft Gray (`#E6E5E0`)**, **Deep Olive-Slate (`#2C332B`)**, and **Smoked Walnut (`#3B2E26`)**.

## Material System
- Unified across all **11 curated visual plates**: pale honed porous travertine limestone, dark charcoal wire-brushed smoked European oak, heavy unbleached Belgian oatmeal linen, and thin brushed dark-steel shadow-gap reveals.
- **Emblem:** Rectangular architectural courtyard monogram created in Canva (`MAHcOE-Puhs`, `2048×2048`).
- **Editorial Suite:** `hero-interior.webp`, `material-stone-macro.webp`, `material-wood-macro.webp` (Canva `MAHcOd9D0zE`), `textile-linen-detail.webp`, `architectural-light-study.webp`, `wide-room-composition.webp`, `mobile-vertical-room.webp`, `signature-furniture-piece.webp`, `furniture-object-closeup.webp`, and `material-library-composition.webp`.

## Typography
- **Arabic (`RTL`):** `Noto Kufi Arabic` architectural display + `Tajawal` natural Saudi white prose (`humanizer-ar-sau`, `letter-spacing: 0`, `line-height: 1.72`).
- **English (`LTR`):** `Newsreader` refined monograph display + `Manrope` body copy.
- **Indices & Spatial Coordinates:** `IBM Plex Mono` isolated inside `.bidi-ltr` (`tabular-nums`).

## Motion
- **Primary Curve:** `--ease-spatial: cubic-bezier(0.2, 0.8, 0.2, 1)` on GPU `transform` and `opacity` only.
- **4-Phase Room Threshold Opening (`0.0–3.0s`):** Shadow scrim recedes -> subtle architectural lens settle (`scale 1.05 -> 1.0`) -> bottom-anchored headline & CTAs resolve cleanly (with full `prefers-reduced-motion` and `?capture=stitch` bypass).

## Signature Interaction
1. **Material Library Polarity Switch (`#act-materials`):** Switching `Honed Limestone` -> `Smoked Oak` -> `Raw Linen` dynamically transitions section background/foreground polarity (`#F4F3EF` <-> `#3B2E26` <-> `#E6E5E0`), macro craft plate, and joinery notes via click or RTL-aware arrow keys.
2. **Walkthrough Light Parallax (`#act-walkthrough`):** `requestAnimationFrame`-throttled opposite vertical depth shift (`±14px` desktop, `±8px` mobile).
3. **Collectible Monolith Piece Inspector (`#act-object`):** 3-view switcher (`01 Form` -> `02 Joinery` -> `03 Triad`) with desktop fine-pointer `perspective(1200px)` micro-tilt.

## Desktop
Validated cleanly at `1440×900` and `1024×768` (`0` console errors, `0` failed requests, header clearance `+11px+`, full-bleed threshold entry, and sharp multi-plane layout).

## Mobile
Validated at `768×1024`, `430×932`, `412×915`, `390×844`, and `375×812` (`0px` horizontal overflow, `<picture>` swapping `mobile-vertical-room.webp` `4:5` portrait crop above the fold, `44px+` touch controls, and trapped-focus accessible modal).

## Gallery
- Final captures stored cleanly in `screenshots/landing-pages/interior-furniture-studio/` (`hero-desktop.webp`, `fullpage-desktop.webp`, `detail-01-materials.webp`, `detail-02-walkthrough.webp`, `detail-03-object.webp`, `hero-mobile.webp`, `mobile-materials.webp`).
- Design system board: `design-systems/interior-design-system-board.html` + `design-systems/interior-design-system.webp`.

## Final Result
Passed live 7-viewport Chromium QA, `verify_ecd_build.py` (`0` errors), and Independent Creative Director Review, packaged in `exports/interior-furniture-studio.zip`.
