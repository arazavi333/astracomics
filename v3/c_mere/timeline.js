// Astra Comics v3 · "Why you love the song you hated" (mere exposure) · dark comic: charcoal paper, white ink, gold accent, grey halftone.
THEME.ink = '#5A5A64';                    // halftone dots print grey on the charcoal paper
SCENE_FILES = ['scenes/life.js', 'scenes/kit.js', 'scenes/story.js'];
const IX = (w, from = 0, n = 1) => { const i = wordIndex(w, from, n); return i >= 0 ? i : null; };
const WT = (i) => WORDS[Math.max(0, Math.min(WORDS.length - 1, i))].s;
const ST = (i) => WT(i) - 0.04;           // a beat lands 1 frame before its word
// beat starts (word indices from build/word_index.txt)
const B = { hook: 0, love: 6, study: 18, rate: 32, same: 42, why: 52, name: 65, take: 71, loop: 82 };
TIMELINE = () => Object.entries(B).map(([k, i]) => [k, i === 0 ? 0 : ST(i) - 0.1]);
PHRASES = null;
READOUT = null;
for (const k of ['love', 'study', 'rate', 'same', 'why', 'name', 'take', 'loop']) cue(ST(B[k]) - 0.12, 'whoosh', -7);
