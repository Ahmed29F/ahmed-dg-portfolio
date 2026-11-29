#!/usr/bin/env python3
"""
Automated Data Integrity, Source Protection, Build Link Check, and e-c-d Static Hygiene Audit
for Ahmed DG Portfolio (05-SITE/).
"""

from __future__ import annotations

import hashlib
import json
import os
import pathlib
import re
import sys
from html.parser import HTMLParser
from urllib.parse import unquote

SITE_DIR = pathlib.Path(__file__).resolve().parent.parent
WORKSPACE_ROOT = SITE_DIR.parent
SRC_DIR = SITE_DIR / "src"
DIST_DIR = SITE_DIR / "dist"
CHECKSUMS_FILE = WORKSPACE_ROOT / "00-CONTROL" / "CANONICAL_CHECKSUMS.json"
NORMALIZED_FILE = SRC_DIR / "data" / "normalized-projects.json"

EXPECTED_CATEGORIES = {
    "web": 6,
    "stores": 3,
    "product-visuals": 5,
    "advertising": 8,
    "motion": 5,
}
EXPECTED_FEATURED = [
    "lp-05",
    "lp-06",
    "lp-03",
    "watch-verne",
    "perfume-solith",
    "ad-perfume",
    "ad-shemagh",
    "st-02",
]
BANNED_TERMS = [
    "pv-01",
    "pv-02",
    "pv-03",
    "pv-04",
    "pv-05",
    "pv-06",
    "ad-01",
    "st-03",
    "mazagg",
    "vigitex",
    "فيجيتكس",
    "PROJECT_INFO_REQUIRED",
    "نقلة نوعية",
    "في عالمنا المتسارع",
    "تجربة لا تُنسى",
    "Game-changer",
    "Elevate your brand",
]
BANNED_NEON_HEX = [
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#06b6d4",
    "#22d3ee",
    "#ec4899",
    "#f43f5e",
]
PHYSICAL_CSS_PATTERNS = [
    re.compile(r"\bmargin-left\s*:", re.I),
    re.compile(r"\bmargin-right\s*:", re.I),
    re.compile(r"\bpadding-left\s*:", re.I),
    re.compile(r"\bpadding-right\s*:", re.I),
    re.compile(r"\bborder-left\s*:", re.I),
    re.compile(r"\bborder-right\s*:", re.I),
    re.compile(r"\btext-align\s*:\s*(left|right)\b", re.I),
    re.compile(r"(?<![a-z-])(left|right)\s*:\s*[^;]+;", re.I),
]
BANNED_EMOJIS = ["🔥", "🚀", "⚡", "✨", "🛡️", "🧠"]


class AssetLinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_dict = dict(attrs)
        if tag in ("a", "link") and attr_dict.get("href"):
            self.refs.append((tag, attr_dict["href"] or ""))
        if tag in ("img", "script", "source") and attr_dict.get("src"):
            self.refs.append((tag, attr_dict["src"] or ""))
        for k in ("data-img", "data-href", "data-video-src", "data-video-poster", "data-world-img"):
            if attr_dict.get(k):
                self.refs.append((tag, attr_dict[k] or ""))


