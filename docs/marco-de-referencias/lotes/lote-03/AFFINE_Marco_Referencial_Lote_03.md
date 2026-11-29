# AFFiNE — Marco referencial audiovisual | Lote 03 consolidado

**Fase 03 · Audiovisual Research · Dirección creativa e ingeniería audiovisual**  
**Fecha:** 29 de noviembre de 2026 · **Versión:** 1.0 (consolidación de los lotes 01 y 02)  
**Destino exclusivo:** `rafnellm/Affine-Animation` · rama `docs/estrategia-y-guion` · `docs/marco-de-referencias/`.  
**Estado:** documentación y selección de recursos; no constituye aprobación de producción. Concepto independiente, sin afiliación con AFFiNE.

## 0. Instrucción de lectura y alcance

Este Lote 03 reúne los dos lotes anteriores íntegramente. No es un tercer análisis independiente ni añade material audiovisual nuevo. Los dos informes originales se conservan completos y sin resumir, en las partes A y B. Este encabezado es el marco operativo consolidado: prevalece sobre instrucciones de publicación redundantes de los lotes originales. Las especificaciones y decisiones anteriores conservan su estado; ningún efecto, parámetro o storyboard queda aprobado por el hecho de consolidarlo.

**Inventario:** 9 grabaciones MOV, 4 imágenes JPEG, 11 especificaciones locales, 53 elementos de imagen en el informe HTML (incluidas hojas de contacto). Los tiempos de los clips son locales a las grabaciones; no equivalen a timecodes del video original. Las pruebas de producto, mediciones de curvas originales y análisis de audio siguen pendientes según los informes originales.

## 1. Índice unificado de recursos y estado

| ID de lectura consolidada | ID original (preservado) | Fuente | Recurso y aplicación candidata | Estado |
|---|---|---|---|---|
| A-01 | Lote 01 / L01 | Linear Releases | Marcos escalonados, entradas, rutas Bézier, convergencia y profundidad | Estudio priorizado; tratamiento pendiente |
| A-02 | Lote 01 / L02 | Microsoft Loop + Linear | Marco persistente y cámara 2.5D para Page → Edgeless | Propuesta |
| A-03 | Lote 01 / L03 | Microsoft Loop | Extracción de nota por capas, identidad y oclusión | Propuesta |
| A-04 | Lote 01 / L04 | Bloom | Narrativa visual de IA y trazabilidad de la interacción | Propuesta |
| A-05 | Lote 01 / L05 | FigJam | Coreografía de herramientas, cursores y colaboración | Propuesta |
| A-06 | Lote 01 / L06 | Parallel Index | Campo de información, retículas, densidad y resolución gráfica | Propuesta |
| A-07 | Lote 01 / L07 | Parallel Index | Física, gravedad y reorganización como alternativa editorial | Propuesta |
| B-01 | Lote 02 / L02-S01 | Linear Insights | Aparición progresiva de partículas semánticas | Recurso seleccionado; tratamiento pendiente |
| B-02 | Lote 02 / L02-S02 | Linear Agent | Construcción progresiva de mapas mentales y relaciones | Recurso seleccionado; tratamiento pendiente |
| B-03 | Lote 02 / L02-S03 | Notion Agents | Interacción de IA: intención, invocación, procesamiento y resultado | Recurso seleccionado; tratamiento pendiente |
| B-04 | Lote 02 / L02-S04 | Notion Agents | Personaje original, rig, expresiones y estados de actividad | Recurso seleccionado; diseño pendiente |

Los IDs A/B son únicamente ayudas de lectura, **no nuevos IDs globales del repositorio**. Cada I01, V01, L01, etc., se identifica siempre acompañado por su lote original. ChatGPT Work debe reutilizar IDs REF/SPEC/DEC que ya existan y crear nuevos solo cuando no haya equivalentes. No duplicar fichas ni decisiones previamente publicadas.

## 2. Integración transversal propuesta

| Familia | Recursos relacionados | Principio de integración |
|---|---|---|
| Espacialidad y continuidad | A-01, A-02, A-03 | Marcos coherentes, identidad persistente, cámara común, foco y extracción de contenido. Priorizar prototipo del despliegue cuando se autorice. |
| Sistemas de información | A-01, A-06, B-01, B-02 | Nodos y rutas semánticas, densidad controlada y formación progresiva de estructura. No confundir visualización editorial con UI real. |
| IA y personajes | A-04, B-02, B-03, B-04 | Mostrar acción y resultado verificables. Bloom aporta narrativa de procesamiento; Notion aporta lenguaje de interacción y personajes. Linear aporta construcción de relaciones. |
| Pizarra y colaboración | A-03, A-05, B-02 | Conectores, notas, selección e interacción fieles al comportamiento de AFFiNE. |
| Física editorial | A-07, B-01 | Usar solo cuando tenga propósito narrativo. Las partículas semánticas son una excepción propuesta a la restricción anterior de partículas decorativas; no revocarla globalmente. |

Conservar el clímax Page → Edgeless y la estructura de 45 s como baseline, no como storyboard nuevo aprobado. Resolver solapamientos entre técnicas mediante una sola acción dominante por beat. Las decisiones sobre cámara, personaje, paleta, música, duración y asignación a escenas siguen pendientes donde los lotes originales así lo indiquen. No convertir propuestas A/B ni tiempos de prototipo en mandatos definitivos.

## 3. Mandato consolidado para ChatGPT Work

1. Leer este Markdown completo. Usar exclusivamente `https://github.com/rafnellm/Affine-Animation.git`, rama existente `docs/estrategia-y-guion`, carpeta `docs/marco-de-referencias/`. No escribir en el repositorio de Martín. No sincronizar, fusionar ramas ni modificar el código de producción.
2. Comprobar HEAD, índice maestro, plantillas, especificaciones y decisiones ya registradas. Archivar este documento como Lote 03 consolidado; mantener los lotes 01 y 02 anteriores si ya existen. Si se han publicado fichas, enlazarlas y complementar únicamente información faltante, sin duplicar ni sobrescribir decisiones.
3. Separar fichas VIDEO/REF por fuente y tramo, SPEC por recurso y DEC por decisión, siguiendo el esquema vigente. Preservar íntegramente observaciones, interpretación, razonamientos, propuestas técnicas, timings locales, restricciones, dependencias y QA de las partes A y B. Registrar los parámetros no aprobados como candidatos.
4. Actualizar índice maestro, matriz de integración y registro de decisiones con trazabilidad a ambos lotes y a la selección expresa de los cuatro recursos de la parte B. Conservar el estado en discusión de las propuestas anteriores. Si hay contradicciones, registrar el conflicto, no resolverlo unilateralmente.
5. Los medios suministrados y el HTML de revisión son material de referencia para uso privado. No subir videos, imágenes, fotogramas ni el HTML al repositorio público sin autorización de redistribución y revisión de privacidad. Si no existe autorización, publicar únicamente Markdown propio, metadatos y enlaces, e indicar dónde se conservan las evidencias autorizadas. No incluir información personal, ventanas de llamada ni credenciales.
6. Verificar integridad, IDs, rutas, enlaces, estados, diff y commit remoto. Entregar SHA, enlace al directorio, lista de documentos publicados o reutilizados, recursos restringidos y conflictos pendientes. Si la escritura falla, comunicar el bloqueo sin declarar publicación ni intentar eludir permisos.
7. No ejecutar prototipos ni iniciar producción. Cuando se autorice a Claude Code, debe leer las fichas y decisiones vigentes, validar la UI real, proponer implementación y someter los resultados a QA. El marco guía la ejecución, pero no delega la aprobación creativa.

## 4. Documentación original íntegra

Las dos partes siguientes son copias textuales de sus respectivos Markdown. Se mantienen sus encabezados, IDs locales, registros, anexos y protocolos originales para preservar la trazabilidad. En caso de repetición operativa, aplicar el mandato consolidado de la sección 3.

---

<!-- INICIO PARTE A / LOTE 01 ORIGINAL -->

# AFFiNE — Marco referencial audiovisual | Lote 01

**Fase 03 · Audiovisual Research · Registro de dirección creativa e ingeniería**  
**Fecha:** 29 de noviembre de 2026 · **Versión:** 1.0 · **Estado:** EN DISCUSIÓN / no aprobado para producción.  
**Destino exclusivo:** `rafnellm/Affine-Animation` · rama `docs/estrategia-y-guion` · `docs/marco-de-referencias/`.  
**Naturaleza:** concepto de portafolio independiente, no afiliado a AFFiNE.

## 0. Mandato, alcance y evidencia

La intención expresada por el director creativo es estudiar minuciosamente los frames, su entrada, el comportamiento de líneas y elementos, y los efectos de las referencias aportadas para convertirlos en recursos de nuestra producción. No se trata de copiar películas ni de registrar únicamente enlaces. El análisis debe preservar qué se observa, por qué podría funcionar, qué queremos adaptar y cómo se probaría mediante código. La selección del material autoriza su estudio, no la adopción automática de todos sus elementos. La especial atención a marcos y entradas es una prioridad de investigación, no una aprobación de un tratamiento visual concreto. Ningún parámetro, escena, música o efecto de este documento se considera aprobado hasta confirmación expresa.

Se inspeccionaron los dos JPEG y los seis MOV suministrados. Los MOV son grabaciones de pantalla con reproductores, cursor del operador, posibles saltos y pausas, notificaciones y ventanas de llamada; se extrajeron secuencias de fotogramas con muestreo de 0,5–2 s y muestras adicionales de 0,25–0,5 s en tramos importantes. Todos los tiempos son relativos al archivo MOV, **no al video original**; las fronteras son aproximadas entre muestras. No se atribuye al diseño original el chrome del navegador, la barra de reproducción, las miniaturas al buscar, subtítulos del reproductor ni ventanas superpuestas. No se realizó escucha crítica del audio ni análisis frame a frame continuo: BPM, SFX, curvas originales, cámara exacta, velocidad original y software del autor quedan sin verificar. Las transiciones descritas a partir de estados consecutivos son inferencias cuando falta el recorrido intermedio. Los JPEG no acreditan movimiento ni timing. Las propuestas de ingeniería son nuestras, no una identificación del método de producción de la obra original.

## 1. Inventario y trazabilidad

Identificadores **locales del lote** (no reservar REF/SPEC/DEC globales hasta revisar el índice del repositorio). Los nombres originales permiten adjuntar las evidencias sin confundir archivos. Resolución de los seis clips: 832 × 464 px; la duración es la del contenedor, incluidos controles y pausas, no la de la obra. No usar el r_frame_rate del contenedor de la grabación como FPS creativo de origen.

| ID local | Archivo original | Duración | Obra identificada / procedencia |
|---|---|---:|---|
| I01 | `b5b9eaeb-35a7-42c7-9617-9981d88b521b(1).jpeg` | Imagen | Linear Releases, identificación por etiquetas de releases y contexto; original/timecode pendiente |
| I02 | `d105d79a-2536-4cf7-a0ef-fc3fa2eb2100(1).jpeg` | Imagen | Linear Releases, misma familia de diagramas; original/timecode pendiente |
| V01 | `062fbc3d-a3b5-4634-9054-5bc656d672ce.mov` | 22,80 s | Microsoft Loop; título/página y contenido de la captura |
| V02 | `714155dd-8786-4d50-8da4-63474c67726e.mov` | 7,13 s | Microsoft Loop; segundo fragmento |
| V03 | `fcc03cd2-b7ea-40cf-b6eb-cd3094e7a48a.mov` | 60,31 s | Bloom; título y texto en pantalla |
| V04 | `a2cc2c63-bd8e-4a1a-8b5f-21e714edaa7f.mov` | 54,38 s | FigJam; cierre de marca |
| V05 | `d478b1de-0964-40b6-9dcb-acc67103c2e6.mov` | 20,64 s | Introducing Index by Parallel; cierre y título visible |
| V06 | `caffdcda-13e8-478a-92e1-d10d2270a2bc.mov` | 7,36 s | Introducing Index by Parallel; segundo fragmento |

