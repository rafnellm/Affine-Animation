# Layout y cinematografía

## 1. Composición
- **[P]** Tercios, líneas guía, encuadres dentro del encuadre, espacio negativo. Herramientas, no reglas: rompe con intención.
- **[P] Lead room / look room**: espacio delante de la dirección de movimiento o de mirada.
- **[P] Equilibrio**: simétrico = estabilidad/formalidad; asimétrico = tensión/dinamismo.
- Eye-trace [I, Walter Murch, *In the Blink of an Eye*]: dónde está el ojo al final de un plano determina dónde debe estar el interés al principio del siguiente.

## 2. Profundidad: cómo evitar escenas planas
Una escena "plana" es la que solo ocupa un plano de profundidad y cuya cámara transforma la imagen en 2D. Recursos (combínalos, no los apiles todos):
| Recurso | Efecto | Implementación code-first |
|---|---|---|
| **Capas** primer/medio/fondo | Volumen | Agrupar elementos por Z |
| **Parallax** | La cámara revela profundidad al moverse: lo cercano se desplaza más | Cámara 3D real (Three.js/R3F) o desplazamiento proporcional a 1/Z en 2.5D |
| **Oclusión/solapamiento** | Orden espacial inequívoco | Elementos que pasan por delante de otros |
| **Escala relativa** | Distancia | Mismo objeto, distintos tamaños |
| **Perspectiva atmosférica** [P] | Lo lejano pierde contraste y se enfría | Opacidad/niebla/tono por distancia |
| **Profundidad de campo** | Jerarquía por foco | Desenfoque por capas (barato) o postproceso DOF |
| **Luz que separa** | Contorno del sujeto respecto al fondo | Rim light, glow, viñeta |
| **Perspectiva lineal** | Fuga y orientación | Paneles girados, no todos de frente |

Prueba rápida [S]: congela la cámara en dos posiciones; si la imagen solo se ha trasladado/escalado como un todo, no hay profundidad.

## 3. Cámara
### Encuadres
Gran plano general (contexto) → general → medio → primer plano → detalle/inserto. La progresión de escala es una herramienta narrativa: acercarse = intimidad/detalle; alejarse = contexto/revelación.
### Ángulos
Picado (vulnerabilidad, vista de conjunto), contrapicado (poder), cenital (patrón, mapa), holandés (inestabilidad; úsalo poco).
### Movimientos y su motivación [S: ningún movimiento sin motivo]
| Movimiento | Motivación típica |
|---|---|
| Push-in (dolly in) | Aumentar importancia, revelar emoción o detalle |
| Pull-back | Revelar contexto, aislar, concluir |
| Travelling lateral (truck) | Acompañar, presentar elementos en serie, parallax |
| Arco/órbita | Mostrar volumen, intensificar un momento |
| Grúa/pedestal | Revelar estructura, cambiar de escala |
| Paneo/tilt | Seguir sujeto o conectar dos puntos (cuidado: sin parallax) |
| Zoom óptico | Cambiar compresión sin mover el punto de vista; el zoom puro se nota "plano" |
| Vertigo (dolly zoom) | Desorientación/revelación: FOV y distancia en sentidos opuestos |
| Cámara en mano/shake | Caos, urgencia. Solo en impactos o estados; constante cansa |

Motivos válidos: seguir a un sujeto, revelar información, expresar estado emocional, conectar espacios. "Que no se quede quieto" no es motivo.

## 4. Lentes [P/I]
Equivalencia full-frame (sensor 36×24 mm). En Three.js `PerspectiveCamera.fov` es **vertical**: `fov = 2·atan(12 / focal_mm)` → 24 mm ≈ 53°, 35 mm ≈ 38°, 50 mm ≈ 27°, 85 mm ≈ 16°, 135 mm ≈ 10°.
- Gran angular: exagera distancia y velocidad de acercamiento, distorsiona en bordes; espacio amplio.
- Normal (40–50 mm): neutra.
- Tele: comprime planos, aplana profundidad, aumenta desenfoque fuera de foco; sensación de apilamiento/asfixia o de intimidad observada.
- Profundidad de campo: el desenfoque crece con la focal y con la apertura, y decrece con la distancia de foco. Aproximación útil para bocetos: `blur ∝ focal² · |1/d_foco − 1/d|`.

## 5. Continuidad
- **[P] Regla de 180°**: mantener al espectador en un lado del eje de acción; cruzarlo intencionadamente o con un plano neutro.
- **[P] Regla de 30°**: entre dos planos del mismo sujeto, cambiar ángulo ≥ 30° o la escala claramente; si no, parece un salto.
- Dirección de pantalla: lo que sale por la derecha entra por la izquierda.
- Match cuts (forma, movimiento, color) para transiciones motivadas.

## 6. Layout/blocking (fase de producción)
Construir el espacio real con proxies (cajas, tarjetas grises), cámaras y tiempos antes del acabado. Entregables: **planta** (vista cenital con posiciones, orientaciones, distancias, trayectoria y campo de visión), **alzado/corte** (alturas y mirada), **fotogramas de layout** desde la cámara real. Validar legibilidad: el sujeto a leer ocupa suficiente cuadro y no está demasiado girado (punto de partida [S]: ≥ 40 % del ancho y < 20° respecto a cámara para UI que debe leerse).

## 7. Errores frecuentes
| Error | Detección | Corrección |
|---|---|---|
| Composición centrada y simétrica siempre | Hoja de contactos monótona | Variar escala, ángulo y peso |
| Cámara que se mueve sin motivo | No se puede enunciar el motivo | Fijar o motivar |
| Zoom 2D vendido como movimiento de cámara | Sin parallax ni cambios de oclusión | Cámara 3D o capas con velocidades distintas |
| Shake constante | Fatiga, ilegibilidad | Solo en impactos, con amortiguación |
| UI ilegible por inclinación o tamaño | Medición en fotograma | Reducir giro, acercar, rack focus |

## 8. Relaciones
Recibe paneles del storyboard; entrega cámaras y espacio a animación y a lighting; editorial decide si un movimiento continuo o un corte funciona mejor.
