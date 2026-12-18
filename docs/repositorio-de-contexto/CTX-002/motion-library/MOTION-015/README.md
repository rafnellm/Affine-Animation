# MOTION-015 — Tarjetas a calendario con guía punteada

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P14, P15. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0895 · 20.041667 s | F0952 · 21.946667 s | 1143/600 s (1.905000 s) | 58 |

## Observado en la grabación

- **Descripción:** De chips flotantes junto a una persona se corta a grilla frontal, con tarjetas y eje vertical punteado.
- **Capas de atrás a delante:** Fondo azul, panel, líneas de calendario, guía SVG, tarjetas y avatares.
- **Secuencia de estados:** Metraje con chips → corte F0896 → calendario y agrupación legibles.
- **Encuadre y cámara:** Reencuadre sintético frontal.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Continuidad temática visible. Correspondencia geométrica individual entre chips no demostrada.
- **Tecnología:** CSS grid + SVG
- **Activos y secuencia de implementación:** Usa slots y snap a unidades de tiempo. Mantén avatares sobre tarjeta y usa guía SVG desligada del reflow del panel.
- **Aplicación:** Mostrar coordinación en lienzo o vistas del plan.
- **Criterios de aceptación:** La guía no cruza texto crítico. Verificar el comportamiento auténtico del producto.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0895 · 20.041667 s | F0896 · 20.076667 s | F0923 · 20.973333 s | F0922 · 20.946667 s | F0952 · 21.946667 s | `MOTION-015-01.jpg` |
