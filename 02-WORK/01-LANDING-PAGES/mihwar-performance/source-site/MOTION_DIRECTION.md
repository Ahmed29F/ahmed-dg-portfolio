# Motion Direction — MIHWAR PERFORMANCE (`مِحور للأداء`)

> **Motion Philosophy:** Precision mechanical detents—snappy, damped, calibrated, zero soft fabric sway. Driven by physical tolerances, horizontal bay indexing, and curve plotting.

---

## 1. Motion Architecture (`file://`-Safe, Zero External Libraries)

| Act | Element | Trigger | Mechanical Technique | Mobile (`<= 900px`) & Reduced Motion |
| :--- | :--- | :--- | :--- | :--- |
| **Global** | Top Caliper Progress Rule | Scroll | `scaleX()` anchored strictly (`right center` RTL / `left center` LTR) | Static scale under reduced motion |
| **Act 1: Hero** | Coordinate Bar & Hero Wheel Stage | Load + Fine Pointer Move | Crisp mechanical `translate3d` entrance (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) + CSS `perspective(1200px)` subtle wheel tilt (`±3deg` `rotateX/Y`) | Tilt disabled on touch & reduced motion |
| **Act 2: CAD X-Ray Chamber** | Photoreal <-> CAD X-Ray Caliper (`#xrayRange` + Presets `0% / 50% / 100%`) | Input / Drag / Click | Dynamic `--xray-split` (`0%..100%`) drives `clip-path: inset(0 calc(100% - var(--xray-split)) 0 0)` over `xray-brake-plate.webp` revealing precision inline **SVG CAD Brake Schematic** + animated laser scanline (`--xray-split`) | Instant jump to preset % under reduced motion |
| **Act 2: CAD Hotspots** | 4 Diagnostic Pins (`01`..`04`) | Click / Keyboard | Precision crosshairs pulse (`44×44px` hit target) and update live `tabular-nums` tolerance readout (`0.02 mm`, `135 N·m`, `390 mm`, `6-Piston`) | Zero pulse under reduced motion |
| **Act 3: Workshop Bay Rail** | Horizontal 4-Bay Track (`BAY 01`..`BAY 04`) | Prev/Next Detents + Bay Index Buttons | GPU `translate3d` horizontal bay track sliding cleanly with `360ms cubic-bezier(0.22, 1, 0.36, 1)` detent snap (direction-aware `--dir-sign`) | Clean horizontal snap / touch-friendly bay pills on mobile |
| **Act 3: Dyno Curve Lab** | Live Torque & Power SVG Curve | Mode Toggle (`STREET` / `TRACK` / `ENDURANCE`) | SVG `<path>` morph + `stroke-dashoffset` mechanical trace animation + animated `tabular-nums` peak torque/camber/bias metrics | Instant path & readout swap under reduced motion |
| **Act 4 & 5** | Tooling Grid & Booking Modal | Scroll / Click / `Escape` | Staggered GPU entrance (`translate3d` + `opacity`) + `180ms` close / `240ms` open modal | Immediate visibility under reduced motion |
