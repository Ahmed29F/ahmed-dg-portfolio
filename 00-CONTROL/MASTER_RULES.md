# AHMED DG — MASTER WORKSPACE RULES

This folder is the ONLY source of truth for the Ahmed DG portfolio project.

## Non-negotiable
1. Do not read, search, infer, or import files from outside this workspace.
2. `04-DATA/projects.json` is the canonical project registry. Do not invent projects not listed there.
3. Never recreate an existing project because another legacy filename or note suggests it existed.
4. Do not use `99-ARCHIVE` as a content source unless explicitly requested.
5. Do not overwrite original work assets under `02-WORK`; the site reads them, but site code belongs only in `05-SITE`.
6. Do not rename canonical media paths without updating `04-DATA/projects.json` and `04-DATA/media-manifest.json`.
7. If a file is missing, report it. Never fabricate a substitute silently.
8. Preserve `conceptProject` vs `real-store` truthfulness.
9. The final site is static and intended for GitHub Pages. No runtime CMS/database/backend in v1.
10. Arabic is true RTL; English is true LTR. No untranslated UI leakage.
11. Performance matters: do not preload all videos or full-resolution galleries on the homepage.
12. The experience should be visually exceptional but navigable in under ~3 minutes.
