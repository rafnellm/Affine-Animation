#!/usr/bin/env bash
# Hoja de contactos de un vídeo: N fotogramas equiespaciados o en tiempos dados, etiquetados con tiempo y nº de fotograma.
# Uso: contact-sheet.sh <video> <salida.png> [N=12 | t1,t2,...] [columnas=4] [ancho_miniatura=480]
set -euo pipefail
V="$1"; OUT="$2"; SEL="${3:-12}"; COLS="${4:-4}"; TW="${5:-480}"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$V" | awk -F/ '{printf "%.6f", ($2?$1/$2:$1)}')
if [[ "$SEL" == *,* ]] || [[ "$SEL" == *.* ]]; then IFS=',' read -ra TS <<<"$SEL"
else TS=(); for i in $(seq 0 $((SEL-1))); do TS+=("$(awk -v d="$DUR" -v n="$SEL" -v i="$i" 'BEGIN{printf "%.3f", (d*(i+0.5))/n}')"); done; fi
i=0; for t in "${TS[@]}"; do
  fr=$(awk -v t="$t" -v f="$FPS" 'BEGIN{printf "%d", t*f}')
  ffmpeg -v error -ss "$t" -i "$V" -frames:v 1 -vf "scale=${TW}:-2" "$TMP/$(printf %03d $i).png"
  echo "$(printf %03d $i).png t=${t}s f=${fr}" >> "$TMP/labels"; i=$((i+1)); done
ARGS=(); while read -r f l; do ARGS+=(-label "$l" "$TMP/$f"); done < "$TMP/labels"
montage "${ARGS[@]}" -tile "${COLS}x" -geometry +6+6 -background '#111' -fill '#ddd' -pointsize 14 "$OUT"
echo "hoja de contactos: $OUT (${#TS[@]} fotogramas)"
