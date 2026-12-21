"""Final mix + mux: voice + SFX (skill mix.py, no music) + low chill lo-fi bed, lightly ducked, -14 LUFS, peak ~-1.5 dBFS.
usage: python3 finish.py <project> <out.mp4> [seed] [bed_db=-21]"""
import sys, subprocess, json, numpy as np, soundfile as sf
from pathlib import Path
W = Path(__file__).resolve().parent; SK = W.parent / "reelsuni" / "skill"
P = Path(sys.argv[1]).resolve(); out = sys.argv[2]; seed = sys.argv[3] if len(sys.argv) > 3 else "1"; bed_db = float(sys.argv[4]) if len(sys.argv) > 4 else -21
rj = json.load(open(P / "reel.json")); rj.pop("music", None); json.dump(rj, open(P / "reel.json", "w"), indent=1)
subprocess.run(["python3", str(SK / "tools" / "mix.py"), str(P)], check=True)
vid = P / "build" / "video.mp4"
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(vid)], capture_output=True, text=True).stdout)
subprocess.run(["python3", str(W / "lofi.py"), str(P / "audio" / "lofi.wav"), str(dur), seed], check=True)
v, sr = sf.read(P / "build" / "mix.wav"); v = v.mean(1) if v.ndim > 1 else v
b, sr2 = sf.read(P / "audio" / "lofi.wav"); b = b.mean(1)
if sr2 != sr:
    import math; idx = np.arange(int(len(b) * sr / sr2)) * sr2 / sr; b = np.interp(idx, np.arange(len(b)), b)
N = int(dur * sr); v = np.pad(v, (0, max(0, N - len(v))))[:N]; b = np.pad(b, (0, max(0, N - len(b))))[:N]
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
b *= rms(v) * 10 ** (bed_db / 20) / rms(b)                      # bed sits bed_db below the voice+sfx level
env = np.convolve(np.abs(v), np.ones(int(sr * 0.3)) / (sr * 0.3), "same"); env /= env.max() + 1e-9
m = v + b * (1 - 0.35 * np.clip(env * 3, 0, 1))                  # light duck under speech
tmp = P / "build" / "final_mix.wav"; sf.write(tmp, np.stack([m, m], 1), sr)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(vid), "-i", str(tmp), "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
                "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest", out], check=True)
r = subprocess.run(["ffmpeg", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if "I:" in l or "Peak:" in l][-2:], "dur", round(dur, 2))
