# MOTION-023 — De macro de botón a tabla guiado por cursor

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P28, P29, P30. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1470 · 36.503333 s | F1556 · 37.991667 s | 893/600 s (1.488333 s) | 87 |

## Observado en la grabación

- **Descripción:** Cursor se acerca a botón azul y el plano corta a resumen tabular con filtros y avatares.
- **Capas de atrás a delante:** Fondo crema, ventana, botón, cursor, tabla y avatares.
- **Secuencia de estados:** Puntero separado → llega al botón → corte a tabla F1511 → foco sobre elementos.
- **Encuadre y cámara:** Frontal en ambos estados, con salto de layout.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Trayectoria corta. Causalidad de producto editorial, no flujo validado.
- **Tecnología:** Remotion DOM + cursor SVG
- **Activos y secuencia de implementación:** Anima el hotspot a la caja del botón. Cambia composición en beat de proximidad y mantiene paleta de acentos consistente.
- **Aplicación:** Mostrar interacción y resultado verificables.
- **Criterios de aceptación:** Cursor legible, acción y estado posterior claros. No fingir flujo real.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1470 · 36.503333 s | F1471 · 36.518333 s | F1513 · 37.248333 s | F1511 · 37.213333 s | F1556 · 37.991667 s | `MOTION-023-01.jpg` |
