# Fase 01 · Auditoría del repositorio

**Fecha:** 18-dic-2026. **Encargo:** *AFFiNE — Master Creative Direction & Film Production*. **Alcance:** estado de Git, documentación, referencias, evidencias, decisiones y stack técnico.

Esta fase no crea storyboard, código ni imágenes, y no modifica ningún documento existente.

---

## 1. Estado de Git

| Rama | Último commit | Contenido |
|---|---|---|
| `origin/main` | `7f8a0de` (28-nov) | README, docs de estrategia e investigación de producto (fase 01) |
| `origin/docs/estrategia-y-guion` | `c3338c9` (30-nov) | Todo lo anterior, más el marco referencial (lotes 01–04, REF-001…012, SPEC-001…012), la validación funcional y el protocolo de IA |
| `origin/repositorio-de-contexto` | `bcaf1a2` (01-dic) | **La rama de contexto que indica el encargo.** Es `docs/estrategia-y-guion` más CTX-001 (Planr Omnia) y CTX-002 (Nexyn, 30 fichas MOTION) |
| `local/plan-de-trabajo` | `9c3c694` (solo local) | Contexto, más storyboard V4 (completo y simple), plan de trabajo, respuestas D-SB y storyboard del guion original. **Sin publicar.** Codex publica |

- Ninguna rama contiene código de producción: no hay `package.json` ni proyecto Remotion, React o TypeScript.
- El único código del repo son los generadores estáticos del storyboard (Node + SVG) y los scripts de laboratorio de la validación.
- **Stack técnico existente: ninguno.** Hay que crearlo desde cero en la fase 07.

## 2. Documentos leídos

- **Raíz:** `README.md`.
- **Estrategia y producto:** `estrategia.md`, `guion.md`, `funciones.md`, `affine-investigacion.md`, `efectos.md` y `proceso.md`.
- **Marco referencial** (`docs/marco-de-referencias/`, completo):
  - índice, dirección creativa, registro de decisiones, matriz de integración, verificación, manifiestos y registro de evidencias;
  - los 4 lotes, las 12 fichas REF y las 12 SPEC.
- **Contexto:** `docs/repositorio-de-contexto/`, con CTX-001 y CTX-002 (incluidas las 30 fichas MOTION).
- **Validación funcional:** matriz F1–F8, discrepancias, registro de evidencias y protocolo de IA.
- **Material propio anterior:** `docs/storyboard/v4`, `v4-simple`, `guion-original` y `docs/plan-de-trabajo/`.

## 3. Evidencias: qué hay y qué no

| Tipo | En el repo | Dónde está el original |
|---|---|---|
| Vídeos de referencia (Linear, Notion, Loop, Bloom, FigJam, Parallel; lotes 01–02) | **No.** Solo manifiesto con SHA-256, duración y resolución (832 × 464) | "Copia privada de trabajo" del equipo |
| Imágenes de referencia (Linear I01/I02, Insights I01/I02) | **No** | Copia privada |
| Atelier Cologne (REF-012) | Solo enlaces a Vimeo, FutureDeluxe, AKQA y Behance | Web: **bloqueada** desde este entorno |
| CTX-001 / CTX-002 | Análisis, inventario de PTS y diagramas propios. Sin fotogramas | Copia privada |
| Capturas de AFFiNE (EV-01…15) | **Sí**, 15 PNG 3200 × 2000 del editor oficial v0.27.4 | — |
| Logo de AFFiNE | No en este repo. El símbolo existe como SVG (`logo-black`) en el código fuente de AFFiNE | Repo `toeverything/AFFiNE` |

**Consecuencia directa:** no he podido ver ningún vídeo de referencia. Todo lo que digo sobre las referencias sale de los análisis escritos del repo, que fueron hechos sobre las grabaciones privadas. No atribuyo a ningún vídeo nada que no esté escrito en ellos. Los enlaces de YouTube, Vimeo y las webs de estudio no son accesibles desde aquí.

## 4. Lo que dicen las referencias prioritarias

Resumen de lo documentado, con fuente.

