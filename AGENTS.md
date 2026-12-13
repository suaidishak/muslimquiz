# Instructions for AI agents

These are the rules for working on the Kuiz Muslim series. They apply to any coding or agent platform: Claude Code, Codex, Gemini CLI, Cursor, Windsurf and others. `CLAUDE.md` and `GEMINI.md` point here.

## The project in one paragraph

Kuiz Muslim is a series of 9:16 Islamic quiz shorts in **Bahasa Malaysia**. Each episode has 5 multiple-choice questions. Each question gets a silent 5 s countdown, then the answer with an on-screen source. Two stickman characters host it: **Pak Hamid**, an older man in a green baju with a songkok and glasses, and **Adam**, a boy in a yellow baju with a white kopiah. They sit in a surau classroom. Answer shots cut to 3D scenes made of objects, animals, places and light. The engine is Three.js rendered by headless Chrome (`tools/capture.mjs`), and audio is mixed by `tools/mix.py`.

## Non-negotiable rules

Read [docs/CONTENT_RULES.md](docs/CONTENT_RULES.md) before writing any question or scene.
1. **Never depict** the Prophet Muhammad ﷺ, any prophet, Companion or angel, in any form: no face, silhouette, body, shadow or hands. Show the place, object, animal or light instead.
2. **Never draw the unseen.** No paradise, no gates of paradise, no hell, no Kursi or 'Arsh. Use a name card on neutral clouds or sky instead.
3. **Every answer has a source.** It must be a Quran ayah (surah:ayah) or a sahih hadith with its collection and number. Verify the source against the text before you use it (see [SKILLS.md](SKILLS.md), step 2), and never invent a hadith.
4. **Honorifics:** ﷺ after the Prophet Muhammad, AS after other prophets, RA after Companions. Narration says "alaihissalam" in full.
5. **No synthetic Quran recitation.** Arabic narration only through a separate, approved voice. This series has none so far.
6. **Audio:** no game sound effects (no tick-tock, buzzer or ding). The only effect is a soft whoosh at gain 0.5 on scene changes, and there is no music. The countdown is silent and visual.
7. **Covers never reveal an answer.**

## Working rules

- **Approval before paid or public steps.**
  - Show the questions, answers, sources and script (`DRAFT.md`) to the user, and wait for approval before generating any voice.
  - Revolab costs credits, and so do ElevenLabs and AI image tools. Name the cost and get a yes first.
  - The user may pre-approve a batch in writing.
- **Secrets:** never print, log or commit API keys. The keys live in `.revolab_key` or `$REVOLAB_API_KEY`, both git-ignored.
- **One episode = one folder** `epNN-slug/`, copied from the previous episode. Don't edit an older episode's engine to fix a newer one.
- **Look at your output.** After every scene change, run `tools/qa.sh` and look at `review/qa_sheet.jpg`. After rendering, look at `review/all.jpg`, the 1-fps contact sheet. Common faults:
  - labels covering faces
  - camera too close
  - objects cut off by the 9:16 frame, which is narrow (visible width ≈ 0.56 × height)
- **Captions file:** append each new episode's section to the bottom of the single [CAPTIONS.md](CAPTIONS.md). Don't make per-episode caption files.
- **Deliverables per episode:**
  - `renders/Kuiz Muslim N - <Title>.mp4`
  - `renders/Kuiz Muslim N - Cover.jpg`
  - the CAPTIONS.md section

  Don't make a cover video or a small "share" copy.
- You can't hear audio. Tell the user to check pronunciation of Arabic names (e.g. Ar-Rayyan, Al-Muddaththir).

## Where things are

- How to make an episode, step by step: [SKILLS.md](SKILLS.md)
- Format, cast, look, covers: [docs/SERIES_BIBLE.md](docs/SERIES_BIBLE.md)
- Engine and helpers: [docs/ENGINE.md](docs/ENGINE.md)
- Past questions (to avoid repeats): [docs/EPISODES.md](docs/EPISODES.md)
