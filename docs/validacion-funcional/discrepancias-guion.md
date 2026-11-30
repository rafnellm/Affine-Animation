# Informe de discrepancias del guion

Contrasta [guion.md](../guion.md), [funciones.md](../funciones.md), [efectos.md](../efectos.md) y [affine-investigacion.md](../affine-investigacion.md) con la [matriz de validación](matriz-validacion-funcional.md). **No modifica el guion.** Las propuestas son opciones fieles al producto; la decisión creativa corresponde a dirección.

Clasificación:
- 🟢 **Conservar**: fiel al producto.
- 🟡 **Ajustar**: real, pero el detalle o la etiqueta no coinciden.
- 🔴 **Riesgo**: comunica una función que no existe como se describe.
- ⚪ **Metáfora**: recurso editorial válido si se distingue del producto.

## 1. Trailer principal (45 s)

| Tiempo | Escena del guion | Veredicto | Qué es real | Qué no lo es | Opción fiel (para decisión) | Evidencia |
|---|---|---|---|---|---|---|
| 0–4 s | Gancho: notas sueltas flotan y se atraen hacia el centro | ⚪ Metáfora | — | El producto no "atrae" notas | Mantener como plano editorial claramente separado de la UI ([SPEC-008](../marco-de-referencias/especificaciones/lote-02/SPEC-008_semantic-particle-reveal.md)); al pasar a la UI, el contenido debe ser el que se escribe en la escena siguiente | — |
| 4–11 s | Documento: los fragmentos forman un documento que **crece solo**; 2–3 cursores escriben a la vez | 🟡 Ajustar | Edición simultánea en tiempo real con cursores remotos; nombres en el cursor | "Crece solo" sin autor visible puede leerse como generación por IA | El texto aparece **detrás de cada cursor con nombre** (2–3 cuentas en Free). Evitar bloques que aparezcan sin cursor | EV-15, CT-11, CT-12 |
| 11–20 s | **Despliegue**: la cámara se aleja, el documento se abre en la pizarra y **cada bloque se vuelve tarjeta** | 🔴 Riesgo (parcial) | Clic en el selector (o Alt+S) → el **mismo documento** como nota en un lienzo infinito; zoom out con los controles reales | (1) Ninguna animación nativa de transición. (2) El documento **no** se divide en tarjetas: es una sola nota. Trocearlo exige el Slicer **experimental y oculto por defecto** | **A (recomendada por fidelidad):** el documento entero se convierte en *una* tarjeta que se aleja; el zoom out puede ser real ("Fit to screen" / −). **B:** A + ida y vuelta ("Display in Page") como prueba de "mismo contenido". **C:** Slicer manual, declarando en el caso de estudio que es una función experimental. **Evitar:** la división automática en tarjetas | EV-01, EV-02, EV-05 a EV-08, CT-01 a CT-04 |
| 20–29 s | Pizarra: tarjetas conectadas, notas adhesivas, formas y conectores | 🟡 Ajustar | Notas (N), conectores (C), formas (S), frames, mapas; todo con herramientas reales | Las tarjetas no salen del documento troceado (ver 11–20 s) | Que las tarjetas sean **notas nuevas** creadas junto a la nota del documento. Verificar en la app el término exacto antes de rotular "sticky notes" | EV-03, EV-06, EV-09, EV-10 |
| 29–35 s | IA: seleccionar notas → AFFiNE AI → **Generate mind map** → el mapa "Launch v2.0" crece con 4 ramas | 🟡 Ajustar | Selección → **"Ask AI"** → **"Brainstorm ideas with mind map"** → panel con vista previa → **"Insert below"** → el mapa aparece a la derecha y **la cámara viaja hasta él** (nativo) | La etiqueta "Generate mind map" no existe. El mapa no aparece sin confirmación. Las 4 ramas exactas no se pueden garantizar: depende del modelo | Usar la etiqueta real y el **mapa obtenido en la captura** (o editarlo después en pantalla, mostrando la edición). Comprimir la espera y declararlo. Requiere cuenta de AFFiNE Cloud con prueba o plan | CT-05 a CT-08 |
| 35–37 s | Las ramas **se vuelven filas de una tabla**; con un clic la vista pasa a Kanban | 🔴 Riesgo | "Create Table" convierte **bloques de texto** seleccionados en filas; "+" → "Kanban View" | **No existe** conversión de mapa mental → tabla o Kanban, ni vínculo entre ellos | **A:** los temas también están escritos como párrafos en el documento → seleccionar → "Create Table" → "Kanban View". **B:** transición editorial **explícita** del mapa al documento (no atribuida a la app). **C:** escribir las filas en la tabla | EV-11, EV-13, EV-14, CT-09 |
| 37–40 s | Kanban agrupado por estado; las tarjetas se deslizan a Done; "Launch day · Dec 12" resaltada | 🟡 Ajustar | Kanban crea "Status" con **Todo / In Progress / Done** más "No Status"; arrastre entre columnas | Las etiquetas del guion ("To do / In progress") no coinciden. "Se deslizan solas" sin cursor | Arrastre con cursor visible; respetar las etiquetas reales. El color de acento sobre "Launch day" es editorial (no es un estado de la app). Fecha: la propiedad Date existe, pero no se probó en tarjeta | EV-12, CT-10 |
| 40–45 s | Zoom out hasta ver todo el espacio; logo, URL, etiqueta open source | 🟢 Conservar / 🟡 texto | "Fit to screen" real | El mapa (lienzo) y la tabla (dentro de la nota) conviven en el mismo lienzo; comprobar que el encuadre final no invente elementos | Encuadre construido con los elementos reales del documento. "Open source": el backend tiene **licencia Enterprise Edition**, no MIT; el editor y el cliente sí son MIT. Ver §4 | EV-09, EV-10 |

