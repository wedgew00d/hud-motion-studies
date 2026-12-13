#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
node tools/music.cjs
python3 build.py
node tools/capture.cjs
bash tools/encode.sh
