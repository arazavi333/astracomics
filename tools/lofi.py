"""Original low, chill lo-fi bed (all synthesized, no samples): soft electric-piano 7th chords, warm bass, lazy kick/snap/hat
at 78 bpm with swing, vinyl crackle, gentle low-pass. usage: python3 lofi.py out.wav seconds [seed]"""
import sys, numpy as np, soundfile as sf
out, dur = sys.argv[1], float(sys.argv[2]); seed = int(sys.argv[3]) if len(sys.argv) > 3 else 1
rng = np.random.default_rng(seed); SR = 44100; n = int(SR * (dur + 1.5)); y = np.zeros(n)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
bpm = 78; beat = 60 / bpm; bar = 4 * beat
PROGS = [[[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]],      # Dm9-ish, G7, Cmaj7, Am7
         [[57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]],
         [[64, 67, 71, 74], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65]]]
prog = PROGS[seed % len(PROGS)]
def add(s0, sig):
    s0 = int(s0); e = min(n, s0 + len(sig));
    if s0 < n: y[s0:e] += sig[:e - s0]
def ep(m, L, v):   # electric-piano-ish tone: sine + soft bell partial, slow decay, slight tremolo
    t = np.arange(int(L * SR)) / SR; f = hz(m)
    return v * np.exp(-t * 1.1) * (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4) + 0.08 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t * 6)) * (1 + 0.06 * np.sin(2 * np.pi * 4.5 * t))
for b in range(int(dur / bar) + 2):
    ch = prog[b % 4]; t0 = b * bar
    for i, m in enumerate(ch): add((t0 + i * 0.012) * SR, ep(m, bar * 1.1, 0.05))          # soft strum
    add((t0 + 2.5 * beat) * SR, ep(ch[2] + 12, 1.2, 0.025))                               # a little answer note
    tb = np.arange(int(bar * SR)) / SR; add(t0 * SR, 0.09 * np.sin(2 * np.pi * hz(ch[0] - 24) * tb) * np.exp(-tb * 0.8))   # bass
    for k in range(4):                                                                    # drums: kick 1 & 3, snap 2 & 4, swung hats
        tk = t0 + k * beat; tt = np.arange(int(0.35 * SR)) / SR
        if k in (0, 2): add(tk * SR, 0.22 * np.sin(2 * np.pi * 52 * tt * (1 + 1.5 * np.exp(-tt * 30))) * np.exp(-tt * 9))
        else: add(tk * SR, 0.05 * rng.standard_normal(len(tt)) * np.exp(-tt * 28))
        for h, sw in ((0, 0), (0.5, 0.08)):
            th = np.arange(int(0.06 * SR)) / SR; add((tk + (h + sw) * beat) * SR, 0.012 * rng.standard_normal(len(th)) * np.exp(-th * 70))
crackle = np.zeros(n); idx = rng.integers(0, n, int(dur * 9)); crackle[idx] = rng.uniform(-0.05, 0.05, len(idx))
y += np.convolve(crackle, np.exp(-np.arange(40) / 6), 'same') + 0.002 * rng.standard_normal(n)
# gentle low-pass (one-pole, ~3.5 kHz) for the warm lo-fi top end
a = np.exp(-2 * np.pi * 3500 / SR); z = np.zeros(n); acc = 0.0
for i in range(n): acc = (1 - a) * y[i] + a * acc; z[i] = acc
t = np.arange(n) / SR; z *= np.clip(np.minimum(t / 1.2, (dur + 0.8 - t) / 1.8), 0, 1)
z = z / (np.max(np.abs(z)) + 1e-9) * 0.5
sf.write(out, np.stack([z, z], 1), SR); print('lofi', out, round(dur, 2), 'seed', seed)
