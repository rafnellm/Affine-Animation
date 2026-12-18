# Plan de trabajo · AFFiNE "From Noise to Flow"

Estado a 18-dic-2026. Este archivo reúne todo lo pendiente del proyecto en un solo sitio. Indica quién desbloquea cada tarea y en qué orden conviene hacerlas. No cambia [proceso.md](../proceso.md) ni los registros de decisiones; cuando algo se apruebe, se registra allí.

## Dónde estamos

| # | Fase ([proceso.md](../proceso.md)) | Estado real | Qué falta |
|---|---|---|---|
| 1–4 | Estrategia, funciones, investigación | Hecho | — |
| 2 | Guion | En revisión | Decisiones P1 de [discrepancias](../validacion-funcional/discrepancias-guion.md) |
| 4b | Efectos | En revisión | Conflictos con V4, registrados en el [esquema consolidado](../storyboard/v4/esquema-consolidado.md) |
| 5 | Validación de UI | Código y laboratorio hechos | Capturas **A1–A5** en la app publicada |
| — | Marco referencial (REF/SPEC) | Selecciones aprobadas | Tratamientos EN DISCUSIÓN (DEC-002…011) |
| — | Contexto audiovisual (CTX-001/002) | Extracción hecha | Contraste con el storyboard: [ctx-a-storyboard.md](ctx-a-storyboard.md) |
| — | Storyboard V4 completo y simple | Listo para revisión | 15 decisiones D-SB |
| 6 | Prueba del despliegue 11–20 s | Bloqueada | Aprobación del storyboard y A1 |
| 7–10 | Animación, cortes, música, publicación | Bloqueadas | Fase 6 |

## Ruta crítica

```
Decisiones de dirección ──┐
                          ├──► Guion aprobado ──► Fase 6 (prueba del despliegue) ──► Fase 7 (animatic → trailer)
Capturas A1–A5 + Launch ──┘
```

Hay dos cosas que bloquean todo lo demás, y ninguna la puede hacer este entorno:

1. **Las decisiones de dirección** (bloque A).
2. **Las grabaciones en la app real con cuentas** (bloque B). Este entorno no tiene acceso a affine.pro ni a AFFiNE Cloud.

## A · Decisiones de dirección (Rafnell y Martín)

Por orden de impacto en el montaje:

| Prioridad | ID | Pregunta | Recomendación | Fuente |
|---|---|---|---|---|
| 1 | Arquitectura | ¿Aprobamos 9 escenas y 29 viñetas como base del animatic? | Sí | [decision-log](../storyboard/v4/decision-log.md) |
| 1 | D-SB-15 | ¿Escena 07 con IA o la variante B (mapa manual)? | Decidir tras A2; preparar las dos | ídem |
| 1 | D-SB-02 | ¿La UI real aparece en 9,2 s o antes? | Medir en el animatic | ídem |
| 1 | D-SB-07 | ¿SPEC-012 en el puente 02–03 o en la escena 07? | Puente 02–03 | ídem |
| 2 | D-SB-05 / D-SB-06 | Copy final de 8 palabras · "Turn ideas into action." en 1 s | Excepción para P29 · adelantar a 39,5 s | ídem |
| 2 | D-SB-09 | Personaje "Folio" o "Nodo" | Folio | ídem |
| 2 | D-SB-03 / D-SB-14 | Nombres de cursores (Ava, Leo, Kai) y copys candidatos | Aprobar o sustituir | ídem |
| 2 | P1 guion | Despliegue y puente mapa → Kanban | Ver informe | [discrepancias](../validacion-funcional/discrepancias-guion.md#5-recomendaciones-priorizadas) |
| 3 | D-SB-01, 04, 08, 10, 11, 12 | Apertura física, acento, 3D, puntos, vidrio, disclaimer | Ver log | [decision-log](../storyboard/v4/decision-log.md) |
| 3 | DEC-006 | Tema claro u oscuro | Claro (baseline) | [registro](../marco-de-referencias/02-registro-de-decisiones.md) |
| 3 | CTX | ¿Qué recursos de CTX-001/002 pasan a prueba? | Los 6 marcados en el cruce | [ctx-a-storyboard.md](ctx-a-storyboard.md) |

## B · Grabaciones en la app real (equipo, en su equipo)

Guía paso a paso con contenido, cuentas y nombres de archivo: [guia-capturas.md](guia-capturas.md).

- **A2 (IA):** bloquea la escena 07 entera. Seguir el [protocolo de IA](../validacion-funcional/protocolo-validacion-affine-ai.md).
- **A1, A3, A4, A5:** cierran el chrome de la app, la colaboración, el arrastre de Kanban y el conector.
- **D-SB-13:** regrabar con el proyecto Launch v2.0, no con el contenido de laboratorio.
- **Logo oficial de AFFiNE:** conseguir el asset y revisar si se puede usar en un concepto independiente.

## C · Trabajo que se puede adelantar sin aprobación

| Tarea | Estado |
|---|---|
| Plan de trabajo consolidado (este archivo) | Hecho |
| Guía de capturas A1–A5 con el contenido Launch v2.0 | Hecho → [guia-capturas.md](guia-capturas.md) |
| Cruce CTX-001/002 → viñetas del storyboard | Hecho → [ctx-a-storyboard.md](ctx-a-storyboard.md) |
| Paquete para Codex (storyboard + plan) | Hecho, fuera del repo |
| Tras recibir A1–A5: actualizar matriz, evidencias, storyboard y QA | Espera a B |
| Tras las decisiones: registrar los DEC y ajustar beat sheet y storyboard | Espera a A |

## D · Después de aprobar (no se empieza sin luz verde)

1. **Fase 6.** Prueba del despliegue (P12–P15, 11–20 s) en 16:9 y 9:16, con la UI real grabada y la transición editorial.
2. **Animatic de 45 s.** Incluye A/B de D-SB-01, D-SB-02 y D-SB-08, y prueba sin sonido.
3. **Fases 7–10.** Trailer, cortes de 15 s, versión ES, música y publicación.

## Reglas que siguen vigentes

- Concepto independiente, sin afiliación con AFFiNE.
- No se modifica el guion maestro sin aprobación.
- No se escribe en GitHub, Linear ni AFFiNE desde este entorno. Codex publica.
- No se exhibe la IA como ejecutada sin A2.
- No se copia branding, metraje ni UI de terceros (CTX y REF).
