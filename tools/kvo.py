"""Kokoro voice for a reel project: <proj>/script.json [{"text","say"?}] -> audio/vo.mp3 + build/words.json [{w,s,e}].
usage: python3 kvo.py <proj> [voice=am_michael] [speed=1.0]"""
import json, re, sys, subprocess
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

M = Path("/home/claude/astracomics/models")
SR = 24000
proj = Path(sys.argv[1]); vname = sys.argv[2] if len(sys.argv) > 2 else "am_michael"
speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
lines = json.load(open(proj / "script.json"))
k = Kokoro(str(M / "kokoro-v1.0.onnx"), str(M / "voices-v1.0.bin"))
parts, words, t = [], [], 0.0
for li, ln in enumerate(lines):
    A = [x for x in re.split(r"(?<=[.?!])\s+", ln["text"].strip()) if x]
    B = [x for x in re.split(r"(?<=[.?!])\s+", ln.get("say", ln["text"]).strip()) if x]
    assert len(A) == len(B), ln
    for j, (disp, say) in enumerate(zip(A, B)):
        a, _ = k.create(say, voice=vname, speed=speed, lang="en-us")
        a = np.asarray(a, np.float32); nz = np.where(np.abs(a) > 0.01)[0]
        a = a[max(0, nz[0] - 240): nz[-1] + 480]
        s0, s1 = t, t + len(a) / SR
        W = disp.split(); L = [len(re.sub(r"\W", "", w)) + 2 for w in W]; tot = sum(L); c = s0
        for w, l in zip(W, L):
            d = (s1 - s0) * l / tot; words.append({"w": w, "s": round(c, 3), "e": round(c + d * 0.92, 3)}); c += d
        parts.append(a); t = s1
        gap = ln.get("gap", 0.5) if j == len(A) - 1 else 0.28
        parts.append(np.zeros(int(gap * SR), np.float32)); t += gap
(proj / "audio").mkdir(exist_ok=True); (proj / "build").mkdir(exist_ok=True)
sf.write(proj / "audio" / "vo.wav", np.concatenate(parts), SR)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(proj / "audio" / "vo.wav"), "-ar", "44100", "-b:a", "192k", str(proj / "audio" / "vo.mp3")], check=True)
json.dump(words, open(proj / "build" / "words.json", "w"))
(proj / "build" / "word_index.txt").write_text("\n".join(f"{i}  {w['s']:.2f}  {w['e']:.2f}  {w['w']}" for i, w in enumerate(words)))
print(len(words), "words", round(t, 2), "s")
