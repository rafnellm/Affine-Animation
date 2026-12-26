# MOTION-017 — Ráfaga de macros y arco abierto de carga

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P16, P17, P18, P19, P20, P21. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0996 · 23.413333 s | F1018 · 24.143333 s | 438/600 s (0.730000 s) | 23 |

## Observado en la grabación

- **Descripción:** Palabras con check, oficina con cápsula y arco, columnas redondeadas, calendario y cielo se suceden rápidamente.
- **Capas de atrás a delante:** Tipografía, metraje, cápsula/arco, gráfico, lista y fondo cielo en composiciones distintas.
- **Secuencia de estados:** F0997 tipo → F1002 cápsula → F1007 gráfico → F1013 lista → F1018 cielo.
- **Encuadre y cámara:** Saltos de escala por corte. Sin cámara continua verificable.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Placas de 5–6 muestras. Arco abierto visible; una vuelta completa, un easing o interpolación no se acreditan.
- **Tecnología:** Remotion Sequence + SVG
- **Activos y secuencia de implementación:** Separa placas. Si se usa carga, modula strokeDasharray y rotación en su propio beat. Prolonga solo placas necesarias para lectura.
- **Aplicación:** Transición rápida de categorías propias.
- **Criterios de aceptación:** La ráfaga no sacrifica el dato prioritario. No contar controles externos como animación.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0996 · 23.413333 s | F0997 · 23.448333 s | F1007 · 23.781667 s | F1003 · 23.643333 s | F1018 · 24.143333 s | `MOTION-017-01.jpg` |
