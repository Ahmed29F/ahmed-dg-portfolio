# Level 3 Full Case Study — Dar Al-Qiyas (`دار القياس`) V2

> **Classification:** `CONCEPT PROJECT` (Non-commercial portfolio benchmark)  
> **Category:** `WEB` — Landing Page 01 (Version 2 Portfolio Standard)  
> **Status:** `PASS` (`verify_ecd_build.py`: 0 errors | Multi-viewport Chromium + Motion QA + Independent Review: PASS)

---

## 1. Project Context & Concept (AR / EN)

### العربية
- **السياق:** مشروع مفاهيمي يضع معيار الجودة الحركية والبصرية لمكتبة الأعمال في قطاع الخياطة الرجالية السعودية الفاخرة، بعيداً عن قوالب المتاجر الجاهزة أو بطاقات SaaS النمطية.
- **الفكرة:** تحويل تجربة التفصيل داخل مشغل خاص بالرياض إلى رحلة بصرية متفاعلة تبدأ من طاولة القص الخشبية ذات العمق متعدد الطبقات، ثم مفتش الأقمشة بإضاءة الطاولة الموجهة، ثم خط تفصيل من ٥ مراحل مرتبط بالتمرير، فالمجلس النجدي ذي العمق المتداخل، وصولاً إلى حجز جلسة قياس منفردة.

### English (US Studio Copy)
- **Context:** A flagship concept benchmark defining the kinetic, material, and engineering standard for the Saudi bespoke menswear sector—explicitly avoiding e-commerce templates and dark SaaS card grids.
- **Concept:** Translates a private Riyadh tailoring house into five choreographed chapters: a multi-depth cutting bench hero with curtain-mask typography, an optical-lamp cloth archive inspector, a scroll-scrubbed 5-stage commission workbench, a layered Najdi limestone salon, and an interactive appointment prototype.

---

## 2. Creative Direction, Motion & Visual System

- **Spatial World Metaphor:** *The Obsidian Cutting Room & Limestone Fitting Alcove.*
- **Color Palette (`Obsidian Wool × Warm Atelier Brass` + Dynamic Cloth Shift):**
  - Canvas: `#0E0D0B` (Matte obsidian wool)
  - Surface / Shifts: `#161411` (Merino Walnut) -> `#141416` (Ceremonial Slate) -> `#1C1813` (Cotton-Silk Warmth)
  - Elevated: `#1E1B16` (Honed basalt)
  - Primary Ink: `#F4EFE6` (Raw ivory linen)
  - Directional Light Accent: `#C8A26A` (Warm tungsten & brushed brass) / `#B88E56` / `#DEC18F`
- **Typography:**
  - **Arabic (`dir="rtl"`):** `Amiri` display serif paired with `IBM Plex Sans Arabic` (`line-height: 1.72`, `letter-spacing: 0`) and `JetBrains Mono` in `.bidi-ltr` for technical indices.
  - **English (`dir="ltr"`):** `Cormorant Garamond` (Roman + Italic) paired with `Plus Jakarta Sans` and `JetBrains Mono`.
- **Signature Interactions & Motion Architecture (`MOTION_DIRECTION.md`):**
  - Curtain `clip-path` headline reveals + 3-layer overscanned pointer parallax + magnetic CTAs (`[data-magnetic]`) + desktop vertical chapter rail (`01 / 05`).
  - Optical atelier lamp glow (`--glow-x`, `--glow-y`) + spatial `clip-path` textile wipe (`#act-archive`).
  - `260vh` sticky scroll-scrubbed 5-stage commission workbench (`#act-craft`, damped `rAF` `--p-smooth`, `lerp = 0.32`).
  - Opposing Z-depth parallax in `#act-lounge` and full `@media (prefers-reduced-motion: reduce)` degradation.
- **Image & Material Direction:** Seven cohesive studio plates (including dedicated macro photography for all three cloths: Super 160s Merino, 310 GSM Ceremonial Charcoal Serge, and Giza Cotton-Silk) + exported Canva brand crest.

---

## 3. Desktop & Mobile Experience

- **Desktop (`1440×900` / `1024×768`):** Multi-depth hero, interactive 3-cloth optical inspector (`FAB-01`..`FAB-03`), `260vh` sticky 5-stage tailoring sequence (`01`–`05`) with hairline spec ledger, overlapping salon + silhouette plinth, and accessible centered modal.
- **Mobile (`375px` / `390px` / `412px` / `430px`):** Single-row `64px` header with off-canvas drawer (4-way dismiss), sticky workbench cleanly released to vertical touch-first stage selector (`#act-craft`), stacked salon layers (`#act-lounge`), `>= 44×44px` touch targets, `16px` inputs, and `0px` horizontal overflow.

---

## 4. Key Screens & Deliverables

- Live Prototype: `projects/landing-pages/saudi-luxury-tailor/index.html` (HTTP & `file://` safe)
- Governance & Contracts: `DESIGN.md`, `CREATIVE_CONCEPT.md`, `MOTION_DIRECTION.md`, `SKILL_TRACE.md`
- Design System Board: `design-systems/saudi-luxury-tailor-board.html` + `design-systems/tailor-design-system.webp`
- Verified Optimized Captures (`optimized-assets/landing-pages/saudi-luxury-tailor/`): `hero-desktop.webp`, `hero-mobile.webp`, `mobile-craft.webp`, `fullpage-desktop.webp`, `detail-01.webp`, `detail-02.webp`, `detail-03.webp`, `detail-04.webp`, `design-system.webp`
- Export Bundle: `exports/saudi-luxury-tailor.zip`

---

## 5. QA Audit Summary

- **`verify_ecd_build.py`:** **PASS (0 errors)**
- **Runtime & Motion QA:** `0` console errors, `0` failed requests, verified `--p` / `--p-smooth` scroll scrubbing across all 5 stages, verified `FAB-01..03` cloth wipes + atmosphere shift, verified `AR <-> EN` round-trip & ARIA parity, verified modal validation & confirmation, and verified zero overflow across `375px–1440px`.
