#!/bin/bash
# Rebuild the optional playback cache from two matching 24 fps image sequences.
# Each input folder contains 0000.jpg..0863.jpg (west) followed by 0864.jpg..1151.jpg (east from 24s).
set -eu
storm=${1:?provide the normal chart frame folder}
calm=${2:?provide the no-storm frame folder}
target="$(cd "$(dirname "$0")/.." && pwd)/video"
mkdir -p "$target"
for dir in "$storm" "$calm";do
  for ((n=0;n<1152;n++));do
    printf -v name '%04d.jpg' "$n"
    if [ ! -s "$dir/$name" ];then echo "Missing $dir/$name" >&2; exit 1;fi
  done
done
ffmpeg -loglevel error -y -threads 3 -framerate 24 -i "$storm/%04d.jpg" \
 -threads 3 -framerate 24 -i "$calm/%04d.jpg" -filter_complex_threads 3 \
 -filter_complex "[0:v][1:v]vstack,scale=832:936:flags=bicubic:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
 -frames:v 1152 -c:v libx264 -threads 6 -preset veryfast -crf 20 -maxrate 2800k -bufsize 3400k \
 -g 18 -keyint_min 18 -sc_threshold 0 -color_primaries bt709 -colorspace bt709 -color_trc bt709 \
 -an -movflags +faststart "$target/plates.mp4"

python3 - "$target" <<'PY'
import sys
from pathlib import Path
p=Path(sys.argv[1])/'plates.mp4'
v=p.read_bytes()
for i,part in enumerate([v[:len(v)//2],v[len(v)//2:]]):
 (p.parent/f'plates-{i}.bin').write_bytes(part)
p.unlink()
PY
