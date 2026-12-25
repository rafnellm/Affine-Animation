# Investigación · Usar el código fuente de AFFiNE para el vídeo

**Fecha:** 25-dic-2026. **Origen:** una propuesta externa, de ChatGPT: "auditar el código oficial de AFFiNE y BlockSuite y usar la implementación real para construir las escenas, en lugar de una réplica aproximada".
**Alcance:** solo investigación. No se ha instalado, ejecutado ni modificado nada. Amplía el punto G3 / O2 de [PHASE_01_AUDIT_REPORT.md](PHASE_01_AUDIT_REPORT.md).

---

## 1. ¿Claude Code tiene acceso al código de AFFiNE?

**Sí, en modo lectura.**

- El repositorio oficial `toeverything/AFFiNE` es público.
- Hay dos clones de trabajo de la validación funcional:
  - `src/affine`: `bae99fc`, 27-nov-2026;
  - `src/stable`: `b4c8548`, la línea de v0.27.x.
- Ambos están en el scratchpad de la sesión, no en el repo del proyecto.
- El clon `stable` ya tiene compilado el *playground* para capturas (`blocksuite/playground/dist-capture`). De ahí salieron las capturas EV-01…15 de la validación.

**No hace falta daros nada más** para investigar. Si se pasara a producción, el código se instalaría desde npm o GitHub en el proyecto de vídeo.

## 2. Corrección a la propuesta: ya no son dos repositorios

- La propuesta habla de dos repositorios, AFFiNE y BlockSuite. En el código actual, **BlockSuite está dentro del monorepo de AFFiNE**, en la carpeta `blocksuite/`, con estas partes: `affine/`, `framework/`, `playground/`, `integration-test/` y `docs/`.
- Los nombres `PageEditor` y `EdgelessEditor` que cita son de versiones anteriores de BlockSuite. Hoy existen como modos (`DocMode = 'page' | 'edgeless'`) de un contenedor de editor (`integration-test/src/editors/editor-container.ts`), más las utilidades `isInsidePageEditor` e `isInsideEdgelessEditor`.

La idea de fondo de la propuesta es correcta. Solo los nombres están desactualizados.

## 3. Qué hay en el código y qué significa para el vídeo

| Lo que necesita el storyboard | Qué existe en el código [H] | Implicación [I] |
|---|---|---|
| Ejecutar AFFiNE sin servidor ni cuenta | `blocksuite/playground`: el editor completo con servicios simulados (`_common/mock-services.ts`) y documentos de ejemplo por script (`starter/data/`: `preset`, `database`, `heavy-whiteboard`…) | **Podemos ejecutar el editor real** en Chromium con un documento "Launch v2.0" creado por código. La UI es AFFiNE, no una réplica |
| Cámara del lienzo Edgeless | `framework/std/src/gfx/viewport.ts`: `setViewport`, `setZoom`, `setCenter`, `setViewportByBound` | **Podemos mover la cámara real del lienzo desde nuestra línea de tiempo**, fotograma a fotograma |
| Animación de cámara nativa | `smoothZoom` y `smoothTranslate` usan `requestAnimationFrame` con pasos lineales fijos (10 pasos por defecto) | **No sirve para render:** depende del reloj y la curva es pobre. Hay que llamar a `setViewport` en cada fotograma con nuestra propia curva |
| Page → Edgeless | El contenedor cambia el modo y **vuelve a renderizar entero** (la clave cambia con `id + mode`). No hay transición | Confirma la validación: la transición es **editorial**, construida por nosotros entre las dos capturas reales |
| Mapa mental | `affine/gfx/mindmap` (render, layout, interactividad) y modelo con `LayoutType` y `MindmapStyle` | Podemos crear el mapa real por script, nodo a nodo. Su crecimiento es nuestra coreografía, porque el código no lo anima |
| Tablas y Kanban | `affine/data-view/src/view-presets/`: `table`, `kanban`, `calendar` | Kanban real con datos por script. Mover una tarjeta a Done se hace cambiando el dato; el salto visual hay que animarlo nosotros |
| Cursores de colaboración | `affine/widgets/remote-selection` (con *awareness* de Yjs) | En principio se pueden simular 3 usuarios (Ava, Leo, Kai) con varias instancias o *awareness* falsa. **No verificado**, requiere prueba |
| Elementos del lienzo | `affine/gfx/`: `brush`, `connector`, `group`, `mindmap`, `note`, `shape`, `text`, `template`, `turbo-renderer` | Todo lo del guion (notas, formas, conectores) existe y se puede crear por script |
| Presentación por marcos | `affine/blocks/frame/.../presentation-toolbar.ts`: navegación entre marcos | Referencia de cómo AFFiNE "pasa de vista". Sirve para inspirarse, no para el render |
| Estilos y tipografía | Tokens `@toeverything/theme` (`--affine-*`) y fuentes del lienzo: Inter, Poppins, Satoshi, Lora, Kalam, Bebas Neue, Orelega One | Los textos y overlays del vídeo pueden usar **los mismos tokens y fuentes** que la app. Falta revisar la licencia de cada fuente |
| Licencia | MIT para todo menos `packages/backend` y `packages/common/native`. El editor (BlockSuite) está bajo MIT | Usar el editor está permitido. **La marca y el logo no los cubre MIT** (C7 sigue abierto) |

