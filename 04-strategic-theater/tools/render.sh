#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export ROUTE="${1:-a}"
case "$ROUTE" in a|b) ;; *) echo 'Choose a or b' >&2; exit 1;; esac
mkdir -p graw reel04
node tools/sound.cjs
node tools/states.cjs
W=1600 python3 tools/gl.py 0 864
node tools/composite.cjs all 0 864
ffmpeg -loglevel error -y -framerate 24 -threads 3 -i reel04/%04d.jpg \
  -f s16le -ar 44100 -ac 2 -i "${ROUTE}04.pcm" -c:v libx264 -profile:v high -crf 20 \
  -threads 5 -preset fast -maxrate 15M -bufsize 30M -color_primaries bt709 -colorspace bt709 \
  -color_trc bt709 -vf scale=out_color_matrix=bt709:out_range=tv -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart "Strategic-Theater-${ROUTE}.mp4"
