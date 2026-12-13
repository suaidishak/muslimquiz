"""Build the narration track and timing files from ONE AUDIO CLIP PER SCRIPT LINE (Revolab Malay, ElevenLabs, or the
user's own recordings) instead of Kokoro. Use it when the voice is not English or not made by voice.py.

  scripts/py clips_timing.py <project> <clips_dir>        clips named s1.wav, s2.wav … (any ffmpeg-readable format;
                                                          s1 = script.json line 0). revolab_tts.sh makes exactly these.
Writes data/narration.wav, data/lines.json (exact line times) and data/words.json (word times ESTIMATED inside each line
by letter count, so Wd('word', line) still works for any language). Uses script.json lead / gap / per-line gap / outro.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile

SR = 24000


def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    loud = np.where(np.abs(x) > 0.01)[0]                          # trim leading/trailing silence
    return x[max(0, loud[0] - int(0.03 * SR)): loud[-1] + int(0.06 * SR)] if len(loud) else x


def main():
    P, C = Path(sys.argv[1]), Path(sys.argv[2])
    S = json.loads((P / 'script.json').read_text())
    out = [np.zeros(int(S.get('lead', 0.5) * SR))]; t = len(out[0]) / SR; lines, words = [], []
    for i, ln in enumerate(S['lines']):
        f = next((p for p in sorted(C.glob(f's{i + 1}.*'))), None)
        if f is None: sys.exit(f'missing clip for line {i} ({C}/s{i + 1}.wav)')
        x = load(f); n = len(x) / SR
        lines.append({'i': i, 'text': ln['text'], 'start': round(t, 3), 'end': round(t + n, 3)})
        ws = ln['text'].split(); w8 = np.array([len(w.strip('.,!?;:"')) + 1.5 for w in ws]); edges = np.concatenate([[0], np.cumsum(w8)]) / w8.sum() * n
        for k, w in enumerate(ws): words.append({'w': w, 'line': i, 's': round(t + edges[k], 3), 'e': round(t + edges[k + 1] - 0.02, 3)})
        gap = np.zeros(int(float(ln.get('gap', S.get('gap', 0.25))) * SR)); out += [x, gap]; t += n + len(gap) / SR
        print(f'{i:2d} {lines[-1]["start"]:6.2f}-{lines[-1]["end"]:6.2f}  {ln["text"]}')
    out.append(np.zeros(int(float(S.get('outro', 1.2)) * SR)))
    y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9; dur = len(y) / SR
    (P / 'data').mkdir(exist_ok=True)
    wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(dur, 3), 'voice': f'clips:{C.name}', 'lines': lines}, indent=1))
    (P / 'data/words.json').write_text(json.dumps(words, indent=1))
    print(f'data/narration.wav ({dur:.2f} s) + lines.json + words.json (estimated word times)')


if __name__ == '__main__':
    main()
