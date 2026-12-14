#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
export DST="$(mktemp -d)"
trap 'rm -rf -- "$DST"' EXIT
seq 0 48 816 | xargs -P 2 -n 1 bash -c 'node tools/frames.cjs "$0" "$(($0+48))"'
ffmpeg -v error -y -framerate 24 -i "$DST/f%05d.jpg" -i audio/voyage.mp3 \
 -af 'afade=t=in:d=0.42,afade=t=out:st=34.4:d=1.6' -t 36 \
 -vf 'scale=1280:720:out_color_matrix=bt709:out_range=tv,format=yuv420p,fade=t=out:st=35.56:d=0.44' -c:v libx264 -preset fast -crf 20 -threads 4 \
 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -movflags +faststart "${1:-Worldline-v010.mp4}"
