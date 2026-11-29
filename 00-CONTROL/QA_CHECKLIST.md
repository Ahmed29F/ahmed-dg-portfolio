# QA CHECKLIST

Before release:
- Validate all project/media paths from `04-DATA`.
- 0 console errors and 0 broken media.
- 0 horizontal overflow at 375, 390, 412, 430, 768, 1024, 1440 widths.
- Full AR/EN language switch and RTL/LTR audit.
- Keyboard/focus/reduced-motion accessibility.
- Lazy-load videos; no homepage auto-download of all MP4 files.
- AVIF/WebP/image sizing where appropriate.
- GitHub Pages-compatible routing and asset paths.
- No archive/legacy project leakage.
- Homepage can be understood/scanned in under ~3 minutes.
