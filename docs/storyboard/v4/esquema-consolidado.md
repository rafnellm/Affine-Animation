# Etapa 01 · Master Audiovisual Scheme V4 (consolidado)

**Fecha:** 01-dic-2026 · **Base:** `AFFINE_Master_Creative_Direction_Storyboard_Handoff_V4.md` + marco referencial (SPEC-001…012) + validación funcional.
**Estado:** baseline de trabajo para revisión. Los tiempos son hipótesis de montaje para el animatic de mañana. **No es aprobación de dirección.**

La tabla completa por viñeta (P01–P29 y la variante B) está en [beat-sheet.md](beat-sheet.md), generada desde [storyboard-data.json](storyboard-data.json), que es la única fuente de verdad. Este documento recoge la verificación de continuidad, cámara, transiciones, composición y tiempos, y lo que hubo que ajustar o dejar pendiente.

## 1. Revisión documental efectiva

| Fuente | Estado |
|---|---|
| Rama `docs/estrategia-y-guion` en `c3338c9` (lectura anónima; no se escribió en remoto) | ✅ Revisada. Incluye la validación funcional (`1b42e3a`), el protocolo de IA (`4688b44`) y REF-012/SPEC-012/DEC-011 (`c3338c9`) integrados por Codex |
| SPEC-001…011 (lotes 01–02) y SPEC-012 (lote 04) | ✅ Leídas: intención, coreografía de prototipo y criterios de aceptación |
| `guion.md`, `estrategia.md`, `efectos.md` | ✅ Leídos para detectar conflictos (ver §8) |
| `validacion-funcional/` (matriz, discrepancias, registro, protocolo) | ✅ Fuente de verdad del comportamiento real |
| Handoff V4 y análisis REF-012 adjuntos | ✅ |
| **Videos de referencia** (ZIP con 9 MOV y 4 JPEG del marco) | ❌ No disponibles en esta sesión. Ningún fotograma ni tiempo del storyboard procede de los originales |
| **Videos de Atelier Cologne** (AC-V01…05) | ❌ No reproducidos (la propia ficha lo declara). Los valores de SPEC-012 son de ensayo |
| **Capturas A1–A5** de la app publicada | ❌ Pendientes. La IA no se ha ejecutado |

## 2. Arquitectura narrativa (From Noise to Flow)

| Escena | Tiempo | Frames | Arco | Estado emocional | Fuente visual dominante |
|---|---|---|---|---|---|
| 01 The Noise | 0–4 s | 0–119 | Problema | Fricción, dispersión | Editorial |
| 02 Breaking Boundaries | 4–8 s | 120–239 | Ruptura | Tensión → liberación | Editorial |
| 03 Enter AFFiNE | 8–10 s | 240–299 | Revelación de marca | Calma, unidad | Editorial → UI real (P08) |
| 04 Write | 10–15 s | 300–449 | Trabajo | Foco | UI real + capa editorial |
| 05 The Infinite Unfold | 15–24 s | 450–719 | **Revelación del producto** | Amplitud | UI real + transición editorial |
| 06 Connect | 24–28 s | 720–839 | Construcción | Control | UI real |
| 07 Intelligence | 28–36 s | 840–1079 | Amplificación | Sorpresa contenida | Comportamiento por código (A2) |
| 08 Execute | 36–41 s | 1080–1229 | Ejecución | Resolución | UI real |
| 09 The Flow | 41–45 s | 1230–1349 | Memoria de marca | Claridad | UI real → editorial |

Comprobaciones automáticas (`node src/build.cjs`): 29 viñetas contiguas, de 0 a 1350 frames, sin huecos ni solapes; cada viñeta dentro de su escena; las 12 SPEC con aplicación explícita; la variante B cubre exactamente los frames 840–1079.

## 3. Continuidad: hallazgos y cómo se resuelven

