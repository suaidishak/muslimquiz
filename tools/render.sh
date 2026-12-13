#!/bin/bash
# usage: tools/render.sh <ep dir> "<video name>"
cd "$1"; node tools/capture.mjs cues 2>&1 | tail -1; python3 tools/mix.py . 2>&1 | tail -1; mkdir -p renders
V="renders/$2.mp4"; node tools/capture.mjs video "$V" > review/render.log 2>&1; tail -c 80 review/render.log; echo
ffmpeg -nostats -i "$V" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | tail -1
ffmpeg -y -v error -i "$V" -vf "fps=1,scale=135:240,tile=12x8" -frames:v 1 review/all.jpg