## 2. Clips de función (15 s)

| Clip | Guion | Veredicto | Ajuste fiel |
|---|---|---|---|
| 1 · Modo pizarra | "New: your doc, without edges." / un documento se vuelve lienzo con un clic | 🟡 | El clic es real (selector o Alt+S). **"New:" es falso**: Edgeless existe desde hace años (discusiones públicas de 2023). Retirar "New" o sustituirlo por un beneficio |
| 2 · AFFiNE AI | "New: from notes to plan, instantly." / el mapa se dibuja solo | 🟡/🔴 | "New" e "instantly" no están verificados. El mapa aparece tras "Insert below". "Plan" sugiere tareas; el resultado real es un **mapa de ideas** |

## 3. Efectos ([efectos.md](../efectos.md)) con implicación funcional

| # | Efecto | Veredicto | Nota |
|---|---|---|---|
| 3 | **Morph sin corte: un bloque del documento se transforma en tarjeta del lienzo** | 🔴 si se presenta como función | La función real es "el documento entero es una tarjeta". Un *shared element* del documento completo es fiel ([SPEC-003](../marco-de-referencias/especificaciones/lote-01/SPEC-003_ui-layer-extraction.md)); bloque a bloque no lo es |
| 4 | Cámara 2.5D sobre la UI real | ⚪ | Metáfora. Atención: los elementos del lienzo son `<canvas>` (CT-13): inclinarlos o escalarlos con CSS los desenfoca. Usar capturas a 3× o reconstrucción SVG |
| 5 | Zoom de foco en IA | 🟢 | AFFiNE **ya hace** un desplazamiento de cámara hasta el mapa insertado (CT-07) |
| 6 | Cursores con nombre | 🟢 | Real en la app (CT-11). Usar nombres ficticios |
| 7 | Spring con rebote en ramas del mapa y tarjetas Kanban | ⚪ | Editorial: la app no anima así. Aceptable si no sugiere generación instantánea |
| 1 | Animación del logo | — | Fuera del alcance funcional. Requiere revisar las normas de marca |

## 4. Afirmaciones de texto que conviene corregir antes de aprobar

| Documento | Afirmación | Estado | Corrección |
|---|---|---|---|
| affine-investigacion.md | "Licencia: MIT (Community Edition)" | Matizar | MIT para el editor y el cliente; `packages/backend` está bajo la **licencia AFFiNE Enterprise Edition** (archivo `packages/backend/server/LICENSE`) |
| affine-investigacion.md | "Edgeless: el mismo contenido del doc vive en el lienzo" | ✅ Verificado | Precisar: como **una** nota; las notas nuevas del lienzo no entran en el documento hasta "Display in Page" |
| funciones.md | "Docs ↔ Edgeless… lo único que ni Notion ni Miro hacen solos" | No verificado | Afirmación de exclusividad sin contraste actual; no usarla en pantalla |
| funciones.md | Kanban "To do / In progress / Done" | Ajustar | Etiquetas reales: **Todo / In Progress / Done** (+ "No Status") |
| funciones.md | "Generate mind map" | Ajustar | **"Brainstorm ideas with mind map"** |
| funciones.md | Cierre "Your data stays yours" (local-first) | Matizar | Workspaces locales: siempre en las apps nativas; en web, según la configuración del servidor. La IA exige AFFiNE Cloud |
| guion.md | "La interfaz real de AFFiNE se graba en el navegador guiada por script" | ✅ Viable | Demostrado con el editor oficial (ver [registro](registro-evidencias.md)). Para el chrome de la app y la IA hace falta sesión iniciada |

## 5. Recomendaciones priorizadas

| Prioridad | Recomendación | Motivo | Decide |
|---|---|---|---|
| **P1** | Redefinir el despliegue (11–20 s) como **documento = una tarjeta** (opción A o B), sin división automática | Es el plano que vende la pieza y hoy comunica una función inexistente | Dirección creativa |
| **P1** | Sustituir "las ramas se vuelven filas" por un puente real (**"Create Table"** desde bloques) o una transición editorial declarada | No existe mapa → tabla | Dirección creativa |
| **P1** | Retirar "New" e "instantly" de los clips | Falso o no medido | Dirección |
| **P2** | Usar las etiquetas reales: "Ask AI", "Brainstorm ideas with mind map", "Insert below", "Kanban View", "Todo / In Progress / Done" | Fidelidad visible en primer plano | Guion |
| **P2** | Grabar las capturas A1–A5 en la app publicada (sobre todo A2: IA con cuenta) | Cierra F5, F6 y F8 | Producción + cuenta |
| **P2** | Decidir si el beat de ida y vuelta ("Display in Page") entra en el máster | Prueba más fuerte de "mismo contenido"; ocupa 4–5 s | Dirección creativa |
| **P3** | Estrategia técnica para elementos `<canvas>` (formas, conectores, mapas): capturas a 3× o reconstrucción SVG con la geometría real; no escalar con CSS | Nitidez en zoom y 2.5D | Motion engineering |
| **P3** | Corregir los textos de §4 en la documentación | Coherencia del caso de estudio | Documentación |

## 6. Qué puede aprobarse ya y qué no

- **Aprobable ya** (sin más pruebas): notas, conectores y formas en el lienzo; mapa mental nativo; Table → Kanban con Status automático; bloques → tabla; colaboración con cursores (motor); cambio Page ↔ Edgeless con el mismo documento.
- **Requiere captura en la app:** el beat de IA completo (A2), los nombres en cursores (A3) y el selector de la cabecera (A1).
- **No aprobable como función:** división automática del documento en tarjetas, mapa → tabla, reorganización por IA en un timeline.
