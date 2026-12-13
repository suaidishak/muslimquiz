# Engine notes

Each episode folder is a **self-contained copy** of the engine. When you change shared code, change it in the newest episode and let `tools/gen_ep.py` copy it forward. `gen_ep.py` copies from `ep05-al-quran`, so update that path in `gen_ep.py` if you change the template episode.

## Files in an episode
| path | role |
|---|---|
| `index.html` | loads `src/main.js`; `?t=12.5` shows one frame, `&clean` hides overlays |
| `src/main.js` | boots the engine, loads `data/*.json`, calls `buildShots(E)` |
| `src/shots.js` | **the episode**: questions, 2D overlays (cards, buttons, countdown, captions), 3D sets, the shot list |
| `src/core/engine.js` | renderer, post-processing (bloom, depth of field, vignette), `camera()` |
| `src/core/toon.js` | 2D stickman cutouts in 3D. `.at(x,y,z)`; `.set({ legs, mood, armL:[angle,bend], armR, look, bob, blink })` **replaces** the whole state. Moods: neutral, smug, happy, laugh, shock, worried, angry, sad, sly, proud, tired, dizzy |
| `src/core/world.js` (`WD`) | sky, sunlight, `tree(s,col)`, textures `T.planks/T.dirt`, `canvasTex(key,w,h,draw)` |
| `src/haji.js` | `LOOK`, `labelTex`, `desert(E,{ground,rock,seed})`, `setSky(S,'day'/'dusk'/'night'/'dawn'[,to,k])`, `stars(S)`, `mosque(x,z,s)`, `mataf(E)` (Kaabah + colonnade), `pill`, `src`, `tag`, `fadeIO`, `mix`, `V3`, `mat` |
| `src/core/timing.js` | `L(i)` line start, `Le(i)` line end, `Wd('word', line)` word start (prefix match on `[a-z0-9']`) |
| `src/core/captions.js` | builds captions from `caps` chunks (first word of each chunk is matched) |
| `tools/capture.mjs` | `check` · `frames <dir> <t>` · `cues` · `video <out.mp4>`. Headless Chrome, frame-exact. Needs Node 22+ and no npm |
| `tools/mix.py` | voice + procedural whooshes → `data/mix.wav` |
| `vendor/three.module.js` | Three.js (MIT) |

## `shots.js` markers
Episodes 5+ have replaceable blocks, which `tools/make_ep.py <ep> <parts dir>` fills from `parts/<name>.js`:

```
//@HEAD-BEGIN … //@HEAD-END          header comment
//@Q-BEGIN … //@Q-END                const Q = [{ li, q, o, a, src, tag }], const EP, HOOK
//@COUNTER-BEGIN … //@COUNTER-END    extra 2D overlay code, run every frame inside overlays(t): flat label card, counters
//@SETS-BEGIN … //@SETS-END          helper + set-building functions
//@SETSLINE-BEGIN … //@SETSLINE-END  const CL = classroom(E), …; const RESET_EXTRA = () => {…};
//@ANS-BEGIN … //@ANS-END            ans(0..4, { note, draw(lt, d, t) {…} })
```

`Q[k].li` is the script line of question k, so the answer is line `li + 1`. The answer shot runs from that line's start to the next question.

## Shot helpers (inside `buildShots`)
- `shoot(scene, people, from, to, aim, aim2|null, k, fov)` places the camera, with `k` running 0→1 over the shot (use `eio(clamp(lt / d))`), then renders.
- `put(CL.scene)`, `resetBooks()` and `seat(t, adamMood, adamArms, hamidMood, hamidArms, adamExtra)` are the classroom actors.
- `cut(i)` is the shot start for line i. `cue(t, 'whoosh', { gain: 0.5 })` adds a sound cue (whooshes only).
- The easings `eo`, `eio` and `eob` (overshoot) and `clamp` and `lerp` come from `core/lib.js`.

## Templates (`tools/templates/`)
- `common.js` is pasted at the top of `parts/sets.js`. It provides:
  - `rr(i)`: deterministic random
  - `sprite(key, text, bg)`: a label holder
  - `skyScene(E, preset, {ground, rock, seed})`
  - `popLab(lab, alpha)`: shows the flat label card for this frame
  - `beast({col, hump, dog, s})`: a low-poly camel or dog
  - `bird({col, wing, beak, crest, s})` and `flap(bird, t, speed, amp, base)`, where base 1.35 folds the wings when perched
- `label.js` goes in `parts/counter.js`. It draws `X.lab` as a rounded card at (540, 1150), auto-shrinking long text. Change the 1150 to 1510 when actors or props fill the middle of the frame.

## Framing tips (9:16 is narrow)
- Visible width ≈ 0.56 × visible height. At distance D with fov F, the height is 2·D·tan(F/2).
- Don't put big 3D text sprites near a moving camera, because they grow and clip. Use `popLab`.
- Classroom answer shots: camera ≈ (±0.5, 1.5, 2.9) → (±0.2, 1.4, 2.2), aim (0.05, 0.85, -2.3). Use label y 1510.
- Turn animals so they face the camera (`rotation.y`). Birds face +x by default.
- Sky scenes: subject 15–40 units away, fov 55–62.
- Captions sit at y ≈ 1340, source pills at ≈ 1690, the tag at ≈ 330, and the countdown options at 1110+.

## Timing data
`data/lines.json` holds `{ lines: [{ i, start, end }] }` and `data/words.json` holds the word times. Both are written by `tools/vendor/clips_timing.py`, using script.json's `lead`, `gap`, per-line `gap` and `outro`. Questions use `gap: 5.3`, which is the countdown.
