#!/usr/bin/env bash
# Escaneo técnico automático: negros, congelados, cortes, saltos de luminancia (posible flicker) y audio.
# No sustituye la revisión visual: señala dónde mirar.
# Uso: qc-scan.sh <video> [umbral_flicker=12]
set -uo pipefail
V="$1"; TH="${2:-12}"
FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$V" | awk -F/ '{printf "%.6f", ($2?$1/$2:$1)}')
echo "== Negro (≥0,1 s)"; ffmpeg -v info -i "$V" -vf "blackdetect=d=0.1:pic_th=0.98" -an -f null - 2>&1 | grep -o 'black_start.*' || echo "ninguno"
echo "== Congelado (≥0,5 s)"; ffmpeg -v info -i "$V" -vf "freezedetect=n=0.001:d=0.5" -an -f null - 2>&1 | grep -oE 'freeze_(start|duration|end).*' | paste - - - 2>/dev/null || echo "ninguno"
echo "== Cortes detectados (scdet)"; ffmpeg -v info -i "$V" -vf "scdet=threshold=10" -an -f null - 2>&1 | grep -oE 'lavfi.scd.time: [0-9.]+' | awk -v f="$FPS" '{printf "corte t=%.3fs f=%d\n",$2,$2*f}' || true
echo "== Saltos de luminancia media > $TH (posible flicker o corte)"
ffmpeg -v error -i "$V" -vf "signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -an -f null - 2>/dev/null \
 | awk -v th="$TH" -v f="$FPS" '/frame:/{split($2,a,":");n=a[2]} /YAVG/{split($0,b,"=");y=b[2]; if(NR>2 && (y-p>th||p-y>th)) printf "f=%d t=%.3fs ΔY=%.1f\n",n,n/f,y-p; p=y}' | head -40
if ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$V" | grep -q .; then
  echo "== Audio: sonoridad (EBU R128)"; ffmpeg -v info -i "$V" -af ebur128 -f null - 2>&1 | grep -A6 'Summary' | grep -E 'I:|LRA:|Peak' || true
  echo "== Silencios (≥0,5 s, < -50 dB)"; ffmpeg -v info -i "$V" -af "silencedetect=n=-50dB:d=0.5" -f null - 2>&1 | grep -oE 'silence_(start|end).*' || echo "ninguno"
else echo "== Audio: sin pista"; fi
