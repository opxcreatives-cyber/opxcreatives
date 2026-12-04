#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
OPX CREATIVES - Automatic Media Scanner
=======================================

Scans the video folders, reads the file names and writes a manifest that the
website loads at runtime. No HTML, CSS or JavaScript ever has to be edited to
add a new video.

    Drop video  ->  assets/videos/short/   (or  assets/videos/long/)
    (optional)  ->  assets/videos/short/posters/   same file name, .jpg
    Run         ->  Update Media.bat   (Windows)  /  update-media.command  (Mac)
    Refresh     ->  the website

FILE NAMING
-----------
    <title>__<category>.<ext>          e.g.  podcast-edit__podcast.mp4
    - everything before the double underscore becomes the video title
    - everything after it becomes the category
    - a file without "__" still works, it is filed under "Uncategorized"
    - titles starting with "sample-" or "demo-" are flagged as sample media
      and the website shows a small SAMPLE tag on them

SUPPORTED VIDEO TYPES
---------------------
    .mp4 (recommended)  .webm  .m4v  .mov
    Note: .mov does not play in every browser. Export .mp4 (H.264/AAC) for the web.

POSTERS
-------
    A poster is optional. Put an image with the same file name (any of
    .jpg .jpeg .webp .png .avif) inside the matching "posters" folder.
    Without a poster the website shows the first frame of the video.

