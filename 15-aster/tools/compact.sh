#!/usr/bin/env bash
# The offline GitHub edition keeps all 100 images. Only the 97 study cuts use smaller previews.
set -eu
cd "$(dirname "$0")/.."
export DST="$(mktemp -d)"
trap 'rm -rf -- "$DST"' EXIT
mkdir -p "$DST/modules/cg/cuts"
cp -R art audio fonts src shell.html build.py "$DST/"
cp -R modules/memory modules/config "$DST/modules/"
cp -R modules/cg/{art,src,thumbs,*.json,*.html,*.mp3} "$DST/modules/cg/"
printf '%s\n' modules/cg/cuts/*.webp | xargs -P 3 -n 1 bash -c 'convert "$0" -resize "720x405>" -quality 70 "$DST/$0"'
python3 "$DST/build.py" --link https://wedgew00d.github.io/hud-motion-studies/15-aster/ --file "$PWD/Aster-v010.html"
