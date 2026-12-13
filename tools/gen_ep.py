"""python3 gen_ep.py N : create ep folder (copy of ep05 code), script.json, DRAFT.md, COVER_PROMPT.md, parts/q.js + head.js"""
import sys, os, json, subprocess
sys.path.insert(0, os.path.dirname(__file__)); from eps import EPS, LET, NUM
N = int(sys.argv[1]); E = EPS[N]; root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ep = os.path.join(root, E['slug']); os.makedirs(ep, exist_ok=True)
subprocess.run(['rsync', '-a', '--exclude', 'renders', '--exclude', 'review', '--exclude', 'rv', '--exclude', 'clips', '--exclude', 'data/*', '--exclude', 'DRAFT.md', '--exclude', 'COVER_PROMPT.md', '--exclude', 'cover_raw.png', '--exclude', 'script.json', '--exclude', 'script.txt', '--exclude', 'parts', os.path.join(root, 'ep05-al-quran') + '/', ep + '/'], check=True)
NUMW = {'10': 'sepuluh', '11': 'sebelas', '12': 'dua belas', '13': 'tiga belas', '4': 'empat', '3': 'tiga', '2': 'dua', '6': 'enam', '100': 'seratus', '1000': 'seribu', '500': 'lima ratus', '27': 'dua puluh tujuh'}
def spk(s): return NUMW.get(s, s.replace(' AS', ' alaihissalam').replace(' ﷺ', '').replace('TIDAK', 'tidak').replace('...?', '?').replace(' (bulan yang dihormati)', ''))
lines = [dict(text=f"Kuiz Muslim! Lima soalan tentang {E['topic']}. Berapa yang anda boleh jawab?", caps=f"Kuiz Muslim! | Lima soalan | tentang {E['topic']}. | Berapa yang | anda boleh jawab?")]
for k, q in enumerate(E['qs']):
    opts = ' '.join(f"{LET[i]}, {spk(o)}." for i, o in enumerate(q['o']))
    lines.append(dict(text=f"Soalan {NUM[k]}. {spk(q['q'])} {opts}", nocap=True, gap=5.3))
    lines.append(dict(text=q['say'], caps=q['caps'], gap=0.5))
lines.append(dict(text='Berapa markah anda? Tulis di ruangan komen.', caps='Berapa markah anda? | Tulis di | ruangan komen.'))
json.dump(dict(title=f"Kuiz Muslim #{N}: {E['title']}", voice='revolab:ahmad-642668a6', lead=0.2, outro=0.6, gap=0.25, music='none', sources=[q['src'] for q in E['qs']], lines=lines), open(os.path.join(ep, 'script.json'), 'w'), ensure_ascii=False, indent=1)
# draft
d = [f"# Kuiz Muslim #{N}: {E['title']} (diluluskan awal oleh pengguna, 2026-12-13)\n", "Format sama: 5 soalan, kiraan 5 s senyap, jawapan + kad sumber. Suara Revolab Ahmad ×1.2. Tiada narasi Arab.\n",
     "| # | Soalan | A | B | C | D | Jawapan | Sumber (disemak) |", "|---|---|---|---|---|---|---|---|"]
for k, q in enumerate(E['qs']):
    d.append(f"| {k+1} | {q['q']} | " + ' | '.join(q['o']) + f" | **{LET[q['a']]}** | {q['src']} |")
d.append("\n## Skrip\n"); d += [f"{i+1}. {l['text']}" for i, l in enumerate(lines)]
open(os.path.join(ep, 'DRAFT.md'), 'w').write('\n'.join(d) + '\n')
w, y = E['cover']
open(os.path.join(ep, 'COVER_PROMPT.md'), 'w').write(f"""# Kuiz Muslim #{N}: cover prompt
Generated on ImagineArt (nano-banana-pro, 9:16, 2K) with `cover-concepts/ai/raw1.png` as reference.

```
{'{PROMPT}'}
```

Text added locally: badge KUIZ MUSLIM #{N}, white "{w}", yellow "{y}", sticker "JAWAB DALAM 5 SAAT".
""".replace('{PROMPT}', cover_prompt := f"Use the boy in the reference image as the character (same face, white kopiah, light green baju Melayu), but a completely new scene. Pixar-style 3D animated film still, vertical 9:16. The boy is {E['cover_img']}. Bright cheerful colours, cinematic lighting, shallow depth of field, high detail. The boy fills the lower-middle of the frame; the upper third is soft and simple with empty space for a title. Absolutely no text, no letters, no numbers, no writing, no Arabic script anywhere in the image. No other people."))
P = os.path.join(ep, 'parts'); os.makedirs(P, exist_ok=True)
qa = ',\n'.join("  { li: %d, q: %s, o: %s, a: %d, src: %s, tag: %s }" % (2*k+1, json.dumps(q['q'], ensure_ascii=False), json.dumps(q['o'], ensure_ascii=False), q['a'], json.dumps(q['src'], ensure_ascii=False), json.dumps(LET[q['a']] + ' · ' + q['o'][q['a']].upper(), ensure_ascii=False)) for k, q in enumerate(E['qs']))
open(os.path.join(P, 'q.js'), 'w').write(f"const Q = [\n{qa},\n];\nconst EP = {N}, HOOK = {json.dumps(E['hook'])};\n")
open(os.path.join(P, 'head.js'), 'w').write(f"// KUIZ MUSLIM #{N}: {E['title'].upper()} (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2)\n// Answer shots: see ANS block.\n")
open(os.path.join(P, 'cover_prompt.txt'), 'w').write(cover_prompt)
print(ep)
