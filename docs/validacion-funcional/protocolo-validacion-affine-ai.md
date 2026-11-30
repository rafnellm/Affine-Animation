# Protocolo de validación manual · AFFiNE AI en la app publicada

**Objetivo:** cerrar las funcionalidades F5 (generación con IA) y F6 (interacción usuario ↔ IA) de la matriz de validación funcional, que quedaron como *parcialmente verificadas* porque la sesión de origen no tenía cuenta de AFFiNE Cloud. También cubre la captura pendiente **A2** y, de paso, A1 (selector de modos).

**Lo que este protocolo no hace:** no decide el guion, no elige el contenido del mapa ni evalúa la calidad creativa de las respuestas. Solo registra qué hace la aplicación.

**Comportamiento esperado según el código de v0.27.4** (hipótesis a confirmar, no resultados):

1. Seleccionar una nota o texto en Edgeless.
2. Pulsar el botón **"Ask AI"** de la toolbar de la selección.
3. Elegir **"Brainstorm ideas with mind map"** (grupo *generate from text*).
4. El panel de IA muestra el resultado con vista previa y los botones **"Insert below"**, **"Discard"**, **"Retry"** y **"Continue in chat"**.
5. Al insertar, el mapa aparece unos 100 px a la derecha de la selección, la **cámara se desplaza con animación** hasta él y la raíz queda seleccionada.
6. Sin sesión iniciada aparece "Sign in to continue". El uso está limitado (prueba gratuita / "Upgrade to unlimited usage").

## 1. Requisitos de acceso

| Requisito | Detalle |
|---|---|
| Cuenta | Una cuenta de **AFFiNE Cloud** creada para la prueba, con nombre de perfil **ficticio** (por ejemplo, "Ava Test"). No usar cuentas personales en las capturas |
| Acceso a IA | Prueba gratuita disponible o plan con IA. Anotar **exactamente** cuál (Free con prueba / Pro / Team / Believer / add-on de IA) y, si se muestra, el contador de uso antes y después |
| Workspace | **Cloud** (no local). Crear uno nuevo solo para la prueba: "AFFiNE Validation Lab" |
| Aplicación | App web publicada (app.affine.pro) **o** app de escritorio estable. Anotar la versión: *Settings → About* |
| Idioma y tema | Interfaz en **inglés**, tema **claro** (para comparar con las etiquetas del guion) |
| Grabación | Grabador de pantalla a 1920×1080 o superior y 30–60 fps, con el reloj del sistema visible o un cronómetro en pantalla para medir tiempos |
| Privacidad | Ocultar correo, avatar real y notificaciones; ningún dato real de empresa en el documento |

## 2. Datos de prueba

Crear el documento **"Launch: Shared Inbox v2"** en Page con este contenido exacto:

```text
Goal: help small support teams reply faster together.
Plan
- Beta feedback
- Pricing page update
- Launch post + demo video
Risks: support load on launch day
```

Pasar a Edgeless (selector de la cabecera) y crear dos notas adicionales con la herramienta Nota (tecla N): **"Launch channels"** y **"Open questions: pricing, demo date"**.

## 3. Registro por prueba

Rellenar una fila por ejecución:

| Campo | Ejemplo |
|---|---|
| ID de prueba / ejecución | AI-02 / #1 |
| Fecha y hora | 2026-12-01 10:42 |
| Plataforma y versión | Web · 0.27.x |
| Plan y contador de IA (antes → después) | Free con prueba · 10 → 9 |
| Pasos realizados | … |
| Resultado observado | … |
| Tiempo (clic → primera respuesta / → respuesta completa) | 2,1 s / 7,8 s |
| Etiquetas exactas de la UI | "Ask AI", "Insert below"… |
| Archivos de evidencia | AI-02_r1_panel.png, AI-02_r1.mp4 |
| Estado | Verificado / Parcial / No verificado / Contradicho |
| Observaciones | … |

**Nombres de archivo:** `AI-<nº>_r<ejecución>_<descripción>.png` o `.mp4`. Guardar en `docs/validacion-funcional/evidencias/capturas-app/` (carpeta nueva).

## 4. Pruebas

### A1 · Selector Page ↔ Edgeless (chrome de la app)
1. Con el documento abierto en Page, capturar la cabecera con el selector de modos.
2. Pulsar el icono Edgeless; grabar la transición. ¿Hay animación o el cambio es instantáneo?
3. Volver con **Alt+S** (en macOS, Option+S).

**Capturas:** cabecera en Page; primer fotograma en Edgeless; video corto de ida y vuelta.
**Verificado si:** el selector existe y cambia de vista; Alt+S funciona; queda documentado si hay o no animación.

### AI-01 · Acceso y punto de entrada
1. Sin sesión iniciada (ventana privada), seleccionar una nota en Edgeless y buscar "Ask AI". Registrar qué ocurre al pulsarlo.
2. Con sesión iniciada, repetir. Capturar la toolbar con **"Ask AI"** visible.
3. Probar también el clic derecho sobre la nota (el onboarding menciona "Right-clicking to select content AI").

**Verificado si:** con sesión, "Ask AI" aparece al seleccionar una nota; sin sesión, se pide iniciarla (registrar el texto exacto del diálogo).

### AI-02 · "Brainstorm ideas with mind map" (captura A2) · prioridad máxima
1. Seleccionar la nota **"Launch channels"**.
2. Pulsar **"Ask AI"** y capturar el menú completo con sus grupos y acciones.
3. Elegir **"Brainstorm ideas with mind map"**. Si la etiqueta es otra, anotar la exacta.
4. Grabar el panel desde el clic hasta que termina: estados de carga, vista previa del mapa y botones disponibles.
5. Medir los dos tiempos (hasta la primera respuesta y hasta la respuesta completa).

