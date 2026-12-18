# MOTION-011 — Barrido de retícula a iris y esfera de marca

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P10, P11, P35, P36. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0643 · 11.658333 s | F0683 · 12.965000 s | 784/600 s (1.306667 s) | 41 |
| 2 | F1846 · 45.813333 s | F1889 · 47.245000 s | 859/600 s (1.431667 s) | 44 |

## Observado en la grabación

- **Descripción:** Trama de puntos invade el metraje, rodea un disco oscuro y se sustituye por esfera luminosa que reduce escala. Motivo recurrente.
- **Capas de atrás a delante:** Metraje, trama, fondo azul, iris, disco radial, punto interno y wordmark.
- **Secuencia de estados:** Trama parcial → trama llena el marco/iris oscuro → esfera grande → emblema pequeño.
- **Encuadre y cámara:** Dolly aparente centrado, atribuible a cambio de escala. Punto interno cambia de posición.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Grilla regular, variación de densidad aparente y arco interno. No demuestra simulación de partículas ni órbita real.
- **Tecnología:** Canvas 2D o SVG pattern + Remotion
- **Activos y secuencia de implementación:** Controla radio por posición y tiempo, abre iris con máscara radial. Funde a disco radial, mueve punto interno por arco corto y reduce todo alrededor del centro. Usa shader solo si una prueba de densidad lo exige.
- **Aplicación:** Firma gráfica modular propia de AFFiNE.
- **Criterios de aceptación:** Centro estable, sin moiré, caídas bruscas de luminancia ni bandas.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0643 · 11.658333 s | F0644 · 11.671667 s | F0663 · 12.298333 s | F0669 · 12.500000 s | F0683 · 12.965000 s | `MOTION-011-01.jpg` |
| 2 | F1846 · 45.813333 s | F1847 · 45.846667 s | F1867 · 46.515000 s | F1874 · 46.743333 s | F1889 · 47.245000 s | `MOTION-011-02.jpg` |
