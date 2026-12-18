# MOTION-001 — Revelado tipográfico de escala y gradiente

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P01. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0045 · 1.001667 s | F0130 · 2.475000 s | 884/600 s (1.473333 s) | 86 |

## Observado en la grabación

- **Descripción:** La palabra azul a gran escala deja paso a una línea pequeña que se completa por palabras.
- **Capas de atrás a delante:** Gradiente crema, texto macro, texto final y máscara suave.
- **Secuencia de estados:** Letra parcial → palabra a sangre → título compacto.
- **Encuadre y cámara:** Encuadre fijo aparente. Variación de escala en coordenadas del layout.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Cambio de escala y contraste. Curva original indeterminada.
- **Tecnología:** Remotion + DOM
- **Activos y secuencia de implementación:** Usa dos layouts con la misma palabra ancla. Acopla centros, intercambia opacidad bajo clip y revela spans por retardo. Prueba ease-out corto.
- **Aplicación:** Apertura o cambio de título.
- **Criterios de aceptación:** Sin saltos de baseline. Título final legible en zona segura.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0045 · 1.001667 s | F0046 · 1.015000 s | F0087 · 1.731667 s | F0074 · 1.501667 s | F0130 · 2.475000 s | `MOTION-001-01.jpg` |
