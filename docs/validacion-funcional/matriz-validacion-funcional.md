# Matriz de validación funcional

Escala de estado:
- **Verificado**: comprobado en ejecución del editor oficial de v0.27.4 y coherente con el código.
- **Parcialmente verificado**: confirmado en código o en parte; falta la app publicada, una cuenta o un paso concreto.
- **No verificado**: sin evidencia suficiente.

IDs de evidencia en el [registro](registro-evidencias.md). Metáfora = recurso cinematográfico que el producto no hace por sí mismo.

## Resumen

| # | Funcionalidad | Estado | Lo que cambia para el guion |
|---|---|---|---|
| F1 | Transición Page ↔ Edgeless | **Verificado** (motor) · selector de cabecera por código | El cambio es instantáneo; el *zoom out* es metáfora |
| F2 | Persistencia del contenido | **Verificado** | Es el mismo objeto (mismo ID). El documento entero es **una** tarjeta |
| F3 | Notas, organización y conexión en el lienzo | **Verificado** (UI y motor) | "Cada bloque se vuelve tarjeta" **no** es el comportamiento por defecto |
| F4 | Mapas mentales (nativos) | **Verificado** | Existen sin IA, con 5 estilos |
| F5 | Generación con AFFiNE AI | **Parcialmente verificado** (código) | Acción real: "Brainstorm ideas with mind map". No hay mapa → tabla ni timeline |
| F6 | Interacción usuario ↔ IA | **Parcialmente verificado** (código) | Selección → "Ask AI" → acción → panel → **"Insert below"** |
| F7 | Bases de datos, tabla y Kanban | **Verificado** (salvo el arrastre de tarjetas) | Kanban crea Status Todo/In Progress/Done; bloques → tabla con "Create Table" |
| F8 | Colaboración en tiempo real | **Verificado** en motor · nombres y cuenta por código | Requiere workspace cloud y miembros (Free: 3) |

---

## F1 · Transición Page ↔ Edgeless

| Campo | Resultado |
|---|---|
| Comportamiento real | Se alterna entre las dos vistas del **mismo documento** con el selector de la cabecera (dos iconos, Page/Edgeless) o con **Alt+S**. El editor se sustituye de inmediato: **no hay animación nativa** de transición (CT-01). Edgeless abre a 100% con el documento como una nota sobre el grid de puntos (EV-02). |
| Secuencia exacta | Documento en Page → clic en el icono Edgeless de la cabecera (o Alt+S) → aparece el lienzo con la nota del documento, la toolbar inferior (selección, frame, conector, enlace, notas, lápiz, borrador, formas, texto/mapa mental, plantillas) y los controles de zoom abajo a la izquierda. |
| Evidencia | EV-01, EV-02, CT-01. Salida t1 (`modeAfter: edgeless`). |
| Restricciones | El **título del documento no forma parte de la nota** en el lienzo (EV-02). La nota cambia de posición en pantalla respecto a Page. El selector de la cabecera de la app no se capturó (solo el código). |
| Diferencia con el guion | Guion 11–20 s: "la cámara se aleja y el documento se abre en la pizarra infinita". El *zoom out* continuo **es metáfora**: AFFiNE corta en seco. La pizarra infinita y el mismo documento sí son reales. |
| Representación fiel | Mostrar el clic real en el selector (o Alt+S). A partir del estado Edgeless a 100%, un *zoom out* con los controles reales (−, "Fit to screen") es una acción que el usuario sí puede hacer. Así, la "cámara que se aleja" puede ser **interacción real** si el cursor activa el zoom. Si se anima como cámara libre, rotular la transición como editorial (criterio de [SPEC-002](../marco-de-referencias/especificaciones/lote-01/SPEC-002_spatial-ui-composition.md)). |
| Viabilidad Remotion/React/TS/SVG | **Alta.** Dos estados reales (A = Page, B = Edgeless 100%) capturados a 2–3× con Playwright y una interpolación de posición y escala del rectángulo de la nota entre A y B (*shared element*). Los datos de posición salen del modelo (`xywh`). El grid de puntos se reconstruye en SVG o CSS, que escala sin perder nitidez. |
| Estado | **Verificado** (motor y código). Pendiente: captura del selector en la app publicada. |

## F2 · Persistencia del contenido entre representaciones

