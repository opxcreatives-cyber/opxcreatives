#!/bin/bash
# OPX CREATIVES - Update Media (double-click this file on a Mac)
cd "$(dirname "$0")" || exit 1
echo "=================================================="
echo "  OPX CREATIVES  |  Update Media"
echo "=================================================="
echo ""
if command -v python3 >/dev/null 2>&1; then
  python3 ./update_media.py "$@"
elif command -v python >/dev/null 2>&1; then
  python ./update_media.py "$@"
else
  echo "[ERROR] Python 3 was not found on this Mac."
  echo ""
  echo "Install it from https://www.python.org/downloads/ (or run: brew install python)"
  echo "and open this file again."
fi
echo ""
read -r -p "Press Return to close this window..." _
