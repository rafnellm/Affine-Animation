# Cruce CTX-001 / CTX-002 → storyboard V4

Propuesta para revisión; no hay nada aprobado. Este cruce relaciona cada viñeta del [storyboard V4](../storyboard/v4/README.md) con los recursos del [repositorio de contexto](../repositorio-de-contexto/00-indice-maestro.md) que podrían servirle.

Las viñetas del storyboard se citan como **V4-Pnn**. Así no se confunden con los planos de CTX-002, que también usan "P".

## Reglas del cruce

- **Se transfiere el principio, no el diseño.** No se toman logotipos, metraje, paleta ni UI de Planr Omnia ni de Nexyn.
- **Manda el producto.** Si un recurso implica algo que AFFiNE no hace (fusión automática, división en bloques, IA ejecutada sin A2), ese uso no entra. La referencia es la [validación funcional](../validacion-funcional/README.md).
- **Los tiempos de CTX no se copian.** Son de grabaciones con cadencia variable y sirven solo como orden de magnitud.

## Cruce por escena

| Escena | Viñetas V4 | Recurso CTX | Qué aporta | Riesgo o límite |
|---|---|---|---|---|
| 01 Ruido | V4-P02–P03 | CTX-001 apertura (00:03–00:10); [MOTION-012](../repositorio-de-contexto/CTX-002/motion-library/MOTION-012/README.md) entrada perimetral de paneles | Hace legible la dispersión con 2–3 artefactos del mismo lanzamiento que entran desde los bordes | Puede alargar la escena; el producto ya llega tarde (D-SB-02) |
| 02 Fusión | V4-P04–P06 | [MOTION-013](../repositorio-de-contexto/CTX-002/motion-library/MOTION-013/README.md) corte de mosaico a ventana unificada | Alternativa más corta a la fractura de P05: corte a una sola vista con escala 1,08 → 1 | Es un corte, no una fusión. Sirve como **plan B** si la fractura no se entiende en el animatic |
| 02–03 Puente | V4-P06–P08 | [MOTION-011](../repositorio-de-contexto/CTX-002/motion-library/MOTION-011/README.md) retícula a iris; [MOTION-024](../repositorio-de-contexto/CTX-002/motion-library/MOTION-024/README.md) match con blur transitorio | El iris delimita el paso editorial → UI. El match de P08 (losa → Page) puede apoyarse en un blur de 2–4 fotogramas | El iris no debe leerse como "procesamiento" de AFFiNE |
| 04 Page | V4-P09–P10 | CTX-001 F14–F15 (vecindad metáfora → UI) | Cuando la metáfora termina, el siguiente estado tiene un ancla reconocible: el título "Launch v2.0" | Necesita A3 para los cursores reales |
| 05 Despliegue | V4-P12–P15 | [MOTION-024](../repositorio-de-contexto/CTX-002/motion-library/MOTION-024/README.md) match de pantalla | Cubre el corte seco de la app (sin animación nativa) con un match por posición del documento | La nota debe seguir siendo **una**. No sugerir división automática |
| 06 Lienzo | V4-P16–P18 | [MOTION-015](../repositorio-de-contexto/CTX-002/motion-library/MOTION-015/README.md) tarjetas con guía punteada; CTX-001 "sistema como relación" | Guía punteada como anticipo del conector; los pulsos solo si explican la relación | El conector real (A5) va primero; la guía es opcional |
| 07 IA | V4-P19–P23 | CTX-001 "preguntas progresivas" (F14–F19); [MOTION-017](../repositorio-de-contexto/CTX-002/motion-library/MOTION-017/README.md) arco abierto de carga | Una sola pregunta completa y legible, mejor que varias comprimidas. El arco abierto puede representar la espera de P21 | Sin A2, nada de esto se exhibe como IA real. Para la variante B no aplica |
| 08 Acción | V4-P24–P27 | [MOTION-019](../repositorio-de-contexto/CTX-002/motion-library/MOTION-019/README.md) cascada a tabla; [MOTION-020](../repositorio-de-contexto/CTX-002/motion-library/MOTION-020/README.md) cambio de estado bajo el cursor; [MOTION-025](../repositorio-de-contexto/CTX-002/motion-library/MOTION-025/README.md) checklist por filas | MOTION-019 encaja con "Create Table": párrafos → filas. MOTION-020 resuelve P27 si A4 confirma el arrastre: una sola tarjeta cambia a Done | MOTION-020 depende de A4. Sin A4, P27 sigue en hold |
| 09 Cierre | V4-P28–P29 | [MOTION-027](../repositorio-de-contexto/CTX-002/motion-library/MOTION-027/README.md) construcción del lockup; CTX-001 F21–F22 | Construcción del logo y línea secundaria; encuadre reservado solo a la marca | Necesita el logo oficial. Respetar el hold de ≥ 3 s |

## Seis candidatos para el animatic

Son los que más ayudan con menos riesgo:

1. **MOTION-024** en V4-P08 y V4-P12–P13: el match oculta los cortes secos sin inventar comportamiento.
2. **MOTION-019** en V4-P25: párrafos a filas, que es literalmente lo que hace "Create Table".
3. **MOTION-020** en V4-P27, condicionado a A4: resuelve la discrepancia de "nada se completa solo".
4. **MOTION-013** como plan B de V4-P05: A/B frente a la fractura.
5. **CTX-001, consulta única y legible**, en V4-P19–P23: refuerza la regla de una sola pregunta.
6. **MOTION-027** en V4-P29: estructura del cierre de marca.

## Dejados fuera

- **MOTION-003, 004, 005, 014, 022 y 026:** dependen de retratos o metraje humano. No hay personas en el guion.
- **MOTION-002 y 008:** son ornamento sin significado, y chocan con la regla "sin partículas" (D-SB-10).
- **CTX-001 F20, una promesa para varios roles:** competiría con el mensaje único.

## Si se aprueba

Cada recurso aprobado se registra como DEC en el [registro de decisiones](../marco-de-referencias/02-registro-de-decisiones.md), con la viñeta V4 y el MOTION citados. Después se actualiza el beat sheet del storyboard.
