# MOTION-016 — Split teclado y dashboard con check en unión

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P15, P16. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0952 · 21.946667 s | F0996 · 23.413333 s | 880/600 s (1.466667 s) | 45 |

## Observado en la grabación

- **Descripción:** Metraje de manos, dashboard a la derecha, tipo de dos líneas y check circular que se superpone a la unión.
- **Capas de atrás a delante:** Video izquierdo, panel recortado, título, círculo y check.
- **Secuencia de estados:** Entrada a split → aparición de segunda línea → confirmación sobre borde.
- **Encuadre y cámara:** Frontal, movimiento orgánico en video independiente de UI.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Entrada rápida y secuencia por línea. No se ve rebote inequívoco.
- **Tecnología:** CSS clip + Remotion
- **Activos y secuencia de implementación:** Dos columnas con clips separados. Revela segunda línea y ancla check al borde interno. Prueba escala 0,75→1 y ease-out breve.
- **Aplicación:** Conectar uso humano y respuesta de sistema.
- **Criterios de aceptación:** Check no cubre dato principal y la unión queda limpia.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0952 · 21.946667 s | F0953 · 21.975000 s | F0974 · 22.676667 s | F0992 · 23.281667 s | F0996 · 23.413333 s | `MOTION-016-01.jpg` |
