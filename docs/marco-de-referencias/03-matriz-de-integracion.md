# Matriz de integración

Los beats y rangos proceden del [guion](../guion.md) y las acciones candidatas de [funciones](../funciones.md). La prueba inicial procede del [proceso](../proceso.md). Las celdas del baseline quedan abiertas mientras dirección no confirme una asignación por escena. Indica alcance global o por escena y documenta excepciones explícitas.

| Escena/beat | Objetivo comercial/narrativo | REF | SPEC | DEC vigentes | Acciones reales de producto a verificar | Dependencias | Entregable/prueba | Estado |
|---|---|---|---|---|---|---|---|---|
| Gancho, 0–4 s | Mostrar la dispersión inicial del lanzamiento | | | | Determinar la frontera entre fragmentos editoriales e interfaz | | | Baseline |
| Documento, 4–11 s | Introducir la escritura y el trabajo en equipo | | | | Edición y cursores de colaboración en sesiones reales | Acceso a sesiones y permisos | | Baseline. Validación funcional pendiente |
| Despliegue, 11–20 s | Demostrar la continuidad al pasar a Edgeless | | | | Cambio de vista, visibilidad de notas y continuidad del contenido. Confirmar qué ocurre con bloques y tarjetas. | Versión y captura de UI | Prueba prevista en 16:9 y 9:16 | Baseline. Validación funcional pendiente |
| Pizarra, 20–29 s | Mostrar organización espacial del mismo plan | | | | Notas, formas y conectores en Edgeless | Datos de prueba | | Baseline. Validación funcional pendiente |
| IA, 29–35 s | Mostrar la organización del plan en un mapa | | | | Selección de notas, disponibilidad, generación y comportamiento del mind map | Versión, plan y acceso a IA | | Baseline. Validación funcional pendiente |
| Kanban, 35–40 s | Mostrar el paso del plan al seguimiento del lanzamiento | | | | Tabla → Kanban, cambios de estado y relación con el mapa. Verificar si la transferencia requiere una acción manual. | Datos, vista y entorno | | Baseline. Validación funcional pendiente |
| Cierre, 40–45 s | Resolver la promesa del espacio común | | | | Revisar el texto sobre open source y local-first antes de publicarlo | Verificación de claims y activos de marca | | Baseline. Validación pendiente |

## Familias candidatas de los lotes 01–03

| Familia / objetivo | REF y SPEC en el índice | Validación y prueba condicionada a autorización |
|---|---|---|
| Espacialidad y continuidad | 001–003 | Page → Edgeless con UI real e identidad persistente. Comparar composición 16:9 y 9:16. |
| Información y densidad | 001, 006, 008–009 | Justificar el significado de los elementos y distinguir gráficos editoriales de datos o acciones nativas. |
| IA, personaje y colaboración | 004–005, 009–011 | Verificar selección, procesamiento, colaboración y resultado reales. Validar el personaje como recurso editorial. |
| Física editorial | 007–008 | Probar propósito y legibilidad antes de considerar su incorporación. |

Consulta el [índice](00-indice-maestro.md), el [registro DEC](02-registro-de-decisiones.md) y la propuesta transversal del [Lote 03](lotes/lote-03/AFFINE_Marco_Referencial_Lote_03.md). El máster de 45 s y el despliegue siguen como baseline. La excepción de partículas semánticas requiere revisar alcance y tratamiento frente a la restricción de partículas decorativas. La selección del personaje no aprueba diseño ni ubicación. Las propuestas de IA y transformación de UI dependen de comprobación funcional.

## Validación funcional (30-nov-2026)

Resultado de la comprobación de las "acciones reales de producto a verificar" de la tabla anterior. Fuente: [validacion-funcional](../validacion-funcional/README.md). No cambia el estado de ninguna DEC ni SPEC; aporta la evidencia para que dirección decida.

