# PHASE 01 · Auditoría y diagnóstico

**Encargo:** *AFFiNE — Master Storyboard & Visual Development Workflow* (fases 1–4), con la filosofía de producción code-first.
**Fecha:** 25-dic-2026.
**Alcance:** solo Fase 01. No modifica ningún archivo existente, no crea storyboard ni imágenes y no empieza las fases 2–4.
**Base:** amplía [01-auditoria-repositorio.md](01-auditoria-repositorio.md) (18-dic) sin repetirla. Lo que allí está documentado (estado de Git, tabla de referencias, funciones verificables, conflictos C1–C7) se cita y no se reescribe.

**Cómo leer este informe**

- **[H]** hecho del repositorio, con ruta.
- **[I]** interpretación mía.
- **[P]** propuesta nueva.
- Cada recomendación se clasifica como **Crítica**, **Importante** o **Exploratoria**.

---

## 1. Resumen ejecutivo

1. **El proyecto tiene mucha investigación y ninguna narrativa aprobada.** Conviven tres estructuras:
   - el guion original ([guion.md](../guion.md), "En revisión");
   - el storyboard V4, de 9 escenas, que no está aprobado;
   - la narrativa de 6 actos del brief cinematográfico (laptop → pantalla → ventanas → convergencia → UI → símbolo), de la que solo existe una propuesta del acto I, también sin aprobar.

   Ninguna está firmada. **Este es el bloqueo principal de la Fase 02 (Crítica).**
2. **La frase narrativa del nuevo workflow no coincide con el repositorio.** El workflow resume la idea como "una nota se convierte en un plan y un plan se convierte en un lienzo". El guion hace lo contrario: nota → documento → **lienzo** → mapa mental → Kanban, es decir, el plan llega al final. Hay que decidir el orden; no lo resuelvo por intuición (§6, G2).
3. **Las referencias se han estudiado por su principio, pero con un hueco.**
   - Linear, Notion, Loop, FigJam, Parallel y FutureDeluxe (lotes 01–04) tienen análisis escritos.
   - **Stripe y Lovable no tienen análisis.** Solo aparecen como enlaces en [enlaces-de-referencia.md](../marco-de-referencias/enlaces-de-referencia.md): *Stripe / Studio Arva* y *Lovable 2.0*. No las he visto: ni hay archivos ni puedo acceder a esas webs desde este entorno.
   - Además, **ningún vídeo de referencia está en el repositorio**. Todo lo que sé de las referencias viene de análisis de terceros.
4. **La decisión de producción del 28-nov y la filosofía code-first chocan en un punto concreto (Crítica).**
   - La decisión fue "UI real grabada + cámara en código".
   - Una grabación es un vídeo de píxeles. No se puede convertir en tarjeta ni hacer converger.
   - Los momentos que más venden (morph de bloque a tarjeta, convergencia, Page → Edgeless editorial) necesitan una **réplica en código de la UI de AFFiNE**: DOM o SVG construidos con los tokens del propio código abierto de AFFiNE.
   - El pipeline tiene que ser híbrido: grabación como prueba de verdad, réplica como materia animable. Hay que decidirlo antes del storyboard, porque cambia cómo se dibuja cada plano.
5. **El riesgo creativo mayor es lo genérico.** Laptop en mesa → entrar por la pantalla → ventanas flotantes con cursores → zoom: esa secuencia es exactamente la lista de recursos habituales que el propio workflow pide vigilar (§3, punto 8).

   El material sí tiene dos semillas propias que aún no se explotan:
   - el motivo de la **luz de ventana que dibuja una cruz** (propuesta del acto I);
   - la **forma única que cambia de forma**, que es la tesis literal de "One space for every shape of an idea".
6. **Code-first es viable para casi todo el film.** Hay una excepción, el plano físico y fotorrealista de la laptop.
   - Ahí la decisión real es de estilo: o una laptop editorial y estilizada, que cabe en WebGL, o una fotorrealista, que pide un trazador de rayos.
   - Esto también se resuelve con código: Blender por su API de Python, sin interfaz.
   - Este contenedor no tiene GPU, así que el render 3D pesado tiene que hacerse en otro equipo.

---

## 2. Inventario de documentos y recursos

Los conteos son de archivos en la rama local `local/plan-de-trabajo`. El estado de las ramas está en [01-auditoria-repositorio.md §1](01-auditoria-repositorio.md).

