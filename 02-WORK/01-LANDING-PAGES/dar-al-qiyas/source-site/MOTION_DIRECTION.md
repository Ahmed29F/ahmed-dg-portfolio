# Motion Direction — Dar Al-Qiyas (`دار القياس`) V2

> **Motion Philosophy:** Weighted, silent, and measured—like heavy wool settling across a walnut cutting table or brass shears gliding along chalk. Zero bounce, zero jitter, GPU-composited (`transform`, `opacity`, `clip-path`, CSS custom properties), and 100% collapsible via `prefers-reduced-motion`.

---

## 1. Engine Architecture (`file://`-Safe, Zero External Dependencies)
- **Zero-FOUC Direction Bootstrap:** Inline `<head>` script locks `lang` and `dir` (`--dir-sign: -1 | 1`) before first paint.
- **Damped Scroll-Scrub Engine:** Unified `requestAnimationFrame` loop (`lerp = 0.32`) updating `--p` and `--p-smooth` (`0.0000 -> 1.0000`) per `[data-scroll-stage]` section without ever setting `html { scroll-behavior: smooth; }`.
- **Overscanned Pointer Engine (Fine Pointers Only):** `(hover: hover) and (pointer: fine)` enables smooth `lerp = 0.08` parallax (`[data-cursor-parallax]`), magnetic CTA pull (`[data-magnetic]`, `±6px`), and atelier lamp spotlight tracking (`--glow-x`, `--glow-y`) inside `#act-archive`.

## 2. Section-by-Section Motion Spec

| Act | Element | Trigger | Technique & Curve | Mobile (`<= 900px`) & Reduced Motion |
| :--- | :--- | :--- | :--- | :--- |
| **Global** | Top Progress Bar & Vertical Chapter Rail | Scroll | `transform: scaleX()` / `scaleY()` + `IntersectionObserver` active chapter readout (`01 / 05`..`05 / 05`) | Chapter rail hidden on `<= 900px`; top bar retained; reduced motion shows static state |
| **Act 1: Hero** | Headline Lines (`.curtain-line`) | Page Ready (`js-ready`) | `clip-path: inset(0 0 100% 0)` -> `inset(0 0 0% 0)` + `translate3d(0, 22px, 0)` -> `0` (`820ms cubic-bezier(0.22, 1, 0.36, 1)`, 90ms stagger) | Immediate `clip-path: inset(0)` under `prefers-reduced-motion` |
| **Act 1: Hero** | 3-Layer Depth Stage (`hero-media-column`) | Pointer Move + Scroll | Background architectural glow + Midground cutting bench (`scale(1.035)` overscan + pointer parallax) + Foreground brass measurement hairline overlay | Pointer parallax disabled on touch; scroll drift capped/disabled below `900px` |
| **Act 1 & 5** | Primary CTAs (`[data-magnetic]`) | Pointer Hover/Move | Subtle `±6px` physical pull (`180ms ease-out`) | Disabled on touch & reduced motion |
| **Act 2: Cloth Archive** | Textile Image & Stage Atmosphere | Tab Click (`FAB-01`..`03`) | Spatial `clip-path` curtain wipe (`inset(0 0 0 100%)` -> `inset(0)`) + `scale(1.04 -> 1.0)` + `data-fabric-theme` CSS token shift + live radial atelier lamp (`mix-blend-mode: screen`) | Clean instant swap under `prefers-reduced-motion`; touch devices show centered soft radial lamp |
| **Act 3: Tailoring Story** | 5-Stage Sticky Commission Workbench (`#act-craft`) | Scroll (`200vh` sticky track) | Scroll `--p-smooth` (`0..1`) drives active stage `01 -> 05` (`Cloth -> 32-Point Measure -> Hand-Cut -> Floating Canvas -> Basted Fitting`), linear progress bar (`scaleX`), and synced image/ledger state; also clickable via step pills | Below `900px`, sticky track releases (`height: auto; position: relative`) into clean vertical touch-selectable stages |
| **Act 4: Private Lounge** | Layered Salon + Silhouette Composition | Scroll | Opposing depth parallax: background `atelier-lounge` (`translate3d(0, calc((var(--p-smooth) - 0.5) * -28px), 0)`) vs elevated overlapping `silhouette-editorial` plinth (`translate3d(0, calc((var(--p-smooth) - 0.5) * 24px), 0)`) | Collapses cleanly to stacked editorial layers on `<= 960px` with zero overlap |
| **Act 5: Modal & Drawer** | `#fittingModal` & `#mobileNavDrawer` | Click / `Escape` | `180ms` close / `240ms` open `cubic-bezier(0.22, 1, 0.36, 1)`; `inset: 0; margin: auto;` centering | Instant state toggle under reduced motion |
