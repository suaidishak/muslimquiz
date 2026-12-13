# Content rules (strict)

This series teaches Islam to a Malaysian audience. These rules come from the channel owner and from the audience's feedback. **Treat every item as blocking**, unless the owner explicitly overrides it.

## A. Depiction
1. **Never depict the Prophet Muhammad ﷺ, any prophet (AS), any Companion (RA), or any angel**, in any form: face, silhouette, body, shadow, hands, or a "figure of light" standing in for them.
   - Tell their stories through **places** (the Kaabah, Gua Hira, a well, a desert), **objects** (a staff, an ark, a mushaf with a plain cover), **animals** (a whale, ants, a she-camel, a hoopoe), **maps** and **light**.
   - Examples from past episodes:
     - Nabi Ibrahim and the fire: the bonfire turns cool blue and flowers sprout.
     - The staff of Nabi Musa: a staff on the sand, a flash, then a snake.
     - Israk: a trail of light across the night sky to the masjid.
2. **The unseen (ghaib) is never drawn**: paradise, its gates (e.g. Ar-Rayyan), hell, the Kursi, the 'Arsh, angels. Show a name card on neutral clouds, sky or light.
3. The hosts are **ordinary modern Muslims**: Pak Hamid (green baju, songkok, glasses) and Adam (yellow baju, white kopiah). Generic jemaah are fine. No historical religious persons appear.
4. Respect for the mushaf: closed, on a rehal, plain cover, no script drawn. It is never on the floor or near feet, jokes or animals.

## B. Accuracy
1. **Every answer must be sourced on screen**, as either:
   - a Quran ayah as `Surah Name N:M`, or
   - a sahih hadith as `Sahih al-Bukhari N` / `Sahih Muslim N`, with the standard numbering.
2. **Verify** each source's text before using it (see SKILLS.md, step 2). Never invent a hadith or a story. Never cite a weak narration as authentic. If you're unsure, drop the question.
3. The source must actually state the answer. For example, "lebih baik daripada seribu bulan" is stated in 97:3.
4. **No fatwa.** Avoid fiqh questions where the madhhabs differ. Keep the quiz to facts stated in the Quran and sahih hadith.
5. Keep the series sectarian-neutral, with no polemics.

## C. Language and honorifics
- Bahasa Malaysia throughout. Use "Allah", not "God". Use Malay name forms (Nabi Yunus, Nabi Musa, Nabi Soleh, Baitulmaqdis).
- **On screen:** ﷺ after the Prophet Muhammad, AS after other prophets, RA after Companions.
- **Spoken:** "alaihissalam" in full. The script generator converts "AS" for you.

## D. Audio
- Narrator: Revolab **Ahmad** (`ahmad-642668a6`), Malay, sped up 1.2×. It is calm and respectful, never a comic voice.
- **No synthetic Quran recitation.** Show ayah references on cards and narrate in Malay. Arabic narration, if ever needed, uses a separate approved voice (ElevenLabs "Mohammed – Deep Arabic Narrator") and is paid, so ask first.
- **No game SFX**: no tick-tock, buzzer, ding or boing. The audience complained about these. The only effect is a soft `whoosh` (gain 0.5) at scene changes. There is no music.
- The countdown is silent and visual only.

## E. Covers
- Never reveal a quiz answer on the cover.
- The boy on the cover is the same series character as always, and no other people appear.
- No text inside the AI image. Text is added locally by `tools/ai_cover.py`.

## F. Before delivery checklist
- [ ] Contact sheet `review/all.jpg`: no prophet, Companion or angel figure anywhere; no paradise or unseen imagery.
- [ ] Every answer shows its source card; the tags match the answers.
- [ ] Honorifics are correct on the question cards and captions.
- [ ] Audio has only the voice plus 6 soft whooshes, at about -14 LUFS.
- [ ] The CAPTIONS.md section lists all 5 sources.
- [ ] The user is told which names to check for pronunciation, because the agent cannot hear the audio.
