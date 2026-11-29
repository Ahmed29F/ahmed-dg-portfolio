# Motion Direction — MATN (`مَتْن`) | Landing Page 05

> **Kinetic Identity:** Architectural Stillness, Daylight Shift & Spatial Plane Depth  
> **Primary Easing Curve:** `cubic-bezier(0.2, 0.8, 0.2, 1)` (`--ease-spatial`) — slow, architectural camera settlement without abrupt snaps (`LP-02`), optical prism refractions (`LP-03`), viscous coffee drops (`LP-04`), or fabric wipes (`LP-01`).

---

## 1. 4-Phase Room Threshold Opening Choreography (`0.0s -> 3.0s`)

Pure GPU-composited motion (`transform` + `opacity` via `room-lit -> room-settled -> hero-ready -> intro-done`). In `?capture=stitch` or `prefers-reduced-motion: reduce`, all phases resolve immediately with zero frozen intermediate frames.

| Phase | Time Window | Action | Architectural Rationale |
| :--- | :--- | :--- | :--- |
| **Phase 1** | `0.0s – 0.7s` | Deep architectural shadow scrim veils the room threshold at `scale(1.05)` slight pre-push. | Simulates stepping from a quiet exterior vestibule into dim stillness. |
| **Phase 2** | `0.7s – 1.5s` | Diagonal architectural daylight curtain lifts across limestone & oak geometry (`room-lit`). | Natural sunlight sliding across matte surfaces establishes architectural volume before text appears. |
| **Phase 3** | `1.5s – 2.2s` | Camera slowly settles (`scale(1.05 -> 1.0)`) revealing crisp timber/stone silhouette (`room-settled`). | Deliberate wide-angle architectural lens settle without social-media zoom bounce. |
| **Phase 4** | `2.2s – 3.0s` | Bottom-anchored headline, spatial coordinates, and frameless top navigation settle calmly (`intro-done`). | Visitor stands inside the space first before engaging typography and navigation. |

---

## 2. Spatial Parallax & Signature Interactive Motion

1. **Multi-Plane Walkthrough Depth (`#act-walkthrough`):**
   - `requestAnimationFrame`-throttled scroll handler applies subtle opposite vertical depth shifts (`translate3d(0, ±14px, 0)`) between foreground architectural stone gallery frames and background daylight light study.
2. **Material Library Polarity Shift (`#act-materials`):**
   - Switching `STONE` (`#F4F3EF`) <-> `SMOKED OAK` (`#3B2E26`) <-> `RAW LINEN` (`#E6E5E0`) transitions full section polarity (`background-color`, `color`, `border-color`) over `560ms var(--ease-spatial)` alongside tactile plate swap (`opacity` + `translate3d`).
3. **Collectible Piece 3-View CSS 3D Tilt & Switch (`#act-object`):**
   - Inside `perspective(1200px)`, desktop `(hover: hover) and (pointer: fine)` applies gentle `±2.5deg` spatial tilt on pointer move over `.object-stage-card` (resetting cleanly on `pointerleave` and omitted on touch screens). Clicking `01 Form`, `02 Joinery`, or `03 Material Triad` cross-fades the museum plate cleanly.
4. **Mobile Touch & Scroll Parity:**
   - Desktop parallax scales down cleanly to safe `±8px` vertical shift (`0px` horizontal bleed); pointer-only 3D tilt yields gracefully to tap view tabs and scroll-driven walkthrough depth.
5. **`prefers-reduced-motion: reduce`:**
   - Collapses transition durations to `0.01ms` and keeps fixed spatial framing static while maintaining every interactive toggle cleanly.
