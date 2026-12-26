# AFFiNE · From Noise to Flow — Storyboard V4

Fase 04 (consolidación creativa) → Fase 05 (esquema y storyboard estático). **Para revisión de dirección; no es animatic, animación ni aprobación final.** Concepto independiente, sin afiliación con AFFiNE.

## Cómo verlo

Abrir **`storyboard.html`** en cualquier navegador. Es un único archivo autónomo: no hace peticiones de red e incluye las capturas reales. Navegación superior:

Portada · **Vista general** (contact sheet de 29 viñetas, línea de tiempo, cobertura SPEC) · **Heroes** · **Escenas 01–09** (una hoja por escena) · **07-B** (variante sin IA) · **Personaje** · **Atmósfera** · **SPEC** (trazabilidad) · **Pendientes**.

Sin navegador interactivo: `export/` contiene PNG por hoja y `storyboard-v4.pdf` (A3 apaisado).

## Archivos

| Archivo | Contenido |
|---|---|
| [esquema-consolidado.md](esquema-consolidado.md) | **Etapa 01.** Verificación de continuidad, cámara, transiciones, tiempos de lectura, aplicación de SPEC, conflictos con la documentación vigente y riesgos |
| [beat-sheet.md](beat-sheet.md) | Tabla completa de escenas y viñetas P01–P29 + variante B (generada) |
| `storyboard.html` | **Etapa 02.** Storyboard visual autónomo |
| [storyboard-data.json](storyboard-data.json) | Fuente de verdad: viñetas, tiempos, frames, cámara, acción, copy, cues, SPEC, evidencia y capas visuales |
| [decision-log.md](decision-log.md) | 15 propuestas pendientes de aprobación y preguntas para la revisión |
| [qa-report.md](qa-report.md) | Controles realizados y límites |
| `export/` | `contact-sheet.png`, `hero-moments.png`, `escena-01…09.png`, `escena-07B-variante-sin-ia.png`, `personaje.png`, `atmosfera.png`, `trazabilidad-spec.png`, `storyboard-v4.pdf` |
| `assets/ev/` | Copias ligeras (JPEG 1600×1000) de las 15 capturas EV de `docs/validacion-funcional/` |
| `src/` | Código fuente (ver abajo) |

## Código fuente y regeneración

| Fuente | Función |
|---|---|
| `src/data.js` | Viñetas, escenas, SPEC, variante B y lámina atmosférica, como capas declarativas |
| `src/render.js` | Motor SVG: fondos, escritorio, ventanas en perspectiva, fractura, esquirlas, unidades semánticas, escultura 2.5D, UI real recortada, recreaciones marcadas, cursores, vectores de movimiento y cámara, foco, copy |
| `src/character.js` | Personaje editorial (siluetas A/B, poses attention / processing / result) |
| `src/app.js`, `src/styles.css`, `src/template.html` | Montaje de las hojas |
| `src/build.cjs` | Valida (contigüidad, 1350 frames, SPEC, evidencias) y genera JSON, beat sheet y HTML |
| `src/export.cjs` | PNG y PDF con el Playwright ya instalado; falla si hay red o errores |

```bash
node src/build.cjs
```

```bash
node src/export.cjs
```

No hay dependencias nuevas ni código de animación: solo composición estática de fotogramas.

## Convenciones visuales

- **Clase de cada viñeta:**
  - *UI real*: captura EV del editor oficial de AFFiNE v0.27.4.
  - *Por código*: comportamiento verificado en el código, sin captura de la app.
  - *Editorial*: metáfora.
  - *Mixto*: combinación de las anteriores.
- **Estado pendiente:** se marca con la etiqueta naranja `PENDIENTE` (A1–A5 de la validación funcional o una aprobación).
- **Flechas:** roja continua = movimiento del sujeto; azul discontinua = cámara; rectángulo azul discontinuo = encuadre de destino; esquinas azules = foco.
- **Recreaciones de UI:** van rayadas en amarillo y rotuladas ("RECREACIÓN · A1/A2 PENDIENTE"); no son la UI real.

## Estado

Esquema consolidado y storyboard listos para revisión. La escena 07 (IA) está condicionada a la captura A2; la variante B está preparada. Siguiente jornada: animatic, timing real, música y pruebas de efectos, según lo que se apruebe en [decision-log.md](decision-log.md).