| REF | Fuente en el repo | Principio documentado | Encaje en el nuevo encargo |
|---|---|---|---|
| **REF-001** Linear Releases | Lote 01 §2 (I01, I02 estáticas) | Marcos de UI escalonados en diagonal con **una orientación común**: la profundidad nace del tamaño proyectado, la oclusión, la luz de borde y el foco, no de rotaciones sueltas. Rutas Bézier convergentes: la línea es relación, no adorno. Hay un ancla central y periferia atenuada | Actos III–IV: ventanas de la fragmentación y convergencia |
| **REF-009** Linear Agent | Lote 02 §3 (V01, 43 s) | Construcción progresiva de una estructura (25–30 s): primero cajas y líneas, después rótulos. Lo ya visible sirve de ancla y no se recoloca. No acredita morph continuo documento → diagrama | Acto V: mapa mental |
| **REF-008** Linear Insights | Lote 02 §2 (V02, 34 s; I01, I02) | Puntos con significado (ejes, grupos, densidad) y franja diagonal de nitidez. Cambios de escala "universo → detalle". No prueba que haya emisor de partículas ni morph | Acto II (entrada al espacio digital) y Acto IV |
| **REF-010** Notion Agents | Lote 02 §4 (V03, 84 s) | Causalidad de la IA: necesidad → instrucción → procesamiento (Thinking/Crafting) → resultado en contexto. Alterna UI real e insertos editoriales aislados | Acto V: IA |
| **REF-011** Notion Agents | Lote 02 §5 (V03) | **Personaje** de IA: cara simple que cambia de expresión según el estado y conserva su identidad | Acto V: IA (personaje editorial propio) |
| **REF-012** Atelier Cologne / FutureDeluxe | Lote 04 | Traducir lo intangible a escultura modular, con luz y materia | Acto IV: momento memorable de convergencia |
| REF-002/003 Microsoft Loop | Lote 01 §3–4 | **V01-B: UI dentro de una laptop sobre mesa clara, luz suave.** Regla: alinear los 4 vértices de la pantalla y su contenido antes y después del cambio de escala. V01-D: capas de UI que se despliegan desde el propio marco | **Actos I–II** (laptop → pantalla) y Acto V |
| REF-005 FigJam | Lote 01 §6 (V04) | **Cursores con etiqueta** cerca de nodos y notas. "Mostrar colaboración como cambio visible en un elemento, no cursores aleatorios". Herramienta → acción → resultado en destino | **Acto III**: cursores |
| REF-006/007 Parallel | Lote 01 §7–8 | V05-C: de símbolo a lockup, de la complejidad a la simplicidad, con alineación óptica. V06: colapso gravitatorio con propósito | Acto VI: revelado de marca |
| CTX-001 / CTX-002 | Repositorio de contexto | Mosaico perimetral, corte a ventana unificada, iris y lockup (MOTION-011, 012, 013, 024, 027) | Actos III, IV y VI |

### Hallazgo crítico sobre los cursores "estilo Notion"

El análisis de Notion (REF-010/011) **no documenta ningún comportamiento de cursores múltiples ni de colaboración**. Solo cubre el panel de IA y el personaje.

La evidencia documentada sobre cursores con nombre y colaboración está en:

- **FigJam (REF-005)**;
- **Microsoft Loop V02-A** ("focos de colaboración").

Para basar los cursores en Notion como pide el encargo, hay dos opciones:

- **(a)** Que me aportéis la grabación V03 o el tramo concreto para analizarlo.
- **(b)** Usar la idea de Notion que sí está documentada: un personaje simple con identidad constante y expresión que cambia según el estado. Cada cursor se trataría como un personaje con identidad propia, apoyado en la gramática de cursores de FigJam.

Recomiendo **(b)**, salvo que tengáis el tramo de cursores de Notion.

## 5. Funcionalidades: qué se puede mostrar como real

Según la validación funcional (código y laboratorio de AFFiNE v0.27.4):

| Función | Estado | Notas para el acto V |
|---|---|---|
| Docs (Page) | ✅ Verificada | — |
| Edgeless (doc como **una** nota, Alt+S, **sin animación nativa**) | ✅ Código y laboratorio · ⏳ A1 en la app | La transición Page → Edgeless es editorial |
| Notas, conectores, lienzo | ✅ · ⏳ A5 | — |
| Mapa mental manual | ✅ | Variante B de la IA |
| AFFiNE AI → mapa mental ("Brainstorm ideas with mind map" → "Insert below") | ⚠️ Solo en código; requiere cuenta Cloud · ⏳ **A2** | Bloquea la escena de IA |
| Bases de datos: "Create Table", "Kanban View" (Todo / In Progress / Done) | ✅ · ⏳ A4 (arrastre) | No hay morph de mapa a tabla |
| Colaboración: cursores remotos con nombre | ✅ en código · ⏳ **A3** | Los cursores reales de AFFiNE solo existen **dentro** de AFFiNE |

**Implicación para el acto III:** que los cursores "abran sus propias ventanas" y se interrumpan es una **metáfora editorial**, no AFFiNE. Debe verse claramente distinta de la UI real que aparece en el acto V. Así no se confunde abstracción con capacidad.

## 6. Decisiones: aprobado, candidato, pendiente

