#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
export DST="$(mktemp -d)"
trap 'rm -rf -- "$DST"' EXIT
seq 0 24 600 | xargs -P 2 -n 1 bash -c 'node tools/frames.cjs "$0" "$(($0+24))"'
ffmpeg -v error -y -framerate 24 -i "$DST/f%05d.jpg" -i audio/echo.mp3 -i audio/table.mp3 -i audio/home.mp3 \
 -filter_complex '[1:a]afade=t=in:d=0.4,afade=t=out:st=11.5:d=1.2[a];[2:a]afade=t=in:st=11.5:d=1.2,afade=t=out:st=21.2:d=1.2[b];[3:a]afade=t=in:st=21.2:d=1.2,afade=t=out:st=24.6:d=1.4[c];[a][b][c]amix=inputs=3:normalize=0[score]' \
 -map 0:v -map '[score]' -t 26 -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,fade=t=out:st=25.45:d=0.55' -c:v libx264 -preset fast -crf 19 -threads 4 \
 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -movflags +faststart "${1:-Constellation-v010.mp4}"
