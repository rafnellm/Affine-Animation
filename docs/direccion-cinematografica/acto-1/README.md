# Acto I · The Beginning (propuesta para aprobación)

**Estado: PROPUESTA.** No hay nada aprobado. Este documento cubre las fases 02–04 solo para el acto I, según el encargo: "primero presenta el Acto I y espera aprobación creativa".

**Storyboard principal en boceto:** [boceto/acto-1-boceto.pdf](boceto/acto-1-boceto.pdf) (también en HTML). Por decisión de dirección del 18-dic, el storyboard se hace con bocetos y esquemas, **no con imágenes generadas**, para no gastar créditos.

Antes de ese cambio se generaron 4 fotogramas de prueba (carpeta `frames/`). Se conservan solo como **referencia de luz y paleta**: no son storyboard ni styleframes aprobados, y no se generarán más.

---

## 1. Master Narrative (película completa, resumen)

Una idea nace en papel, sobre una mesa tranquila (I). Entra en la pantalla y se convierte en luz y espacio (II). Allí se reparte entre ventanas: cada colaborador abre la suya, y la idea se rompe en trozos que no pueden viajar de una a otra (III). El espacio cede: ventanas y cursores convergen en un único lugar (IV). Ese lugar es AFFiNE, donde la misma idea se escribe, se despliega en el lienzo, se ramifica y se convierte en plan (V). Todo se condensa en un solo símbolo (VI).

**Motivo de continuidad de toda la película: la cruz de luz de la ventana.**

| Acto | Dónde aparece la cruz de luz |
|---|---|
| I | Proyección suave del sol sobre la pantalla |
| II | Se convierte en las primeras líneas del espacio digital |
| III | Es la retícula que separa las ventanas |
| IV | Es el eje donde todo converge |
| VI | Es el gesto que construye el símbolo |

Este motivo es una propuesta de dirección.

| Acto | Tiempo propuesto (45 s) | Emoción | Luz |
|---|---|---|---|
| I The Beginning | 0,0–5,0 s | Calma, intención | Mañana cálida, natural |
| II Enter the Digital World | 5,0–8,0 s | Asombro, apertura | La luz de la pantalla se vuelve espacio |
| III Fragmentation | 8,0–15,0 s | Fricción, ruido coreografiado | Luz fría, múltiples fuentes |
| IV Convergence | 15,0–20,0 s | Liberación (hero) | Las fuentes se unen en una sola |
| V AFFiNE Experience | 20,0–39,0 s | Claridad, control | UI real, tema claro |
| VI Brand Reveal | 39,0–45,0 s | Resolución | Vuelve la luz cálida del acto I |

## 2. Reference-to-Scene Matrix (acto I)

| Plano | Referencia | Principio documentado en el repo | Cómo lo transferimos | Qué NO copiamos |
|---|---|---|---|---|
| 1A–1C | **REF-002/003 Microsoft Loop, V01-B** (Lote 01 §3) | La UI aparece dentro de una laptop sobre una mesa clara con luz suave. El dispositivo da escala física; el producto manda | Mesa, laptop y luz suave como contexto físico. La regla de alinear los 4 vértices de la pantalla prepara la entrada del acto II | Set, accesorios, paleta lila, UI de Loop |
| 1B | **CTX-001** (aprendizaje "problema antes de marca") | Hacer visible la idea antes de la marca | El título habla de ideas, no de AFFiNE. La marca no aparece hasta el acto V | Gráficos y textos de Omnia |
| 1C–1D | **REF-008 Linear Insights, V02 00–08 s** (Lote 02 §2) | Cambio de escala "universo → detalle", que primero comunica el concepto | Invertido: de la mesa (detalle físico) al espacio digital (universo) | Look oscuro, gráficos y textos de Linear |
| 1A–1D | **REF-012 Atelier Cologne** (Lote 04) | Lo intangible se traduce en materia y luz | La luz de la mañana es el material del acto I y anticipa la transformación del acto IV | Esculturas, flores, iluminación de FutureDeluxe |

