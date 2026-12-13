#!/bin/bash
# usage: revolab_tts.sh <project_dir> <voice_id> [language=ms] [model=nada-1.0-pro]
# Reads <dir>/script.txt (one sentence per line) -> <dir>/rv/s1.wav ... and prints each duration.
# Key: $REVOLAB_API_KEY, or a file at $REVOLAB_KEY_FILE (default: .revolab_key in the repo root). Never printed, never committed.
D="${1:?project dir}"; VOICE="${2:?voice_id}"; LANG_CODE="${3:-ms}"; MODEL="${4:-nada-1.0-pro}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
KEYFILE="${REVOLAB_KEY_FILE:-$ROOT/.revolab_key}"
if [ -n "$REVOLAB_API_KEY" ]; then K="$REVOLAB_API_KEY"; else K=$(tr -d ' \n\r' < "$KEYFILE") || { echo "No Revolab key: set REVOLAB_API_KEY or create .revolab_key" >&2; exit 1; }; fi
mkdir -p "$D/rv"; i=0; total=0
while IFS= read -r line; do
  [ -z "$line" ] && continue; i=$((i+1))
  python3 -c "
import json,sys
print(json.dumps({'model':sys.argv[2],'text':sys.argv[1],'voice_id':sys.argv[3],'language':sys.argv[4],'speed':float(sys.argv[5]),'output_format':'wav'}))" "$line" "$MODEL" "$VOICE" "$LANG_CODE" "${SPEED:-1.0}" > "$D/rv/b$i.json"
  curl -s -o "$D/rv/s$i.wav" -X POST https://api.revolab.ai/v1/tts -H "Authorization: Bearer $K" -H "Content-Type: application/json" -d @"$D/rv/b$i.json"
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/rv/s$i.wav" 2>/dev/null)
  echo "$i ${dur:-FAILED (check key/voice; response may be JSON error)}"
done < "$D/script.txt"