| # | Hallazgo | Fuente | Resolución en el storyboard | ¿Decisión? |
|---|---|---|---|---|
| C1 | En Edgeless, el **título del documento no forma parte de la nota**. | Validación F1/F2 (EV-02) | P13: el ancla del *shared element* es el **cuerpo** del documento, no el título. El título no "viaja" al lienzo | No (hecho del producto) |
| C2 | P24–P25 convierten **párrafos** en filas; esos párrafos tienen que existir antes. | V4 §3 + F7 | P10: los colaboradores escriben Product · Marketing · Demo · Launch day, que P25 reutiliza | **Sí** (D-SB-13) |
| C3 | El mapa de IA (P23) solo se puede atribuir a la app con A2; su topología no se puede imponer. | F5/F6, SPEC-009 | P23 muestra el mapa nativo real (EV-09) como referencia de estilo y marca "contenido final: A2". La variante B usa las mismas etiquetas → el match cut de P24 ("Launch day") funciona en ambas rutas | No |
| C4 | La nota que alimenta la IA (P18–P19) aún no tiene contenido definido; las capturas de laboratorio dicen "Risks…" y "Launch: Shared Inbox v2". | Registro de evidencias | Todas las viñetas de UI real llevan "regrabar con Launch v2.0" | **Sí** (D-SB-13) |
| C5 | Los cursores editoriales de 01 y los colaboradores de 04 pueden confundirse entre sí o con el personaje. | V4 §2 Actores | Mismos nombres y colores ficticios (Ava, Leo, Kai) en 01 y 04, como "las mismas personas, ahora coordinadas"; el personaje solo aparece en 07 y es geométrico | **Sí** (D-SB-03) |
| C6 | La vista general de cierre (P28) no debe fabricar una combinación imposible. | V4 P28, EV-09/EV-10 | Combinación real verificada: nota del documento (con la base de datos dentro), nota nueva, conector y mapa en el mismo lienzo | No |
| C7 | AFFiNE cambia de modo **sin animación nativa**. | CT-01 | P12 corte seco de la app; P13 es la transición editorial que lo cubre, rotulada como tal | No |
| C8 | Tras "Insert below", AFFiNE **mueve la cámara de forma animada** hasta el mapa (≈100 px a la derecha). | CT-07 | P22 usa ese movimiento como cámara del plano: es nativo, no metáfora | No (pendiente de captura A2) |
| C9 | Sin A4, no se puede mostrar el arrastre de tarjetas. | F7 | P27 sin movimiento de tarjetas: nada se completa solo | No |

## 4. Gramática de cámara (inventario por viñeta)

| Movimiento | Viñetas | Motivo |
|---|---|---|
| Dolly in | P01 | Entrar por la pantalla (portal) |
| Parallax + rack focus | P02 | Jerarquía entre ventanas a distinta profundidad |
| Fija / micro push-in | P03, P04, P09, P15, P18, P23 (hold), P27, P29 | Lectura; un foco por beat |
| Micro-sacudidas amortiguadas | P05 | Solo en los 3 impactos |
| Dolly out corto | P06 | Dar aire al núcleo |
| Arco 8–12° | **P07** (único arco de la película) | Volumen de la escultura (SPEC-012, valor de ensayo) |
| Frontal / match cut | P08, P24 | Silueta y contenido persistentes |
| Push-in a macro | P10, P12, P19, P20, P25, P26 | Acción concreta, tras entender el contexto (SPEC-005) |
| Pan corto ≤ 15 % | P11, P16 | Seguir el cursor o la creación |
| Retroceso con superficie | P13 | Shared element en perspectiva común |
| Dolly out continuo | P14, P28 | Escala del lienzo; "Fit to screen" real |
| Macro → general | P17 | Trazo del conector y después el contexto |
| Desplazamiento nativo | P22 | Comportamiento real de AFFiNE (CT-07) |

Reglas que se cumplen: ningún giro arbitrario, un único arco, ningún zoom constante y un hold legible tras cada resultado (P15, P18, P23, P27, P29).

## 5. Mapa de transiciones

P01 →(dolly in a través del monitor)→ P02 →(continuidad de ventanas)→ P03 →(separación de marcos)→ P04 →(corte en acción al contacto)→ P05 →(alineación)→ P06 →(disolución por forma)→ P07 →**(match cut silueta→documento)**→ P08 → P09 →(push-in)→ P10 → P11 →(continuidad de cursor)→ P12 →(corte seco de la app, cubierto por)→ **P13 (shared element)** →(dolly out)→ P14 → P15 →(corte por acción)→ P16 → P17 → P18 →(selección)→ P19 → P20 → P21 → P22 →(cámara nativa)→ P23 →**(match cut editorial etiqueta→párrafos)**→ P24 → P25 → P26 → P27 →(encuadre del mismo proyecto)→ P28 →(fundido de luz)→ P29.

## 6. Tiempos de lectura del copy

