# Fase 02 · Análisis de referencias e integración con la narrativa v2

**Fecha:** 25-dic-2026. **Estado:** propuesta. No modifica código ni documentos existentes.
**Cruza con:** [narrativa-v2.md](narrativa-v2.md) (pendiente de aprobación).

## 0. Qué he podido ver y qué no

| Referencia | Enlace | ¿Accesible desde aquí? | Base de este análisis |
|---|---|---|---|
| Linear Releases | youtu.be/6dIwFoQ0eVg | No | Lote 01 §2: dos fotogramas fijos (I01, I02) analizados por el equipo |
| Linear Agent | youtu.be/mRql2VJ99gM | No | Lote 02 §3: grabación de 43 s, desglose por segundos |
| Linear Insights | launchscene.app | No | Lote 02 §2: grabación de 34 s y 2 fotogramas |
| Notion 3.0 Agents | youtu.be/R1cF4T4lgI4 | No | Lote 02 §4–5: grabación de 84 s, desglose por segundos |
| Atelier Cologne · FutureDeluxe | futuredeluxe.com/work/atelier · vimeo.com/796299839 (making of) | **Web: sí (8 imágenes fijas).** Vimeo: no, pide iniciar sesión | Lote 04 + **imágenes vistas directamente** (§1.6). Movimiento sin analizar |
| Microsoft Loop, FigJam, Bloom, Parallel | — | No | Lote 01 (grabaciones locales) |
| **Stripe / Studio Arva** | studio-arva.com/work/stripe | **Sí: vídeo de 10 s descargado de la web del estudio** | **Análisis propio fotograma a fotograma** (§1.6) |
| **Lovable 2.0, Figma Config 2024, Dropbox Logo** | YouTube / Vimeo | No | **Sin análisis. No digo nada de ellas** |

**Límite importante:** con la red ya abierta, YouTube sigue sin poder descargarse (sirve los vídeos desde servidores que no se pueden autorizar uno a uno) y Vimeo pide iniciar sesión. **Solo he visto directamente el vídeo de Stripe y las imágenes de Atelier.** Lo que sigue se basa en los análisis por segundos que el equipo hizo sobre las grabaciones privadas. Cito tiempos de esas grabaciones locales, no de los originales. Donde el análisis no acredita algo (por ejemplo, un morph continuo), no lo doy por hecho.

---

## 1. Análisis por referencia (prioritarias)

### 1.1 Linear Releases · REF-001

| Dimensión | Hallazgo |
|---|---|
| Composición y cámara | Tres paneles en diagonal ascendente con **una sola orientación común**. El mayor entra cortado por el borde. Amplio espacio negativo arriba a la izquierda. Dos fotogramas fijos no permiten acreditar un movimiento de cámara |
| Transiciones | Sin evidencia (solo hay fotogramas fijos) |
| Interfaces y cursores | Las curvas viven **dentro** del sistema de coordenadas de cada panel. Sin cursores |
| Ritmo y jerarquía | Un ancla central y una periferia en penumbra. Una línea central más luminosa; las rutas periféricas se apagan |
| Luz y material | Fondo negro, luz de borde fina y diferencias de foco. La profundidad sale de tamaño, oclusión, borde y foco, **no de rotaciones sueltas** |
| Funciones SaaS | No explica funciones, comunica un **sistema conectado**. Las rutas Bézier que convergen son la metáfora de "integrar lo disperso" |

**Mecanismo reinterpretable:** *la línea es relación*. Cada línea que dibujemos tiene que conectar dos datos reales del plan.

### 1.2 Linear Agent · REF-009

| Dimensión | Hallazgo |
|---|---|
| Composición y cámara | UI en perspectiva (superficie inclinada) durante todo el vídeo. La profundidad queda por debajo de la legibilidad |
| Transiciones | 24,5 s → 25 s: **corte** entre el documento y el diagrama, sin morph. El cambio de representación se resuelve con montaje, no con interpolación |
| Interfaces | Construcción progresiva (25–30 s): **primero la estructura (cajas, líneas), luego los rótulos**. Lo que ya está visible **no se recoloca** |
| Ritmo | Unos 24 s de contexto (instrucción → respuesta → documento) y **5 s de construcción** como clímax. Cierre de unos 6 s |
| Luz y material | Interfaz oscura, rutas finas. Sin efectos añadidos |
| Funciones SaaS | Causalidad: instrucción → resultado intelectual visible, no un indicador de carga |