| Área | Ruta | Archivos | Qué contiene | Vigencia |
|---|---|---|---|---|
| Raíz | `README.md` | 1 | Presentación del proyecto | Vigente |
| Estrategia | `docs/estrategia.md` | 1 | Audiencia, tensión "fragmentos → espacio continuo", regla "sin otras marcas" | Vigente (28-nov) |
| Guion | `docs/guion.md` | 1 | Trailer de 45 s en 7 planos, clips de 15 s, cortes, música | **En revisión** |
| Funciones | `docs/funciones.md`, `docs/affine-investigacion.md` | 2 | Funciones elegidas e investigación de producto | Vigente |
| Efectos | `docs/efectos.md` | 1 | 8 efectos obligatorios y reglas de estilo (tema claro, 3D con mesura, sin partículas) | **En revisión** |
| Proceso | `docs/proceso.md` | 1 | Fases 1–10 y decisiones del 27–28 nov | Vigente |
| Marco referencial | `docs/marco-de-referencias/` | 52 | Índice, dirección creativa, registro DEC-001…011, matriz, lotes 01–04, fichas REF, SPEC-001…012, manifiestos de evidencia | Vigente. Las evidencias originales son privadas |
| Contexto | `docs/repositorio-de-contexto/` | 51 | CTX-001 (Planr Omnia) y CTX-002 (Nexyn, 30 fichas MOTION) | Vigente; aplicación EN DISCUSIÓN |
| Validación funcional | `docs/validacion-funcional/` | 35 | Matriz F1–F8, discrepancias con el guion, protocolo de IA, **15 capturas EV-01…15 (3200 × 2000, v0.27.4)** | Vigente; A1–A5 pendientes |
| Storyboard | `docs/storyboard/v4`, `v4-simple`, `guion-original` | 55 | V4 completo y simple, y boceto fiel al guion | **No aprobado** |
| Plan de trabajo | `docs/plan-de-trabajo/` | 4 | Backlog, guía de capturas A1–A6, cruce CTX → storyboard, respuestas D-SB del 18-dic | Local, sin publicar |
| Dirección cinematográfica | `docs/direccion-cinematografica/` | 10 (+ este) | Auditoría del 18-dic y propuesta del acto I: boceto SVG/PDF y 4 fotogramas de IA solo como referencia de luz | **No aprobado**. Es anterior a este workflow |
| Logo | — | 0 | No está en el repo. El símbolo existe como SVG en el código de AFFiNE (`packages/frontend/admin/src/modules/auth/logo.svg`) | Uso de marca sin confirmar |
| Código de producción | — | 0 | No hay `package.json`, Remotion ni proyecto 3D. Solo generadores Node → SVG del storyboard | — |

**Herramientas que hay en este entorno:**

- Node 22, FFmpeg 6.1, Python 3, Chromium y Playwright.
- 4 CPU y 15 GB de RAM.
- **No hay GPU** (no existe `/dev/dri`). En este contenedor, WebGL funcionaría por software.

---

## 3. Estado de la narrativa y decisiones

### 3.1 Intención que sí es estable en todos los documentos [H]

- **Mensaje:** "One space for every shape of an idea" (28-nov, aprobado).
- **Tensión:** fragmentos dispersos al principio y un solo espacio continuo al final ([estrategia.md](../estrategia.md) l. 23).
- **Prueba:** UI real de AFFiNE. No inventar funciones ([validacion-funcional](../validacion-funcional/README.md)).
- **Formato:** vídeo en inglés, 16:9, 45 s, sin voz en off, con música por golpes.
- **Audiencia doble:** el usuario de AFFiNE y el founder que contrata ([guion.md](../guion.md)).

### 3.2 Estado por decisión

| Estado | Elementos |
|---|---|
| **Aprobado** | Proceso del 27–28 nov:<br>• app AFFiNE<br>• mensaje central<br>• inglés<br>• enfoque B: lanzamiento de una startup<br>• UI real grabada + cámara en código<br>• lista de funciones<br>• lista de 8 efectos<br><br>DEC-001.<br>DEC-007…011: **solo la selección** de SPEC-008…012 |
| **Respondido el 18-dic, sin registrar como DEC** | D-SB-15: IA si sale bien A2; si no, variante B<br>D-SB-02: medir en el animatic<br>D-SB-07: SPEC-012 como puente 02–03<br>Arquitectura V4: **no aprobada** |
| **Propuesto** | DEC-002…006, incluido el tema claro como base · borradores DEC-012…014 · narrativa de 6 actos · acto I (set, copy A/B, motivo de luz, 5 s) |
| **Sin respuesta** | Qué falla de la estructura V4 · quién firma las DEC · uso del símbolo · tramo de cursores de Notion |
| **Pendiente de evidencia** | Capturas A1–A5 en la app publicada (A2, la IA, necesita cuenta Cloud) |

### 3.3 Evaluación de la narrativa (punto 7 del workflow) [I]

| Criterio | Guion original | 6 actos |
|---|---|---|
| **Progresión** | Clara: de notas a envío. Cada verbo (Write, Draw, Plan, Ship) es un paso | Clara en lo físico → digital. Se debilita en III–IV, donde dos actos seguidos son abstracción antes de ver el producto |
| **Contraste** | Bajo: todo pasa dentro de la UI, en el mismo tema claro | Alto: mundo físico cálido frente a espacio digital |
| **Claridad sin voz** | Alta: la UI cuenta la historia | Media: III y IV necesitan que se entienda la metáfora de los cursores y las ventanas |
| **Sorpresa** | Un solo momento, el despliegue (11–20 s) | Dos candidatos: atravesar la pantalla y la convergencia escultórica |
| **Conclusión visual** | Logo, URL y etiqueta. Funcional, poco memorable | Solo el símbolo. Potente, pero choca con el aviso de no afiliación (C3) |
| **Tiempo de producto** | Unos 36 s de UI real | Unos 19 s de UI real (C4) |

**Diagnóstico [I]:** el guion tiene la mejor prueba de producto y la peor imagen. Los 6 actos tienen la mejor imagen y la prueba de producto más débil. La Fase 02 tiene que fusionar las dos fortalezas, no elegir entre ellas (§8, O1).

---

## 4. Evaluación de referencias

Las fichas de Linear, Notion, Loop, FigJam, Parallel, FutureDeluxe y CTX están en [01-auditoria-repositorio.md §4](01-auditoria-repositorio.md). Aquí añado lo que pide el workflow: lo que hay que evitar copiar y cómo convertirlo en algo propio, además de las referencias nuevas.

