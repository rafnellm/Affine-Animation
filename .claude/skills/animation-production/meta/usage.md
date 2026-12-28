# Uso e instalación

## Dónde vive y dónde se carga
| Ubicación | Alcance | Cómo |
|---|---|---|
| **Repositorio del proyecto** `.claude/skills/animation-production/` | Sesiones de ese repositorio, **incluidas las sesiones en la nube** | Ya está aquí (en `rafnellm/Affine-Animation`) |
| **Personal** `~/.claude/skills/animation-production/` | Todos tus proyectos **en esa máquina** (terminal, IDE, app de escritorio). Según la documentación de Claude Code, las sesiones en la nube **no** leen `~/.claude/skills/` | `bash meta/install.sh` desde la carpeta de la Skill |
| **Tu cuenta de claude.ai** (claude.ai/customize/skills) | Sesiones en la nube y Cowork de tu cuenta, en cualquier proyecto | Sube el ZIP de la carpeta de la Skill desde esa página |
| **Otro repositorio** | Ese repositorio | Copia la carpeta a su `.claude/skills/` (y `agents/animation-reviewer.md` a su `.claude/agents/`) |

"Global" no significa sincronizado: cada ubicación es una copia distinta. Mantén una fuente canónica (recomendado: un repositorio propio para la Skill) y copia/enlaza desde ahí.

El agente revisor (`agents/animation-reviewer.md`) se carga desde `.claude/agents/` del proyecto o `~/.claude/agents/`; `install.sh` lo enlaza.

## Invocación
- **Automática**: Claude la carga cuando la petición encaja con su descripción ("haz un trailer", "esta escena se ve plana", "revisa este render"…).
- **Explícita**: `/animation-production [tarea | fase | ruta]`.

## Ejemplos
```
/animation-production audita el storyboard de docs/storyboard/fase-03 y prioriza problemas
/animation-production spot de 15 s para lanzar la app de notas X, 9:16, sin assets
/animation-production la secuencia P03–P08 se ve plana: diagnóstico y propuesta de cámara
/animation-production revisa out/trailer_v3.mp4 contra el storyboard
/animation-production microinteracción del botón Guardar (pulsar → guardado)
/animation-production motion blueprint del plano P05 a partir de su spec
/animation-production estructura de proyecto Remotion para una película de 60 s con 19 planos
```
Sin barra: "Haz el animatic de la película con audio provisional", "¿Qué fases necesitamos para un explainer de 45 s?".

## Qué esperar
- Tareas XS: código + una hoja de contactos inspeccionada, sin documentos.
- Tareas M/L: diagnóstico → propuesta → entregables por fase con revisión crítica y hallazgos priorizados.
- Siempre: qué se inspeccionó (rutas), qué no pudo verificarse.
