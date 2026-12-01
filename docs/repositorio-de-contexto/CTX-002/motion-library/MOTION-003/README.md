# MOTION-003 — Revelado circular de retrato con velo azul

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P01, P02. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0186 · 3.441667 s | F0220 · 4.025000 s | 350/600 s (0.583333 s) | 35 |
| 2 | F0226 · 4.130000 s | F0250 · 4.546667 s | 250/600 s (0.416667 s) | 25 |
| 3 | F0251 · 4.566667 s | F0265 · 4.810000 s | 146/600 s (0.243333 s) | 15 |

## Observado en la grabación

- **Descripción:** Un retrato surge de una región inferior azulada dentro de cada disco.
- **Capas de atrás a delante:** Sombra, disco, máscara circular, retrato, velo de gradiente.
- **Secuencia de estados:** Disco → silueta velada → rostro completo.
- **Encuadre y cámara:** Frontal y sin paralaje medible.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Revelado ascendente aparente. Desplazamiento de imagen y máscara son hipótesis alternativas.
- **Tecnología:** SVG clipPath + DOM
- **Activos y secuencia de implementación:** Coloca foto y disco en mismo origen. Extiende una máscara vertical suave y baja alfa de la versión coloreada. Mantén radio fijo.
- **Aplicación:** Introducción de miembros o roles.
- **Criterios de aceptación:** Cero desbordes del círculo. Borde y ancla estables.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0186 · 3.441667 s | F0187 · 3.461667 s | F0203 · 3.733333 s | F0204 · 3.753333 s | F0220 · 4.025000 s | `MOTION-003-01.jpg` |
| 2 | F0226 · 4.130000 s | F0227 · 4.150000 s | F0238 · 4.338333 s | F0235 · 4.290000 s | F0250 · 4.546667 s | `MOTION-003-02.jpg` |
| 3 | F0251 · 4.566667 s | F0252 · 4.581667 s | F0258 · 4.685000 s | F0259 · 4.706667 s | F0265 · 4.810000 s | `MOTION-003-03.jpg` |
