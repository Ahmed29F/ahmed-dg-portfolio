# Creative Concept — Dar Al-Qiyas (`دار القياس`) V2

> **Classification:** `CONCEPT PROJECT` (Flagship Landing Page 01 — Version 2 Standard)

1. **Core Visual Idea:**  
   Treat the browser viewport as an **archival bespoke tailoring ledger and backlit inspection table** inside a private Riyadh atelier—where wool, silk, chalk lines, brass shears, and Najdi limestone respond physically to light and scroll depth.
2. **Narrative Concept:**  
   Instead of a catalog selling pre-made garments, the page walks a discerning Saudi patron through *why* bespoke tailoring takes time: starting at the **Cutting Bench** (`01`), inspecting **Raw Cloths under Raking Light** (`02`), scrubbing through the **5-Stage Bespoke Commission Timeline** (`03`), stepping into the **Layered Najdi Private Salon** (`04`), and reserving an **Individual Fitting** (`05`).
3. **Interaction Concept:**  
   Three deliberate tactile interactions replace static blocks:
   - **Optical Atelier Lamp & Spatial Cloth Wipe (`#act-archive`):** Switching cloths triggers a physical `clip-path` textile wipe, subtly shifts the room's warm brass/stone atmosphere (`data-fabric-theme`), and illuminates the fabric weave under a pointer-tracked directional lamp (`--glow-x`, `--glow-y`).
   - **Scroll-Scrubbed 5-Stage Commission Timeline (`#act-craft`):** Scrolling drives a pinned desktop workbench (`200vh`) from Cloth Selection -> 32-Point Measure -> Hand-Cut Pattern -> Floating Canvas -> Private Basted Fitting (`--p-smooth`).
   - **Private Fitting Ledger Modal (`#fittingModal`):** Accessible validation and bilingual booking preview.
4. **Motion Language:**  
   Tailoring-weighted restraint: fabric-curtain `clip-path` headline reveals (`0.85s cubic-bezier(0.22, 1, 0.36, 1)`), damped scroll scrubbing (`lerp: 0.32`), subtle overscanned depth parallax (`±10px`), magnetic primary CTA (`[data-magnetic]`), and `< 220ms` UI state changes. Zero bounce or cartoonish springs.
5. **Layout Grammar:**  
   Asymmetric editorial pacing that never repeats a structure back-to-back: Split Hero with floating perimeter chapter rail -> Interactive Swatch Inspector Stage -> Sticky 5-Stage Scroll Sequence + Hairline Spec Ledger -> Overlapping Z-Layered Salon & Silhouette Composition -> Anchored Private Appointment Panel.
6. **Material Language:**  
   Matte obsidian wool (`#0E0D0B`), smoked walnut (`#161411`), honed basalt (`#1E1B16`), raw ivory linen (`#F4EFE6`), and aged limestone (`#999082`) separated strictly by `1px` hairlines—zero resting drop shadows.
7. **Lighting Language:**  
   Warm overhead tungsten & brushed brass (`#C8A26A`, shifting to `#B88E56` bronze and `#DEC18F` ivory-champagne per active cloth), echoed in both photography and interactive CSS radial spotlights.
8. **Typography System:**  
   - **Arabic (`dir="rtl"`):** `Amiri` Display Serif + `IBM Plex Sans Arabic` Body (`line-height: 1.72`, `letter-spacing: 0`) + `JetBrains Mono` in `.bidi-ltr`.
   - **English (`dir="ltr"`):** `Cormorant Garamond` (Roman + Italic) + `Plus Jakarta Sans` + `JetBrains Mono`.
9. **Hero Behavior:**  
   Zero-FOUC direction lock, monumental curtain-masked headline entrance, 3-layer depth composition (subtle brass pattern-frame linework, cutting bench plate with pointer parallax, ambient warm tungsten glow), magnetic primary CTA, and vertical `01 / 05` chapter rail.
10. **Scroll Behavior:**  
    Top `3px` scroll progress hairline + desktop vertical chapter rail (`scaleY`) + hero subtle depth drift + sticky 5-stage tailoring scrubber (`200vh` desktop, released cleanly to vertical cards on `<= 900px`) + opposing depth parallax in the Private Lounge.
11. **Signature Interaction:**  
    The dual signature of **Spatial Cloth-Wipe + Atmosphere Shift** in `#act-archive` paired with the **Scroll-Scrubbed 5-Stage Tailoring Workbench** in `#act-craft`.
12. **How This Differs From All Future Projects:**  
    This project owns *quiet Saudi textile editorialism & obsidian/brass atelier warmth*. Future projects are structurally banned from copying it:
    - *LP-02 Automotive Workshop:* Will break from vertical dark editorialism into industrial brushed-titanium / concrete horizontal bay telemetry and mechanical precision geometry.
    - *LP-03 Fragrance House:* Recessed sunlit/smoked limestone perfumery alcoves & olfactory pyramid navigation.
    - *LP-04 Specialty Coffee:* Warm daylight photography-led organic cadence.
    - *LP-05 Interior Studio:* High-key travertine ivory architectural magazine spreads.
    - *LP-06 Tech Hardware:* Anodized aluminum inspection pedestal & clinical studio light.
