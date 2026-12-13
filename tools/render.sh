#!/bin/bash
# usage: tools/render.sh <ep dir> "<video name>"
set -euo pipefail
EP_DIR=${1:?Usage: bash tools/render.sh <episode folder> <video name>}
VIDEO_NAME=${2:?Usage: bash tools/render.sh <episode folder> <video name>}
cd "$EP_DIR"
python3 - <<'PY'
import shutil, sys
free = shutil.disk_usage('.').free
if free < 512 * 1024**2:
    sys.exit(f"Not enough free disk space ({free / 1024**2:.0f} MB available); free at least 1 GB and retry.")
PY
mkdir -p review renders
node tools/capture.mjs cues 2>&1 | tail -1; python3 tools/mix.py . 2>&1 | tail -1
V="renders/$VIDEO_NAME.mp4"
PARTIAL="renders/$VIDEO_NAME.partial-$$.mp4"
trap 'rm -f "$PARTIAL"' EXIT
if ! node tools/capture.mjs video "$PARTIAL" > review/render.log 2>&1; then
  tail -n 12 review/render.log >&2
  exit 1
fi
ffprobe -v error -show_entries format=duration -of csv=p=0 "$PARTIAL" >/dev/null
mv -f "$PARTIAL" "$V"
tail -c 80 review/render.log; echo
ffmpeg -nostats -i "$V" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | tail -1
ffmpeg -y -v error -i "$V" -vf "fps=1,scale=135:240,tile=12x8" -frames:v 1 review/all.jpg
