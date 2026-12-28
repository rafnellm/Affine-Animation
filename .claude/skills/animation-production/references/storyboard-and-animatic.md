# Story department: storyboard, animatic y motion blueprint

## 1. Vocabulario (no mezclar)
| Término | Qué es | Qué valida | Qué NO es |
|---|---|---|---|
| **Sequence** | Conjunto de escenas que desarrolla una unidad narrativa | Arco de una parte | — |
| **Scene** | Unidad de acción en un contexto (lugar/tiempo/estado) | Continuidad de acción | — |
| **Shot** (plano) | Toma continua entre dos cortes | Encuadre, cámara, acción | — |
| **Storyboard panel** | Dibujo de un momento/encuadre de un plano (un plano puede tener varios paneles) | Composición, staging, claridad | Acabado final |
| **Style frame** | Imagen estática con el acabado visual previsto | Look: color, luz, materiales, tipografía | Narrativa ni timing |
| **Animatic** | Paneles montados en el tiempo con sonido provisional | Ritmo, duración, claridad narrativa, continuidad | Calidad del movimiento |
| **Motion blueprint** | Especificación de cómo evoluciona un plano en el tiempo (curvas, timings, cámara, eventos por fotograma) | Que el plano es producible y su movimiento tiene intención | Un render |
| **Layout / previs** | Escena con espacio, escala y cámara reales, sin acabado | Profundidad, escala, trayectoria | Estilo |

## 2. Principios del storyboard
- **[P] Claridad ante todo**: cada panel se lee en < 1 s. Una idea principal por panel.
- **[P] Staging y silueta**: la acción principal debe leerse en silueta y no competir con otra.
- **[P] Continuidad**: dirección de pantalla, eje de 180°, posición de elementos entre planos.
- **[I] Thumbnails primero**: muchas miniaturas rápidas antes de paneles limpios; la iteración es barata en esta fase y cara después.
- Anota: cámara (flechas de movimiento, marcos inicial/final), acción, diálogo/texto, sonido clave, duración, transición.
- **Para motion design/UI**, el panel debe mostrar también la **causa** del movimiento (qué lo dispara) y el estado inicial y final.

## 3. Detectar storyboards débiles (lista de revisión)
1. ¿Se entiende la historia viendo solo los paneles, sin leer notas?
2. ¿Hay planos que se pueden quitar sin pérdida? → redundantes.
3. ¿Todos los planos tienen la misma escala/ángulo/composición centrada? → monotonía, falta de progresión.
4. ¿La cámara se mueve sin motivo anotado? → movimiento gratuito.
5. ¿Las transiciones son siempre la misma (fundido, zoom)? → falta de lenguaje.
6. ¿El ojo sabe adónde mirar al inicio de cada plano? (eye-trace con el plano anterior)
7. ¿Se rompe el eje o la dirección de pantalla sin intención?
8. ¿Hay profundidad (primer/medio/fondo) o todo está en un plano?
9. ¿El clímax tiene el recurso visual más fuerte?
10. ¿Hay información que el espectador no puede leer en la duración asignada? (regla práctica [S]: texto ≈ 3 palabras/s como máximo, + 0,5 s de margen)

## 4. Animatic
- Monta paneles con duraciones reales y **sonido provisional** (música temporal, voz guía o clics de tempo). El ritmo sin sonido engaña.
- Revisa (plantilla `templates/animatic-review.md`): duración total, comprensión con espectadores que no conocen el proyecto, momentos donde la atención cae, saltos de continuidad.
- **[I]** En animación de largometraje, el story reel/animatic se proyecta e itera repetidamente antes de producción; Pixar ha descrito públicamente sus revisiones de story reels (p. ej., Ed Catmull, *Creativity, Inc.*). La razón es económica: cambiar un panel cuesta minutos; cambiar un plano animado, días.
- Code-first: el animatic puede ser una composición de Remotion con `<Sequence>` por panel (imágenes estáticas + audio). Así el timing ya vive en código y se reemplaza panel por plano progresivamente.

## 5. Motion blueprint
Especificación por plano (plantilla `templates/motion-blueprint.md`):
- Línea de tiempo en fotogramas con eventos clave (entradas, impactos, asentamientos, cortes).
- Curvas de easing por propiedad (nombre + parámetros: `cubic-bezier(.16,1,.3,1)`, `spring({damping:12})`).
- Cámara: posición/objetivo/FOV en keyframes, tipo de interpolación.
- Capas: primer/medio/fondo y su velocidad relativa (parallax).
- Sincronías con audio (fotograma del golpe).
- Principios de animación aplicados y por qué.
Un blueprint está aprobado cuando otra persona (u otra sesión) podría implementarlo sin preguntar.

## 6. Entregables y aprobación
- Thumbnails → paneles → hoja de storyboard (plantilla `templates/storyboard.md`).
- Animatic con audio provisional.
- Blueprints para planos complejos (no para todos: un fundido simple no lo necesita).
**Avanza** cuando el animatic se entiende sin explicación y la duración cuadra. **Vuelve** a narrativa si el problema es de estructura, no de planos.

## 7. Relaciones
Recibe: beats (storytelling), mundo visual (arte). Entrega: planos a layout/cinematografía, duraciones a editorial, lista de assets a producción.
