# Motion Direction — NABR M1 (`نَبْر`) | Landing Page 06

> **Kinetic Identity:** Machined Tolerance, Controlled Layer Separation & Acoustic Damping  
> **Primary Easing Curve:** `cubic-bezier(0.24, 0.9, 0.3, 1)` (`--ease-machined`) — swift precision engagement settling smoothly at tolerance lock without bounce (`ease-out-back`), snaps (`LP-02`), optical prism fades (`LP-03`), coffee viscosity (`LP-04`), or room push (`LP-05`).

---

## 1. Product-First Hero Assembly Opening (`0.0s -> 3.0s`)

Executed solely on GPU `transform` & `opacity` via stepped root classes (`hero-assemble -> hero-locked -> intro-done`). In `?capture=stitch` or `prefers-reduced-motion: reduce`, all hero plates resolve immediately in locked resting clarity.

| Phase | Time Window | Action | Hardware Rationale |
| :--- | :--- | :--- | :--- |
| **Phase 1** | `0.0s – 0.6s` | Deep Slate `#14171C` studio frame holds centered silhouette contour at subtle micro-separation (`hero-silhouette`). | Establishes pure product presence before interface metadata appears. |
| **Phase 2** | `0.6s – 1.4s` | Precision datum hairlines and 3 hardware surface planes glide inward along Y/Z offsets (`hero-assemble`). | Communicates assembled engineering precision across speaker grille, body, and isolation dial. |
| **Phase 3** | `1.4s – 2.2s` | Geometry locks crisply to center frame (`hero-locked`), emitting subtle datum coordinate readiness. | Solidifies center axis without overshoot or glow flashes. |
| **Phase 4** | `2.2s – 3.0s` | Centered display headline (`Alexandria` / `Sora`), concept telemetry markers, and primary CTA resolve cleanly (`intro-done`). | Title follows hardware presence cleanly. |

---

## 2. Signature Interactive Motion Systems

1. **Exploded Product Assembly Scrubber (`#act-exploded`):**
   - Adjusting `#explodeRange` (`0 -> 100`) or selecting presets (`01 Sealed [0%]` · `02 Core [50%]` · `03 Exploded [100%]`) separates three stacked 3D hardware plate planes inside `.exploded-stage-3d` (`perspective: 1100px`) using smooth GPU `translate3d(0, dy, dz)` transitions + synchronized conceptual millimeter offset readout (`0.0mm` -> `18.0mm ~ DEMO`).
   - Fine-pointer `(hover: hover) and (pointer: fine)` gently rotates stage tilt (`±3deg`) inside `.exploded-stage-3d` cleanly; touch devices interact cleanly via the range slider and preset controls while scroll drives the header `#datumProgressBar`.
2. **Physical Acoustic Field Switch (`#act-signal`):**
   - Toggling `Near-Field`, `Open Room`, or `Quiet Night` smoothly transitions 3 concentric SVG field contours (`#waveRing1..3` `r`, `stroke-width`) via CSS transitions alongside propagation metadata (zero fake equalizer bars).
3. **Material Specimen Inspector (`#act-materials`):**
   - Selecting `Anodized Aluminum`, `Acoustic Textile`, or `Matte Polymer` transitions surface slot artwork, tolerance note, and subtle `#E5E8EC` / `#1C2026` finish indicator (`260ms var(--ease-machined)`).
4. **Reduced Motion & Graceful Fallback:**
   - Every 3D perspective transform, auto-opening timer, and wave animation respects `prefers-reduced-motion: reduce` cleanly while keeping full state updates (`selectMaterial`, `setExplodeFactor`, modal controls) 100% functional.
