# REPRODUCTION GUIDE — AHMED DG PORTFOLIO (RC1)

Follow these exact steps to reproduce the static build, run all automated validation and Chromium QA suites, and preview the site from the authorized workspace (`Ahmed-DG-Portfolio-CLEAN/`).

## Prerequisites

- **Node.js:** `v22+` (verified on `v26.13.1`)
- **Python:** `3.10+` with `Pillow` (`PIL`) installed (verified on `Python 3.14.2`)
- **Browser QA (optional for screenshot/DOM runs):** Google Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`

> **Windows PowerShell Note:** On Windows machines where `npm.ps1` is blocked by ExecutionPolicy, invoke `npm.cmd` instead of `npm`.

---

## 1. Install Dependencies

From `Ahmed-DG-Portfolio-CLEAN/05-SITE/`:

```powershell
cd "c:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN\05-SITE"
npm.cmd ci
```

*(Or `npm ci` on macOS/Linux.)*

---

## 2. Synchronize & Normalize Canonical Data + Media (Read-Only from `02-WORK/`, `03-CONTENT/`, `04-DATA/`)

This step reads the canonical workspace metadata, optimizes all 170 portfolio images into `05-SITE/public/media/*.webp`, copies the 14 canonical MP4 videos, and generates `src/data/normalized-projects.json` + `src/data/site-content.json` without modifying `02-WORK/`:

```powershell
python scripts/sync-portfolio.py
```

---

## 3. Build the Static Production Site (`05-SITE/dist/`)

### A. Root-Domain Hosting (`BASE_PATH=/`)

```powershell
npm.cmd run build
```

### B. Repository Subpath Hosting (`BASE_PATH=/<repo-name>/`)

```powershell
$env:SITE_URL = "https://<username>.github.io"
$env:BASE_PATH = "/<repo-name>/"
npm.cmd run build
```

*(Clear `$env:BASE_PATH` with `Remove-Item Env:BASE_PATH` before returning to root-domain testing.)*

---

## 4. Run Automated Validation & Browser QA Suites

```powershell
# 1. Data integrity, 02-WORK/ SHA-256 checksums, e-c-d static hygiene, and dist/ link verification
python scripts/validate-site.py

# 2. 9-viewport x 2-locale Chromium DOM, interaction, and filter QA
node tests/browser-qa.mjs

# 3. Full RC1 evidence screenshot capture across all required views & video playback
node tests/capture-rc1-evidence.mjs
```

---

## 5. Preview the Production Build Locally

```powershell
npm.cmd run preview
```

Open the printed localhost URL (e.g., `http://localhost:4321/ar/` or `http://localhost:4321/en/`).
