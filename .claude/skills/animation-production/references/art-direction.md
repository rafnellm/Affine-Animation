# Dirección de arte y desarrollo visual

## 1. Componentes visuales [P, Bruce Block, *The Visual Story*]
Espacio, línea, forma, tono (valor), color, movimiento y ritmo. Cada uno puede ponerse en **contraste** (más intensidad) o **afinidad** (menos). La dirección de arte decide dónde usar cada uno a lo largo de la pieza; no es una decisión por plano aislado.

## 2. Jerarquía y lectura
- **[P] Valor antes que color**: una composición que no se lee en escala de grises no se arreglará con color. Prueba: desatura el style frame.
- **[P] Contraste máximo en el punto de interés**: el elemento más importante tiene el mayor contraste de valor, tamaño o saturación del cuadro.
- **[P] Forma y silueta**: elementos clave reconocibles por su contorno; evitar tangencias y solapamientos ambiguos.
- **Escala**: relación tamaño elemento/cuadro y entre elementos. Comunicar escala requiere una referencia conocida.

## 3. Color
- Paleta limitada con funciones asignadas (fondo, superficie, texto, acento, estados). El acento es escaso por definición.
- **Color script** [I]: tira de miniaturas que muestra la evolución del color/luz a lo largo de la película. Pixar lo ha mostrado públicamente en libros *The Art of…* y charlas (p. ej., trabajos de Ralph Eggleston). Útil cuando la emoción cambia con el tiempo; innecesario en un spot de un solo tono.
- Accesibilidad: texto sobre fondo con contraste suficiente (WCAG 2.x: 4.5:1 texto normal, 3:1 grande) [I]. En vídeo el texto además se mueve: sé más conservador.

## 4. Tipografía y sistemas gráficos
- Pocas familias, roles claros (display/cuerpo/mono). Tamaño mínimo legible en el soporte final (en 1080p, texto secundario ≳ 28–32 px como punto de partida [S/V]).
- La tipografía animada es actuación: peso, ritmo y espaciado transmiten tono.
- Sistema gráfico = componentes reutilizables (tarjetas, cursores, etiquetas, iconos) con reglas de tamaño, radio, sombra y movimiento. Se documenta como tokens.

## 5. Materiales, luz y atmósfera (en dirección de arte)
Define el "material" de las superficies (mate, vidrio, papel, emisivo), la dirección y calidad de la luz y la atmósfera (niebla, partículas, grano). Detalle en `lighting-and-compositing.md`.

## 6. Style frames
- 1 style frame por momento visualmente distinto (no por plano). Muestran el acabado: color, luz, tipografía, materiales, densidad.
- Deben poder producirse con la técnica elegida. Un style frame imposible de animar es un póster, no una guía.
- Revisión con `templates/style-frame-review.md`: lectura en gris, jerarquía, coherencia con reglas del mundo, viabilidad técnica.

## 7. Consistencia
Hoja de estilo viva: paleta con valores, tipografías y tamaños, componentes, reglas de luz, reglas de movimiento. Cada plano se revisa contra ella; las excepciones son decisiones, no accidentes.

## 8. Diseño de interfaces para vídeo [S]
- Una UI en vídeo no es una UI usable: simplifica sin mentir (oculta ruido, conserva lo reconocible). Si representa un producto real, la fidelidad importa legalmente y en credibilidad.
- Aumenta tamaños de texto y elementos frente al producto real para que lean a la escala de reproducción.
- Si se muestran productos de terceros: representación fiel, logos no protagonistas, revisión legal [V].

## 9. Errores frecuentes
| Error | Detección | Corrección |
|---|---|---|
| Todo con el mismo peso visual | Desaturado: nada destaca | Reducir contraste del secundario, subir el del principal |
| Paleta sin funciones | El acento aparece en todas partes | Asignar roles; acento < 10 % del área [S] |
| Efectos para tapar composición débil | Sin efectos el frame no funciona | Rehacer composición primero |
| Inconsistencia entre planos | Comparar style frames lado a lado | Hoja de estilo y tokens compartidos |

## 10. Entregables
Moodboard comentado, hoja de estilo/tokens, style frames, color script (si aplica). **Aprobación:** la pieza se reconoce como un mundo coherente en los style frames y cada uno es producible.
