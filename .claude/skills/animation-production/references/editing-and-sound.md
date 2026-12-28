# Editorial y sonido

## 1. Montaje
- **[I] Regla de seis de Walter Murch** (*In the Blink of an Eye*): prioridad de un corte — emoción (51 %), historia (23 %), ritmo (10 %), eye-trace (7 %), plano 2D de pantalla (5 %), espacio 3D (4 %). Si hay que sacrificar, se sacrifica desde abajo.
- **Cortar en movimiento** oculta el corte; **cortar en reposo** lo acentúa.
- **Corte vs. movimiento continuo**: un corte marca un cambio de idea o estado con más fuerza que cualquier transición; un plano continuo mantiene el mapa mental del espacio. Elige según lo que la historia necesita en ese punto.
- Duración de plano: lo justo para que se lea + el tiempo emocional. En trailers, planos de 0,5–3 s son habituales [I]; la variación es lo que crea ritmo.

## 2. Ritmo
- Ritmo interno (movimiento dentro del plano) + ritmo externo (cortes). Ambos deben dialogar con la música.
- Aceleración hacia el clímax (planos más cortos, más energía), respiro antes del cierre.
- El silencio o la caída de música antes de un golpe aumenta su impacto.

## 3. Sincronía audiovisual
- **[I] Síncresis** (Michel Chion, *Audio-Vision*): el cerebro fusiona un sonido y una imagen simultáneos en un único evento. Por eso un impacto visual sin su sonido se siente débil.
- Golpes visuales en el fotograma del ataque del sonido (±1 fotograma). Guarda los fotogramas de los golpes como marcadores compartidos.
- Tempo: a 120 BPM un pulso = 0,5 s = 15 fotogramas a 30 fps (12 a 24 fps). Diseñar duraciones en múltiplos de pulso facilita el montaje.

## 4. Diseño sonoro
Capas: música, efectos (whooshes, impactos, UI clicks), ambientes, voz. Reglas [S]:
- Cada sonido apoya una acción visible o un cambio de estado; evita la alfombra de whooshes en cada movimiento.
- El sonido de UI debe ser coherente (una "familia").
- Deja espacio de frecuencias para la voz si la hay.

## 5. Sonoridad y entrega
- Objetivos habituales [I/V, comprobar con la plataforma]: plataformas online ≈ −14 LUFS integrados, true peak ≤ −1 dBTP; emisión europea EBU R128 −23 LUFS.
- Medir con `scripts/qc-scan.sh` (ebur128). Normalizar con `loudnorm`.

## 6. Versionado y entregables
- Nomenclatura: `proyecto_pieza_v###_AAAAMMDD_resolución_fps.mp4`.
- Formatos: master (alta calidad, p. ej. ProRes o H.264 CRF bajo), web (H.264 yuv420p, AAC 48 kHz), redes (9:16, 1:1 si aplica, con subtítulos quemados si se ve sin sonido).
- Subtítulos/captions: `.srt` y versión quemada.
- Lista de entrega con especificaciones verificadas por `scripts/probe.sh`.

## 7. Errores frecuentes
| Error | Detección | Corrección |
|---|---|---|
| Golpe visual desfasado del sonido | Revisar fotograma a fotograma en el acento | Marcadores compartidos |
| Ritmo monótono | Duraciones de plano casi iguales | Variar; acelerar hacia el clímax |
| Música que tapa la voz | Escucha en altavoces pequeños | Ducking/EQ |
| Sonoridad fuera de objetivo | ebur128 | loudnorm |
| Cortes por inercia (cada 2 s) | Patrón regular sin motivo | Cortar por idea, no por reloj |
