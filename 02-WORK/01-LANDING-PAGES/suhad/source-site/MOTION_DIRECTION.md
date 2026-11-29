# Motion Direction — SUHAD (`سُهاد`) | Landing Page 03

> **Motion Character:** **Fluid · Optical · Controlled · Sensory · Layered.**  
> Primary Curve: `cubic-bezier(0.25, 0.85, 0.35, 1)` (`560ms–780ms` unhurried optical settle). Zero crisp mechanical snap (`LP-02`) and zero heavy fabric curtain drape (`LP-01`).

---

## 1. Choreographed 4-Phase Hero Opening Sequence (`0.0s -> 3.0s`)
Triggered once on clean page load (skipped instantaneously when `?capture=stitch` or `prefers-reduced-motion: reduce` is active):
1. **`0.0s – 0.6s` (Obscured Smoked Glass Veil):** Central flacon rests behind a deep-plum frosted glass veil (`opacity: 0.92`, soft backdrop translucency).
2. **`0.6s – 1.5s` (Diagonal Caustic Light Reveal):** A warm brass/bone light ray sweeps obliquely (`transform: translate3d`) across the smoked veil as opacity softens, revealing the unbranded crystal silhouette and liquid refraction.
3. **`1.5s – 2.2s` (Arabic Display Title Resolves):** The primary `Scheherazade New` / `Bodoni Moda` headline reveals upward through a soft vapor clip-mask (`clip-path: inset(0 0 0 0)`).
4. **`2.2s – 3.0s` (Floating Wordmark Navigation & Metadata Enter):** Top translucent floating header, `CONCEPT PROJECT` stamp, and scroll prompt settle gently into view.

---

## 2. Signature Interactive Motion Systems (`file://`-Safe, Pure CSS + Vanilla IIFE JS)

| Element | Trigger | Optical Technique | Mobile & Reduced Motion |
| :--- | :--- | :--- | :--- |
| **Act 1: Pointer Caustic Light** | Fine pointer move over Hero (`--light-x`, `--light-y`) | Updates radial caustic gradient origin + subtle glass edge refraction (`±5px` compositor `translate3d`) | Desktop pointer drives light origin; mobile switches to scroll-position `requestAnimationFrame` driven refraction |
| **Act 2: Olfactory Chapters (`TOP -> HEART -> BASE`) & Optical Refraction Control** | Slider `#refractionRange` (`0°–180°`) or chapter buttons (`01 / 02 / 03`) | Shifts full section CSS custom properties (`--olf-bg`, `--olf-ink`, `--olf-glow`, `--refract-angle`), animates SVG scent wave `stroke-dashoffset` via clamped `rAF`, and smoothly interpolates radial refraction beam angle | Touch-friendly 3-column chapter tabs + 44px range input; instant swap under reduced motion |
| **Act 3: Craft Close-Up Crops** | Viewport entry + subtle hover focus | Clean large-scale photography with restrained copper border illumination (`480ms`) | Immediate high-clarity layout on mobile |
| **Act 4: Companion Accord Toggle** | Edition tab click (`SUHAD 01..03`) | Soft opacity & intensity bar `scaleX()` (`520ms`) showing sensory balance (Woody / Floral / Resinous) as conceptual profile | Instant tab & bar swap under reduced motion |
| **Act 5: Closing Invitation Modal** | Button `اكتشف الرائحة` / `Discover the Scent` / `Escape` | Gentle bone-vellum backdrop fade + upward scale/opacity settle (`300ms`) | Accessible focus trap & instant transition under reduced motion |

---

## 3. Performance & Compositing Guardrails
- Zero external 3D/WebGL bundle needed: layered CSS backdrop refraction + compositor-only `transform` / `opacity` / `clip-path` + clamped inline SVG `stroke-dashoffset` (`Math.max(0, Math.min(1, ...))`) delivers smoother `60fps` performance with zero negative SVG values or CLS (`0`).
- Continuous pointer & scroll listeners strictly debounced behind `requestAnimationFrame` (`passive: true`).
