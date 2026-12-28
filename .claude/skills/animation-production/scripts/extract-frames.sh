#!/usr/bin/env bash
# Extrae fotogramas exactos por NÚMERO de fotograma (no por tiempo) para revisión o comparación.
# Uso: extract-frames.sh <video> <carpeta> f1 [f2 ...]
set -euo pipefail
V="$1"; D="$2"; shift 2; mkdir -p "$D"
for f in "$@"; do ffmpeg -v error -i "$V" -vf "select=eq(n\,$f)" -vsync 0 -frames:v 1 "$D/f$(printf %05d "$f").png"; echo "$D/f$(printf %05d "$f").png"; done
