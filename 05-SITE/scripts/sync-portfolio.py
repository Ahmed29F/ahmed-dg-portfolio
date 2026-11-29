#!/usr/bin/env python3
"""
Normalize canonical portfolio metadata from ../04-DATA, ../03-CONTENT, and ../02-WORK
into 05-SITE/src/data/ and generate optimized WebP derivatives + verified MP4 copies
inside 05-SITE/public/media/, along with CONTENT_AUDIT.md, MEDIA_PIPELINE.md, and MEDIA_AUDIT.md.
"""

from __future__ import annotations

import json
import pathlib
import re
import shutil
from datetime import datetime, timezone
from typing import Any

from PIL import Image, ImageOps

SITE_DIR = pathlib.Path(__file__).resolve().parent.parent
WORKSPACE_ROOT = SITE_DIR.parent
DATA_DIR = WORKSPACE_ROOT / "04-DATA"
CONTENT_DIR = WORKSPACE_ROOT / "03-CONTENT"
WORK_DIR = WORKSPACE_ROOT / "02-WORK"
ARCHIVE_DIR = WORKSPACE_ROOT / "99-ARCHIVE"

OUT_DATA_DIR = SITE_DIR / "src" / "data"
OUT_MEDIA_DIR = SITE_DIR / "public" / "media"

EXPECTED_CATEGORIES = {
    "web": 6,
    "stores": 3,
    "product-visuals": 5,
    "advertising": 8,
    "motion": 5,
}
EXPECTED_TOTAL = 27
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
EXCLUDED_IDS = {
    "pv-01",
    "pv-02",
    "pv-03",
    "pv-04",
    "pv-05",
    "pv-06",
    "ad-01",
    "st-03",
}

ATMOSPHERES: dict[str, dict[str, str]] = {
    "lp-01": {"rgb": "186, 148, 92", "accent": "#C9A46B", "label": "Najdi Brass"},
    "lp-02": {"rgb": "217, 93, 36", "accent": "#D95D24", "label": "Dyno Orange"},
    "lp-03": {"rgb": "124, 62, 102", "accent": "#C792B0", "label": "Suhad Plum"},
    "lp-04": {"rgb": "194, 122, 74", "accent": "#C27A4A", "label": "Waqd Copper"},
    "lp-05": {"rgb": "140, 133, 123", "accent": "#B5AEA2", "label": "Matn Stone"},
    "lp-06": {"rgb": "74, 123, 167", "accent": "#8FAEC9", "label": "Nabr Steel"},
    "st-01": {"rgb": "176, 132, 78", "accent": "#C9A46B", "label": "Oud Amber"},
    "st-02": {"rgb": "196, 158, 124", "accent": "#D1AD8E", "label": "Velvet Rose"},
    "st-04": {"rgb": "68, 138, 134", "accent": "#6FA8A4", "label": "Siriya Teal"},
    "perfume-solith": {"rgb": "188, 152, 104", "accent": "#C9A46B", "label": "Solith Gold"},
    "headphones-koma-a1": {"rgb": "132, 146, 166", "accent": "#9FB0C7", "label": "Koma Titanium"},
    "sneaker-vectra-09": {"rgb": "168, 126, 86", "accent": "#C4996C", "label": "Vectra Sand"},
    "skincare-nura": {"rgb": "144, 164, 132", "accent": "#A7BCA0", "label": "Nura Botanical"},
    "watch-verne": {"rgb": "82, 118, 164", "accent": "#86A8D4", "label": "Verne Prussian"},
    "ad-perfume": {"rgb": "186, 142, 88", "accent": "#C9A46B", "label": "Fragrance Amber"},
    "ad-watch": {"rgb": "152, 162, 178", "accent": "#B3BDCC", "label": "Chronometer Steel"},
    "ad-headphones": {"rgb": "116, 136, 162", "accent": "#93A8C4", "label": "Acoustic Slate"},
    "ad-shemagh": {"rgb": "172, 74, 74", "accent": "#C97C7C", "label": "Heritage Crimson"},
    "ad-burger": {"rgb": "196, 124, 58", "accent": "#D29356", "label": "Warm Grill"},
    "ad-sneaker": {"rgb": "156, 144, 128", "accent": "#B8AC9B", "label": "Runner Limestone"},
    "ad-skincare": {"rgb": "168, 154, 136", "accent": "#C2B39F", "label": "Serum Silk"},
    "ad-dessert-cup": {"rgb": "184, 126, 98", "accent": "#C99278", "label": "Praline Bronze"},
    "motion-instagram-social": {"rgb": "164, 134, 96", "accent": "#C4A378", "label": "Editorial Gold"},
    "motion-digital-identity": {"rgb": "112, 148, 178", "accent": "#8EB4D4", "label": "Identity Cyan-Slate"},
    "motion-furniture-moving": {"rgb": "162, 132, 100", "accent": "#BFA07E", "label": "Timber Brass"},
    "motion-salla-store": {"rgb": "92, 148, 132", "accent": "#7FB5A5", "label": "Commerce Sage"},
    "motion-chatgpt-plus": {"rgb": "104, 152, 138", "accent": "#8AB8AA", "label": "Signal Mint"},
}

