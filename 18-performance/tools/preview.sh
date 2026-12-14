#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
scratch=$(mktemp -d)
trap 'rm -f "$scratch/tones.f32"; rmdir "$scratch"' EXIT
node tools/tones.cjs > "$scratch/tones.f32"
node tools/reel.cjs | ffmpeg -v error -nostdin -y -f image2pipe -framerate 24 -vcodec mjpeg -i pipe:0 \
  -i audio/home.mp3 -f f32le -ar 44100 -ac 2 -i "$scratch/tones.f32" \
  -filter_complex '[1:a]volume=0.68[bed];[bed][2:a]amix=inputs=2:normalize=0,afade=t=in:d=0.45,afade=t=out:st=22.7:d=1.3[mix]' \
  -map 0:v -map '[mix]' -t 24 -c:v libx264 -crf 17 -preset veryfast -threads 4 -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart "$1"
