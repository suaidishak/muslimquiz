# Series bible

## Format
- 9:16, 1080×1920, 30 fps. About 90–100 s per episode.
- Platforms: TikTok, Instagram Reels, YouTube Shorts, Threads.
- Structure:
  1. **Hook** (≈4 s). The title card "KUIZ MUSLIM" plus a topic tag. Narration: "Kuiz Muslim! Lima soalan tentang <topic>. Berapa yang anda boleh jawab?"
  2. **Question ×5.** "Soalan pertama. <question> A, … B, … C, … D, …". A question card and 4 option buttons appear; each option slides in on its spoken letter. Two-shot of the hosts. No captions on question lines.
  3. **Countdown, 5 s, silent.** A ring counts 5→1 on a close-up of Adam thinking. At 0 the correct option turns green and Adam cheers.
  4. **Answer** (≈3–4 s). Cut to a 3D answer scene. A green tag shows the answer, for example "B · AL-FATIHAH". A flat label card, a caption, and the source pill at the bottom.
  5. **Outro.** "Berapa markah anda? Tulis di ruangan komen." The score card "?/5 · tulis di komen" and "KUIZ MUSLIM #N+1 · AKAN DATANG".
- Captions: white, bold, low-centre, 1–4 words per chunk, only on non-question lines.

## Cast
- **Pak Hamid** (`LOOK.hamid`): older man, green baju, black songkok, moustache, glasses. Asks the questions.
- **Adam** (`ADAM`): a boy in a yellow baju with a white kopiah, height 1.25. Thinks, then cheers.
- Both sit on the carpet of a surau classroom (`classroom(E)`), with a low table behind them, a kitab shelf and windows.

## Look
- 2D ink-outline stickman characters, as Toon cutouts, inside fully lit, saturated 3D sets.
- The camera never stops moving: slow push-ins, blur-dissolve cuts.
- Answer scenes are bright and simple, with one clear subject. Previous answer scenes are listed in [EPISODES.md](EPISODES.md) and in each `parts/ans.js`.

## Covers ("Pixar boy" style)
- **Not a video frame.** An AI-generated Pixar-style 3D image of **the same Malay boy**:
  - about 9 years old, white kopiah, light green baju Melayu, big expressive eyes
  - in a funny or curious situation tied to the episode
  - holding a blank quiz paper
- **Reference:** `cover-concepts/1 - Pixar budak cemas.jpg` (Episode 1's cover). Attach it as an image reference so the face stays consistent.
- **Prompt skeleton:** see any `epNN/COVER_PROMPT.md`. It always ends with "Absolutely no text, no letters, no numbers, no writing, no Arabic script… No other people." The upper third is left calm for the title.
- **Text overlay** (`tools/ai_cover.py`):
  - green badge "KUIZ MUSLIM #N"
  - 2-line title, WHITE then YELLOW, ending in "?"
  - red rotated sticker "JAWAB DALAM 5 SAAT"
- The title must **tease, not reveal** (e.g. "NABI MANA DENGAR SEMUT?").

## Deliverables per episode
- `epNN/renders/Kuiz Muslim N - <Title>.mp4` (full quality; no "share" copy)
- `epNN/renders/Kuiz Muslim N - Cover.jpg`
- A new section at the bottom of `CAPTIONS.md`:
  - files
  - video title "Kuiz Muslim #N: <Title> <emoji> Berapa markah anda?"
  - caption code block (hook questions, "5 soalan, 5 saat setiap satu…", "Tulis markah anda di komen: ?/5 👇", 📚 sources 1️⃣–5️⃣, "Kuiz Muslim #N+1 akan datang, in syaa Allah.")
  - hashtags: #KuizMuslim #KuizIslam + topic tags + #IlmuIslam #MuslimMalaysia #BelajarAgama
- **No cover video** (stopped from Episode 3).

## Workflow with the owner
1. Propose the topic and the 5 questions in `DRAFT.md`, with the cover prompt in `COVER_PROMPT.md`.
2. The owner approves (or pre-approves a batch).
3. Voice → scenes → QA → render.
4. Cover: either the owner generates the image and drops `cover_raw.png`, or the agent generates it after the owner approves the image credits.
5. Deliver the files, the caption section, and the pronunciation notes.