**Mecanismo:** *estructura antes que detalle, y el ancla no se mueve*.

### 1.3 Linear Insights · REF-008

| Dimensión | Hallazgo |
|---|---|
| Composición y cámara | **Franja diagonal de nitidez**: centro nítido y extremos difusos. Cambio de escala **universo → detalle** (00–08 s) |
| Transiciones | Barras → dispersión → barras → puntos (12–20 s) con **composición diagonal constante**. Cambia el código visual y se mantiene el anclaje espacial. Morph continuo no acreditado |
| Interfaces | Tarjeta de detalle sobre la visualización (23 s), seguida de una vista dimensional del sistema (24–26 s): detalle → contexto |
| Ritmo | Bloques de unos 4 s. Al final baja la intensidad: pocos puntos y espacio negativo (20–22 s) antes del cierre (28–34 s) |
| Luz y material | Puntos nítidos en la franja de interés y discos grandes suaves en la periferia. **Sin resplandor general** |
| Funciones SaaS | Primero el concepto (título) y después el objeto; la información compleja conserva el orden |

**Mecanismo:** *el foco elige qué importa dentro del ruido* y *cambiar de representación sin perder la posición*.

### 1.4 Notion 3.0 Agents · REF-010 / REF-011

| Dimensión | Hallazgo |
|---|---|
| Composición y cámara | Alterna **UI real enmarcada** con **insertos editoriales sobre fondo limpio** (el prompt aislado, 46–52 s) |
| Transiciones | El elemento editorial **siempre vuelve al producto** (21–22 s, 35–36 s) |
| Interfaces y cursores | **Macro tipográfico** del texto escribiéndose con su cursor (23–24 s): la intención del usuario es el foco. El personaje cambia de expresión según el estado (Thinking → Crafting, 32–34 s) **sin perder identidad** |
| Ritmo | Ciclos de unos 10–12 s: necesidad → orden → proceso → resultado en contexto |
| Luz y material | Plano, gráfico, sin 3D completo. Fondo de color como marco |
| Funciones SaaS | La IA se explica como **causa → consecuencia verificable** (tabla con estados poblados, 44 s), nunca como promesa abstracta |

**Mecanismos:** *el macro tipográfico de la intención*, *un personaje de identidad constante con estados* y *el inserto editorial que regresa a la UI*.

### 1.5 Atelier Cologne · FutureDeluxe · REF-012

| Dimensión | Hallazgo (solo imágenes fijas y texto del caso) |
|---|---|
| Composición y cámara | Un ancla principal con elementos asociados. Siluetas legibles, horizonte difuso, plano receptor con reflejo bajo. **Movimiento no analizado**: el making of (vimeo 796299839) está pendiente |
| Transiciones | Sin evidencia |
| Concepto | **Vocabulario modular**: cada nota del perfume es un módulo con rasgos persistentes que se combina en esculturas distintas **sin perder identidad** |
| Luz y material | Luz de área amplia, contraluz para el contorno, materiales diferenciados (2–3 familias), entorno que da escala sin competir |
| Funciones SaaS | No aplica. Aporta la **traducción de lo intangible** (la idea) a algo físico |

**Mecanismo:** *módulos con identidad persistente que se recombinan*. La misma unidad de información se reconoce antes y después de cambiar de forma.

### 1.6 Evidencia vista directamente (25-dic, tras abrir la red)

**Stripe · Studio Arva.**
- Vídeo de 10 s (800 × 450) descargado de la propia web del estudio (`studio-arva.com/he/media/stripe.mp4`).
- Lo he analizado fotograma a fotograma, a 2 fps.
- Es un **concepto no encargado por Stripe**, igual que nuestro proyecto, y el estudio dice que está hecho en código.

