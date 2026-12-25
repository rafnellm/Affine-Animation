# Fase 02 · Estilo y atmósfera: Linear × Notion, imagen y sonido

**Fecha:** 25-dic-2026. **Estado:** propuesta.
**Origen:** el equipo define el estilo así: **Linear combinado con Notion**. Algo que vende, pero que **sumerge al espectador en una atmósfera, no solo visual sino también sonora**.
**Se aplica sobre:** [narrativa-v2.md](narrativa-v2.md) y [analisis-referencias-integracion.md](analisis-referencias-integracion.md).

---

## 1. Qué aporta cada uno

| | **Linear** aporta… | **Notion** aporta… |
|---|---|---|
| Sensación | Precisión, profundidad, silencio, producto premium | Calidez, cercanía, humor discreto, lo humano |
| Imagen | Espacio oscuro, luz de borde, planos en profundidad con orientación común, foco selectivo | Superficies claras, tipografía amable, personajes con identidad |
| Movimiento | Cámara lenta y continua, contención, nada sobra | Causa → consecuencia, gestos claros, ritmo de conversación |
| Cómo vende | "Esto es una herramienta seria" | "Esto es para personas como tú" |

**La combinación:** la atmósfera es de Linear y el alma es de Notion. El espectador entra en un espacio oscuro, profundo y silencioso, y dentro encuentra algo cálido y humano: dos personas, una idea y su producto.

## 2. Decisión visual clave: ¿oscuro o claro?

**Conflicto [H]:**
- DEC-006 (en discusión) y [efectos.md](../../efectos.md) proponen el **tema claro en todo el vídeo**.
- El estilo Linear que pide el equipo vive en la **oscuridad**.

| Opción | Cómo se ve | A favor | En contra |
|---|---|---|---|
| A. Todo oscuro | Escenario oscuro y **AFFiNE en su tema oscuro real** (la app lo tiene) | Lo más Linear. Coherente. Es una función real | Se pierde la calidez de Notion. Se parece más a Linear que a nosotros |
| **B. Escenario oscuro, UI clara** | Espacio oscuro y atmosférico. **La interfaz clara de AFFiNE es la fuente de luz** de la escena | Une las dos cosas: atmósfera Linear y calidez Notion. La UI resalta. **La luz se vuelve narrativa** | Hay que cuidar el contraste y el brillo de la UI (sin halos) |
| C. Oscuro → claro | Caos oscuro, calma clara | Narrativa evidente | Mezcla dos fondos (efectos.md lo desaconseja). Rompe la inmersión a mitad |

**Recomendación: B.** Además, encaja con la historia:

- **Acto I (ruido):** oscuridad con luces duras y nerviosas (avisos rojos, pantallas parpadeando). Las dos mitades son ventanas mal iluminadas.
- **Acto II (encuentro):** cuando la línea se cierra, nace **una sola superficie clara**, la ventana de AFFiNE, que ilumina el espacio. **El orden es la luz.**
- **Acto III (orden):** la superficie clara crece y ordena. En el plano general final, el lienzo completo es un campo de luz suave dentro del espacio oscuro. El símbolo queda en esa luz.

Esto sustituye la propuesta P17 (fondo pastel de Atelier) por **luz cálida en un espacio oscuro**.

## 3. Lenguaje visual de inmersión

| Recurso | Regla |
|---|---|
| Espacio | Oscuro profundo (no negro puro), con capas en profundidad y una sola orientación común (Linear) |
| Luz | **Solo dos fuentes:** la UI de AFFiNE (fría y neutra, real) y una luz cálida de ambiente que crece hacia el final. Nada de *glow* general |
| Profundidad | Desenfoque selectivo y franja de foco. La UI protagonista siempre nítida |
| Cámara | Movimiento lento y continuo en los actos II–III. Solo el acto I puede ser nervioso |
| Textura | Grano muy sutil y fijo por fotograma (determinista), para quitar lo "digital frío" |
| Calidez (Notion) | Cursores-personaje con identidad · texto con voz humana (*launch date?*) · gestos de causa → consecuencia · ningún personaje con cara |
| Fidelidad | La UI de AFFiNE nunca se tiñe ni se deforma: la atmósfera la rodea, no la toca |

## 4. Diseño sonoro: la otra mitad de la inmersión

