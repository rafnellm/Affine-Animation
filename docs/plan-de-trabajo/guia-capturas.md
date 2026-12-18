# Guía de capturas A1–A5 · proyecto Launch v2.0

Para quien grabe en la app publicada de AFFiNE. Cierra las capturas pendientes de la [matriz de validación](../validacion-funcional/matriz-validacion-funcional.md) y la decisión D-SB-13: regrabar con el contenido del film, no con el del laboratorio. Para la IA (A2) manda el [protocolo de IA](../validacion-funcional/protocolo-validacion-affine-ai.md); esta guía solo añade el contenido y el formato.

## 1. Preparación (una vez)

| Elemento | Valor |
|---|---|
| App | AFFiNE web o escritorio v0.27.x. Anotar versión exacta, sistema y plan |
| Cuentas | 3 cuentas de prueba con nombre visible **Ava**, **Leo** y **Kai**. No usar cuentas ni correos personales |
| Workspace | Cloud, nombre `Launch v2.0` |
| Tema | Claro (DEC-006 baseline) |
| Ventana | 1600 × 1000 o 1920 × 1200, zoom del navegador 100 %, sin extensiones ni barras visibles |
| Grabación | Vídeo ≥ 30 fps, sin compresión agresiva. Además, PNG de cada estado clave |
| Cursor | Visible y de tamaño normal |

## 2. Contenido del documento

Crear una página con este contenido exacto:

```
Launch v2.0

Product — Finalize onboarding flow and pricing page.
Marketing — Teaser posts, press kit and launch email.
Demo — Record a 2-minute walkthrough for the landing page.
Launch day — Go live at 9:00, monitor feedback, share recap.
```

Nota de entrada para la IA (en Edgeless, a la derecha del documento):

```
Launch v2.0 — what do we need to ship?
```

## 3. Tomas

| # | Toma | Pasos | Viñetas | Qué debe verse |
|---|---|---|---|---|
| A1 | Selector Page ↔ Edgeless | 1. Documento abierto en Page. 2. Clic en el selector de la cabecera → Edgeless. 3. Volver con Alt+S. 4. Repetir 3 veces | P11–P15 | Cabecera completa, el cambio sin animación nativa y el documento como una sola nota |
| A2 | IA: mapa mental | Seguir el protocolo con la nota de entrada: seleccionar la nota → "Ask AI" → "Brainstorm ideas with mind map" → panel → "Insert below". 3 intentos | P19–P23 | Etiquetas reales, tiempo de espera medido y los 3 resultados. Guardar el texto de cada mapa |
| A3 | Colaboración | Ava, Leo y Kai abiertos en 3 ventanas o equipos. Escriben a la vez en párrafos distintos (Product / Marketing / Demo) | P09–P10, P03 | Cursores remotos con nombre y texto creciendo a la vez |
| A4 | Kanban | Seleccionar los 4 párrafos → "Create Table" → "+" → "Kanban View". Arrastrar "Launch day" de Todo a Done | P25–P27 | Columnas Todo / In Progress / Done, arrastre completo y estado final |
| A5 | Conector | En Edgeless: herramienta Nota (N) → nota nueva → herramienta Conector (C) → arrastrar desde el documento hasta la nota | P16–P18 | El trazo naciendo en el origen y su anclaje en el borde destino |
| A6 | Vista general (opcional) | Tras A2 y A5: "Fit to screen" | P28 | Documento, conector, nota y mapa juntos sin solapes |

## 4. Nombres de archivo

```
A{n}_{toma}_{intento}_{AAAAMMDD}.{mp4|png}
A2_ia-mindmap_02_20261220.mp4
```

Para cada toma, anotar en una línea: versión, plataforma, plan, duración y si se repitió. Para A2, anotar además el tiempo de espera.

## 5. Entrega

Dejar los archivos en la copia privada. Si se publican, poner solo hashes y metadatos en el repo, como en CTX. Con ellos se actualizan la [matriz](../validacion-funcional/matriz-validacion-funcional.md) (F1, F3, F5–F8), el [registro de evidencias](../validacion-funcional/registro-evidencias.md), el storyboard V4 (se quitan las etiquetas PENDIENTE) y su QA.

## 6. Criterios para dar una toma por buena

- La etiqueta de la UI se lee completa en la toma.
- No aparecen datos personales, correos ni notificaciones.
- Nada se mueve ni se completa solo: cada cambio tiene un clic o tecla visible.
- En A2, el resultado es el que dio la IA, sin editar.
