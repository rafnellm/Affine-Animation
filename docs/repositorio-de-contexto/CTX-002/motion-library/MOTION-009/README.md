# MOTION-009 — Encadenado horizontal de cápsulas

[Catálogo](../../03-catalogo-motion-stock.md) · [Timeline](../../02-timeline-fotograma-a-fotograma.md) · [Criterio de recreación](../../05-implementacion-tecnica.md)

## Huella temporal observada

Planos relacionados: P07, P08. Extremos inclusivos. Duración medida entre PTS de extremos. Los intervalos pueden incluir el hold o un fotograma del plano anterior como referencia de partida; no representan parámetros del máster de producción.

| Aparición | Inicio | Fin | Duración PTS | Fotogramas |
|---|---|---|---:|---:|
| 1 | F0499 · 9.141667 s | F0507 · 9.288333 s | 88/600 s (0.146667 s) | 9 |

## Observado en la grabación

- **Descripción:** Pastillas azules a cada lado de un disco de eslabón. Las etiquetas quedan fuera de los bordes en parte.
- **Capas de atrás a delante:** Fondo, banda horizontal de pastillas, disco e icono vectorial.
- **Secuencia de estados:** Corte al motivo → variación horizontal breve → corte a palabra macro.
- **Encuadre y cámara:** Frontal, límites del viewport enmascaran extremos.

## Parámetros estimados y recreación propuesta

- **Movimiento y curvas:** Traslación horizontal candidata. El tramo no acredita un loop.
- **Tecnología:** SVG/DOM + Remotion
- **Activos y secuencia de implementación:** Anima un riel recortado con gap fijo y disco como ancla. Evita autoescalar tipografía al cambiar número de cápsulas.
- **Aplicación:** Conexión entre módulos o estados.
- **Criterios de aceptación:** Icono estable y legible; recortes laterales deliberados.

## Evidencia visual

Los PNG sin anotaciones se identifican como `Fxxxx.png`. Cada hoja privada incluye las muestras de esta tabla. El punto clave se eligió por claridad visual. Su PTS es exacto para esa muestra; no equivale necesariamente al máximo de velocidad o deformación. En placas casi estáticas o cortes, «entrada» significa el primer cambio o la muestra contigua seleccionada.

| Aparición | Inicial | Entrada | Intermedio | Punto clave | Final | Contact sheet privada |
|---|---|---|---|---|---|---|
| 1 | F0499 · 9.141667 s | F0500 · 9.170000 s | F0503 · 9.218333 s | F0504 · 9.238333 s | F0507 · 9.288333 s | `MOTION-009-01.jpg` |