> Ninguna de estas referencias se ha visto en vídeo desde este entorno. Se usan los análisis escritos del repo (ver [auditoría](../01-auditoria-repositorio.md) §3).

## 3. Shot List · acto I (30 fps, 150 frames)

| Plano | Tiempo | Frames | Fotograma | Tipo de plano | Lente | Acción |
|---|---|---|---|---|---|---|
| **1A** | 0,0–1,6 s | 0–47 | Boceto 1A · ref. [KF1](frames/KF1-master.png) | Plano general, 3/4, cámara a la altura de los ojos, algo por encima de la mesa | 35 mm equivalente, f/4 | Silencio visual. La luz se asienta. El cuaderno con el boceto (la idea en papel) es el primer punto de lectura; la pantalla es el más brillante |
| **1B** | 1,6–3,4 s | 48–101 | Boceto 1B · ref. [KF2](frames/KF2-medio.png) | Plano medio frontal | 35 mm, f/2.8 (la taza se desenfoca) | Aparece el título sobre la pared, arriba de la laptop. La cámara sigue avanzando y gira hacia el frente de la pantalla |
| **1C** | 3,4–4,5 s | 102–134 | Boceto 1C · ref. [KF3](frames/KF3-pantalla.png) | Primer plano de la pantalla (80 % del cuadro) | 35 mm, f/2 | Sale el título. En la pantalla, una página con pocas líneas: la idea ya está en digital. La exposición sube ligeramente |
| **1D** | 4,5–5,0 s | 135–149 | Boceto 1D · ref. [KF4](frames/KF4-umbral.png) | La pantalla ocupa todo el cuadro | — | La cámara atraviesa el cristal. Solo quedan luz, la textura de píxel y la cruz del reflejo de la ventana. **Umbral hacia el acto II** |

### Mensaje del acto I (copy candidato)

- **Opción A (recomendada):** "Ideas don't stay in one shape." Viene del gancho de [`guion.md`](../../guion.md) y prepara el conflicto del acto III. Rima con el cierre aprobado: "One space for every shape of an idea."
- **Opción B:** "Every idea starts somewhere."

Tipografía: grotesca neutra, peso regular, gris grafito (no negro puro), unas 1/14 de la altura del cuadro. Va pegada a la pared, en el espacio negativo sobre la laptop, como si estuviera en el set.

- Entra con un fundido de 8 frames y un desplazamiento vertical de 6 px.
- Se mantiene 1,4 s (5 palabras, lectura cómoda).
- Sale con un fundido de 6 frames.
- **Se compone en código**, nunca dentro de la imagen generada.

## 4. Camera Movement Specification

- **Un solo movimiento continuo de 0,6 s a 5,0 s.** No hay cortes en el acto I.
  - 0,0–0,6 s: cámara quieta, plano de establecimiento.
  - 0,6–3,4 s: **dolly in** con un **arco de unos 20°**, de 3/4 a frontal. El motivo es alinear la cámara con el plano de la pantalla; es la regla de los 4 vértices de Loop. Curva *ease-in-out* suave.
  - 3,4–5,0 s: **aceleración progresiva**, un empuje final. La velocidad del último segundo es unas 3 veces la del tramo medio. Así se siente que la cámara "es absorbida" por la pantalla, sin un salto.
- **Sin zoom óptico** (no cambia la perspectiva de golpe), sin cámara en mano y sin giro sobre el eje de la lente (roll).
- **Foco:** sigue a la pantalla todo el tiempo. La profundidad de campo se va estrechando (f/4 → f/2) para que el mundo físico se disuelva antes de entrar.

## 5. Transition Specification · 1D → acto II

