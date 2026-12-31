# Apertura · P01–P03 (0–5 s) · bocetos con intención

**Estado:** ⚠ PROPUESTA en fase de bocetos. No es la escena definitiva ni un animatic.
**Alcance:** desde el entorno de escritorio hasta que aparecen las interfaces en el negro. **Paramos antes de los cursores (P04).**
**Archivos:**
- `apertura-bocetos.png`: 7 fotogramas clave y la curva de velocidad del zoom-in.
- `build.cjs`: genera los bocetos con una cámara 3D real de 35 mm. Las proporciones, el parallax y el desenfoque salen del cálculo, no están dibujados a ojo.

Se regenera con:

```bash
node build.cjs
```

## 1. Qué tiene que lograr la apertura

**Una sola emoción: curiosidad.** El espectador tiene que preguntarse "¿qué hay en esa pantalla?" desde el primer fotograma, y la respuesta tiene que llegar justo cuando la pregunta está en su punto más alto (3 s).

**Tres reglas para todo el tramo:**
1. **Nada se mueve sin motivo.** Cada movimiento lo justifica algo que el espectador ve: una palabra, un objeto o la propia pantalla.
2. **Plano continuo de 0 a 5 s, sin cortes.** Así no se rompe la pregunta. El negro de la pantalla y el negro del espacio interior son el mismo negro.
3. **El entorno siembra el problema antes de contarlo.** Cada objeto del escritorio es un modo de trabajar y lleva el color de su agente:

   | Objeto | Agente | Color |
   |---|---|---|
   | Cuaderno | Doc | morado |
   | Boceto en la rejilla | Draw | naranja |
   | Post-it en el monitor | Task | verde |
   | Móvil | Chat | rosa |

   El póster muestra cuatro formas, una por modo. Nadie lo percibe de forma consciente, pero cuando aparecen los agentes ya los hemos visto.

## 2. El zoom-in: ni rápido ni lento

**Es un dolly (la cámara avanza), no un zoom óptico.** Así hay parallax y el espacio se siente real: la silla y la lámpara pasan más rápido que la pared.

**Duración:** 3 s, de 0 a 3 s, en un solo movimiento con tres fases:

| Fase | Tiempo | Velocidad | Por qué |
|---|---|---|---|
| Entrada | 0–1,3 s | Media y constante. Arranca ya en movimiento, sin despegue desde parado | Si empieza quieta, los primeros 0,5 s se sienten muertos. En movimiento desde f0 = intención inmediata |
| Respiración | 1,3–2,55 s | Baja suavemente a ~55 % | Coincide con la lectura de la frase (*come*, *in one*). La lentitud no aburre porque hay algo que leer y se está completando |
| Golpe | 2,55–3,0 s | Acelera y atraviesa el cristal | Libera la tensión justo en el golpe de *shape.* y en el tiempo 3 s |

**Medida:** la velocidad se mide como cuánto crece la pantalla en el cuadro por segundo. La curva amarilla del gráfico muestra la propuesta. Las otras tres son las que descartamos:

| Alternativa | Problema |
|---|---|
| Dolly a velocidad constante | En pantalla se percibe lento al principio y atropellado al final |
| 1 s con ease-in-out | Dinámico, pero no deja tiempo para la pregunta |
| 6 s | Aburre, que es justo lo que quieres evitar |

**Valores de la cámara:**
- distancia a la pantalla 2,75 m → 1,16 m (1,6 s) → 0,90 m (2,4 s) → atraviesa en 3,0 s;
- 35 mm todo el tiempo;
- foco siempre en la pantalla, así que el primer término se desenfoca al acercarse;
- un ligero desplazamiento lateral (12 cm) que se corrige al centrarse, para que el movimiento no sea un zoom plano de diapositiva.

## 3. Fotograma a fotograma