| Ref. | Principio aprendido | Copia superficial que hay que evitar | Traducción propia para AFFiNE [P] | ¿Incorporado ya? |
|---|---|---|---|---|
| **Linear** (REF-001/008/009) | Orientación común de los planos. La profundidad sale de la proyección, la oclusión y el foco. La línea es relación. Construcción progresiva sin recolocar lo ya visible | Ventanas oscuras con brillo violeta, en diagonal, con *glow* | Una orientación común **heredada de la mesa del acto I**: el plano de la mesa es el suelo del espacio digital. Las líneas solo aparecen cuando conectan ideas reales del plan "Launch v2.0" | Parcial: en V4 y en el boceto del acto I |
| **FutureDeluxe** (REF-012) | Lo intangible se vuelve escultura modular con luz y materia | Formas cromadas o iridiscentes "porque sí" | La escultura es **la propia idea**: los bloques del documento son módulos físicos que se ensamblan en lienzo, mapa y tablero. Material mate, como papel o cerámica, coherente con la luz de mesa del acto I | No: solo se cita como "momento memorable" |
| **Notion** (REF-010/011) | Causalidad de la IA (necesidad → orden → proceso → resultado en contexto) y personaje de identidad constante | Copiar la cara de Notion o su panel lateral | La IA de AFFiNE se muestra con su UI real (A2). La "identidad constante" se aplica a los cursores del equipo (Ava, Leo, Kai), no a una mascota | Parcial (SPEC-010/011) |
| **Stripe / Studio Arva** | **No disponible.** El workflow le atribuye continuidad espacial, cámara, profundidad y ritmo; no puedo confirmarlo | — | Pendiente de material | **No.** Solo hay un enlace |
| **Lovable 2.0** | **No disponible.** El workflow le atribuye construcción progresiva de interfaces y demostración del producto | — | Pendiente de material | **No.** Solo hay un enlace |
| Loop, FigJam, Parallel | Alinear los 4 vértices de la pantalla al cambiar de escala · colaboración como cambio visible, no como cursores al azar · de símbolo a lockup | Cursores revoloteando | El cursor **solo aparece cuando cambia algo en la idea** | Sí, en V4 y en el boceto del acto I |
| *Sin analizar en el repo* | Figma Config 2024, Dropbox Logo Animation, Linear (título pendiente), Bloom | — | — | Solo hay enlaces (Bloom tiene carpeta) |

**Material que solicito**, solo lo necesario:

1. **Stripe:** el vídeo o el case concreto de Studio Arva (archivo o captura de 3–5 fotogramas clave). Basta con el tramo de cámara que os interesa.
2. **Lovable 2.0:** el tramo de construcción progresiva de la UI. Archivo, o marcas de tiempo si lo analizáis vosotros.
3. Opcional: el tramo de cursores de Notion, si existe (pendiente desde el 18-dic).

Mientras no lleguen, la Fase 02 no atribuirá nada a Stripe ni a Lovable.

---

## 5. Fortalezas actuales

1. **Verdad de producto documentada.** Se sabe qué hace AFFiNE v0.27.4, y qué no, por código y laboratorio (Edgeless sin animación nativa, no hay morph de mapa a tabla, la IA necesita Cloud). Pocos proyectos de portafolio llegan con este nivel de rigor.
2. **Las referencias están analizadas por su principio, no por su estética** (lotes 01–04, SPEC-001…012). Ya existe un lenguaje común: orientación común, "la línea es relación", alinear 4 vértices, colaboración visible.
3. **Hay un caso concreto y con doble lectura.** El plan "Launch v2.0" ya tiene texto, cuentas (Ava, Leo, Kai) y guía de capturas.
4. **Existe un pipeline de bocetos barato y reproducible**: Node → SVG → PDF/PNG. Sirve para las fases 3–4 sin gastar créditos de IA y es coherente con la filosofía code-first.
5. **Ya hay dos ideas visuales propias:** el motivo de la cruz de luz y la transición "rejilla de píxeles → suelo" (acto I, propuesta).
6. **Las reglas de estilo tienen base de mercado** ([efectos.md](../efectos.md), Advids 2026: la UI real subió al 63 % y el 3D bajó al 13 %).

---

## 6. Carencias y contradicciones

Se suman a C1–C7 de la auditoría anterior, que siguen abiertas.

| # | Tipo | Hallazgo [H] | Por qué importa [I] | Nivel |
|---|---|---|---|---|
| G1 | Vacío | No hay narrativa aprobada. Coexisten guion, V4 y 6 actos | La Fase 03 no puede dibujar planos sin una estructura | **Crítica** |
| G2 | Contradicción | Workflow: "nota → plan → lienzo". Guion: nota → doc → lienzo → mapa (plan) → Kanban | Cambia el clímax: ¿el final es el lienzo (espacio) o el Kanban (resultado)? | **Crítica** |
| G3 | Contradicción | Producción "UI real grabada" frente a efectos 3 (morph) y 1 (las notas forman el logo), la convergencia y el código como materia | Una grabación no se transforma. Hace falta una réplica de la UI en código | **Crítica** |
| G4 | Contradicción | [estrategia.md](../estrategia.md) l. 63: "Sin otras marcas: el caos inicial son fragmentos genéricos". El workflow habla de "ruido de **distintas aplicaciones**" | Si las ventanas se parecen a Slack, Notion o Docs hay riesgo legal y de tono. Si son genéricas, el público tiene que reconocer "apps" sin marcas | Importante |
| G5 | Contradicción | [efectos.md](../efectos.md): "nada de escenas 3D completas", "sin partículas", "un solo fondo claro". El brief pide un entorno digital 3D, un mundo físico cálido (acto I) y escultura | Las reglas de estilo están "En revisión" y no contemplan el mundo físico | Importante |
| G6 | Vacío | Stripe y Lovable sin analizar (§4) | La dirección de cámara y la construcción progresiva tienen menos base | Importante |
| G7 | Vacío | Ningún vídeo de referencia en el repo | No se puede medir lente, curvas ni ritmo de cámara, solo citar análisis | Importante |
| G8 | Vacío | Faltan A1–A5. La IA (A2) no está verificada | Los planos de UI de la Fase 04 se apoyan en EV-01…15 (laboratorio), no en la app publicada | Importante |
| G9 | Duplicación | Dos auditorías (18-dic y esta) y dos sistemas de fases (brief 01–09 y workflow 1–4) | Confusión sobre qué fase es cuál | Importante. Propuesta: el workflow 1–4 manda en preproducción, y el material del brief se vuelve insumo |
| G10 | Vacío | Sin definición de música, fuente ni licencia. Los golpes del guion (0/11/29/35/40 s) no encajan con los 6 actos | El ritmo de la edición depende de la música | Exploratoria en Fase 02, Importante en Fase 03 |
| G11 | Vacío | Nadie firma las DEC | Sin firma no hay decisiones "aprobadas" | **Crítica** (es de proceso) |
| G12 | Desfase | 7 commits locales sin publicar. El ZIP para Codex no incluye `a5d4908`, `9c3c694`, `d6b555d` ni `8ce69f2` (ni este informe) | Codex y el equipo trabajan sobre un estado antiguo | Importante |

