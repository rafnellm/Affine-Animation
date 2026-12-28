#!/usr/bin/env bash
# Comparación lado a lado (p. ej. panel de storyboard o style frame vs fotograma renderizado) con etiquetas y SSIM orientativo.
# Uso: compare.sh <referencia.png> <render.png> <salida.png> ["etiqueta ref"] ["etiqueta render"]
set -euo pipefail
A="$1"; B="$2"; O="$3"; LA="${4:-referencia}"; LB="${5:-render}"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
H=$(identify -format %h "$B"); convert "$A" -resize x$H "$TMP/a.png"
montage -label "$LA" "$TMP/a.png" -label "$LB" "$B" -tile 2x -geometry +8+8 -background '#111' -fill '#ddd' -pointsize 16 "$O"
W=$(identify -format %w "$B"); convert "$A" -resize ${W}x${H}! "$TMP/a2.png"
S=$(ffmpeg -v info -i "$TMP/a2.png" -i "$B" -lavfi ssim -f null - 2>&1 | grep -oE 'All:[0-9.]+' || true)
echo "comparación: $O   SSIM ${S:-n/d} (orientativo: mide parecido de píxel, no calidad artística)"
