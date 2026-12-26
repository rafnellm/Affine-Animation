# MOTION-008 — Esferas suaves y oclusión por escala

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P05, P06. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0480 · 8.821667 s | F0491 · 9.010000 s | 113/600 s (0.188333 s) | 12 |

## Observado en la grabación

- **Descripción:** Superposición de discos volumétricos con borde azul, núcleos claros y métricas en primer término.
- **Capas de atrás a delante:** Fondo crema, esferas por tamaños, disco violeta, cifras y overlay externo.
- **Secuencia de estados:** Corte a campo esférico → superposición de volúmenes → corte a retrato.
- **Encuadre y cámara:** Frontal. Profundidad sugerida por escala y sombreado.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Tramo breve, sin evidencia de refracción, ray tracing, órbita o física.
- **Tecnología:** SVG radialGradient
- **Activos y secuencia de implementación:** Capas de círculos recortados y gradientes de 3–4 stops con centro desplazado. Cifras nítidas en capa propia. Usa DOM si se requiere formato numérico.
- **Aplicación:** Composición atmosférica de datos y puente con SPEC-012.
- **Criterios de aceptación:** Gradiente sin bandas visibles y contraste suficiente de cifras.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0480 · 8.821667 s | F0481 · 8.835000 s | F0485 · 8.905000 s | F0486 · 8.926667 s | F0491 · 9.010000 s | `MOTION-008-01.jpg` |
