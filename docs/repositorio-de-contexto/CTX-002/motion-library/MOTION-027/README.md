# MOTION-027 — Construcción del lockup y línea secundaria

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P11, P36. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0669 · 12.500000 s | F0722 · 14.271667 s | 1063/600 s (1.771667 s) | 54 |
| 2 | F1875 · 46.778333 s | F1957 · 49.476667 s | 1619/600 s (2.698333 s) | 83 |

## Observado en la grabación

- **Descripción:** La esfera reducida queda como emblema. El nombre aparece hacia la derecha y al cierre se completa una línea secundaria.
- **Capas de atrás a delante:** Fondo azul, esfera radial, texto de marca, tagline.
- **Secuencia de estados:** Icono aislado → palabra parcial → lockup → tagline escalonado y hold en cierre.
- **Encuadre y cámara:** Frontal fijo tras la reducción de esfera.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Cobertura o wipe plausible. Ghosting de salida excluido por coincidir con salida de pantalla completa.
- **Tecnología:** SVG mask + Remotion
- **Activos y secuencia de implementación:** Reserva ancho final y usa máscara horizontal para revelar texto. En tagline aplica delays por palabra quedando centrado. Propón tus propios activos.
- **Aplicación:** Cerrar con eco de introducción y marca original.
- **Criterios de aceptación:** El icono no salta al revelar letras. El tagline se lee en un hold estable.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0669 · 12.500000 s | F0670 · 12.533333 s | F0695 · 13.368333 s | F0677 · 12.770000 s | F0722 · 14.271667 s | `MOTION-027-01.jpg` |
| 2 | F1875 · 46.778333 s | F1876 · 46.813333 s | F1916 · 48.148333 s | F1927 · 48.516667 s | F1957 · 49.476667 s | `MOTION-027-02.jpg` |