---

## 7. Puntos ciegos

Los marcados **(nuevo)** no aparecen en la lista del workflow.

1. **El tópico SaaS está en la estructura, no en la estética.** Laptop → pantalla → ventanas → cursores → zoom es la secuencia de miles de vídeos de lanzamiento. Pulirla no la hace propia. Lo que la hace propia es **qué se transforma**.
2. **Mensaje sin voz.** "Shape of an idea" solo se entiende si el espectador ve **la misma idea** cambiando de forma. Ahora mismo cada acto muestra cosas distintas (laptop, ventanas, escultura, UI). Falta un objeto conductor: el bloque "Launch v2.0".
3. **Continuidad entre el mundo físico y la UI (nuevo).** El acto I propone luz cálida y lateral. La UI de AFFiNE es plana y de tema claro. Sin una regla (por ejemplo, que la luz del acto I persista como gradiente o sombra en el espacio digital), el salto se siente como dos vídeos pegados.
4. **Cuándo está la cámara "dentro" de la pantalla (nuevo).** Al atravesarla hay que fijar una regla de escala: ¿un píxel de la pantalla es un suelo, o una ventana es un edificio? Sin esta regla, el acto II y la transición a la UI real del acto V no casan.
5. **Formatos derivados.** El guion promete cortes 9:16 y 1:1. Atravesar una laptop en horizontal no se recompone a vertical sin rediseñar. Hay que marcar zonas seguras desde el storyboard.
6. **Legibilidad.** La UI de AFFiNE a 1920 × 1080 y en un móvil a 9:16 tiene texto de unos 10–14 px. Para ser legible necesita planos cerrados (zoom de foco, efecto 5) o tipografía aumentada en la réplica. Es otro argumento a favor de la réplica en código (G3).
7. **Accesibilidad (nuevo).** Sin voz, todo el mensaje va en el texto y la imagen:
   - contraste del texto sobre luz cálida;
   - movimientos rápidos de cámara (dolly que acelera, atravesar la pantalla), con riesgo vestibular;
   - texto en pantalla el tiempo suficiente para leerlo (unos 3 palabras por segundo).
8. **El aviso de no afiliación tiene que verse.** Si el último cuadro es solo el símbolo, el aviso necesita su propio momento legible, más la descripción y el caso de estudio (C3).
9. **Credibilidad de la interacción.** Un cursor que arrastra a Done con un movimiento perfectamente lineal delata animación. Hacen falta curvas de movimiento humanas: aceleración, micro-corrección y pausa antes del clic.
10. **Se puede producir con imágenes estáticas.** La Fase 04 pide styleframes. La convergencia escultórica no se puede juzgar en un fotograma; necesita una tira de 3 estados (antes, durante y después).
11. **Recorrido del ojo en la convergencia (nuevo).** Si muchos fragmentos llegan a la vez, el ojo no sabe dónde mirar. Uno debe llegar primero y hacer de ancla (principio de REF-009: lo visible no se recoloca).
12. **Tiempo de render y reproducibilidad (nuevo).** Code-first solo es reproducible si todo depende del número de fotograma: nada de `Math.random` ni del reloj, física con semilla fija y fuentes incrustadas. Si no se define en la Fase 02, en motion aparecen fotogramas que difieren entre renders.
13. **Licencias del stack (nuevo).** Remotion pide licencia de empresa por encima de cierto tamaño de equipo; está por verificar para Morfe Maison. Un modelo 3D de laptop de terceros tiene su propia licencia. La música también.
14. **Doble audiencia en el clímax (nuevo).** El founder que contrata tiene que ver **artesanía** (efectos a medida). El usuario de AFFiNE tiene que ver **el producto**. Un clímax puramente escultórico satisface al primero y pierde al segundo.

---

## 8. Oportunidades concretas

