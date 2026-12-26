# La constelación · P03–P08 (dirección de cámara y espacio)

**Fecha:** 26-dic-2026. **Estado:** bocetos para validar. **No** modifica la narrativa aprobada: mismos momentos, mismo orden y mismos tiempos (3–16 s).

**Entregables** (generados con `node build.cjs <ruta-fuentes-affine>`; perspectiva real calculada por código):
- [planta.png](planta.png): vista cenital con posición, distancia y orientación de cada panel, trayectoria de cámara y campo de visión por lente.
- [corte-lateral.png](corte-lateral.png): altura de cada panel, altura y dirección de la mirada de cámara.
- [fotogramas-clave.png](fotogramas-clave.png): 9 fotogramas (K1–K9) proyectados con la cámara, la lente y el foco reales de cada momento.

## 1. Disposición espacial

| Panel | Posición (x, y, z) | Giro | Capa al inicio | Por qué ahí |
|---|---|---|---|---|
| Notion | (−3,2; 1,8; 2) | +25° (mira hacia el eje de cámara) | Cerca | Es la primera app de la historia: el primer término la hace protagonista |
| Miro | (3,6; 2,6; −2) | −30° | Media distancia, alta | Rompe la horizontalidad: el ojo sube y baja, y el espacio gana volumen |
| Linear | (−2,4; 0,9; −7) | +15° | Lejos, baja | Al cruzar a la izquierda crea un zigzag de profundidad (izquierda → derecha → izquierda) |
| Slack | (2,0; 1,4; −12) | −10° | Fondo | El final del recorrido: allí convergen todos los hilos (P07) |

- **Distancias entre apps consecutivas:** 7,9 m, 8,0 m y 6,7 m. Paneles de 3,2 × 2,0 m.
- **Por qué no es una fila:** el zigzag en profundidad garantiza que, cuando la cámara se mueve, cada panel se desplace a una velocidad distinta. Ese es el parallax, y por eso siempre se lee el volumen.

## 2. Progresión (el criterio del equipo)

| Fase | Fotogramas | Qué entiende el espectador | Recurso principal |
|---|---|---|---|
| **1 · Comprender el espacio** | K1–K2 | Hay un volumen y cuatro lugares separados | Avance de cámara a través de la frase y plano general con gran angular |
| **2 · Identificar** | K3–K4 | Qué app es cada una y quién es su agente | **Cambio de foco por profundidad** (la cámara casi quieta) |
| **3 · Conexiones** | K5–K7 | La información viaja entre apps… y se rompe | Corte a inserto, teleobjetivo que comprime y hilos que se siguen |
| **4 · Desorganización** | K8–K9 | Todo converge en una pregunta y el sistema se anuda | Grúa reveladora y órbita exterior con compresión máxima |

## 3. Movimientos y su motivo

| Tramo | Movimiento | Motivo (por qué se mueve) |
|---|---|---|
| A · 3–5 s | Avance a través de la frase | Pasar del mensaje al problema. Las letras rozan la cámara y dan el primer parallax |
| A · 5–8 s | Arco lateral **muy lento** (≈ 8°) y cambio de foco Notion → Miro → Linear → Slack, uno por golpe | **Contención:** quien trabaja es el foco, no la cámara. Se presenta el sistema en orden de profundidad, como quien lee el espacio de delante hacia atrás |
| **Corte · 8 s** | Del plano general quieto a un inserto de 85 mm | Un corte marca el **cambio de estado** (de orden a conflicto) con más fuerza que cualquier movimiento continuo. Coincide con el golpe de música |
| B · 8–10 s | Panorámica que sigue el hilo de la fecha hasta Linear | La cámara persigue la información. La compresión del 85 mm pone las dos fechas en el mismo cuadro, a distintas distancias |
| B · 10–12 s | Desplazamiento lateral corto con 50 mm. Las copias cruzan cerca del objetivo | La velocidad la ponen las tarjetas (parallax de primer término), no la cámara |
| C · 12–14 s | Grúa: sube a 6,6 m y retrocede | **Revelar** la forma del problema: todos los hilos acaban en Slack |
| C · 14–16 s | Órbita de unos 30° hacia fuera de la constelación, cerrando la lente hasta 85 mm. Los paneles derivan un 32 % hacia el centro | El caos como forma (un nudo) y la cámara colocada **fuera** del sistema, lista para el vértigo |

**Continuidad:** casi todo es continuo. Hay **un solo corte** (a los 8 s) porque es el único momento en que la historia cambia de estado. El resto de golpes se marcan con rampas de velocidad: la cámara acelera en el golpe y se asienta después.

## 4. Lenguaje de lentes (cómo se traduce en la escena 3D)

En Three.js la "lente" es el **FOV vertical** de la `PerspectiveCamera`. Se calcula como equivalente de full-frame: `fov = 2·atan(12 / focal)`.

