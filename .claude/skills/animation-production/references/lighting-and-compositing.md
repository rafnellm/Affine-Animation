# Lighting, look development y compositing

## 1. Función de la luz [P]
La luz dirige la atención (lo más iluminado/contrastado atrae), modela volumen, separa planos, establece tiempo y emoción. En motion design y UI la "luz" incluye brillos, glows, gradientes, sombras y emisivos.

## 2. Diseño de luz
- **Clave, relleno, contra** (key/fill/rim) [P]: la contra (rim) separa el sujeto del fondo; esencial en escenas oscuras.
- **Ratio de contraste** = estado emocional: alto contraste (drama, misterio), bajo (calma, información).
- **Temperatura**: cálido/frío para separar planos o estados (p. ej., fondo frío, sujeto cálido).
- **Motivación**: toda fuente debe tener una lógica (aunque sea abstracta: "la luz nace del cursor").
- **Luz como narrativa**: cambios de luz marcan actos (oscuridad → luz).

## 3. Materiales y superficies
Define cómo responde cada superficie: mate (difunde), brillante (reflejos), vidrio (transparencia + refracción/blur de fondo), emisivo (fuente de luz). Consistencia: el mismo material responde igual en todos los planos.

## 4. Atmósfera
Niebla/perspectiva atmosférica, partículas, grano, viñeta, aberración cromática. Úsalos para **profundidad y unidad**, no para "hacer cinematográfico" un plano débil. Grano y viñeta sutiles unifican; excesivos ensucian y comprimen mal (el grano dispara el bitrate).

## 5. Compositing
- Orden de capas, máscaras, mattes, modos de fusión (screen/add para luz, multiply para sombra), blur por capa.
- **Integración 2D/3D**: misma dirección de luz, misma temperatura, sombras de contacto, mismo grano/desenfoque.
- Glows: capa desenfocada en modo aditivo; controla que no queme el blanco (clipping).
- En código: CSS `mix-blend-mode`, `filter`; Canvas `globalCompositeOperation`; Three.js `EffectComposer` (UnrealBloomPass, etc.) — con coste de render.

## 6. Color y exposición
- Evita blancos y negros quemados salvo intención; deja margen (en sRGB, fondos oscuros ≈ #07–#12 en lugar de #000 si hay grano/compresión).
- **Banding** en gradientes oscuros tras compresión: añade dithering/grano leve o usa gradientes con más variación.
- Coherencia entre planos: compara fotogramas lado a lado (`scripts/compare.sh`).

## 7. Disciplina de efectos [S]
Antes de añadir un efecto, responde: ¿qué problema de lectura o emoción resuelve? Si el plano no funciona sin él, el problema es de composición/staging. Quita el efecto y arregla la base.

## 8. Errores y detección
| Error | Detección | Corrección |
|---|---|---|
| Sujeto se funde con el fondo | Desaturar y entrecerrar los ojos | Rim light, contraste de valor |
| Glow que quema | Píxeles a 255 en zonas amplias | Reducir intensidad, tone mapping |
| Banding | Inspección del MP4 final en zonas oscuras | Dither/grano, bitrate |
| Inconsistencia de luz entre planos | Hoja de contactos | Hoja de luz por secuencia |

## 9. Entregables
Hoja de luz/look por secuencia, style frames iluminados, pruebas de compositing en el códec final.
