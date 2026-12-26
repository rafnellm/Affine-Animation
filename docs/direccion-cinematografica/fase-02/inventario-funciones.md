# Fase 02 · Inventario de funciones de AFFiNE (para el bloque 7)

**Fecha:** 26-dic-2026.
**Fuente:** código de AFFiNE v0.27.x (commit `b4c8548`, copia local de solo lectura) y la validación funcional previa (A1–A5).
**Objetivo:** elegir qué funciones muestra el tráiler y cómo. **Es material de decisión, no un guion.**

**Leyenda de estado:**
- **Verificado:** probado en la app (v0.27.4).
- **En código:** existe en el código fuente, pero no se ha probado en la app.
- **Requiere Cloud:** depende de AFFiNE Cloud (cuenta y servidor); no funciona en local sin configurarlo.

**Dificultad de animar:** baja, media o alta, con el pipeline D3 (el editor real controlado por código).

---

## 1. El núcleo: lo que hace única a AFFiNE

| Función | Qué hace | Valor para el ICP | Diferencia | Estado | Dificultad |
|---|---|---|---|---|---|
| **Page ↔ Edgeless** | El mismo documento se ve como página o como pizarra infinita. El contenido es el mismo y no se duplica | No hay que copiar entre documento y pizarra: escribir y pensar visualmente sin cambiar de herramienta | **Máxima** (posicionamiento oficial: *"Where Notion meets Miro"*) | Verificado (el doc se convierte en una nota; sin animación nativa) | Media |
| **Pizarra infinita (Edgeless)** | Lienzo con notas, formas, conectores, pincel, texto libre, grupos, marcos e imágenes | Planificar, diagramar y hacer lluvia de ideas en el mismo espacio | Alta | En código (bloques `surface`, `shape`, `connector`, `brush`, `frame`, `group`) | Media |
| **Mapa mental** | Mapa mental nativo en el lienzo, con nodos que se expanden | Ordenar ideas de forma visual al instante | Alta | Verificado (manual) | Baja–Media (`d3-hierarchy` o el nativo) |

## 2. IA de AFFiNE (pedida por el equipo)

**Todas requieren Cloud: hay que capturarlas funcionando antes de guionizarlas.** Lo que muestre el tráiler tiene que ser lo que la IA hace de verdad.

| Acción (nombre en el código) | Qué hace | Valor | Diferencia | Estado | Dificultad |
|---|---|---|---|---|---|
| **Brainstorm ideas with mind map** | La IA genera un **mapa mental** en el lienzo a partir de un tema | **Junta IA y mapa mental en un solo plano**: de una idea a una estructura en segundos | **Alta** (IA espacial, no solo un chat) | En código · Requiere Cloud (A2) | Media |
| **Expand from this mind map node** | Amplía una rama del mapa | Profundizar sin empezar de cero | Alta | En código · Cloud | Media |
| **Make it real** | Convierte un boceto o diagrama del lienzo en **una interfaz HTML funcional** (bloque HTML incrustado) | **Efecto "wow":** del dibujo al prototipo | **Muy alta** si funciona bien | En código · Cloud · **sin probar** | Alta (hay que validar el resultado) |
| **Generate presentation** | Genera diapositivas a partir del contenido | De las notas a la presentación | Media | En código · Cloud | Media |
| **Escritura** (Continue writing, Improve writing, Make it shorter/longer, Fix grammar, Change tone, Translate) | Asistente de texto sobre la selección | Útil, pero es lo que ya tiene todo el mundo | **Baja** | En código · Cloud | Baja |
| **Generate outline / headings** | Estructura un documento | Arrancar rápido | Baja–Media | En código · Cloud | Baja |
| **Explain** (selección, código, imagen) · **Generate an image / caption** | Explicar y generar | Complementos | Baja | En código · Cloud | Baja |
| **Chat con IA** (panel lateral, "Continue in AI Chat") | Conversación sobre el documento y el espacio de trabajo | Contexto de todo el espacio | Media | En código · Cloud | Media |

**Recomendación:** mostrar la IA donde es **espacial y propia de AFFiNE** (*Brainstorm with mind map* y, si funciona, *Make it real*). La IA de escritura no diferencia: como mucho, un destello de 1 s.

## 3. Bases de datos y vistas

| Función | Qué hace | Valor | Diferencia | Estado | Dificultad |
|---|---|---|---|---|---|
| **Base de datos en el documento** | Tabla con propiedades dentro de una página | Las tareas viven junto al plan | Media (Notion también lo tiene) | Verificado | Baja |
| **Vista Kanban** | La misma tabla como tablero (Todo / In Progress / Done) | Pasar del plan a la ejecución sin otra app | Media | Verificado (A4) | Baja |
| **Vista Calendario** | La misma base de datos en calendario | Fechas del lanzamiento a la vista | Media | En código | Baja |
| **Bloque de tabla simple** | Tabla ligera | Menor | Baja | En código | Baja |

