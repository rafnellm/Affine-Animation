# Los 12 principios de animación y la física del movimiento

Fuente: Frank Thomas y Ollie Johnston, *The Illusion of Life: Disney Animation* (1981) [P]. Desarrollo técnico: Richard Williams, *The Animator's Survival Kit* (2001) [P]. Las aplicaciones a UI/motion son síntesis de esta Skill [S].

| # | Principio | Qué es | Aplicación en personaje | Aplicación en UI / motion graphics | Exceso o error típico |
|---|---|---|---|---|---|
| 1 | **Squash & stretch** | Deformación que conserva volumen y expresa masa/flexibilidad | Pelota, mejillas, cuerpo | Botón que se comprime al pulsar, tarjeta que se estira levemente en un movimiento rápido | Deformar UI rígida (texto) o no conservar volumen |
| 2 | **Anticipation** | Movimiento previo que prepara la acción | Agacharse antes de saltar | Pequeño retroceso antes de salir disparado; pausa antes de un reveal | Anticipar todo: lentitud |
| 3 | **Staging** | Presentar una idea con total claridad | Pose legible, silueta | Una cosa importante moviéndose a la vez; resto quieto o atenuado | Todo se mueve al mismo tiempo |
| 4 | **Straight ahead / Pose to pose** | Animar secuencialmente vs. por poses clave e intermedios | Fuego/agua vs. actuación | Simulaciones/partículas (straight ahead) vs. keyframes con easing (pose to pose) | Keyframes sin poses claras |
| 5 | **Follow through & overlapping action** | Las partes no se detienen a la vez; lo arrastrado sigue | Pelo, ropa, cola | Elementos hijos que llegan después del contenedor; escalonado (stagger) | Stagger uniforme y largo = cola de espera |
| 6 | **Slow in & slow out** | Aceleración y desaceleración | Más dibujos cerca de las poses | Easing: casi nunca lineal salvo movimiento mecánico continuo | Ease-in-out en todo (blando); lineal en todo (robótico) |
| 7 | **Arcs** | Las trayectorias naturales son curvas | Brazos, cabeza | Trayectorias curvas en movimientos 2D largos; cámara en arco | Movimientos diagonales rectos que parecen mecánicos |
| 8 | **Secondary action** | Acción que apoya a la principal sin competir | Gesto mientras camina | Brillo, partícula o sombra que reacciona | Secundaria más llamativa que la principal |
| 9 | **Timing** | Número de fotogramas = peso, emoción, intención | Lento = pesado/triste | Duración por distancia y masa; ritmo con la música | Todo con la misma duración |
| 10 | **Exaggeration** | Amplificar para comunicar | Poses expresivas | Overshoot visible en un momento clave | Exagerar todo: nada destaca |
| 11 | **Solid drawing** | Volumen, peso, perspectiva coherentes | Dibujo 3D | Coherencia de perspectiva, sombras y escala de los elementos | Elementos que "flotan" sin anclaje |
| 12 | **Appeal** | Carisma, diseño agradable y claro | Diseño de personaje | Formas y movimientos con personalidad coherente con la marca | Genérico, plantilla |

## Timing y spacing
- **Timing** = cuántos fotogramas dura una acción. **Spacing** = cómo se distribuyen las posiciones entre poses (cerca = lento, lejos = rápido). El easing es la expresión matemática del spacing.
- Puntos de partida para UI (ms) [I, guías públicas de Material Design y Apple HIG, adaptadas]: micro‑feedback 100–150; transiciones de componente 200–300; transiciones de pantalla 300–500. En vídeo/trailer los tiempos pueden ser mayores porque el espectador no interactúa, pero **la distancia y la masa** siguen mandando: un elemento grande o que recorre mucho espacio necesita más tiempo.
- A 30 fps: 1 fotograma = 33 ms; a 24 fps = 42 ms. Piensa en fotogramas para golpes y sincronía.
- **Animar en doses** (una pose cada 2 fotogramas) da una cadencia más "dibujada"; Sony Pictures Animation lo ha mencionado públicamente en relación con el estilo de *Spider‑Man: Into the Spider‑Verse* [I]. Úsalo como decisión estética explícita.

## Peso, masa, inercia
- Objetos pesados: arrancan lento, frenan con asentamiento corto y poco rebote. Ligeros: arrancan rápido, rebotan más, se dejan llevar por el aire.
- **Asentamiento (settle)**: tras un impacto, pequeña oscilación amortiguada. Un `spring` con damping alto ≈ objeto pesado; damping bajo ≈ elástico.
- **Impacto**: compresión + posible shake/flash de 1–3 fotogramas + asentamiento. El golpe debe coincidir (±1 fotograma) con el acento sonoro.

## Curvas de referencia [S]
| Intención | Curva |
|---|---|
| Entrada decidida (aparece y se asienta) | ease-out fuerte: `cubic-bezier(.16,1,.3,1)` |
| Salida (se va) | ease-in: `cubic-bezier(.7,0,.84,0)` |
| Movimiento de un punto a otro en pantalla | ease-in-out moderado: `cubic-bezier(.65,0,.35,1)` |
| Elástico/juguetón | spring con damping 8–12 |
| Peso/solidez | spring con damping 20+ o ease-out sin overshoot |
| Mecánico/continuo | lineal (rotaciones constantes, scroll infinito) |

## Seleccionar principios según proyecto [S]
- **Marca corporativa sobria**: slow in/out, staging, timing, follow‑through sutil; squash casi nulo.
- **Producto lúdico**: squash, anticipación y overshoot visibles.
- **UI funcional**: staging y timing primero; el movimiento explica causalidad (de dónde viene/adónde va).
- **Personaje**: los 12, con actuación (intención → pensamiento → acción).

## Detectar movimiento sin intención
Pregunta por cada animación: ¿qué comunica? (causa, jerarquía, estado, emoción, ritmo). Si la respuesta es "se ve dinámico", es decoración. Rotaciones continuas sin causa, rebotes en elementos serios y entradas simultáneas de todo son los síntomas más frecuentes.