| Campo | Resultado |
|---|---|
| Comportamiento real | Page y Edgeless muestran **el mismo bloque nota**, con el mismo ID (t1). Lo que se edita en Edgeless aparece en Page y viceversa (EV-03 → EV-04). Una nota **nueva** del lienzo nace "solo Edgeless" y no aparece en Page (EV-05, EV-04) hasta que se pulsa **"Display in Page"**; entonces se añade **al final** del documento (EV-06, EV-07). Formas, conectores y mapas nunca aparecen en Page. |
| Secuencia exacta | Edgeless → doble clic en la nota → escribir → Esc → Alt+S → texto visible en Page. Ida y vuelta: herramienta Nota (tecla N) → clic en el lienzo → escribir → Esc → clic fuera → clic en el borde de la nota → toolbar → **"Display in Page"** → Alt+S → la nota está al final del documento. |
| Evidencia | EV-02 a EV-07. CT-02, CT-03. Salidas t1 y t4. |
| Restricciones | **Todo el documento es una sola tarjeta**: no se reparte en tarjetas por bloque. Dividirlo exige el **Slicer** (tijeras, tecla `-`), que solo aparece con el flag experimental "Advanced block visibility control", **desactivado por defecto** (EV-08, CT-04). El orden de las notas añadidas a Page es secuencial: se añaden al final. |
| Diferencia con el guion | "Cada bloque se vuelve tarjeta" **no ocurre** con la configuración por defecto. Mostrarlo como automático sería comunicar una función inexistente. |
| Representación fiel | (a) El documento como **una tarjeta** que se aleja: fiel. (b) **Ida y vuelta**: una nota creada en el lienzo, "Display in Page" y vuelta a Page; es la prueba más fuerte de "mismo contenido". (c) Si se quieren tarjetas a partir del documento: Slicer **manual** con el flag activado, declarándolo en el caso de estudio. No se recomienda para el máster. |
| Viabilidad | **Alta.** El ID compartido permite un *shared element* sin duplicados visibles ([SPEC-003](../marco-de-referencias/especificaciones/lote-01/SPEC-003_ui-layer-extraction.md)). El texto se renderiza en DOM e Inter, así que la tipografía es idéntica en A y B. |
| Estado | **Verificado.** |

## F3 · Creación, organización y conexión de notas en el lienzo

| Campo | Resultado |
|---|---|
| Comportamiento real | Herramientas reales: **Nota** (tecla N), **Conector** (C), **Formas** (S), **Texto** (T), **Frame** (F), lápiz, borrador. Un conector une dos notas con una curva y flecha (EV-09). El menú de herramientas incluye notas con estilo, el texto "Text" y la familia de mapa mental (EV-10). La toolbar de una nota seleccionada ofrece color, alineación, zoom, conector y bloqueo (EV-06). |
| Secuencia exacta | Nota: N → clic → escribir → Esc. Conector: C → arrastrar desde una nota hasta otra (o el icono de conector de la toolbar de la nota). Organizar: seleccionar y arrastrar; "Fit to screen" para ver todo. |
| Evidencia | EV-03, EV-05, EV-06, EV-09, EV-10. CT-13. |
| Restricciones | Formas, conectores y mapas se dibujan en **`<canvas>`** (CT-13). Escalarlos con CSS los desenfoca; la cámara debe moverse con el zoom del propio lienzo o reconstruirlos en SVG. En la prueba, la creación de forma, conector y mapa se hizo con la **API del motor** (las mismas operaciones que ejecutan las herramientas). La secuencia de ratón del conector no se grabó. "Notas adhesivas": en AFFiNE no hay una herramienta llamada así; hay notas y "sticky" dentro del grupo de notas del toolbar. Comprobar el término exacto en la app antes de nombrarlo en pantalla. |
| Diferencia con el guion | 20–29 s ("tarjetas conectadas, notas adhesivas, formas y conectores") es **real**, salvo que esas tarjetas no proceden del documento troceado (ver F2). |
| Representación fiel | Cada elemento aparece por una acción visible: herramienta → clic o arrastre. Los conectores se dibujan del origen al destino ([SPEC-005](../marco-de-referencias/especificaciones/lote-01/SPEC-005_interactive-canvas-choreography.md)). |
| Viabilidad | **Alta.** Nodos y conectores en React/SVG con geometría tomada del modelo real (`xywh`, puntos de anclaje). Trazo progresivo con `stroke-dashoffset`. |
| Estado | **Verificado** (UI de notas y toolbar; motor para formas, conectores y mapa). Pendiente: grabar el arrastre del conector en la app. |

## F4 · Construcción de mapas mentales (sin IA)

