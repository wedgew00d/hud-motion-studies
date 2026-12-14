#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p event-reel
export DST=event-reel
if [ "${1:-}" != '--encode' ];then
 seq 0 48 863 | xargs -P 3 -n1 bash -c 'node tools/frames.cjs "$0" "$(($0+48))"'
fi
node tools/music.cjs
ffmpeg -loglevel error -nostdin -y -threads 3 -framerate 24 -i event-reel/%04d.jpg -f s16le -ar 44100 -ac 2 -i film.pcm -c:v libx264 -threads 5 -preset fast -crf 18 -pix_fmt yuv420p -vf scale=out_color_matrix=bt709:out_range=tv -color_primaries bt709 -colorspace bt709 -color_trc bt709 -c:a aac -b:a 160k -movflags +faststart Afterimage-events-v020.mp4