| Escena/beat | Funcionalidad (matriz) | Estado | Hallazgo que afecta a la escena | SPEC cuyo texto depende de esta validación |
|---|---|---|---|---|
| Gancho, 0–4 s | — (metáfora editorial) | No aplica | La "atracción" de fragmentos no es una función del producto | SPEC-008 (ubicación aún por decidir) |
| Documento, 4–11 s | [F8 Colaboración](../validacion-funcional/matriz-validacion-funcional.md#f8--colaboración-representable) | Verificado (motor) · app por código | Edición simultánea y cursor remoto reales; nombre en cursor en la app; Free admite 3 miembros | SPEC-005 |
| Despliegue, 11–20 s | [F1](../validacion-funcional/matriz-validacion-funcional.md#f1--transición-page--edgeless), [F2](../validacion-funcional/matriz-validacion-funcional.md#f2--persistencia-del-contenido-entre-representaciones) | Verificado | Mismo documento como **una** nota; sin animación nativa; división en tarjetas solo con Slicer experimental | SPEC-002, SPEC-003 |
| Pizarra, 20–29 s | [F3](../validacion-funcional/matriz-validacion-funcional.md#f3--creación-organización-y-conexión-de-notas-en-el-lienzo), [F4](../validacion-funcional/matriz-validacion-funcional.md#f4--construcción-de-mapas-mentales-sin-ia) | Verificado | Notas, conectores, formas y mapa nativo reales; elementos de lienzo en `<canvas>` | SPEC-005, SPEC-009 (construcción manual real del mapa como alternativa) |
| IA, 29–35 s | [F5](../validacion-funcional/matriz-validacion-funcional.md#f5--generación-y-organización-de-información-con-affine-ai), [F6](../validacion-funcional/matriz-validacion-funcional.md#f6--interacción-del-usuario-con-la-ia) | Parcialmente verificado | "Ask AI" → "Brainstorm ideas with mind map" → "Insert below"; requiere AFFiNE Cloud; pendiente del [protocolo](../validacion-funcional/protocolo-validacion-affine-ai.md) | SPEC-004, SPEC-009, SPEC-010, SPEC-011 (personaje: editorial) |
| Kanban, 35–40 s | [F7](../validacion-funcional/matriz-validacion-funcional.md#f7--bases-de-datos-tablas-y-vistas-kanban) | Verificado | No existe mapa → tabla; puente real "Create Table"; Kanban crea Status Todo / In Progress / Done | — |
| Cierre, 40–45 s | — | Ver [discrepancias §4](../validacion-funcional/discrepancias-guion.md#4-afirmaciones-de-texto-que-conviene-corregir-antes-de-aprobar) | "Open source": el backend tiene licencia Enterprise Edition | — |

## Lote 04 — Propuesta de integración de REF-012

[REF-012](referencias/atelier-cologne/REF-012_semantic-sculptural-transformation.md) · [SPEC-012 y relaciones con las once SPEC vigentes](especificaciones/lote-04/SPEC-012_semantic-sculptural-transformation.md) · [DEC-011](02-registro-de-decisiones.md#dec-011) · [Lote 04](lotes/lote-04/README.md). Selección de referencia aprobada. Tratamiento y ubicación pendientes. Las opciones corresponden al [Master Script V4 citado en el adjunto](lotes/lote-04/AFFINE_REF-012_Atelier_Cologne_FutureDeluxe.md#5-integración-con-master-script-v4-propuesta-no-aprobación) y deben contrastarse con el guion vigente antes de asignar un beat.

| Ubicación candidata | Aporte y condiciones |
|---|---|
| Breaking Boundaries → Enter AFFiNE | Puente de fragmentación a estructura. La representación es editorial y conserva la identidad de las unidades. |
| The Infinite Unfold | Luz, planos y profundidad en el despliegue. La [validación funcional](../validacion-funcional/matriz-validacion-funcional.md) gobierna el comportamiento de Page → Edgeless. |
| Intelligence | Opción recomendada para explorar. El interludio debe dejar tiempo para la acción y el resultado reales. F5/F6 siguen parcialmente verificados. Un mapa manual verificado es alternativa si la IA no se confirma. |
| The Flow o pieza complementaria | Motivo mínimo sujeto a legibilidad, duración y aprobación. |

La excepción para un plano 3D localizado sigue pendiente. Se propone comparar 2.5D con 3D de igual duración antes de decidir.
