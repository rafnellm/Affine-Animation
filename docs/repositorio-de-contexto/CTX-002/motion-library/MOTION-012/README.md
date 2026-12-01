# MOTION-012 — Entrada perimetral de mosaico de paneles

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P11, P12. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0721 · 14.236667 s | F0783 · 16.301667 s | 1239/600 s (2.065000 s) | 63 |

## Observado en la grabación

- **Descripción:** Tarjetas de UI se incorporan desde bordes y dejan hueco central para el nombre.
- **Capas de atrás a delante:** Fondo azul, centro de marca, paneles frontales con sombras y retícula.
- **Secuencia de estados:** Marca sola → paneles parciales → mosaico con corredor central.
- **Encuadre y cámara:** Fijo aparente, profundidad por solape y sombra.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Stagger multidireccional, luego hold; easing original sin comprobar.
- **Tecnología:** React/Remotion DOM
- **Activos y secuencia de implementación:** Define slots y vectores desde fuera de cuadro. Interpola translate con ease-out y delay por grupo. Preserva zona de exclusión central y recorta viewport.
- **Aplicación:** Introducir varias vistas alrededor de un documento ancla.
- **Criterios de aceptación:** Ningún panel tapa el centro ni pierde legibilidad cuando queda en reposo.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0721 · 14.236667 s | F0722 · 14.271667 s | F0752 · 15.273333 s | F0731 · 14.571667 s | F0783 · 16.301667 s | `MOTION-012-01.jpg` |
