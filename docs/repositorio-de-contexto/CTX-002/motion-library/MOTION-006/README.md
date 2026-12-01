# MOTION-006 — Check trazado dentro de macro de píldora

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P03, P04. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0392 · 7.015000 s | F0463 · 8.523333 s | 905/600 s (1.508333 s) | 72 |

## Observado en la grabación

- **Descripción:** El disco azul muestra primero un fragmento de trazo blanco y enseguida un check completo.
- **Capas de atrás a delante:** Sombra de macro, cuerpo blanco, inserto crema, disco azul, trazo y tipo a sangre.
- **Secuencia de estados:** Entrada a macro → check parcial F0393 → check completo y hold.
- **Encuadre y cámara:** Macro por encuadre sintético. Contornos frontales.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Dibujo por longitud de trazo plausible. Parte del hold coincide con controles del reproductor.
- **Tecnología:** SVG stroke-dashoffset
- **Activos y secuencia de implementación:** Dibuja tres puntos con uniones redondas. Anima dashoffset de L a cero en pocos frames. Centra el símbolo independientemente del texto.
- **Aplicación:** Confirmación de acción real.
- **Criterios de aceptación:** Espesor uniforme y caja de estado estable. Legibilidad del símbolo a escala móvil.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0392 · 7.015000 s | F0393 · 7.028333 s | F0427 · 7.620000 s | F0394 · 7.048333 s | F0463 · 8.523333 s | `MOTION-006-01.jpg` |