| Campo | Resultado |
|---|---|
| Comportamiento real | Edgeless tiene una herramienta de **mapa mental nativa** con **5 estilos** (EV-10). El mapa es un elemento del lienzo con raíz y ramas de colores (EV-09). Se amplía nodo a nodo con teclado (Tab/Enter, según el código de atajos). Ajustes de layout: Left, Right, Radial (i18n `mind-map.layout`). |
| Secuencia exacta | Toolbar → grupo texto/mapa → elegir estilo → clic en el lienzo → escribir la raíz → añadir nodos hijos. |
| Evidencia | EV-09, EV-10. |
| Restricciones | Es un elemento del **lienzo**: no aparece en Page ni se convierte en tabla. Se dibuja en `<canvas>` (CT-13). |
| Diferencia con el guion | El guion solo contempla el mapa generado por IA. Existe una **alternativa sin IA** igual de real, útil como fallback. |
| Representación fiel | Construcción progresiva de nodos ([SPEC-009](../marco-de-referencias/especificaciones/lote-02/SPEC-009_progressive-mind-map-assembly.md)) usando la topología y los colores del mapa real capturado. |
| Viabilidad | **Alta.** Las posiciones finales de los nodos se extraen del modelo (`surface.elementModels`) y se animan en SVG. |
| Estado | **Verificado.** |

## F5 · Generación y organización de información con AFFiNE AI

| Campo | Resultado |
|---|---|
| Comportamiento real (código) | Con una nota o texto seleccionado en Edgeless, la IA ofrece en el grupo *generate from text*: Summarize, Generate headings, Generate outline, Generate an image, **Brainstorm ideas with mind map**, Generate presentation, Make it real y Find actions (CT-05). El mapa resultante es **el mismo elemento nativo** de F4 (CT-07). |
| Secuencia exacta | Ver F6. |
| Evidencia | CT-05, CT-07, CT-08. **Sin ejecución**: no hay cuenta de AFFiNE Cloud en esta sesión. |
| Restricciones | Requiere **iniciar sesión en AFFiNE Cloud**; uso limitado con prueba gratuita y "Upgrade to unlimited usage" (CT-08). El contenido del mapa depende del modelo: no es predecible ni reproducible al 100%. **No existe**: reordenar tarjetas en un timeline, ni convertir el mapa en tabla o Kanban (CT-05, búsqueda sin resultados). La etiqueta real es "Brainstorm ideas with mind map", no "Generate mind map". |
| Diferencia con el guion | 29–35 s: "AFFiNE AI → Generate mind map": **ajustar la etiqueta**. 35–37 s: "Las ramas se vuelven filas de una tabla": **no existe**. Clip 2 "from notes to plan, instantly": "instantly" no está medido. |
| Representación fiel | Mostrar la acción con su etiqueta real y el mapa **que la IA generó en la captura**, no uno escrito a mano. Comprimir la espera y declararlo ([SPEC-004](../marco-de-referencias/especificaciones/lote-01/SPEC-004_ai-visual-storytelling.md), [SPEC-010](../marco-de-referencias/especificaciones/lote-02/SPEC-010_ai-interaction-storytelling.md)). |
| Viabilidad | **Alta** para la representación; el riesgo está en la captura. Grabar 3–5 generaciones, elegir una y reconstruir sus nodos en SVG a partir del modelo. |
| Estado | **Parcialmente verificado** (código; falta la ejecución con cuenta). |

## F6 · Interacción del usuario con la IA

| Campo | Resultado |
|---|---|
| Comportamiento real (código) | 1) Seleccionar una nota o texto en Edgeless. 2) Botón **"Ask AI"** con icono de estrella en la toolbar de la selección (CT-06); también con clic derecho, según el onboarding "Right-clicking to select content AI". 3) Elegir "Brainstorm ideas with mind map". 4) El panel de IA muestra la respuesta con su vista previa. 5) Botones **"Insert below"**, **"Discard"**, **"Retry"** y "Continue in chat" (CT-07). 6) Al insertar: el mapa aparece **100 px a la derecha** de la selección, **la cámara se desplaza con animación** hasta él y la raíz queda seleccionada. |
| Evidencia | CT-06, CT-07, CT-08. |
| Restricciones | Sin sesión aparece el diálogo "Sign in to continue". En workspaces locales hay funciones de contexto de la IA limitadas ("Local workspaces don't support attachments or references"). |
| Diferencia con el guion | El guion no muestra el **paso de confirmación** ("Insert below"): el mapa no "se dibuja solo" al pedirlo. El movimiento de cámara hasta el resultado **sí es nativo**: el "zoom de foco" del [efecto 5](../efectos.md) tiene base real en este beat. |
| Representación fiel | Selección → "Ask AI" → acción → panel con vista previa → clic en "Insert below" → cámara hasta el mapa (nativa) → edición de un nodo. |
| Viabilidad | **Alta.** Panel y menú desde capturas; cámara con la misma curva (desplazamiento suave al rectángulo del mapa). |
| Estado | **Parcialmente verificado** (código). |

## F7 · Bases de datos, tablas y vistas Kanban

