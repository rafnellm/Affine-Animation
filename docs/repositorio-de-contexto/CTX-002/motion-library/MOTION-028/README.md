# MOTION-028 — Letra a sangre con barrido de cobertura

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P08, P09. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0507 · 9.288333 s | F0545 · 9.948333 s | 396/600 s (0.660000 s) | 39 |

## Observado en la grabación

- **Descripción:** Una palabra ampliada de azul a blanco ocupa el ancho. Su borde derecho pierde contraste antes del corte a una frase de menor tamaño.
- **Capas de atrás a delante:** Gradiente claro, tipo a gran escala y máscara de cobertura con rampa.
- **Secuencia de estados:** Cápsulas → letra inicial visible → palabra extendida → corte a composición partida.
- **Encuadre y cámara:** Frontal. Cambio de escala es tipográfico.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Lectura lateral progresiva. Curva y dirección de la máscara propuesta, con evidencia de rampa local.
- **Tecnología:** SVG mask + Remotion
- **Activos y secuencia de implementación:** Mantén tamaño y baseline constantes. Desplaza una máscara lineal sobre tipo grande y limita la palabra al viewport. Empareja el comienzo de la frase en el siguiente estado.
- **Aplicación:** Pregunta corta antes de introducir una acción.
- **Criterios de aceptación:** Contraste de lectura en primer término y sin borde de máscara duro.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0507 · 9.288333 s | F0508 · 9.308333 s | F0526 · 9.615000 s | F0530 · 9.691667 s | F0545 · 9.948333 s | `MOTION-028-01.jpg` |
