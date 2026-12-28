# Ingeniería de animación code-first

## 1. Elegir el stack por necesidad [S]
| Necesidad | Primera opción | Por qué |
|---|---|---|
| Película/vídeo renderizado con timeline, audio y múltiples planos | **Remotion** (React + TypeScript) | Tiempo = fotograma; render determinista a MP4; composición por secuencias |
| Gráficos vectoriales, UI, tipografía | DOM/CSS/SVG dentro de Remotion | Fidelidad y facilidad |
| Muchos elementos, partículas 2D | Canvas 2D (dibujado por fotograma) | Rendimiento |
| Espacio 3D real, cámara, luz | **Three.js / React Three Fiber** vía `@remotion/three` | Parallax y oclusión reales |
| Secuencias complejas ya escritas con GSAP | GSAP con timeline **pausado** y `seek()` por fotograma | Aprovechar su sintaxis sin ceder el reloj |
| Prototipo/boceto rápido sin proyecto React | HTML + `window.seek(frame)` + `scripts/capture-html.cjs` | Cero configuración, igual de determinista |
| Codificación, audio, recortes, concatenación | FFmpeg | Estándar |

**Regla de un solo reloj**: el fotograma actual es la única fuente de tiempo. Nada de `requestAnimationFrame`, `setTimeout`, `Date.now()`, transiciones/animaciones CSS ni `Math.random()` sin semilla para animar: rompen el determinismo del render (Remotion lo documenta explícitamente) [I]. Si se usa GSAP o Three.js, se derivan de `useCurrentFrame()`.

## 2. Remotion: lo esencial [I, documentación oficial remotion.dev]
- `<Composition id fps width height durationInFrames component>` en el Root; `registerRoot`.
- `useCurrentFrame()`, `useVideoConfig()`.
- `interpolate(frame, [in], [out], {easing, extrapolateLeft/Right:'clamp'})`; `Easing.bezier(...)`; `spring({frame, fps, config:{damping, mass, stiffness}})`.
- `<Sequence from durationInFrames>` (el fotograma interno se reinicia), `<Series>`, `<AbsoluteFill>`.
- Assets: `staticFile()` + `<Img>`, `<Video>`/`<OffthreadVideo>`, `<Audio>`; fuentes con `@remotion/google-fonts` o `@font-face` + `delayRender/continueRender` hasta que carguen.
- `calculateMetadata` para duraciones dinámicas (p. ej., según el audio).
- Render: `npx remotion render <entry> <id> out.mp4`; fotograma único: `npx remotion still <entry> <id> out.png --frame=N`.
- **Licencia**: Remotion tiene licencia propia (gratuita para individuos y empresas pequeñas; licencia de empresa por encima del umbral). Verifica el umbral vigente antes de un uso comercial [V].

### Probado en el entorno cloud de Claude Code (dic. 2026)
Remotion 4.0.x se instaló desde npm y renderizó a MP4 usando el Chromium preinstalado:
`npx remotion render src/index.ts Comp out.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell --concurrency=2`
(La ruta exacta puede cambiar: búscala con `find /opt/pw-browsers -name chrome-headless-shell -type f`.) Sin GPU: Three.js renderiza por software (SwiftShader), lento en escenas pesadas.

## 3. Arquitectura recomendada [S]
```
src/
  Root.tsx                 # composiciones: película, secuencias sueltas, planos sueltos (para iterar rápido)
  film/
    timeline.ts            # tabla única: id de plano, from, duración (fotogramas), transición
    Film.tsx               # <Series> que lee timeline.ts
  shots/
    P05-la-fecha/
      Shot.tsx             # el plano: compone capas y cámara
      blueprint.ts         # keyframes y curvas del motion blueprint (datos, no JSX)
  components/              # piezas reutilizables (Panel, Cursor, Card, Caption)
  motion/
    tokens.ts              # duraciones, curvas, stagger
    camera.ts              # interpolación de cámara (spline, FOV, foco)
  theme/                   # colores, tipografías (tokens)
  audio/                   # pistas y marcadores de golpes (fotograma)
public/                    # assets estáticos
```
- **Datos separados de componentes**: tiempos y keyframes en archivos de datos; cambiar el ritmo no exige tocar JSX.
- **Cada plano renderizable por separado** (composición propia) para iterar y revisar sin renderizar la película.
- **Marcadores de audio** (fotograma de cada golpe) como constantes compartidas entre audio y animación.
- Tipado de props de planos; sin estado global mutable.

