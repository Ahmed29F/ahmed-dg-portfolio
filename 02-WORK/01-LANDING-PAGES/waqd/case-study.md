# Case Study (Level 3) — WAQD (`وَقْد`) | Specialty Coffee Roastery

- **Project:** Landing Page 04 (`lp-04` — Specialty Coffee Roastery)
- **Classification:** `CONCEPT PROJECT` (`مشروع تصوّري غير تجاري`)
- **Brand Concept:** **`وَقْد` / `WAQD`** — built completely independent in palette, typography, spatial architecture, and motion rhythm from **Dar Al-Qiyas (`LP-01`)**, **MIHWAR PERFORMANCE (`LP-02`)**, and **SUHAD (`LP-03`)**.

## Creative Direction
Replaces generic beige-on-brown coffee shop websites and stock-photo grids with a tactile heat-and-viscosity system anchored between **Deep Green-Bean Forest (`#172A24`)**, **Roast Charcoal (`#191412`)**, **Warm Stone White (`#F7F5F0`)**, and **Copper Ember (`#C45C26`)**.

## Material System & Visual Assets
- Unified photographic craft built around ONE recurring handleless dark charcoal stoneware cup with a raw terracotta foot ring, brushed steel naked portafilter, cooling trays, unbleached paper filters, and honed pale limestone.
- Brand emblem (`canva-waqd-mark`, Canva ID `MAHcN-D5nS4`) created cleanly via Canva Magic Media and exported from Canva (`2048×2048`); after verified Canva AI credit cooldown triggered on follow-up calls, the 9 unified studio photographic scenes were produced via the `image-generator` fallback and inspected pixel-by-pixel via `read_file`.

## Typography
- **Arabic (`RTL`):** `Readex Pro` display headlines + `IBM Plex Sans Arabic` body prose authored in natural Saudi White Arabic (`humanizer-ar-sau`) with `text-wrap: balance`.
- **English (`LTR`):** `Fraunces` sculpted serif headings + `Plus Jakarta Sans` UI copy.
- **Metrics:** `Space Mono` with `tabular-nums` inside `.bidi-ltr`.

## Motion System & Signature Interactions
- **Thermal Easing:** `cubic-bezier(0.32, 0.72, 0, 1)` across GPU `transform` and `opacity`.
- **4-Phase Opening (`0.0–2.8s`):** Steam veil clears -> copper extraction line drops -> display headline resolves -> tamper-press CTA and telemetry enter.
- **Signature Interaction 1 — Roast Curve Chamber:** Interactive stage switcher (`01 GREEN` -> `02 YELLOWING` -> `03 FIRST CRACK` -> `04 DEVELOPMENT`) driving dynamic color polarity (`#172A24` -> `#191412`), animated SVG Bezier curve + heat dot, concept temperature readouts, and bean macro imagery.
- **Signature Interaction 2 — Extraction Conduit & Brew Calibration:** Scroll-linked inline extraction hairline + `Espresso` / `V60 Filter` / `Cold Steep` switcher dynamically redrawing viscosity curves and body/clarity/sweetness gauges.

## Provenance & Epistemic Hygiene
Zero invented coffee farms, zero country sourcing claims presented as live supply, zero harvest dates, zero SCA scores, and zero commercial roasteries. Every blend (`WAQD 01–03`), roast target, and tasting note is explicitly labeled as conceptual demo data.

## Deliverables Summary
- Live Experience: `projects/landing-pages/specialty-coffee-brand/index.html`
- Planning & Contracts: `CREATIVE_CONCEPT.md`, `MOTION_DIRECTION.md`, `DESIGN.md`, `SKILL_TRACE.md`
- Design Board & Captures: `design-systems/coffee-design-system-board.html`, `screenshots/landing-pages/specialty-coffee-brand/*`, `optimized-assets/landing-pages/specialty-coffee-brand/*`
- Export Package: `exports/specialty-coffee-brand.zip`
