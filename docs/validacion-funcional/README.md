# Validación funcional previa a la producción

Objetivo: cerrar las incertidumbres funcionales del [guion](../guion.md) para que dirección creativa pueda aprobarlo. **No modifica el guion ni toma decisiones de dirección artística, música ni narrativa.**

## Qué había que comprobar (y solo eso)

Extraído de las preguntas abiertas de [guion.md](../guion.md) y [funciones.md](../funciones.md) y de la columna "Acciones reales a verificar" de la [matriz de integración](../marco-de-referencias/03-matriz-de-integracion.md):

1. ¿El paso a Edgeless convierte el documento en tarjetas?
2. ¿El contenido es el mismo en Page y en Edgeless, en ambos sentidos?
3. ¿Qué herramientas reales hay para notas, formas y conectores?
4. ¿Cómo se construye un mapa mental, con IA y sin ella?
5. ¿Qué acción exacta de IA existe, cómo se invoca y qué exige?
6. ¿Las ramas del mapa pueden convertirse en tabla o Kanban?
7. ¿Cómo funcionan Table → Kanban y sus columnas?
8. ¿Se pueden mostrar 2–3 cursores reales escribiendo a la vez?

## Resultado en una tabla

| Pregunta | Respuesta | Estado |
|---|---|---|
| 1 | **No.** El documento entero es **una sola tarjeta**. Dividirlo requiere el Slicer manual, una función **experimental oculta por defecto** | Verificado |
| 2 | **Sí.** Mismo ID de bloque; las ediciones viajan en ambos sentidos. Las notas nuevas del lienzo entran en el documento con **"Display in Page"** | Verificado |
| 3 | Nota (N), Conector (C), Forma (S), Texto (T), Frame (F), lápiz, borrador | Verificado |
| 4 | Herramienta nativa con 5 estilos (sin IA); con IA: **"Brainstorm ideas with mind map"** | Nativa verificada · IA por código |
| 5 | Selección → **"Ask AI"** → acción → panel → **"Insert below"**; la cámara viaja al mapa. Requiere AFFiNE Cloud y prueba o plan | Parcialmente verificado |
| 6 | **No existe.** Puente real: bloques de texto → **"Create Table"** | Verificado |
| 7 | "Kanban View" crea **Status: Todo / In Progress / Done** (+ "No Status") | Verificado |
| 8 | Sí: sincronización y cursor remoto en tiempo real; en la app, con nombre. Free admite 3 miembros | Verificado (motor) · app por código |

## Entregables

| Archivo | Contenido |
|---|---|
| [matriz-validacion-funcional.md](matriz-validacion-funcional.md) | F1–F8: comportamiento real, secuencia exacta, evidencia, restricciones, diferencias con el guion, representación fiel, viabilidad Remotion/React/TS/SVG y estado. Lista mínima de capturas pendientes (A1–A5) |
| [discrepancias-guion.md](discrepancias-guion.md) | Auditoría escena por escena (conservar / ajustar / riesgo / metáfora) y recomendaciones priorizadas P1–P3 |
| [registro-evidencias.md](registro-evidencias.md) | 15 capturas (EV-01…15), 14 referencias de código (CT-01…14), entorno y pasos para reproducir |
| [evidencias/](evidencias/) | Capturas PNG (2×) y scripts y salidas del laboratorio |
| [protocolo-validacion-affine-ai.md](protocolo-validacion-affine-ai.md) | Protocolo manual para verificar AFFiNE AI en la app publicada (cierra F5, F6 y la captura A2) |

## Método y límites

- **Ejecución real** del editor oficial de AFFiNE (BlockSuite) de la versión estable **v0.27.4**, compilado en local y automatizado con Playwright. Es el mismo código de edición que usa la app, pero **sin** su chrome (cabecera, cuenta, nube, panel de IA).
- **Código fuente** de v0.27.4 para lo que el entorno no podía ejecutar (IA, selector de la cabecera, nombres en cursores, cuotas).
- **Sin acceso** a affine.pro, a la app web ni a una cuenta de AFFiNE Cloud: la IA **no se ejecutó**.
- El **ZIP con los videos de referencia no llegó a esta sesión**; se usaron las fichas y SPEC en Markdown del [marco](../marco-de-referencias/README.md).
- No se instaló ni desplegó nada fuera de un directorio temporal, ni se escribió en servicios externos.

## Siguiente paso

1. Dirección creativa decide P1 del [informe](discrepancias-guion.md#5-recomendaciones-priorizadas): el despliegue y el puente mapa → Kanban.
2. Grabar A1–A5 en la app publicada con cuentas de prueba. A2 (IA) es la única que bloquea un beat entero.
3. Con eso, el guion puede pasar a aprobación.
