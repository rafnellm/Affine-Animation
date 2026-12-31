# Apertura v4.1 · 0–8,6 s · bocetos con intención

**Estado:** ⚠ PROPUESTA en fase de bocetos. No es la escena definitiva ni un animatic.

**Decisiones del equipo:**
- **31-dic:** la frase *Ideas don't come in one shape.* sale de la apertura; la apertura es cinematográfica, no dinámica.
- **31-dic:** se aportan tres referencias de movimiento (ver §2).
- **31-dic:** las interfaces van **en perspectiva, una detrás de otra**, como en el hero de Linear (ver §3.1).
- **31-dic:** se quita la pila final (antigua C12). Tras el giro de C11, las **mismas cuatro** interfaces vuelven a quedar de frente y se ven todas a la vez, como en Apple (ver §3.2). **Sin pantallas extra.**

**Alcance:** desde el escritorio hasta que se ven las cuatro interfaces juntas. **Paramos antes de los cursores.**

**Archivos:**
- `apertura-bocetos.png`: línea de tiempo, 12 fotogramas clave y 2 gráficos que comparan las referencias medidas con la propuesta.
- `build.cjs`: genera los bocetos con una cámara 3D real de 35 mm. Calcula la perspectiva, el parallax, el foco y las curvas.

Se regenera con:

```bash
node build.cjs
```

## 1. Estructura

| Tramo | Tiempo | Qué pasa | Referencia |
|---|---|---|---|
| Escritorio | 0–1,75 s | Quietud con una deriva mínima (~20 cm) | R1, el logo quieto |
| Zoom-in | 1,75–2,4 s | La cámara acelera de forma progresiva y atraviesa la pantalla | R1 |
| Negro | 2,4–2,65 s | Negro atmosférico, una respiración | Linear |
| Notion | 2,65–3,9 s | Nace una línea y se abre en la interfaz. La cámara se acerca despacio | R2 |
| Miro | 3,95–5,2 s | Viaje fluido en profundidad, y se abre Miro | R2 + R3 |
| Linear | 5,2–6,2 s | Igual, más rápido | R2 + R3 |
| Slack | 6,25–7,0 s | Igual, la más rápida | R2 + R3 |
| Alejamiento | 7,0–8,0 s | La cámara retrocede y se ven las cuatro juntas | R3 |

## 2. Lo que medimos en las referencias

Los dos vídeos son grabaciones de pantalla del móvil. Medí cada fotograma: el contenido va a 30 fps dentro de una grabación a 60.

### R1 · Zoom-in del logo de ElevenLabs

- **Qué hace:** el logo está quieto (unos 0,7 s). Después crece cada vez más rápido y la cámara **atraviesa el hueco entre las dos barras**. El blanco del hueco se convierte en el plano siguiente.
- **Medida:** el logo pasa de 23 a más de 210 px (×9) en **~0,4 s**.
  - La velocidad de crecimiento sube de forma casi lineal, de 2,4/s a ~12/s.
  - Es una aceleración suave y constante, sin golpe.
- **Lo que tomamos:**
  - la quietud previa;
  - la aceleración progresiva;
  - **atravesar un hueco que se convierte en el plano siguiente**: aquí, el negro de la pantalla es el espacio interior.

### R2 · Apertura del recuadro (Flows Agent)

- **Qué hace:** el caret del texto se vuelve una línea vertical, que se engrosa y crece en alto durante 0,17 s. Esa línea se **abre a lo ancho** y aparta las letras hasta convertirse en el recuadro de la interfaz.
- **Medida:** el ancho va de 16 a 552 px en **~1,1 s**, con ease-out: la velocidad máxima llega hacia el 30 % del tiempo y frena con una cola larga. A la vez, el alto crece del 55 % al 100 %.
- **Lo que tomamos:** la curva exacta (gráfico 2: la propuesta se superpone a la medida). Además, el contenido de la interfaz aparece solo cuando ya está casi abierta.

### R3 · Apple, interfaces una a una

- **Qué hace:** no se ven todas a la vez. Se abre una, la cámara está cerca de ella y luego pasa a la siguiente. **Al final se aleja** y se ve el conjunto.
- **Lo que tomamos:** esa estructura. El paso de una a otra es un viaje de cámara en profundidad, no un corte, para que sea fluido.

## 3. Decisiones de dirección (con su porqué)

1. **El zoom-in dura 0,65 s; el de la referencia, ~0,4 s.** La forma de la curva es la misma, pero un escritorio con objetos y parallax necesita algo más de tiempo que un logo plano para leerse sin parecer un salto. El gráfico 1 lo muestra. En el test de cámara se puede igualar la referencia si se siente lenta.
2. **Las aperturas se aceleran:** 1,08 s → 0,9 s → 0,75 s → 0,6 s. La primera se saborea y las siguientes llegan antes, de modo que el ritmo crece hacia el caos sin volverse dinámico de golpe.
3. **Cada línea nace en el color de su agente:** morado, naranja, verde y rosa. Es la primera aparición del color de cada uno.
4. **Viajes entre interfaces de 0,3 a 0,4 s,** con ease in-out. La interfaz anterior queda atrás desenfocada: se nota la profundidad y se mantiene la continuidad.
5. **El foco sigue a la interfaz activa** y cambia justo cuando empieza el viaje a la siguiente.
6. **Disposición:** pila en perspectiva, de Notion al fondo a Slack delante. Ver §3.1.

## 3.1 Combinación: de frente y, al final, pila en perspectiva (decisión 31-dic)

Esta versión combina v3 (interfaces repartidas y de frente) con v3.1 (pila en perspectiva, estilo Linear).

