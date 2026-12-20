# Astra Comics

Astra DV's own reel files. The ReelsUni engine itself is licensed to Amir only and is NOT in this repo.

## Layout
- `v3/c_mere/`: Astra Comics v3 (charcoal / white / gold / grey). `scenes/kit.js` = panels, ink boil, halftone tones,
  cast (re-skinned rig), comic captions (Bangers). `scenes/story.js` = one reel's beats. Runs on the ReelsUni classic engine.
- `v3/p_mere/`: presenter-style reel (ReelsUni look, Astra gold accent).
- `tools/kvo.py`: Kokoro voice (am_michael) -> audio/vo.mp3 + build/words.json from script.json.
- `tools/bed.py`: original synthesized music bed (no samples).
- `tools/build_comic.py` + `scripts/`: the older server-engine (comic_render.py) local build.

## Engine patches needed (in the licensed copy)
- `skill/fonts/`: add Bangers (OFL, from astra-dv assets/fonts/comic) and an @font-face "Bangers" in fonts.css.
- `skill/engines/classic/core/engine.js`: preload '400 100px Bangers' (or set EXTRA_FONTS in timeline.js).

## Build a reel
1. `node skill/tools/reel.mjs new videos/<slug> --style classic`, copy a v3 folder's files in, write script.json.
2. Voice: `python3 tools/kvo.py videos/<slug>` (here) or ElevenLabs via skill/tools/tts.py (server).
3. `node skill/tools/reel.mjs stills videos/<slug> <times> --scale 0.5`, check the sheet.
4. `node skill/tools/reel.mjs video videos/<slug> --final --fps 30`, then `python3 skill/tools/mix.py videos/<slug> --music audio/bed.wav`,
   mux, and bring loudness to -14 LUFS / peak about -2 dBFS.