| Elemento | Antes (final del 1D) | Después (inicio del acto II) | Puente |
|---|---|---|---|
| Luz | Blanco cálido con la cruz de la ventana | Espacio claro y frío, con profundidad | La cruz de luz se separa del cristal y se convierte en las primeras líneas del espacio (REF-001: la línea es relación) |
| Textura | Retícula de píxel, apenas visible | Retícula de puntos o plano de suelo | La retícula de píxel se escala hasta convertirse en el plano del espacio digital |
| Exposición | Sube un tercio de paso en 0,5 s | Baja a su nivel normal | Sin destello blanco total: la continuidad es de forma, no un *flash* |
| Sonido | Inhalación de aire que sube | Espacio abierto y reverberante | Corte sonoro en el frame 150 |

La transición es **continua**: no hay corte ni fundido a blanco.

## 6. Visual Continuity Guide (constantes que fija el acto I)

| Elemento | Valor fijado | Debe repetirse en |
|---|---|---|
| Laptop | Aluminio plateado, sin logotipo, bisel negro fino | Solo en el acto I (y opcionalmente como eco en el VI) |
| Mesa | Roble claro mate | Acto VI, si se vuelve al mundo físico |
| Pared | Yeso blanco cálido | — |
| Luz | Mañana desde la izquierda, sombras largas a la derecha, cálida (≈ 4.300 K) | Acto VI: misma dirección y temperatura |
| Motivo | Cruz de luz de la ventana | Actos II–VI (ver §1) |
| Paleta | Roble, yeso, grafito y un único toque frío en la pantalla | La UI de AFFiNE es clara (DEC-006 baseline) y continúa esta paleta |
| Idea semilla | Boceto en el cuaderno: cajas unidas por flechas | En el acto V, el mapa mental tiene esa misma estructura (raíz + ramas) |
| Prohibido | Logotipos, texto generado por IA, personas, efectos de lente exagerados | Toda la película |

## 7. Sonido · acto I

| Tiempo | Sonido | Relación con la imagen |
|---|---|---|
| 0,0–1,6 s | Tono de sala tranquilo y una mañana exterior muy lejana | Plano quieto: el espacio físico |
| 1,6–3,4 s | Entra un pad musical grave y cálido (una nota) | El título: empieza la historia |
| 3,4–4,5 s | El pad abre su filtro; el aire se vuelve más presente | La cámara se acerca y el mundo se disuelve |
| 4,5–5,0 s | Inhalación ascendente que se corta en seco en el frame 150 | Atravesar el cristal |

No hay efectos decorativos: no se oye el teclado porque nadie escribe.

## 8. Notas de producción (para cuando se apruebe)

- **Problema:** los fotogramas fijos no se pueden mover en 2.5D tal cual, porque el arco de 3/4 a frontal cambia la perspectiva.
- **Opciones:**
  - **(a)** Generar con IA el vídeo de transición entre KF1 → KF4 como plano de fondo, y componer el título y la pantalla en Remotion.
  - **(b)** Modelar la laptop en 3D (React Three Fiber): añade una dependencia y exige tiempo de lookdev.
  - **(c)** Hacer 1A–1B con paralaje 2.5D por capas y 1C–1D con un plano frontal fijo.
- **Recomendación:** **(a)**, con **(c)** como respaldo.
- Se decide en la fase 06 (animatic).
- Resolución de los fotogramas: 1376 × 768 (prueba). Para producción, regenerar o escalar a 1920 × 1080 o 4K.

## 9. Coste de esta fase

4 imágenes de prueba antes del cambio a boceto: 3.350 créditos de ElevenLabs (≈ 0,67 USD). No se generarán más sin pedirlo expresamente. Lienzo del flujo: "AFFiNE · Acto I storyboard" en vuestra cuenta de ElevenLabs.

## 10. Preguntas de aprobación

1. ¿Aprobáis el set (mesa de roble, pared de yeso, luz de mañana) y la laptop como continuidad de la película?
2. ¿Copy A, "Ideas don't stay in one shape.", u opción B?
3. ¿Aprobáis la cruz de luz como motivo de continuidad de toda la película?
4. ¿El acto I dura 5 s? Con los seis actos en 45 s, cada segundo extra sale del acto V.
