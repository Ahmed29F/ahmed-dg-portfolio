# Design Specification — WAQD (`وَقْد`) | Landing Page 04 (Level 3 Concept Spec)

> **7-Part Master Directing Brain (`CREATIVE_CONCEPT` + `COLOR WORLD` + `TYPOGRAPHY` + `TIERS` + `FLOW` + `JSON` + `MOBILE`)**

---

## 1. Spatial World Metaphor
**A Contemporary Roastery Bar & Drum Profile Chamber:** Visitors step directly up to the matte espresso pour, descend into the drum roast transformation (`GREEN BEAN -> FIRST CRACK -> DEVELOPMENT`), calibrate their extraction flow (`Espresso / V60 / Cold Steep`), examine brushed steel and raw stoneware materiality, and pause at a sunlit Tasting Bar invitation.

## 2. Material & Light Color World (Zero Beige-on-Brown Cliché)

| Token Name | Hex / Value | Material Meaning & Role | Contrast Safety |
| :--- | :--- | :--- | :--- |
| `--stone-warm` | `#F7F5F0` | Honed Warm Stone White primary light canvas (Act 3 & 4) | Paired with `#191412` (`15.6:1`) |
| `--paper-raw` | `#EFECE4` | Unbleached filter paper surface card / inset container | Paired with `#191412` (`14.4:1`) |
| `--forest-green` | `#172A24` | Raw green bean botanical depth (Roast Stage 01 & accents) | Paired with `#F7F5F0` (`13.8:1`) |
| `--charcoal-roast` | `#191412` | Deep espresso / carbon stoneware dark canvas (Act 1 & Act 5) | Paired with `#F7F5F0` (`15.6:1`) |
| `--copper-ember` | `#A74818` | Radiant roaster ember & copper gooseneck primary accent | `4.99:1` with `#F7F5F0` / `5.15:1` on `#F7F5F0` / `4.76:1` on `#EFECE4` |
| `--crema-gold` | `#D98A3C` | Freshly pulled crema extraction highlights & SVG curve stroke | Used on `#191412` dark panels (`6.9:1`) |
| `--steel-brushed` | `#8D9396` | Naked portafilter / cooling tray industrial neutral metadata | Paired subtly with dark/light UI tags |
| `--ink-espresso` | `#191412` | Primary dark typography ink on stone/paper | `15.6:1` AAA |
| `--ink-muted` | `#574E49` | Secondary readable stone ink on `#F7F5F0` / `#EFECE4` | `7.1:1` AAA |

*(Roast Stage Dynamic Polarity inside `#act-roast`: `green: #172A24`, `yellowing: #242921`, `first-crack: #2B1D16`, `development: #191412`.)*

## 3. Editorial Typography Matrix (Distinct from LP-01 / LP-02 / LP-03)

- **Arabic Mode (`dir="rtl"`, `lang="ar"`):**
  - Display: `"Readex Pro", "IBM Plex Sans Arabic", sans-serif` (sculpted modern warmth, zero retrospective decorative swirls, `text-wrap: balance`)
  - Body: `"IBM Plex Sans Arabic", sans-serif` (`letter-spacing: 0`, `line-height: 1.72`, `font-size >= 16px`)
- **English Mode (`dir="ltr"`, `lang="en"`):**
  - Display: `"Fraunces", "Plus Jakarta Sans", serif` (tactile organic serif curves echoing coffee beans & ceramics)
  - Body: `"Plus Jakarta Sans", sans-serif` (`line-height: 1.62`)
- **Numeric & Roasting/Brew Metadata:** `"Space Mono", monospace` inside `.bidi-ltr` (`direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums;`) — keeping timestamps, heat curves, and brew ratios crisp in both RTL and LTR.

## 4. Per-Section Rendering Tiers
- **Tier 0 (CSS GPU + Pure Logical Layout):** Structural alternation between charcoal espresso `#191412` and honed stone `#F7F5F0`, zero resting card shadows, `1px` hairlines (`rgba(25, 20, 18, 0.14)` / `rgba(247, 245, 240, 0.16)`).
- **Tier 1 (rAF Scroll + Reactive SVG):** Scroll-linked Extraction Conduit hairline, interactive Roast Curve SVG (`viewBox="0 0 480 240"`), interactive Brew Flow SVG, interactive 3 release accord meters, and pointer/scroll ember glow (`transform` + `opacity` only — zero unnecessary WebGL).

## 5. Single-Source JSON & Zero Fake Claims Guardrail
- All dynamic copy and roast/brew specs originate cleanly from `data/catalog.json` (mirrored safely in `app.js` for `file://` direct viewing).
- Every release (`WAQD 01 — Espresso Roast`, `WAQD 02 — Filter Roast`, `WAQD 03 — Seasonal Concept`), roast temperature window, extraction ratio, and tasting note (`cocoa`, `dried cherry`, `toasted almond`, `citrus peel`) is explicitly designated **Conceptual Demo Data (`مفاهيم تحميص وتذوق تصوّرية`)** — zero invented coffee farms, zero fake country origin promises presented as real sourcing, zero harvest dates, zero SCA scores, and zero commercial roaster brands.
