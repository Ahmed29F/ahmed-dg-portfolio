# DESIGN.md — MIHWAR PERFORMANCE (`مِحور للأداء`) Directing Spec

> **Classification:** `CONCEPT PROJECT` (Landing Page 02 — V2 Standard)

1. **Spatial World Metaphor:** **The Sunlit Honed-Concrete Performance Bay & Sub-Surface CAD Diagnostic Lab** — starting inside an open concrete daylight garage bay (`BAY 01`), peeling into a dark CAD X-Ray chamber to inspect sub-millimeter brake/hub tolerances, gliding horizontally across four mechanical bays, and calibrating live dyno load curves.
2. **Material & Light-Source Color World:**
   - **Daylight Bay (Acts 1, 4, 5):** Honed Concrete `#ECEEF0` / `#FFFFFF` surface / Charcoal Steel Ink `#11151B` / Brake Signal Orange `#D95D24`.
   - **CAD X-Ray Chamber (Acts 2, 3):** Blueprint Obsidian `#0C1016` / Brushed Slate `#141B24` / Drafting Steel `#4A8FE7` / Torque Amber `#E58E26`.
3. **Typography System (100% Geometric — Zero Serifs):**
   - **Arabic (`dir="rtl"`):** `Cairo` (700/800) + `IBM Plex Sans Arabic` + `JetBrains Mono` in `.bidi-ltr`.
   - **English (`dir="ltr"`):** `Syne` (700/800) + `Plus Jakarta Sans` + `JetBrains Mono` (`tabular-nums`).
4. **Rendering Tiers:** Tier 0/1 Pure CSS 3D `perspective(1200px)` tilt + SVG CAD schematic & `clip-path` Caliper split + animated SVG Dyno curve (`stroke-dashoffset`) + GPU horizontal bay rail (`translate3d`).
5. **Macro-to-Micro Flow:** Concrete Bay Entry -> Interactive Brake Hardware <-> CAD X-Ray Split & Hotspot Tolerances -> Horizontal 4-Bay Mechanical Inspection & Dyno Calibration Mode -> Tooling Ledger -> Private Bay Reservation Modal.
6. **Single-Source JSON:** `data/catalog.json` + classic IIFE `FALLBACK_CATALOG` inside `assets/js/app.js` (`file://`-safe).
7. **Mobile Adaptation (`<= 900px`):** Coordinate bar simplifies cleanly; CSS 3D tilt disables on touch; X-Ray caliper offers large `44px` touch slider + `0% / 50% / 100%` preset pills; horizontal bay rail adapts smoothly to single-bay focus + touch swipe/detent buttons; zero overflow across `375px–430px`.