| Campo | Resultado |
|---|---|
| Comportamiento real | Tabla con `/table view` (EV-01). Vistas con "+": **Table View, Kanban View, Calendar View** (EV-11). Kanban **crea la columna "Status"** con **Todo / In Progress / Done** y agrupa por ella; las filas sin estado van a **"No Status"** (EV-12). **Convertir bloques en tabla**: seleccionar párrafos → **"Create Table"** → cada bloque pasa a ser una fila (EV-13, EV-14). Arrastre de tarjetas entre columnas en código (CT-10). La base de datos también se ve dentro de la nota en Edgeless (EV-02, EV-10). |
| Secuencia exacta | Escribir los elementos como párrafos o lista → seleccionarlos → "Create Table" → "+" → "Kanban View" → asignar estado (arrastrar la tarjeta o elegir en el campo Status). |
| Evidencia | EV-01, EV-10 a EV-14. CT-09, CT-10. Salidas t4, t5, t6. |
| Restricciones | Las columnas reales se llaman "Todo" e "In Progress" (no "To do" / "In progress"). Siempre aparece "No Status" mientras haya tarjetas sin estado. La base de datos se titula "Untitled" hasta que se renombra. La vista activa se elige por separado en Page y en el lienzo. **No hay vínculo entre el mapa mental y la tabla.** No se probó una columna de fecha en las tarjetas ("Launch day · Dec 12"); existe el tipo de propiedad Date en el motor. |
| Diferencia con el guion | 35–40 s: "las ramas se vuelven filas" **no existe**. "Con un clic la vista pasa a Kanban": real (dos clics: "+" y "Kanban View"). "Tarjetas se deslizan a Done": real como acción del usuario (arrastre). |
| Representación fiel | Puente real: los temas del mapa se escriben (o ya están) como párrafos en el documento → "Create Table" → "Kanban View" → arrastrar "Launch day" a Done. Si se quiere sugerir que el mapa "alimenta" la tabla, debe ser una transición **editorial explícita**, no presentada como función. |
| Viabilidad | **Muy alta.** Tabla y Kanban son DOM simples; se reconstruyen en React con tokens o se usan capturas. El movimiento de tarjetas se anima con FLIP entre posiciones reales de columna. |
| Estado | **Verificado** (arrastre de tarjeta: parcialmente, solo en código). |

## F8 · Colaboración representable

| Campo | Resultado |
|---|---|
| Comportamiento real | Dos editores en el mismo documento se sincronizan **en tiempo real**: el texto de B aparece en A y A ve el **cursor remoto** de B (EV-15). En la app, el cursor muestra el **nombre** del usuario (CT-11). |
| Secuencia exacta | En la app: un workspace **cloud** con miembros invitados → abrir el mismo documento en 2–3 sesiones → escribir a la vez. |
| Evidencia | EV-15 (motor, sincronización por BroadcastChannel con el mismo CRDT Yjs). CT-11, CT-12. |
| Restricciones | Requiere un **workspace cloud** e invitar miembros: **Free permite 3 miembros**, Pro 10 (CT-12). Los nombres de los cursores son los de las cuentas: usar cuentas de prueba con nombres ficticios autorizados (SPEC-005). No se grabó la etiqueta de nombre en la app. |
| Diferencia con el guion | 4–11 s "2 o 3 cursores del equipo escriben a la vez": **real y viable** con 3 cuentas en Free. "Fragmentos se atraen hacia el centro" (gancho) y "el documento crece solo" son **metáforas**. "Crece solo" puede leerse como IA si no hay cursores escribiendo. |
| Representación fiel | 2–3 cursores con nombre ficticio, cada uno en su bloque, con el texto apareciendo carácter a carácter detrás de cada cursor. |
| Viabilidad | **Alta.** Cursores y etiquetas en SVG o React, con colores y forma tomados de la captura real; el tecleo es determinista por frame. |
| Estado | **Verificado** en motor. **Parcialmente verificado** en la app (nombres en cursor, cuentas cloud). |

---

## Capturas mínimas pendientes en la app publicada

Protocolo detallado para A2 y el resto de pruebas de IA: [protocolo-validacion-affine-ai.md](protocolo-validacion-affine-ai.md).

Solo lo que el entorno no pudo cubrir. Anotar versión, plataforma y plan; usar cuentas con nombres ficticios.

| # | Grabar en AFFiNE (web o escritorio, v0.27.x) | Cierra |
|---|---|---|
| A1 | Selector Page/Edgeless de la cabecera y Alt+S, con un documento real | F1 (chrome de la app) |
| A2 | Selección de nota → "Ask AI" → "Brainstorm ideas with mind map" → panel → "Insert below" → mapa. Tiempo real de espera y 3 resultados distintos | F5, F6 |
| A3 | 2–3 cuentas en un workspace cloud escribiendo a la vez, con etiquetas de nombre visibles | F8 |
| A4 | Arrastre de una tarjeta Kanban a "Done" | F7 |
| A5 | Dibujo de un conector entre dos notas con el ratón | F3 |
