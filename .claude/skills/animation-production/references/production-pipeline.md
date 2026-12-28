# Pipeline de producción adaptable

## 1. Seleccionar fases por alcance [S]
No todas las tareas recorren las 12 fases. Clasifica primero:

| Escala | Ejemplos | Fases | Entregables mínimos |
|---|---|---|---|
| **XS — micro** | Una microinteracción de UI, un loop de icono, ajustar un easing | 1 (en una frase) · 8 · 9 · 12 (técnico + visual rápido) | Código + 1 hoja de contactos o GIF/MP4 inspeccionado |
| **S — pieza corta simple** | Lower third, transición de marca, anuncio de 6–15 s con assets dados | 1 · 2 (ligera) · 4 (thumbnails) · 8 · 9 · 11 · 12 | Brief de 5 líneas, thumbnails, render, informe QC breve |
| **M — pieza con narrativa** | Spot 15–30 s, explainer corto, demo de producto | 1–4 · 5 (1–3 style frames) · 6 (animatic simple) · 8–12 | Brief, tratamiento corto, storyboard, style frames, animatic, render, QC |
| **L — película** | Trailer de lanzamiento 45–120 s, corto con personaje, serie | 1–12 completas, con blueprints y layout | Todo, con registro de decisiones y revisiones por fase |

Factores que suben la escala: riesgo (cliente, lanzamiento público), novedad técnica (3D, personaje), número de planos, coordinación con terceros. Factores que la bajan: assets y dirección ya aprobados, pieza interna, iteración sobre algo existente.

**Regla**: si una fase no reduce riesgo para esta tarea, se omite y se dice en una línea por qué.

## 2. Las fases
Cada fase: **Objetivo · Entrada · Decisiones · Entregables · Aprobación · Errores · Avanzar/volver**.

### Fase 1 — Intake y análisis
- **Objetivo**: entender el problema y los límites.
- **Entrada**: brief, assets, marca, plazos, ejemplos.
- **Decisiones**: objetivo, audiencia, mensaje, formato, duración, escala del pipeline, criterios de éxito.
- **Entregables**: `templates/production-brief.md` completado; lista de preguntas abiertas que **bloquean** (solo esas).
- **Aprobación**: objetivo/mensaje/criterio escritos sin contradicciones.
- **Errores**: empezar a producir con objetivo ambiguo; preguntar lo que se puede decidir con un valor por defecto razonable.
- **Avanzar** cuando no quedan bloqueos. **Volver** si en fases posteriores aparece un conflicto con el objetivo.

### Fase 2 — Creative development
- **Objetivo**: concepto y dirección.
- **Decisiones**: concepto, tono, propuesta visual, referencias (aprender/no copiar).
- **Entregables**: 1–3 direcciones; tratamiento (`templates/creative-treatment.md`).
- **Aprobación**: una dirección elegida y registrada en `decision-log`.
- **Errores**: técnica antes que idea; copiar referencias.

### Fase 3 — Narrative development
- **Objetivo**: estructura y beats.
- **Entregables**: beat sheet con duraciones, texto/guion, gráfico de intensidad.
- **Aprobación**: cada beat responde "qué cambia"; suma de duraciones = objetivo.
- **Volver** a fase 2 si la estructura no sirve al concepto.

### Fase 4 — Storyboarding
- **Objetivo**: planos, composición, acción, cámara, transiciones.
- **Entregables**: thumbnails → hoja de storyboard (`templates/storyboard.md`); especificaciones de plano para los complejos (`templates/shot-specification.md`).
- **Aprobación**: lista de revisión de `storyboard-and-animatic.md §3` sin fallos críticos.
- **Errores**: acabado prematuro (alta fidelidad antes de validar staging); planos redundantes; cámara sin motivo.

### Fase 5 — Visual development
- **Objetivo**: look.
- **Entregables**: moodboard comentado, hoja de estilo/tokens, style frames, color script si aplica.
- **Aprobación**: `templates/style-frame-review.md` sin fallos críticos; viabilidad técnica confirmada.
- **Puede ir en paralelo** con 4 cuando el estilo condiciona la composición.

### Fase 6 — Animatic
- **Objetivo**: validar ritmo, duración, claridad y continuidad antes de producir.
- **Entregables**: animatic con audio provisional (Remotion con paneles o vídeo montado) + `templates/animatic-review.md`.
- **Aprobación**: se entiende sin explicación; duración correcta; atención sostenida.
- **Volver** a 3 o 4 según dónde esté el problema. Es la fase más barata para cambiar estructura.

### Fase 7 — Layout y blocking
- **Objetivo**: espacio, escala, cámara y tiempos reales con proxies.
- **Entregables**: planta, corte, fotogramas de layout desde la cámara real; blueprints (`templates/motion-blueprint.md`); escena bloqueada (poses/posiciones clave, sin pulido).
- **Aprobación**: profundidad y legibilidad medidas; continuidad entre planos.
- **Errores**: pulir antes de bloquear; cámaras imposibles para la técnica elegida.

### Fase 8 — Shot production
- **Objetivo**: producir los planos según spec y blueprint.
- **Entregables**: planos renderizables por separado; hojas de contactos por plano.
- **Aprobación**: QC técnico pasa; el plano cumple su intención (`templates/production-review.md`).
- **Regla**: no programar un plano cuya intención visual no esté clara → volver a 4/7.

### Fase 9 — Animation polish
- **Objetivo**: timing, spacing, easing, anticipación, impactos, overlap, asentamientos.
- **Entregables**: versión pulida + nota de cambios con evidencia (fotogramas antes/después).
- **Errores**: pulir un plano que se va a cortar; añadir movimiento en lugar de mejorar el existente.

### Fase 10 — Lighting, compositing y sound
- **Objetivo**: acabado visual integrado y diseño sonoro.
- **Entregables**: planos con look final; pistas de audio con marcadores; mezcla.
- **Aprobación**: coherencia entre planos (comparación lado a lado), sincronía de golpes, sonoridad medida.

### Fase 11 — Editorial
- **Objetivo**: ensamblar, ajustar ritmo, transiciones y estructura final.
- **Entregables**: corte final en la línea de tiempo (`timeline.ts`), versiones por formato.
- **Aprobación**: revisión narrativa completa con la película entera.

### Fase 12 — Quality control y delivery
- **Objetivo**: inspección artística y técnica completa; entrega.
- **Entregables**: `templates/final-quality-report.md`, archivos finales verificados (`scripts/probe.sh`, `qc-scan.sh`, hojas de contactos).
- **Aprobación**: sin hallazgos críticos ni altos abiertos; lo no verificable, declarado.

## 3. Puertas de revisión [S]
Después de 1, 3, 4, 5, 6, 7, 9 y 12 (en escala L), aplica el ciclo de crítica (`quality-control.md`). En escalas menores, al menos tras el storyboard/thumbnails y tras el render.

## 4. Registro
Toda decisión aprobada → `templates/decision-log.md` del proyecto (no de la Skill). Los aprendizajes generales → se proponen como mejora de la Skill.

**Fuente de verdad** [S, aprendido en el primer caso real]: cuando un proyecto acumula versiones (narrativa v2…v5, varios storyboards), mantén un índice con el documento vigente por área y marca los superados. Revisa coherencia interna (duraciones, nombres) en cada puerta de revisión.
