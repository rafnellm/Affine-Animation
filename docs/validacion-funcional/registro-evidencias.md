# Registro de evidencias visuales y técnicas

Fuente de verdad de los IDs `EV-*` (capturas) y `CT-*` (código). La [matriz](matriz-validacion-funcional.md) y el [informe de discrepancias](discrepancias-guion.md) solo enlazan aquí.

## Entorno de prueba (reproducible)

| Dato | Valor |
|---|---|
| Fecha | 30-nov-2026 |
| Código probado | AFFiNE **v0.27.4**, la última estable publicada (etiqueta `v0.27.4`, commit `b4c8548c09da21b2898443559a5b846f0ccf5dd8`, 17-ago-2026) |
| Qué se ejecutó | El **editor oficial de AFFiNE (BlockSuite)**, el mismo código que usa la app, montado en el *playground* oficial del repositorio (`blocksuite/playground`) y compilado en local |
| Navegador | Chromium 158 headless, controlado con Playwright, 1600×1000 a escala 2× |
| Datos | Documento ficticio "Launch: Shared Inbox v2" escrito con el teclado durante la prueba |
| Flags | `enable_advanced_block_visibility` = `false` (valor por defecto de AFFiNE) salvo en EV-08. El *playground* lo trae en `true`; lo pusimos en `false` en tiempo de ejecución |
| Scripts y salidas | [`evidencias/laboratorio/`](evidencias/laboratorio/): `harness.cjs` y `t1…t7.cjs`. La salida JSON de cada script está en `*.salida.json.txt` |

### Qué cubre y qué no cubre este entorno

