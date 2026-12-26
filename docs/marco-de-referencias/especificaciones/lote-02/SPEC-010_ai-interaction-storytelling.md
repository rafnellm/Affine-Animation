# SPEC-010 — AI Interaction Storytelling

Versión documental 1.0. Alcance candidato. Estado creativo: Recurso seleccionado. Tratamiento pendiente. Ejecución: PENDIENTE DE VALIDACIÓN FUNCIONAL. Parámetros, ubicación, tratamiento y criterios requieren la revisión prevista en el marco.

[REF-010](../../referencias/notion-agents/REF-010_ai-interaction-storytelling.md) · [DEC-009](../../02-registro-de-decisiones.md#dec-009) · [Especificación de origen y contexto completo](../../lotes/lote-02/AFFINE_Marco_Referencial_Lote_02.md#42-spec-local-l02-s03--ai-interaction-storytelling) · [Matriz](../../03-matriz-de-integracion.md)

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