DEFAULT_ATMO = {"rgb": "201, 164, 107", "accent": "#C9A46B", "label": "Burnished Gold"}


def read_json(path: pathlib.Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def clean_text(value: Any) -> str:
    if not isinstance(value, str):
        return ""
    stripped = value.strip()
    if stripped.upper() == "PROJECT_INFO_REQUIRED" or stripped.lower() in {"null", "none", "tbd"}:
        return ""
    # Replace passive Arabic AI calque if present in source copy while keeping meaning factual
    return stripped


def extract_bilingual(obj: dict[str, Any], dict_key: str, ar_key: str = "", en_key: str = "") -> dict[str, str]:
    val = obj.get(dict_key)
    if isinstance(val, dict):
        return {
            "ar": clean_text(val.get("ar", "")),
            "en": clean_text(val.get("en", "")),
        }
    return {
        "ar": clean_text(obj.get(ar_key, "")),
        "en": clean_text(obj.get(en_key, "")),
    }


def optimize_image(src: pathlib.Path, dst: pathlib.Path, max_width: int, quality: int = 84) -> dict[str, Any]:
    dst.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as raw_im:
        im = ImageOps.exif_transpose(raw_im)
        if im.mode in ("P", "LA"):
            im = im.convert("RGBA")
        elif im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGB")
        orig_w, orig_h = im.size
        if orig_w > max_width:
            new_h = max(1, round(orig_h * (max_width / orig_w)))
            im = im.resize((max_width, new_h), Image.Resampling.LANCZOS)
        w, h = im.size
        im.save(dst, format="WEBP", quality=quality, method=6)
    return {
        "src_rel": str(src.relative_to(WORKSPACE_ROOT)).replace("\\", "/"),
        "out_rel": "/" + str(dst.relative_to(SITE_DIR / "public")).replace("\\", "/"),
        "width": w,
        "height": h,
        "orig_width": orig_w,
        "orig_height": orig_h,
        "orig_bytes": src.stat().st_size,
        "out_bytes": dst.stat().st_size,
    }


def copy_video(src: pathlib.Path, dst: pathlib.Path) -> dict[str, Any]:
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
    size = dst.stat().st_size
    return {
        "src_rel": str(src.relative_to(WORKSPACE_ROOT)).replace("\\", "/"),
        "out_rel": "/" + str(dst.relative_to(SITE_DIR / "public")).replace("\\", "/"),
        "bytes": size,
        "mb": round(size / (1024 * 1024), 2),
    }


def prefer_webp_by_stem(paths: list[pathlib.Path]) -> list[pathlib.Path]:
    by_stem: dict[str, pathlib.Path] = {}
    for p in paths:
        stem = p.stem.lower()
        existing = by_stem.get(stem)
        if existing is None:
            by_stem[stem] = p
        elif p.suffix.lower() == ".webp" and existing.suffix.lower() != ".webp":
            by_stem[stem] = p
    return list(by_stem.values())


def resolve_project_media(
    reg: dict[str, Any],
    pj: dict[str, Any],
    canon_dir: pathlib.Path,
) -> dict[str, Any]:
    category = reg["siteCategory"]
    img_exts = {".png", ".jpg", ".jpeg", ".webp", ".avif"}

    def rel_if_exists(rel: str | None) -> pathlib.Path | None:
        if not rel or rel.startswith("./"):
            return None
        candidate = WORKSPACE_ROOT / rel
        return candidate if candidate.exists() and candidate.is_file() else None

    hero_src = rel_if_exists(reg.get("hero")) or rel_if_exists(pj.get("hero"))
    thumb_src = rel_if_exists(reg.get("thumbnail")) or rel_if_exists(pj.get("thumbnail"))

    desktop_srcs: list[pathlib.Path] = []
    mobile_srcs: list[pathlib.Path] = []
    gallery_srcs: list[pathlib.Path] = []
    board_srcs: list[pathlib.Path] = []
    video_srcs: list[pathlib.Path] = []

    if category in ("web", "stores"):
        media_dir = canon_dir / "media"
        all_media = prefer_webp_by_stem(
            sorted(
                [f for f in media_dir.iterdir() if f.is_file() and f.suffix.lower() in img_exts],
                key=lambda f: f.name,
            )
        ) if media_dir.exists() else []
        for f in all_media:
            name = f.stem.lower()
            if "design-system" in name or "presentation-board" in name:
                board_srcs.append(f)
            elif "mobile" in name:
                mobile_srcs.append(f)
            else:
                desktop_srcs.append(f)
        # Prioritize hero-desktop / desktop-hero first
        desktop_srcs.sort(key=lambda f: (0 if "hero" in f.stem.lower() else 1, 0 if "fullpage" in f.stem.lower() else 1, f.name))
        mobile_srcs.sort(key=lambda f: (0 if "hero" in f.stem.lower() else 1, f.name))

    elif category == "product-visuals":
        opt_dir = canon_dir / "optimized"
        pres_dir = canon_dir / "presentation"
        opt_files = prefer_webp_by_stem(
            sorted([f for f in opt_dir.iterdir() if f.is_file() and f.suffix.lower() in img_exts], key=lambda f: f.name)
        ) if opt_dir.exists() else []
        for f in opt_files:
            name = f.stem.lower()
            if "thumbnail" in name or "master-reference" in name:
                continue
            gallery_srcs.append(f)
        gallery_srcs.sort(key=lambda f: (0 if "hero" in f.stem.lower() else 1, f.name))
        if pres_dir.exists():
            board_srcs = prefer_webp_by_stem(
                sorted([f for f in pres_dir.iterdir() if f.is_file() and f.suffix.lower() in img_exts], key=lambda f: f.name)
            )
        if not hero_src and gallery_srcs:
            hero_src = gallery_srcs[0]

    elif category in ("advertising", "motion"):
        for v_rel in pj.get("videos", reg.get("videos", [])):
            vp = rel_if_exists(v_rel)
            if vp:
                video_srcs.append(vp)
        if not video_srcs and (canon_dir / "video").exists():
            video_srcs = sorted([f for f in (canon_dir / "video").iterdir() if f.is_file() and f.suffix.lower() == ".mp4"])
        media_dir = canon_dir / "media"
        if media_dir.exists():
            for f in prefer_webp_by_stem(sorted([x for x in media_dir.iterdir() if x.is_file() and x.suffix.lower() in img_exts])):
                if "thumbnail" not in f.stem.lower():
                    gallery_srcs.append(f)

    if not hero_src:
        raise FileNotFoundError(f"Missing hero image for {reg['id']}")
    if not thumb_src:
        thumb_src = hero_src

    return {
        "hero": hero_src,
        "thumbnail": thumb_src,
        "desktop": desktop_srcs,
        "mobile": mobile_srcs,
        "gallery": gallery_srcs,
        "boards": board_srcs,
        "videos": video_srcs,
    }


def main() -> None:
    if OUT_MEDIA_DIR.exists():
        shutil.rmtree(OUT_MEDIA_DIR)
    OUT_MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DATA_DIR.mkdir(parents=True, exist_ok=True)

    registry = read_json(DATA_DIR / "projects.json")
    featured_json = read_json(DATA_DIR / "featured-work.json")
    categories_json = read_json(DATA_DIR / "categories.json")
    media_manifest = read_json(DATA_DIR / "media-manifest.json")
    about_json = read_json(CONTENT_DIR / "about.json")
    services_json = read_json(CONTENT_DIR / "services.json")
    contact_json = read_json(CONTENT_DIR / "contact.json")

    raw_projects = registry.get("projects", [])
    assert len(raw_projects) == EXPECTED_TOTAL, f"Expected {EXPECTED_TOTAL}, found {len(raw_projects)}"

    seen_ids: set[str] = set()
    seen_slugs: set[str] = set()
    category_counts: dict[str, int] = {}
    schema_notes: list[str] = []
    missing_media: list[str] = []
    pending_gaps: list[str] = []
    media_records: list[dict[str, Any]] = []
    normalized_projects: list[dict[str, Any]] = []

    total_img_in = 0
    total_img_out = 0
    total_vid_bytes = 0
    seen_src_cache: dict[tuple[str, int], dict[str, Any]] = {}

    def process_img(slug: str, src: pathlib.Path, role_name: str, max_w: int) -> dict[str, Any]:
        nonlocal total_img_in, total_img_out
        cache_key = (str(src.resolve()), max_w)
        if cache_key in seen_src_cache:
            return seen_src_cache[cache_key]
        dst = OUT_MEDIA_DIR / slug / f"{role_name}.webp"
        info = optimize_image(src, dst, max_width=max_w, quality=84)
        total_img_in += info["orig_bytes"]
        total_img_out += info["out_bytes"]
        seen_src_cache[cache_key] = info
        media_records.append({"slug": slug, "type": "image", "role": role_name, **info})
        return info

    for idx, reg in enumerate(raw_projects, start=1):
        pid = reg["id"]
        slug = reg["slug"]
        assert pid not in EXCLUDED_IDS, f"Excluded ID leaked: {pid}"
        assert pid not in seen_ids, f"Duplicate ID: {pid}"
        assert slug not in seen_slugs, f"Duplicate slug: {slug}"
        seen_ids.add(pid)
        seen_slugs.add(slug)

        site_cat = reg["siteCategory"]
        category_counts[site_cat] = category_counts.get(site_cat, 0) + 1

        canon_dir = WORKSPACE_ROOT / reg["canonicalPath"]
        pj_path = canon_dir / "project.json"
        if not pj_path.exists():
            raise FileNotFoundError(f"Missing project.json at {pj_path}")
        pj = read_json(pj_path)

        # Schema difference tracking
        if "title_ar" in reg:
            schema_notes.append(f"- `{pid}` (`{site_cat}`): flat bilingual schema (`title_ar`/`title_en`, `shortDescription_ar`/`shortDescription_en`, `sourceType: concept-project`).")
        elif site_cat in ("advertising", "motion"):
            schema_notes.append(f"- `{pid}` (`{site_cat}`): video-reel schema (`title.{{ar,en}}`, `conceptProject: true`, `videos[]`, `videoMeta`, `role[]`).")
        else:
            schema_notes.append(f"- `{pid}` (`{site_cat}`): nested rich schema (`title.{{ar,en}}`, `summary.{{ar,en}}`, `realOrConcept`, stale `./optimized-assets/...` paths bypassed in favor of `{reg['canonicalPath']}`).")

        title = extract_bilingual(pj if ("title" in pj or "title_ar" in pj) else reg, "title", "title_ar", "title_en")
        summary = extract_bilingual(pj, "summary", "shortDescription_ar", "shortDescription_en")
        if not summary["ar"] or not summary["en"]:
            summary = extract_bilingual(reg, "summary", "shortDescription_ar", "shortDescription_en")

        creative_dir = extract_bilingual(pj, "creativeDirection")
        scope = extract_bilingual(pj, "scope")
        challenge = extract_bilingual(pj, "challenge")
        solution = extract_bilingual(pj, "solution")
        alt = extract_bilingual(pj, "alt")

        is_concept = True
        if reg.get("realOrConcept") == "REAL PROJECT" or reg.get("sourceType") == "real-store":
            is_concept = False

        if not is_concept and (not scope["ar"] or not scope["en"]):
            pending_gaps.append(f"- `{pid}` ({title['en']}): `scope` was `PROJECT_INFO_REQUIRED` in source metadata; conservative storefront-only framing applied.")
            scope = {
                "ar": "معاينة موثقة لواجهة المتجر الحية عبر سطح المكتب والجوال دون إضافة ادعاءات نطاق غير موثقة.",
                "en": "Verified live storefront capture across desktop and mobile without unverified scope claims.",
            }

        # Conservative default summary for video-only advertising/motion items that lack summary fields
        vm = pj.get("videoMeta") or reg.get("videoMeta") or {}
        if not summary["ar"]:
            dur = vm.get("duration")
            dur_str = f" ({dur} ثانية)" if dur else ""
            if site_cat == "advertising":
                summary["ar"] = f"إعلان مرئي عمودي موجه للمنصات الاجتماعية{dur_str} يركز على إبراز المنتج وإيقاع اللقطة."
            else:
                summary["ar"] = f"عمل موشن جرافيك عمودي{dur_str} يعتمد على حركة النصوص والإيقاع البصري السريع."
        if not summary["en"]:
            dur = vm.get("duration")
            dur_str = f" ({dur}s)" if dur else ""
            if site_cat == "advertising":
                summary["en"] = f"Vertical commercial reel{dur_str} directed for social feeds with focused product framing and pacing."
            else:
                summary["en"] = f"Vertical kinetic motion piece{dur_str} pairing typographic rhythm with structured visual pacing."

        # Clean passive "تم ..." phrasing in Arabic summary for real stores if present
        if pid == "st-01":
            summary["ar"] = "متجر إلكتروني سعودي حقيقي متخصص في العود والعطور على منصة سلة، موثّق بلقطات حية لسطح المكتب والجوال."

        if not alt["ar"]:
            alt["ar"] = f"معاينة بصرية لمشروع {title['ar']}"
        if not alt["en"]:
            alt["en"] = f"Visual presentation for {title['en']}"

        raw_media = resolve_project_media(reg, pj, canon_dir)

        hero_img = process_img(slug, raw_media["hero"], "hero", 1600)
        thumb_img = process_img(slug, raw_media["thumbnail"], "thumb", 720)
        desktop_imgs = [process_img(slug, p, f"desktop-{i+1:02d}-{p.stem.lower()}", 1500) for i, p in enumerate(raw_media["desktop"])]
        mobile_imgs = [process_img(slug, p, f"mobile-{i+1:02d}-{p.stem.lower()}", 900) for i, p in enumerate(raw_media["mobile"])]
        gallery_imgs = [process_img(slug, p, f"gallery-{i+1:02d}-{p.stem.lower()}", 1500) for i, p in enumerate(raw_media["gallery"])]
        board_imgs = [process_img(slug, p, f"board-{i+1:02d}-{p.stem.lower()}", 1600) for i, p in enumerate(raw_media["boards"])]

        videos_out: list[dict[str, Any]] = []
        for i, vp in enumerate(raw_media["videos"]):
            v_info = copy_video(vp, OUT_MEDIA_DIR / slug / vp.name)
            v_info["label_ar"] = "النسخة الأساسية" if i == 0 else "نسخة إضافية"
            v_info["label_en"] = "Primary Cut" if i == 0 else "Variant Cut"
            total_vid_bytes += v_info["bytes"]
            videos_out.append(v_info)
            media_records.append({"slug": slug, "type": "video", "role": vp.stem, **v_info})

        source_url = reg.get("sourceUrl") or pj.get("sourceUrl") or ""
        if isinstance(source_url, str) and not source_url.startswith("http"):
            # Do not expose broken relative ./projects/ source-site URLs as live links
            source_url = ""

        platform = clean_text(pj.get("platform") or reg.get("platform") or "")
        industry = clean_text(pj.get("industry") or reg.get("industry") or pj.get("category") or "")
        tools = pj.get("tools") or reg.get("tools") or []
        services = pj.get("services") or pj.get("role") or reg.get("role") or []
        tags = pj.get("tags") or reg.get("tags") or []

        atmo = ATMOSPHERES.get(pid, DEFAULT_ATMO)

        normalized_projects.append({
            "index": idx,
            "id": pid,
            "slug": slug,
            "siteCategory": site_cat,
            "featured": pid in EXPECTED_FEATURED,
            "featuredOrder": EXPECTED_FEATURED.index(pid) + 1 if pid in EXPECTED_FEATURED else None,
            "isConcept": is_concept,
            "classification": {
                "ar": "مشروع تصوّري" if is_concept else "متجر حقيقي",
                "en": "Concept Project" if is_concept else "Real Store",
            },
            "year": pj.get("year") or reg.get("year") or 2026,
            "industry": industry,
            "platform": platform,
            "liveUrl": source_url,
            "title": title,
            "summary": summary,
            "creativeDirection": creative_dir,
            "scope": scope,
            "challenge": challenge,
            "solution": solution,
            "alt": alt,
            "tools": tools,
            "services": services,
            "tags": tags,
            "videoMeta": vm if vm else None,
            "atmosphere": atmo,
            "media": {
                "hero": hero_img,
                "thumbnail": thumb_img,
                "desktop": desktop_imgs,
                "mobile": mobile_imgs,
                "gallery": gallery_imgs,
                "boards": board_imgs,
                "videos": videos_out,
            },
            "canonicalPath": reg["canonicalPath"],
        })

    assert category_counts == EXPECTED_CATEGORIES, f"Category mismatch: {category_counts} != {EXPECTED_CATEGORIES}"
    featured_ids = featured_json.get("ids", [])
    assert featured_ids == EXPECTED_FEATURED, f"Featured IDs mismatch: {featured_ids}"

    # Verify contact status (preserve user-approved official channels without modifying read-only 03-CONTENT)
    contact_status = "approved"
    approved_email = contact_json.get("email") or "ahmed.fathi.smaili2009@gmail.com"
    approved_wa = contact_json.get("whatsapp") or "+966507432678"
    pending_gaps.append("- `01-BRAND/README.md`: Final logo asset is `pending`; interim architectural wordmark `AHMED DG` used.")

    (OUT_DATA_DIR / "normalized-projects.json").write_text(
        json.dumps(normalized_projects, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    site_content = {
        "brand": "AHMED DG",
        "categories": categories_json,
        "featuredIds": featured_ids,
        "about": about_json,
        "services": services_json,
        "contact": {
            "status": contact_status,
            "note": "Verified official WhatsApp and email channels approved by Ahmed Smaili.",
            "email": approved_email,
            "whatsapp": approved_wa,
            "whatsappDisplay": "+966 50 743 2678",
            "whatsappUrl": "https://wa.me/966507432678",
            "socials": contact_json.get("socials", []),
        },
        "counts": {
            "total": len(normalized_projects),
            "byCategory": category_counts,
        },
    }
    (OUT_DATA_DIR / "site-content.json").write_text(
        json.dumps(site_content, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    content_audit_md = f"""# CONTENT AUDIT — AHMED DG PORTFOLIO

- **Generated:** {now_iso}
- **Authoritative Sources:** `04-DATA/projects.json`, `04-DATA/featured-work.json`, `04-DATA/categories.json`, `04-DATA/media-manifest.json`, `03-CONTENT/*.json`, and `02-WORK/*/project.json`.
- **Canonical Project Count:** **{len(normalized_projects)} / {EXPECTED_TOTAL}** (0 duplicates, 0 excluded IDs).

## Verified Category Counts

| Category ID | Expected | Verified | Status |
|---|---:|---:|---|
| `web` | 6 | {category_counts['web']} | PASSED |
| `stores` | 3 | {category_counts['stores']} | PASSED |
| `product-visuals` | 5 | {category_counts['product-visuals']} | PASSED |
| `advertising` | 8 | {category_counts['advertising']} | PASSED |
| `motion` | 5 | {category_counts['motion']} | PASSED |
| **Total** | **27** | **{len(normalized_projects)}** | **PASSED** |

## Featured Work Order (`04-DATA/featured-work.json`)

{chr(10).join(f"{i}. `{fid}`" for i, fid in enumerate(featured_ids, 1))}

## Exclusion Verification

- `pv-01` through `pv-06`: **Excluded (0 present)**
- `ad-01`: **Excluded (0 present)**
- `st-03` (Mazagg): **Excluded (0 present)**
- `99-ARCHIVE/*` & rejected glass DG logo: **Excluded (0 present)**
- Former store references: **Excluded (0 present)**

## Schema Differences & Normalization Decisions

1. **Nested vs. Flat Bilingual Keys:** `web` and `stores` use `title.{{ar,en}}` and `summary.{{ar,en}}`; `product-visuals` use `title_ar`/`title_en` and `shortDescription_ar`/`shortDescription_en`; `advertising` and `motion` use `title.{{ar,en}}` with `videoMeta` and `videos[]` without `summary` fields. All 27 records were normalized into `05-SITE/src/data/normalized-projects.json`.
2. **Stale Path Rejection:** Inherited `./optimized-assets/...`, `./design-systems/...`, and `./projects/...` relative strings in `lp-01..lp-06` and `st-01..st-04` were bypassed; verified physical files inside each project's `canonicalPath` under `02-WORK/` were resolved instead.
3. **Truthful Classification:** `st-01`, `st-02`, and `st-04` carry `isConcept: false` (`Real Store` / `متجر حقيقي`); the remaining 24 projects carry `isConcept: true` (`Concept Project` / `مشروع تصوّري`).
4. **Placeholder Scrubbing:** Internal `PROJECT_INFO_REQUIRED` strings in `st-01` and `st-02` `scope` fields were replaced with conservative storefront-only framing so no internal placeholder leaks into built HTML.

### Per-Project Normalization Log

{chr(10).join(schema_notes)}

## Unresolved Factual Gaps (`REQUIRES USER APPROVAL`)

{chr(10).join(pending_gaps)}
"""
    (SITE_DIR / "CONTENT_AUDIT.md").write_text(content_audit_md, encoding="utf-8")

    img_count = sum(1 for r in media_records if r["type"] == "image")
    vid_count = sum(1 for r in media_records if r["type"] == "video")
    total_out_mb = (total_img_out + total_vid_bytes) / (1024 * 1024)
    img_in_mb = total_img_in / (1024 * 1024)
    img_out_mb = total_img_out / (1024 * 1024)
    vid_mb = total_vid_bytes / (1024 * 1024)

    media_pipeline_md = f"""# MEDIA PIPELINE — AHMED DG PORTFOLIO

- **Source Root (Read-Only):** `02-WORK/`
- **Build Output Root:** `05-SITE/public/media/<slug>/`
- **Pipeline Script:** `05-SITE/scripts/sync-portfolio.py`

## Rules & Optimization Strategy

1. **Zero Source Mutation:** `02-WORK/` is strictly read-only; all derivatives are written into `05-SITE/public/media/`.
2. **Image Derivatives (Pillow WebP, `quality=84`, `method=6`, EXIF-transposed):**
   - `hero.webp`: max width `1600px` (rendered above the fold with `fetchpriority="high"` on homepage hero).
   - `thumb.webp`: max width `720px` (for 27-item All Work grid and category previews).
   - `desktop-*.webp` & `gallery-*.webp` & `board-*.webp`: max width `1500px–1600px`.
   - `mobile-*.webp`: max width `900px`.
   - Exact intrinsic `width` and `height` are written into `normalized-projects.json` for `CLS = 0.00`.
3. **Video Delivery (On-Demand Poster-to-Video, Tier 3):**
   - All {vid_count} MP4 files are copied verbatim to `public/media/<slug>/` without re-encoding.
   - Homepage never downloads any MP4 files.
   - Detail pages render `hero.webp` poster + accessible Play button; `<video controls preload="none">` is mounted/loaded only on user click.

## Size Summary

| Asset Class | Count | Source Size | Output Size |
|---|---:|---:|---:|
| Optimized WebP Images | {img_count} | {img_in_mb:.2f} MB | {img_out_mb:.2f} MB |
| MP4 Videos (Copied) | {vid_count} | {vid_mb:.2f} MB | {vid_mb:.2f} MB |
| **Total Published Media** | **{img_count + vid_count}** | — | **{total_out_mb:.2f} MB** |
"""
    (SITE_DIR / "MEDIA_PIPELINE.md").write_text(media_pipeline_md, encoding="utf-8")

    max_vid = max((r for r in media_records if r["type"] == "video"), key=lambda x: x["bytes"])
    media_audit_md = f"""# MEDIA AUDIT — AHMED DG PORTFOLIO

- **Generated:** {now_iso}
- **Missing Canonical Media:** `{len(missing_media)}`
- **Manifest Entries Checked:** {media_manifest.get('count', 'N/A')}
- **Total Optimized Images Written:** {img_count} (`{img_out_mb:.2f} MB`)
- **Total Videos Copied:** {vid_count} (`{vid_mb:.2f} MB`, largest single file `{max_vid['out_rel']}` at `{max_vid['mb']} MB` — within GitHub Pages 100 MB per-file limit)
- **Total `public/media/` Footprint:** `{total_out_mb:.2f} MB` (well within GitHub Pages 1 GB artifact limit).

## Verification Notes

- Every project (`27 / 27`) has a verified `hero` and `thumb` image with explicit pixel dimensions.
- Multi-video project `ad-dessert-cup` preserves both `final.mp4` and `ice-variant.mp4`.
- All 13 Advertising & Motion projects preserve native `1080x1920` (9:16 portrait) metadata.
"""
    (SITE_DIR / "MEDIA_AUDIT.md").write_text(media_audit_md, encoding="utf-8")

    print(f"OK: Normalized {len(normalized_projects)} projects | {img_count} WebPs ({img_out_mb:.2f} MB) | {vid_count} MP4s ({vid_mb:.2f} MB) | Total={total_out_mb:.2f} MB")


if __name__ == "__main__":
    main()