Enlaces candidatos del inventario previo (no se verificó aquí que el tiempo del archivo corresponda al original): [Linear](https://youtu.be/6dIwFoQ0eVg), [Microsoft Loop](https://vimeo.com/654469917), [Bloom](https://www.flowjam.com/bloom), [FigJam](https://youtu.be/axDzyLEfYgU), [Parallel](https://vimeo.com/1205917714). Confirmar autor, versión, URL y timecode original antes de publicar una ficha definitiva. La evidencia aportada es suficiente para analizar las imágenes de los tramos locales, no para atribuir un montaje exacto de los originales.

## 2. I01 / I02 — Linear: marcos cinematográficos y flujos de información

**Prioridad propuesta: P0.** Las dos imágenes son los primeros ejemplos elegidos por el director creativo. Inspección visual directa de imágenes estáticas. Referencias locales I01 e I02; intervalo original sin confirmar.

### 2.1 I01 — Staggered UI planes / marcos escalonados en profundidad

**Observación.** Tres superficies rectangulares oscuras de interfaz ocupan gran parte de la composición, superpuestas en diagonal ascendente de izquierda a derecha. Las cabeceras nombran MOBILE APP, SDK y PRODUCTION; las etiquetas de estado incluyen luces pequeñas verdes o azuladas y cápsulas discretas. Cada superficie posee un marco exterior, un área interior ligeramente hundida y un borde superior visible por contraste tenue. El panel de la derecha es mayor en pantalla, entra cortado por los límites superior/derecho; el izquierdo queda parcialmente oculto. El fondo es negro y conserva un área negativa amplia arriba a la izquierda. Los tres planos aparentan una orientación consistente; no es una vista frontal ni tres tarjetas con rotaciones aleatorias. Las líneas curvas dentro de cada panel mantienen el espacio de coordenadas de su superficie. Los nodos son pequeños cuadrados blancos con identificadores compactos de apariencia monoespaciada. Existe variación aparente de nitidez, con el panel central y algunas líneas más legibles que los extremos. Las zonas oscuras y los recortes evitan que todos los elementos compitan con el centro.

**Interpretación perceptiva.** La profundidad no nace solo de una rotación: nace del tamaño proyectado, oclusión, iluminación de bordes, diferencias de foco y relación entre planos. El lector reconoce un sistema tecnológico con varias entidades relacionadas, aunque no lea cada ID. El centro actúa como ancla; los planos laterales aportan escala y contexto. El uso de una línea luminosa muy fina frente al fondo oscuro crea una sensación de precisión, no de decoración. La perspectiva dirige la lectura diagonalmente y permite sugerir un espacio mayor que el visible.

**Qué transferir.** Construir marcos que se perciban como superficies de trabajo conectadas; no como rectángulos independientes flotando al azar. Para AFFiNE, representar estados o agrupaciones reales del mismo contenido (por ejemplo, tres agrupaciones de investigación, estrategia y planificación), o una composición editorial que las presenta. No copiar textos de releases, layout, paleta, marca ni afirmar que AFFiNE tiene ese diagrama nativo. La estética oscura es evidencia de la referencia, no una orden de cambiar el tema claro del trailer. Probar versión clara con separación tonal y borde definido; opción oscura solo como comparación o transición autorizada. La jerarquía de focos debe preservar una lectura clara de la interfaz protagonista.

### 2.2 I02 — Converging Bézier flows / líneas de convergencia

**Observación.** Un marco oscuro amplio ocupa casi todo el encuadre, inclinado en perspectiva. La cabecera está arriba a la izquierda. Numerosos nodos pequeños con etiquetas parten de posiciones distintas por encima y por debajo de una línea principal horizontal. Los conectores presentan curvas suaves, con tramos casi horizontales y cambios de pendiente continuos; se aproximan a la línea central y se dirigen hacia la derecha. Hay cruces visibles, pero la densidad y el contraste disminuyen hacia la salida. La línea central y algunas rutas son más luminosas; las periféricas se hunden en la oscuridad o el desenfoque. No hay flechas gigantes ni geometría de tubo tridimensional. La repetición de etiquetas breves y cuadrados establece ritmo gráfico. La captura no demuestra cómo se dibujan las líneas ni si se animan de izquierda a derecha.

**Interpretación.** Las rutas convergentes construyen una metáfora de flujo, integración y reducción de dispersión. El ojo sigue el eje central aunque la periferia contenga mucha información. Las curvas hacen legible la relación y aportan un gesto orgánico sobre una interfaz estrictamente técnica. La diferencia de contraste evita el aspecto de cableado caótico. La línea es portadora de relación, no un efecto ornamental.

### 2.3 SPEC local L01 — Entrada de marcos + sistema de rutas

**Intención candidata:** hacer perceptible que ideas o documentos distintos pertenecen a un sistema coherente. Debe comunicar continuidad y organización, no exhibir una cámara virtuosa sin propósito. Posible uso: apertura de fragmentación o transición hacia Edgeless; no fijar escena hasta integrar el guion vigente.

| Capa | Estado inicial | Movimiento propuesto | Estado de lectura |
|---|---|---|---|
| Fondo | Plano de luminancia estable | Desplazamiento/parallax mínimo | Negativo visual suficiente |
| Marco trasero | Parcialmente fuera de cuadro | Entrada diagonal con desaceleración | Contexto, menos contraste |
| Marco central | Ancla principal | Entrada precedida de leve anticipación, llegada y asentamiento | Texto y relación legibles |
| Marco delantero | Oclusión controlada | Entrada escalonada, no tapa el ancla | Sugiere profundidad, no domina |
| Superficie interior | Unida al marco | Perspectiva compartida, sin flotar separada por accidente | Contenido alineado |
| Nodos y etiquetas | IDs estables; aún no revelados o visibles según variante | Aparecen antes de sus rutas | Cada origen reconocible |
| Rutas | Curvas ligadas a nodos | Revelado progresivo por recorrido; cambio de brillo opcional | Convergencia clara y extremo estable |
| Cámara / foco | Ancla frontal o semilateral | Travelling o dolly, no giro arbitrario por cada tarjeta | Pausa legible, sin blur sobre texto crítico |

**Coreografía propuesta (tiempo de prototipo, no de Linear):** 0–0,5 s establecer el marco ancla; 0,5–1,4 s entrada escalonada de marcos; 1,4–2,3 s nodos y trazos recorren conexiones; 2,3–3,0 s convergencia y estabilización; 3,0–3,5 s lectura/salida hacia escena siguiente. Alternativa B: primero rutas en un marco y después revelar otros marcos mediante dolly out. Evaluar ambas para evitar simultaneidad excesiva. No fijar segundos en el master hasta revisar ritmo, texto y función narrativa.

**Implementación candidata:** Remotion/React/TS. `FrameShell` compone fondo, borde, superficie interior, clip de contenido; `CameraRig` aplica un espacio 3D común (`perspective`, `preserve-3d`, `translateZ`, `rotateX/Y`) en lugar de rotaciones CSS aleatorias. Si se usa cámara virtual, anclar nodos y paths al mismo sistema local antes de proyectar. `FlowGraph` consume nodos con `id,x,y,label,group`, rutas con `source,target,weight,priority`. SVG cúbico `M sx sy C (sx+dx*0.45) sy, (tx-dx*0.40) ty, tx ty`; recalcular controles cuando cambie el layout y evitar sobrepasar el ancho útil. Revelado con `strokeDasharray`/`strokeDashoffset` medido por longitud o `evolvePath` tras verificar API; un progreso normalizado por ruta con stagger por grupo. Mantener grosor aparente controlado, no duplicar líneas en cruces, atenuar periferia mediante gradiente/máscara sutil. Iluminación y sombra leves, sin bloom que queme texto. Probar easing del sistema existente y comparar ajuste más lento en cámara. Valores de prueba: perspectiva 1400–2000 px a 1080p, rotaciones suaves ~6–18° como rango A/B, stagger 2–5 frames a 30 fps, pausa de lectura >=0,5 s; son candidatos, no medidas originales ni mandatos aprobados.

**QA candidato:** tres superficies se entienden como parte del mismo espacio; ancla central legible durante la pausa; sin oclusión del contenido decisivo; líneas adheridas a nodos en todos los frames; sin salto de extremos, aliasing o clipping; jerarquía de contraste estable; en 9:16 recomponer planos en profundidad, no recortar la ancla. Si una línea no comunica una relación, eliminarla. Con audio desactivado se entiende la convergencia. No aprobar hasta comprobar estados y distinguir abstracción editorial de interfaz real.

## 3. V01 — Microsoft Loop: contexto, encuadre, escala y superficies

**Prioridad propuesta: P0 para superficies y capas; P2 para entorno físico y ornamentos.** Inspección directa de muestras del clip. Los primeros segundos incluyen manipulación del reproductor; no son un travelling original continuo acreditado.

### V01-A | 00:00–00:06,8 — Establecimiento de interfaz y marco

Se ve una página Project Overview con navegación lateral, cabecera gráfica de objetos redondeados violetas/azules, título grande y contenido blanco. Hay avatares en cabecera y un estado de colaboración. Alrededor de 2–6 s el operador pasa de vista ampliada al reproductor web; la página permanece o se repite. No usar ese cambio de escala de navegador como evidencia de motion original. **Transferir:** composición con una sola superficie dominante, contraste entre el header visual y la zona de lectura, y el papel del marco como unidad semántica. Para AFFiNE, capturar documento real de ejemplo; conservar título y secciones como IDs de contenido; limitar header/ornamento a lo permitido por el producto o a contexto editorial explícito.

### V01-B | 00:07–00:08,8 — UI dentro de un dispositivo

La página aparece dentro de una laptop sobre una mesa clara, con encuadre frontal, iluminación suave y accesorios periféricos. La pantalla conserva la identidad de Project Overview; el dispositivo da escala física y credibilidad al software. La transición exacta desde la UI aislada no está acreditada debido al manejo del reproductor. **Transferir:** match entre estados de una misma superficie: conservar contenido y relación de aspecto al cambiar de escala; no necesitamos una laptop 3D para AFFiNE. Si se prueba, alinear los cuatro vértices de pantalla y su contenido antes/después; no duplicar bordes, no deformar tipografía. El producto manda, el dispositivo solo contextualiza.

### V01-C | 00:09–00:15,5 — Set espacial, interacción y variación lumínica

En muestras de 9–10 s se ve dispositivo inclinado sobre escritorio, mensajes pequeños por encima, objetos redondos, flores y silla en planos diferentes. En 11–12 s cambia hacia iluminación azul oscura y el dispositivo exhibe una interfaz oscura. En 13–15 s otro encuadre muestra una tablet con una composición clara y accesorios en tonos rosados/violetas. Existe contraste de luz, perspectiva y escala entre los estados; no se confirma que sea un único travelling o una transformación continua. Los mensajes flotantes construyen actividad humana alrededor de la UI, no necesariamente un componente nativo de la aplicación. **Transferir:** dirección de iluminación y profundidad de planos, ubicación de etiquetas en relación al contenido, cambios de ambiente con propósito. **No transferir por defecto:** todos los accesorios, mobiliario, paleta pastel de Loop o cambios día/noche. Los 45 s de AFFiNE necesitan economía de recursos. Los avatares/mensajes deben corresponder a colaboración real o explicitar su carácter editorial.

### V01-D | 00:16–00:19,3 — UI suspendida y profundidad de navegación

A 16 s aparece la aplicación aislada sobre fondo claro/lila, rodeada de volúmenes esféricos. Entre 17–19 s la escala aumenta y la navegación lateral aparece inclinada: filas separadas sobresalen como láminas escalonadas, con distinta profundidad y sombras; la zona Task List permanece a la derecha. La cámara parece acercar la navegación y los detalles, creando profundidad dentro de una interfaz antes plana. Las muestras no permiten recuperar la curva de cámara original. **Transferir (P0):** desplegar niveles de UI desde el propio frame, sin separar todos los elementos; identificar una jerarquía de 1–2 capas y preservar la identidad textual. Es especialmente útil en el despliegue Page → Edgeless. No atribuir a AFFiNE que su sidebar se extruye nativamente. La geometría visual sirve a una ampliación editorial del contenido.

### V01-E | 00:20–00:22,8 — Cinta circular de módulos

Se ve una forma anular vertical compuesta por paneles y tarjetas rectangulares en violeta/azul, con pequeños elementos alrededor y fondo degradado cyan/lila. La curva sostiene módulos como si fueran páginas de una cinta; el hueco interior organiza la composición. Las muestras finales se parecen entre sí; no afirmar velocidad de rotación ni cierre de animación. **Transferir (exploratorio):** sistema de piezas reutilizadas que adopta una forma global reconocible. Puede inspirar una transición semántica hacia marca, no convertir la totalidad del trailer en un carrusel 3D. Evitar texto curvado o ilegible. El logotipo de AFFiNE se conserva exacto, no se deriva mediante deformaciones que cambien su geometría.

### SPEC local L02 — Marco persistente, extracción de capas y cámara

Capas: fondo, volumen ambiental opcional, frame de UI, superficie principal, submódulos con identidad, sombras de separación, etiquetas/cursores, cámara. Preparar `UIState` A (Page real) y B (Edgeless real) con anclajes de Playwright. Usar una captura limpia de base y máscaras o recortes exactos de los elementos que se elevan; ocultar el elemento original mientras se anima su clon (una sola instancia visible). Animar traslación, escala y Z de la tarjeta manteniendo contenido constante; `transform-origin` determinado por el rectángulo fuente. Cámara se acerca o retrocede en función de la lectura, con parallax moderado. Aceptar una transición invisible entre composición editorial y UI real si es más limpia que una cámara físicamente continua. Prototipo: 3–4 s, un frame y dos subcapas, sin mobiliario; verificar legibilidad y ausencia de ghosting. Alternativa: reconstrucción DOM de los componentes críticos si captura no permite separación limpia. No reescribir el guion de producción aún.

## 4. V02 — Microsoft Loop: elevación de componentes y transición de material

**Prioridad propuesta: P0 para extracción de información.** Clip local 7,13 s. Algunas posiciones de reproductor aparecen superpuestas. Se inspeccionó también a 0,25 s en el tramo de transformación.

### V02-A | 00:00–00:02,8 — Scroll contextual / focos de colaboración

La página muestra Marketing Ideas, listas con reacciones y avatares; se desplaza hacia Concepts, con cuadrícula de imágenes de colores vivos y Task List insinuada debajo. El marco de la aplicación mantiene orientación general; los objetos esféricos y avatares actúan como periferia y las imágenes tienen mayor contraste. Hay cursores y reacciones de distintos colores. La transición de vista ocurre dentro de una superficie persistente, no necesariamente mediante un cambio de plano. **Transferir:** scroll con ancla, contenido persistente y foco que pasa de texto a visual. No animar todas las líneas de texto si basta una selección. En AFFiNE, conservar la misma nota y contenido, ejecutar el scroll real o reconstrucción fiel, y dejar una pausa para comprender el siguiente módulo.

### V02-B | 00:03,0–00:05,0 — Layer peel / extracción de una tarjeta

A ~3,25 s se observa Sales Analysis y una tarjeta de análisis delante de la página, que queda desaturada o desenfocada relativamente. A 3,75 s hay varias superficies azules y blancas superpuestas debajo de la tarjeta principal; un menú pequeño se sitúa elevado arriba a la derecha. Algunas esquinas parecen curvarse/levantarse. La tarjeta conserva texto y gráfico, mientras la página se vuelve contexto. Entre 3,75 y 4,5 s varían su posición relativa y el punto de vista; no se conoce el rig, deformación exacta ni si la apariencia proviene de una malla o composición 2D. **Interpretación:** el espectador entiende qué información se extrae y dónde se origina; la profundidad refuerza jerarquía. **Transferir (P0):** una nota de AFFiNE puede separarse editorialmente del fondo, conservando geometría y contenido; después vuelve a un estado verificable de Edgeless. No inventar un menú de IA ni una elevación nativa. Evitar page curl si deforma texto; candidato B: planos rígidos con sombra y profundidad, más seguro para UI.

### V02-C | 00:05,2–00:07,1 — Abstracción en cinta / salida gráfica

Se observa fondo azul-lila y una cinta curva translúcida con superficie clara, separada del documento. Varias muestras posteriores son casi iguales y presentan controles del reproductor: no sabemos si la obra se pausó o si la animación era lenta. **Transferir:** transformación de material/forma como puente entre producto y universo de marca. En AFFiNE, usar solo si el puente tiene significado (por ejemplo, pasar de la página física a lienzo), evitando abandonar el producto para un render abstracto irrelevante.

### SPEC local L03 — Extracción editorial de una nota

En estado A, el contenido permanece frontal y legible. En estado B, la nota seleccionada se duplica solo a nivel técnico y se oculta el original; capas de apoyo de bajo contraste crean un offset pequeño. En estado C, se mueve por una trayectoria continua hacia su posición real en Edgeless; la cámara acompaña y vuelve a frontal. En estado D se elimina el clon exactamente en el momento en que aparece su contraparte nativa. Para pruebas: `SharedElement` con rects A/B, `clipPath`, máscara de oclusión, matrices de proyección y sincronización por frame. Si una deformación de malla no conserva lectura, utilizar planos rígidos. Probar caída de contraste del fondo y escala del primer plano; no aplicar blur fuerte a todo el frame. Aceptación: texto invariable, sin cambio de fuente, sin salto de borde, sin duplicados visibles, sombra anclada y lectura silenciosa de qué se movió. Duración candidata 2–3,5 s dentro del beat del despliegue; confirmar al integrar con L02.

## 5. V03 — Bloom: narrativa de IA, entrada de componentes, tipografía y procesamiento

**Prioridad propuesta P0 para causa→proceso→resultado y foco de UI; P1 para tratamiento editorial.** Clip local 60,31 s de una reproducción incrustada en sitio; finales incluyen contenido de página y posible replay. No tomar la tipografía, flor, gradiente o logos como assets propios. Las palabras reproducidas aquí sirven para identificar los estados del clip; no se propone copiar el copy.

| Tramo local | Observación directa de estados | Interpretación / transferencia |
|---|---|---|
| V03-A 00:00–00:01,8 | Título Meet Bloom centrado, serif oscura, fondo casi blanco. | Apertura con espacio negativo, marca legible antes de UI. Para AFFiNE: contraste tipográfico con fuente propia verificada y pocas palabras. |
| V03-B 00:02–00:04,0 | Enter Domain, cápsula blanca, esfera violeta en extremo izquierdo, dominio escrito progresivamente, flecha de envío circular. A 3,5 s texto completo. | Un solo objeto y acción establece causa. Campo no es decorativo; el usuario sabe qué entra al sistema. Para AI: selección real de notas o input nativo; no copiar cápsula si AFFiNE no la usa. |
| V03-C 00:04,0–00:05,5 | Primer plano de extremo redondeado violeta y flecha sobre negro; brillo concentrado cerca del botón. | Cambio de escala/contraste enfatiza envío; propuesta de macro zoom anclado a control real. La muestra no acredita transición sin corte. |
| V03-D 00:06–00:10,8 | Estados Going to…, Extracting Styles y Building Brand Kit, esfera rojiza a la izquierda y fichas rosas con G en orientaciones/posiciones distintas; trazos/acentos cerca de la línea de estado. | Progreso por etapas con identidad persistente; signos de entrada y actividad no sustituyen output. Adaptar a estados IA confirmados o intertítulos claramente editoriales. |
| V03-E 00:12–00:21,5 | Panel claro dividido: estado a la izquierda, contenido web a la derecha. Se ven distintas vistas del sitio y finalmente kit de marca con paleta, tipografía y miniaturas. El encuadre varía. | La IA se hace comprensible mostrando evidencia de entrada y síntesis. Para AFFiNE, mantener las notas de origen a la vista mientras aparece el mapa real; no construir un dashboard ficticio. |
| V03-F 00:22–00:28,8 | Estado de éxito con punto verde, fondo limpio; cambio a frase grande con variación negro/violeta y después Generate any… | Liberación de densidad después de proceso; texto como puente narrativo. Para AFFiNE: resultado legible primero, pausa editorial breve después. |
| V03-G 00:30–00:36,8 | Fondo suave con vegetación/flores desenfocadas, prompt central; macro del selector de marca, elección Gumroad y estado Generating con arte difuso detrás. | Coreografía de cámara a control específico; input, selección, acción y procesamiento. Separar el foco de usuario de la decoración. |
| V03-H 00:38–00:50,8 | Repite flujo para otros ejemplos; selector Ulysses / HFO y prompt de póster; a 50 s aparece póster vertical final. | Repetición modular enseña flexibilidad, pero el trailer AFFiNE solo necesita un caso principal. En clip separado podrían existir variantes si están validadas. |
| V03-I 00:52–00:55,5 | Try today y URL trybloom.ai, flores violetas alrededor. | Cierre de llamada a acción limpia; no trasladar ornamento de Bloom. |
| V03-J 00:56–00:60,3 | Se ven cifras de página/hero, Always on-brand y retorno a Meet Bloom; posiblemente contenido de sitio/reinicio. | Mantener separado del montaje principal; no atribuir cifras ni duración al producto ni replicar este aparente replay. |

### 5.1 Tratamiento de entrada y microinteracción

La cápsula y el botón se perciben como una unidad con fondo, sombra suave, estado activo y contenido. El zoom prioriza el extremo de envío en vez de ampliar toda la interfaz indiscriminadamente. La letra grande se usa cuando el contenido funcional se retira. La esfera y color se comportan como indicadores recurrentes. El fondo difuso reduce competencia durante el procesamiento. No hace falta reproducir todas esas propiedades juntas: la lección importante es que cada cambio visual corresponde a una acción narrativa.

### SPEC local L04 — IA con trazabilidad visual

Diseñar estados deterministas `idle → input/selection → submit → processing → result → settle`. Cada estado tiene evidencia real y ancla de cámara; si el producto no expone pasos internos, no inventar los nombres como UI. Un intertítulo editorial puede resumir la acción si se distingue visualmente del producto. En AFFiNE, ejemplo candidato: selección de notas → acción de generación de mapa mental (si accesible) → espera abreviada editorialmente → mapa editable resultado → lectura. No prometer inmediatez ni equivalencia automática a Kanban. Si la generación tarda más que el beat, el corte debe ser una compresión temporal, no una métrica de velocidad.

Implementación: `FocusRig` calcula centro de control/rect; mover encuadre sin recorte de etiqueta. `InputState` usa texto con progreso determinista si se recrea; preferir captura real para estados de menú. `ProcessIndicator` usa estado auténtico o gráficos editoriales separados, no inventar porcentaje. `ResultReveal` conserva tema y origen, con una sola salida protagonista. `KineticText` con máscara/opacity y tipografía aprobada; no adoptar serif de Bloom por defecto. Desenfoque selectivo máximo solo en capas sin información decisiva; en 9:16 reubicar input y resultado a alturas distintas, no zoom excesivo. Prototipo candidato de 4–6 s: foco a selección, confirmación, resultado, pausa. Comparar con versión sin zoom. Aceptación: una causa identificable, una acción real, un resultado legible y ausencia de claims falsos; sin un spinner perpetuo ni saltos de contenido.

## 6. V04 — FigJam: gramática de pizarra, colaboración y comportamiento de herramientas

**Prioridad propuesta P0 para interacciones de canvas y legibilidad; P1 para montaje.** Captura de reproducción con subtítulos en algunos momentos: no confundirlos con copy original de la película ni inferir letra, BPM o sincronía musical. El frame lavanda, barra inferior, formas y cursores pertenecen al lenguaje de FigJam; no copiarlos literalmente.

| Tramo local | Observación | Recurso transferible a AFFiNE |
|---|---|---|
| V04-A 00:00–00:03,5 | Canvas casi vacío, dos notas con WEL y COME separadas, marco lavanda y toolbar abajo. | Entrada con pocas piezas y significado; comenzar con un canvas reconocible antes de aumentar densidad. |
| V04-B 00:04–00:12,8 | Primeros planos repetidos de toolbar en fondo de puntos; iconos/herramientas grandes, semicírculo naranja, stack amarillo, cursores. Intercalan ejemplos de canvas/moodboard. | Macro de control y resultado; una herramienta como puente a su efecto. Cortes de ejemplo no obligan a copiar el montaje. |
| V04-C 00:13–00:17,2 | Notas coral, amarillo y violeta agrupadas en tres columnas; a 16 s zoom a notas amarillas y varios cursores/etiquetas de conversación. | De overview a detalle; color semántico por grupo, colaboración visible, textos reales legibles. |
| V04-D 00:18–00:20,8 | Moodboard de imágenes y muestras cromáticas, rueda de reacciones, panel de emoji/stickers y marcas dibujadas. | Introducir expresividad humana con una acción comprobada; no llenar AFFiNE de stickers ajenos a su UI. |
| V04-E 00:21–00:24,8 | Diagrama sobre retícula, nodo de decisión en rombo, cajas rectangulares, conectores ortogonales, cursores cerca de nodos. | Causa-relación-consecuencia. Encadenar creación real de nodos y conectores, preservar orientación y anclajes. |
| V04-F 00:25–00:29,2 | UI completa, overlay Choose a template, cuadrículas de notas y vista de tablero con objetos diversos. | Mantener frame y jerarquía; panel contextual acompaña una decisión, luego desaparece. No prometer plantillas no probadas. |
| V04-G 00:30–00:39,4 | Panel de componentes/garabatos; corte a canvas con ilustraciones, zoom a personaje central y cursores alrededor. | Densidad expresiva y acercamiento selectivo; para AFFiNE solo extraer foco, anotación o colaboración que sirva al caso. |
| V04-H 00:40–00:47,4 | Vista de un diseño de varias pantallas, después en canvas con notas; dos interfaces lado a lado y menús superpuestos. | Identidad del contenido entre contextos; no copiar interacción entre Figma y FigJam como capacidad de AFFiNE. |
| V04-I 00:48–00:50,8 | Tablero de pantallas con feedback, notas, cursores y reacciones; paneles temporales aparecen y desaparecen. | Mostrar colaboración como cambio visible en un elemento, no cursores aleatorios. |
| V04-J 00:51–00:54,38 | Wordmark FigJam centrado sobre canvas limpio, toolbar y marco reconocibles. | Cierre por reducción de densidad conservando identidad del espacio. No copiar logotipo ni barra. |

### SPEC local L05 — Coreografía de herramientas y colaboración

La cámara debe mostrar el plano general y acercarse a una acción específica solo cuando el espectador ya comprenda el contexto. Secuencia propuesta: canvas con 3 notas → cursor selecciona una herramienta real → acción de arrastrar o conectar → respuesta visual en destino → pausa de lectura → segundo colaborador aporta una anotación si se ha validado. Para AFFiNE, preparar nombres ficticios autorizados y sesiones de prueba; nunca usar nombres o avatares personales de capturas. Mantener color del cursor por colaborador, punta anclada al elemento, entrada/salida justificada y trazado sin atravesar texto innecesariamente. No simular clics en controles inexistentes. Si la colaboración real no es accesible, usar un solo cursor y adaptar el beat.

Ingeniería: `CanvasLayout` con coordenadas de mundo y cámara inversa; `CanvasNode` con texto/estilo real; `Connector` con endpoints recalculados a la geometría de nodos; `CursorTrack` con posiciones ancladas y estados `idle,select,drag,release`; una línea que se dibuja desde el punto de origen al destino siguiendo la acción. Conectores ortogonales o curvos según el comportamiento comprobado de AFFiNE; no adoptar estética de Linear si contradice la UI. A/B: vista de pizarra frontal contra 2.5D solo en puente editorial. QA: cursor nunca llega después de la reacción, conexiones no quedan flotando, contenido no cambia por magia, texto no se oculta por etiquetas, máximo una interacción dominante a la vez. En 9:16 encuadrar la interacción principal y reducir número de elementos visibles.

## 7. V05 — Parallel Index: densidad, textura editorial y resolución de marca

**Prioridad propuesta P1 para abstracción y cierre; P0 si se decide un gancho gráfico.** Se observa manipulación de la barra de tiempo en el clip; entre 0–7 s aparecen estados alternados por scrubbing. No reconstruirlos como una sola secuencia temporal de la película original. El título de la página es Introducing Index by Parallel.

### V05-A | 00:00–00:09,5 — Campo de puntos, escala y ancla

En 0–1, 4, 7–9 s se observa un campo muy denso de puntos pequeños en naranja, gris, azul apagado y otros tonos suaves sobre fondo papel marfil/gris. Un punto negro mayor y fragmentos de texto cerca del centro actúan como ancla; la densidad periférica hace perceptible una multitud. A ~6 s aparece una vista de puntos más grandes y separados y el ancla sigue en una región central; se ve miniatura del reproductor, por lo que el zoom no está acreditado como movimiento continuo. Entre 2–3 y 5 s aparecen composiciones casi vacías con texto pequeño. La textura del fondo y perforaciones verticales en los bordes aluden a papel físico o soporte impreso. **Interpretación:** un sistema reducido de formas y contraste puede representar escala sin mostrar cientos de interfaces. El foco no depende de colores saturados múltiples, sino de una excepción oscura dentro de la multitud.

### V05-B | 00:10–00:15,5 — Descompresión y escritura editorial

Se ve fondo casi vacío, textura sutil, bordes perforados, texto monoespaciado pequeño en centro, con aparición/cambio de palabras a lo largo de las muestras. El fondo permanece como espacio negativo; no se necesita gran tipografía en todo momento. No se transcribe literalmente el texto pequeño porque resolución limitada. **Transferir:** contraste entre saturación informativa y silencio gráfico. Para AFFiNE, el mensaje debe ser más legible a tamaño móvil que el de una captura pequeña. No convertir el lienzo real en papel si ese material no corresponde a su identidad.

### V05-C | 00:16–00:20,6 — Símbolo a lockup

A 16 s se observa símbolo circular oscuro con franjas horizontales; a 17 s ya aparece INDEX BY PARALLEL acompañado de símbolo. En las muestras siguientes se mantiene centrado. El gesto es sobrio y el fondo conserva textura. No se conoce el morph exacto de símbolo a palabra. **Transferir:** cierre con identidad clara, transición de complejidad a simplicidad, alineación óptica del símbolo y texto. Mantener logotipo oficial de AFFiNE y lockup validado, no recrear marca de Parallel.

### SPEC local L06 — Campo de información y cambio de densidad

Usar un sistema de puntos o nodos que represente unidades de información, nunca partículas sin sentido. Cada unidad conserva ID, posición y grupo; la selección cambia contraste y escala. `DotField` determinista con seed, distribución de baja discrepancia o grilla con jitter leve; `AnchorNode` de escala superior y zona de exclusión para texto; reducir densidad cerca del foco. Probar transición a un conjunto de notas reales mediante reducción de escala y match semántico. Una textura tenue puede apoyar estética editorial solo si se aprueba; probar alternativa completamente limpia. No usar ruido parpadeante ni grano que comprometa compresión o texto. Aceptación: lectura visual del foco en <1 s como objetivo de test, sin inferir métricas; un observador entiende que los puntos son información, no confeti. Si no comunica la propuesta, descartar y ahorrar producción.

## 8. V06 — Parallel Index: retícula, gravedad, colisión y reinicio de escala

**Prioridad propuesta P1; recurso de alto valor para un gancho abstracto, no obligatorio.** Inspección más densa en 3,5–4,5 y 6–7 s. Las posiciones cambian entre muestras; no se ha probado que se use un motor físico real.

### V06-A | 00:00–00:03,5 — Orden geométrico / pulsos de estado

Retícula regular de puntos negros de diámetro similar sobre papel claro. Algunos cambian a naranja, gris o tonos apagados; en el centro hay una cápsula delgada con texto tenue. Las excepciones cromáticas aparecen en posiciones diferentes entre muestras, mientras la geometría general se conserva. El ritmo nace de repetición y variación local, no de una cámara intensa. La cápsula concentra atención mediante espacio vacío alrededor. **Transferir:** retícula como metáfora de sistema; cambios de estado por grupo o selección, mantener densidad y contraste controlados.

### V06-B | 00:03,5–00:04,5 — Colapso gravitatorio

Entre 3,5 y 3,75 s la retícula deja de mantenerse regular; puntos descienden a distintas velocidades aparentes. La cápsula aparece inclinada y baja. A 4 s muchas piezas se acumulan en la parte inferior; otras permanecen en el aire. A 4,25–4,5 s queda una pila irregular y la cápsula reposa inclinada, mientras texto emerge al centro. Se ve comportamiento compatible con gravedad, rebote y colisión; no se puede afirmar qué motor ni parámetros se usaron. **Interpretación:** la pérdida de orden hace tangible el fracaso de una estructura y libera el centro para la explicación. La física es una metáfora narrativa, no decoración. **Transferir:** si la apertura AFFiNE necesita comunicar fragmentación, un grupo de unidades cae o pierde alineación y deja espacio para el mensaje. No trasladar esta acción al interior de una UI real ni sugerir que sus notas colapsan por sí solas.

### V06-C | 00:04,5–00:05,9 — Reposo y revelado del mensaje

La masa de puntos queda en el borde inferior y el centro se vacía, con texto pequeño que se completa. El gesto importante es que la física termina antes de que la lectura compita con ella; quedan puntos como residuo del estado anterior. **Transferir:** pausa de asentamiento, mensaje con máximo contraste legible y una composición que muestra consecuencia del gesto anterior.

### V06-D | 00:06,0–00:07,3 — Cambio radical de escala

Alrededor de 6 s se ve un punto oscuro aislado; a 6,25–7 s aparecen círculos negros mucho mayores y de diámetros diversos, algunos recortados por el cuadro. No se puede determinar si se trata de zoom, multiplicación, corte o transición de escala. **Transferir:** variar escala para pasar de una unidad conceptual a multitud, usar recorte de primer plano solo si apoya sensación de amplitud. Evitar que el efecto parezca partículas genéricas.

### SPEC local L07 — Física con propósito y transición editorial

Alternativa A: un pequeño campo de nodos que pierde la retícula y se asienta abajo para mostrar una frase. Alternativa B (más alineada con AFFiNE): nodos dispersos que recuperan estructura mediante conexiones, sin colapso, para reforzar continuidad y claridad. Probar dos animatics breves y comparar comprensión, no elegir por espectacularidad. Si el gancho ya está resuelto con marcos L01, no añadir física por acumulación de efectos.

Ingeniería candidata: simulación 2D offline con paso fijo y seed estable; cada nodo tiene ID, masa/radio, posición/velocidad. Activar gravedad de forma escalonada, colisiones círculo-círculo y suelo con restitución moderada; almacenar trayectorias por frame para reproducibilidad. Si se necesita una librería física, justificarla y verificar licencia/API; alternativa más simple: trayectorias analíticas precalculadas con jitter y asentamiento controlado, sin física completa. Mantener límites y oclusiones, no teletransportar puntos. Para la cápsula, rigid body o rotación/traslación coreografiada, sin deformación del texto. En 30 fps, probar 12–24 frames de pérdida de orden y 12–20 de asentamiento, con pausa de lectura antes de transición; valores de ensayo, no timing medido de Parallel. QA: no penetración del suelo evidente, no vibración al reposar, ningún objeto tapa el copy, resultado idéntico entre renders, el silencio visual permite leer el mensaje. Audio candidato: transitorios discretos agrupados, no una colisión sonora por punto; no se ha escuchado el original ni fijado cues.

## 9. Matriz de integración: selección de recursos, no guion aprobado

| SPEC local | Fuentes | Función narrativa candidata | Prioridad | Prerrequisito / riesgo |
|---|---|---|---|---|
| L01 — Marcos y rutas | I01, I02 | Apertura o organización espacial | P0 | Contenido y tema propios; no atribuir diagrama a UI nativa |
| L02 — Marco y cámara | V01-D, I01 | Revelar amplitud de Page → Edgeless | P0 | Capturas de estados reales; evitar texto deformado |
| L03 — Extracción de nota | V02-B, V01-D | Persistencia de contenido en despliegue | P0 | Identidad verificable; evitar conversión automática falsa |
| L04 — IA con trazabilidad | V03-B–I | Plan / clip IA | P0 | Disponibilidad y salida real de AFFiNE AI |
| L05 — Interacción de pizarra | V04-C,E,F,I | Draw / colaboración | P0 | Validar controles, conectores y sesiones |
| L06 — Campo y densidad | V05-A–C | Apertura o cierre editorial | P1 | Confirmar coherencia con marca y legibilidad |
| L07 — Física con propósito | V06-A–D | Gancho de tensión alternativo | P1 | Elegir frente a L01, no acumular |

### Qué diferencia a cada fuente

Linear enseña precisión espacial y jerarquía de rutas; Loop, cómo un frame y su contenido pueden adquirir profundidad; Bloom, cómo explicar IA mediante acciones y resultados; FigJam, cómo una herramienta, cursor y elemento visible forman una relación causal; Parallel, cómo una gramática de puntos y una física controlada pueden comunicar una transformación sin interfaces complejas. No unificar literalmente colores, texturas, tipografías o recursos de marca. Nuestra gramática debe salir de AFFiNE, no de un collage de cinco estilos.

### Prueba integrada recomendada

Primer prototipo, solo si se autoriza: 4–6 s del despliegue en 16:9, con una nota real y un frame persistente (L02/L03), comparando profundidad moderada (L01) frente a versión frontal. Prototipo aislado opcional de rutas (L01) de 3,5 s; luego flujo de IA (L04) si se obtiene evidencia funcional. El orden reduce coste porque el morph y la continuidad constituyen el riesgo principal del trailer. Evaluar V06 como alternativa de gancho solo cuando el mensaje lo requiera. No alterar el storyboard de 45 s ni añadir beats sin revisión de duración y aprobación.

## 10. Reglas transversales de composición e ingeniería

| Dimensión | Dirección candidata y criterio observable |
|---|---|
| Frame | Marco con propósito y contenido contenido; preservar borde, esquinas, grosor y alineación; las entradas tienen anticipación, llegada, asentamiento y lectura. |
| Cámara | Un rig compartido y ancla semántica; parallax consecuencia de Z; no rotaciones independientes para fingir profundidad. Restaurar vista legible tras hero. |
| Rutas | Conectores ligados a nodos con continuidad de tangencia; diferenciar jerarquía de caminos; sin decoraciones que parezcan relaciones falsas. |
| Identidad | IDs persistentes, rects de origen y destino, una instancia visible, clipping y máscaras coherentes. No ghosting ni cambio arbitrario de tipografía. |
| Color y materiales | Paleta propia verificada, un acento por función si encaja con dirección vigente. El contraste y foco sustituyen el exceso de glow. |
| Timing | Escalonar por jerarquía, no por orden arbitrario; una acción dominante por beat; pausas de comprensión; no fijar ritmos originales sin evidencia. |
| Audio | Pendiente de escucha de las fuentes. Candidatos: acento de entrada de frame, trazos suaves agrupados, transición de foco, asentamiento, silencio para lectura. Probar cues con música licenciada, sin copiar pistas originales. |
| Captura | Playwright con datos de demo, tamaño de viewport fijo y DPR adecuado; registrar rects, escala y versión. No publicar ventanas privadas ni IDs personales. |
| Formatos | 1920×1080, 1080×1920, 1080×1080 según proyecto; layouts específicos y safe areas; evitar recortar interfaz protagonista. |
| Render | Tiempo determinista por frame, seed fijo, cache de simulación; evitar dependencias externas no fijadas; comprobar assets y licencias. |

## 11. Registro de decisiones del lote — no inferir aprobación

| ID local | Decisión / propuesta | Autor / procedencia | Estado |
|---|---|---|---|
| D01 | Guardar las ocho fuentes y analizar efectos, marcos, líneas y entradas con detalle | Instrucción del director creativo del 29/11/2026 | Aprobada únicamente la documentación y el análisis |
| D02 | L01 como prioridad de investigación visual | Selección del director + recomendación de ChatGPT | Propuesta de implementación; no aprobada |
| D03 | L02/L03 como núcleo del prototipo Page→Edgeless | ChatGPT | Propuesta; pendiente de producto y revisión |
| D04 | L04/L05 como recursos de IA y colaboración | ChatGPT | Propuesta; pendiente de evidencia funcional |
| D05 | L06/L07 como alternativas editoriales, no obligación | ChatGPT | Propuesta; comparar con la apertura actual |
| D06 | Mantener tema claro como baseline documental; evaluar versión oscura solo si se autoriza | Documentación previa + recomendación | Pendiente de contraste con rama actual |

No hay efectos rechazados expresamente por el director en este lote. Las advertencias del análisis son restricciones de fidelidad o recomendaciones, no rechazos humanos. No existe aprobación de Martín en este registro. Una futura decisión sustituye solo el alcance expresamente aprobado; conservar antecedentes.

## 12. Criterios de aceptación del primer prototipo autorizado

| ID | Prueba | Evidencia exigida | Bloqueante |
|---|---|---|---|
| QA01 | Trazabilidad de UI real | Capturas antes/después con versión; marcar transición editorial | Sí |
| QA02 | Continuidad de contenido | Fotogramas de inicio, intermedio, final; IDs coinciden; no duplicados | Sí |
| QA03 | Composición y profundidad | Comparativa A/B a 1080p; ancla no queda tapada; perspectiva consistente | Sí |
| QA04 | Conectores | Revisión de endpoints y tangencia durante la animación; sin saltos/clipping | Sí si aplica |
| QA05 | Lectura sin audio | Playback normal y estático; etiqueta principal legible | Sí |
| QA06 | Cámara y ritmo | Revisar entrada, aceleración, pausa, salida; ausencia de movimientos arbitrarios | Sí |
| QA07 | Adaptación | Render vertical y cuadrado si se autorizan; jerarquía conservada | Sí si aplica |
| QA08 | Determinismo | Render de misma muestra dos veces; revisar coherencia de posiciones y timing | Sí |
| QA09 | Sonido y licencias | Cue sheet y comprobantes de derechos si se usa audio | Sí para publicación |
| QA10 | Evaluación humana | Registro de comentarios y decisión por alcance | Sí |

Resultados: todos pendientes. No declarar puntuación ni prototipo completado. Pruebas críticas de verdad de producto bloquean producción final aunque la calidad visual sea alta.

## 13. Handoff operativo para ChatGPT Work

1. Usar exclusivamente `https://github.com/rafnellm/Affine-Animation.git`, rama existente `docs/estrategia-y-guion`. No escribir en el repositorio de morfemartin, no sincronizar ni fusionar ramas. Verificar HEAD, estructura e índices. El destino es `docs/marco-de-referencias/`.
2. Conservar esta versión integral como registro de lote; después crear fichas `VIDEO.md`, REF por tramo y SPEC por recurso siguiendo las plantillas V2 existentes. Los IDs I01/I02/V01–V06, L01–L07 y D01–D06 son locales: mapear a IDs globales libres y no reemplazar fichas anteriores. Guardar los intervalos locales en campo separado del timecode original. Agrupar Loop V01/V02 y Parallel V05/V06 por obra, pero conservar procedencia de clip. No inventar título, enlace, autor o intervalos faltantes.
3. Vincular cada ficha REF con SPEC, evidencia y DEC; actualizar índice maestro, registro de decisiones, matriz de integración y estado del lote. Mantener los detalles, razonamientos, estados, condiciones y alternativas de este documento, no reducirlo a una lista de técnicas. No convertir propuestas en MUST aprobados. Mantener las decisiones anteriores cuando existan; reportar conflictos antes de resolverlos.
4. Los ocho originales serán adjuntados por el director creativo. Mantener nombres y huellas; el repositorio es público según comprobación previa. Confirmar visibilidad actual y derechos antes de subir cualquier clip o imagen de terceros; no publicar capturas de pantalla que contienen notificaciones, ventanas de llamada, rostros, cuentas, correos u otra información personal. Guardar solo metadatos y referencias a evidencias privadas/autorizadas si no hay permiso de redistribución; no confundir autorización de análisis con autorización de publicación de metraje. El HTML es una revisión privada, no asset que deba publicarse automáticamente.
5. Revisar coherencia con guion/efectos existentes y las reglas de fidelidad; enlazar, no modificar documentos externos al marco. No iniciar producción. Verificar diff, UTF-8, enlaces relativos, estados, IDs, ausencia de datos privados y commit remoto. Si no hay acceso de escritura, entregar los archivos organizados y reportar el bloqueo. No prometer publicación ni eludir permisos.

**Salida esperada de Work:** enlace a carpeta, rama, SHA del commit, tabla de mapeo de IDs locales a globales, archivos publicados, activos conservados fuera de GitHub y motivos, conflictos pendientes y próximos pasos. **Salida posterior de Claude Code:** lectura de SPEC vigentes + REF/DEC enlazadas, propuesta de implementación y prototipo solo tras aprobación; render y reporte de QA, no decisión creativa unilateral.

## 14. Preguntas para la revisión conjunta

- ¿Queremos aprobar la construcción de marcos escalonados de L01 como recurso recurrente o solamente para una entrada? ¿Conservar la idea de líneas convergentes independientemente de la estética oscura?
- ¿Preferimos el despliegue de capas rígidas de L03 o una deformación más orgánica, siempre que el texto no pierda legibilidad?
- ¿La física de Parallel se reserva para apertura, se invierte hacia organización, o se descarta por foco narrativo?
- ¿Qué acciones reales de AFFiNE podemos filmar para convertir L04 y L05 en demostraciones fieles?

Estas preguntas son puntos de conversación, no condiciones para almacenar el análisis. Se puede guardar todo el lote en estado EN DISCUSIÓN. La siguiente revisión registrará exactamente qué aprueba, rechaza o modifica el director.

## Anexo A — Identidad de evidencia (SHA-256)

| ID | SHA-256 del archivo original |
|---|---|
| I01 | `a4596ebfd3e9e03e09166c0125fc8c0f36ad7799941aeb8f7fb908405ea1b2c4` |
| I02 | `de3f7742254f981e9fa40c5abf92d3742ed105b0c66c74fc9566cd7b5c817ca8` |
| V01 | `71344bddd0afc8f80f080d430f4b2328e9b8ca1c85f5efbc68d5471e648416ef` |
| V02 | `5412842dde6b1eb7373c152f6e33047a7df2a8c45a9a2a13647a88278dc99b1d` |
| V03 | `793d3eb5608553b410c79c793658a56492ca09036217a4d0bc8b36a9f53ae5ff` |
| V04 | `04cbb83a44cd703758bdeae2193a4adb92d47f0ecb7855b25e843ce8c428be6f` |
| V05 | `0fd8d292e932bbb5fb4befcf504528ce6b2d62a2781f3dbdf6f17590c373859a` |
| V06 | `edd7bff291f420b8dfc6c0a4171130d59e8d57a97c002f8f4e2ba8bc23081d01` |


<!-- FIN PARTE A -->

---

<!-- INICIO PARTE B / LOTE 02 ORIGINAL -->

# AFFiNE — Marco referencial audiovisual | Lote 02

**Fase 03 · Audiovisual Research · Dirección creativa e ingeniería audiovisual**  
**Fecha:** 29 de noviembre de 2026 · **Versión:** 1.0  
**Destino exclusivo:** `rafnellm/Affine-Animation` · rama `docs/estrategia-y-guion` · `docs/marco-de-referencias/`.  
**Estado:** direcciones de adaptación seleccionadas por Rafnell; tratamiento, parámetros y asignación de escenas en discusión. No autoriza producción final. Concepto de portafolio independiente, sin afiliación con AFFiNE.

## 00. Mandato creativo de este lote

Rafnell indica expresamente que de Linear desea aprovechar la transición de aparición de partículas y la forma en que se construyen los mapas mentales. De Notion desea aprovechar la manera de comunicar y utilizar la IA y el tratamiento de personajes. Es una selección de principios audiovisuales para AFFiNE, no una autorización para replicar marcas, diseños o funcionalidades de terceros. No convertir en requisitos los demás elementos del clip. El Lote 01 sigue vigente en sus propios estados; esta incorporación no revoca decisiones anteriores por sí sola.

**Decisión de alcance:** no realizar otra investigación general sobre Linear o Notion. Estudiar los recursos concretos que señaló el director, extraer el mecanismo perceptivo, plantear una adaptación original y registrar cómo comprobarla. El resultado tiene que permitir a Claude Code planificar con precisión, no únicamente imitar una estética.

## 01. Inventario, procedencia y método de inspección

Los identificadores siguientes son locales a este lote; ChatGPT Work debe asignar REF/SPEC/DEC globales al revisar el índice existente, sin colisionar con Lote 01. Los tiempos se refieren al reloj de cada MOV entregado, no al original publicado. Todas las grabaciones tienen 832 × 464 px de resolución. Se inspeccionaron hojas de contacto de 2 s (V01/V02), 4 s (V03) y muestras densas de 0,5–1 s en los tramos prioritarios. Los intervalos son aproximados entre muestras, no límites de edición frame-perfect. No se realizó escucha crítica ni verificación de audio, BPM, SFX, curvas originales, software de autoría o FPS de producción. Los controles del reproductor, ventanas de llamada, barras de navegador y letterbox de grabación no forman parte del diseño que se debe replicar.

| ID local | Archivo original | Duración | Identificación |
|---|---|---:|---|
| V01 | `3b04c3ea-3595-4100-b27a-f417340cfe3c.mov` | 43,43 s | Introducing Linear Agent, título y contenido visibles |
| I01 | `b55cac34-ce18-4399-8ce4-a88a7d2e84c5.jpeg` | Estática | Linear Insights: macro de filtros y gráficos |
| I02 | `a32170e9-4614-4514-8925-10798e92ef6d.jpeg` | Estática | Linear Insights: dispersión de puntos por fechas |
| V02 | `f3122cc6-af36-49c2-af2f-af301d4e9001.mov` | 34,69 s | Linear Insights, título visible |
| V03 | `d7c232da-8d63-4b54-8562-a4d79271a077.mov` | 83,83 s | Notion 3.0 / Agents, título y contenido visibles |

Enlaces candidatos del inventario anterior: [Linear Agent](https://youtu.be/mRql2VJ99gM), [Linear Insights](https://launchscene.app/v/linear-linear-insights), [Notion 3.0 Agents](https://youtu.be/R1cF4T4lgI4). No se comprobó la correspondencia temporal exacta entre esos enlaces y los archivos entregados en este lote. Mantener el nombre de cada archivo como evidencia primaria. Las imágenes estáticas no demuestran movimiento ni método de producción.

## 02. Linear Insights — Aparición de partículas con significado

**REF local L02-R01 · I01 / I02 / V02.** Seleccionado por Rafnell: aparición de partículas y comportamiento de información visual. No se adopta automáticamente el look oscuro, gráficos de métricas ni textos de Linear.

### 2.1. Observación visual minuciosa de las imágenes

**I01 — Macro de interfaz.** La composición muestra una superficie de interfaz oscura inclinada en diagonal. En el centro, los filtros `Lead Time` y `Cycle` se distinguen frente a elementos circundantes suavizados; aparecen etiquetas, controles de selección y datos en planos contiguos. La franja de nitidez cruza el encuadre en dirección diagonal; en los extremos, pequeños puntos de color y texto aparecen difusos. Hay zonas negras que separan módulos, contrastes sutiles en superficies y bordes; la interfaz no está cubierta por un halo general. Un recuadro de vista previa del reproductor invade el borde inferior: excluirlo del análisis del diseño. No se puede determinar por una captura si el enfoque fue óptico, renderizado o compuesto.

**I02 — Campo de puntos.** La superficie de datos presenta eje temporal con etiquetas (Jan 2021, May 2021, Sep 2021, Jan 2022, May 2022, Sep 2022). Los puntos forman grupos densos y dispersos asociados a la visualización; la paleta cambia de amarillos/verdes a cian, azul y violeta. Hay puntos pequeños y definidos en la franja de interés y discos mayores suaves hacia la periferia. La repetición de líneas y etiquetas preserva el contexto analítico. No son partículas atmosféricas independientes: visualmente funcionan como unidades de información dentro de una estructura. El desenfoque aparente reduce competencia visual; los puntos nítidos no se pierden en resplandores. Las fechas son datos de la referencia, no contenido que se vaya a usar para AFFiNE.

### 2.2. Desglose temporal de V02

| Tiempo local aprox. | Observación respaldada por muestras | Lectura creativa |
|---|---|---|
| 00–04 s | Título Linear Insights sobre campo oscuro de puntos; después se percibe el plano de datos sin título | Primero comunicar el concepto, luego ceder protagonismo al objeto |
| 04–08 s | Aparición de la interfaz de filtros y gráficos en perspectiva; texto central relativamente nítido | Cambiar escala de lectura de universo a detalle |
| 08,5–12 s | Gráfico de barras estrechas luminosas en tonos cálidos, verdes y amarillos; módulos periféricos desenfocados | Densidad organizada mediante geometría repetida |
| 12,0–12,5 s | Las muestras pasan de barras al gráfico de dispersión, con composición diagonal semejante | Continuidad perceptiva entre representaciones; no se acredita morph continuo |
| 12,5–15,5 s | Campo de puntos verdes, cian y violetas; eje y agrupaciones reconocibles | Información compleja que conserva orden y escala |
| 16–19,5 s | Gráfico de barras azul/violeta; etiquetas y contornos visibles | Cambio de código visual con anclaje espacial |
| 19,5–20 s | Paso de barras a campo más disperso de puntos con pequeños focos de luz | Nueva jerarquía de densidad; límite exacto y técnica de transición sin verificar |
| 20–22 s | Pocos puntos sobre superficie oscura; grupos más densos al fondo/borde de la región visible | Atención localizada y espacio negativo |
| 23 s | Aparece una tarjeta de detalle sobre la visualización | Pasar de unidad abstracta de información a detalle legible |
| 24–26 s | Vista dimensional de paneles y datos | Contextualizar el detalle en un sistema |
| 28–34 s | Fondo oscuro azulado, texto de cierre y marca | Descenso de intensidad y resolución |

Las muestras disponibles muestran estados sucesivos; no demuestran que cada barra se desintegre en puntos, que los puntos nazcan mediante un emisor físico o que su desplazamiento siga una curva particular. El efecto solicitado es la **aparición de partículas**, y la siguiente especificación propone cómo construir esa aparición en nuestra película, sin atribuirle una técnica al autor original.

### 2.3. SPEC local L02-S01 — Semantic Particle Reveal

**Intención:** hacer visible cómo información que parecía dispersa adquiere una estructura comprensible. Cada punto debe tener una función narrativa; no añadir ruido atmosférico ni una lluvia de confeti. El espectador debe reconocer primero unidades de información, después grupos y finalmente una organización. El efecto tiene que sentirse tecnológico y editorial, no mágico ni decorativo. Puede servir como microtransición entre investigación/fragmentación y comprensión, o preparar el mapa mental. La ubicación exacta queda por decidir.

**Diseño por capas y orden de entrada:**

| Capa | Comportamiento candidato | Restricción |
|---|---|---|
| Fondo | Superficie estable, contraste controlado, espacio negativo | Tema claro vigente como punto de partida; no cambiarlo a negro por la referencia |
| Guías/retícula | Aparecer de modo tenue antes de consolidar grupos, o revelarse con estos | No introducir un gráfico nativo inexistente |
| Puntos lejanos | Unidades de menor contraste y detalle | No convertirlos en estrellas o partículas gratuitas |
| Puntos protagonistas | Aparecer por agrupaciones y jerarquía, con entrada de opacidad/escala y desplazamiento leve | Identidad y origen/destino deterministas |
| Rutas/nodos | Solo cuando el significado requiera relaciones; se consolidan a partir de unidades existentes | No presentar como generación automática si la acción no se ha verificado |
| Texto/UI | Legible al final de cada revelación | No cubrirlo con glow ni deformarlo |
| Cámara/foco | Profundidad mediante encuadre, perspectiva y selección de foco | No enfocar todo simultáneamente ni oscurecer el resultado |

**Coreografía propuesta para una prueba de 2,4 s (72 frames a 30 fps, NO timing original ni definitivo):**

- 0–12f: estado inicial con referencias espaciales; mantener un foco claro y pocos elementos visibles.
- 12–30f: aparición escalonada de puntos en grupos semánticos, no uno por uno a ritmo idéntico; variar el inicio por grupo con una semilla fija.
- 24–48f: estabilización de posiciones y densidad; desplazamiento controlado hacia destinos con mínima deriva, sin cruce innecesario de grupos.
- 42–60f: algunos puntos o agrupaciones se vinculan a nodos/etiquetas, solo si representa una transición editorial autorizada.
- 60–72f: asentamiento y hold; resultado completamente legible, sin partículas residuales atravesando el producto.

**Parámetros exploratorios:** probar 40–100 unidades como primera aproximación según encuadre, radios de 1,5–4 px a 1080p, opacidad por profundidad, entrada escala 0,7→1, y stagger de 1–4f por subgrupo; no imponer estas cantidades al plano final. Glow muy localizado o prescindible en modo claro; evaluar contraste y resolución. Usar una curva de desaceleración compartida (la del proyecto como baseline), sin rebote perceptible en datos. El contenido conserva posiciones finales conocidas y no depende de azar en tiempo de render.

**Ingeniería:** `SemanticParticleField`, `ParticleGroup`, `FocusController`, `SceneTimeline`; datos por ID, grupo, origen, destino, radio, peso, instante de entrada y profundidad. Remotion/React + SVG para pruebas con decenas de puntos; Canvas determinista si la densidad medida hace costoso el DOM. Aplicar `interpolate` con límites; aleatoriedad sembrada, nunca `Math.random()` por frame. Separar el espacio lógico del de cámara para que las partículas y las guías compartan transformaciones. Si se utiliza composición 2.5D, separar las capas de foco y utilizar filtros discretos. No duplicar puntos nítidos y sus copias borrosas de forma visible; evitar halo excesivo y ghosting. La prueba no requiere un motor físico si el movimiento se puede resolver por trayectorias deterministas.

**Alternativas A/B:** A: aparición localizada en sus destinos mediante opacidad y escala, más precisa y fiel al concepto de datos; B: breve convergencia desde posiciones dispersas, más narrativa, pero riesgo de parecer un efecto genérico de partículas. Comparar ambas a igual duración, sin música, en tema claro; solo ensayar oscuro si se aprueba una excepción de dirección artística.

**Criterios de aceptación:** los puntos se leen como información, no decoración; al menos dos grupos se distinguen sin depender solo del color; la transformación tiene un antes y un después identificables; el plano final permanece estable; el movimiento no tapa el foco de lectura; no hay parpadeo, estelas accidentales ni cambios aleatorios entre renders; en 9:16 se conserva la jerarquía. Revisar fotogramas inicial/intermedio/final y reproducción a velocidad normal.

**Conflicto con baseline:** `docs/efectos.md` desaconseja partículas como recurso de moda. La selección actual de Rafnell justifica estudiar una excepción semántica y localizada, no eliminar esa restricción global. ChatGPT Work debe registrar el conflicto y la propuesta de excepción, no editar la regla anterior ni declarar aprobado el tratamiento.

## 03. Linear Agent — Construcción progresiva de mapas y relaciones

**REF local L02-R02 · V01.** Seleccionado por Rafnell como referencia para cómo se crean los mapas mentales. Precisión terminológica: lo que se ve en el clip es un diagrama relacional/secuencial técnico, con columnas, cajas y conexiones; no se ha acreditado que sea un generador de mapas mentales de Linear. Lo transferible es el lenguaje de construcción de una estructura de información.

### 3.1. Desglose de evidencia

| Tiempo local aprox. | Observación |
|---|---|
| 00–06 s | Interfaz oscura en perspectiva, zona de entrada de texto; aparece una instrucción |
| 08–16 s | Respuesta textual con líneas e indicadores de color; se muestra una nueva instrucción en la zona inferior |
| 18–24,5 s | Documento/resultado textual inclinado; encabezado, bloques y tabla o contenido estructurado |
| 25,0 s | Diagrama sobre plano oscuro; cajas superiores y algunas inferiores, aún con escasa densidad de información |
| 25,5–26,5 s | Se distinguen líneas descendentes, cajas y primeras etiquetas; comienza a ocupar el espacio intermedio |
| 27,0–28,0 s | Aumentan las conexiones y etiquetas intermedias; la estructura se vuelve más explicativa |
| 28,5–30,0 s | Diagrama más completo y legible, con varios recorridos y textos distribuidos en niveles |
| 30,5–34 s | Vista más amplia de interfaz con documento y panel lateral |
| 36–42 s | Interacción textual y cierre de marca |

La sucesión 25–30 s evidencia construcción progresiva de relaciones y rótulos, pero no prueba la dirección exacta de dibujo de cada conector ni qué herramienta lo generó. No asumir una interpolación continua entre documento y diagrama, pues a 24,5 y 25 s se observan composiciones distintas.

### 3.2. Dirección artística y percepción

El diagrama se presenta como una superficie inclinada, con cajas discretas y rutas finas. Hay una jerarquía entre estructura general (cajas y líneas) y detalle semántico (textos que aparecen gradualmente). El plano no pretende que el espectador lea todo al mismo tiempo. La estructura ya visible sirve como referencia espacial cuando se añade contenido; los elementos nuevos no parecen cambiar arbitrariamente el resto del diagrama. La progresión hace visible un resultado intelectual, no solamente un indicador de carga. La profundidad es secundaria a la legibilidad. La estética oscura es un atributo de la referencia, no una orden de cambiar AFFiNE.

### 3.3. SPEC local L02-S02 — Progressive Mind Map Assembly

**Intención:** traducir el conocimiento ya presente en AFFiNE a relaciones visibles, con una secuencia comprensible de origen, organización y resultado. El mapa debe mostrar progreso; no aparecer de golpe como una imagen terminada ni crecer como un árbol ornamental. El mapa mental de AFFiNE debe respetar la UI y el contenido realmente producidos por AFFiNE AI, si la prueba confirma su comportamiento. Si la acción no está disponible, utilizar una construcción manual real del mapa o una metáfora editorial explícita, no una falsa función.

**Contenido candidato:** proyecto ficticio `Launch v2.0` como nodo central, con ramas Product, Marketing, Demo, Launch day según el guion previo, sujeto a verificar el mapa producido por la aplicación. No reutilizar los identificadores o conceptos técnicos de Linear. No imponer la topología si la IA real produce otra salida; usar la salida capturada o editarla manualmente en el flujo real.

**Orden por dependencias:** contexto/nota de origen → nodo principal → conectores primarios → nodos hijos → conectores secundarios → detalles → estado final de lectura. Cada conector debe terminar en un puerto o borde coherente; los elementos no se solapan ni quedan suspendidos sin relación. La aparición de etiquetas se coordina con el nodo, no con un temporizador aleatorio. Si se revela el conector desde el padre, el hijo puede llegar cuando el trazo se aproxima a su posición; si se revela una estructura existente, los nodos pueden aparecer antes y el trazo confirmar sus relaciones. Probar ambos métodos.

**Coreografía de prototipo, 3,6 s / 108 frames a 30 fps (candidata):**

| Frames | Acción | Cámara y foco |
|---|---|---|
| 0–18 | Conservar nodo raíz o nota seleccionada; fijar identidad del contenido | Frontal o semilateral; lectura estable |
| 18–42 | Revelar conexiones principales con stagger y aparición de nodos hijos | Dolly out leve para dar espacio a la expansión |
| 36–72 | Incorporar subramas solo si aportan significado, con etiquetas asociadas | Mantener raíz visible; seguir región que crece, sin giro brusco |
| 64–88 | Ajustar énfasis a estructura completa y mostrar relaciones relevantes | Transición suave hacia vista legible |
| 88–108 | Hold de resultado; eliminar elementos temporales de composición | No mover innecesariamente el plano |

**Ingeniería candidata:** `MindMapGraph`, `GraphNode`, `GraphEdge`, `GraphLayout`, `GraphReveal`, `CameraRig`. Definir datos en JSON con `id`, `parentId`/edges, texto, posición, estilo y `evidenceRef`. Si existe estado real capturado con Playwright, usar las posiciones finales como fuente de verdad. Si es un diagrama editorial, calcular el layout antes de animar; evitar recalcular la posición de todo el mapa a cada incorporación de nodo. SVG Bézier o rutas ortogonales según la gramática de la UI real; revelado con `stroke-dasharray`/`stroke-dashoffset` o `evolvePath`; extremos ligados a geometría de los nodos. No modificar el DOM real para fingir comportamiento no soportado. Separar captura funcional y composición editorial. Utilizar FLIP solo donde haya continuidad real o deliberadamente metafórica; texto debe mantener nitidez, sin dos copias simultáneas durante morph.

**Control de calidad:** mapa final legible a 1080p y en un móvil; orden de ramas comprensible sin sonido; ningún conector huérfano, cruce accidental ni etiqueta cortada; nodos conservan identidad; no se altera el contenido del mapa de forma arbitraria; lectura del resultado durante una pausa; prueba real de AFFiNE AI documentada antes de aprobar una escena que lo atribuya a la aplicación.

## 04. Notion — Cómo comunicar el uso de la IA

**REF local L02-R03 · V03.** Seleccionado por Rafnell: la manera en que Notion presenta la interacción con IA para adaptar ese lenguaje a AFFiNE. No se adoptan las capacidades específicas de Notion (búsqueda en Slack/mail, asignación de responsables, actualización de estados, personalización del agente) como claims de AFFiNE.

### 4.1. Desglose temporal de la película grabada

| Tiempo local aprox. | Observación | Principio transferible |
|---|---|---|
| 00–08 s | Marca, documento enmarcado en fondo azul y panel de IA | Situar IA dentro del entorno de trabajo |
| 08–09 s | Panel `How can I help you today?`, opciones y entrada | Presentar una acción reconocible |
| 10–20 s | Personalización mediante accesorios, campos de nombre/perfil y saludo del personaje | Identidad y comunicación cercana; véase SPEC de personajes |
| 21–22 s | Regreso al panel de IA | El elemento editorial vuelve al producto |
| 23–24 s | Macro tipográfico de palabras negras y caret, durante la escritura | Convertir la intención del usuario en el foco narrativo |
| 25–31 s | Prompt visible en su caja, ampliación del contenido y botón de envío | Hacer comprensible qué se solicita, no solo mostrar un clic |
| 32–33 s | Personaje junto a `Thinking` y tres puntos de color | Estado de procesamiento claramente distinguible |
| 34 s | Cambia la expresión y el texto a `Crafting` | Diferenciar etapas del progreso mediante gesto y lenguaje |
| 35–36 s | Documento y base de datos de bug tracking dentro de la interfaz | Mostrar un primer resultado, volver al contexto real |
| 38–42 s | Panel lateral de actividad con búsquedas y referencias a fuentes | Visibilizar progreso cuando el producto lo permite |
| 44 s | Tabla con filas y estados poblados | Demostrar resultado verificable, no una promesa abstracta |
| 46–52 s | Prompt aislado en fondo limpio, encabezado del agente y continuación de tarea | Continuidad de conversación y foco editorial |
| 56–60 s | Tabla, asignaciones y detalle de incidencia | Expresar resultado funcional en pantalla |
| 64 s | Transcripción de reunión y personaje con accesorio relacionado | Personaje contextualiza una actividad |
| 68–72 s | Nueva instrucción y tabla con estados actualizados | Ciclo de seguimiento y consecuencia |
| 76–80 s | Tarjeta `Bug Wrangler` y cuadrícula de perfiles de agentes | Resolver identidad del agente y amplitud de posibilidades |

Los rótulos Thinking/Crafting se leen directamente en muestras. El audio y los cortes exactos no se han analizado; no se acredita la duración real de ejecución de IA ni el método de animación del original.

### 4.2. SPEC local L02-S03 — AI Interaction Storytelling

**Intención:** que el espectador comprenda la IA por la acción que desea realizar y el cambio útil que observa, no por una nube de partículas o la palabra AI. La escena debe tener causalidad visual: hay una necesidad, una instrucción, una respuesta y un resultado que conserva el contexto del trabajo. Notion alterna UI realista con planos editoriales aislados: podemos adaptar ese principio para reducir la carga cognitiva, manteniendo la identidad de AFFiNE.

**Secuencia candidata:**

1. Contexto: documento/notas reales del proyecto ficticio; selección de contenido si AFFiNE exige esa acción.
2. Invocación: abrir el menú o panel real de AFFiNE AI; dar protagonismo a la acción que efectivamente existe. No colocar botones inventados.
3. Intención: mostrar la instrucción o la acción seleccionada con encuadre cercano. Un macro tipográfico editorial puede aislar una frase clave y regresar a la UI; si la función se dispara sin prompt, no inventar un prompt necesario para demostrarla.
4. Procesamiento: estado real capturado, o intervalo editorial claramente separado. El personaje puede aportar un gesto de espera o atención. No mostrar búsquedas, fuentes, análisis o estados que la aplicación no exponga.
5. Resultado: mapa mental generado real, si disponible; revelar su estructura progresivamente como tratamiento de presentación y no prometer generación instantánea.
6. Confirmación: regresar a una vista legible con el resultado, mostrar una acción real de edición o continuación si está verificada.

**Ritmo candidato:** 6 s es el espacio de IA del guion baseline (29–35 s), no una obligación de encajar todos los recursos. Probar una versión compacta de 6 s centrada en invocación + resultado y otra de 8–10 s para un clip autónomo si el personaje, macro tipográfico y estados necesitan espacio. No acelerar texto hasta hacerlo ilegible. Si no caben, priorizar comprensión de producto por encima del personaje. No extender el master de 45 s sin aprobación del equipo.

**Composición:** conservar superficies y tipografía de AFFiNE en la UI, controlar fondo y contraste en los insertos editoriales, hacer que el elemento protagonista ocupe el área de lectura central, utilizar una transición de anclaje entre la caja de texto del producto y el macro, y volver al mismo contexto. Los límites de encuadre deben recomponerse para 9:16. No adoptar el azul de Notion, sus textos, su branding ni su layout de panel.

**Ingeniería:** `AIInteractionSequence`, `PromptFocus`, `EditorialTypeMacro`, `ProcessingIndicator`, `AIResultReveal`; máquina de estados `context → invoke → input/action → processing → result → confirm`. Estados vinculados a evidencia o marcados explícitamente como editorial. Capturar con Playwright pantalla, textos, selectores, posición y tamaño de los elementos; almacenar frames reales sin credenciales. No presentar una ejecución simulada como captura real. Para esperas variables, registrar duración real de la prueba y permitir compresión editorial transparente; no afirmar resultados en segundos. Si el resultado no es determinista, utilizar una captura de una ejecución real ya validada para el render reproducible.

## 05. Notion — Personajes como lenguaje narrativo

**REF local L02-R04 · V03, principalmente 10–20, 32–34, 64 y 76–80 s.** Dirección expresamente seleccionada por Rafnell: los personajes. No se ha aprobado un personaje concreto ni su forma visual final. No confundir un personaje editorial con una capacidad de personalización de AFFiNE.

### 5.1. Observaciones concretas

- A 10 s aparece una cara simple de contorno negro dentro de una superficie circular clara. Debajo hay una hilera de tarjetas con accesorios dibujados; tamaño y posición enfatizan la opción central. El fondo es neutro y queda suficiente espacio negativo.
- A 11–13 s el objeto seleccionado cambia (lápiz, luego sombrero en muestras sucesivas); el accesorio se vincula visualmente con la cara y la opción elegida se marca con borde azul. La identidad de la cara permanece reconocible mientras varía su contexto. No se ha comprobado si el recorrido entre las opciones es continuo o si hay cortes internos.
- A 14–18 s aparecen campos de nombre y perfil. La personalización se comunica mediante una interacción realista y luego un menú.
- A 20 s se aísla el personaje con un saludo `Howdy, Partner!`; composición sencilla con texto y gesto visual, no necesita una escena tridimensional completa.
- A 32–34 s se reutiliza el mismo personaje en una pantalla de estado; cambia el texto `Thinking` a `Crafting`, cambia la expresión dibujada y permanecen pequeños puntos de color. La variación del rostro comunica actividad sin transformar su identidad entera.
- A 64 s un personaje aparece junto a un bloque de transcripción con un accesorio azul; al final se muestra una tarjeta con nombre de rol y una cuadrícula de perfiles. El personaje funciona como señal de contexto, no únicamente como decoración.

### 5.2. SPEC local L02-S04 — AFFiNE Character Motion System

**Objetivo:** crear una identidad visual original que haga más comprensible y humana la presencia de IA en AFFiNE, sin infantilizar el producto ni robar protagonismo a la demostración. El personaje será un elemento narrativo editorial mientras no exista evidencia de que es un elemento oficial o personalizable de la interfaz de AFFiNE. No copiar la cara, el sombrero, el nombre, el estilo de dibujo exacto ni los accesorios de Notion. No afirmar que AFFiNE incorpora agentes con personalidad configurable por adoptar esta referencia.

**Propuesta de diseño original (en discusión):** una figura geométrica compacta y minimalista, relacionada con la lógica visual de bloques, notas y conexiones de AFFiNE. Explorar dos rutas: A, un núcleo abstracto con ojos simples y microgestos, más tecnológico; B, un módulo geométrico con rasgos expresivos mínimos y elemento contextual, más cercano. No crear un elenco entero hasta aprobar un personaje base. Mantener silueta clara, coherencia de proporciones, pocos trazos, contraste suficiente y un área de seguridad para que el gesto se reconozca en pequeño. La paleta, tipografía, radios y textura deben derivarse de la dirección artística propia, no de Notion. Aún no se han definido forma, nombre, color o número de personajes.

| Estado candidato | Gesto propuesto | Función narrativa |
|---|---|---|
| Idle | Pose estable, movimiento casi imperceptible | Presencia sin distracción |
| Atención | Mirada o inclinación hacia la acción del usuario | Dirigir atención |
| Procesamiento | Variación leve de expresión o pulso rítmico discreto | Indicar espera editorial |
| Construcción | Cambio de orientación/gesto hacia el mapa | Asociar IA con transformación |
| Resultado | Asentamiento o pequeña reacción contenida | Confirmar que la acción terminó |
| Salida | Reducir escala o desaparecer mediante transición ligada a UI | Devolver protagonismo al resultado |

**Rig y capas:** `CharacterRoot` (posición/escala/rotación), `Body`, `Face/Eyes`, `Expression`, `AccessorySlot` opcional, `StatusLabel`, `Shadow` opcional. Definir pivotes, anclas y límites de movimiento; expresión independiente del movimiento de cámara. SVG o React/CSS para prototipo 2D; no añadir 3D si no mejora la lectura. Usar pose keys y estados interpolables; mantener expresiones asimétricas solo si se aprueban. Evitar rebote en cada estado, blinking constante, vibración o gestos humanos exagerados. Como referencia de ritmo, probar transiciones de expresión de 6–12 frames y entradas de 10–18 frames a 30 fps; son hipótesis, no medidas del original. La posición editorial no debe ocultar textos, nodos ni controles críticos.

**Pruebas de aceptación:** lámina de siluetas A/B, estados de expresión en neutral y acción, miniatura a tamaño de móvil, prueba animada de 2–3 s sin música, y prueba en contexto de UI. El personaje debe ser original, reconocible en todos los estados, expresar el cambio de actividad sin texto si es posible, y no inducir al espectador a creer que está viendo una función inexistente. Probar versión sin personaje como control: si la versión con personaje empeora la comprensión del producto, reducir su presencia o reservarlo para el clip de IA.

## 06. Integración de los recursos (propuesta, no storyboard aprobado)

La intención conjunta no es mezclar las identidades de Linear y Notion. Linear aporta la **gramática de información**: puntos, formación de estructura, conexiones y foco. Notion aporta la **gramática narrativa de IA**: acción del usuario, estados, personaje y resultado. AFFiNE aporta el producto, su contenido, identidad y comportamiento real. La unión puede ser especialmente efectiva cuando los elementos dispersos de la investigación se convierten en conocimiento organizado y la IA ayuda a desarrollar el mapa, siempre que la funcionalidad se compruebe.

| SPEC local | Ubicación candidata | Dependencia | Prioridad sugerida |
|---|---|---|---|
| L02-S01 Particle Reveal | Fragmentación/puente hacia organización; o acento antes del mapa | Excepción acotada de regla antipartículas, dirección de arte | Alta |
| L02-S02 Mind Map Assembly | Plan, baseline 29–35 s | Validación real de mapa AI; layout y tiempo | Alta |
| L02-S03 AI Interaction | Plan o clip independiente | Verificar acción, entrada, estados y salida de AFFiNE | Alta |
| L02-S04 Character System | Inserto editorial de IA o clip independiente | Aprobación diseño y alcance editorial | Media-alta |

No insertar los cuatro recursos simultáneamente en el mismo segundo. La película mantiene un clímax protagonista y debe poder comprenderse sin sonido. El despliegue Page→Edgeless del baseline no se sustituye automáticamente por el mapa ni por el personaje. Evitar competencia entre puntos, cámara, conectores, personaje, texto y resultado. Cada plano debe tener una jerarquía de atención principal.

## 07. Registro de decisiones de este lote

| ID provisional | Alcance seleccionado por Rafnell | Estado creativo | Implementación |
|---|---|---|---|
| L02-D01 | Linear: adoptar principio de aparición de partículas | Selección expresa del recurso; tratamiento por aprobar | No iniciada |
| L02-D02 | Linear: adoptar principio de construcción de mapas/relaciones | Selección expresa del recurso; tratamiento por aprobar | Pendiente de validación funcional |
| L02-D03 | Notion: adaptar lenguaje de interacción y comunicación de IA | Selección expresa del recurso; tratamiento por aprobar | Pendiente de validación funcional |
| L02-D04 | Notion: adaptar uso narrativo de personajes | Selección expresa del recurso; personaje original por definir | No iniciada |

No registrar como APROBADA una SPEC completa por la selección expresa de su referencia. Las decisiones de detalle sobre geometría, paleta, easing, timing, presencia en master o clip y personaje quedan en discusión. No hay rechazo global del Lote 01 ni aprobación de cambios de storyboard. No se ha generado ningún prototipo ni aprobado producción.

## 08. Instrucciones operativas para ChatGPT Work

1. Trabajar exclusivamente en `https://github.com/rafnellm/Affine-Animation.git`, rama existente `docs/estrategia-y-guion`, raíz `docs/marco-de-referencias/`. No utilizar el repositorio `morfemartin/Affine-Animation`. Leer README, índice, registro de decisiones, matriz de integración y fichas existentes antes de escribir. No fusionar ni sincronizar ramas, no sobrescribir documentos previos, no modificar código de producción.
2. Registrar las fuentes por obra en `referencias/linear-insights/`, `referencias/linear-agent/`, `referencias/notion-3-agents/`, reutilizando rutas existentes si ya están registradas. Crear o actualizar VIDEO.md y REF individuales con IDs globales no duplicados. Los intervalos locales pueden incluir sufijo o metadato que indique MOV; no usar como timecodes originales.
3. Crear las cuatro SPEC en familias pertinentes de `especificaciones/`, conservando toda la profundidad de este documento, distinguiendo observación, interpretación, mandato del director y parámetros propuestos. Vincular las fichas al Lote 01 donde exista relación (marcos/cámara, conectores, IA, sistemas gráficos), sin duplicar decisiones.
4. Actualizar `00-indice-maestro.md`, `02-registro-de-decisiones.md`, `03-matriz-de-integracion.md` y, si procede, la sección de conflictos de `01-direccion-creativa.md`. Registrar la excepción propuesta de partículas sin borrar la regla anterior. Indicar que no se autoriza producción ni se aprobaron parámetros.
5. Los MOV/JPEG son referencias de terceros para análisis. El repositorio es público según contexto previo; antes de subir material comprobar permisos/autoría y privacidad. Las grabaciones contienen interfaz de navegador y ventanas de comunicación. Si no existe autorización, publicar solo texto propio, metadatos y enlaces; conservar originales fuera del repositorio público y registrar acceso/restricción. No publicar capturas ni HTML que incorpore esos fotogramas si no se ha autorizado. No usar el HTML de revisión como reemplazo de fichas Markdown.
6. Verificar IDs, rutas, enlaces, cambios y commit remoto; devolver enlace al directorio, fichas publicadas y SHA. Si la escritura falla, informar el error y conservar paquete listo, sin declarar publicación. No iniciar Claude Code ni pruebas de código sin orden posterior.

## 09. Orden de lectura para Claude Code (cuando se autorice la ejecución)

Leer primero principios y decisiones vigentes, luego este lote y su relación con el Lote 01, guion y fichas técnicas del proyecto. Validar estado real de AFFiNE con pruebas de producto antes de construir escenas que lo representen. Planificar prototipos aislados A/B de partículas, grafo, flujo de IA y personaje; producir únicamente después de recibir autorización. Presentar parámetros elegidos, riesgos, evidencias y criterios de revisión. La libertad técnica no permite alterar la intención creativa seleccionada ni resolver conflictos de dirección por cuenta propia.


<!-- FIN PARTE B -->
