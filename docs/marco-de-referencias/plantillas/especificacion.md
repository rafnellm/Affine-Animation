# SPEC-XXX — [Nombre inequívoco de la solución]

Versión vigente; alcance (global o escena); estado creativo; estado técnico; REF/DEC enlazadas; dependencias; responsable de revisión. Toda sección sin información queda como pendiente o no aplicable con razón.

### 1. Intención y contexto
Definir el problema a resolver, objetivo comercial, objetivo narrativo y percepción buscada. Explicar por qué el recurso es necesario, por qué esta solución y no otra, qué se decidió en conversación y qué se ha rechazado. Relacionarlo con la promesa de AFFiNE y con lo que ocurre antes/después. No escribir únicamente "hacer morph premium" o "como Linear".

### 2. Contrato creativo
- Obligatorio (MUST): decisiones aprobadas observables.
- Preferido (SHOULD): dirección deseada, abierta a alternativas justificadas.
- Opcional (MAY): espacio de exploración.
- Prohibido (MUST NOT): recursos rechazados, límites y razón.
- Pendiente: preguntas concretas que requieren resolución.
Cada MUST/MUST NOT debe referenciar una DEC vigente o restricción verificada. Parámetros sugeridos no son automáticamente requisitos.

### 3. Diseño por capas y estados
| Capa / objeto persistente | Función | Estado inicial | Comportamiento y relaciones | Estado final | Restricción |
|---|---|---|---|---|---|

Incluir IDs semánticos persistentes para UI/elementos compartidos, orden Z, fondo, retícula, contenido, tipografía, color, espacios, alineación, materiales, sombras, enfoque, luz y cámara según aplique. Especificar qué permanece fijo, qué cambia y qué no puede desaparecer o duplicarse. Identificar recursos de UI real frente a reconstrucción editorial. Describir la composición en keyframes o estados verificables, incluyendo márgenes y safe areas.

### 4. Coreografía temporal y espacial
| Beat/tiempo propuesto | Acción | Elemento protagonista | Cámara | Motion y transición | Audio | Función perceptiva |
|---|---|---|---|---|---|---|

Definir anticipación, inicio, desarrollo, clímax, asentamiento y salida, velocidades relativas, pausas de lectura, trayectoria, escala, rotación, parallax, profundidad, anclaje y continuidad con escenas vecinas. Separar timing original observado de timing propio propuesto. Si hay valores numéricos (fps, frames, easing, duración, perspectiva, stagger, blur), marcarlos como aprobados, candidatos de prototipo o pendientes. No inventar cifras para dar apariencia de precisión. Evitar movimientos simultáneos que compitan por la atención. Justificar cada movimiento por su función.

### 5. Diseño sonoro y sincronización
Función de música, acentos, silencio, transitorios, microinteracciones y dinámica. Indicar qué evento se sincroniza y qué elementos mantienen movimiento independiente. BPM, pistas, cues y derechos únicamente si comprobados; si no, plantear ruta candidata y validación. Mantener comprensión sin audio. No replicar música protegida sin licencia.

### 6. Verdad del producto y continuidad
Función real que se muestra, versión/entorno y estados de UI necesarios; evidencia y acciones manuales/automáticas. Separar transición editorial de comportamiento nativo. Bloquear demostraciones engañosas. Si una función no existe o no es accesible, presentar alternativa fiel para aprobación. No convertir bloques en tarjetas o mapas en Kanban automáticamente por una decisión estética no validada.

### 7. Traducción a ingeniería (propuesta, no ejecución automática)
- Componentes, interfaces de datos, fuentes de UI y assets autorizados; estados, coordenadas y anclajes de captura.
- Algoritmo o pseudocódigo solo cuando ayude a comprender el comportamiento; propiedad animada, espacio de coordenadas, interpolación, orden de composición y estrategia para transiciones.
- Reutilización del stack existente (Remotion/React/TS, Playwright, SVG/CSS según documentación y factibilidad); no imponer librerías nuevas sin necesidad y justificación. Verificar APIs y versión antes de implementar.
- Timeline determinista por frame, persistencia de identidad, sincronización, manejo de reflow, resolución de capturas y render; evitar ghosting, saltos, texto deformado, cambios de tipografía y duplicación de capas.
- Variantes 16:9, 9:16 y 1:1 si aplican: composición propia, legibilidad y zonas seguras; no recorte ciego. Localización EN/ES cuando corresponda.
- Dependencias, opciones A/B, coste/risgo, fallback, pruebas de factibilidad y límites de libertad técnica.

### 8. Prueba mínima y criterios de aceptación
| AC-ID | Criterio observable | Método / evidencia | Bloqueante o no | Resultado |
|---|---|---|---|---|

Proponer primer prototipo que aísle el riesgo principal. Revisar fotogramas de inicio, intermedios, final, reproducción normal y sin audio, continuidad al pasar de escena y composición por formato. Definir signos concretos de fallo y qué corregir; no rellenar un puntaje ficticio. Validar comprensión y fidelidad del producto antes del pulido. La aprobación humana debe quedar registrada, no inferida del render.

### 9. Historial, rechazos y cuestiones abiertas
Lista de DEC relacionadas y vigentes; decisiones sustituidas, razón de rechazo, revisiones de prototipos, pendientes de producto, datos o derechos. Mantener enlaces a evidencias. Registrar el siguiente paso concreto sin simular trabajo completado.
