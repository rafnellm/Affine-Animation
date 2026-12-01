# MOTION-022 — Metraje humano con paneles frontales superpuestos

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P25, P26, P27, P28. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1234 · 31.345000 s | F1353 · 34.341667 s | 1798/600 s (2.996667 s) | 120 |
| 2 | F1411 · 35.496667 s | F1470 · 36.503333 s | 604/600 s (1.006667 s) | 60 |

## Observado en la grabación

- **Descripción:** Persona junto a UI, luego reunión con tarjetas frontales. La captura superpone recomendaciones y se interrumpe por el escritorio.
- **Capas de atrás a delante:** Metraje, paneles, recorte/sombra y overlay externo separado.
- **Secuencia de estados:** Persona y ventana → sala con overlay → retorno a sala → tres paneles legibles.
- **Encuadre y cámara:** Perspectiva pertenece al metraje. UI frontal en su propio plano.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Partes ocultas impiden medir la entrada de tarjetas. En el tramo final se observa orden horizontal y separación.
- **Tecnología:** Remotion DOM + metraje autorizado
- **Activos y secuencia de implementación:** Slot por panel y zonas de exclusión para rostros. Reconstruye la disposición comprobable; usa fades breves como propuesta y evita animaciones no verificadas.
- **Aplicación:** Conectar entorno humano con datos y UI.
- **Criterios de aceptación:** Las tarjetas quedan legibles y no se confunden con recomendaciones del reproductor.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1234 · 31.345000 s | F1235 · 31.380000 s | F1293 · 33.111667 s | F1238 · 31.478333 s | F1353 · 34.341667 s | `MOTION-022-01.jpg` |
| 2 | F1411 · 35.496667 s | F1412 · 35.510000 s | F1440 · 35.990000 s | F1467 · 36.455000 s | F1470 · 36.503333 s | `MOTION-022-02.jpg` |
