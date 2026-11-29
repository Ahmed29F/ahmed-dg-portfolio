# DESIGN SYSTEM — AHMED DG PORTFOLIO

## 1. 60-30-10 Architectural Color Tokens

| Role | Token | Hex / Value | Verified Contrast | Usage |
|---|---|---|---|---|
| 60% Canvas | `--bg-canvas` | `#090A0D` | Base | Primary obsidian gallery ground |
| 60% Surface | `--bg-surface` | `#121419` | +3% step | Cards, index rows, dossier panels |
| 60% Elevated | `--bg-elevated` | `#1A1D24` | +6% step | Hover states, active filter pills, media plinths |
| 30% Primary Ink | `--text-primary` | `#F3F1EC` | **17.7:1** on `#090A0D` | Headlines, project titles, primary copy |
| 30% Secondary Ink | `--text-secondary` | `#B5BAC4` | **9.8:1** on `#090A0D` | Summaries, narrative paragraphs |
| 30% Muted Metadata | `--text-muted` | `#8F96A4` | **6.4:1** on `#090A0D` | Secondary index labels, dimensions, captions (strictly avoids low-contrast `#6E7482`) |
| 10% Primary Accent | `--accent-primary` | `#C9A46B` | **8.4:1** with `#090A0D` ink | Strictly 1 solid primary CTA per visible viewport |
| 10% Accent Hover | `--accent-hover` | `#D8B781` | **9.9:1** with `#090A0D` ink | Primary CTA hover/focus |
| 10% Accent Ink | `--accent-ink` | `#090A0D` | **>= 8.4:1** | Text inside primary CTA button |
| Hairlines | `--border-hairline` | `rgba(243, 241, 236, 0.10)` | Structural | Replaces resting `box-shadow` on all cards |
| Active Hairline | `--border-active` | `rgba(243, 241, 236, 0.30)` | Structural | Focus/hover hairline accent |

## 2. Dynamic Project Atmosphere (`@property`)

- Registered CSS custom properties `--atmo-r`, `--atmo-g`, `--atmo-b` (`syntax: '<number>'`, `inherits: true`) animate smoothly over `220ms cubic-bezier(0.22, 1, 0.36, 1)` on hover/focus/tap, painting a restrained `rgba(var(--atmo-r), var(--atmo-g), var(--atmo-b), 0.11)` radial wash behind the stage without ever altering header legibility or text contrast.
- Disabled immediately under `prefers-reduced-motion: reduce`.

## 3. Bilingual Typography System

| Context | Font Family | Weights Loaded | Rules |
|---|---|---|---|
| Arabic Display (`dir="rtl"`) | `Readex Pro` | `500`, `600`, `700` | `letter-spacing: 0; line-height: 1.3;` (applied to `.ar-text` / Arabic headings only — never globally to `*`) |
| Arabic Body (`dir="rtl"`) | `IBM Plex Sans Arabic` | `400`, `500`, `600` | `letter-spacing: 0; line-height: 1.72;` |
| English Display (`dir="ltr"`) | `Instrument Serif` (editorial accent) + `Plus Jakarta Sans` | `400/italic`, `600`, `700` | Tight editorial tracking (`-0.02em` to `-0.03em`) |
| English Body (`dir="ltr"`) | `Plus Jakarta Sans` | `400`, `500`, `600` | `line-height: 1.65;` |
| Telemetry / Indices (`.bidi-ltr`) | `JetBrains Mono` | `400`, `500` | `direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums;` |

## 4. Logical CSS & Anti-Slop Enforcement

- **Zero Physical Leaks:** All spacing, borders, insets, and alignments use `margin-inline-*`, `padding-inline-*`, `border-inline-*`, `inset-inline-*`, and `text-align: start/end`.
- **Zero Resting Shadows:** Surface separation uses `2%–4%` luminance steps + `1px solid var(--border-hairline)`.
- **Zero AI-Slop:** No `#6366f1/#8b5cf6/#06b6d4/#ec4899`, no `Inter`/`Roboto`/`Space Grotesk`, no `transition: all`, no `feTurbulence`, no raw UI emojis, no generic starter-pack icons, and no fabricated stats/badges.