**Capturas:** menú de IA; panel cargando; panel con la vista previa y los botones; video completo.
**Verificado si:** la acción existe con esa etiqueta, produce una vista previa de mapa mental y ofrece "Insert below" (o equivalente, registrando el texto). Debe reproducirse en **3 de 3** ejecuciones (ver AI-04).

### AI-03 · Insertar el mapa y movimiento de cámara
1. En el panel de AI-02, pulsar **"Insert below"**.
2. Grabar: ¿dónde aparece el mapa respecto a la nota? ¿La cámara se desplaza hasta él con animación? ¿Queda seleccionada la raíz?
3. Pulsar "Fit to screen" y capturar el lienzo completo (documento + notas + mapa).

**Capturas:** video de la inserción; fotograma final; lienzo completo.
**Verificado si:** el mapa se inserta como elemento del lienzo junto a la selección, con un desplazamiento de cámara observable (o se documenta que no lo hay).

### AI-04 · Variabilidad del resultado
1. Repetir AI-02 → AI-03 **3 veces** con la misma nota (usar "Retry" o una nota idéntica).
2. Para cada ejecución, anotar el texto de la raíz, el número de ramas y sus etiquetas.

**Verificado si:** se dispone de 3 resultados documentados. **El guion solo puede usar un mapa que la IA haya producido realmente** en una de estas ejecuciones, o mostrar su edición posterior.

### AI-05 · Edición después de la IA
1. Doble clic en un nodo del mapa generado → cambiar su texto.
2. Con un nodo seleccionado, pulsar **Tab** para crear un hijo.
3. Sobre un nodo hijo, "Ask AI" → **"Expand from this mind map node"**.
4. Sobre la raíz, "Ask AI" → **"Regenerate mind map"**: comprobar si el botón pasa a ser **"Replace"**.

**Verificado si:** cada acción existe y produce el cambio descrito; registrar las etiquetas exactas.

### AI-06 · Selección múltiple
1. Seleccionar 2–3 notas a la vez (arrastrando un recuadro o con Shift+clic) → "Ask AI".
2. ¿Aparece "Brainstorm ideas with mind map"? ¿El resultado usa el contenido de todas las notas?

**Verificado si:** se documenta si la acción admite selección múltiple. El guion dice "se seleccionan las notas": este punto lo confirma o lo corrige.

### AI-07 · Desde Page Mode
1. En Page, seleccionar el párrafo "Plan…" y abrir la IA (botón o "Ask AI" del menú de barra).
2. ¿Existe la acción de mapa mental? Si aparece "Please switch to edgeless mode", capturarlo.

**Verificado si:** se documenta en qué modo está disponible la acción.

### AI-08 · Prueba negativa: organizar en timeline o tabla
1. En "Continue in chat" (o el chat de IA), pedir: *"Organize these notes into a timeline on the canvas"* y luego *"Turn this mind map into a table"*.
2. Registrar qué ocurre: texto en el chat, un bloque nuevo o ningún cambio en el lienzo.

**Criterio:** esta función se considera **no existente** salvo que el lienzo o el documento se reorganicen de forma nativa y reproducible (2 de 2). Una respuesta en texto del chat **no** cuenta como función de reorganización.

### AI-09 · Límites de uso (solo observación)
1. Consultar el contador o la página de uso de IA (Settings → Plans / AI usage) antes y después de la sesión.
2. **No** forzar el agotamiento de la cuota. Si aparece un aviso de límite, capturarlo.

**Verificado si:** se documenta cuántas acciones consumió la sesión y el plan usado.

### A3 (opcional, misma sesión) · Cursores con nombre
1. Invitar a 1–2 cuentas de prueba al workspace (Free admite 3 miembros en total).
2. Abrir el documento en 2–3 navegadores y escribir a la vez.
3. Capturar los cursores remotos con sus etiquetas de nombre.

## 5. Criterios para el estado final

| Estado | Condición |
|---|---|
| **Verificado** | Pasos reproducidos en todas las ejecuciones previstas (3/3 en AI-02 y AI-04; 2/2 en las demás), etiquetas exactas registradas y evidencia de video o captura enlazada |
| **Parcialmente verificado** | La función existe, pero con diferencias: otra etiqueta, otro flujo, resultados inconsistentes o pasos no reproducibles |
| **No verificado** | No se pudo ejecutar (acceso, plan o error). Indicar el motivo |
| **Contradicho** | La app se comporta de forma distinta a lo documentado en la matriz. Describir la diferencia con la evidencia |

**Cómo se trasladan los resultados:**
- F5 pasa a **Verificado** si AI-02, AI-03 y AI-04 son *Verificado*.
- F6 pasa a **Verificado** si AI-01, AI-02, AI-03 y AI-05 son *Verificado*.
- AI-06, AI-07 y AI-08 no cambian el estado de F5/F6: ajustan detalles del guion (selección múltiple, modo de entrada, límites).
- Cualquier resultado *Contradicho* se añade al informe de discrepancias **con su evidencia**, sin borrar lo anterior.

## 6. Entrega de resultados

1. Capturas y videos en `docs/validacion-funcional/evidencias/capturas-app/`, con los nombres del §3.
2. Una tabla de resultados (formato del §3) añadida como documento nuevo, por ejemplo `docs/validacion-funcional/resultados-affine-ai.md`.
3. Actualización de la fila F5/F6 de la matriz **solo** con la evidencia nueva y la fecha, conservando el texto anterior (por ejemplo, tachado o en una línea "Actualización").
4. Revisión del equipo antes de dar el beat de IA por aprobado.
