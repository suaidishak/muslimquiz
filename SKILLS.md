# Skill: make a Kuiz Muslim episode

This is the runbook for one new episode, from topic to posted files. All paths are relative to the repo root, and `N` is the episode number. Episodes 6–10 were made exactly this way, so read one of them (e.g. `ep10-kalendar-islam/`) as a worked example.

> Read [AGENTS.md](AGENTS.md) and [docs/CONTENT_RULES.md](docs/CONTENT_RULES.md) first. The content rules block publishing.

---

## 1. Pick a topic and write 5 questions

- Check [docs/EPISODES.md](docs/EPISODES.md) so no question repeats.
- Each question has:
  - text (Malay)
  - 4 options
  - the correct index `a` (0–3)
  - a source string
  - the spoken answer line `say`
  - its caption chunks `caps`
- **Vary the answer letter** across the 5 questions (e.g. B, C, A, D, B).
- Distractors must be plausible and on-topic. A good trap works well, e.g. four surahs named after animals.
- Options a reader might mistake for the truth must still be clearly wrong by the source.
- Add the episode to `tools/eps.py` as `EPS[N] = dict(...)`, using episodes 6–10 as the model:
  - `slug`, `title`, `hook` (upper-case tag on the title card), `topic` (spoken: "Lima soalan tentang …"), `tags` (hashtags)
  - `cover` = (WHITE line, YELLOW line), the cover's 2-line title, which must not reveal an answer
  - `cover_img` = one sentence describing the boy's pose and scene for the AI cover
  - `qs` = the 5 questions

**`caps` rules.** Captions are matched to the spoken words by the **first word of each chunk**. Split with ` | `, and every chunk's first word must appear in the spoken `say` text in order. For example, "27 darjat" failed because the voice says "dua puluh tujuh", so it was written "dua puluh | tujuh darjat".

## 2. Verify every source (mandatory)

```bash
# Quran (Malay translation, Basmeih)
curl -s https://api.alquran.cloud/v1/ayah/9:36/ms.basmeih | python3 -c "import sys,json;d=json.load(sys.stdin)['data'];print(d['surah']['englishName'],d['text'])"
# Hadith (English) — Bukhari numbers are `hadithnumber`; Muslim's standard number is `arabicnumber`
curl -sL https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari.json -o /tmp/bukhari.json
curl -sL https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim.json  -o /tmp/muslim.json
```

Read the actual text and confirm that it states the answer. If it doesn't, change the question. Only use sahih hadith (Bukhari, Muslim).

## 3. Generate the folder, draft and cover prompt

```bash
python3 tools/gen_ep.py N
```

This creates `epNN-slug/`. It holds a copy of ep05's engine and these new files:
- `script.json`: intro, then 5 × (question with `nocap: true, gap: 5.3`, answer with `caps, gap: 0.5`), then the outro.
- `DRAFT.md`: the questions table and full script.
- `COVER_PROMPT.md`
- `parts/q.js` and `parts/head.js`

Spoken text is normalised:
- "AS" → "alaihissalam"
- ﷺ is removed
- numerals become Malay words

**Show `DRAFT.md` to the user and wait for approval** (unless the batch was pre-approved in writing).

## 4. Voice (Revolab, costs credits)

```bash
tools/voice.sh epNN-slug
```

This runs `script.txt` → `rv/s1..s12.wav` → `clips/` (atempo 1.2) → `data/narration.wav`, `data/lines.json` and `data/words.json`. Each line is one TTS clip, and word times are estimated by letter count. The finished episode should be about 90–100 s.

## 5. Build the answer scenes

Write this episode's scene code in `epNN-slug/parts/`. Start from the previous episode's parts:

| file | what goes in it |
|---|---|
| `head.js` | 2 comment lines describing the episode |
| `q.js` | `const Q = [...]` and `const EP = N, HOOK = '...'` (written by gen_ep.py) |
| `sets.js` | `tools/templates/common.js` pasted at the top, then one function per answer scene: `fooSet(E)` returns `{ scene, ..., lab }` |
| `setsline.js` | `const CL = classroom(E), A1 = fooSet(E), ...; const RESET_EXTRA = () => {};` |
| `counter.js` | `tools/templates/label.js` (the flat answer card), plus any 2D counter overlay (see ep09: 1→1000) |
| `ans.js` | `ans(k, { note, draw(lt, d, t) { ...; popLab(S.lab, a); shoot(S.scene, [], from, to, aim, aim2, eio(clamp(lt / d)), fov); } })` for k = 0..4 |

Then patch them in and check:

```bash
python3 tools/make_ep.py epNN-slug epNN-slug/parts
(cd epNN-slug && node tools/capture.mjs check)     # must end with CHECK OK
tools/qa.sh epNN-slug 2.0                          # look at epNN-slug/review/qa_sheet.jpg
```

Scene guidance (more detail in [docs/ENGINE.md](docs/ENGINE.md)):
- **No prophets, Companions or angels, and no people in religious scenes.** Use objects, animals, places, maps and light. The two hosts may act in the classroom; ep08 does this for akhlak.
- Put answer words on the **flat label card**: `popLab(S.lab, alpha)`. It draws at y 1150, or at y 1510 when actors or props fill the middle of the frame (edit `ctx.translate(540, …)` in `counter.js`). Don't use big 3D text sprites near a moving camera, because they grow and get clipped.
- The frame is 9:16. Keep the subject within about ±0.28 × distance of the centre line.
- Slow push-ins, 2.5–5 s per answer shot.
- After every fix, re-run `make_ep.py` and `qa.sh` and **look** at the sheet.

## 6. Render

```bash
tools/render.sh epNN-slug "Kuiz Muslim N - <Title>"
```

This builds cues (6 whooshes), mixes the audio (≈ -14 LUFS) and renders the MP4 (about 2–4 min). Then open `epNN-slug/review/all.jpg`, the 1-fps contact sheet, and check every frame:
- no clipped labels
- no faces covered
- tags match the answers

## 7. Cover

1. Generate the image from `COVER_PROMPT.md` with any image model, at 9:16 (e.g. 1536×2752).
   - Attach `cover-concepts/1 - Pixar budak cemas.jpg` as a reference so the boy stays the same.
   - The image must have **no text** in it.
2. Save it as `epNN-slug/cover_raw.png`.
3. Add the text:
   ```bash
   python3 tools/ai_cover.py epNN-slug/cover_raw.png "epNN-slug/renders/Kuiz Muslim N - Cover.jpg" N "WHITE LINE" "YELLOW LINE?" "JAWAB DALAM 5 SAAT" 460 1590
   ```
   - `460` = title y, and `1590` = sticker y. Move them so the face and key props stay visible.
   - Also check the 3:4 grid crop, y 240–1680.

## 8. Captions and hand-off

- Append the episode's section to the end of `CAPTIONS.md`. Copy the format of #6–#10: title, caption code block, sources 1️⃣–5️⃣, hashtags.
- Add the episode's questions to `docs/EPISODES.md`.
- Tell the user:
  - the file paths
  - what to listen for (pronunciation)
  - any weak shot
