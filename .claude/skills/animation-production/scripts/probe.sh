#!/usr/bin/env bash
# Comprueba las especificaciones técnicas de un vídeo contra lo esperado.
# Uso: probe.sh <video> [fps_esperados] [duracion_esperada_s] [ancho] [alto]
set -euo pipefail
V="$1"; EF="${2:-}"; ED="${3:-}"; EW="${4:-}"; EH="${5:-}"
command -v ffprobe >/dev/null || { echo "ffprobe no disponible"; exit 2; }
read -r W H FPS NB <<<"$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=width,height,r_frame_rate,nb_read_frames -of csv=p=0 "$V" | tr ',' ' ')"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
FPSD=$(awk -F/ -v f="$FPS" 'BEGIN{split(f,a,"/"); printf "%.3f", (a[2]?a[1]/a[2]:a[1])}')
CODEC=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of csv=p=0 "$V")
AUD=$(ffprobe -v error -select_streams a -show_entries stream=codec_name,sample_rate,channels -of csv=p=0 "$V" || true)
echo "archivo:    $V"
echo "resolución: ${W}x${H}   códec/pix: $CODEC"
echo "fps:        $FPSD   fotogramas: $NB   duración: ${DUR}s"
echo "audio:      ${AUD:-ninguno}"
FAIL=0
chk(){ if [ -n "$2" ]; then if awk -v a="$1" -v b="$2" 'BEGIN{exit !((a-b)<0.02 && (b-a)<0.02)}'; then echo "OK   $3 = $1"; else echo "FALLO $3 = $1 (esperado $2)"; FAIL=1; fi; fi; }
chk "$FPSD" "$EF" "fps"
[ -n "$ED" ] && { if awk -v a="$DUR" -v b="$ED" -v f="$FPSD" 'BEGIN{d=a-b; if(d<0)d=-d; exit !(d<=1.5/f)}'; then echo "OK   duración ≈ ${ED}s"; else echo "FALLO duración ${DUR}s (esperado ${ED}s)"; FAIL=1; fi; }
[ -n "$EW" ] && { [ "$W" = "$EW" ] && [ "$H" = "$EH" ] && echo "OK   resolución" || { echo "FALLO resolución ${W}x${H} (esperado ${EW}x${EH})"; FAIL=1; }; }
case "$CODEC" in *,yuv420p*) ;; *yuvj420p*) echo "AVISO pix_fmt yuvj420p (rango completo): suele reproducirse, pero algunas plataformas alteran el contraste; para entrega re-codifica con -pix_fmt yuv420p";; *) echo "AVISO pix_fmt no es yuv420p: puede no reproducirse en navegadores/redes";; esac
exit $FAIL
