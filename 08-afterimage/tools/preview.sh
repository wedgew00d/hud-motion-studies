#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [ "${1:-}" != "--encode" ];then
 mkdir -p reel
 seq 0 45 539 | xargs -P 3 -n1 bash -c 'node tools/grid-frames.cjs "$0" "$(($0+45))"'
fi
ffmpeg -hide_banner -loglevel error -nostdin -y -threads 3 -framerate 30 -i reel/%04d.jpg -i night.mp3 -t 18 -af 'afade=t=in:st=0:d=0.45,afade=t=out:st=16.6:d=1.4' -c:v libx264 -threads 4 -crf 17 -preset fast -pix_fmt yuv420p -vf scale=out_color_matrix=bt709:out_range=tv -color_primaries bt709 -colorspace bt709 -color_trc bt709 -c:a aac -b:a 160k -movflags +faststart Afterimage-v020.mp4
