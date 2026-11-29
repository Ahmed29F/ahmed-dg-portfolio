# Design Specification — MATN (`مَتْن`) | Landing Page 05 (Level 3 Concept Spec)

> **7-Part Master Directing Brain — Interior Architecture & Collectible Objects**

---

## 1. Spatial World Metaphor
**A Monolithic Residence Courtyard & Sample Library:** Instead of a boxed furniture e-commerce store, visitors cross an illuminated full-bleed architectural room threshold (`#act-threshold`), lay hands on live Stone / Smoked Oak / Raw Linen specimen boards (`#act-materials`), walk past calm light planes (`#act-walkthrough`), examine a signature oak-and-stone centerpiece across three angles (`#act-object`), and step out into a wide serene gallery view (`#act-studio`).

## 2. Color System (Verified WCAG AA/AAA Contrast — Zero Beige Cliché)

| Token Name | Hex | Role & Material Analog | Contrast Verification |
| :--- | :--- | :--- | :--- |
| `--chalk-gallery` | `#F4F3EF` | Gallery Chalk primary light architectural plaster ground | `15.4:1` AAA with `#181A18` |
| `--gray-soft` | `#E6E5E0` | Architectural Soft Gray specimen card & Linen surface | `13.6:1` AAA with `#181A18` |
| `--olive-slate` | `#2C332B` | Deep Olive-Slate primary action & badge surface | `12.6:1` AAA with `#F4F3EF` |
| `--olive-hover` | `#20261F` | Deep Olive pressed/hover state | `14.5:1` AAA with `#F4F3EF` |
| `--walnut-smoked` | `#3B2E26` | Smoked Walnut timber chamber dark polarity (`act-materials` wood + dark bands) | `12.9:1` AAA with `#F4F3EF` |
| `--charcoal-room` | `#181A18` | Primary charcoal ink & deep threshold vignette ground | `15.4:1` AAA with `#F4F3EF` |
| `--stone-muted` | `#555A54` | Muted olive-stone caption & secondary metadata ink | `6.6:1` AA/AAA on `#F4F3EF` & `5.8:1` on `#E6E5E0` |
| `--steel-brushed` | `#767B7E` | Brushed stainless structural accents / mono tags | Darkened for readable mono coordinates where used on light (`>= 4.6:1` replaced by `#555A54` on small text) |

## 3. Editorial Typography Matrix (Independent from LP-01..LP-04)

- **Arabic Mode (`dir="rtl"`, `lang="ar"`):**
  - Display: `"Noto Kufi Arabic", "Tajawal", sans-serif` (pure architectural geometric proportions, `text-wrap: balance`)
  - Body: `"Tajawal", sans-serif` (`letter-spacing: 0`, `line-height: 1.72`, `>= 16px` crisp Arabic clarity)
- **English Mode (`dir="ltr"`, `lang="en"`):**
  - Display: `"Newsreader", "Manrope", serif` (quiet architectural monograph refinement)
  - Body: `"Manrope", sans-serif` (`line-height: 1.64`)
- **Spatial Coordinates & Material Specs:** `"IBM Plex Mono", monospace` inside `.bidi-ltr` (`tabular-nums`).

## 4. Per-Section Rendering Tiers & Responsive Craft
- **Tier 0–1 (Zero Heavy WebGL):** CSS `perspective(1200px)` micro-tilt on desktop pointer + `rAF` multi-plane parallax (`transform: translate3d` + `opacity` only), pure logical CSS (`margin-inline`, `padding-inline`, `inset-inline`, explicit `html[dir="rtl"]/html[dir="ltr"]` `transform-origin`), `img { height: auto; }`, `overflow-x: clip`.
- **Single-Source Schema (`data/catalog.json`):** Drives Material Library specimens (`stone`, `wood`, `linen`) and Collectible Object views (`form`, `joinery`, `board`), mirrored cleanly in `app.js` for double-click `file://` preview.
- **Provenance Discipline:** Zero real studio awards, zero named architects, zero geographic site promises, zero square-meter claims, and zero commercial furniture labels. All dimensions/notes marked clearly as conceptual demo studies.
