"""Local Astra comic build: comic JSON -> Kokoro voice -> word times -> plan -> audio -> mp4.
usage: python3 build_comic.py <comic.json> <out.mp4> [voice] [speed]"""
import json, os, re, sys, subprocess
from pathlib import Path
import numpy as np, soundfile as sf

ENG = Path(__file__).resolve().parent.parent / "eng"
sys.path.insert(0, str(ENG)); os.chdir(ENG)
os.environ.setdefault("COMIC_ALL_FORMATS", "true"); os.environ.setdefault("T85_ENABLED", "true")
os.environ.setdefault("COMIC_MOTION_V2", "true")
import comic_v1 as cv, comic_render as cr, comic_audio as ca

MODELS = Path("/home/claude/astracomics/models")
SR = 24000


def voice(vo_sents, voice_name, speed, wav_out):
    from kokoro_onnx import Kokoro
    k = Kokoro(str(MODELS / "kokoro-v1.0.onnx"), str(MODELS / "voices-v1.0.bin"))
    parts, spans, t = [], [], 0.0
    for i, s in enumerate(vo_sents):
        a, sr = k.create(s["say"], voice=voice_name, speed=speed, lang="en-us")
        a = np.asarray(a, dtype=np.float32)
        nz = np.where(np.abs(a) > 0.01)[0]
        a = a[max(0, nz[0] - 240): nz[-1] + 480] if len(nz) else a
        spans.append((t, t + len(a) / SR)); parts.append(a); t += len(a) / SR
        gap = s.get("gap", 0.32)
        parts.append(np.zeros(int(gap * SR), np.float32)); t += gap
    y = np.concatenate(parts)
    sf.write(wav_out, y, SR)
    return spans


def word_times(vo_sents, spans):
    out = []
    for s, (a, b) in zip(vo_sents, spans):
        P = cv.pairs(s["text"])
        L = [len(w) + 2 for w, _ in P]; tot = sum(L); c = a
        for (w, tk), l in zip(P, L):
            d = (b - a) * l / tot
            out.append([round(c, 3), round(c + d * 0.92, 3), w]); c += d
    return out


def main():
    src, out = sys.argv[1], sys.argv[2]
    vname = sys.argv[3] if len(sys.argv) > 3 else "am_michael"
    speed = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    comic = json.load(open(src))
    last = comic["beats"][-1]
    if last.get("role") == "loop" and not last.get("p"):
        last["p"] = cv._loop_scene(comic["beats"][0].get("p") or {})
    work = Path(out).with_suffix(""); work.mkdir(parents=True, exist_ok=True)
    # sentences = every beat line split on . ? ! ; "say" may differ (spelled numbers) but must keep the word count
    sents = []
    for b in comic["beats"]:
        say = b.get("say", b["line"])
        A = [x for x in re.split(r"(?<=[.?!])\s+", b["line"].strip()) if x]
        B = [x for x in re.split(r"(?<=[.?!])\s+", say.strip()) if x]
        assert len(A) == len(B), b["line"]
        for j, (x, y) in enumerate(zip(A, B)):
            sents.append({"text": x, "say": y, "gap": 0.5 if j == len(A) - 1 else 0.3})
    vo = " ".join(b["line"] for b in comic["beats"])
    vwav = str(work / "voice.wav")
    spans = voice(sents, vname, speed, vwav)
    words = word_times(sents, spans)
    print("words", len(words), "voice s", round(spans[-1][1], 2))
    plan, probs = cv.resolve(comic, vo, words)
    print("resolve problems:", probs)
    if not plan:
        sys.exit(1)
    plan["motion"] = 2
    try:
        vp = cv.validate(comic, vo, plan, final=True)
        print("validate:", vp)
    except Exception as e:
        print("validate skipped:", e)
    music = sys.argv[5] if len(sys.argv) > 5 else None
    audio = str(work / "final_audio.wav")
    print("mix", ca.build(plan, vwav, music, audio, master_lufs=-14.0))
    json.dump(plan, open(work / "plan.json", "w"), default=str)
    if os.getenv("STILLS"):
        ts = [float(x) for x in os.getenv("STILLS").split(",")]
        print(cr.stills(plan, str(work / "stills"), ts)); return
    print(cr.render_video(plan, out, audio, preset="veryfast"))


if __name__ == "__main__":
    main()
