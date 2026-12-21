#!/bin/bash
# render_one.sh <slug> <seed> : final 1080p render, lo-fi mix, mux -> outputs/<slug>.mp4
S=/tmp/claude-0/-home-claude/d8e302ed-25f9-58e2-b7e3-b69efb695d11/scratchpad; cd $S/reelsuni
node skill/tools/reel.mjs video videos/$1 --final --fps 30 > videos/$1/render.log 2>&1 || { echo "RENDER FAIL $1"; exit 1; }
python3 $S/work/finish.py videos/$1 $S/work/final/$1.mp4 $2 -19 2>&1 | tail -1
