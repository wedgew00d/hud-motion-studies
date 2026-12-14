#!/bin/bash
set -eu
cd "$(dirname "$0")"/..
input="${1:-../dawn}"
mkdir -p art compact
for p in "$input"/art/*; do
  name=$(basename "${p%.*}")
  w=960; q=61; action='null'
  case "$name" in
    *-smile) action=crop=722:632:0:0; w=486; q=60;;
    sera|reika|mio) w=604; q=64;;
    deck|bay) w=976;q=64;;
    0*) w=704;q=56;;
    coffee) w=1152;q=74;;
  esac
  ffmpeg -loglevel error -y -i "$p" -vf "$action" -c:v libwebp -compression_level 5 -quality 94 -frames:v 1 "art/$name.webp"
  ffmpeg -loglevel error -y -i "$p" -vf "$action,scale=$w:-2:flags=lanczos" -c:v libwebp -compression_level 6 -quality "$q" -frames:v 1 "compact/$name.webp"
done
for name in local planet region; do
  cp "$input/data/$name.png" art/
  ffmpeg -loglevel error -y -i "$input/data/$name.png" -vf "scale=576:-2:flags=area,format=gbrp" -c:v libwebp -quality 78 -frames:v 1 "compact/$name.webp"
done
for ff in barlow-condensed dm-mono; do
 pyftsubset "fonts/$ff.ttf" --output-file="fonts/$ff.woff" --flavor=woff --unicodes="U+0000-00FF,U+2000-206F,U+2190-219F,U+0394,U+25A0-25FF" --no-hinting
done
du -ch compact/*; du -ch art/* |tail -12
cp "$input/data/harbor.bin" art/
mkdir -p compact-audio
for f in audio/*.mp3; do
  ffmpeg -y -loglevel error -i "$f" -ac 1 -ar 24000 -b:a 24k -c:a libmp3lame "compact-audio/${f##*/}"
done
