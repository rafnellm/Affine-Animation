# Diagnóstico inicial de AFFiNE con la Skill `animation-production`

**Fecha:** 28-dic-2026 · **Escala:** L (película de 60 s, 19 planos) · **Fase real:** final de la fase 03 (storyboard en bocetos), con la fase 04 (styleframes) por empezar.
Este documento **no modifica** ninguna decisión aprobada. Solo señala problemas y propone; lo que toca algo aprobado queda pendiente de aprobación.

## 1. Estado real
| Área | Estado | Fuente |
|---|---|---|
| Narrativa | Apertura congelada; funciones base, CTA y frase aprobados | `direccion-cinematografica/fase-02/narrativa-v5.md` |
| Ritmo | Aprobado ("golpe y respiración") | `fase-02/ritmo-y-estructura.md` |
| Dirección visual | Propuesta aceptada como boceto (D38–D43) | `fase-02/direccion-visual.md` |
| Competencia / UIs reales | D44 decidido; **faltan las capturas** | `fase-02/competencia.md` |
| Storyboard | v3 en bocetos (19 planos) **pendiente de aprobar**; P03–P08 replanteado como "La constelación", pendiente de validar con dos ajustes | `storyboard/fase-03/` |
| Animatic | No existe (por decisión del equipo hasta nueva orden) | — |
| Código de producción | No existe (no hay proyecto Remotion) | — |
| Sonido | Sin dirección ni pista provisional | — |

**Lo que funciona y hay que conservar:** el registro de decisiones; la apertura con un mecanismo claro (las letras vivas y el caos de las apps); el ritmo como sistema explícito; la planificación de "La constelación" con planta, corte y legibilidad medida; la disciplina de bocetos antes del acabado.

## 2. Hallazgos priorizados
| # | Prioridad | Hallazgo | Evidencia | Impacto | Propuesta | Esfuerzo |
|---|---|---|---|---|---|---|
| H1 | **Crítico** | El timing de 60 s nunca se ha validado en el tiempo. Las funciones tienen 5 s cada una con la fórmula golpe 0,6 s → plano continuo → gesto → corte, y hay textos en pantalla cuyo tiempo de lectura no se ha medido | No existe animatic | Producir planos con duraciones que luego no funcionan es el error más caro de la película | Animatic de 60 s en Remotion con los bocetos v3 + constelación y pista provisional a ~120 BPM. **Requiere autorización** (hoy está en pausa por decisión del equipo) | Medio |
| H2 | **Crítico** | El pipeline D3 (editor real de AFFiNE controlado por código dentro de Remotion) no tiene ninguna prueba técnica | Ningún prototipo en el repositorio | Si no es viable o resulta inestable, P11–P17 cambian de técnica | Prueba de 1 función (Page ↔ Edgeless, 5 s): render determinista, tiempo por fotograma, nitidez de la UI. **Requiere autorización** | Medio |
| H3 | Alto | La fuente de verdad está dispersa: narrativas v2–v5 + consolidada; storyboards v4, v4-simple y fase-03 (v1/v2/v3/constelación) | `fase-02/`, `storyboard/` | Riesgo de producir desde una versión superada | Un índice `docs/FUENTE-DE-VERDAD.md` con el documento vigente por área y los superados (sin tocar su contenido) | Bajo |
| H4 | Alto | Incoherencia de duración del CTA dentro de `narrativa-v5.md`: la tabla §2 dice 47–60 s; §2.3 (aprobado) dice 52–60 s | `narrativa-v5.md` líneas 36 y 89 | Confusión en storyboard y montaje | Corregir la tabla a 52–60 s (no cambia ninguna decisión, solo la alinea). **Pide aprobación** por estar la narrativa congelada | Bajo |
| H5 | Alto | El README dice "Trailer principal 45 s" y remite a documentos anteriores (`guion.md`, `funciones.md`) | `README.md` | Quien llegue al repositorio entiende otra película | Actualizar el README a 60 s y enlazar el índice de H3 | Bajo |
| H6 | Alto | Faltan las capturas de Notion, Miro, Jira/Linear y Slack (D44). Mostrar UIs reales de terceros conlleva riesgo legal | `competencia.md §4` | Bloquea la fidelidad de P03–P08 | Pedir las capturas al equipo; revisión legal antes de publicar | Medio (equipo) |
| H7 | Alto | Coste de render de la onda de vóxeles (fondo del lienzo) sin medir, en un entorno sin GPU | Prueba de la Skill: escena 3D simple, 90 fotogramas en ~8 s; la onda tendrá miles de instancias | Puede hacer inviables las iteraciones | Prueba de coste de 2 s de onda a 1080p. **Requiere autorización** (pendiente desde fase 02) | Bajo |
| H8 | Medio | P12–P17 (funciones) no tienen aún un tratamiento de espacio y cámara del nivel de la constelación; riesgo de volver a "demos planas" de UI | `storyboard/fase-03/hoja-2.png` | La mitad de la película pierde la profundidad ganada en la apertura | Planta, corte y fotogramas clave para P11–P17, **en bocetos** (permitido hoy) | Medio |
| H9 | Medio | Sin dirección sonora ni pista provisional | — | El ritmo aprobado no se puede comprobar | Brief de sonido: tempo, golpes por plano, silencios (P09) | Bajo |
| H10 | Medio | Legibilidad de UI en paneles 3D: la resolución de textura debe planificarse | Regla de `engineering-code-first.md §4` | Texto borroso en planos tele (85 mm) | Fijar la resolución mínima de textura por panel en el blueprint | Bajo |
| H11 | Bajo | Vídeos de referencia de terceros en un repositorio público | `referencias/videos/` | Riesgo de derechos (decisión ya tomada por el equipo) | Solo se registra; no se propone cambio | — |

## 3. Plan priorizado
| Orden | Acción | ¿Se puede hacer ya? |
|---|---|---|
| 1 | Aprobar pendientes: storyboard v3, "La constelación" y sus 2 ajustes (vértigo desde 85 mm; P04 con foco), frase de P15 | Decisión del equipo |
| 2 | H3 + H4 + H5: índice de fuente de verdad, corrección de la tabla del CTA, README | Sí (H4 con aprobación) |
| 3 | H8: "constelación" de las funciones (P11–P17) en bocetos | **Sí**, dentro de la fase de bocetos |
| 4 | H9: brief de sonido | Sí (documento) |
| 5 | H2 + H7: pruebas técnicas (editor real y onda) | Requiere autorización |
| 6 | H1: animatic de 60 s | Requiere autorización |
| 7 | Fase 04: styleframes de los momentos distintos (oscuro, vacío, lienzo vivo, CTA) | Tras 1 y 6 |

**Recomendación:** hacer 2 y 3 ahora, y autorizar 5 y 6 lo antes posible. El animatic y las pruebas técnicas son las dos piezas que más riesgo quitan antes de producir.

## 4. Aprendizajes para la Skill (generales)
- Incorporado a `production-pipeline.md §4`: índice de "fuente de verdad" cuando un proyecto acumula versiones, y revisión de coherencia interna en cada puerta.