| Tiempo | Qué se ve | Mecanismo |
|---|---|---|
| 0–1,5 s | *"Wait…"*: las letras se asientan una a una sobre un escenario azul marino, con fichas de divisas flotando en profundidad y desenfocadas | **La tensión es el pensamiento del usuario**, escrito en tipografía cinética |
| 1,5–3,5 s | *"Did it go through?"*: entra palabra a palabra con cambio de color (blanco → violeta) | La pregunta del usuario es el gancho |
| 3,5–4 s | El texto **se inclina hacia el fondo** con desenfoque de movimiento y, en el mismo gesto, entra un teléfono inclinado | **El texto entrega el plano al producto** sin corte |
| 4–6 s | Teléfono frontal. El importe cambia **en el sitio**: $28.80 → €26.50 → ¥4,280. Teléfonos desenfocados en los bordes | **Una función se muestra como un cambio de dato in situ**, sin explicarla |
| 6–7,5 s | Toque en "Pay": onda de toque y *spinner*. No hay cursor | Interacción mínima y clara |
| 7,5–8,5 s | "Payment successful" ✓ | Resolución de la pregunta inicial |
| 8,5–10 s | La cámara se aleja: una fila de teléfonos en arco y *"Get paid"* | **La resolución escala** (de uno a muchos) y cierra con el mensaje |

**Lección clave:** en 10 s cuenta una emoción completa, de ansiedad a alivio, con una pregunta, una respuesta y una consecuencia. Es **la misma forma que nuestra premisa**, de caos a calma.

**Atelier · FutureDeluxe.** 8 fotogramas fijos de la web del estudio. El vídeo de Vimeo pide iniciar sesión.

| Observación | Mecanismo |
|---|---|
| Un solo objeto protagonista, suspendido y centrado, con mucho espacio vacío | Jerarquía absoluta: un ancla por plano |
| **Fragmentos de madera suspendidos formando un racimo con silueta legible** | **El caos puede ser bello y legible** si los fragmentos forman una silueta |
| **Volúmenes brillantes fundiéndose entre sí** | Fusión de formas (técnica: SDF con unión suave, ficha E5) |
| Fondos en degradado pastel (gris, malva, lavanda), reflejo suave en el suelo, a veces un horizonte | **Calma visual**: atmósfera limpia que da escala sin competir |
| Una luz principal suave; materiales distintos (humo, tela, madera, piel brillante) | Variedad de material dentro de una luz coherente |

---

## 2. Mecanismos transversales

1. **Orientación común.** Todo lo que está en profundidad comparte un mismo plano de referencia (Linear Releases).
2. **La línea es relación.** Una línea solo aparece si conecta datos (Linear Releases).
3. **Estructura antes que detalle. Lo visible no se recoloca** (Linear Agent).
4. **El foco elige** dentro de la densidad (Linear Insights).
5. **Cambiar de representación con anclaje espacial.** Corte motivado, no morph inventado (Insights y Agent).
6. **Causalidad visible:** necesidad → acción → resultado en contexto (Notion).
7. **Personaje = identidad constante, expresión variable** (Notion).
8. **Identidad persistente del módulo** a través de las transformaciones (Atelier).
9. **Bajar la intensidad antes de la marca** (Insights y Parallel).

**Lo que no se copia:**

- el tema oscuro y el brillo de Linear;
- la cara y los accesorios de Notion;
- la botánica, las esferas y la paleta de Atelier.

El tema claro de AFFiNE sigue siendo la base.

---

## 3. Integración con la narrativa v2: propuestas concretas

### Acto I · El ruido (0–12 s), pantalla partida

