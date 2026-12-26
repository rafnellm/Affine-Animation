# MOTION-019 — De cascada a tabla y recorte de columna

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P21, P22, P23. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1102 · 26.945000 s | F1168 · 29.148333 s | 1322/600 s (2.203333 s) | 67 |

## Observado en la grabación

- **Descripción:** Corte a tabla consolidada y segundo corte a macro de fecha/estado. Cursor marca una fila en el recorte.
- **Capas de atrás a delante:** Cascada, marco azul, tabla, viewport de detalle y cursor.
- **Secuencia de estados:** Campo denso → F1104 tabla → F1124 macro → foco en una fila.
- **Encuadre y cámara:** Zoom de encuadre por corte. Sin dolly continuo visible.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Mapeo de cada ficha a cada fila no probado. Se verifica el cambio de layout y foco.
- **Tecnología:** Remotion + DOM
- **Activos y secuencia de implementación:** Usa dos viewBox sobre una misma UI, con pivote en columna de estado. Corta del general al recorte preservando fila y tamaño del puntero.
- **Aplicación:** Primero mostrar sistema, después una acción distinguible.
- **Criterios de aceptación:** La fila objetivo se reconoce en ambos encuadres; zoom no pixela texto.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1102 · 26.945000 s | F1103 · 26.980000 s | F1135 · 28.043333 s | F1124 · 27.681667 s | F1168 · 29.148333 s | `MOTION-019-01.jpg` |
