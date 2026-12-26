# MOTION-002 — Estrella vectorial con estela curvilínea

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P01. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0045 · 1.001667 s | F0186 · 3.441667 s | 1464/600 s (2.440000 s) | 142 |

## Observado en la grabación

- **Descripción:** Estrella de cuatro puntas recorre arcos alrededor del título y deja una estela fina.
- **Capas de atrás a delante:** Fondo, path, estrella azul y texto.
- **Secuencia de estados:** Estrella arriba → arco por la derecha y bajo el texto → subida por la izquierda.
- **Encuadre y cámara:** Curva 2D en coordenadas de pantalla.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Velocidad no uniforme aparente. La cola se atenúa con la distancia a la estrella.
- **Tecnología:** SVG + Remotion
- **Activos y secuencia de implementación:** Define Bézier por tramos, muestrea por longitud de arco y sitúa estrella con getPointAtLength. Revela cola con dasharray y reduce alfa por distancia.
- **Aplicación:** Guiar atención o relacionar etiquetas.
- **Criterios de aceptación:** Estrella y cola comparten extremo. Trayectoria no invade texto.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0045 · 1.001667 s | F0046 · 1.015000 s | F0115 · 2.218333 s | F0166 · 3.100000 s | F0186 · 3.441667 s | `MOTION-002-01.jpg` |