| Propuesta | Mecanismo | Escena | Técnica (code-first) |
|---|---|---|---|
| **P1 · El foco que busca** | Franja de nitidez (Insights) | Cada mitad está saturada y desenfocada en general. Una franja de nitidez recorre la mitad de Leo y se detiene en "launch date?"; luego recorre la de Ava y se detiene en "Dec 12". El espectador entiende **los dos datos que deberían estar juntos** | Desenfoque por capa (CSS `filter: blur` animado por fotograma) y una máscara degradada para la franja |
| **P2 · Macro de intención** | Macro tipográfico (Notion) | Primerísimo plano: Leo escribe "launch date?" con su cursor. Es el único plano cerrado del acto. Corte a la mitad de Ava | Texto real en DOM con caret, escala de cámara 3–4× |
| **P3 · Cursores-personaje** | Identidad constante y estados (Notion / SPEC-011) | El cursor de Leo va recto, constante, con *typing*. El de Ava va en arco, con pausas y *hesitate*. En el caos, los dos muestran el estado "Atención" sin llegar a "Resultado" | Perfiles de movimiento (Bézier con parámetro por longitud de arco, *easing* asimétrico, micro-ruido con semilla) |
| **P4 · Densidad que crece** | Insights, a la inversa | El acto I acelera: cada 3 s se duplican los elementos (avisos, pestañas) | Escalado de densidad por guion de datos, sin partículas |

### Transición I → II (≈12 s): la línea se cierra

| Propuesta | Mecanismo | Escena | Técnica |
|---|---|---|---|
| **P5 · La línea divisoria se vuelve línea de relación** | Bézier convergentes (Linear Releases) | La línea vertical que separa las mitades **se curva y se convierte en la flecha** que une "launch date?" con "Dec 12". El antagonista se transforma en la solución. Mientras se cierra, los fragmentos útiles de cada lado viajan por curvas hacia el centro y los inútiles se apagan en la periferia | Trazados SVG cúbicos animados con `strokeDashoffset`; los extremos anclados a los datos |

**Es la imagen nueva más fuerte del análisis.** Resume la premisa en un solo gesto.

### Acto II · El encuentro (12–30 s)

| Propuesta | Mecanismo | Escena | Técnica |
|---|---|---|---|
| **P6 · Dos caras de una hoja** | Orientación común (Releases) y vuelta al frontal para leer (Atelier) | En el giro (≈18 s), la cámara se inclina unos 12° y muestra **Page y Edgeless como dos planos paralelos del mismo objeto** (dos interfaces, un lugar). Vuelve al frontal y deja la UI real legible | Captura del editor real (D3) en las dos vistas, montada como dos planos en DOM 3D o R3F con la misma orientación |
| **P7 · Los párrafos de Leo no cambian de identidad** | Módulo persistente (Atelier) | Product, Marketing, Demo y Launch day mantienen texto, color e ID al pasar de la lista en Page a la nota en Edgeless y, después, a las ramas del mapa y las tarjetas del Kanban. El espectador **siempre reconoce las cuatro unidades** | Cada unidad es un objeto con ID estable en los datos del vídeo. El mismo ID manda en la réplica editorial y en el editor real |
| **P8 · Colaboración visible, no decorativa** | FigJam y Loop V02-A | Los cursores solo aparecen al cambiar algo. Ava dibuja la flecha y en ese instante se ilumina el párrafo de Leo al que apunta | Resaltado sincronizado (evento → realce de 400 ms) |

### Acto III · El orden (30–45 s)

| Propuesta | Mecanismo | Escena | Técnica |
|---|---|---|---|
| **P9 · El mapa se construye como en Linear Agent** | Estructura antes que detalle | Primero el nodo central y las 4 ramas vacías (1,5 s), después los rótulos uno a uno (2 s). Nada se recoloca | Mapa real creado por script en el editor (D3). La coreografía de aparición se controla por fotograma |
| **P10 · Causalidad de la IA (si A2)** | Notion | Inserto editorial: el prompt "Launch v2.0 — what do we need to ship?" aislado sobre fondo limpio, estado breve de proceso y vuelta a la UI con el mapa | Inserto en DOM, con retorno por alineación de 4 vértices (Loop) |
| **P11 · Mapa → tabla → Kanban con anclaje** | Cambio de representación con anclaje (Insights) y corte (Agent) | **No** se inventa un morph de mapa a tabla, que no existe en la app. Corte motivado, con las cuatro unidades en la misma zona del cuadro y la misma diagonal | Corte con *match* de posición; las tarjetas entran con *spring* |
| **P12 · Calma = baja intensidad** | Final de Insights y Parallel | Plano general lento, el 60 % del cuadro vacío, un solo acento ("Launch day"). Mensaje y símbolo con alineación óptica | Una curva de cámara única de unos 5 s |

