# Fase 02 · Dirección visual: luz, color, tipografía, cámara y ritmo

**Fecha:** 26-dic-2026. **Estado:** propuesta para aprobar.
**Se aplica sobre:** [narrativa-v5.md](narrativa-v5.md) (apertura aprobada y congelada; funciones en selección base; CTA en espera).
**Fuentes:**
- Tokens y fuentes del código de AFFiNE v0.27.x (`@toeverything/theme`).
- [estilo-y-atmosfera.md](estilo-y-atmosfera.md): Linear × Notion, sonido.
- Referencias analizadas: Apple "Creator Studio", el reel de la onda, el reel "Somewhere right now", Base44, Stripe y el vídeo oficial de AFFiNE.

---

## 0. Un cambio que trae la apertura aprobada (Importante)

En [estilo-y-atmosfera.md](estilo-y-atmosfera.md) recomendé la opción **B**: escenario oscuro con la UI clara como fuente de luz, sin cambiar de fondo. **La apertura aprobada lleva a la opción C:** oscuro hasta la onda, y **después todo el cuadro es el lienzo claro y vivo de AFFiNE** ("el fondo tal cual como en el vídeo de AFFiNE, pero vivo").

El riesgo de la C era que el cambio de fondo rompiera la inmersión a mitad. **Con la onda deja de ser un riesgo:** el cambio es el clímax de la historia, ocurre una sola vez y en un solo gesto. Además, la segunda mitad queda alineada con la regla de tema claro del repo (DEC-006 y efectos.md).

**Propuesta:** cerrar D18 como **C, con la transición mediante la onda** (D38).

## 1. Luz: tres estados

