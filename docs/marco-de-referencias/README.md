# AFFiNE · Marco referencial de dirección creativa e ingeniería audiovisual

Este marco de la Fase 03 conserva el razonamiento detrás de cada recurso audiovisual, las decisiones humanas y la especificación que Claude Code podrá implementar cuando se autorice. La inicialización documenta el flujo de trabajo. La producción y las aprobaciones creativas siguen pendientes.

## Integración de los lotes 01–03

Empieza por el [Lote 03 consolidado](lotes/lote-03/AFFINE_Marco_Referencial_Lote_03.md). Conserva el texto de los [lotes 01](lotes/lote-01/AFFINE_Marco_Referencial_Lote_01.md) y [02](lotes/lote-02/AFFINE_Marco_Referencial_Lote_02.md). El [índice maestro](00-indice-maestro.md) conecta las once especificaciones con sus referencias, decisiones y fuentes. Consulta la [matriz](03-matriz-de-integracion.md) y el [registro de evidencias](registro-de-evidencias.md) antes de proponer implementación. Las rutas de medios de los manifiestos corresponden a la copia privada. Abre `biblioteca-local.html` en la extracción del ZIP para revisar los videos, imágenes e informes HTML.

## Navegación

1. [Índice maestro](00-indice-maestro.md)
2. [Dirección creativa y contexto del proyecto](01-direccion-creativa.md)
3. [Registro de decisiones y aprobaciones](02-registro-de-decisiones.md)
4. [Matriz de integración con el guion](03-matriz-de-integracion.md)

Plantillas de [referencia](plantillas/referencia.md), [especificación](plantillas/especificacion.md), [decisión](plantillas/decision.md) y [revisión](plantillas/revision.md).

## Responsabilidades y autoridad

| Rol | Responsabilidad |
|---|---|
| Rafnell | Define intención, selecciona referencias y aprueba, rechaza, pide ajustes o revoca decisiones con alcance explícito. |
| Martín | Codirige o revisa según corresponda. Las decisiones conjuntas y los pasos de aprobación para producción siguen las aprobaciones establecidas en el proyecto. |
| ChatGPT en conversación | Desarrolla con Rafnell el razonamiento creativo, las alternativas, las especificaciones y los criterios. Sus recomendaciones quedan como propuestas. |
| ChatGPT Work | Registra procedencia y faltantes, organiza fichas e índices, publica y verifica GitHub. Solicita el texto exacto cuando la conversación original no está disponible. |
| Claude Code | Evalúa factibilidad, propone el plan y alternativas, y ejecuta solo con autorización. Reporta resultados y desviaciones y remite decisiones estéticas y aceptación a revisión humana. |

## Modelo de evidencia y estados

Separa cinco capas en cada registro. Identifica la **fuente y el acceso**, describe lo **observado** y su procedencia, explica la **interpretación** como hipótesis, registra la **decisión creativa** y tradúcela a una **especificación de ejecución** comprobable. Los estados se registran por separado.

| Campo | Estados |
|---|---|
| Evidencia | `NO INSPECCIONADO`, `DESCRIPCIÓN DEL USUARIO`, `INSPECCIÓN PARCIAL`, `INSPECCIÓN DIRECTA`, `FUENTE SECUNDARIA` |
| Decisión | `PROPUESTA`, `EN DISCUSIÓN`, `AJUSTES SOLICITADOS`, `APROBADA`, `RECHAZADA`, `SUSTITUIDA` |
| Implementación | `NO INICIADA`, `PENDIENTE DE VALIDACIÓN FUNCIONAL`, `LISTA PARA PLANIFICAR`, `EN PROTOTIPO`, `EN REVISIÓN`, `ACEPTADA`, `BLOQUEADA` |

La procedencia puede variar por sección. Deja pendientes los fotogramas, audio, curvas, herramientas del autor, fuentes, código o efectos que no puedas determinar. La aprobación cubre solo los componentes expresamente aprobados. Planificar, comprobar una función y aceptar un resultado son pasos independientes. El estado `ACEPTADA` exige evidencia y aprobación humana. El silencio, el entusiasmo y la selección de un video no acreditan aprobación.

