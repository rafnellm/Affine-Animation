# MOTION-004 — Stagger y compactación de avatares

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P02. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0219 · 4.011667 s | F0353 · 6.333333 s | 1393/600 s (2.321667 s) | 135 |

## Observado en la grabación

- **Descripción:** De un avatar a tres superpuestos. El grupo se reduce y la pastilla circular acaba como contador.
- **Capas de atrás a delante:** Discos en z escalonado, retratos, sombra y control independiente.
- **Secuencia de estados:** Retrato y más → segundo y tercero → grupo compacto y contador.
- **Encuadre y cámara:** Escala aparente conjunta, sin cambiar perspectiva.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Retardo por ítem, compactación rápida y posible giro más/aspa. Spring sin evidencia concluyente.
- **Tecnología:** React/Remotion DOM
- **Activos y secuencia de implementación:** Ancla el centro del grupo. Usa separación de 0,72–0,82 diámetros como prueba, zIndex estable y offsets propios. Crossfade entre más y contador.
- **Aplicación:** Agrupar colaboradores ficticios.
- **Criterios de aceptación:** El orden de oclusión no cambia y el control no tapa rostros.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0219 · 4.011667 s | F0220 · 4.025000 s | F0286 · 5.171667 s | F0252 · 4.581667 s | F0353 · 6.333333 s | `MOTION-004-01.jpg` |
