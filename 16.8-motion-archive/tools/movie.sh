#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
export DST="$(mktemp -d)"
trap 'rm -rf -- "$DST"' EXIT
i=0
for item in link split stratum shutter listen echo select call cut stars wipe save path flare return;do
 echo "$item $i";i=$((i+56))
done | xargs -P 2 -n 2 bash -c 'node tools/render.cjs film "$0" 0 28 "$1" && node tools/render.cjs film "$0" 28 56 "$(($1+28))"'
ffmpeg -v error -y -framerate 24 -i "$DST/f%05d.jpg" -stream_loop -1 -i tools/voyage.mp3 -af 'afade=t=in:d=0.33,afade=t=out:st=33.1:d=1.9' -t 35 -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,fade=t=out:st=34.44:d=0.56' -c:v libx264 -preset fast -threads 4 -crf 19 -maxrate 2550k -bufsize 2900k -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -movflags +faststart "${1:-Motion-Archive-highlights.mp4}"
