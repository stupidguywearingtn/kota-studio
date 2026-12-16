#!/usr/bin/env bash
# Chaîne complète pour un site : capture humaine ordinateur + téléphone, reel Showroom Kota 9:16,
# boucles pour la page showroom. Usage : produce.sh <slug> <dist> <config.json> <outDir> [--dstart s] [--mstart s] [--path /]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SLUG=$1 DIST=$(realpath "$2") CFG=$(realpath "$3") OUT=$4; shift 4
DSTART=0; MSTART=0; PTH=/; PLAN=""
while [ $# -gt 0 ]; do case $1 in --dstart) DSTART=$2; shift 2;; --mstart) MSTART=$2; shift 2;; --path) PTH=$2; shift 2;; --plan) PLAN="--plan $2"; shift 2;; *) shift;; esac; done
mkdir -p "$OUT/raw"
PORT=$(( 4100 + RANDOM % 800 ))
node "$HERE/serve.mjs" "$DIST" $PORT & SRV=$!
trap "kill $SRV 2>/dev/null" EXIT
sleep 1
URL="http://127.0.0.1:$PORT$PTH"
node "$HERE/human.mjs" "$SLUG-desktop" "$URL" "$OUT/raw" --w ${DW:-1440} --h ${DH:-900} --maxdur 30 --fps ${FPS:-30} $PLAN > "$OUT/raw/desktop.log" 2>&1 &
P1=$!
node "$HERE/human.mjs" "$SLUG-mobile" "$URL" "$OUT/raw" --w 390 --h 844 --maxdur 20 --cursor 0 --fps ${FPS:-30} $PLAN > "$OUT/raw/mobile.log" 2>&1 &
P2=$!
wait $P1 || echo "desktop: échec (voir raw/desktop.log)"; wait $P2 || echo "mobile: échec (voir raw/mobile.log)"
D="$OUT/raw/$SLUG-desktop.mp4"; M="$OUT/raw/$SLUG-mobile.mp4"
MARG=(); [ -s "$M" ] && MARG=(--mobile "$M" --mstart $MSTART)
node "$HERE/showroom.mjs" "$CFG" "$D" "$OUT/$SLUG-showroom-kota-9x16.mp4" --dstart $DSTART "${MARG[@]}"
cp "$D" "$OUT/$SLUG-capture-ordinateur-16x10.mp4"
# Boucles page showroom
SM=${LOOPS_DIR:-$OUT/boucles}; mkdir -p "$SM"
ffmpeg -loglevel error -y -ss $DSTART -i "$D" -t 10 -vf "fps=30,scale=1280:800:flags=lanczos" -an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart "$SM/d.mp4"
ffmpeg -loglevel error -y -ss $(echo "$DSTART+1.5" | bc) -i "$D" -frames:v 1 -vf scale=1280:800 -c:v libwebp -quality 80 "$SM/d-poster.webp"
if [ -s "$M" ]; then
  ffmpeg -loglevel error -y -ss $MSTART -i "$M" -t 10 -vf "fps=30,scale=390:844" -an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart "$SM/m.mp4"
  ffmpeg -loglevel error -y -ss $(echo "$MSTART+1.5" | bc) -i "$M" -frames:v 1 -c:v libwebp -quality 80 "$SM/m-poster.webp"
  cp "$M" "$OUT/$SLUG-capture-telephone.mp4"
fi
# Planche de contrôle
for t in 0.8 4 8 11; do ffmpeg -loglevel error -y -ss $t -i "$OUT/$SLUG-showroom-kota-9x16.mp4" -frames:v 1 -vf scale=360:-1 "$OUT/raw/c$t.jpg"; done
ffmpeg -loglevel error -y -i "$OUT/raw/c0.8.jpg" -i "$OUT/raw/c4.jpg" -i "$OUT/raw/c8.jpg" -i "$OUT/raw/c11.jpg" -filter_complex hstack=4 "$OUT/$SLUG-planche.jpg"
ls -la "$OUT" "$SM"