| ID | Tiempo | Qué vemos | Intención |
|---|---|---|---|
| A1 | 0,00 s · f0 | Plano general del escritorio, ya en movimiento. El monitor está oscuro y solo parpadea el caret | El único punto oscuro de un cuadro cálido. El ojo va directo ahí |
| A2 | 0,80 s · f24 | La silla y la lámpara pasan más rápido que la pared. Aparece *Ideas*, a mano | "Estamos entrando." La palabra naranja rima con el boceto naranja de la rejilla |
| A3 | 1,60 s · f48 | *Ideas don't come*. Empieza la respiración. Salen de cuadro la silla, el cuaderno y el móvil; quedan el post-it y el póster | El problema ya está sembrado |
| A4 | 2,40 s · f72 | *in one*. La pantalla ocupa ~70 % del ancho y la cámara va más lenta | Momento de lectura: la cima de la curiosidad |
| A5 | 2,85 s · f86 | Aceleración. El marco sale por los bordes y la frase crece | La liberación empieza; el negro llena el cuadro |
| A6 | 3,25 s · f98 | Dentro. Negro profundo con niebla y grano; *Ideas* y *shape.* pasan enormes y desenfocadas por los bordes | Hemos atravesado la frase; un instante para reubicarse |
| A7 | 4,95 s · f149 | Las cuatro interfaces encendidas a distintas profundidades | Comprender el espacio |

En A7 las interfaces nacen por luz, no por escala:

| Interfaz | Distancia | Entra en |
|---|---|---|
| Notion | Cerca | 3,5 s (golpe) |
| Miro | Media | 4,0 s (golpe) |
| Linear | Fondo | 4,5 s (golpe) |
| Slack | Fondo | 4,75 s, a contratiempo, porque Slack interrumpe |

## 4. El negro atmosférico (estilo Linear)

No es negro plano. Tiene cinco capas, de atrás hacia delante:
1. **Base** #07080B (el negro del proyecto).
2. **Niebla:** un degradado radial azul muy oscuro (#151A28) a la altura de la mirada, que da volumen.
3. **Grano** fino al ~10 %, para que el negro tenga textura y no se rompa en bandas al comprimir.
4. **Halo de cada interfaz** en el color de su agente. Es la única fuente de luz de la escena.
5. **Viñeta** suave en los bordes.

**Profundidad:** la marcan tres cosas a la vez:
- tamaño;
- brillo, que es menor al fondo;
- desenfoque, aplicado solo a lo que está lejos.

**Movimiento dentro:** la cámara sigue avanzando, muy lenta (~5 % en 2 s), para que el espacio no se congele.

## 5. Sonido (guía para el boceto)

| Tramo | Sonido |
|---|---|
| 0–0,5 s | Tono de sala cálido y un clic de teclado |
| 0,5–2,5 s | Un golpe por palabra con el sonido de su estilo |
| 2,55–3,0 s | Una succión breve que sube |
| 3,0 s | Corte a un aire grave del espacio interior |
| 3,5–4,75 s | Golpes graves de las interfaces (el de Slack, desplazado) |

## 6. Qué cambia respecto a lo aprobado

La apertura aprobada empezaba en **negro con el caret**. Esta propuesta:
- **mantiene** la frase, sus cinco estilos y sus tiempos (0,5 / 1 / 1,5 / 2 / 2,5 s), el corte de los 3 s y las cuatro apps;
- **cambia** el soporte: las letras nacen en la pantalla de un escritorio y el espectador entra en ella.

Hace falta aprobarla para sustituir la versión congelada.

## 7. Limitaciones de estos bocetos

- **El entorno es esquemático.** Sirve para validar composición, escala y parallax, no el diseño final. El escritorio definitivo lo diseñáis vosotros: la referencia que compartiste se usa solo por tono (cálido, ordenado, con acentos de color) y no se copia.
- **Tipografías:** las del boceto son de sustitución. Las definitivas son Kalam, Inter, Source Serif 4 e IBM Plex Mono.
- **Sin vídeo:** no hay prueba de movimiento. La sensación de velocidad solo se confirma viéndola en movimiento, así que el siguiente paso útil es un test de cámara de 5 s, que necesita tu autorización.
