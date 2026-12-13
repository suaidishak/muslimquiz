# Kuiz Muslim

**Kuiz Muslim** is a series of short Islamic multiple-choice quizzes in Bahasa Malaysia. Each episode is a 9:16 vertical video for TikTok, Instagram Reels, YouTube Shorts and Threads.

- Each episode has 5 questions with 4 options each (A–D).
- After each question there is a silent 5-second countdown.
- Then the answer appears, with an on-screen source card (a Quran ayah, or a sahih hadith with its number).
- The visual style is "Stickman 3D": 2D ink-outline stickman characters acting inside lit, saturated 3D sets.
- The narration is the Revolab "Ahmad" Malay voice, sped up 1.2×.

Everything is made in code: Three.js scenes rendered frame by frame in headless Chrome, then muxed with ffmpeg. The project needs no npm packages and no build step.

| # | Topic | Folder |
|---|---|---|
| 1 | Rukun Islam & Rukun Iman | `ep01-rukun-islam-iman/` |
| 2 | Kisah Para Nabi | `ep02-kisah-para-nabi/` |
| 3 | Solat | `ep03-solat/` |
| 4 | Ramadan & Puasa | `ep04-ramadan-puasa/` |
| 5 | Al-Quran | `ep05-al-quran/` |
| 6 | Kisah Para Nabi 2 | `ep06-kisah-para-nabi-2/` |
| 7 | Haiwan dalam Al-Quran | `ep07-haiwan-dalam-al-quran/` |
| 8 | Akhlak dalam Hadis | `ep08-akhlak-dalam-hadis/` |
| 9 | Masjid & Tanah Suci | `ep09-masjid-tanah-suci/` |
| 10 | Kalendar Islam | `ep10-kalendar-islam/` |
| 11 | Tumbuhan dalam Al-Quran | `ep11-tumbuhan-dalam-al-quran/` |
| 12 | Makanan dalam Al-Quran | `ep12-makanan-dalam-al-quran/` |

## Start here

| If you are… | Read |
|---|---|
| An AI agent (Claude, Codex, Gemini, Cursor…) | [AGENTS.md](AGENTS.md), then [SKILLS.md](SKILLS.md) |
| Making the next episode | [SKILLS.md](SKILLS.md), the step-by-step skill |
| Checking what is allowed on screen | [docs/CONTENT_RULES.md](docs/CONTENT_RULES.md) (strict) |
| Learning the format, look and deliverables | [docs/SERIES_BIBLE.md](docs/SERIES_BIBLE.md) |
| Changing the engine or scenes | [docs/ENGINE.md](docs/ENGINE.md) |
| Looking up past questions and sources | [docs/EPISODES.md](docs/EPISODES.md) |
| Posting captions | [CAPTIONS.md](CAPTIONS.md) (one section per episode) |

## Setup (about 5 minutes)

You need:
- **Node 22+.** Only Node's built-in modules are used.
- **Google Chrome or Chromium.** It renders headless. If it isn't found, set `CHROME=/path/to/chrome`.
- **ffmpeg / ffprobe** on your PATH.
- **Python 3.10+** with `pip install -r requirements.txt` (numpy, scipy, Pillow).
- **A Revolab API key**, for new narration only. Do one of these:
  - `export REVOLAB_API_KEY=...`
  - put the key in a file named `.revolab_key` at the repo root. It is git-ignored.

  See [.env.example](.env.example).

Check the setup by re-rendering an existing episode. Its voice clips are committed, so this needs no API key:

```bash
cd ep10-kalendar-islam
python3 ../tools/vendor/clips_timing.py . clips   # rebuild data/narration.wav from the committed clips
node tools/capture.mjs check                       # every shot builds, captions line up
cd .. && tools/render.sh ep10-kalendar-islam "Kuiz Muslim 10 - Kalendar Islam"
```

