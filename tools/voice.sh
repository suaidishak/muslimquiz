#!/bin/bash
# usage: tools/voice.sh <ep dir>   (script.json must exist) -> script.txt, rv/, clips/ (x1.2), data/lines.json
set -e; T="$(cd "$(dirname "$0")" && pwd)"; cd "$1"
python3 -c "import json;[print(l['text']) for l in json.load(open('script.json'))['lines']]" > script.txt
bash "$T/vendor/revolab_tts.sh" . "${VOICE_ID:-ahmad-642668a6}"
mkdir -p clips; for f in rv/s*.wav; do ffmpeg -y -v error -i $f -filter:a atempo=1.2 clips/$(basename $f); done
python3 "$T/vendor/clips_timing.py" . clips 2>&1 | tail -1