## 4. Posibles "widgets" (por confirmar qué entiende el equipo)

| Función | Qué hace | Valor | Diferencia | Estado | Dificultad |
|---|---|---|---|---|---|
| **Incrustados** (YouTube, Figma, GitHub, Loom, iframe, HTML) | Contenido vivo de otras herramientas dentro del doc o del lienzo | **"Todo en un lugar"**: el trabajo externo entra en AFFiNE | Media–Alta | En código (`embed-*`) | Media (las marcas de terceros salen en pantalla: **revisar D23**) |
| **Documentos enlazados y sincronizados** (linked / synced doc, surface-ref) | Un doc dentro de otro, o un trozo de pizarra dentro de una página, **actualizado en vivo** | Una sola fuente de verdad: responde a *"Which one is the latest?"* | **Alta** (encaja con el problema del inicio) | En código | Media |
| **Plantillas del lienzo** | Plantillas listas en Edgeless | Arrancar rápido | Baja | En código | Baja |
| **Bloques ricos** (código, LaTeX, Mermaid, Typst, callout, adjuntos, visor PDF) | Contenido técnico dentro del documento | Para equipos técnicos | Baja–Media | En código | Baja |
| **Integraciones** (Readwise, Calendar, Zotero) | Traer notas o eventos externos | Nicho | Baja | En código · **sin verificar** su disponibilidad | Media |

## 5. Colaboración y presentación

| Función | Qué hace | Valor | Diferencia | Estado | Dificultad |
|---|---|---|---|---|---|
| **Colaboración en tiempo real** | Cursores y selecciones remotas en el mismo documento | Todo el equipo en el mismo sitio | Media (es estándar, pero encaja con los agentes) | Verificado (A3). **Falta probar Page y Edgeless a la vez** | Baja |
| **Comentarios y menciones** | Comentar en contexto y mencionar | Decisiones en su sitio, sin chat aparte | Media | En código | Baja |
| **Modo presentación** | Presentar el lienzo por marcos (frames) | De la pizarra a la reunión sin exportar | **Alta** (lo usó el vídeo oficial como cierre) | En código (frames y barra de presentación) | Media |
| **Compartir y publicar** | Compartir un doc o publicarlo | Mostrar el trabajo | Baja | En código · Cloud | Baja |

## 6. Por qué elegirlo (posicionamiento)

| Argumento | Estado | Uso en el tráiler |
|---|---|---|
| **Código abierto** | Verificado (licencia MIT, salvo `packages/backend` y `packages/common/native`) | Sí |
| **Local-first** (los datos viven en tu dispositivo) | Arquitectura en código (motor de espacio de trabajo y almacenamiento local). **La redacción comercial falta contrastarla con la web oficial** | Sí, con la redacción verificada |
| **Autoalojable** | En código (servidor propio). **Sin verificar la redacción** | Opcional |
| **Escritorio y web** | En código (`desktop-api`) | Opcional |

---

## 7. Propuesta de selección (unos 25 s)

**Criterio:** cada función tiene que **diferenciar** y, si se puede, **responder a un problema del inicio** (las cuatro pantallas peleadas).

| Orden | Función | Duración | Responde a… |
|---|---|---|---|
| 1 | **Page ↔ Edgeless**: el mismo contenido, dos vistas | 5 s | Documento y pizarra separados (Doc contra Draw) |
| 2 | **IA → mapa mental** (*Brainstorm with mind map*) | 5 s | La idea atascada en un boceto (Draw) |
| 3 | **Base de datos → Kanban** (o Calendario) | 4 s | Tareas copiadas a mano (Task) |
| 4 | **Documentos sincronizados o incrustados** ("widgets"): una sola fuente de verdad | 4 s | *"Which one is the latest?"* (Chat) |
| 5 | **Juntos en tiempo real** y, como remate, **Presentar** | 4 s | Los cuatro agentes, por fin, en el mismo lugar |
| 6 | **Por qué AFFiNE**: código abierto y local-first | 3 s | Por qué elegirlo |
| (opcional) | ***Make it real***: boceto → interfaz | 2–3 s | Efecto "wow". Solo si la captura demuestra que funciona bien |

## 8. Antes de guionizar hay que capturar

1. **IA con Cloud:** *Brainstorm with mind map* y *Make it real* (A2).
2. **Dos usuarios a la vez** en Page y Edgeless.
3. **Modo presentación** y **documentos sincronizados** en la app.
4. **Qué significa "widgets"** para el equipo.
5. **Redacción oficial** del posicionamiento (open source, local-first, privacidad).
