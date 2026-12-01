# MOTION-020 — Cambio de estado de píldora bajo el cursor

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P23, P31. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1124 · 27.681667 s | F1168 · 29.148333 s | 880/600 s (1.466667 s) | 45 |
| 2 | F1557 · 38.013333 s | F1631 · 39.298333 s | 771/600 s (1.285000 s) | 75 |

## Observado en la grabación

- **Descripción:** Una píldora cambia a verde y sustituye su etiqueta. Filas vecinas permanecen sin cambios en las dos demostraciones.
- **Capas de atrás a delante:** Panel, filas, cajas de píldora, color, textos y puntero.
- **Secuencia de estados:** Preestado oscuro/gris → cursor coincide → estado verde estable.
- **Encuadre y cámara:** Macro frontal fijo.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Sustitución rápida, sin sobrepaso visible. F1146 y F1590 son muestras confirmadas del estado verde.
- **Tecnología:** React DOM + Remotion
- **Activos y secuencia de implementación:** Reserva dimensiones, cambia label/fill por evento en frame. Posiciona hotspot del cursor. Blend corto opcional si conserva contraste.
- **Aplicación:** Evidenciar respuesta de una acción comprobada.
- **Criterios de aceptación:** Una sola fila cambia. Color y texto legibles antes y después.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1124 · 27.681667 s | F1125 · 27.710000 s | F1146 · 28.411667 s | F1146 · 28.411667 s | F1168 · 29.148333 s | `MOTION-020-01.jpg` |
| 2 | F1557 · 38.013333 s | F1558 · 38.026667 s | F1594 · 38.651667 s | F1590 · 38.583333 s | F1631 · 39.298333 s | `MOTION-020-02.jpg` |
