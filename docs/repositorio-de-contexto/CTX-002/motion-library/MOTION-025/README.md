# MOTION-025 — Checklist por filas con desplazamiento de grupo

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P33, P34. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1704 · 41.078333 s | F1763 · 43.045000 s | 1180/600 s (1.966667 s) | 60 |

## Observado en la grabación

- **Descripción:** A partir de una primera fila se suman etiquetas con checks y el conjunto asciende.
- **Capas de atrás a delante:** Fondo crema, stack vertical, discos, checks y tipo.
- **Secuencia de estados:** Fila única → entradas escalonadas → grupo sube y la fila inicial sale de cuadro.
- **Encuadre y cámara:** Frontal fijo, desplazamiento del grupo en Y.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Stagger visible, apariciones rápidas y pausas de lectura. Curva amortiguada solo candidata.
- **Tecnología:** React/Remotion + SVG
- **Activos y secuencia de implementación:** Altura de fila fija; calcula y de grupo por cantidad visible. Dispara alfa/escala y progreso de check por fila con reloj común.
- **Aplicación:** Enumerar vistas o estados en poco espacio.
- **Criterios de aceptación:** No saltar orden, mantener ejes y ritmo. Respeta safe area.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1704 · 41.078333 s | F1705 · 41.120000 s | F1733 · 42.051667 s | F1732 · 42.016667 s | F1763 · 43.045000 s | `MOTION-025-01.jpg` |
