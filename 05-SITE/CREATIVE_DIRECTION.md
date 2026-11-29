# CREATIVE DIRECTION — AHMED DG PORTFOLIO

## 1. Three Explored Directions

### Direction A — Liquid Obsidian Gallery
Matte architectural obsidian surfaces (`#090A0D` canvas, `#121419` surface, `#1A1D24` elevated) divided by crisp `1px` warm-ivory hairlines (`rgba(243, 241, 236, 0.09)`), cursor-tracked directional gallery lighting (`radial-gradient` + `mix-blend-mode: screen` on fine pointers), burnished champagne brass (`#C9A46B`) reserved strictly for the primary action, and zero resting shadows.

### Direction B — Living Editorial Monograph
High-contrast asymmetrical magazine spreads alternating full-bleed lead showcase plates with paired vertical studies, monumental ghost background typography for spatial depth, `Instrument Serif` + `Readex Pro` display contrast against tabular `JetBrains Mono` index tags (`01 / 08`, `27 WORKS`), and editorial `clip-path` curtain reveals.

### Direction C — Responsive Creative Canvas
An adaptive exhibition shell whose ambient tint and active hairline subtly shift via CSS custom properties (`@property`) to echo the currently focused project (`SUHAD` plum, `WAQD` copper, `MATN` warm limestone, `NABR` steel blue, `VERNE` Prussian blue) without ever compromising global header or text contrast.

---

## 2. Ten-Criteria Evaluation Matrix

| Criterion | Dir A (Obsidian) | Dir B (Editorial) | Dir C (Responsive) | Selected Hybrid (A + B + Subtle C) |
|---|---|---|---|---|
| 1. Originality | High | High | Medium-High | **Highest** — unmistakable exhibition room, non-template asymmetry |
| 2. Brand Recognition (`AHMED DG`) | High | High | Medium | **High** — `AHMED DG` wordmark + burnished gold anchor remain invariant |
| 3. Visual Quality | High | High | Medium-High | **High** — matte obsidian prevents glare and makes bright & dark project shots pop |
| 4. Portfolio Presentation (5 Disciplines) | High | High | High | **High** — browser frames, studio plinths, and 9:16 cinema posters coexist naturally |
| 5. Navigation Simplicity (< 3 min) | High | Medium-High | High | **High** — 5 homepage chapters + instant Work filter + `< Prev / Next >` |
| 6. Mobile Experience (`390px`) | High | Medium | High | **High** — single-column editorial rhythm, native tap switches, zero sticky traps |
| 7. Performance Feasibility | Excellent | Excellent | Good | **Excellent** — Tier 0 CSS + Tier 1 lightweight `rAF` + Tier 3 on-demand video |
| 8. Content Compatibility (27 Works) | High | High | High | **High** — accommodates wide web captures, square/4:3 visuals, and 9:16 reels |
| 9. Accessibility (WCAG AA) | Excellent | Excellent | Needs Guardrails | **Excellent** — ambient tint stays `<= 12%` opacity behind `#090A0D` |
| 10. Long-Term Maintainability | High | High | High | **High** — single normalized JSON + Astro SSG components |

### Selected Direction & Rationale
**Selected:** **Liquid Obsidian Gallery + Living Editorial Monograph**, accented by a **disciplined Responsive Canvas tint** (`@property` RGB channels driving a `<= 10%` ambient radial wash on project focus).
- **Why it wins:** The 27 canonical works span sunlit concrete (`MIHWAR`), warm paper (`AL-SIRIYA`), dark luxury horology (`VERNE`), and vibrant vertical social ads. A matte obsidian gallery room lets every distinct aesthetic breathe without clashing, while asymmetric editorial spreads prevent the "27 identical boxes" template trap.
- **Rejected Ideas:**
  1. Full-viewport WebGL particle/galaxy backdrop — rejected because 145 MB of portfolio video + 27 high-craft renders deserve 100% of GPU bandwidth and mobile battery.
  2. Glassmorphic floating pill navbar and heavy `backdrop-filter` cards — rejected as noisy AI-slop that blurs edges and hurts mobile frame pacing.
  3. Full-page `feTurbulence` grain overlay — banned due to full-viewport GPU repaints.
  4. Horizontal-scroll-locked carousel for Selected Work on mobile — rejected because mandatory horizontal swiping violates the Mobile-First 3-Minute Journey rule.

---

## 3. Mandatory 7-Part `e-c-d` Directing Spec

1. **Physical Spatial World Metaphor:** *The Obsidian Exhibition Room* — visitors enter a dimly lit, precision-lined architectural gallery where each work rests in a bespoke frame suited to its medium (architectural browser viewport for Web/Stores, dark slate plinth for Product Visuals, vertical cinema frame for 9:16 Advertising/Motion).
2. **Material & Light-Source Color World:** Matte Obsidian (`#090A0D`) + Tinted Slate (`#121419`) + Burnished Champagne Gold (`#C9A46B`) illuminated by a subtle top-down gallery wash and pointer-tracked soft shelf light (`mix-blend-mode: screen` on desktop fine pointers only).
3. **Typography & Wayfinding Chrome:** Monumental Arabic (`Readex Pro`) and Latin (`Instrument Serif` + `Plus Jakarta Sans`) display headlines paired with `IBM Plex Sans Arabic` body copy and `.bidi-ltr` `JetBrains Mono` telemetry markers (`01 // PORTFOLIO`, `01 / 08`, `27 WORKS`, `← ALL WORK`).
4. **Per-Section Rendering-Tier Budget (5-Tier Economics):**
   - **Header & Scroll Hairline:** Tier 0 CSS + Tier 1 passive scroll `scaleX` (`0 KB` library).
   - **Hero (Result-First):** Tier 0 CSS editorial curtain reveal (`clip-path` + `scale`) + Tier 1 optional subtle pointer depth (`±6px` desktop only).
   - **Selected Work (8 Featured):** Tier 0 CSS surface step + `@property` ambient tint + desktop directional spotlight.
   - **5-World Category Index:** Tier 0 CSS hairline rows with inline preview plates (visible on mobile, preview-elevated on desktop).
   - **Advertising & Motion Detail:** Tier 3 Poster-to-Video on-demand mount (`preload="none"` until click).
   - **Tier 4 WebGL:** Explicitly **not used** (0 KB Three.js overhead).
5. **Macro-to-Micro Spatial Conversion Flow:**
   *0.0s Hero Authority + Live Result-First Switcher* → *Selected Work (8 Curated Editorial Spreads)* → *5-World Discipline Index* → *Compact 01–05 Services & Positioning Dossier* → *Contact Finale* → (`/work/` 27-Project Instant Filter → Individual Category-Aware Case Study with `< Prev / Next >`).
6. **Single-Source Normalized Build Data:** `05-SITE/src/data/normalized-projects.json` + `site-content.json` generated deterministically by `05-SITE/scripts/sync-portfolio.py` from `04-DATA/`, `03-CONTENT/`, and `02-WORK/`.
7. **Dual-Viewport Native Mobile Transformation (`390px` Primary):**
   - Designed mobile-first at `390px` (`320px–430px` safe): `64px` single-row header with `>= 44×44px` tap targets, closed-by-default drawer, stacked Result-First hero frame directly visible above/near the fold, single-column asymmetric spreads (wide lead cards + tight editorial cards), inline category thumbnails (never hover-only), and full-width bottom CTAs below `540px`.
   - Expands at `768px`, `1024px`, and `1440px` into 12-column editorial grids with split hero stage and pointer-reactive shelf light.