| Lente | FOV vertical | Dónde | Efecto visual buscado |
|---|---|---|---|
| 24 mm | 53° | K1–K2 | **Gran angular:** exagera la distancia entre planos. Lo cercano se ve grande y lo lejano pequeño, así que el espacio se siente amplio y abierto |
| 35 mm | 38° | K3–K4, K8 | **Natural:** presenta sin distorsionar. Bueno para identificar y para la revelación de la grúa |
| 50 mm | 27° | K7 | **Normal:** íntimo y neutro, para que el protagonista sea el movimiento de las tarjetas |
| 85 mm | 16° | K5–K6, K9 | **Teleobjetivo:** comprime la profundidad. Los planos parecen apilados y pegados, y el espacio se vuelve asfixiante. Además, el desenfoque fuera de foco crece |

- **Foco:** el desenfoque de cada panel se calcula según su distancia al plano de foco y la lente (`desenfoque ∝ focal² · |1/foco − 1/distancia|`). Con 24 mm casi todo está nítido; con 85 mm, lo que no está en foco se funde. Así el foco decide quién es el protagonista.
- **Perspectiva atmosférica:** los paneles pierden brillo con la distancia (niebla volumétrica suave), sin tocar al protagonista.

## 5. Legibilidad (medida en cada fotograma)

**Regla:** la app que debe leerse ocupa **al menos el 40 % del ancho** del cuadro y su cara gira **menos de 20°** respecto a la cámara. Las apps secundarias pueden girar hasta 35° y desenfocarse.

| Fotograma | Protagonista | Medida | ¿Cumple? |
|---|---|---|---|
| K3 | Notion | 41 % · 11° | ✓ |
| K4 | Slack | 14 % · 15° | Intencional: plano de sistema, no de lectura. Slack se lee en K8 |
| K5 | Notion | inserto · 7° | ✓ |
| K6 | Linear | 46 % · 8° | ✓ |
| K7 | Linear | 49 % · 16° | ✓ |
| K8 | Slack | 13 % · 23° | La lectura recae en el aviso en primer término (*"Which one is the latest?"*, grande y frontal) |
| K9 | Linear | 29 % · 26° | Intencional: pico de caos, no es momento de lectura |

## 6. Fotogramas clave: intención

| Fotograma | Qué mostramos | Qué percibe el espectador | Cómo prepara el siguiente |
|---|---|---|---|
| K1 · 3,0 s | La cámara atraviesa la frase; Notion se enciende detrás | "Hay un espacio detrás del mensaje" | Las letras salen por los bordes |
| K2 · 4,7 s | Las 4 apps encendidas, escalonadas (gran angular) | Comprende el espacio | La cámara frena: toca identificar |
| K3 · 5,6 s | Foco en Notion; aparece Doc | "Esto es Notion y este es su agente" | El foco viaja hacia el fondo |
| K4 · 7,6 s | Foco al fondo (Slack); los 4 agentes presentes | El sistema completo, aún en orden | La quietud prepara el corte |
| K5 · 8,3 s | **CORTE** · inserto: Doc escribe "Mar 12" | Cambio de estado, algo va a pasar | Sale un hilo hacia el fondo |
| K6 · 9,6 s | "Mar 12" delante y desenfocado, "Mar 15" detrás y nítido | Dos verdades a distintas distancias | Algo entra desde Miro |
| K7 · 11,0 s | Las copias cruzan cerca del objetivo hacia Linear | La información se duplica sin control | La cámara empieza a subir |
| K8 · 13,2 s | Grúa: los hilos convergen en Slack; el aviso llega a cámara | El problema entero en una pregunta | Empieza la órbita y la lente se cierra |
| K9 · 15,6 s | Desde fuera, con 85 mm: los paneles apilados y anudados | Asfixia, pico del caos | El vértigo abre la lente: liberación |

## 7. Propuestas que surgieron al desarrollarlo (por validar)

1. **Ajuste del vértigo de P09 (Importante):** la dirección visual decía "FOV de unos 35° a unos 75°". Si P08 termina en 85 mm (16°), el vértigo debería **arrancar ahí y abrirse hasta unos 20 mm (≈ 62°)**. El cambio de FOV es mayor y la liberación más fuerte, porque deshace literalmente la compresión del caos. No cambia la narrativa, solo los valores de cámara.
2. **P04 con la cámara casi quieta:** en lugar del microzoom a cada pantalla, el foco recorre la profundidad. Es más contenido y más cinematográfico, y deja el movimiento fuerte para cuando la historia lo pide.

## 8. Limitaciones del boceto

- Las interfaces son esquemáticas. En el vídeo serán las recreaciones fieles (D44).
- El desenfoque y la niebla son una aproximación. En la escena 3D se harán por capas (barato y determinista).