| # | Oportunidad [P] | Qué eleva | Nivel |
|---|---|---|---|
| O1 | **Un objeto conductor:** el bloque "Launch v2.0" nace como nota en el papel del acto I (el cuaderno ya está en el boceto). Viaja por la pantalla, se fragmenta en el acto III, converge como escultura en el IV y aterriza como bloque real de AFFiNE en el V. El espectador sigue **una idea**, no un catálogo | Mensaje sin voz, continuidad y originalidad | **Crítica** |
| O2 | **Pipeline híbrido: grabación + réplica.** La UI grabada demuestra la verdad. La réplica en código (tokens CSS y componentes del código abierto de AFFiNE, MIT) es la materia que se transforma. El corte entre las dos se oculta con el alineamiento de 4 vértices (Loop V01-B) | Resuelve G3, el morph, la legibilidad y los formatos | **Crítica** |
| O3 | **La luz como hilo:** la cruz de luz de la ventana del acto I reaparece como la retícula del suelo digital (II), como las guías de alineación de las ventanas (III) y como la grieta de luz por la que entra el símbolo (VI). Es un motivo propio que no viene de ninguna referencia | Identidad propia y continuidad física ↔ digital | Importante |
| O4 | **Convergencia escultórica con material mate** (papel o cerámica): los bloques se funden como volúmenes suaves y se separan otra vez en tarjetas. Es el clímax para el founder y, a la vez, la prueba de "shape of an idea" | Momento memorable sin cromados genéricos | Importante |
| O5 | **Cursores como personajes con identidad constante** (Ava, Leo, Kai): cada uno tiene color, ritmo de movimiento y "carácter" (uno decidido, otro dubitativo). Esto traslada el principio de Notion REF-011 a la colaboración real de AFFiNE (A3) | Credibilidad y calidez | Importante |
| O6 | **Diseñar el 9:16 en el storyboard:** cada plano con su encuadre vertical anotado. El plano de atravesar la pantalla tiene variante vertical (el móvil sobre la mesa en lugar de la laptop) | Entregable de efecto 8 real | Exploratoria |
| O7 | **Caso de estudio code-first:** cada efecto con ficha (§10) se vuelve contenido de portafolio: "cómo lo construimos", con el código como prueba. Diferencia a Morfe Maison de un estudio de After Effects | Valor comercial | Exploratoria |

---

## 9. Riesgos y dependencias

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| A2 (IA) no funciona o pide plan de pago | Media | Alto: escena "Plan" | Ya decidido: variante B, mapa manual (D-SB-15) |
| Referencias Stripe y Lovable no llegan | Media | Medio | La Fase 02 sigue con las demás; no atribuir nada a esas dos |
| La réplica en código no se distingue de la UI real | Media | **Alto:** confundiría abstracción con capacidad | Regla: la réplica solo se ve en movimiento. Los planos estáticos de prueba son grabación. Validarlo en la Fase 04 |
| El fotorrealismo de la laptop exige trazado de rayos | Alta si se elige fotorrealismo | Medio en tiempo, alto en pipeline | Decidir el estilo en la Fase 02 (§10, ficha E1) |
| No hay GPU en este entorno | Segura | Medio | Las pruebas 3D se hacen en el equipo del estudio. Aquí solo storyboards SVG |
| Duración de 45 s con 6 actos | Alta | Alto | Presupuesto C4, o fusionar actos (O1 permite fusionar III–IV) |
| Uso del símbolo de AFFiNE | Media | Alto en lo legal | Aviso de no afiliación y uso solo en portafolio. Confirmación del equipo |
| Decisiones sin firma | Alta hoy | Bloqueante | Nombrar quién firma (G11) |

**Dependencias para la Fase 02:**

1. Elegir la base narrativa (G1, G2).
2. Elegir el pipeline (G3).
3. Material de Stripe y Lovable, que no bloquea.
4. Quién firma.

---

## 10. Investigación técnica code-first

Esta sección no implementa nada. Son fichas de viabilidad para decidir el storyboard. Las afirmaciones sobre herramientas vienen de su documentación conocida y **no se han probado en este proyecto**. Cada ficha termina con la prueba que lo validaría cuando se autorice.

### 10.1 Criterio general

- **Code-first no equivale a "solo navegador".** Blender tiene una API de Python (`bpy`) y renderiza sin interfaz (`blender -b -P escena.py`). Construir una escena por script en Cycles sigue siendo código. Lo que evita el workflow es depender de una interfaz, no de un motor.
- **Columna vertebral propuesta:**
  - **Remotion** (React con render por fotograma) como compositor y línea de tiempo;
  - **React Three Fiber / Three.js** dentro de Remotion para el 3D en tiempo real (`@remotion/three`);
  - **SVG y DOM** para UI y tipografía;
  - **FFmpeg** para ensamblar, codificar y recomponer formatos.
- **No reinventar:** spring y easing de Remotion, `d3-hierarchy` para el layout del mapa mental, `flubber` para interpolar trazados SVG, `postprocessing` (pmndrs) para profundidad de campo, *bloom* y *god rays*. Escribir shaders propios solo donde no exista una pieza: la fusión escultórica.
- **Determinismo:** todo en función de `frame`, con semillas fijas y fuentes locales. Es requisito para que el render sea reproducible (punto ciego 12).

### 10.2 Fichas por efecto

**E1 · Laptop física sobre mesa con luz de ventana (acto I)**

