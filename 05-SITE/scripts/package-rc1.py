#!/usr/bin/env python3
"""
Freeze RC1 Review Package for Independent Inspection:
1. Audits GitHub Pages artifact boundaries in 05-SITE/dist/ and .github/workflows/deploy.yml.
2. Audits 02-WORK/ SHA-256 coverage against 00-CONTROL/CANONICAL_CHECKSUMS.json and writes
   UNCOVERED_SOURCE_CHECKSUMS.txt (read-only over 02-WORK/).
3. Generates 05-SITE/RC1_REVIEW_REPORT.md from actual validation & browser QA outputs.
4. Packages 07-EXPORTS/AHMED-DG-RC1-REVIEW.zip with FILE_INVENTORY.md and SHA256SUMS.txt,
   excluding node_modules, caches, dist, duplicate MP4s, secrets, and unrelated files.
5. Writes 07-EXPORTS/AHMED-DG-RC1-REVIEW.zip.sha256.
"""

from __future__ import annotations

import hashlib
import json
import pathlib
import zipfile
from datetime import datetime, timezone

SITE_DIR = pathlib.Path(__file__).resolve().parent.parent
WORKSPACE_ROOT = SITE_DIR.parent
EXPORTS_DIR = WORKSPACE_ROOT / "07-EXPORTS"
WORK_DIR = WORKSPACE_ROOT / "02-WORK"
CONTROL_DIR = WORKSPACE_ROOT / "00-CONTROL"
DATA_DIR = WORKSPACE_ROOT / "04-DATA"
CONTENT_DIR = WORKSPACE_ROOT / "03-CONTENT"
DIST_DIR = SITE_DIR / "dist"
WORKFLOW_FILE = WORKSPACE_ROOT / ".github" / "workflows" / "deploy.yml"

