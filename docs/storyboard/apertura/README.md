# Apertura v2 · 0–5 s · bocetos con intención

**Estado:** ⚠ PROPUESTA en fase de bocetos. No es la escena definitiva ni un animatic.
**Decisión del equipo (31-dic):** la frase *Ideas don't come in one shape.* **sale de la apertura** porque se reserva para el final. La apertura tiene que ser **cinematográfica, no dinámica**.
**Alcance:** desde el escritorio hasta que las cuatro interfaces se encienden en el negro. **Paramos antes de los cursores (P04).**

**Archivos:**
- `apertura-bocetos.png`: 7 fotogramas clave y la curva de velocidad.
- `build.cjs`: genera los bocetos con una cámara 3D real de 35 mm. Calcula la perspectiva, el parallax, el recorte por la ventana y el desenfoque.

Se regenera con:

```bash
node build.cjs
```

## 1. La idea en una línea

**La pantalla no es una superficie: es una ventana.** Desde el escritorio se intuyen, dentro del monitor, cuatro brillos a distintas profundidades. La cámara se acerca y atraviesa el cristal sin cortar, y esos brillos resultan ser Notion, Miro, Linear y Slack flotando en un negro profundo.

**Emoción:** curiosidad tranquila. "Algo vive ahí dentro" → "quiero verlo" → "estoy dentro".

## 2. Por qué es cinematográfico y no dinámico

| Dinámico (v1, descartado) | Cinematográfico (v2) |
|---|---|
| Golpes de música por palabra | Sin golpes: tono de sala y un grave que crece |
| Respiración y golpe en la cámara | Un deslizamiento continuo, sin cambios de ritmo bruscos |
| El texto lleva la atención | La luz, la profundidad y el foco llevan la atención |
| Se "lee" | Se "mira" |

**Herramientas de cine que usamos:**
- dolly real con parallax;
- arco lateral suave que se centra;
- foco en la pantalla, así que el primer término se desenfoca solo;
- luz motivada: sol de mañana lateral y la luz fría de la pantalla sobre la mesa;
- polvo en suspensión, para que el aire tenga cuerpo;
- **rack focus** al entrar.

## 3. La cámara (un solo plano de 0 a 5 s)

| Tramo | Tiempo | Movimiento | Por qué |
|---|---|---|---|
| Deslizamiento | 0–1,7 s | Velocidad percibida constante (la pantalla crece al mismo ritmo). Arranca ya en movimiento | Sin arranque muerto, pero sin empujar: es una mirada que se acerca con decisión |
| Aproximación | 1,7–3,5 s | La cámara mantiene su velocidad real constante, así que la pantalla crece cada vez más rápido | La aceleración es natural (no añadida): la sensación de "ser absorbido" sin golpe |
| Cruce | 3,5 s | Atraviesa el cristal | Continuidad total: el negro de la pantalla es el negro del espacio |
| Dentro | 3,5–4,7 s | Desacelera hasta casi detenerse; el foco pasa a Notion (rack focus) | Llegar y orientarse |

**Valores:**
- 35 mm todo el tiempo;
- distancia al cristal: 2,75 m (0 s) → 1,59 m (1 s) → 0,90 m (2 s) → 0,42 m (2,8 s) → 0 m (3,5 s) → 0,36 m dentro (5 s).

**Duración:** respeta el tiempo de la película. El escritorio ocupa 0–3,5 s (antes 0–3 s) y las interfaces se encienden en 3,5–5 s, así que **P04 sigue empezando en el segundo 5** y el resto de la película no cambia.

## 4. Fotograma a fotograma

| ID | Tiempo | Qué vemos | Intención |
|---|---|---|---|
| B1 | 0,0 s | Escritorio en calma, luz de mañana, polvo en el aire. El monitor, encendido y oscuro, deja intuir cuatro brillos desenfocados | Calma y belleza primero; algo vive en esa pantalla |
| B2 | 1,0 s | El arco se centra; la silla y la lámpara pasan más rápido que la pared | "Es un lugar real y nos acercamos" |
| B3 | 2,1 s | El monitor domina. A través del cristal, los brillos tienen su propio parallax | El descubrimiento: la pantalla es una ventana con profundidad |
| B4 | 2,9 s | El marco sale por los bordes; la luz fría vence a la cálida | Umbral |
| B5 | 3,3 s | Cruce: solo negro y cuatro presencias tenues | Entrar, no saltar |
| B6 | 4,0 s | Rack focus a Notion; Notion y Miro se encienden suave | Primer reconocimiento: "esa app la uso" |
| B7 | 4,95 s | Las cuatro encendidas: Notion cerca, Miro a media distancia, Linear y Slack al fondo | Cuatro lugares separados. Aquí paramos |

Las interfaces se encienden en un fundido suave de 0,45 s cada una, escalonadas. No van a golpe:

| Interfaz | Se enciende en |
|---|---|
| Notion | 3,6 s |
| Miro | 3,95 s |
| Linear | 4,3 s |
| Slack | 4,55 s |

## 5. El negro atmosférico (estilo Linear)

Tiene cinco capas, de atrás hacia delante:
1. Base #07080B.
2. Niebla azul muy oscura (#151A28).
3. Grano fino al ~10 %.
4. El halo de cada interfaz en el color de su agente, que es la única luz.
5. Viñeta.

La profundidad la marcan el tamaño, el brillo y el desenfoque.

## 6. El entorno siembra el problema

Cada objeto del escritorio lleva el color de un agente:

| Objeto | Agente | Color |
|---|---|---|
| Cuaderno | Doc | morado |
| Boceto en la rejilla | Draw | naranja |
| Post-it en el monitor | Task | verde |
| Móvil | Chat | rosa |

El póster muestra cuatro formas. Nadie lo nota de forma consciente, pero los agentes ya estaban ahí.

## 7. Sonido (guía)

| Tramo | Sonido |
|---|---|
| 0–2 s | Tono de sala cálido, quizá un pájaro lejano. Nada más |
| 2–3,5 s | Un grave suave que crece con la aproximación. Sin succión ni golpe |
| 3,5 s | El aire cambia: de habitación a espacio (reverberación larga y fría) |
| 3,6–4,55 s | Cuatro tonos muy suaves al encenderse cada interfaz. No son golpes |

## 8. Qué cambia respecto a lo aprobado

- **Sale** la frase de la apertura y, con ella, los cinco golpes de las palabras.
- **Entra** el escritorio y el plano continuo hacia dentro de la pantalla.
- **Se mantiene** que las cuatro apps aparecen antes del segundo 5 y que los cursores empiezan en P04.

**Pendiente de decidir:** cómo vuelve la frase al final. El cierre aprobado es *One space for every shape of an idea.* ¿*Ideas don't come in one shape.* se suma antes de esa frase, como pregunta y respuesta, o la sustituye?

## 9. Limitaciones

- **El escritorio es esquemático.** Valida composición, escala, parallax y luz, no el diseño final, que haréis vosotros. De la referencia solo se toma el tono.
- **Las interfaces son esquemas,** no capturas.
- **Sin vídeo:** no hay prueba de movimiento. La sensación de "cinematográfico" solo se confirma viéndola en movimiento con un test de cámara de 5 s, que necesita tu autorización.