| Campo | Contenido |
|---|---|
| Referencia | Loop V01-B (UI en laptop sobre mesa clara) · boceto del acto I |
| Resultado buscado | Objeto físico creíble, luz cálida lateral, sombra de la cruz de ventana sobre la mesa, cámara en *dolly* con arco de unos 20° |
| Descomposición | Geometría (laptop, mesa, cuaderno, taza) · materiales PBR (aluminio, madera mate, papel) · luz direccional con máscara (*gobo*) de la ventana · luz de entorno suave · volumen de luz opcional · profundidad de campo · pantalla emisiva con contenido |
| Opción code-first | R3F: laptop procedural (cajas redondeadas) o modelo GLTF · `SpotLight` con textura de máscara para la cruz · `Environment` HDRI · `postprocessing` con DOF y *god rays* · la pantalla es una textura de vídeo o DOM |
| Opción especializada | Blender Cycles por `bpy`: trazado de rayos, iluminación global y cáusticas reales. Fidelidad máxima, render lento |
| Híbrida | Blender renderiza el plano físico (fondo y pase de profundidad). Remotion inserta la pantalla por homografía (4 vértices) y compone |
| Trade-offs | WebGL: iteración inmediata y un solo pipeline, pero la luz indirecta es aproximada · Cycles: realismo y minutos por fotograma, segundo pipeline · Híbrido: lo mejor de cada uno, pero la sincronización de cámara tiene que exportarse |
| Recomendación | **Decidir primero el estilo.** Si es editorial (objetos limpios, materiales mates, luz dibujada): R3F, un solo pipeline. Si es fotorrealista: híbrido Blender por script + Remotion. Recomiendo el editorial: casa con la UI plana de AFFiNE y con la regla "3D con mesura" |
| Prueba de viabilidad | Un fotograma de la mesa con la cruz de luz en R3F y en Cycles, con la misma cámara. Comparar en la Fase 04 |

**E2 · Atravesar la pantalla (acto I → II)**

| Campo | Contenido |
|---|---|
| Referencia | Loop V01-B (alinear 4 vértices) · boceto 1D |
| Resultado | La cámara entra en la pantalla sin corte visible y la rejilla de píxeles se vuelve suelo |
| Descomposición | Empuje de cámara · contenido de pantalla que crece hasta llenar el cuadro · la geometría de la pantalla deja de verse · la rejilla de píxeles aparece a una escala concreta |
| Code-first | En R3F, la pantalla es un plano con un *render target* (una escena dentro de la escena). Al llenar el cuadro se cambia a la escena interior con la misma matriz de cámara. Rejilla de píxeles en shader (`fract(uv * res)`) que se desvanece con la distancia |
| Especializada | Composición en Fusion o AE con *camera mapping* |
| Híbrida | Fondo de Blender y cambio de escena en Remotion |
| Trade-offs | Code-first da continuidad matemática exacta (sin "costura"), que es justo lo difícil a mano |
| Recomendación | **Code-first.** Es el efecto donde el código supera a la herramienta |
| Prueba | Escena mínima: plano con *render target*, empuje de 1 s y comprobación de que no hay salto de escala en el cambio |

**E3 · Ventanas 2.5D con orientación común (actos III–IV)**

| Campo | Contenido |
|---|---|
| Referencia | Linear I01 · SPEC-001 (FrameShell, CameraRig) |
| Resultado | Varias ventanas en profundidad, ordenadas, con foco en una y periferia atenuada |
| Code-first | DOM o SVG con `perspective` y `transform-style: preserve-3d` en Remotion, o planos en R3F con texturas DOM. Oclusión por orden Z, luz de borde por gradiente, DOF con desenfoque por capa |
| Recomendación | **Code-first** (DOM/CSS 3D). No necesita motor 3D. R3F solo si comparte cámara con E1/E2 |
| Prueba | 5 ventanas con cámara en arco: ver si la profundidad se lee sin rotaciones sueltas |

**E4 · Cursores coreografiados con personalidad (acto III y UI)**

| Campo | Contenido |
|---|---|
| Referencia | FigJam REF-005 · Loop V02-A · personaje de REF-011 |
| Resultado | Movimiento humano creíble y una identidad por persona |
| Code-first | Trayectorias Bézier con parametrización por longitud de arco · *easing* asimétrico · micro-correcciones de ruido con semilla · pausa antes del clic · etiqueta con *spring* de seguimiento. Un perfil por personaje (velocidad, vacilación) |
| Recomendación | **Code-first** (SVG en Remotion). En la UI real, los cursores remotos reales de A3 como prueba |
| Prueba | Un mismo recorrido con 3 perfiles: ¿se distinguen los personajes sin etiqueta? |

**E5 · Convergencia escultórica (acto IV, clímax)**

| Campo | Contenido |
|---|---|
| Referencia | Atelier Cologne / FutureDeluxe REF-012 (vía análisis del lote 04) |
| Resultado | Los fragmentos se funden en un volumen único y suave, y después se separan en tarjetas de AFFiNE |
| Descomposición | Primitivas (bloques redondeados) · fusión suave entre volúmenes · material mate con oclusión ambiental · luz clave coherente con E1 · cámara que orbita poco |
| Técnicas | (a) **SDF con raymarching** en un *fragment shader*: `smin()` (unión suave) entre cajas redondeadas. Es la fusión exacta del efecto, con un coste por píxel alto · (b) *Marching cubes* (Three.js lo incluye en sus ejemplos) sobre metaballs: malla real, compatible con la iluminación estándar · (c) *Morph targets* entre mallas preparadas: barato, pero la topología tiene que coincidir · (d) Blender Geometry Nodes + Cycles por script |
| Trade-offs | (a) la mejor estética y control matemático, pero sin GPU es lento y hay que escribir la iluminación · (b) más simple, menos fino · (d) máxima calidad de luz, pipeline aparte |
| Recomendación | **(a) SDF en GLSL dentro de R3F**, con (d) como alternativa si la luz no convence. Es el único efecto donde escribir un shader propio está justificado |
| Prueba | Tres cajas redondeadas fundiéndose con `smin` en 2 s, renderizadas a 1080p. Medir el tiempo por fotograma en el equipo del estudio |

