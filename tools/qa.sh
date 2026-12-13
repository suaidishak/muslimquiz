#!/bin/bash
# usage: tools/qa.sh <ep dir> [offset=1.8] -> review/qa_sheet.jpg (one question frame + mid of each answer)
set -euo pipefail
cd "${1:?Usage: bash tools/qa.sh <episode folder> [offset]}"
test -f data/lines.json || { echo "Missing data/lines.json: generate narration first." >&2; exit 1; }
OFF=${2:-1.8}; mkdir -p review/qa; rm -f review/qa/*.jpg
TS=$(python3 -c "
import json;L=json.load(open('data/lines.json'))['lines']
print(' '.join(['%.2f'%(L[1]['end']-0.5)]+['%.2f'%(L[i]['start']+$OFF) for i in (2,4,6,8,10)]))")
for t in $TS; do node tools/capture.mjs frames review/qa $t >/dev/null 2>&1; done
python3 - <<'PY'
from PIL import Image; import glob
fs=sorted(glob.glob('review/qa/*.jpg'),key=lambda f:float(f.split('t')[-1][:-4]))
s=Image.new('RGB',(270*len(fs),480))
for i,f in enumerate(fs): s.paste(Image.open(f).resize((270,480)),(270*i,0))
s.save('review/qa_sheet.jpg')
PY
