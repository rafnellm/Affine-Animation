#!/usr/bin/env bash
# Instala la Skill para TODOS los proyectos de esta máquina (ubicación personal) enlazando esta carpeta.
# Uso: bash meta/install.sh            (enlace simbólico: los cambios en el repositorio se reflejan al instante)
#      bash meta/install.sh --copy     (copia independiente)
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p ~/.claude/skills ~/.claude/agents
if [ "${1:-}" = "--copy" ]; then rm -rf ~/.claude/skills/animation-production; cp -r "$SRC" ~/.claude/skills/animation-production; cp "$SRC/agents/animation-reviewer.md" ~/.claude/agents/
else ln -sfn "$SRC" ~/.claude/skills/animation-production; ln -sf "$SRC/agents/animation-reviewer.md" ~/.claude/agents/animation-reviewer.md; fi
echo "Instalada en ~/.claude/skills/animation-production (+ agente animation-reviewer)."
