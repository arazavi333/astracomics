"""Original synthesized music bed (no samples): soft pad chords + plucked arpeggio + light pulse.
usage: python3 bed.py out.wav seconds [mood=warm|tense]"""
import sys, numpy as np, soundfile as sf
out, dur = sys.argv[1], float(sys.argv[2]); mood = sys.argv[3] if len(sys.argv) > 3 else "warm"
SR = 44100; n = int(SR * (dur + 1)); t = np.arange(n) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]] if mood == "warm" else [[57, 60, 64], [57, 60, 63], [53, 56, 60], [55, 58, 62]]
bar = 2.4; y = np.zeros(n)
for b in range(int(dur / bar) + 1):
    ch = prog[b % 4]; s0 = int(b * bar * SR); L = int(bar * SR * 1.3); seg = slice(s0, min(n, s0 + L)); tt = t[seg] - b * bar
    env = np.minimum(1, tt / 0.6) * np.exp(-tt * 0.5)
    for m in ch:
        for det in (-0.08, 0.08): y[seg] += 0.045 * env * np.sin(2 * np.pi * hz(m) * (1 + det / 100) * tt) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * tt))
    y[seg] += 0.05 * env * np.sin(2 * np.pi * hz(ch[0] - 24) * tt)
    for k in range(8):   # arpeggio, 8ths
        st = s0 + int(k * bar / 8 * SR); L2 = int(0.5 * SR); sg = slice(st, min(n, st + L2)); u = t[sg] - st / SR
        m = ch[k % 3] + (12 if k >= 4 else 0)
        y[sg] += 0.03 * np.exp(-u * 7) * (np.sin(2 * np.pi * hz(m) * u) + 0.3 * np.sin(4 * np.pi * hz(m) * u))
    for k in range(4):   # soft pulse
        st = s0 + int(k * bar / 4 * SR); sg = slice(st, min(n, st + int(0.25 * SR))); u = t[sg] - st / SR
        y[sg] += 0.06 * np.exp(-u * 25) * np.sin(2 * np.pi * 60 * u * np.exp(-u * 8))
fade = np.minimum(1, np.minimum(t / 1.0, (dur - t + 0.5) / 1.5)).clip(0, 1); y *= fade
y = y / np.max(np.abs(y)) * 0.5
sf.write(out, np.stack([y, y], 1), SR)
print("bed", out, round(dur, 2))
