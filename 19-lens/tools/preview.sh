#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
dst=$(mktemp -d)
trap 'rm -f "$dst"/gl/0???.jpg "$dst"/gl/states.json; rmdir "$dst/gl" "$dst" 2>/dev/null || true' EXIT
node tools/core.cjs "$dst/gl"
W=1120 python3 tools/gl.py "$dst/gl"
node tools/reel.cjs "$dst" | ffmpeg -v error -nostdin -y -f image2pipe -framerate 24 -vcodec mjpeg -i pipe:0 \
 -i audio/lens.mp3 -map 0:v -map 1:a -t 36 -c:v libx264 -crf 17 -preset veryfast -threads 4 -pix_fmt yuv420p \
 -c:a aac -b:a 160k -movflags +faststart "$1"
