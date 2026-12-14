#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
root=${1:?Pass the PNG source folder}
mkdir -p art
for name in reika mio sera hall;do
  ffmpeg -nostdin -v error -i "$root/$name.png" -c:v libwebp -quality 95 -compression_level 6 -y art/$name.webp
  case $name in
   reika) area=348:288:824:110;;
   mio) area=406:282:724:148;;
   sera) area=300:238:524:100;;
   hall) continue;;
  esac
  ffmpeg -nostdin -v error -i "$root/$name-b.png" -vf "crop=$area" -c:v libwebp -quality 97 -compression_level 6 -y art/$name-b.webp
done