**Hecho [H]:** el audio de las referencias **nunca se ha analizado**. Los lotes lo dicen expresamente: "no se realizó escucha crítica del audio". Lo que sigue es una propuesta propia, no algo sacado de Linear ni de Notion.

### 4.1 Principios

1. **El sonido cuenta la misma historia que la imagen:** de caos a calma.
2. **El estéreo es narrativo:** Leo suena a la izquierda y Ava a la derecha, igual que la pantalla partida.
3. **El silencio es un recurso,** no un hueco.
4. **Los sonidos de la UI son reales y discretos:** teclas, clics, trazos. Nada de *whooshes* genéricos.
5. **Se entiende sin sonido** (regla 4 de la estrategia). El sonido profundiza; no explica.

### 4.2 Partitura por actos

| Tiempo | Imagen | Sonido |
|---|---|---|
| 0–2 s | *launch date?* letra a letra | Silencio. Una tecla por letra, seca y cercana |
| 2–11 s | Pantalla partida, el caos crece | **Izquierda:** teclado rítmico de Leo. **Derecha:** rotulador, toques, trazos de Ava. Avisos cada vez más frecuentes. Un *pad* disonante que sube. El tempo se acelera |
| 11,5–12 s | Fragmentos suspendidos | **Corte a silencio absoluto.** Medio segundo. El espectador contiene la respiración |
| 12–14 s | La línea se curva y se vuelve flecha | Un tono sostenido que sube y **resuelve**. Las dos fuentes estéreo **viajan al centro** mientras las mitades se unen: convergencia sonora |
| 18 s | Giro Page → Edgeless | Golpe grave y suave, y el *pad* se vuelve consonante. Cada cambio Page ↔ Edgeless cae en un tiempo de la música, con un *tick* sutil |
| 18–30 s | Trabajan juntos | Teclas y trazos ahora **juntos y en el centro**, en el mismo tempo. Han dejado de competir |
| 30–36 s | Mapa mental | Cada rama del mapa es **una nota**. Las cuatro forman un acorde |
| 36–40 s | Kanban → Done | Cada tarjeta que llega a Done es una nota de confirmación. Juntas forman una melodía breve. "Launch day" cierra la frase |
| 41–45 s | Plano general, mensaje, símbolo | La música se retira. Queda cola de reverberación y tono de sala. **El símbolo aparece con un solo tono grave**, y después silencio |

### 4.3 Producción sonora (code-first)

- **Música:** compuesta a medida o con licencia, en el tempo de los golpes (0 · 12 · 18 · 30 · 36 · 41 s). Pendiente de decidir.
- **Efectos de sonido:** grabados o de biblioteca con licencia (teclas, rotulador, clics). Un set propio por personaje.
- **Montaje y mezcla en código:**
  - Remotion coloca cada sonido en su fotograma exacto, con volumen y paneo automatizados por fotograma, sincronizados con la imagen;
  - FFmpeg hace la normalización final (unos −14 LUFS para redes).
- **Opcional, exploratorio:** las notas del mapa y del Kanban pueden generarse por código (síntesis), y así quedan atadas al dato que suena.

## 5. Cambios sobre lo anterior

| Elemento | Antes | Ahora |
|---|---|---|
| Fondo | Tema claro en todo el vídeo (efectos.md, DEC-006) | **Escenario oscuro y UI clara real** (opción B). Pide aprobación: modifica una regla de estilo |
| Cierre | Fondo pastel (P17) | Luz cálida en un espacio oscuro |
| Sonido | "Música con golpes" (guion) | **Diseño sonoro narrativo:** estéreo por personaje, silencio y notas de datos |
| Golpes de música | 0 · 11 · 29 · 35 · 40 (guion) | 0 · 12 · 18 · 30 · 36 · 41 (narrativa v2) |

## 6. Decisiones para aprobar

| # | Decisión | Recomendación |
|---|---|---|
| D17 | Estilo "Linear × Notion": atmósfera de Linear, alma de Notion | Sí |
| D18 | Escenario oscuro con UI clara real como fuente de luz (opción B) | Sí |
| D19 | Diseño sonoro narrativo (estéreo por personaje, silencio, notas de datos) | Sí |
| D20 | Música: a medida o con licencia | Por decidir (presupuesto) |
| D21 | Subir los vídeos de Linear y Notion **con audio** para analizar su sonido | Sí. Es el único modo de no inventar |