| Estado | Elementos |
|---|---|
| **Aprobado** (con alcance limitado) | DEC-001 (documentar lote 01) · DEC-007…011 (**solo la selección** de SPEC-008, 009, 010, 011, 012; el tratamiento sigue EN DISCUSIÓN) · Decisiones de proceso de 27–28 nov: app AFFiNE, mensaje central "One space for every shape of an idea", vídeo en inglés, UI real grabada + cámara en código |
| **Respondido hoy, sin registrar** | D-SB-15 (IA si A2 sale bien, si no variante B) · D-SB-02 (medir la llegada de la UI en el animatic) · D-SB-07 (SPEC-012 en el puente). Arquitectura V4: **no aprobada** |
| **Propuesta / en discusión** | DEC-002…006 (incluido el tema claro u oscuro) · D-SB-01…14 restantes · aplicaciones de CTX-001/002 |
| **Pendiente de evidencia** | A1–A5 en la app publicada · logo oficial y permiso de uso |

## 7. Conflictos entre el nuevo encargo y lo documentado

Todos necesitan una decisión. No he cambiado nada.

| # | Nuevo encargo | Documentación vigente | Propuesta |
|---|---|---|---|
| C1 | Narrativa en 6 actos: laptop física → entrar por la pantalla → ventanas de cursores → convergencia → AFFiNE → símbolo | `guion.md`: notas que se atraen → documento → despliegue → pizarra → IA → Kanban → logo. V4: 9 escenas | El encargo pasa a ser la **nueva base narrativa**. Guion y V4 se conservan como antecedentes. Hay que registrarlo como DEC |
| C2 | "Entorno digital tridimensional", 3D/2.5D | `efectos.md` excluye "escenas 3D completas" y partículas. D-SB-08 pendiente | 2.5D (planos con perspectiva común, REF-001) como base. 3D real solo en el momento de convergencia, si el A/B lo justifica |
| C3 | **Último fotograma: solo el símbolo, sin nombre** | Guion: logo, URL y etiqueta open source. D-SB-12: aviso "concepto no oficial" en el último cuadro | El mensaje y el aviso van **antes** del cuadro final. El aviso también va en la descripción y el caso de estudio |
| C4 | 6 actos en 45 s, y el producto llega tras I–IV | Producto a 9,2 s en V4, y ya era un riesgo (D-SB-02) | Presupuesto orientativo: I 0–5 s · II 5–8 · III 8–15 · IV 15–20 · V 20–39 · VI 39–45. Así el acto V conserva unos 19 s para las funciones. Confirmar duración o ampliar a 60 s |
| C5 | Cursores "inspirados en Notion" | Notion no documenta cursores (ver §4) | Opción (b) |
| C6 | Funciones posibles: Docs, Edgeless, Mind Maps, Bases de datos, Kanban, IA, Colaboración | En 19 s no caben todas con legibilidad | Elegir 4: **Page → Edgeless** (hero), **mapa mental** (IA o manual), **Kanban**, **colaboración** dentro de la UI real |
| C7 | Usar el símbolo de AFFiNE | Sin asset oficial en el repo. Código MIT, pero la marca no está licenciada por MIT | Usar el SVG del código fuente **solo** para un portafolio con aviso de no afiliación. Confirmar con vosotros |

## 8. Herramientas para el storyboard de imágenes

- **Generación de imágenes:** este entorno tiene conectores (ElevenLabs Creative, Figma, Canva).
  - **Consumen créditos de vuestra cuenta.** No he generado nada.
  - La continuidad entre fotogramas (misma laptop, misma mesa, misma luz) requiere un fotograma maestro. A partir de él, el resto se hace por edición de imagen, no con prompts sueltos.
- **Sin generación:** se pueden preparar prompts precisos por fotograma y bocetos de composición en SVG, como los storyboards ya hechos.
- **Render y QA:** Chromium y Playwright están instalados. Remotion se puede instalar desde npm cuando toque producir.

## 9. Riesgos principales

1. **Referencias sin ver.** El análisis cinematográfico (lente, curva de cámara, luz) se apoya en descripciones de terceros. Para afirmar más, hacen falta los vídeos.
2. **IA no verificada (A2).** El acto V debe estar preparado con y sin IA.
3. **Duración.** Seis actos y cuatro funciones en 45 s dejan poco tiempo de lectura.
4. **Marca.** El cierre depende de un símbolo de terceros.
5. **Publicación.** Hay 5 commits locales sin publicar. Codex tiene que integrarlos antes de abrir producción en una rama.

## 10. Siguiente fase propuesta (Fase 02 → 04, acto I)

1. **Fase 02:** matriz referencia → acto → plano, con el principio transferido y lo que no se copia.
2. **Fase 03:** *Master Narrative* consolidada sobre los 6 actos, con presupuesto de tiempo.
3. **Fase 04, solo acto I:**
   - shot list del acto I;
   - fotograma maestro (laptop, mesa, luz, paleta);
   - 3–4 fotogramas clave;
   - especificación de cámara y de la transición hacia el acto II;
   - guía de continuidad.

   Después, **parar y esperar aprobación**.
