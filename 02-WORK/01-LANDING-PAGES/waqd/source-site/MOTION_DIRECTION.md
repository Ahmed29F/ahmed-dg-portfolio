# Motion Direction — WAQD (`وَقْد`) | Landing Page 04

> **Kinetic Identity:** Thermal Convection & Viscous Extraction  
> **Primary Easing Curve:** `cubic-bezier(0.32, 0.72, 0, 1)` (`--ease-thermal`) — measured thermal acceleration settling smoothly into viscous stillness, with zero bounce, zero social-media zooms, zero cloth sway (`LP-01`), zero mechanical snaps (`LP-02`), and zero smoked-glass prism sweeps (`LP-03`).

---

## 1. Timed Hero Opening Choreography (`0.0s -> 2.8s`)

Controlled purely with GPU-composited `transform` and `opacity` + class progression (`hero-steam -> hero-title-in -> intro-done`). In `data-capture="stitch"` or `prefers-reduced-motion: reduce`, all hero layers resolve instantaneously with zero frozen half-opacity states.

| Phase | Time Window | Action | Visual Rationale |
| :--- | :--- | :--- | :--- |
| **Phase 1** | `0.0s – 0.5s` | Deep Roast Charcoal chamber (`#191412`) holding the naked portafilter + stoneware rim (`hero-cup-stage`) settled in quiet readiness. | Immediate espresso depth and dark ceramic focus before any UI text crowds the canvas. |
| **Phase 2** | `0.5s – 1.2s` | Vertical copper extraction hairline descends along the frame crest while translucent warm vapor layer lifts smoothly (`hero-steam`). | Simulates hot water contacting freshly tamped grounds and steam rising from pre-warmed stoneware. |
| **Phase 3** | `1.2s – 2.0s` | Primary display headline (`Readex Pro` / `Fraunces`) resolves cleanly upward across `translate3d(0, 18px -> 0, 0)` + `opacity` (`hero-title-in`). | Editorial pacing where heat and pour introduce the narrative line. |
| **Phase 4** | `2.0s – 2.8s` | Brand subtitle, `PROJECT` kicker, corner header navigation toggle, and tactile **Tamper-Press CTA** enter cleanly (`intro-done`). | Deliberate completion ready for exploration without bounce or flash. |

---

## 2. Scroll-Linked Pressurized Extraction Conduit

- **Desktop & Mobile Continuous Link:** A single vertical copper-to-crema extraction hairline (`#extractionConduit`) and subtle page thermal progress track (`#thermalProgressBar`) advance via `requestAnimationFrame`-throttled scroll listeners (`scaleY` / `scaleX` only — zero layout reflow).
- **Desktop Thermal Phase Rail (`>= 901px`):** Slim inline-end checkpoint strip (`01..05`) reflects active scroll position cleanly and hides completely below `900px` and in `?capture=stitch`.

---

## 3. Signature Interactive Motion Systems

1. **Roast Curve Thermal Morph (`#act-roast`):**
   - Selecting any of the 4 stages (`01 GREEN` -> `02 YELLOWING` -> `03 FIRST CRACK` -> `04 DEVELOPMENT`) cross-transitions:
     - Container background & surface tokens (`#172A24` Forest -> `#262A1F` Olive Roast -> `#2C1D16` First Crack -> `#191412` Espresso Charcoal) over `560ms var(--ease-thermal)`.
     - SVG Bezier curve stroke (`stroke-dashoffset` draw via `requestAnimationFrame`) + moving glowing copper ember coordinates (`#roastMarkerDot`).
     - Bean photograph swap & synchronized concept telemetry (`TARGET TEMP` / `ROAST TIME`).
2. **Brew Calibration Bench (`#act-extraction`):**
   - Selecting `Espresso` (`9 BAR` / `28s` / `1:2`), `V60 Filter` (`Gravity Drip` / `2m 45s` / `1:16`), or `Cold Steep` (`Ambient Immersion` / `14h` / `1:10`) updates the SVG liquid percolation/stream path, density bar fills (`scaleX`), conceptual flavor tags, and visual frame smoothly.
3. **Tamper-Press CTA Physics:**
   - Primary copper buttons simulate the mechanical finality of a calibrated hand tamper: crisp `transform: translateY(2px) scale(0.985)` press response (`160ms`) and clean surface color transition (`<= 280ms`).
4. **Ambient Hero Rim Glow & Steam Drift:**
   - Desktop `(hover: hover) and (pointer: fine)` gently shifts copper ember glow (`--ember-x`, `--ember-y`) behind the espresso macro frame.
   - On touch/mobile devices (`!fine`), vertical scroll progression seamlessly advances ember glow across the hero and updates Roast Curve ambient progress when in view.
5. **`prefers-reduced-motion: reduce` Guarantee:**
   - Disables hero intro delays, SVG dash loops, steam drift, and smooth scrolling instantaneously while keeping full state updates (`data-roast`, `Brew Calibration`, modal open/close).