| Estado | Bloques | Luz | Reglas |
|---|---|---|---|
| **1 · Oscuridad viva** | 1–4 (0–16 s) | Fondo casi negro (#07080B). La luz la emiten **las letras, las pantallas y los cursores**: cada agente ilumina su zona con su color | Sin fuentes de luz externas. Contraste alto. Durante el caos, parpadeos breves (avisos), **nunca estroboscópicos** (máximo 3 destellos por segundo, por accesibilidad) |
| **2 · Vacío** | 5 (16–19 s) | La luz se retira con las pantallas hacia el fondo. El centro queda **negro y en silencio** | Es la única vez que el cuadro queda casi vacío. Se aguanta 1 s |
| **3 · Lienzo vivo** | 6–8 (19–60 s) | La onda convierte el negro en el **lienzo claro de AFFiNE**. La luz es difusa y blanca, la de la propia UI | En la cresta de la onda, la pendiente se ilumina (luz rasante desde arriba a la izquierda). Después, el fondo "respira" con una amplitud mínima. Sin halos sobre la UI |

## 2. Color

### 2.1 Tokens de AFFiNE (del código)

| Uso | Valor |
|---|---|
| Color de marca | **#1E96EB** |
| Fondo claro (`layer/background/primary`) | #FFFFFF |
| Retícula del lienzo, tema claro (`edgelessGrid`) | **#E6E6E6** |
| Fondo oscuro (referencia) | #141414 |

### 2.2 Paleta de los agentes

| Agente | Color | Por qué |
|---|---|---|
| **Doc** | Índigo **#8C7BFF** | **No se usa el azul de marca**: Doc es una herramienta del caos, no AFFiNE |
| **Draw** | Naranja **#FF9F43** | Rotulador, calidez |
| **Task** | Verde **#2ED573** | Hecho, avance |
| **Chat** | Rosa **#FF6B9A** | Aviso, nerviosismo |

**Reglas de color:**
- **El azul de marca (#1E96EB) es exclusivo de AFFiNE.** Solo aparece a partir de la onda (la cresta, los acentos de la UI, el logo y el CTA). Así el color también cuenta la historia.
- **Rojo de error (#FF4757)** solo para las copias desactualizadas del caos.
- **Accesibilidad:** el verde, el naranja y el rosa pueden confundirse en daltonismo. **Cada agente se distingue también por forma y movimiento** (cursor, estela y gesto propios, §6), no solo por el color.
- En el lienzo claro, los colores de los agentes se oscurecen un 15 % para mantener el contraste sobre blanco.

## 3. Materia y profundidad

- **La UI es plana y real** (el editor de verdad, D3). Sin vidrio, sin reflejos y sin biseles: la profundidad viene de **capas en Z, desenfoque selectivo y luz**, no de texturas.
- **Desenfoque de profundidad** solo en los bloques 4–5 (caos y alejamiento), para separar planos.
- **Brillo (bloom)** solo en las letras y los cursores sobre negro, con intensidad baja. Nunca sobre la UI clara.
- **Grano** muy fino en la parte oscura, para que el negro no se vea plano ni con bandas. Desaparece con la onda.

## 4. Tipografía

**Todas las fuentes vienen con AFFiNE** (`@toeverything/theme/fonts`): Inter, Kalam, IBM Plex Mono, Source Serif 4, Space Mono y Source Code Pro. **Hay que confirmar la licencia de cada una** (en principio SIL OFL) antes de producir.

### 4.1 Letras vivas (bloque 1, aprobado)

| Palabra | Estilo | Fuente | Agente |
|---|---|---|---|
| *Ideas* | A mano alzada, se dibuja con trazo | Kalam | Draw |
| *don't* | Tecleada, con cursor de texto | Inter | Doc |
| *come* | Dentro de una nota adhesiva | Source Serif 4 | Draw (lienzo) |
| *in one* | Con una casilla que se marca | IBM Plex Mono | Task |
| *shape.* | Dentro de una burbuja de chat | Inter Medium | Chat |

**Reglas:**
- Cada palabra entra **en un golpe de música** (unos 0,5 s por palabra).
- Ninguna entrada dura más de 8 fotogramas a 30 fps.
- La frase completa se aguanta **al menos 0,8 s** para que se pueda leer.

### 4.2 Frases de funciones (bloque 7)

- **Inter Semibold**, en blanco sobre negro o en negro sobre el lienzo. Siempre de 2 a 3 palabras (*Write it.*, *Plan it.*).
- **Mecanismo:** la palabra clave se transforma (posición, escala y forma) en el bloque real de la UI. El texto no desaparece: **se convierte**.
- **Lectura mínima:** 3 palabras por segundo. Nada en pantalla durante menos de 0,6 s.

### 4.3 CTA (bloque 8, en espera)

La frase del inicio vuelve con **un solo estilo, el de AFFiNE** (Inter y el azul de marca en el acento). El logotipo oficial **no se toca**.

### 4.4 Formatos

- Zonas seguras: **16:9** (márgenes del 5 %) y **9:16** para el corte social (los textos van al tercio central y nunca a la franja inferior del 20 %, que tapa la interfaz de las redes).
- Tamaño mínimo del texto: 4 % de la altura del cuadro en 16:9 y 3 % en 9:16.

## 5. Cámara

**Principios:**
- **Un movimiento por plano.**
- **Cortes en el golpe de música.**
- **Las respiraciones (silencio y onda) son las únicas cámaras lentas.**
- No hay cámara en mano ni vibración, salvo en el caos, y entonces con temblores breves en los impactos.

| Bloque | Cámara | Curva | Duración |
|---|---|---|---|
| 1 · Letras vivas | Fija, centrada. Un empuje mínimo (2 %) durante toda la frase | Lineal | 3 s |
| 2 · Cuatro pantallas | Fija. Las pantallas entran con un golpe cada una, hacia las cuatro esquinas | Entrada rápida con rebote corto | 2 s |
| 3 · Agentes | Microzoom (5 %) hacia cada pantalla cuando aparece su agente | Ease-out | 3 s |
| 4 · Caos | **Paneos y saltos rápidos** entre conflictos. Temblor breve en cada choque | Rápida, cortes a tempo | 8 s |
| 5 · Hacia atrás | **Vértigo:** la cámara avanza (dolly-in) mientras el FOV se abre de unos 35° a unos 75°. Las capas se alejan en Z y el centro se vacía | Ease-in-out largo | 3 s |
| 6 · La onda | Fija, frontal y ligeramente cenital (unos 15°) para que el relieve se lea. Al asentarse, vuelve a frontal | Onda radial amortiguada | 3 s |
| 7 · Funciones | Planos cercanos a la UI, con **paneos cortos que siguen la transformación** de cada palabra. Un plano por función | Ease-out | 25 s |
| 8 · CTA | Alejamiento lento al plano general. El logo se construye en el centro | Ease-in-out | 13 s |

**Lo técnico:**
- La cámara se controla por fotograma (no con `smoothZoom`, que no es determinista).
- Vértigo y onda en Three.js. El resto, en 2.5D con Remotion.
- Todo es determinista: el estado depende solo del número de fotograma.

## 6. Movimiento de los agentes

| Agente | Forma del cursor | Estela | Gesto | Firma sonora |
|---|---|---|---|---|
| **Doc** | Flecha y cursor de texto | Línea recta y fina | Rectilíneo, constante | Teclas |
| **Draw** | Flecha con punta redondeada | Trazo de rotulador curvo | En arcos, con pausas | Rotulador |
| **Task** | Flecha con una marca ✓ | Puntos discretos | Saltos rápidos y precisos | Clic seco |
| **Chat** | Flecha con una burbuja pequeña | Destellos intermitentes | Nervioso, aparece y desaparece | Aviso |

En el caos, cada uno exagera su gesto. Tras la onda, los cuatro **sincronizan su ritmo** con la música: es la señal visual de que ahora colaboran.

## 7. Ritmo y música

- **Tempo base: unos 120 BPM** (un golpe cada 0,5 s). Encaja con las letras vivas y los cuatro golpes de pantallas.
- **Mapa de golpes:**
  - 0–3 s: un golpe por palabra;
  - 3–5 s: cuatro golpes de pantallas;
  - 5–8 s: cuatro firmas sonoras;
  - 8–16 s: acelerando;
  - 16–19 s: **silencio**;
  - 19 s: **el golpe de la onda**, grave y con cola;
  - 22–47 s: pulso constante, un cambio por función;
  - 47–60 s: el último golpe y silencio.
- Sonido diseñado por capas (véase estilo-y-atmosfera.md). Mezcla final a unos −14 LUFS (FFmpeg `loudnorm`).

## 8. Matriz de referencias: qué tomamos y dónde

| Referencia | Mecanismo que tomamos | Dónde | Qué NO tomamos |
|---|---|---|---|
| Apple "Creator Studio" | Letras vivas, golpe de pantallas, **la palabra se convierte en producto** | Bloques 1, 2 y 7 | Frases ("One subscription…"), muro de pantallas, estética Apple |
| Reel de la onda | **Movimiento** de onda que levanta y asienta | Bloque 6, sobre el fondo real | Los cubos |
| Reel "Somewhere right now" | Texto como objeto vivo, cursor protagonista | Bloque 1 | Frase, ola de puntos azules, anotaciones de código |
| Linear (Insights, Agent) | Oscuridad, contención, estructura antes que detalle | Bloques 1–5 | — |
| Notion 3.0 | Personajes con identidad constante; causa → consecuencia | Agentes | — |
| Base44 / Stripe (Studio Arva) | Producto visible pronto; ritmo de tráiler | Bloque 7 | Teléfono en 3D, estética oscura con brillos |
| Vídeo oficial de AFFiNE | Lo que **no** hay que hacer: catálogo sin historia, esqueletos grises, "One app…" | Todo | Todo su lenguaje |

## 9. Decisiones para aprobar

| ID | Decisión | Tipo |
|---|---|---|
| D38 | Cerrar D18 como **C: oscuro → lienzo claro mediante la onda** | Crítica |
| D39 | Paleta de agentes y **azul de marca reservado a AFFiNE desde la onda** | Importante |
| D40 | Fuentes de AFFiNE y asignación de estilos a las letras vivas (§4.1) | Importante |
| D41 | Lenguaje de cámara por bloque, con vértigo y onda como únicas cámaras lentas | Importante |
| D42 | Tempo base de unos 120 BPM y mapa de golpes | Exploratoria |
| D43 | Accesibilidad: sin destellos de más de 3 por segundo; agentes distinguibles por forma y movimiento | Crítica |

**Pendiente:** confirmar las licencias de las fuentes; prueba de render de la onda (D37); CTA (en espera del equipo).
