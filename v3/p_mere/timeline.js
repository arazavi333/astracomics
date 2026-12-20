// Presenter style (@reelsuniai engine) · "Why you love the song you hated" · Astra DV · 4 scenes, cut on words.
SCENE_FILES = ['scenes/life.js', 'scenes/story.js'];
const WT = (i) => WORDS[Math.max(0, Math.min(WORDS.length - 1, i))].s;
const ST = (i) => WT(i) - 0.04;
const CUT = { study: ST(18) - 0.1, why: ST(42) - 0.1, take: ST(71) - 0.1 };
TIMELINE = () => [['hook', 0], ['study', CUT.study], ['why', CUT.why], ['take', CUT.take]];
PHRASES = null;
READOUT = null;
for (const k of ['study', 'why', 'take']) cue(CUT[k] - 0.12, 'whoosh', -5);
