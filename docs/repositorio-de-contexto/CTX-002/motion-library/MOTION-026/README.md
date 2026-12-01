# MOTION-026 — Tríptico con recortes de metraje y texto acumulativo

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P34, P35. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1763 · 43.045000 s | F1847 · 45.846667 s | 1681/600 s (2.801667 s) | 85 |

## Observado en la grabación

- **Descripción:** Se pasa de uno a dos y tres retratos verticales. Frase común crece y termina en palabra corta.
- **Capas de atrás a delante:** Clips, máscaras verticales, velo leve y tipografía en capa común.
- **Secuencia de estados:** Un retrato → dos en F1781 → tres en F1800 → remate y barrido de puntos.
- **Encuadre y cámara:** Encuadre por crop de cada clip; sin cámara común demostrada.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Cambios de slots por corte y revelado escalonado del texto. Movimiento orgánico de retratos independiente.
- **Tecnología:** CSS grid/clip-path + Remotion
- **Activos y secuencia de implementación:** Prepara plantillas de 1/2/3 slots, define object-position por cara. Mantén título arriba de divisiones y comprueba safe areas en vertical.
- **Aplicación:** Enseñar usuarios en paralelo con metraje propio.
- **Criterios de aceptación:** Rostros dentro de zonas seguras, título no partida por separaciones.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1763 · 43.045000 s | F1764 · 43.080000 s | F1805 · 44.450000 s | F1800 · 44.283333 s | F1847 · 45.846667 s | `MOTION-026-01.jpg` |