Regla del proyecto (validación previa): hold mínimo = 0,6 s + 0,3 s × palabras, con el texto quieto.

| Viñeta | Copy candidato | Palabras | Hold mínimo | Duración de la viñeta | Resultado |
|---|---|---|---|---|---|
| P03 | "Your ideas move." (opcional) | 3 | 1,5 s | 1,8 s | ✅ |
| P06 | "Break the boundaries." (opcional) | 3 | 1,5 s | 1,5 s | ⚠️ Justo en el mínimo |
| P09 | "Write." (opcional) | 1 | 0,9 s | 1,4 s | ✅ |
| P15 | "Think beyond the page." | 4 | 1,8 s | 2,0 s | ✅ |
| P23 | "Make connections." | 2 | 1,2 s | 3,0 s | ✅ |
| P27 | "Turn ideas into action." | 4 | 1,8 s | **1,0 s** | ❌ No se puede leer (D-SB-06) |
| P29 | "One space for every shape of an idea." | **8** | 3,0 s | 3,0 s | ⚠️ Llega justo y supera la regla de ≤ 5 palabras de `estrategia.md` (D-SB-05) |

## 7. Aplicación de las 12 SPEC

Viñetas que aplican cada SPEC en P01–P29 (detalle y "cómo" en la hoja "Trazabilidad" del storyboard):
001: 10 · 002: 10 · 003: 6 · 004: 2 · 005: 12 · 006: 6 · 007: 2 · 008: 3 · 009: 1 (+3 en la variante B) · 010: 4 · 011: 3 · 012: 6.

Lectura: el peso recae en 001/002/005 (marcos, espacio, coreografía), que sostienen la claridad del producto. 004/007/009 se concentran en sus hero moments, como pide V4: "una sola acción protagonista por beat".

## 8. Conflictos con la documentación vigente (no se modifican; se elevan a decisión)

| Restricción vigente | Dónde | Propuesta V4 | Registro |
|---|---|---|---|
| "Un solo color de acento, reservado para el despliegue" | `estrategia.md` regla 5 | El azul de AFFiNE marca foco y selección en varias escenas; 3 colores de cursor | D-SB-04 |
| "Un mensaje por pantalla, máximo 5 palabras" | `estrategia.md` regla 1 | Cierre de 8 palabras | D-SB-05 |
| "Sin partículas" | `efectos.md` | Puntos semánticos (SPEC-006/008) opcionales en P06, P18, P21 | D-SB-10 |
| "3D con mesura: solo la cámara 2.5D del despliegue" | `efectos.md` | Escultura 3D localizada en P07 (dibujada en 2.5D) | D-SB-08 |
| Vidrio no previsto | `efectos.md` (sin glass) | Vidrio solo en las esquinas de fractura de P05 | D-SB-11 |
| Producto protagonista desde el inicio (patrón de los clientes) | Handoff y brief | La UI real aparece en el segundo 9,2 (20 % del film) | D-SB-02 |
| SPEC-012: el análisis REF-012 recomienda el interludio en la escena 07 | Lote 04 §5 | V4 lo sitúa en el puente 02–03 | D-SB-07 |

## 9. Composición y adaptación futura a 9:16 (no se produce ahora)

- Un foco por beat; el texto decisivo nunca queda bajo una flecha, una esquirla o el personaje (revisado viñeta a viñeta).
- Recomponer, no recortar, en: P02–P06 (tres ventanas en fila → apilado vertical), P13–P14 (la nota ocupa el ancho), P22 (panel arriba, destino de cámara abajo) y P26–P27 (Kanban: 2 columnas visibles + paneo).
- Las viñetas con UI real a pantalla completa (P09, P15, P25) admiten un encuadre 9:16 centrado en la acción.

## 10. Riesgos para el animatic

1. **9,2 s de metáfora antes del producto.** Medir comprensión en el animatic; si cae, recortar 01–03 en 1 s.
2. **Escena 07 depende de A2.** La variante B está lista con la misma duración.
3. **P07 dura 1,2 s**, cuando la coreografía de prueba de SPEC-012 son 72 frames (2,4 s). O se simplifica a un plano más corto, o se toma tiempo de P06 (D-SB-07).
4. **P12 (1,5 s para un clic)** puede sentirse largo; puede ceder 0,3 s a P13.
5. Capturas de laboratorio con contenido de prueba: hay que regrabar con Launch v2.0 y tener A1–A5 antes de producir.
