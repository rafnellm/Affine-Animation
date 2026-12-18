# MOTION-005 — Ficha con metraje y avatar solapado

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P02, P03. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0353 · 6.333333 s | F0392 · 7.015000 s | 409/600 s (0.681667 s) | 40 |

## Observado en la grabación

- **Descripción:** Metraje rectangular encima de un retrato circular que atraviesa el borde inferior. Debajo, nombre y botones.
- **Capas de atrás a delante:** Fondo, video recortado, disco, retrato, anillo, etiquetas y botones.
- **Secuencia de estados:** Corte desde grupo → retrato velado → ficha completa.
- **Encuadre y cámara:** Frontal. Profundidad por solape, con movimiento propio del metraje.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Revelado local breve. No atribuir al movimiento de ficha el movimiento de la persona.
- **Tecnología:** React/Remotion DOM
- **Activos y secuencia de implementación:** Ancla avatar al borde inferior del metraje con translateY(-50%). Usa anillo claro y clip. Fija altura y zonas de texto.
- **Aplicación:** Introducir ficha de autor o colaborador.
- **Criterios de aceptación:** No desplazar botones al revelar el avatar. Solape intencional.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0353 · 6.333333 s | F0354 · 6.353333 s | F0372 · 6.666667 s | F0377 · 6.750000 s | F0392 · 7.015000 s | `MOTION-005-01.jpg` |
