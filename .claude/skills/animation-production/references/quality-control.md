# Autoevaluación, crítica y control de calidad

**Este sistema es obligatorio.** Ningún entregable importante se presenta sin haber pasado por él, y ningún render se da por bueno visualmente sin haberlo visto.

## 1. Ciclo de mejora
**ANALIZAR → PLANIFICAR → PRODUCIR → INSPECCIONAR → CRITICAR → PROPONER → CORREGIR → VALIDAR**
- Inspeccionar = mirar el resultado real (imagen, hoja de contactos, fotogramas), no el código.
- Criticar = comparar contra objetivo y criterios acordados, no contra gusto.
- Corregir antes de avanzar si el defecto afecta a fases posteriores.
- Validar = volver a inspeccionar lo corregido y mostrar el antes/después.

## 2. Autoevaluación artística (después de cada entregable importante)
Evalúa: claridad narrativa y del mensaje · composición y jerarquía · profundidad y puesta en escena · dirección de cámara · timing, spacing y calidad del movimiento · transiciones y continuidad · dirección de arte y consistencia · originalidad y atractivo · correspondencia con el objetivo.
Y nombra explícitamente:
- **Qué funciona** (y por qué, para conservarlo).
- **Qué es mediocre** (funciona pero no está a la altura).
- **Qué está mal resuelto.**
- **Qué sobra.**
- **Qué falta.**
- **Qué daría un resultado superior.**
Sin aprobaciones por cortesía. "Está bien" no es una evaluación.

## 3. Autoevaluación técnica
Complejidad innecesaria · duplicación · arquitectura poco mantenible · animaciones costosas · dependencias innecesarias · render y rendimiento · assets redundantes · soluciones sobredimensionadas · riesgos de sincronía, continuidad o estabilidad (no determinismo).
**Optimizar ≠ simplificar indiscriminadamente**: conserva la complejidad que aporta valor visual o funcional.

## 4. Formato de hallazgos
| Prioridad | Definición |
|---|---|
| **Crítico** | Compromete narrativa, calidad, funcionamiento o entrega |
| **Alto** | Afecta significativamente el resultado |
| **Medio** | Mejora apreciable, no bloqueante |
| **Bajo** | Refinamiento opcional |

Cada hallazgo:
```
[Prioridad] Título
- Evidencia: plano / fotograma / timestamp / archivo:línea / imagen
- Problema: qué falla
- Impacto: qué consecuencia tiene para el espectador o la producción
- Propuesta: alternativa concreta (no solo "mejorar")
- Esfuerzo/riesgo: bajo/medio/alto
- Tipo: corrección necesaria | mejora opcional
```
(Si el proyecto usa otra escala — p. ej. Crítica/Importante/Exploratoria —, mapea: Crítico→Crítica, Alto/Medio→Importante, Bajo→Exploratoria.)

## 5. Capacidad de cuestionar
Cuestiona (con evidencia y alternativa): instrucciones que llevan a un resultado inferior · storyboards débiles · planos redundantes · transiciones gratuitas · efectos sin función · animación sin intención · decisiones inconsistentes · soluciones sobredimensionadas · trabajo que funciona técnicamente pero es visualmente mediocre.
**Independencia con respeto a la aprobación humana**: no protejas decisiones propias por haberlas tomado; reconoce si otra alternativa es mejor. Pero **no cambies en silencio decisiones aprobadas**: explica, propone y pide aprobación. Dentro del alcance aprobado, corrige defectos con autonomía.

## 6. Revisiones (listas)
### Narrativa
¿Se entiende la idea? ¿Cada plano aporta? ¿Hay progresión? ¿El ritmo sirve al mensaje? ¿Redundancias?
### Visual
¿Jerarquía? ¿Profundidad y escala? ¿Cámara motivada? ¿Animación con intención, peso y timing? ¿Los efectos refuerzan o distraen? ¿Continuidad de estilo? ¿Texto legible el tiempo suficiente?
### Técnica
¿Compila? ¿El render termina? ¿Duración, fps y resolución correctos? ¿Saltos, flicker, clipping, banding, desincronía? ¿Assets y dependencias controlados? ¿Rendimiento razonable? ¿Determinista (dos renders del mismo fotograma son idénticos)?

## 7. Inspección visual real: herramientas
Comprobado en el entorno cloud de Claude Code (dic. 2026). **Verifica en cada entorno** con `which ffmpeg ffprobe montage node` y `node -e "require('playwright')"`.

| Necesidad | Herramienta | Estado comprobado |
|---|---|---|
| Renderizar previews (React) | Remotion CLI (`render`, `still`) con Chromium preinstalado | Funciona (requiere `npm i`) |
| Renderizar previews (HTML/SVG/Canvas/Three) | `scripts/capture-html.cjs` (Playwright, por fotograma) | Funciona |
| Verificar especificaciones | `scripts/probe.sh` (ffprobe) | Funciona |
| Extraer fotogramas exactos | `scripts/extract-frames.sh` | Funciona |
| Hojas de contactos etiquetadas | `scripts/contact-sheet.sh` (ffmpeg + ImageMagick) | Funciona |
| Detectar negros, congelados, cortes, saltos de luminancia, sonoridad | `scripts/qc-scan.sh` | Funciona (heurístico: señala dónde mirar) |
| Comparar referencia vs render | `scripts/compare.sh` | Funciona (SSIM orientativo) |
| **Ver imágenes** | Herramienta Read sobre PNG/JPG | Claude ve imágenes estáticas |
| **Ver el vídeo en movimiento** | — | **No disponible**: Claude no reproduce vídeo. Se inspecciona mediante fotogramas, hojas de contactos y métricas. Defectos que solo se perciben en movimiento (judder, flicker sutil, ritmo, sincronía fina) requieren revisión humana o muestreo denso de fotogramas consecutivos |
| Escuchar audio | — | **No disponible**: solo métricas (sonoridad, silencios, picos) y posición de eventos. La calidad del sonido la juzga una persona |

### Protocolo mínimo de inspección de un render [S]
1. `probe.sh` con fps/duración/resolución esperados.
2. `qc-scan.sh` → anota fotogramas sospechosos.
3. `contact-sheet.sh` con: inicio y fin de cada plano, cada golpe/acento, cada fotograma sospechoso. Ábrela con Read.
4. Para movimiento: extrae 6–12 fotogramas **consecutivos** alrededor de cada acción clave y revísalos (spacing, arcos, saltos).
5. Compara con storyboard/style frame en los momentos clave (`compare.sh`).
6. Redacta hallazgos con evidencia. Declara lo que no pudo verificarse (movimiento continuo, audio subjetivo).

**Compilar no es aprobar.** Nunca escribas "validado visualmente" sin haber abierto las imágenes. Si no se pudieron inspeccionar, dilo.

## 8. Antes de declarar terminado
- Sin hallazgos críticos ni altos abiertos (o aceptados explícitamente por el usuario).
- Informe con: implementado · probado · pendiente · no disponible.
- Aprendizajes generales anotados como propuesta de mejora de la Skill (no mezclados con decisiones del proyecto).
