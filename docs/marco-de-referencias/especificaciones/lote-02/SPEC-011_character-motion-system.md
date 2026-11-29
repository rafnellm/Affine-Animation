# SPEC-011 — Character Motion System

Versión documental 1.0. Alcance candidato. Estado creativo: Recurso seleccionado. Diseño pendiente. Ejecución: NO INICIADA. Parámetros, ubicación, tratamiento y criterios requieren la revisión prevista en el marco.

[REF-011](../../referencias/notion-agents/REF-011_character-motion-system.md) · [DEC-010](../../02-registro-de-decisiones.md#dec-010) · [Especificación de origen y contexto completo](../../lotes/lote-02/AFFINE_Marco_Referencial_Lote_02.md#52-spec-local-l02-s04--affine-character-motion-system) · [Matriz](../../03-matriz-de-integracion.md)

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