def sha256_file(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def check_data_integrity() -> list[str]:
    errors: list[str] = []
    projects = json.loads(NORMALIZED_FILE.read_text(encoding="utf-8"))
    if len(projects) != 27:
        errors.append(f"Expected 27 projects, got {len(projects)}")
    ids = [p["id"] for p in projects]
    if len(set(ids)) != 27:
        errors.append("Duplicate project IDs detected")
    cats: dict[str, int] = {}
    for p in projects:
        cats[p["siteCategory"]] = cats.get(p["siteCategory"], 0) + 1
    if cats != EXPECTED_CATEGORIES:
        errors.append(f"Category mismatch: {cats} != {EXPECTED_CATEGORIES}")
    for fid in EXPECTED_FEATURED:
        if fid not in ids:
            errors.append(f"Missing featured ID: {fid}")
    return errors


def check_canonical_checksums() -> tuple[list[str], int]:
    errors: list[str] = []
    entries = json.loads(CHECKSUMS_FILE.read_text(encoding="utf-8"))
    checked = 0
    for item in entries:
        fp = WORKSPACE_ROOT / item["path"]
        if not fp.exists():
            errors.append(f"Canonical file missing: {item['path']}")
            continue
        actual = sha256_file(fp)
        if actual != item["sha256"]:
            errors.append(f"Checksum modified: {item['path']}")
        checked += 1
    return errors, checked


def check_static_hygiene() -> list[str]:
    errors: list[str] = []
    for f in SRC_DIR.rglob("*"):
        if not f.is_file() or f.suffix.lower() not in (".css", ".astro", ".ts", ".js"):
            continue
        text = f.read_text(encoding="utf-8")
        rel = str(f.relative_to(SITE_DIR)).replace("\\", "/")

        if f.suffix.lower() == ".css":
            for pat in PHYSICAL_CSS_PATTERNS:
                if pat.search(text):
                    errors.append(f"Physical CSS leak in {rel}: {pat.pattern}")
            if "transition: all" in text or "transition:all" in text:
                errors.append(f"Banned 'transition: all' in {rel}")
            if "scroll-behavior: smooth" in text:
                errors.append(f"Banned 'scroll-behavior: smooth' in {rel}")

        if f.suffix.lower() == ".astro":
            if 'class="mobile-nav-drawer is-open"' in text or "is-open" in re.findall(r'class="[^"]*"', text):
                errors.append(f"Hardcoded .is-open class in HTML template {rel}")

        low = text.lower()
        for hx in BANNED_NEON_HEX:
            if hx in low:
                errors.append(f"Banned neon hex {hx} in {rel}")
        if "feturbulence" in low:
            errors.append(f"Banned feTurbulence in {rel}")
        for em in BANNED_EMOJIS:
            if em in text:
                errors.append(f"Banned raw UI emoji {em} in {rel}")
        if re.search(r"\b(TODO|FIXME)\b", text):
            errors.append(f"TODO/FIXME stub in {rel}")
        # Check for placeholder ellipsis comments
        if "// ..." in text or "/* ... */" in text:
            errors.append(f"Placeholder ellipsis comment in {rel}")
        for term in BANNED_TERMS:
            if term.lower() in low:
                errors.append(f"Banned/excluded term '{term}' found in {rel}")

    return errors


def check_dist_build(base_path: str) -> tuple[list[str], dict[str, int]]:
    errors: list[str] = []
    if not DIST_DIR.exists():
        return ["05-SITE/dist directory does not exist"], {}

    required_files = [
        ".nojekyll",
        "404.html",
        "robots.txt",
        "sitemap.xml",
        "index.html",
        "ar/index.html",
        "en/index.html",
        "ar/work/index.html",
        "en/work/index.html",
    ]
    for rf in required_files:
        if not (DIST_DIR / rf).exists():
            errors.append(f"Missing required dist file: {rf}")

    projects = json.loads(NORMALIZED_FILE.read_text(encoding="utf-8"))
    for p in projects:
        for loc in ("ar", "en"):
            target = DIST_DIR / loc / "work" / p["slug"] / "index.html"
            if not target.exists():
                errors.append(f"Missing project page: {loc}/work/{p['slug']}/index.html")

    html_files = list(DIST_DIR.rglob("*.html"))
    base_norm = base_path if base_path.endswith("/") else base_path + "/"
    link_count = 0

    for hf in html_files:
        raw = hf.read_text(encoding="utf-8")
        low = raw.lower()
        for term in BANNED_TERMS:
            if term.lower() in low:
                errors.append(f"Excluded/banned term '{term}' leaked into built HTML: {hf.relative_to(DIST_DIR)}")
        if "c:\\users\\" in low or "/users/ahmed/" in low:
            errors.append(f"Local filesystem path leaked into {hf.relative_to(DIST_DIR)}")

        parser = AssetLinkParser()
        parser.feed(raw)
        for tag, ref in parser.refs:
            if not ref or ref.startswith(("http://", "https://", "mailto:", "tel:", "#", "data:")):
                continue
            link_count += 1
            clean = unquote(ref.split("#")[0].split("?")[0])
            if not clean:
                continue
            if clean.startswith("/"):
                if base_norm != "/" and clean.startswith(base_norm):
                    clean = "/" + clean[len(base_norm):]
                elif base_norm != "/":
                    errors.append(f"Missing basePath '{base_norm}' on ref '{ref}' in {hf.relative_to(DIST_DIR)}")
                    continue
                rel = clean.lstrip("/")
                if not rel:
                    candidate = DIST_DIR / "index.html"
                else:
                    candidate = DIST_DIR / rel
                    if candidate.is_dir():
                        candidate = candidate / "index.html"
            else:
                candidate = (hf.parent / clean).resolve()
                if candidate.is_dir():
                    candidate = candidate / "index.html"
            if not candidate.exists():
                errors.append(f"Broken ref '{ref}' (resolved '{candidate}') in {hf.relative_to(DIST_DIR)}")

    return errors, {"htmlPages": len(html_files), "checkedRefs": link_count}


def main() -> None:
    base_path = os.environ.get("BASE_PATH", "/")
    data_errs = check_data_integrity()
    cs_errs, cs_count = check_canonical_checksums()
    hygiene_errs = check_static_hygiene()
    dist_errs, dist_stats = check_dist_build(base_path)

    all_errors = data_errs + cs_errs + hygiene_errs + dist_errs
    report = {
        "status": "PASSED" if not all_errors else "FAILED",
        "basePath": base_path,
        "canonicalChecksumsVerified": cs_count,
        "distStats": dist_stats,
        "counts": {
            "dataErrors": len(data_errs),
            "checksumErrors": len(cs_errs),
            "hygieneErrors": len(hygiene_errs),
            "distErrors": len(dist_errs),
            "totalErrors": len(all_errors),
        },
        "errors": all_errors,
    }
    (SITE_DIR / "validation-report.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print(json.dumps(report, ensure_ascii=False, indent=2))
    if all_errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