## 4. Three.js / R3F con Remotion
- `@remotion/three` → `<ThreeCanvas>`; dentro, deriva todo de `useCurrentFrame()`. No uses `useFrame` de R3F para avanzar el tiempo.
- Cámara: keyframes de posición/objetivo/FOV interpolados (CatmullRom para trayectorias suaves). Lente: `fov = 2·atan(12/focal)`.
- UI en 3D: texturas desde canvas/HTML o planos con texto; vigila nitidez (resolución de textura ≥ tamaño en pantalla × deviceScaleFactor).
- Profundidad de campo barata: capas desenfocadas según distancia; postproceso DOF solo si el rendimiento lo permite.
- **Trampa comprobada**: el prop `camera` de `<ThreeCanvas>`/R3F solo se aplica al crear la escena. Si animas la cámara pasándole props, el render termina sin errores pero **la cámara no se mueve**. Actualízala en cada fotograma desde un componente hijo:
  ```tsx
  const Cam = ({pos, target, fov}) => { const cam = useThree(s => s.camera) as PerspectiveCamera;
    cam.position.set(...pos); cam.fov = fov; cam.lookAt(...target); cam.updateProjectionMatrix(); return null; };
  ```
- Render sin GPU: `--gl=swangle` (o `angle`/`swiftshader`) en `npx remotion render`. Escena simple de prueba (4 paneles, niebla, 2 luces, 90 fotogramas 1280×720): ~8 s en 4 CPU. Escenas con postproceso o muchas texturas serán bastante más lentas: mide antes de comprometer el plan.
- Formato de píxel: Remotion entregó `yuvj420p` (rango completo) en la prueba; para entrega usa `--pixel-format=yuv420p` o re-codifica, y verifica con `probe.sh`.
- Justifica 3D: si la cámara no se mueve en profundidad ni hay oclusión, 2D/2.5D basta.

## 5. GSAP dentro de un render determinista
```ts
const tl = useMemo(() => gsap.timeline({paused: true}).to(ref.current, {x: 400, duration: 1}), []);
useEffect(() => { tl.seek(frame / fps); }, [frame]);
```
No dejes que GSAP corra en tiempo real. Comprueba la licencia vigente de GSAP para tu uso [V].

## 6. FFmpeg: recetas
- Codificar secuencia PNG: `ffmpeg -framerate 30 -i f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 out.mp4`
- Añadir audio: `ffmpeg -i v.mp4 -i a.wav -c:v copy -c:a aac -b:a 192k -shortest out.mp4`
- Normalizar sonoridad: `-af loudnorm=I=-14:TP=-1:LRA=11` (objetivo según destino; ver editing-and-sound.md)
- Concatenar: demuxer `concat` con lista de archivos del mismo códec.
- Extraer fotograma exacto: `scripts/extract-frames.sh`.

## 7. Rendimiento y mantenibilidad
- Mide antes de optimizar: tiempo de render por fotograma (`--log=verbose`), fotogramas pesados.
- Evita recalcular lo costoso en cada fotograma: `useMemo` para geometría, rutas y datos estáticos.
- Imágenes al tamaño de uso; vídeo de fondo como `<OffthreadVideo>`.
- Filtros CSS (`blur`, `backdrop-filter`) y sombras grandes son caros en render: úsalos donde aportan.
- Sin dependencias para cosas triviales (un easing no justifica una librería).
- No mezclar motores que compiten por el tiempo (GSAP en tiempo real + Remotion) sin justificación.

## 8. Errores frecuentes
| Error | Síntoma | Corrección |
|---|---|---|
| Animación con CSS transitions o rAF | Render distinto a preview, saltos | Derivar del fotograma |
| `Math.random()` sin semilla | Parpadeo entre fotogramas | `random(seed)` de Remotion |
| Fuente no cargada al renderizar | Primer(os) fotograma(s) con fuente de sistema | `delayRender` hasta `document.fonts.ready` |
| Tiempos mágicos repetidos | Cambiar el ritmo exige tocar 20 archivos | `timeline.ts` + tokens |
| Plano no renderizable aislado | Iteración lenta | Composición por plano |
| `fullPage` + `deviceScaleFactor 2` en Playwright | Captura colgada (observado en este entorno) | Ajustar el viewport a la altura del contenido y capturar sin `fullPage` |
