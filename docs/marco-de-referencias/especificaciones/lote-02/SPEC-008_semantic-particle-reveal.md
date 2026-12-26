# SPEC-008 — Semantic Particle Reveal

Versión documental 1.0. Alcance candidato. Estado creativo: Recurso seleccionado. Tratamiento pendiente. Ejecución: NO INICIADA. Parámetros, ubicación, tratamiento y criterios requieren la revisión prevista en el marco.

[REF-008](../../referencias/linear-insights/REF-008_semantic-particle-reveal.md) · [DEC-007](../../02-registro-de-decisiones.md#dec-007) · [Especificación de origen y contexto completo](../../lotes/lote-02/AFFINE_Marco_Referencial_Lote_02.md#23-spec-local-l02-s01--semantic-particle-reveal) · [Matriz](../../03-matriz-de-integracion.md)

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
