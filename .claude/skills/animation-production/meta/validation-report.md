# Informe de validación

**Fecha:** 28-dic-2026 · **Entorno:** Claude Code 2.1.358 en la nube, 4 CPU, sin GPU, Node 22, ffmpeg, ImageMagick, Playwright + Chromium.
**Método:** los escenarios 3, 5, 6 y 8 se **ejecutaron** (render real + inspección de fotogramas). Los 1, 2, 4 y 7 se recorrieron **en mesa**: se aplicaron las reglas y referencias y se comprobó qué producía la Skill. **Sesgo declarado**: el mismo modelo escribió y validó la Skill. Conviene repetir los escenarios en una sesión nueva y con revisión humana.

## Comprobaciones de instalación
| Prueba | Resultado |
|---|---|
| Frontmatter YAML válido; `description` + `when_to_use` = 865 caracteres (límite 1.536) | ✓ |
| `SKILL.md` = 75 líneas (recomendado < 500) | ✓ |
| Claude Code detecta la Skill (personal y de proyecto) y la lista para invocación | ✓ (apareció en el listado de la sesión al instalarla) |
| Scripts ejecutables y probados (`probe`, `qc-scan`, `contact-sheet`, `extract-frames`, `compare`, `capture-html`) | ✓ |

## Escenarios
| # | Escenario | Modo | Escala elegida | Resultado | Fallos encontrados → corrección |
|---|---|---|---|---|---|
| 1 | Anuncio motion de 15 s para una marca | Mesa | S (M si no hay assets ni concepto) | Brief de 5 líneas, estructura "gancho → una idea → marca" (`storytelling.md §3`), thumbnails, sin animatic ni color script. Correcto: no sobrecarga | Ninguno |
| 2 | Película de lanzamiento SaaS | Mesa + caso real (AFFiNE) | L | 12 fases, puertas de revisión, blueprints. El diagnóstico de AFFiNE (en su repositorio) aplicó la Skill y encontró incoherencias reales de duración y fuente de verdad | Ninguno en la Skill |
| 3 | Secuencia con profundidad, cámara y capas | Mesa sobre un caso existente (P03–P08 "La constelación" de AFFiNE) | L (subsecuencia) | Las listas de `cinematography-and-layout.md §2,6` reproducen el diagnóstico de planitud y exigen planta, corte y medidas de legibilidad, como los entregables ya hechos | Se añadió la medida de legibilidad (≥ 40 % ancho, < 20°) como punto de partida [S] |
| 4 | Escena 2D con personaje | Mesa | M | Aplica los 12 principios completos y **declara la limitación** (sin DCC; rig SVG posible solo para personajes simples) | **Vacío detectado**: falta método de actuación y de rig en código → registrado en `coverage.md` como pendiente de prioridad alta |
| 5 | Secuencia 3D que justifique Three.js | **Ejecutado** | M | Remotion + `@remotion/three` renderizó 90 fotogramas en ~8 s con `--gl=swangle` | **Fallo real**: el render terminó "bien", pero la hoja de contactos mostró que **la cámara no se movía** (el prop `camera` de R3F solo se aplica al crear la escena). Se corrigió actualizando la cámara por fotograma y se documentó la trampa en `engineering-code-first.md §4`. Además, `probe.sh` avisó del `yuvj420p` → se añadió `--pixel-format=yuv420p` a la guía. Evidencia: `validation/escenario5-*` |
| 6 | UI motion pequeño | **Ejecutado** | XS | Pipeline mínimo: intención en una frase, código, 8 fotogramas consecutivos inspeccionados. Sin documentos | **Fallo real**: el fundido cruzado "Save" → "✓ Saved" dejaba ambos textos superpuestos e ilegibles en f13–15. Se pasó a salida y entrada en secuencia. Aprendizaje general añadido a `motion-design.md §9`. Evidencia: `validation/escenario6-*` |
| 7 | Revisión de un storyboard deliberadamente débil | Mesa (abajo) | — | La lista de `storyboard-and-animatic.md §3` detectó los 7 defectos sembrados | Ninguno |
| 8 | Auditoría de una implementación funcional pero mediocre | **Ejecutado** | S | Crítica de A con hallazgos priorizados, versión B, re-render e inspección | **Fallo real en mi propia corrección**: la versión "mejorada" B1 compilaba y renderizaba, pero la hoja de contactos mostró **fondo blanco y titular invisible**. Se corrigió (B2). Después `qc-scan.sh` señaló una pausa muerta de 0,5 s (0,4–0,9 s) que se eliminó (B3). Evidencia: `validation/escenario8-*` |

### Escenario 7 · storyboard débil sembrado y resultado
Storyboard de prueba para un spot de 20 s: 8 planos, todos plano medio frontal centrado; zoom-in en cada plano; un fundido en cada transición; el plano 5 repite la información del 3; el texto del plano 6 tiene 14 palabras en 1,5 s; el logo aparece en el segundo 0; no hay problema mostrado.
| Hallazgo | Prioridad | Regla que lo detecta |
|---|---|---|
| No hay conflicto: la historia no cambia | Crítico | storytelling §1, §6 |
| Logo en el segundo 0 como "gancho" | Alto | storytelling §5 |
| Mismo encuadre en los 8 planos | Alto | storyboard §3.3 |
| Zoom-in sin motivo en cada plano | Alto | storyboard §3.4, cinematografía §3 |
| Plano 5 redundante | Medio | storyboard §3.2 |
| Fundido como única transición | Medio | storyboard §3.5, motion-design §3 |
| 14 palabras en 1,5 s (máx. ≈ 4–5) | Alto | storyboard §3.10 |
Cada hallazgo salió con una propuesta concreta (p. ej., reemplazar el zoom por un único push-in en el plano del giro y cortes en el resto).

### Escenario 8 · crítica de A (resumen)
| Prioridad | Hallazgo | Evidencia | Propuesta |
|---|---|---|---|
| Alto | Todo entra a la vez (titular, subtítulo y 3 tarjetas con la misma curva lineal de 2 s): sin jerarquía temporal | `escenario8-A-mediocre.png`, f3–f60 | Escalonar por importancia con ease-out y solapamiento |
| Alto | Rotación continua de las tarjetas sin causa (decoración), que además las hace ilegibles | f45–f72 | Eliminarla; asentamiento con overshoot leve |
| Medio | Composición centrada y simétrica, titular y subtítulo del mismo peso | Fotograma final | Alineación a la izquierda, contraste de tamaño y color |
| Medio | Ningún acento final | — | Acento en la tarjeta clave |
| Bajo | Fondo plano | — | Gradiente sutil para dar profundidad |
Resultado B3: jerarquía legible (titular → subtítulo → tarjetas → acento), sin pausas muertas, fotograma final compuesto. `escenario8-B3-final.png`.

## Lo que demostró la validación
1. **La inspección real atrapó tres fallos que compilaban y renderizaban sin errores** (escenarios 5, 6 y 8). Sin abrir los fotogramas, los tres se habrían dado por buenos. Esto justifica que la inspección sea obligatoria.
2. La selección de fases funcionó en los extremos: XS sin documentos, L con el pipeline completo.
3. Vacío principal: animación de personajes (actuación, rig en código).

## Pendiente de validación
- Repetir los 8 escenarios en una sesión nueva sin este contexto (evals de `skill-creator`).
- Medir el coste de render de un efecto 3D pesado (p. ej., la onda de vóxeles de AFFiNE) antes de comprometer el plan.
- Validar con una persona del equipo los juicios que dependen del movimiento continuo y del sonido.
