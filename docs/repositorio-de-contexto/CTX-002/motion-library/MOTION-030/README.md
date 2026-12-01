# MOTION-030 — Acento de columna redondeada con etiquetas flotantes

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P18, P19. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1006 · 23.746667 s | F1012 · 23.948333 s | 121/600 s (0.201667 s) | 7 |

## Observado en la grabación

- **Descripción:** Placa breve con barras de punta circular y cajas de semana. Una barra azul destaca frente a barras claras.
- **Capas de atrás a delante:** Fondo marfil, columna protagonista, secundarias, nodos redondos y callouts blancos.
- **Secuencia de estados:** Corte a gráfico → estado destacado observable → corte a lista de fechas.
- **Encuadre y cámara:** Frontal. Altura de columnas organiza profundidad gráfica.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** La placa no basta para medir crecimiento real. El tiempo de aparición y el orden de capas sí se observan.
- **Tecnología:** SVG + DOM
- **Activos y secuencia de implementación:** Construye barras como rectángulos redondeados, fija anclajes de callout por columna y posición de datos. En una recreación, el resaltado puede interpolar saturación sin modificar escala.
- **Aplicación:** Representar hitos, fases o relaciones propias.
- **Criterios de aceptación:** No inferir datos ni simular un eje no documentado. Las cajas siguen fijadas a sus columnas.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1006 · 23.746667 s | F1007 · 23.781667 s | F1009 · 23.845000 s | F1008 · 23.810000 s | F1012 · 23.948333 s | `MOTION-030-01.jpg` |
