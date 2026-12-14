#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
ffmpeg -loglevel error -y -threads 4 -framerate 24 -i reel/%04d.jpg -f s16le -ar 44100 -ac 2 -i reel.pcm \
  -c:v libx264 -threads 5 -preset fast -crf 18 -maxrate 14M -bufsize 26M -vf scale=out_color_matrix=bt709:out_range=tv -pix_fmt yuv420p \
  -color_primaries bt709 -colorspace bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart Orbital-System-v010.mp4
