# MOTION-024 — Match de monitor a pantalla con blur transitorio

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P31, P32, P33. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1631 · 39.298333 s | F1704 · 41.078333 s | 1068/600 s (1.780000 s) | 74 |

## Observado en la grabación

- **Descripción:** Monitor centrado da paso a un encuadre que llena la pantalla. Un breve desenfoque se disuelve para recuperar UI nítida.
- **Capas de atrás a delante:** Set, cuerpo del monitor, fondo de pantalla, aplicación y blur.
- **Secuencia de estados:** Monitor físico → F1678 pantalla ampliada y suave → panel nítido.
- **Encuadre y cámara:** Dolly-in aparente por coincidencia de eje y escala. El plano cambia de encuadre en un corte.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Escalón de escala y retorno de claridad. No se recupera FOV ni foco óptico real.
- **Tecnología:** Remotion + CSS/SVG mask
- **Activos y secuencia de implementación:** Calcula rect de pantalla y alinea centro/contenido con destino. Corta o usa puente muy corto con blur candidato 4–8 px → 0 en salida. Mantén relación de aspecto.
- **Aplicación:** Entrar desde dispositivo a AFFiNE.
- **Criterios de aceptación:** Sin doble marco, deformación o nitidez residual insuficiente.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1631 · 39.298333 s | F1632 · 39.313333 s | F1667 · 39.925000 s | F1678 · 40.216667 s | F1704 · 41.078333 s | `MOTION-024-01.jpg` |