**E6 · Page → Edgeless editorial (acto V)**

| Campo | Contenido |
|---|---|
| Hecho | AFFiNE **no anima** este cambio; el documento pasa a ser una nota (validación F2) |
| Resultado | El espectador ve que el documento "se abre" al lienzo sin pensar que es una función animada |
| Code-first | Fotograma final de la grabación Page → réplica DOM (FLIP: medir posiciones de los bloques antes y después) → animar → fundido sobre la grabación Edgeless, alineada por los 4 vértices de la nota |
| Recomendación | **Híbrida** (grabación + réplica). Llevar una marca editorial de que es una transición del vídeo (ritmo, cámara), no de la app |
| Prueba | 3 s con la captura EV de Page y la de Edgeless: ¿se ve la costura? |

**E7 · Mapa mental que se construye y pasa a Kanban (acto V)**

| Campo | Contenido |
|---|---|
| Hecho | No hay morph de mapa a tabla en AFFiNE. El arrastre a Done es manual (A4) |
| Code-first | Layout con `d3-hierarchy` (determinista) · ramas como trazados SVG revelados con `strokeDashoffset` · entrada escalonada con `spring` (efecto 7) · réplica Kanban con FLIP para el traspaso editorial |
| Recomendación | Grabación real para la prueba (IA o manual) y réplica solo en el puente mapa → tabla, con un corte motivado |
| Prueba | El mapa "Launch v2.0" con 4 ramas en SVG frente a la grabación EV: ¿coinciden la geometría y la tipografía? |

**E8 · Tipografía cinética con cambio de peso**

| Campo | Contenido |
|---|---|
| Code-first | Fuente variable (eje `wght`) animada con `font-variation-settings` · revelado por máscara SVG o `clip-path` · métricas medidas para que el texto no "baile" al cambiar de peso |
| Dependencia | La fuente de AFFiNE en su código (por verificar si es variable y su licencia). Si no, una variable libre parecida |
| Recomendación | **Code-first** puro |

**E9 · Revelado del símbolo (acto VI)**

| Campo | Contenido |
|---|---|
| Code-first | SVG del símbolo (código de AFFiNE) · trazo dibujado o máscara · aparición por la grieta de luz (O3) con un *bloom* sutil · alineación óptica (Parallel V05-C) |
| Bloqueo | Confirmar el uso de marca (C7) |
| Recomendación | **Code-first** puro |

**E10 · Recomposición de formatos (efecto 8)**

| Campo | Contenido |
|---|---|
| Code-first | Las composiciones de Remotion están parametrizadas por `width` y `height`: cada plano declara su encuadre 16:9, 9:16 y 1:1 (O6). FFmpeg para codificar y para subtítulos o texto quemado si hace falta |
| Recomendación | Diseñarlo en el storyboard, no recortar después |

### 10.3 Resumen de viabilidad

| Efecto | Code-first | Necesita motor especializado | Recomendación |
|---|---|---|---|
| E1 Laptop física | Sí, en estilo editorial | Sí, en fotorrealista (Cycles por script) | Decidir el estilo |
| E2 Atravesar pantalla | **Mejor que a mano** | No | Code-first |
| E3 Ventanas 2.5D | Sí | No | Code-first |
| E4 Cursores | Sí | No | Code-first |
| E5 Convergencia | Sí (shader SDF) | Alternativa: Geometry Nodes | Code-first con alternativa |
| E6 Page → Edgeless | Sí (réplica) | No | Híbrido grabación + réplica |
| E7 Mapa → Kanban | Sí | No | Híbrido |
| E8 Tipografía | Sí | No | Code-first |
| E9 Símbolo | Sí | No | Code-first (licencia de marca aparte) |
| E10 Formatos | Sí | No | Code-first desde el storyboard |

**Limitaciones del stack hoy:**

- No hay proyecto de código.
- No hay GPU en este entorno.
- Falta verificar la licencia de Remotion para el tamaño del equipo.
- Ninguna técnica está probada todavía en este proyecto.

### 10.4 Investigación todavía pendiente

- Rendimiento real de un SDF a 1080p en el equipo del estudio.
- Cómo capturar la UI real de AFFiNE fotograma a fotograma (Playwright con tiempo controlado, o grabación a 60 fps y re-muestreo).
- Qué tokens y componentes de AFFiNE se pueden reutilizar en la réplica.
- La fuente de AFFiNE y su licencia.
- Determinismo de la física de *spring* entre renders.

---

## 11. Plan propuesto para las fases 2–4

**Fase 02 · Dirección creativa**

1. Fijar la base narrativa: fusión del guion y los 6 actos alrededor del objeto conductor (O1), con el presupuesto de tiempo en 45 s.
2. Resolver el orden "plan / lienzo" (G2).
3. Fijar el pipeline grabación + réplica (G3).
4. Matriz referencia → acto → principio → lo que no se copia.
5. Reglas de luz, material y color que unan el mundo físico y el digital (O3, punto ciego 3).
6. Actualizar las reglas de estilo como propuesta: 3D, partículas, mundo físico.
7. Elegir el estilo de la laptop (E1).

**Fase 03 · Storyboard**

- Bocetos SVG con el pipeline existente, sin IA.
- Una ficha técnica por plano: tiempo, cámara, encuadre 9:16 y 1:1, efecto E1…E10 y fuente de verdad (grabación o réplica).
- El acto I existente se revisa contra la Fase 02, no se da por aprobado.

**Fase 04 · Styleframes**

- 4–6 fotogramas clave: mesa con luz, umbral de la pantalla, convergencia en 3 estados, UI real, símbolo.
- Se hacen con las capturas EV y bocetos en código o vectoriales.
- Solo se genera con IA si lo pedís expresamente.

