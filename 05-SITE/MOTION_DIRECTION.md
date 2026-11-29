# MOTION DIRECTION — AHMED DG PORTFOLIO

## 1. Core Physics (Emil Kowalski `< 300ms` + `motion1` Cadence)

Every interactive state respects the **HIT → Readable Hold → 2× Faster Exit** cadence:

| Motion Class | Duration | Curve | Properties Animated |
|---|---|---|---|
| UI Press / Tap Feedback | `120ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform: scale(0.985)` |
| UI Enter / Hover / Filter | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `border-color`, `background-color` |
| UI Exit / Drawer Close | `160ms` | `cubic-bezier(0.7, 0, 0.2, 1)` | `transform`, `opacity`, `visibility` |
| Atmosphere Shift | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `@property --atmo-r/g/b` |
| Editorial Section Reveal | `480ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform: translate3d(...)`, `opacity` (via `IntersectionObserver`, once only) |

## 2. Hero Choreography (`0.0s` Unobstructed First Paint)

- **0.00s:** Brand wordmark (`AHMED DG`), H1 positioning headline, primary CTA, and primary Result-First hero frame render immediately at `opacity: 1` (zero preloader, zero invisible first-paint block).
- **0.00s–0.45s:** Subtle optical settle on the framed preview image (`scale(1.03 -> 1.0)` over `520ms`, GPU-only).
- **Interactive Preview Switcher:** Instant `< 220ms` crossfade/swap between 3 flagship works (`MATN`, `NABR M1`, `VERNE`) directly inside the hero stage.

## 3. Full-Page Paced Rhythm (GPU-Composited Only)

1. **Top Progress Hairline:** `2px` `--accent-primary` bar driven by passive `scroll` listener updating `transform: scaleX(...)` via `requestAnimationFrame`.
2. **Selected Work Shelf Light (Desktop Fine Pointers Only):** Passive `pointermove` updates `--spot-x` / `--spot-y` on hovered spread cards (`@media (hover: hover) and (pointer: fine)`), automatically inactive on touch devices.
3. **Hero Subtle Depth (Desktop Fine Pointers Only):** Gentle `±6px` counter-directional parallax on the hero showcase frame (`@media (hover: hover) and (pointer: fine)`).
4. **5-World Category Index:** Desktop hover/focus reveals the category's signature visual plate smoothly (`220ms`); mobile displays crisp thumbnails inline at all times.
5. **On-Demand Video Mount (Tier 3):** Zero video downloads at rest; clicking Play swaps the poster frame for a native accessible `<video controls>` element.

## 4. Hard Motion Prohibitions & Reduced Motion

- **Prohibited:** `transition: all`, `ease-in` on UI controls, `html { scroll-behavior: smooth; }`, endless decorative loops, scroll hijacking, sticky tracks on `<= 768px`, and autoplay audio.
- **`prefers-reduced-motion: reduce`:** Collapses transition/animation durations to `0.01ms`, locks all reveal elements to `opacity: 1; transform: none;`, and disables pointer parallax and `@property` atmosphere shifts.
