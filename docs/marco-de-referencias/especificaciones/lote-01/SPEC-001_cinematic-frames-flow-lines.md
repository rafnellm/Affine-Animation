# SPEC-001 — Cinematic Frames & Flow Lines

Versión documental 1.0. Alcance candidato. Estado creativo: Estudio priorizado. Ejecución: NO INICIADA. Parámetros, ubicación, tratamiento y criterios requieren la revisión prevista en el marco.

[REF-001](../../referencias/linear-releases/REF-001_cinematic-frames-flow-lines.md) · [DEC-002](../../02-registro-de-decisiones.md#dec-002) · [Especificación de origen y contexto completo](../../lotes/lote-01/AFFINE_Marco_Referencial_Lote_01.md#23-spec-local-l01--entrada-de-marcos--sistema-de-rutas) · [Matriz](../../03-matriz-de-integracion.md)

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
