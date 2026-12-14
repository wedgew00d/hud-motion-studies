#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
export DST="$(mktemp -d)"
trap 'rm -rf -- "$DST"' EXIT
seq 0 60 420 | xargs -P 4 -n 1 bash -c 'node tools/frames.cjs "$0" "$(($0+60))"'
ffmpeg -loglevel error -y -framerate 30 -i "$DST/f%05d.jpg" -stream_loop -1 -i audio/reply.mp3 -t 16 \
 -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p' -c:v libx264 -preset fast -crf 20 -threads 4 \
 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -af 'afade=t=in:d=0.45,afade=t=out:st=14.5:d=1.5' \
 -movflags +faststart "${1:-Harmonics-v010.mp4}"
