# Motion design, tipografía animada y UI animation

## 1. Movimiento con intención vs. decorativo
Funciones legítimas del movimiento [S]:
1. **Causalidad**: mostrar qué provoca qué (clic → panel se abre desde el botón).
2. **Continuidad/orientación**: mantener el objeto identificable entre estados (shared element, morph).
3. **Jerarquía temporal**: lo importante aparece primero o con más energía.
4. **Estado**: carga, éxito, error, atención.
5. **Ritmo y emoción**: sincronía con música, energía de marca.
Si un movimiento no cumple ninguna, se elimina o se reduce a una transición neutra.

## 2. Composición temporal
- **Una cosa a la vez** (staging temporal): el ojo sigue un solo foco. Escalona entradas por importancia.
- **Stagger**: retardo entre elementos de un grupo. Punto de partida [S]: 30–80 ms por elemento, total del grupo < 400–500 ms; más largo convierte el escalonado en espera.
- **Solapamiento**: el siguiente elemento empieza antes de que termine el anterior (el ritmo fluye).
- **Holds**: pausas deliberadas para leer. El texto necesita tiempo de lectura (≈ 3 palabras/s máx. + margen).
- **Acentos**: momentos de mayor energía alineados con golpes musicales o con el clímax narrativo.

## 3. Transiciones
| Tipo | Uso con sentido | Abuso |
|---|---|---|
| Corte | Cambio de idea/estado, energía | — (es la transición por defecto en edición) |
| Match cut (forma/movimiento/color) | Conectar ideas por similitud | Forzar formas que no se parecen |
| Morph / shared element | Mismo objeto que cambia de estado | Morph entre objetos sin relación |
| Push/slide | Navegación espacial (izq./der. = antes/después) | Dirección incoherente con el espacio |
| Zoom a través (zoom-through) | Entrar en un detalle o en otro nivel | Usarlo en cada transición |
| Wipe/máscara | Revelar algo que estaba "debajo" | Wipes decorativos de plantilla |
| Fundido | Paso de tiempo, final | Sustituto de decisiones de montaje |

## 4. Reveals
Ocultar → generar expectativa → revelar. Variables: qué se oculta (máscara, oclusión, foco, oscuridad, escala), velocidad (rápido = sorpresa, lento = solemnidad), sincronía (acento sonoro).

## 5. Tipografía animada
- La palabra entra con el ritmo de su lectura: por palabra para mensajes enfáticos, por línea para lectura cómoda, por carácter solo para efectos (máquina de escribir, glitch).
- Preserva la legibilidad: sin tracking ni escalado extremos durante el tiempo de lectura.
- Kinetic type: el movimiento interpreta el significado (una palabra "rompe", otra "se apila"). Si el efecto no se relaciona con la palabra, es plantilla.

## 6. UI animation (producto o vídeo de producto)
- **Representar interacción**: cursor o dedo motivado (se mueve en arcos, desacelera antes del clic, hay respuesta visual inmediata del elemento).
- Velocidad creíble: un cursor humano tarda 300–700 ms en desplazamientos medianos [V]; más rápido parece automatizado (a veces es lo que se busca).
- Respeta la física del sistema real (los paneles se abren desde donde se abren en el producto) si el vídeo pretende ser fiel.
- En producto real: respeta `prefers-reduced-motion` [I].

## 7. Motion systems
Para piezas largas o series: define tokens de movimiento (duraciones, curvas, stagger, distancias) y reglas de uso. Implementación: un módulo `motion.ts` con constantes y helpers (`enter()`, `exit()`, `emphasis()`), no valores mágicos repetidos en cada componente.

## 8. 2D, 3D y 2.5D: cuándo usar cada uno [S]
| Necesidad | Técnica |
|---|---|
| Gráficos, UI, tipografía, iconos | 2D (DOM/SVG/Canvas) |
| Profundidad leve, parallax de capas | 2.5D (capas con Z simulada o CSS 3D transforms) |
| Cámara libre, oclusión real, luz, volúmenes, muchos objetos en el espacio | 3D (Three.js / R3F) |
| Personaje con deformación compleja | Herramienta DCC externa (Blender, etc.) + importación; declarar si no está disponible |

## 9. Errores frecuentes
Texto que cambia por fundido cruzado (dos palabras superpuestas e ilegibles durante varios fotogramas: sal primero, entra después — detectado en validación); todo entra a la vez; misma curva y duración para todo; stagger larguísimo; rebotes en contextos serios; rotaciones/flotaciones perpetuas sin causa; transiciones distintas sin lógica; texto que se mueve mientras se debe leer.

## 10. Entregables y evaluación
Motion blueprint por plano complejo; tokens de movimiento; hojas de contactos y vídeos de prueba. Evaluar con: ¿qué comunica cada movimiento?, ¿hay un único foco en cada instante?, ¿se lee el texto?, ¿la energía sigue la curva narrativa?
