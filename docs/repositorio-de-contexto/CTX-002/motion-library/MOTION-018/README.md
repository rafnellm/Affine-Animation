# MOTION-018 — Cascada de tarjetas sobre cielo

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P20, P21. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F1017 · 24.116667 s | F1103 · 26.980000 s | 1718/600 s (2.863333 s) | 87 |

## Observado en la grabación

- **Descripción:** Botón de flecha y cursor preceden un grupo creciente de fichas que ocupa varias filas delante de nubes.
- **Capas de atrás a delante:** Cielo, botón, cursor, tarjetas con sombra y sus interiores.
- **Secuencia de estados:** Cielo/control → primera ficha → entradas por filas → campo densamente poblado.
- **Encuadre y cámara:** Profundidad aparente por escala y orden. Cámara no calibrable.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Stagger y desplazamiento vertical grupal. Ease-out es una hipótesis útil, sin curva medida.
- **Tecnología:** React/Remotion DOM
- **Activos y secuencia de implementación:** Asigna slots x/y y delays por tarjeta. Interpola y/scale/alfa, añade offset global y orden Z. Mantén flecha y cursor en plano de interfaz propio.
- **Aplicación:** Pasar de pocas a muchas notas con identidad persistente.
- **Criterios de aceptación:** IDs únicos y solapes deliberados. El crecimiento del campo no implica generación nativa.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F1017 · 24.116667 s | F1018 · 24.143333 s | F1060 · 25.548333 s | F1081 · 26.250000 s | F1103 · 26.980000 s | `MOTION-018-01.jpg` |
