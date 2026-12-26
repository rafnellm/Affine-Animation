# MOTION-021 — Contador numérico en tarjeta fija

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P23, P24. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1168 · 29.148333 s | F1200 · 30.213333 s | 639/600 s (1.065000 s) | 33 |

## Observado en la grabación

- **Descripción:** Un valor monetario aumenta dentro de una tarjeta; marco y métrica de horas permanecen.
- **Capas de atrás a delante:** Panel, tarjetas, número, unidad y microetiquetas.
- **Secuencia de estados:** Valor bajo → incrementos intermedios → cifra alta antes del corte.
- **Encuadre y cámara:** Frontal y sin indicios de cámara física.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Muestras rondan 4,5–20,5 en ~1 s. Curva exacta no determinada.
- **Tecnología:** React/Remotion interpolate
- **Activos y secuencia de implementación:** Interpola valor monotónico con formato fijo de un decimal y tabular-nums. Dimensiona caja por extremo mayor. Usa datos propios verificados o demo señalizada.
- **Aplicación:** Visualizar cambio de métrica propia.
- **Criterios de aceptación:** Sin retrocesos, reflow ni unidades que salten.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1168 · 29.148333 s | F1169 · 29.183333 s | F1184 · 29.685000 s | F1194 · 30.018333 s | F1200 · 30.213333 s | `MOTION-021-01.jpg` |
