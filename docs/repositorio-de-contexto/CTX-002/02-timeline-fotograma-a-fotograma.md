# Timeline fotograma a fotograma · CTX-002

[Inventario CSV completo](inventario-fotogramas.csv) · [Planos y transiciones](01-desglose-audiovisual.md) · [Biblioteca](03-catalogo-motion-stock.md).

- 2.192 fotogramas H.264 decodificados en orden de presentación, con índices F0000–F2191. Primer PTS 0/600 s. Último PTS 32.126/600 s (53.543333 s). El contenedor termina en 53,565 s.
- La base temporal es 1/600 s. Los pasos observados van de 4 a 150 ticks. La media de la pista es 438400/10713 fps (~40,92). La tasa nominal 600/1 del contenedor no demuestra cadencia de la obra. Se mantuvo cada muestra del adjunto.
- Cada fila registra índice, PTS entero, PTS decimal, incremento al siguiente PTS, duración propia cuando está informada, bloque, plano, efectos activos candidatos y cambio medio RGB. Una fila puede pertenecer a varios recursos.
- Los valores de cambio son diferencia absoluta media entre imágenes adyacentes en una región central a 192 × 108. Sirven para localizar cortes y cambios, y no identifican por sí solos movimiento de cámara. La columna de duplicados solo compara esos RGB reducidos.
- Todos los fotogramas recibieron inspección automatizada y aparecen en 28 hojas cronológicas privadas. La lectura visual detallada de estados y puntos de corte se hizo con hojas densas y comparaciones de fotogramas contiguos. El etiquetado por recurso usa los tramos de sus fichas.
- Las hojas por efecto incluyen muestra inicial, entrada, intermedio, punto clave y final. En clips muy cortos o con hold, algunas posiciones pueden coincidir. Ver el [informe de control](07-control-de-calidad.md).
