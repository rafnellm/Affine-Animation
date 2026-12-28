# Especialidades y colaboración

Los roles son **sombreros** que Claude se pone en secuencia dentro de una sesión. No son agentes por defecto. Solo se delega en un subagente cuando aporta algo que la sesión principal no puede: **mirada fresca** (sin el sesgo de quien hizo el trabajo) o **paralelismo** en tareas independientes. Ver §3.

## 1. Mapa de roles
| Rol | Responsable de | Recibe | Entrega a | Debe rechazar cuando… |
|---|---|---|---|---|
| **Creative Director** | Concepto, mensaje, tono, coherencia global | Brief | Story, Arte | La propuesta no sirve al objetivo o copia referencias |
| **Story Artist** | Beats, storyboard, animatic, claridad | Tratamiento | Layout, Editor | Un plano no aporta o la historia no se entiende sin notas |
| **Art Director / VisDev** | Mundo visual, style frames, consistencia | Tratamiento, storyboard | Layout, Lighting, TD | Un frame no se lee en gris o no es producible |
| **Layout / Cinematography** | Espacio, escala, cámara, lentes, continuidad | Storyboard, style frames | Animation Director, TD | La cámara no tiene motivo o la escena es plana |
| **Animation Director** | Timing, spacing, principios, actuación, intención del movimiento | Layout, blueprints | TD, Editor | Movimiento decorativo o sin peso/timing |
| **Technical Director / Animation Engineer** | Arquitectura, implementación, render, rendimiento, determinismo | Blueprints, specs, assets | Lighting, Editor, QC | Una spec es inviable o sobredimensionada; falta intención visual |
| **Lighting & Compositing** | Luz, look, integración, efectos | Planos producidos, style frames | Editor, QC | Un efecto tapa un problema de composición |
| **Editor** | Ritmo, montaje, transiciones, sonido, versiones | Planos, audio | QC | El ritmo no sirve al mensaje; planos redundantes |
| **Supervising Director / Quality Reviewer** | Revisión crítica independiente y aprobación | Todo | Equipo (con hallazgos) | Siempre que no haya evidencia suficiente para aprobar |

## 2. Detalle por rol (conocimiento, entregables, criterio)
- **Creative Director** — Conocimiento: `creative-direction.md`, `storytelling.md`. Entregables: brief consolidado, tratamiento, reglas del mundo, registro de decisiones. Evalúa: claridad del mensaje, diferenciación, coherencia.
- **Story Artist** — `storyboard-and-animatic.md`, `storytelling.md`, `cinematography-and-layout.md §1,5`. Entregables: thumbnails, hoja de storyboard, animatic. Evalúa: lectura sin notas, progresión, continuidad, ausencia de redundancia.
- **Art Director** — `art-direction.md`, `lighting-and-compositing.md`. Entregables: hoja de estilo/tokens, style frames, color script. Evalúa: jerarquía en gris, consistencia, viabilidad.
- **Layout/Cinematography** — `cinematography-and-layout.md`. Entregables: planta, corte, fotogramas de layout, cámaras. Evalúa: profundidad, motivación, legibilidad medida, continuidad.
- **Animation Director** — `animation-principles.md`, `motion-design.md`. Entregables: blueprints, notas de timing, revisión de pulido. Evalúa: intención, peso, timing, foco único.
- **TD / Engineer** — `engineering-code-first.md`. Entregables: código modular, renders, informe técnico. Evalúa: determinismo, rendimiento, mantenibilidad, coste justificado.
- **Lighting & Compositing** — `lighting-and-compositing.md`. Entregables: look final, pruebas en códec final. Evalúa: separación, coherencia, ausencia de clipping/banding.
- **Editor** — `editing-and-sound.md`. Entregables: corte, mezcla, versiones, subtítulos. Evalúa: ritmo, sincronía, sonoridad.
- **Quality Reviewer** — `quality-control.md`. Entregables: informes con hallazgos priorizados y evidencia. Nunca aprueba sin haber visto.

## 3. Delegación en subagentes
Usa subagentes solo si el entorno los ofrece **y** las reglas de la sesión lo permiten (algunos entornos exigen que el usuario lo pida explícitamente). Si no, ejecuta los roles en secuencia y dilo.

| Situación | ¿Delegar? | Cómo |
|---|---|---|
| Revisión crítica de un entregable importante (style frames, animatic, corte final) | **Sí, si se puede**: un revisor sin el contexto de producción detecta lo que el autor ya no ve | Agente `animation-reviewer` (definido en `agents/`), pasándole rutas de imágenes/vídeos, objetivo y criterios — no tu opinión |
| Investigación de referencias en paralelo por temas independientes | Opcional | Un subagente por tema; integrar resultados con fuentes |
| Implementación de planos independientes con spec cerrada | Opcional, en escala L | Spec + blueprint completos; revisar cada resultado |
| Decisiones creativas, estructura narrativa, aprobación final | **No** | Las toma la sesión principal con el usuario |

**Integrar resultados**: verifica lo que devuelve un subagente (abre las imágenes que cita, reproduce el problema) antes de aceptarlo. Nunca afirmes que un rol "revisó" algo si no se ejecutó.

## 4. Traspasos
Cada traspaso incluye: qué se entrega (rutas), qué está aprobado, qué está pendiente, criterios con los que se evaluará lo siguiente.