## 4. El cambio de enfoque que esto permite

La auditoría proponía **grabación + réplica en código**. Con lo anterior hay una tercera vía, mejor:

| Vía | Qué es | Fidelidad | Control | Riesgo |
|---|---|---|---|---|
| A. Grabación | Pantalla grabada de la app | Total | Bajo: no se transforma | Bajo |
| B. Réplica | Reconstruir la UI en DOM o SVG | Aproximada | Total | Que se note "falso" |
| **C. Editor real controlado** | Ejecutar el editor de AFFiNE (playground) en Chromium, crear el contenido por script, mover cámara y datos por fotograma y capturar cada fotograma | **Total: es la app** | **Alto** | Determinismo de captura y fuentes; no probado |

**Recomendación [P]:**

- **C es la base para todo el acto de producto.**
- **B queda solo para los momentos que no existen en la app:** el morph de bloque a tarjeta, la convergencia y el puente de mapa a tabla.
- **A queda como respaldo**, o para pruebas en la app publicada (A1–A5).

La regla de verdad sale sola: lo que renderiza el editor real es función real, y lo que construimos nosotros es transición editorial.

## 5. Límites y lo que hay que probar (más adelante, con autorización)

1. **Captura determinista.** El editor usa `requestAnimationFrame` y animaciones propias. Hay que congelar o controlar el reloj (por ejemplo, con el reloj virtual de Playwright) y capturar fotograma a fotograma. **Prueba:** 2 s de cámara Edgeless, renderizados dos veces y comparados píxel a píxel.
2. **No se importa directo en Remotion.** El editor son *web components* (Lit) con Yjs, vanilla-extract y WASM. Lo más realista es capturarlo a una secuencia de imágenes y componer en Remotion, no meterlo como componente React.
3. **Cursores remotos simulados.** Hay que comprobar que la *awareness* falsa pinta los cursores con nombre.
4. **IA.** El *playground* no trae AFFiNE AI (necesita Cloud). La escena de IA sigue dependiendo de A2 o de la variante B.
5. **Versión.** Elegir una versión fija (la v0.27.x de la validación) para que la UI no cambie durante la producción.
6. **Recursos.** Compilar el *playground* pide la cadena de herramientas del monorepo (Yarn, Vite y WASM). Ya se hizo una vez en este entorno para la validación.

## 6. Decisión que requiere aprobación

**D3 (revisada):** adoptar la vía **C (editor real controlado por código)** como base del acto de producto, con B solo para transiciones editoriales y A como respaldo. Sustituye la recomendación anterior ("grabación + réplica") y modifica la decisión del 28-nov ("UI real grabada"), así que pide firma.