**Antes de la Fase 04:**

- Recibir las capturas A1–A5 o aceptar EV-01…15 como base.
- Decidir si las pruebas de viabilidad de §10 entran en la Fase 04 o esperan a motion. El workflow las excluye de las fases 1–4 salvo autorización.

---

## 12. Decisiones que requieren aprobación

| # | Decisión | Opciones | Recomendación |
|---|---|---|---|
| D1 | Base narrativa | Guion · V4 · 6 actos · **fusión con objeto conductor (O1)** | Fusión |
| D2 | Orden del clímax | Nota → plan → lienzo (workflow) · nota → lienzo → plan → envío (guion) | Guion: termina en "Ship" con el lienzo como espacio que lo contiene todo. Pero es decisión vuestra |
| D3 | Pipeline de UI | Solo grabación (28-nov) · **grabación + réplica en código** | Grabación + réplica. Es una modificación de una decisión aprobada, así que pide firma explícita |
| D4 | Estilo del mundo físico | **Editorial** (WebGL) · fotorrealista (Blender por script) | Editorial |
| D5 | "Distintas aplicaciones" en el caos | Ventanas genéricas sin marca (estrategia l. 63) · apps reconocibles | Genéricas |
| D6 | Reglas de estilo | Mantener [efectos.md](../efectos.md) · revisarlas para el mundo físico y la escultura | Revisar en la Fase 02 |
| D7 | Duración | 45 s · 60 s | 45 s, si se aprueba O1 (permite fusionar III–IV) |
| D8 | Último cuadro y aviso | Solo el símbolo con el aviso antes · símbolo con aviso | Aviso legible antes, más la descripción |
| D9 | Uso del símbolo de AFFiNE | SVG del código, solo para portafolio · no usarlo | Portafolio con aviso, si lo confirmáis |
| D10 | Quién firma las DEC | — | Nombrar a una persona |
| D11 | Referencias Stripe y Lovable | Aportarlas · seguir sin ellas | Aportar los tramos concretos |

---

## Crítica creativa y puntos ciegos

1. **¿Qué está funcionando realmente?**
   - La verdad de producto (validación funcional).
   - El vocabulario de principios (orientación común, línea = relación, 4 vértices).
   - El caso "Launch v2.0" con doble lectura.
   - La cruz de luz como motivo.
2. **¿Qué sigue siendo genérico?**
   - La secuencia laptop → pantalla → ventanas flotantes → cursores → zoom.
   - El cierre "logo + URL" del guion.
   - Usar "escultura" solo como estética.
3. **¿Qué decisión limita el potencial?** "UI real **grabada**" como única vía (G3). Impide el morph, la convergencia y la legibilidad, que son lo que vende la pieza.
4. **¿Qué no estamos viendo?**
   - Que no hay un objeto que el espectador siga de principio a fin.
   - Que el mundo físico no tiene reglas de luz compartidas con la UI.
   - Que el 9:16 hay que diseñarlo, no recortarlo.
5. **¿Qué oportunidad eleva sustancialmente el vídeo?** O1 + O4: **la misma idea cambia de forma** (nota de papel → fragmentos → escultura → bloque → lienzo → plan), con la luz como hilo. Así la tesis "every shape of an idea" se ve, no se dice.
6. **¿Qué eliminar o simplificar?**
   - Fusionar los actos III y IV en uno (fragmentación → convergencia).
   - Bajar de 7 a 4 funciones en el acto V.
   - Quitar los cursores que no cambian nada.
7. **¿Riesgos en la Fase 02?**
   - Decidir la estructura sin firma (G11).
   - Que la réplica se confunda con la app.
   - Diseñar el acto I antes de fijar las reglas de luz.
8. **¿Qué recomendaría con libertad?**
   - Narrativa de 5 movimientos en 45 s: papel → pantalla → fragmentos que convergen → AFFiNE real (lienzo, mapa, Kanban, con colaboración) → símbolo en la luz.
   - Pipeline Remotion + R3F + réplica DOM.
   - Laptop editorial.
   - Shader SDF propio solo en el clímax.
9. **¿Qué necesita aprobación?** D1, D2, D3 y D10 antes de empezar la Fase 02. El resto puede decidirse durante ella.
10. **¿Qué posibilidades técnicas faltan por investigar?**
    - Captura determinista de la UI real de AFFiNE fotograma a fotograma.
    - Reutilizar componentes y tokens de AFFiNE en la réplica.
    - Rendimiento del SDF sin GPU frente a con GPU.
    - La luz de ventana persistente como *light probe* compartida entre el 3D y la UI 2D.
    - Si Stripe y Lovable aportan una gramática de cámara o de construcción que cambie E2 o E7.

---

## Cierre

- **Estado:** completada, requiere revisión.
- **Entregables:** `docs/direccion-cinematografica/PHASE_01_AUDIT_REPORT.md` (este archivo, nuevo). No se ha modificado ningún archivo existente.
- **Decisiones:** ninguna tomada. Las 11 pendientes están en §12.
- **Puntos ciegos:** 14 (§7). Los críticos: no hay un objeto conductor (2), la grabación no se transforma (G3) y no hay narrativa firmada (G1, G11).
- **Recomendación:**
  1. Aprobar D1, D2, D3 y D10.
  2. Aportar Stripe y Lovable si es posible.
  3. Autorizar la Fase 02.
- **Aprobación requerida:** que el equipo valide este diagnóstico y las decisiones D1, D2, D3 y D10 antes de abrir la Fase 02.
