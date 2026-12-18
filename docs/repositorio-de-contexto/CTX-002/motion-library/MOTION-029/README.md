# MOTION-029 — Trama sobre metraje al entrar el título macro

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P13, P14. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0849 · 18.505000 s | F0868 · 19.138333 s | 380/600 s (0.633333 s) | 20 |

## Observado en la grabación

- **Descripción:** Una retícula de puntos cubre el fondo fotográfico y se disipa mientras permanece la persona y domina el título azul.
- **Capas de atrás a delante:** Video, puntos delimitados, chips, título grande y texto posterior.
- **Secuencia de estados:** Panel claro previo → video con trama fuerte → trama atenuada → título compacto.
- **Encuadre y cámara:** No hace falta cámara 3D. La trama se registra en coordenadas del encuadre.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Disipación visual observable. No se puede separar cuántas celdas cambian de radio o solo de alfa.
- **Tecnología:** Canvas 2D o SVG pattern
- **Activos y secuencia de implementación:** Genera trama con origen estable y controla alfa por tiempo y distancia, usando una ventana espacial para proteger la figura. Conserva el texto por encima.
- **Aplicación:** Introducir un plano humano desde UI sin cambiar de vocabulario gráfico.
- **Criterios de aceptación:** Sin moiré ni pulsación de la grilla, rostro identificable y tipo nítido.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0849 · 18.505000 s | F0850 · 18.540000 s | F0858 · 18.805000 s | F0853 · 18.638333 s | F0868 · 19.138333 s | `MOTION-029-01.jpg` |