## Flujo de trabajo

1. **Ingesta.** Guarda URL original, rango indicado y observación o paráfrasis identificada, con fecha y procedencia apta para publicación. Valida inicio < fin respecto al comienzo del video y conserva la precisión disponible. Marca el timecode como pendiente si falta. Una instrucción creativa sin video puede originar una propuesta SPEC/DEC.
2. **Elaboración conjunta.** Desarrolla qué se busca, por qué, qué debe comprender o sentir el espectador y qué problema se resuelve. Conserva alternativas, desacuerdos y correcciones relevantes. Traduce observaciones informales a criterios verificables que sigan figurando como propuestas mientras no haya aprobación.
3. **Decisión.** Registra autor, fecha, alcance, versión, justificación y condiciones de cada aprobación, rechazo, solicitud de ajuste o revocación. Ante un conflicto con guion, ficha o restricción, déjalo abierto para dirección. Conserva la decisión sustituida y documenta el motivo del cambio.
4. **Consolidación.** Relaciona REF, SPEC y DEC. Distingue requisitos, preferencias, prohibiciones, exploración y pendientes. Da a los criterios subjetivos señales visibles y una prueba comparativa. Actualiza índice, registro y matriz.
5. **Publicación.** Agrupa por lote lógico con commit descriptivo. En `docs/estrategia-y-guion`, comprueba HEAD, alcance del diff, UTF-8, enlaces, IDs, estados, procedencia y conservación de documentos. Verifica la rama remota, los archivos y el commit antes de entregar enlaces y SHA. Mantén credenciales, datos personales, conversaciones privadas y archivos de terceros no autorizados fuera del repositorio público.
6. **Revisión autorizada.** Compara el render con SPEC y REF por plano o fotograma. Documenta evidencia antes y después, causa observada o hipótesis, corrección y criterio de nueva aceptación. Ante un fallo técnico, conserva la intención original y presenta alternativas para revisión.

## Rutas y trazabilidad

| Tipo | Ruta o registro |
|---|---|
| Obra | `referencias/<marca>-<video>/VIDEO.md` identifica título, marca, autoría verificable, URL, duración comprobada, contexto, tramos y restricciones de acceso. |
| REF | `referencias/<marca>-<video>/REF-XXX_<inicio>_<fin>_<recurso>.md` contiene observaciones y razonamiento del tramo. Puede abordar varios recursos. Si dos análisis tienen objetivos independientes, enlaza sus fichas sin duplicar el contenido. |
| SPEC | `especificaciones/<familia>/SPEC-XXX_<nombre>.md` integra referencias y decisiones en instrucciones de producción. |
| DEC | Una entrada atómica en el [registro](02-registro-de-decisiones.md). |
| REV | Una revisión versionada y enlazada desde el [índice](00-indice-maestro.md), la SPEC y la decisión pertinente. |
| Evidencia | `evidencias/<id>/` para material propio o autorizado, con procedencia y acceso. |

Los identificadores son globales dentro de cada serie, estables y nunca se reutilizan. Conserva rutas e IDs de registros existentes. Crea las carpetas de registros cuando haya contenido real.

## Orden de lectura para Claude Code

1. Lee los documentos maestros en el orden anterior y consulta el [README del proyecto](../../README.md), el [guion](../guion.md), los [efectos](../efectos.md) y las [funciones](../funciones.md).
2. Identifica SPEC aplicables y DEC vigentes. Lee sus REF, evidencias, revisiones y rechazos.
3. Propón un plan que conecte intención, requisito, componente, estado o timeline, validación, prueba y criterio. Expón incertidumbres, alternativas y costes.
4. Eleva contradicciones a dirección antes de producir. Las restricciones funcionales, de licencia y fidelidad prevalecen. Una aprobación posterior sustituye únicamente el alcance que declara.
5. Mantén pendientes los datos desconocidos y conserva el alcance de cada preferencia. Si se autoriza un prototipo, aísla el riesgo principal y entrega evidencias y desviaciones para revisión humana.
