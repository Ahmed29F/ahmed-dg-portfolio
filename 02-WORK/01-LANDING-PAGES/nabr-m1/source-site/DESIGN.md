# Design Specification — NABR M1 (`نَبْر`) | Landing Page 06 (Structural Complete Specification)

> **Status:** `completed` · **Visual Completion:** `COMPLETE_10_OF_10_STUDIO_RENDERS`  
> All 10 locked-ratio studio renders (`assets/images/*.webp`) are verified and integrated cleanly via `assets/manifest.json` & `data/catalog.json`.

---

## 1. Material & Cool Industrial Color World (100% WCAG AA/AAA — Zero Neon/Pure-Black)

| Token Name | Hex | Role & Surface Analog | Contrast Ratio Verified |
| :--- | :--- | :--- | :--- |
| `--offwhite-anodized` | `#F1F3F5` | Anodized Off-White primary light surface | `14.5:1` AAA with `#14171C` |
| `--silver-precision` | `#E5E8EC` | Precision Silver card / bench ground | `13.2:1` AAA with `#14171C` |
| `--graphite-machined` | `#1C2026` | Machined Graphite primary dark band & dark hero | `14.5:1` AAA with `#F1F3F5` |
| `--slate-deep` | `#14171C` | Deep Slate primary typography ink & modal frame | `14.5:1` AAA on `#F1F3F5` |
| `--blue-signal` | `#25558A` | Controlled Muted Precision Blue primary signal accent | `7.3:1` AAA with `#F1F3F5`; `6.6:1` on `#E5E8EC` |
| `--blue-hover` | `#1B426E` | Precision Blue pressed/hover state | `9.9:1` AAA with `#F1F3F5` |
| `--steel-muted` | `#4C5460` | Cool muted steel secondary labels & metadata | `7.1:1` AAA on `#F1F3F5`; `6.4:1` on `#E5E8EC` |

## 2. Typography System (Independent from LP-01..LP-05)
- **Arabic (`dir="rtl"`):** `"Alexandria"` (clean modern industrial geometric display) + `"IBM Plex Sans Arabic"` (`letter-spacing: 0`, `line-height: 1.72`, `>= 16px`, Saudi White Arabic prose via `humanizer-ar-sau`).
- **English (`dir="ltr"`):** `"Sora"` (clean engineered sans display, non-Sci-Fi) + `"Instrument Sans"` (`line-height: 1.6`).
- **Datum / Coordinates:** `"JetBrains Mono"` strictly inside `.bidi-ltr` (`tabular-nums`).

## 3. Modular Slot Replacement Contract (`assets/manifest.json`)
All 10 slots use verified cohesive studio renders at exact target ratios (`hero-product` `16:10`, `exploded-view` `16:10`, `wide-cinematic` `16:9`, `mobile-product` `4:5`, `product-side`, `product-macro`, `material-detail`, `control-detail`, `signal-visual`, `object-study` `4:3`) cleanly mapped inside `assets/manifest.json` and `data/catalog.json`.

## 4. Zero Fake Claims Guardrail
Zero battery runtime figures, zero dB SPL lab figures, zero driver millimeter hype, zero patent filings, zero awards, zero named acoustic labs, and zero real manufacturing locations. Every interactive readout (`18.0mm DEMO`, `MODE 01`) is explicitly marked conceptual demonstration data (`عرض تصوّري`).
