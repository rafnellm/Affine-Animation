# Arquitectura de recreación propuesta · CTX-002

La [biblioteca](03-catalogo-motion-stock.md) define la técnica por recurso. Las decisiones de implementación son candidatas. Los tiempos de fuente sirven para comparar estados, no para imponer la duración del nuevo máster.

| Opción | Utilizar cuando | Decisión inicial |
|---|---|---|
| Remotion + React/TypeScript | Render determinista, secuencias, composición de UI, máscaras de texto, gráficas, métricas y cambios de estado. | Base común. Separar bloques, layouts, estados y tiempo. |
| SVG | Estrellas, paths, checks, reglas punteadas, máscaras circulares, símbolos y gradientes. | Primario para formas con pocas primitivas. |
| Canvas 2D | El semitono necesita una grilla densa o muestreo de luminancia con máscara. | Usar solo en la capa de trama. Conservar controles y texto en DOM/SVG. |
| GSAP | Hace falta una previsualización interactiva o una herramienta para ajustar timings. | Opcional. Mantener la animación pausada y evaluarla por tiempo de composición. El render no debe depender de un reloj de navegador. |
| Three.js | Una futura adaptación tiene perspectiva real, cruces en Z, cámara 3D o luz coherente con un objeto volumétrico. | El clip no demuestra que sea imprescindible. Probar primero transformaciones 2D y gradientes. |
| Shaders y procedurales | Una prueba de trama a alta resolución revela problemas de densidad, aliasing o rendimiento. | Shader solo después de demostrar necesidad. Grilla con parámetros, origen estable y fallback simple. |

## Contrato de tiempo y capas

El rango fuente se define por ID, PTS entero inicial/final y lista de keyframes observados. El rango destino se define por frames del máster y un layout independiente para cada formato. Para comparar, conservar la progresión normalizada. En render, usar zIndex o orden de pintura explícitos, un clip de viewport único, anclajes semánticos y activos propios. Evaluar cámara, escala y tipografía por separado para distinguir reencuadre, movimiento de objeto y reproducción subyacente.

```ts
type SourceSample = { frameIndex: number; ptsTicks: number }
type ShotAnchor = { x: number; y: number } // coordenadas normalizadas
const sourceSeconds = (sample: SourceSample) => sample.ptsTicks / 600
const clamp01 = (t: number) => Math.max(0, Math.min(1, t))
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3)

function slotProgress(frame: number, inFrame: number, len: number, delay: number) {
  return easeOut((frame - inFrame - delay) / Math.max(1, len))
}
function revealTrack(pathLength: number, p: number) {
  return { strokeDasharray: pathLength, strokeDashoffset: pathLength * (1 - clamp01(p)) }
}
```

El easing del ejemplo propone un ajuste inicial. Para texto y UI usar curvas monótonas cortas hasta que se compruebe sobrepaso. Si hay aceleración o desaceleración visible, ajustar por hitos de posición. Evitar añadir springs por defecto. Para match de escala, mide rectángulos en ambos encuadres y alinea un punto común antes de juzgar continuidad. Reflejos y 3D se incorporan solo cuando una prueba de la nueva producción los justifique.

## Prueba de reconstrucción

1. Congelar el estado inicial, la muestra de entrada, el punto clave y el final. Comparar siluetas, centros, capas y guardas de tiempo usando el catálogo.
2. Crear una variante con elementos originales y comprobar a 1920 × 1080 y 1080 × 1920. Mantener geometría de iconos, safe areas, y legibilidad de UI durante el hold.
3. Verificar que la interfaz conserva anclas, que el estado de texto en tablas no causa reflow y que efectos de trama y gradiente no producen moiré o banding. Revisar paso por frame y reproducción normal. Cualquier prueba de interacción de AFFiNE se contrasta con validación funcional.