The result is `ep10-kalendar-islam/renders/Kuiz Muslim 10 - Kalendar Islam.mp4` (1080×1920, 30 fps, about -14 LUFS).

## Making a new episode

Episode content must be reviewed before using paid narration. Add the new episode's question data to `tools/eps.py`, then generate its draft:

```bash
python3 tools/gen_ep.py 13
less ep13-your-slug/DRAFT.md
```

The folder name is the slug generated from `tools/eps.py`; replace `ep13-your-slug` in every later command with that actual folder name. Do not use the literal placeholder.

After the questions and sources are approved, generate narration with the Revolab key in your shell or in `.revolab_key`:

```bash
bash tools/voice.sh ep13-your-slug
```

Then write the episode's answer scenes in `parts/`, patch them into the copied engine, and validate the result:

```bash
python3 tools/make_ep.py ep13-your-slug ep13-your-slug/parts
(cd ep13-your-slug && node tools/capture.mjs check)
bash tools/qa.sh ep13-your-slug
open ep13-your-slug/review/qa_sheet.jpg
bash tools/render.sh ep13-your-slug "Kuiz Muslim 13 - Your Title"
open "ep13-your-slug/renders/Kuiz Muslim 13 - Your Title.mp4"
```

Rendering needs temporary disk space for Chrome, frame encoding, and the final MP4. Keep at least 1 GB free before starting. A failed render must not be treated as a playable video; check the command output and open the file only after it completes successfully.

## Layout

```
README.md  AGENTS.md  SKILLS.md  CAPTIONS.md
docs/                 series bible, content rules, engine notes, episode index
tools/                series-level scripts (shared by every episode)
  eps.py              question data for episodes 6-12 (the model for new ones)
  gen_ep.py N         makes epNN folder + script.json + DRAFT.md + COVER_PROMPT.md + parts/q.js
  voice.sh <ep>       script.txt → Revolab TTS → ×1.2 → clips/ → data/lines.json + words.json
  make_ep.py <ep> <parts>   swaps parts/*.js into <ep>/src/shots.js between //@X-BEGIN/END markers
  qa.sh <ep> [off]    renders one question frame + mid-answer frames → review/qa_sheet.jpg
  render.sh <ep> "<name>"   cues → mix → MP4 → loudness + contact sheet
  ai_cover.py         adds the title, badge and sticker to an AI cover image
  templates/          common.js (helpers: sprite, popLab, bird, beast…) and label.js (flat answer card)
  vendor/             revolab_tts.sh, clips_timing.py
fonts/                Inter Black/ExtraBold (covers)
cover-concepts/       the chosen cover style ("1 - Pixar budak cemas.jpg") and alternatives
epNN-*/               one self-contained episode (engine copy + its own script and scenes)
  script.json         narration lines (questions: nocap, gap 5.3; answers: caps, gap 0.5)
  DRAFT.md            approved questions, answers, sources, script
  COVER_PROMPT.md     the AI image prompt + the text to add
  parts/              this episode's scene code (episodes 5-10)
  src/shots.js        the whole timeline (overlays, sets, shots) — generated from parts/
  src/core/, src/haji.js, vendor/three.module.js, tools/capture.mjs, tools/mix.py
  clips/              final voice clips (committed so the video can be rebuilt without TTS)
  data/*.json         line/word timing and sound cues
  renders/            cover JPG (MP4s are git-ignored)
```

These are not in git: the MP4 videos, raw TTS audio (`rv/`), `data/*.wav`, review frames, the raw AI cover PNGs, and API keys. Rebuild the videos with the pipeline.

## Licence notes

- Three.js is MIT-licensed (`vendor/LICENSE-three.txt`).
- Inter is under the SIL Open Font License.
- Quran translations quoted in the drafts are from Abdullah Basmeih's Malay translation, via alquran.cloud.
- Hadith numbers follow the standard Bukhari and Muslim numbering, checked against the fawazahmed0 hadith-api.
