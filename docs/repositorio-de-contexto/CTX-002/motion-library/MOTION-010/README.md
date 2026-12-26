# MOTION-010 — Split con trama, arco y check

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P09, P10. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0545 · 9.948333 s | F0645 · 11.700000 s | 1051/600 s (1.751667 s) | 101 |

## Observado en la grabación

- **Descripción:** Pregunta a la izquierda y retrato a la derecha, inicialmente con semitono. Arco azul crece y da paso a confirmación sólida.
- **Capas de atrás a delante:** Panel crema, texto, imagen recortada, trama, arco SVG, disco y check.
- **Secuencia de estados:** Tipo macro → split con trama y arco parcial → arco extenso → disco con check y retrato más limpio.
- **Encuadre y cámara:** Frontal, cámara de metraje sin calibración disponible.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Cambio de longitud angular y visibilidad de trama. Sustitución arco/disco; no se demuestra un morph continuo.
- **Tecnología:** SVG + Canvas 2D opcional
- **Activos y secuencia de implementación:** Aplica trama solo al panel. Revela arco por pathLength, luego cruza alfa hacia el disco y dibuja check. Limita tramas a máscara rectangular.
- **Aplicación:** Pasar de pregunta o proceso a confirmación.
- **Criterios de aceptación:** Centro compartido y texto limpio. La trama queda confinada al panel.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0545 · 9.948333 s | F0546 · 9.968333 s | F0595 · 10.823333 s | F0591 · 10.755000 s | F0645 · 11.700000 s | `MOTION-010-01.jpg` |