### Propuestas nacidas de la evidencia directa (Stripe y Atelier)

| Propuesta | Mecanismo | Escena | Técnica |
|---|---|---|---|
| **P13 · La pregunta como gancho** | Pensamiento del usuario en tipografía (Stripe) | El vídeo abre con la pregunta de Leo, *"launch date?"*, en tipografía cinética. **Es la pregunta que el vídeo responde** cuando la flecha de Ava la une con "Dec 12" (P5) | Revelado letra a letra con máscara y fuente variable (E8) |
| **P14 · El texto entrega al producto** | Inclinación del texto hacia el fondo (Stripe) | Cada texto sale inclinándose hacia la profundidad, y en ese gesto entra el siguiente plano de UI. No hay cortes secos entre texto y producto | Transformación 3D del texto con desenfoque de movimiento, en el mismo fotograma que la entrada |
| **P15 · Dos interfaces in situ** | Cambio de dato in situ (Stripe, divisas) | En el acto II, el mismo documento cambia **en el mismo sitio del cuadro**: Page → Edgeless → Page → Edgeless, con el ritmo de la música. Así se ve "dos interfaces en un mismo lugar" sin explicarlo | Capturas del editor real (D3) alineadas por 4 vértices y cambio sincronizado con los golpes |
| **P16 · Caos con silueta** | Fragmentos suspendidos (Atelier) | Al cerrarse la línea (P5), los fragmentos de las dos mitades quedan **medio segundo suspendidos** en un racimo con silueta legible y luego encajan en la ventana única | Fragmentos en DOM o R3F con cámara de poco recorrido, luz suave, sin brillos |
| **P17 · La calma tiene atmósfera** | Fondo pastel y reflejo (Atelier) | El cierre (mensaje y símbolo) sobre un degradado claro con un reflejo suave en el suelo: la calma también se ve en el material | Degradado y reflejo en shader o CSS; contraste AA para el texto |

---

## 4. Mejoras para la narrativa v2

1. **Añadir P5 como plano clave.** La línea que separa se convierte en la línea que une. Da a la v2 su imagen memorable, que le faltaba.
2. **Añadir P7 como regla.** Las cuatro unidades del plan tienen identidad persistente en todo el vídeo. Es lo que Atelier hace con las notas del perfume.
3. **Ajustar el ritmo según Linear Agent.** El clímax de construcción dura unos 5 s y el contexto le da sentido. Nuestro giro (18 s) llega tras 6 s de contexto en AFFiNE, una proporción coherente.
4. **Un solo macro tipográfico (P2)** y un solo inserto editorial (P10). Más insertos romperían la continuidad.
5. **Sin cara para los personajes.** Su identidad está en el movimiento del cursor (P3). Tomamos de Notion el principio, no el dibujo.

## 5. Riesgos

| Riesgo | Control |
|---|---|
| Atribuir a las referencias algo que no he visto | Todo lo de arriba sale de análisis escritos con tiempos de grabaciones locales. Hay que validarlo con los vídeos |
| P6 (dos planos) parezca una función de AFFiNE | Dura menos de 2 s y es claramente un movimiento de cámara. Después, UI frontal real |
| P1 (desenfoque) ensucie la legibilidad | El desenfoque solo va en el acto I, que es el caos. En los actos II–III, nitidez total |

## 6. Siguiente paso

1. **Acceso a los vídeos.** Lo más fiable es que subáis a la sesión los archivos que ya tenéis en la copia privada. Puedo extraer fotogramas con FFmpeg y verlos. La otra vía es abrir la red a esas webs (se pide aparte).
2. **Analizar las 4 referencias sin análisis** (Lovable, Figma Config, Dropbox, Stripe) y el making of de Atelier.
3. Con la v2 y estas propuestas aprobadas: reglas de luz, color y cámara (Fase 02) y luego el storyboard.
