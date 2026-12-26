# SPEC-009 — Progressive Mind Map Assembly

Versión documental 1.0. Alcance candidato. Estado creativo: Recurso seleccionado. Tratamiento pendiente. Ejecución: PENDIENTE DE VALIDACIÓN FUNCIONAL. Parámetros, ubicación, tratamiento y criterios requieren la revisión prevista en el marco.

[REF-009](../../referencias/linear-agent/REF-009_progressive-mind-map-assembly.md) · [DEC-008](../../02-registro-de-decisiones.md#dec-008) · [Especificación de origen y contexto completo](../../lotes/lote-02/AFFINE_Marco_Referencial_Lote_02.md#33-spec-local-l02-s02--progressive-mind-map-assembly) · [Matriz](../../03-matriz-de-integracion.md)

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