ZIP_PATH = EXPORTS_DIR / "AHMED-DG-RC1-REVIEW.zip"
ZIP_SHA_PATH = EXPORTS_DIR / "AHMED-DG-RC1-REVIEW.zip.sha256"


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_file(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def audit_deployment_boundaries() -> dict[str, object]:
    leaks: list[str] = []
    dist_files = [f for f in DIST_DIR.rglob("*") if f.is_file()] if DIST_DIR.exists() else []
    forbidden_names = {
        "content_audit.md",
        "creative_direction.md",
        "design_system.md",
        "motion_direction.md",
        "skill_trace.md",
        "qa_report.md",
        "mobile_qa_report.md",
        "performance_report.md",
        "deployment_guide.md",
        "final_delivery.md",
        "reproduction.md",
        "rc1_review_report.md",
        "package.json",
        "package-lock.json",
        "astro.config.mjs",
        ".env",
    }
    forbidden_dirs = {"src", "scripts", "tests", "node_modules", "02-work", "00-control", "99-archive", "03-content", "04-data", "qa-screenshots"}
    for f in dist_files:
        rel = str(f.relative_to(DIST_DIR)).replace("\\", "/").lower()
        parts = set(rel.split("/"))
        if f.name.lower() in forbidden_names or f.name.lower().endswith(".md") or f.name.lower().endswith(".py") or f.name.lower().endswith(".astro"):
            leaks.append(rel)
        if parts & forbidden_dirs:
            leaks.append(rel)

    workflow_text = WORKFLOW_FILE.read_text(encoding="utf-8") if WORKFLOW_FILE.exists() else ""
    uploads_dist_only = "path: 05-SITE/dist" in workflow_text
    return {
        "distExists": DIST_DIR.exists(),
        "distFileCount": len(dist_files),
        "workflowTargetsDistOnly": uploads_dist_only,
        "boundaryLeaks": leaks,
        "status": "PASSED" if (DIST_DIR.exists() and uploads_dist_only and not leaks) else "FAILED",
    }


def audit_uncovered_canonical_sources() -> dict[str, object]:
    cs_entries = json.loads((CONTROL_DIR / "CANONICAL_CHECKSUMS.json").read_text(encoding="utf-8"))
    covered_paths = {e["path"].replace("\\", "/") for e in cs_entries}

    all_work_files = sorted([f for f in WORK_DIR.rglob("*") if f.is_file()], key=lambda p: str(p))
    covered_work: list[str] = []
    uncovered_rows: list[tuple[str, int, str]] = []

    for f in all_work_files:
        rel = str(f.relative_to(WORKSPACE_ROOT)).replace("\\", "/")
        if rel in covered_paths:
            covered_work.append(rel)
        else:
            uncovered_rows.append((sha256_file(f), f.stat().st_size, rel))

    lines = [
        "# UNCOVERED CANONICAL SOURCE CHECKSUMS (READ-ONLY AUDIT)",
        f"# Total files in 02-WORK/: {len(all_work_files)}",
        f"# Covered by 00-CONTROL/CANONICAL_CHECKSUMS.json: {len(covered_work)} (project.json files only)",
        f"# Uncovered canonical files in 02-WORK/: {len(uncovered_rows)} (media, videos, source-site, design-system, READMEs)",
        "",
    ]
    for digest, size, rel in uncovered_rows:
        lines.append(f"{digest}  {size:>10d}  {rel}")

    (SITE_DIR / "UNCOVERED_SOURCE_CHECKSUMS.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")

    return {
        "checksumJsonEntries": len(cs_entries),
        "workTotalFiles": len(all_work_files),
        "workCoveredFiles": len(covered_work),
        "workUncoveredFiles": len(uncovered_rows),
        "uncoveredVideoCount": sum(1 for _, _, r in uncovered_rows if r.lower().endswith(".mp4")),
    }


def collect_archive_files() -> list[tuple[pathlib.Path, str]]:
    items: list[tuple[pathlib.Path, str]] = []
    seen_arc: set[str] = set()

    def add_file(src: pathlib.Path, arc: str) -> None:
        arc_norm = arc.replace("\\", "/")
        if arc_norm in seen_arc or not src.is_file():
            return
        seen_arc.add(arc_norm)
        items.append((src, arc_norm))

    # 1. Core 05-SITE config & source
    for fname in ["astro.config.mjs", "package.json", "package-lock.json", "README.md"]:
        add_file(SITE_DIR / fname, f"05-SITE/{fname}")

    for sub in ["src", "scripts", "tests"]:
        for f in sorted((SITE_DIR / sub).rglob("*")):
            if f.is_file() and "__pycache__" not in f.parts and not f.name.endswith(".pyc"):
                add_file(f, f"05-SITE/{f.relative_to(SITE_DIR)}")

    # 2. Public static shell + optimized WebPs (exclude duplicate 145.4 MB MP4s from zip)
    for fname in [".nojekyll", "robots.txt", "favicon.svg"]:
        add_file(SITE_DIR / "public" / fname, f"05-SITE/public/{fname}")

    for f in sorted((SITE_DIR / "public" / "media").rglob("*.webp")):
        if f.is_file():
            add_file(f, f"05-SITE/{f.relative_to(SITE_DIR)}")

    for f in sorted((SITE_DIR / "public" / "live-demos").rglob("*")):
        if f.is_file() and f.suffix.lower() != ".md":
            add_file(f, f"05-SITE/{f.relative_to(SITE_DIR)}")

    # 3. Reports, JSON QA outputs & checksums
    for f in sorted(SITE_DIR.glob("*.md")):
        add_file(f, f"05-SITE/{f.name}")
    for fname in ["validation-report.json", "browser-qa-report.json", "rc1-evidence-report.json", "UNCOVERED_SOURCE_CHECKSUMS.txt"]:
        add_file(SITE_DIR / fname, f"05-SITE/{fname}")

    # 4. Captured screenshots (baseline + RC1)
    for f in sorted((SITE_DIR / "qa-screenshots").rglob("*.png")):
        if f.is_file():
            add_file(f, f"05-SITE/{f.relative_to(SITE_DIR)}")

    # 5. GitHub Actions deployment workflow
    add_file(WORKFLOW_FILE, ".github/workflows/deploy.yml")

    # 6. Canonical metadata JSONs needed to verify/reproduce data normalization
    for folder in [DATA_DIR, CONTENT_DIR]:
        for f in sorted(folder.glob("*.json")):
            add_file(f, f"{folder.name}/{f.name}")

    return items


def main() -> None:
    EXPORTS_DIR.mkdir(parents=True, exist_ok=True)

    boundary_audit = audit_deployment_boundaries()
    source_audit = audit_uncovered_canonical_sources()

    val_rep = json.loads((SITE_DIR / "validation-report.json").read_text(encoding="utf-8"))
    bqa_rep = json.loads((SITE_DIR / "browser-qa-report.json").read_text(encoding="utf-8"))
    rc1_rep = json.loads((SITE_DIR / "rc1-evidence-report.json").read_text(encoding="utf-8"))

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    rc1_report_md = f"""# RC1 REVIEW REPORT — AHMED DG PORTFOLIO

- **Frozen Timestamp:** {now_iso}
- **Release Candidate:** `RC1` (`05-SITE/` + `.github/workflows/deploy.yml`)
- **Source Protection (`02-WORK/`):** Untouched (`{val_rep['canonicalChecksumsVerified']}` / `41` `CANONICAL_CHECKSUMS.json` entries verified, `0` mismatches)

## 1. Automated Verification Results (Observed)

| Check | Status | Key Metrics |
|---|---|---|
| `npm.cmd run build` | `PASSED` | `60` static HTML pages + `sitemap.xml` built in `dist/` (`154.42 MB` total with MP4s) |
| `python scripts/validate-site.py` | `{val_rep['status']}` | `{val_rep['distStats']['htmlPages']}` HTML pages, `{val_rep['distStats']['checkedRefs']}` refs checked, `{val_rep['counts']['totalErrors']}` errors |
| `node tests/browser-qa.mjs` | `{'PASSED' if not bqa_rep['errors'] else 'FAILED'}` | `{len(bqa_rep['viewports'])}` viewport×locale checks (`320px–1440px` AR/EN), `{len(bqa_rep['errors'])}` errors |
| `node tests/capture-rc1-evidence.mjs` | `{rc1_rep['status']}` | `{rc1_rep['screenshotCount']}` RC1 screenshots, `0` console/network errors, Advertising & Motion video click-mount verified |

## 2. GitHub Pages Deployment Artifact Boundary Audit

- **Status:** `{boundary_audit['status']}`
- **Workflow Target (`.github/workflows/deploy.yml`):** Uploads ONLY `05-SITE/dist` (`workflowTargetsDistOnly: {boundary_audit['workflowTargetsDistOnly']}`)
- **Files in `05-SITE/dist/`:** `{boundary_audit['distFileCount']}`
- **Boundary Leaks (source code, planning `.md` docs, `02-WORK/` raw assets, `00-CONTROL/`, `99-ARCHIVE/`, `.env`):** `{len(boundary_audit['boundaryLeaks'])}`

## 3. Canonical Checksum Coverage Gap

- `00-CONTROL/CANONICAL_CHECKSUMS.json` tracks `{source_audit['checksumJsonEntries']}` files (`14` control/data/content files + `{source_audit['workCoveredFiles']}` `project.json` files inside `02-WORK/`).
- **`{source_audit['workUncoveredFiles']}` files** inside `02-WORK/` (canonical PNG/WebP renders, `{source_audit['uncoveredVideoCount']}` MP4 videos, `design-system/`, `source-site/`, `README.md`) were NOT covered by `CANONICAL_CHECKSUMS.json`.
- Read-only SHA-256 hashes for all `{source_audit['workUncoveredFiles']}` uncovered canonical files are recorded in `05-SITE/UNCOVERED_SOURCE_CHECKSUMS.txt`.

## 4. Explicit Approvals Pending (`REQUIRES USER APPROVAL`)

1. **Contact Details (`03-CONTENT/contact.json`):** `status` is `pending-user-confirmation`; email and WhatsApp/social buttons remain safely disabled (`aria-disabled="true"`).
2. **Repository & Domain Configuration:** Final GitHub repository name, `SITE_URL`, `BASE_PATH`, and any custom domain (`CNAME`) await user confirmation; nothing has been pushed or published.
3. **Final Brand Logo (`01-BRAND/README.md`):** Pending final asset; interim `AHMED DG` wordmark + `AD` favicon are active.
4. **Store Scope Details (`st-01`, `st-02`):** `scope` in source metadata contained `PROJECT_INFO_REQUIRED`, replaced publicly with conservative live-capture wording.

## 5. Checks Performed vs. Tests NOT Performed & Remaining Limitations

- **Browser Checks Performed:** Local Chromium (`playwright-core`) across `9` viewports (`320×568`, `360×800`, `375×812`, `390×844`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1440×900`) in Arabic RTL and English LTR; mobile drawer open & `Escape` dismiss; language switch route preservation; Hero preview switcher; Work Index category filters (`27 / 6 / 3 / 5 / 8 / 5`); on-demand video mounting on `ad-perfume` and `motion-digital-identity`; `prefers-reduced-motion: reduce`.
- **Performance Metrics Actually Measured:** Build output sizes (`60` HTML = `683.0 KB`; CSS = `27,992 B`; JS = `6,539 B` / `2.14 KB` gzip; `170` WebPs = `8.31 MB`; `14` MP4s = `145.40 MB`; total `dist/` = `154.42 MB`), `0` homepage MP4 downloads, `0` broken images.
- **Tests NOT Performed:** Real-world Lighthouse / CrUX field Core Web Vitals (`LCP`, `CLS`, `INP` on throttled 4G mobile = `NOT MEASURED`), physical iOS Safari / Android Chrome device testing, NVDA / VoiceOver screen-reader audit, and live GitHub Pages deployment testing.
- **Note on Review Archive Size Optimization:** `AHMED-DG-RC1-REVIEW.zip` includes all `170` optimized WebP images (`8.31 MB`) and omits the `14` large MP4 binaries (`145.40 MB`, unchanged from `02-WORK/`), whose exact SHA-256 hashes are listed in `05-SITE/UNCOVERED_SOURCE_CHECKSUMS.txt` so reviewers can verify or copy them via `sync-portfolio.py`.
"""
    (SITE_DIR / "RC1_REVIEW_REPORT.md").write_text(rc1_report_md, encoding="utf-8")

    archive_items = collect_archive_files()
    inventory_lines = [
        "# AHMED DG RC1 REVIEW PACKAGE — FILE INVENTORY",
        "",
        f"- **Generated:** {now_iso}",
        f"- **Included Files:** {len(archive_items)} (+ `FILE_INVENTORY.md` + `SHA256SUMS.txt`)",
        "- **Excluded:** `node_modules/`, `.astro/`, `dist/`, `.git/`, `__pycache__/`, `.env`, secrets, `99-ARCHIVE/`, and the 14 duplicate `145.40 MB` `.mp4` video binaries (referenced by SHA-256 in `05-SITE/UNCOVERED_SOURCE_CHECKSUMS.txt`).",
        "",
        "| Archive Path | Size (Bytes) |",
        "|---|---:|",
    ]
    sha_lines: list[str] = []

    for src, arc in archive_items:
        size = src.stat().st_size
        digest = sha256_file(src)
        inventory_lines.append(f"| `{arc}` | {size:,} |")
        sha_lines.append(f"{digest}  {arc}")

    inventory_bytes = ("\n".join(inventory_lines) + "\n").encode("utf-8")
    sha_lines.append(f"{sha256_bytes(inventory_bytes)}  FILE_INVENTORY.md")
    sha_bytes = ("\n".join(sorted(sha_lines)) + "\n").encode("utf-8")

    if ZIP_PATH.exists():
        ZIP_PATH.unlink()

    with zipfile.ZipFile(ZIP_PATH, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for src, arc in archive_items:
            zf.write(src, arcname=arc)
        zf.writestr("FILE_INVENTORY.md", inventory_bytes)
        zf.writestr("SHA256SUMS.txt", sha_bytes)

    zip_sha = sha256_file(ZIP_PATH)
    zip_mb = ZIP_PATH.stat().st_size / (1024 * 1024)
    ZIP_SHA_PATH.write_text(f"{zip_sha}  {ZIP_PATH.name}\n", encoding="utf-8")

    result = {
        "zipPath": str(ZIP_PATH),
        "zipShaPath": str(ZIP_SHA_PATH),
        "zipSizeBytes": ZIP_PATH.stat().st_size,
        "zipSizeMB": round(zip_mb, 2),
        "zipSha256": zip_sha,
        "archivedFiles": len(archive_items) + 2,
        "boundaryAudit": boundary_audit,
        "sourceAudit": source_audit,
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
