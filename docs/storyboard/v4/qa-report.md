# QA · Storyboard V4

**Fecha:** 01-dic-2026 · **Alcance:** esquema consolidado (Etapa 01) y storyboard visual estático (Etapa 02). Se distingue lo verificado de lo pendiente.

## Controles automáticos (`node src/build.cjs`)

| Control | Resultado |
|---|---|
| 29 viñetas P01–P29 en secuencia | ✅ |
| Duración total 45 s = 1350 frames (30 fps), empezando en el frame 0 | ✅ |
| Huecos o solapes entre viñetas | ✅ 0 |
| Cada viñeta dentro de los límites de su escena; escenas contiguas | ✅ |
| Cada viñeta con plano, cámara, acción, copy, sonido, clase, ≥ 1 SPEC y capas visuales | ✅ |
| Las 12 SPEC con al menos una aplicación explícita | ✅ (001: 10 · 002: 10 · 003: 6 · 004: 2 · 005: 12 · 006: 6 · 007: 2 · 008: 3 · 009: 1 + 3 en 07-B · 010: 4 · 011: 3 · 012: 6) |
| Cada SPEC declarada por V4 en una escena aparece en alguna viñeta de esa escena | ✅ Sin avisos |
| Variante B contigua y cubriendo exactamente 28–36 s (frames 840–1079) | ✅ |
| Viñetas *real/mixto/código* con evidencia citada (EV/CT) | ✅ 0 sin evidencia |
| Assets EV referenciados existentes | ✅ 11 de 15 usados |
| Copy > 5 palabras | ⚠️ 1 aviso: P29 (ver D-SB-05) |

## Controles de render y exportación (`node src/export.cjs`, Chromium headless)

| Control | Resultado |
|---|---|
| `storyboard.html` se abre en local (`file://`) sin servidor | ✅ |
| Peticiones de red durante la carga | ✅ 0 (el script falla si hubiera alguna) |
| Errores de JavaScript o de consola | ✅ 0 |
| Exportación PNG por hoja (2×) y PDF A3 apaisado | ✅ 15 PNG + PDF de 44 páginas |
| Tipografía | Inter está instalada en este entorno. En equipos sin Inter, el HTML usa Helvetica/Arial: cambian las métricas, no el contenido |

## Revisión visual (humana, sobre capturas)

- **Revisadas a tamaño completo:** P01, P03, P04, P05, P06, P07, P08, P10, P11, P12, P13, P14, P17, P19, P20, P21, P22, P23, P25, P27, P29 y P22B. También las hojas: contact sheet, escena 02, personaje y atmósfera.
- **Revisadas solo en la contact sheet:** P02, P09, P15, P16, P18, P24, P26, P28, P19B, P20B y P21B.
- **Correcciones aplicadas durante la revisión:**
  1. **P05:** las ventanas se solapaban y había esquirlas sobre el texto. Se recompuso para que la fractura quede solo en las esquinas de contacto.
  2. **P04:** recompuesto para preparar los contactos de P05.
  3. **P08:** el recorte de la UI cortaba el título. Se amplió y se alineó el contorno de la losa.
  4. **P10:** usaba una captura del Kanban para una escena de escritura. Se sustituyó por Page real con cursores, y EV-15 quedó como inserto de evidencia.
  5. **P12 y P20–P22:** las recreaciones eran ilegibles por su tamaño. Se escalaron.
  6. **P23 y P22B:** la captura EV-09 muestra el mapa solapado con la nota, un artefacto del laboratorio y no un comportamiento de AFFiNE. Se pasó a una reconstrucción SVG con el estilo nativo, con la evidencia como inserto.
  7. **P03:** el cursor de Leo tapaba las filas de tareas.
- **Legibilidad y foco:** en las viñetas revisadas, el texto decisivo no queda bajo flechas, esquirlas ni el personaje, y hay un foco por beat.
- **Ghosting:** P13 muestra una sola instancia visible; la posición inicial va como contorno vacío ("original oculto"). En los estados de P13 nunca coinciden dos copias legibles.

## Fidelidad al producto (validación funcional)

| Regla | Cumplimiento |
|---|---|
| El documento pasa a Edgeless como **una** nota; no se trocea | ✅ P13–P15 (división automática ausente) |
| Ningún morph de rama a fila | ✅ P24 es un match cut editorial rotulado |
| Acciones reales con sus etiquetas: "Ask AI", "Brainstorm ideas with mind map", "Insert below", "Create Table", "Kanban View", "Todo / In Progress / Done" | ✅ |
| Nada se completa solo | ✅ P27 sin arrastre (A4) |
| IA no presentada como ejecutada | ✅ P20–P22 rotuladas "RECREACIÓN · A2 PENDIENTE"; P23 rotulada "contenido final: A2"; variante B lista |
| Personaje identificado como editorial | ✅ |
| Logo de AFFiNE | ✅ No se reproduce: placeholder textual "LOGO OFICIAL PENDIENTE" |
| Marcas de terceros | ✅ Ventanas editoriales genéricas, sin logos ni interfaces de otras aplicaciones |

## Escritura y repositorio

| Control | Resultado |
|---|---|
| Documentación existente | ✅ Intacta: solo se añadió la carpeta nueva `docs/storyboard/v4/` |
| Trabajo local | En la rama local `local/storyboard-v4`, creada desde `origin/docs/estrategia-y-guion` (`c3338c9`). Sin commit |
| Escrituras remotas | ✅ Ninguna: ni push ni merge. La rama remota sigue en `c3338c9` y la rama local `docs/estrategia-y-guion` sigue en `33a1d08` |

## Límites y pendientes

1. **Videos de referencia no disponibles** (ZIP del marco y Atelier Cologne): no se han visto. Ningún tiempo ni plano se atribuye a los originales; los valores de SPEC son de ensayo.
2. **A1–A5 sin capturar** en la app publicada. La escena 07 no se puede aprobar como ejecución real de IA hasta A2.
3. **Contenido de las capturas:** son del laboratorio, con el contenido "Launch: Shared Inbox v2"; hay que regrabarlas con Launch v2.0 (D-SB-13).
4. **Viñetas editoriales dibujadas de forma esquemática** en SVG (perspectiva, volumen y luz simulados). No son styleframes ni lookdev.
5. **Música y BPM:** no hay. Solo cues de intención por viñeta.
6. **Tiempos:** son hipótesis de montaje. El animatic los ajustará: riesgos de P27 (copy), P07 (duración de SPEC-012), P12 y la llegada tardía del producto (9,2 s).
