#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/reel.cjs | ffmpeg -nostdin -y -v error -f image2pipe -framerate 24 -vcodec mjpeg -i pipe:0 \
 -i audio/home.mp3 -map 0:v -map 1:a -t 28 -c:v libx264 -threads 4 -preset veryfast -crf 18 -pix_fmt yuv420p \
 -af "afade=t=in:d=0.6,afade=t=out:st=25:d=3" -c:a aac -b:a 160k -movflags +faststart "${1:-Core-v010.mp4}"