Only the Python standard library is used, so Python 3.7+ is enough.
"""

from __future__ import annotations

import argparse
import datetime
import json
import os
import re
import sys
from pathlib import Path
from urllib.parse import quote

SCRIPT_VERSION = "1.0.0"

VIDEO_TYPES = {
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".m4v": "video/x-m4v",
    ".mov": "video/quicktime",
}
# Browser preference when the same clip exists in several formats.
SOURCE_ORDER = [".mp4", ".webm", ".m4v", ".mov"]
POSTER_EXTS = [".jpg", ".jpeg", ".webp", ".png", ".avif"]
IGNORED_NAMES = {".ds_store", "thumbs.db", "desktop.ini", ".gitkeep"}

# Size thresholds (megabytes). Bigger files still work, they are just slow.
DEFAULT_MAX_SHORT_MB = 25.0
DEFAULT_MAX_LONG_MB = 150.0

SMALL_WORDS = {
    "a", "an", "and", "as", "at", "by", "for", "from", "in", "into", "of",
    "on", "or", "the", "to", "vs", "with",
}
ACRONYMS = {
    "UGC", "OPX", "AI", "B2B", "B2C", "SaaS", "POV", "FAQ", "CTA", "KPI",
    "ROI", "CEO", "CMO", "DJ", "VFX", "CGI", "3D", "2D", "HD", "4K", "8K",
    "UI", "UX", "PR", "HR", "TV", "LED", "SUV", "EV", "DIY", "SOP", "ADS",
    "Q1", "Q2", "Q3", "Q4", "NYC", "LA", "UK", "USA", "UAE", "EU",
}
SAMPLE_PREFIXES = ("sample-", "sample_", "demo-", "demo_")

WINDOWS_LAUNCHER = "Update Media.bat"
MAC_LAUNCHER = "update-media.command"


# --------------------------------------------------------------------------- #
# Small helpers
# --------------------------------------------------------------------------- #

def natural_key(text: str):
    """Sort 'clip2' before 'clip10' while staying safe for mixed strings."""
    parts = re.split(r"(\d+)", text)
    return [(0, int(p)) if p.isdigit() else (1, p.lower()) for p in parts if p != ""]


def humanize(slug: str) -> str:
    """'motion-graphics' -> 'Motion Graphics', 'ugc-ad' -> 'UGC Ad'."""
    words = [w for w in re.split(r"[-_\s.]+", slug.strip()) if w]
    out = []
    for index, word in enumerate(words):
        upper = word.upper()
        if upper in ACRONYMS:
            out.append(upper)
        elif index > 0 and word.lower() in SMALL_WORDS:
            out.append(word.lower())
        else:
            out.append(word[:1].upper() + word[1:])
    return " ".join(out)


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.strip().lower())
    return slug.strip("-") or "uncategorized"


def url_path(relative: Path) -> str:
    """Site-root relative POSIX path with URL-safe segments."""
    return "/".join(quote(part) for part in relative.parts)


def human_size(num_bytes: int) -> str:
    size = float(num_bytes)
    for unit in ("B", "KB", "MB", "GB"):
        if size < 1024 or unit == "GB":
            return f"{size:.0f} {unit}" if unit == "B" else f"{size:.1f} {unit}"
        size /= 1024
    return f"{size:.1f} GB"


def is_sample(slug: str) -> bool:
    lowered = slug.lower()
    return lowered.startswith(SAMPLE_PREFIXES)


# --------------------------------------------------------------------------- #
# Project layout
# --------------------------------------------------------------------------- #

def find_assets_root(script_dir: Path, explicit: str | None) -> Path:
    """
    Supports both layouts:
      - plain static site :  ./assets/...
      - Vite project      :  ./public/assets/...   (served at /assets/...)
    """
    if explicit:
        return Path(explicit).expanduser().resolve()

    candidates = [script_dir / "assets", script_dir / "public" / "assets"]
    for candidate in candidates:
        if (candidate / "videos").is_dir():
            return candidate.resolve()

    # Nothing exists yet: create the structure where it belongs.
    if (script_dir / "public").is_dir() or (script_dir / "package.json").is_file():
        return (script_dir / "public" / "assets").resolve()
    return (script_dir / "assets").resolve()


def ensure_structure(assets_root: Path) -> None:
    folders = [
        "videos/short/posters",
        "videos/long/posters",
        "images",
        "logos",
        "projects",
        "css",
        "js",
    ]
    for folder in folders:
        (assets_root / folder).mkdir(parents=True, exist_ok=True)


# --------------------------------------------------------------------------- #
# Scanning
# --------------------------------------------------------------------------- #

def index_posters(posters_dir: Path) -> dict:
    """Map of lower-cased file stem -> poster path (best extension wins)."""
    index = {}
    if not posters_dir.is_dir():
        return index
    for entry in posters_dir.iterdir():
        if not entry.is_file() or entry.name.startswith("."):
            continue
        ext = entry.suffix.lower()
        if ext not in POSTER_EXTS:
            continue
        stem = entry.stem.lower()
        current = index.get(stem)
        if current is None or POSTER_EXTS.index(ext) < POSTER_EXTS.index(current.suffix.lower()):
            index[stem] = entry
    return index


def scan_folder(assets_root: Path, kind: str, max_mb: float, warnings: list) -> list:
    """Return manifest entries for one folder ("short" or "long")."""
    folder = assets_root / "videos" / kind
    posters_dir = folder / "posters"
    posters = index_posters(posters_dir)
    site_root = assets_root.parent

    if not folder.is_dir():
        warnings.append(f"{kind}: folder '{folder}' does not exist yet")
        return []

    # Group files by stem so clip.mp4 + clip.webm become one entry with two sources.
    groups: dict = {}
    ignored = []
    for entry in folder.iterdir():
        if not entry.is_file() or entry.name.startswith("."):
            continue
        if entry.name.lower() in IGNORED_NAMES:
            continue
        ext = entry.suffix.lower()
        if ext not in VIDEO_TYPES:
            ignored.append(entry.name)
            continue
        groups.setdefault(entry.stem, []).append(entry)

    if ignored:
        warnings.append(
            f"{kind}: ignored {len(ignored)} unsupported file(s): "
            + ", ".join(sorted(ignored)[:5])
            + (" ..." if len(ignored) > 5 else "")
        )

    entries = []
    seen_titles = {}
    for stem in sorted(groups, key=natural_key):
        files = sorted(groups[stem], key=lambda p: SOURCE_ORDER.index(p.suffix.lower()))
        primary = files[0]
        ext = primary.suffix.lower()
        size = primary.stat().st_size

        if size == 0:
            warnings.append(f"{kind}/{primary.name}: file is empty and was skipped")
            continue

        # ---- title + category from the file name -------------------------- #
        if "__" in stem:
            raw_title, raw_category = stem.split("__", 1)
            raw_category = raw_category.replace("__", "-")
        else:
            raw_title, raw_category = stem, "uncategorized"
            warnings.append(
                f"{kind}/{primary.name}: no '__category' in the file name, "
                "filed under 'Uncategorized'"
            )
        raw_title = raw_title.strip(" -_")
        raw_category = raw_category.strip(" -_")
        if not raw_title:
            raw_title = stem
            warnings.append(f"{kind}/{primary.name}: empty title before '__', using the file name")
        if not raw_category:
            raw_category = "uncategorized"
            warnings.append(f"{kind}/{primary.name}: empty category after '__', filed under 'Uncategorized'")

        title_slug = slugify(raw_title)
        category = slugify(raw_category)
        title = humanize(raw_title)

        duplicate_of = seen_titles.get((title.lower(), category))
        if duplicate_of:
            warnings.append(
                f"{kind}/{primary.name}: same title and category as '{duplicate_of}'"
            )
        seen_titles[(title.lower(), category)] = primary.name

        # ---- poster ------------------------------------------------------- #
        poster = posters.get(stem.lower())
        if poster is None:
            for candidate_ext in POSTER_EXTS:  # poster sitting next to the video
                alongside = folder / (stem + candidate_ext)
                if alongside.is_file():
                    poster = alongside
                    break
        if poster is None:
            warnings.append(
                f"{kind}/{primary.name}: no poster image found "
                f"(add '{stem}.jpg' to '{posters_dir.name}/' - the site will use the first frame)"
            )

        # ---- size + format warnings --------------------------------------- #
        if size > max_mb * 1024 * 1024:
            warnings.append(
                f"{kind}/{primary.name}: {human_size(size)} is larger than the "
                f"{max_mb:.0f} MB guideline - consider a smaller export"
            )
        if ext == ".mov":
            warnings.append(
                f"{kind}/{primary.name}: .mov does not play in every browser, "
                "export .mp4 (H.264/AAC) for the web"
            )

        sources = [
            {"src": url_path(entry.relative_to(site_root)), "type": VIDEO_TYPES[entry.suffix.lower()]}
            for entry in files
        ]

        entries.append({
            "id": f"{kind}/{stem}",
            "kind": kind,
            "title": title,
            "slug": title_slug,
            "category": category,
            "categoryLabel": humanize(raw_category),
            "file": primary.name,
            "src": sources[0]["src"],
            "sources": sources,
            "poster": url_path(poster.relative_to(site_root)) if poster else None,
            "ext": ext.lstrip("."),
            "sizeBytes": size,
            "sample": is_sample(title_slug),
        })

    return entries


# --------------------------------------------------------------------------- #
# Manifest
# --------------------------------------------------------------------------- #

def build_manifest(assets_root: Path, max_short_mb: float, max_long_mb: float) -> tuple:
    warnings: list = []
    short = scan_folder(assets_root, "short", max_short_mb, warnings)
    long = scan_folder(assets_root, "long", max_long_mb, warnings)
    manifest = {
        "generator": f"update_media.py v{SCRIPT_VERSION}",
        "generatedAt": datetime.datetime.now().astimezone().replace(microsecond=0).isoformat(),
        "counts": {"short": len(short), "long": len(long)},
        "short": short,
        "long": long,
    }
    return manifest, warnings


def render_manifest(manifest: dict) -> str:
    body = json.dumps(manifest, ensure_ascii=False, indent=2)
    return (
        "/*\n"
        " * OPX CREATIVES - media manifest\n"
        " * AUTO-GENERATED by update_media.py. Do not edit this file by hand:\n"
        " * your changes would be overwritten the next time the media is updated.\n"
        " *\n"
        " * To add a video: drop it into assets/videos/short/ (name it\n"
        " * title__category.mp4), optionally add a poster image, then run\n"
        " * Update Media.bat (Windows) or update-media.command (Mac) and refresh.\n"
        " */\n"
        f"window.OPX_MEDIA = {body};\n"
    )


def write_manifest(assets_root: Path, manifest: dict) -> Path:
    out = assets_root / "js" / "media.js"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(render_manifest(manifest), encoding="utf-8", newline="\n")
    return out


# --------------------------------------------------------------------------- #
# Double-click launchers
# --------------------------------------------------------------------------- #

def windows_launcher() -> str:
    lines = [
        "@echo off",
        "setlocal",
        "title OPX Creatives - Update Media",
        'cd /d "%~dp0"',
        "echo ==================================================",
        "echo   OPX CREATIVES  ^|  Update Media",
        "echo ==================================================",
        "echo.",
        'set "PY="',
        'where py >nul 2>nul && set "PY=py -3"',
        'if not defined PY (where python >nul 2>nul && set "PY=python")',
        'if not defined PY (where python3 >nul 2>nul && set "PY=python3")',
        "if not defined PY (",
        "  echo [ERROR] Python 3 was not found on this computer.",
        "  echo.",
        "  echo Install it from https://www.python.org/downloads/ and tick",
        "  echo \"Add python.exe to PATH\" during setup, then run this file again.",
        "  echo.",
        "  pause",
        "  exit /b 1",
        ")",
        '%PY% "%~dp0update_media.py" %*',
        "echo.",
        "pause",
    ]
    return "\r\n".join(lines) + "\r\n"


def mac_launcher() -> str:
    return (
        "#!/bin/bash\n"
        "# OPX CREATIVES - Update Media (double-click this file on a Mac)\n"
        'cd "$(dirname "$0")" || exit 1\n'
        "echo \"==================================================\"\n"
        "echo \"  OPX CREATIVES  |  Update Media\"\n"
        "echo \"==================================================\"\n"
        "echo \"\"\n"
        "if command -v python3 >/dev/null 2>&1; then\n"
        "  python3 ./update_media.py \"$@\"\n"
        "elif command -v python >/dev/null 2>&1; then\n"
        "  python ./update_media.py \"$@\"\n"
        "else\n"
        "  echo \"[ERROR] Python 3 was not found on this Mac.\"\n"
        "  echo \"\"\n"
        "  echo \"Install it from https://www.python.org/downloads/ (or run: brew install python)\"\n"
        "  echo \"and open this file again.\"\n"
        "fi\n"
        "echo \"\"\n"
        "read -r -p \"Press Return to close this window...\" _\n"
    )


def write_launchers(script_dir: Path) -> list:
    written = []
    win = script_dir / WINDOWS_LAUNCHER
    mac = script_dir / MAC_LAUNCHER
    win.write_text(windows_launcher(), encoding="ascii", newline="")
    written.append(win)
    mac.write_text(mac_launcher(), encoding="utf-8", newline="\n")
    try:
        mode = mac.stat().st_mode
        mac.chmod(mode | 0o111)  # make it double-clickable on macOS / Linux
    except OSError:
        pass
    written.append(mac)
    return written


# --------------------------------------------------------------------------- #
# Command line
# --------------------------------------------------------------------------- #

def poster_stats(entries: list) -> str:
    with_poster = sum(1 for e in entries if e["poster"])
    return f"{with_poster}/{len(entries)} posters"


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(
        description="Scan the OPX Creatives video folders and regenerate assets/js/media.js",
    )
    parser.add_argument("--root", help="path to the assets folder (default: auto-detect)")
    parser.add_argument("--max-short-mb", type=float, default=DEFAULT_MAX_SHORT_MB,
                        help=f"size warning threshold for short videos (default {DEFAULT_MAX_SHORT_MB:.0f} MB)")
    parser.add_argument("--max-long-mb", type=float, default=DEFAULT_MAX_LONG_MB,
                        help=f"size warning threshold for long videos (default {DEFAULT_MAX_LONG_MB:.0f} MB)")
    parser.add_argument("--no-launchers", action="store_true",
                        help="do not (re)create Update Media.bat / update-media.command")
    parser.add_argument("--check", action="store_true",
                        help="do not write anything; exit 1 if the manifest is out of date")
    parser.add_argument("--quiet", action="store_true", help="only print warnings and errors")
    args = parser.parse_args(argv)

    script_dir = Path(__file__).resolve().parent
    assets_root = find_assets_root(script_dir, args.root)
    ensure_structure(assets_root)

    manifest, warnings = build_manifest(assets_root, args.max_short_mb, args.max_long_mb)
    out_path = assets_root / "js" / "media.js"
    rendered = render_manifest(manifest)

    if args.check:
        # Compare the content, ignoring the generation timestamp.
        def without_timestamp(text: str):
            try:
                data = json.loads(text[text.index("window.OPX_MEDIA = ") + len("window.OPX_MEDIA = "):].rstrip().rstrip(";"))
            except (ValueError, AttributeError):
                return None
            data.pop("generatedAt", None)
            return data

        expected = without_timestamp(rendered)
        current = without_timestamp(out_path.read_text(encoding="utf-8")) if out_path.is_file() else None
        if expected is not None and current == expected:
            print("[OK] media.js is up to date.")
            return 0
        print("[!] media.js is out of date. Run Update Media.")
        return 1

    write_manifest(assets_root, manifest)
    launchers = [] if args.no_launchers else write_launchers(script_dir)

    if not args.quiet:
        try:
            shown_root = assets_root.relative_to(script_dir)
        except ValueError:
            shown_root = assets_root
        print("==================================================")
        print("  OPX CREATIVES  |  Update Media")
        print("==================================================")
        print(f"  Assets folder : {shown_root}")
        print(f"  Short videos  : {len(manifest['short'])}  ({poster_stats(manifest['short'])})")
        print(f"  Long videos   : {len(manifest['long'])}  ({poster_stats(manifest['long'])})")
        print(f"  Manifest      : {out_path}")
        for launcher in launchers:
            print(f"  Launcher      : {launcher.name}")

    if warnings:
        print("")
        print(f"[!] {len(warnings)} warning(s):")
        for warning in warnings:
            print(f"    - {warning}")

    if not args.quiet:
        print("")
        if manifest["short"]:
            print("[OK] Done. Refresh the website to see the new videos.")
        else:
            print("[i] No short videos found. Drop files into the short folder and run this again.")

    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        sys.exit(130)