- **2,65–7 s · una a una, de frente:** cada interfaz se abre de frente y de cerca, repartida en el espacio, como en v3. Así la lectura es máxima: "esto es Notion", "esto es Miro"…
- **6,55–8 s · reordenación en pila:** las cuatro giran (25° en el eje vertical y 10° hacia atrás) y viajan a su sitio en una pila diagonal, una detrás de otra. Notion queda al fondo y Slack delante. Lo hacen de forma escalonada, con ease in-out, mientras la cámara retrocede.
  - **Orden y por qué:** Notion y Miro, que quedaron detrás de la cámara, salen primero y pasan de largo por los lados, desenfocadas. Linear y Slack lo hacen después. Slack apenas se mueve, porque la pila se construye a su alrededor.
  - **La pila está más allá de Slack.** Así el alejamiento nunca atraviesa una interfaz. Se probó con la pila delante y Notion pasaba por encima de la cámara y tapaba el cuadro: descartado.
- **Vista final:** unos 30° respecto a la normal de las interfaces, para que las capas se abran en abanico. Una vista de 55° se probó y se descartó: Slack quedaba de canto y Notion se salía del cuadro.
- **Intención:** las piezas sueltas se ordenan. El espectador ya ha reconocido cada app de frente y ahora ve el conjunto con el lenguaje de Linear.

## 3.2 De la perspectiva al frente: las cuatro a la vista (R4 · Apple), 7,5–8,6 s

**Lo que tomamos de Apple:** el momento en que se ve todo en general, con todas las interfaces de frente y a la vez.

**Lo que no tomamos:** el muro de decenas de pantallas. Se probó en v4 y se descartó: en la escena solo están **nuestras cuatro interfaces**.

**Aplicación:**
- **El giro se detiene en C11 (7,5 s).** Desde esa perspectiva, las cuatro **vuelven al frente**: deshacen el giro y viajan a una composición 2×2 (Notion y Miro arriba, Linear y Slack abajo), con ligeras diferencias de profundidad para que siga habiendo parallax.
- **Ritmo:** el paso dura 0,8 s (7,5–8,3 s), con ease in-out, escalonado 0,05 s por interfaz (Notion primero). Es fluido, no una aparición brusca.
- **Cámara:** se funde sin detenerse desde el alejamiento de C11 hasta un encuadre frontal del grupo. Después respira con una deriva mínima hasta 8,6 s.
- **Intención:** verlas todas a la vez, de frente: "cuatro lugares separados". Es el punto de partida limpio para los cursores.

## 4. Fotograma a fotograma

| ID | Tiempo | Qué vemos | Intención |
|---|---|---|---|
| C1 | 0,0 s | Escritorio en calma, luz de mañana, polvo. El monitor está encendido y negro | Contemplación |
| C2 | 1,6 s | Casi igual: solo ha habido deriva | La quietud carga la tensión |
| C3 | 2,05 s | Aceleración: la pantalla crece cada vez más rápido | Absorción: fluido y decidido |
| C4 | 2,28 s | Solo queda el negro de la pantalla | El hueco que se convierte en el plano siguiente |
| C5 | 2,75 s | Nace una línea morada en el negro | Una sola señal de vida |
| C6 | 3,3 s | La línea se abre a lo ancho | La interfaz se abre, no aparece de golpe |
| C7 | 3,85 s | Notion abierta, de cerca | Reconocer: una sola cosa a la vez |
| C8 | 4,6 s | Viaje en profundidad; Miro se abre de frente | Fluidez sin cortes |
| C9 | 5,85 s | Linear abriéndose, más rápido | El ritmo crece |
| C10 | 6,85 s | Slack abierta | La cuarta llega antes de que se asiente la tercera |
| C11 | 7,45 s | Las cuatro giran en perspectiva mientras la cámara retrocede; el giro se congela | Se inclinan: anuncian algo más grande |
| C12 | 8,4 s | Las cuatro de frente, juntas en 2×2 | Ver el conjunto. Entran los cursores |

## 5. Efecto en la película

La apertura pasa de 5 s a **8,6 s** y absorbe P03 y P04.

| Opción | Cómo queda | Coste |
|---|---|---|
| **A (recomendada)** | Los cursores entran sobre las cuatro interfaces de frente (desde 8,3 s) y empiezan el caos enseguida. El caos se comprime de 8 s a ~7,4 s (8,6–16 s) y el vértigo sigue en 16 s, así que el resto de la película no cambia | El caos va un poco más apretado |
| B | Todo se desplaza 0,6 s | Habría que recortar 0,6 s de las funciones |

## 6. Sonido (guía)

| Tramo | Sonido |
|---|---|
| 0–1,75 s | Tono de sala cálido |
| 1,75–2,4 s | Un grave que sube con la aceleración |
| 2,4 s | Cambio de aire: de habitación a espacio |
| Cada apertura | Un tono suave que se abre con la línea, en la "voz" de su agente |
| 7–7,5 s | Los cuatro tonos se sostienen juntos |
| 7,5–8,3 s | Un barrido suave mientras giran al frente; los cuatro tonos se juntan en un acorde |

## 7. Limitaciones

- **El escritorio y las interfaces son esquemáticos.** En la versión definitiva van las capturas reales y el escritorio que diseñéis.
- **Sobre las referencias:** son grabaciones del móvil, con los controles del reproductor encima en algunos fotogramas. Las medidas se tomaron en los tramos limpios.
- **De Apple** no tengo un vídeo en esta conversación: uso tu descripción.
- **Sin vídeo propio.** Lo "suave pero no tanto" solo se confirma viéndolo en movimiento con un test de cámara de 8 s, que necesita tu autorización.
