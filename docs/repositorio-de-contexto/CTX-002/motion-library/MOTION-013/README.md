# MOTION-013 — Corte de mosaico a ventana unificada

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P12, P13. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0782 · 16.275000 s | F0849 · 18.505000 s | 1338/600 s (2.230000 s) | 68 |

## Observado en la grabación

- **Descripción:** Cambio inmediato a dashboard único sobre fondo compatible. La ventana cambia de escala sutilmente.
- **Capas de atrás a delante:** Fondo radial, mosaico saliente y ventana entrante con marco y UI.
- **Secuencia de estados:** Mosaico → corte F0784 → panel separado y hold.
- **Encuadre y cámara:** Zoom digital centrado estimado. Sin FOV inferible.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Corte entre layouts. No se observa geometría de cada tarjeta fusionándose.
- **Tecnología:** Remotion DOM
- **Activos y secuencia de implementación:** Empareja centros y color de fondo. Haz cut a ventana y ensaya scale 1,08→1, con bitmap o DOM nítido durante hold.
- **Aplicación:** Pasar de módulos a una vista canónica.
- **Criterios de aceptación:** Sin suavidad residual ni afirmación de fusión automática en la UI.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0782 · 16.275000 s | F0783 · 16.301667 s | F0815 · 17.373333 s | F0804 · 17.003333 s | F0849 · 18.505000 s | `MOTION-013-01.jpg` |