- **Cubre:** el editor y el lienzo reales: modelo de datos, bloques, notas, toolbar contextual, herramientas de Edgeless, mapa mental nativo, base de datos y vistas, y sincronización en tiempo real entre dos editores (BroadcastChannel + Yjs, el mismo mecanismo CRDT).
- **No cubre el "chrome" de la app de AFFiNE:** cabecera con el selector Page/Edgeless, barra lateral, inicio de sesión, AFFiNE Cloud, panel de IA, nombres de usuario en los cursores ni tema de la app. Para estas piezas la evidencia es el **código fuente de v0.27.4** (`CT-*`). Hace falta una grabación en la app publicada ([lista mínima](matriz-validacion-funcional.md#capturas-mínimas-pendientes-en-la-app-publicada)).
- La barra superior "Test Operations" de las capturas pertenece al *playground*, **no** a AFFiNE.
- **Material del marco referencial:** el ZIP con los 9 MOV y 4 JPEG que cita [`verificacion-integracion.md`](../marco-de-referencias/verificacion-integracion.md) **no llegó a esta sesión**. Solo había un paquete documental del 28-nov, sin videos. Las referencias se consultaron a través de sus fichas y SPEC en Markdown. Este documento no contiene ningún análisis de esos videos.

### Cómo reproducir

```bash
git clone --depth 1 --branch v0.27.4 https://github.com/toeverything/AFFiNE.git affine-stable
```

```bash
cd affine-stable && YARN_ENABLE_SCRIPTS=0 node .yarn/releases/yarn-*.cjs workspaces focus @blocksuite/playground
```

Después, copiar `vite.capture.config.ts` y `jsx-stub.js` de `laboratorio/` a `blocksuite/playground/` y compilar:

```bash
cd blocksuite/playground && node ../../.yarn/releases/yarn-*.cjs vite build --config vite.capture.config.ts
```

Por último, ejecutar los scripts, cambiando la ruta de `DIST` por la de vuestra copia. Los scripts sirven los archivos interceptando peticiones; no levantan ningún servidor.

```bash
DIST=/ruta/affine-stable/blocksuite/playground/dist-capture DSF=2 node t1.cjs
```

`jsx-stub.js` solo sustituye un módulo opcional de iconos React que no usa el editor.

## Capturas (EV)

| ID | Archivo | Qué demuestra | Prueba / salida |
|---|---|---|---|
| EV-01 | [page-documento](evidencias/capturas/EV-01_page-documento.png) | Documento en Page: título, párrafo, H2 con atajo `## `, lista con `- ` y tabla insertada con `/table view` | t1 |
| EV-02 | [edgeless-mismo-documento](evidencias/capturas/EV-02_edgeless-mismo-documento.png) | Tras cambiar a Edgeless, **todo el documento es una única nota** en el lienzo, a 100% de zoom, con la base de datos incluida. **El título no aparece en la nota.** Se ve la toolbar de herramientas inferior | t1: `noteIdsPage` = `noteIdsEdgeless` (mismo ID) |
| EV-03 | [edicion-en-edgeless](evidencias/capturas/EV-03_edicion-en-edgeless.png) | Texto editado dentro de la nota en Edgeless (doble clic para entrar en edición) y una nota nueva creada con la herramienta `N` | t1 |
| EV-04 | [vuelta-a-page-con-edicion](evidencias/capturas/EV-04_vuelta-a-page-con-edicion.png) | De vuelta en Page, la edición "(edited in Edgeless)" está en el documento. La nota nueva **no** aparece | t1: `pageTextAfterNewNote` |
| EV-05 | [nota-nueva-solo-edgeless](evidencias/capturas/EV-05_nota-nueva-solo-edgeless.png) | Una nota creada en el lienzo nace con `displayMode = edgeless` (solo lienzo) | t1: `notesAfterNew` |
| EV-06 | [boton-display-in-page](evidencias/capturas/EV-06_boton-display-in-page.png) | Toolbar real al seleccionar la nota: **"Display in Page"**, color, alineación, zoom, conector, bloqueo y más | t4: `displayLabel` |
| EV-07 | [nota-del-lienzo-en-page](evidencias/capturas/EV-07_nota-del-lienzo-en-page.png) | Tras pulsar "Display in Page", la nota del lienzo aparece **al final del documento** en Page | t4: `modeAfterClick: both` |
| EV-08 | [slicer-solo-con-flag-experimental](evidencias/capturas/EV-08_slicer-solo-con-flag-experimental.png) | Con el flag experimental activado, la toolbar cambia a "Show in: Edgeless" y aparecen las **tijeras (Slicer)** y el número de orden "1". Con el flag por defecto, el Slicer no aparece | t3: `slicerVisibleDefault: 0`, `slicerVisibleAdvanced: 1` |
| EV-09 | [mapa-conector-forma](evidencias/capturas/EV-09_mapa-conector-forma.png) | Mapa mental nativo (raíz + 4 ramas de color), conector curvo con flecha entre dos notas y forma rectangular. Botón real **"Fit to screen"** | t3: `types` del surface |
| EV-10 | [herramienta-mapa-mental-nativa](evidencias/capturas/EV-10_herramienta-mapa-mental-nativa.png) | Herramienta de mapa mental en la toolbar de Edgeless con **5 estilos predefinidos**, sin IA. Base de datos visible dentro de la nota en el lienzo ("Table View · 1 More") | t7 |
| EV-11 | [menu-vistas-table-kanban-calendar](evidencias/capturas/EV-11_menu-vistas-table-kanban-calendar.png) | Menú "+" de vistas: **Table View, Kanban View, Calendar View** | t4 |
| EV-12 | [kanban-status-automatico](evidencias/capturas/EV-12_kanban-status-automatico.png) | Al elegir Kanban View, se **crea automáticamente la columna "Status"** con **Todo / In Progress / Done**, más la columna **"No Status"** con las 3 filas | t5: `dbColumns`, `groupBy` |
| EV-13 | [seleccion-bloques-toolbar](evidencias/capturas/EV-13_seleccion-bloques-toolbar.png) | Selección de 4 párrafos y toolbar de formato con el botón **"Create Table"** | t6 |
| EV-14 | [bloques-a-tabla](evidencias/capturas/EV-14_bloques-a-tabla.png) | Los 4 párrafos se convierten en las **4 filas** de una tabla | t6: `dbRows` |
| EV-15 | [colaboracion-cursor-remoto](evidencias/capturas/EV-15_colaboracion-cursor-remoto.png) | Pestaña A tras la edición en la pestaña B: el texto "(B)" llega **en tiempo real** y se ve el **cursor remoto** de B (rosa) | t5: `p1SeesB: true`, `affine-doc-remote-selection-widget` |

## Código fuente (CT), AFFiNE v0.27.4

| ID | Ruta (relativa al repositorio de AFFiNE) | Hallazgo |
|---|---|---|
| CT-01 | `packages/frontend/core/src/blocksuite/block-suite-mode-switch/index.tsx` | Selector Page/Edgeless de la cabecera (`switch-page-mode-button`, `switch-edgeless-mode-button`). Atajo **Alt+S**. Comandos "Switch to Edgeless mode" / "Switch to Page Mode". El cambio llama a `editor.setMode()`: **no hay animación de transición** |
| CT-02 | `blocksuite/affine/model/src/consts/note.ts`, `blocks/note/note-model.ts` | `displayMode`: `both` / `doc` / `edgeless`. Las notas nuevas del lienzo nacen como `edgeless`. La primera nota visible en Page es el cuerpo del documento (`isPageBlock`) |
| CT-03 | `blocksuite/affine/blocks/note/src/configs/toolbar.ts` | "Display in Page" / "Displayed in Page" (`data-testid="display-in-page"`), tooltip "This note is part of Page Mode. Click to remove it from the page." Slicer (`e.slicer`, "Cutting mode", tecla `-`), condicionado a `enable_advanced_block_visibility` |
| CT-04 | `packages/frontend/core/src/modules/feature-flag/constant.ts` | `enable_advanced_block_visibility`: `defaultState: false`, configurable en *Experimental features* ("Advanced block visibility control") |
| CT-05 | `packages/frontend/core/src/blocksuite/ai/entries/edgeless/actions-config.ts` | Acciones de IA en Edgeless, grupo *generate from text*: Summarize, Generate headings, Generate outline, Generate an image, **"Brainstorm ideas with mind map"**, "Regenerate mind map", "Expand from this mind map node", "Generate presentation", "Make it real", "Find actions". **No existe** ninguna acción de timeline ni de mapa → tabla |
| CT-06 | `packages/frontend/core/src/blocksuite/ai/widgets/edgeless-copilot-panel/toolbar-entry.ts` | Punto de entrada: botón **"Ask AI"** (icono de estrella) en la toolbar de la selección |
| CT-07 | `packages/frontend/core/src/blocksuite/ai/actions/edgeless-response.ts` | El resultado se muestra en el panel con los botones **"Insert below"** (o "Replace" al regenerar), **"Discard"**, **"Retry"** y "Continue in chat". Al insertar, el mapa se crea **100 px a la derecha de la selección**, la **cámara se desplaza con animación** hasta el mapa (`setViewportByBound(…, true)`) y queda seleccionada la raíz |
| CT-08 | `packages/frontend/i18n/src/resources/en.json` | "To use AFFiNE AI, please sign in to your AFFiNE Cloud account." Prueba gratuita ("Start free trial"), "Upgrade to unlimited usage". Onboarding de Edgeless: "Right-clicking to select content AI" |
| CT-09 | `blocksuite/affine/blocks/database/src/data-source.ts` (`convertToDatabase`) y `blocks/root/src/configs/toolbar.ts` (`e.convert-to-database`, tooltip **"Create Table"**) | Los bloques seleccionados se **mueven** dentro de una base de datos nueva y pasan a ser sus filas |
| CT-10 | `blocksuite/affine/data-view/src/view-presets/kanban/pc/controller/drag.ts` (`moveCardTo`) | Arrastre de tarjetas entre columnas del Kanban |
| CT-11 | `blocksuite/affine/widgets/remote-selection/src/doc/doc-remote-selection.ts:385` | El cursor remoto muestra el **nombre del usuario** (`selection.user?.name`) |
| CT-12 | `packages/backend/server/src/core/quota/service.ts` (`userMemberLimit`) | Límite de miembros: **3** en Free; **10** en Pro, Lifetime Pro y self-host gratuito |
| CT-13 | `blocksuite/affine/blocks/surface/src/renderer/canvas-renderer.ts`, `surface-block.ts` | Formas, conectores y mapas mentales se dibujan en **`<canvas>`** por defecto (`enable_dom_renderer: false`). Las notas y la base de datos son DOM |
| CT-14 | `packages/frontend/core/src/desktop/dialogs/setting/workspace-setting/integration/` | Las integraciones de nube (Calendar, servidor MCP) solo aparecen en workspaces **cloud**. Contexto, fuera del guion |

## Hallazgos de prueba sin captura dedicada

- El paso a Edgeless se ve al **100% de zoom**. La nota del documento mantiene el mismo tamaño de texto que en Page, pero se desplaza unos 150 px a la derecha y unos 230 px hacia abajo en el encuadre de prueba (comparar EV-01 con EV-02).
- Para editar una nota en Edgeless hay que hacer **doble clic**. Con un clic solo se selecciona; la capa `edgeless-note-mask` intercepta el puntero.
- En el lienzo, la base de datos muestra su propia pestaña de vista (EV-10: "Table View · 1 More") aunque en Page se hubiera elegido Kanban. **La vista activa se elige por separado en cada representación.**
- **No verificado en prueba:** arrastrar una tarjeta Kanban a "Done". El arrastre sintético entró en edición del título; el arrastre existe en el código (CT-10). Es una limitación de la automatización, no del producto.
