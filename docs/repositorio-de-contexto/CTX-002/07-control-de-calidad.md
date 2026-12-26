# Control de calidad · CTX-002

| Verificación | Resultado |
|---|---|
| Archivo de entrada | Ambas copias aportadas tienen el mismo SHA-256. El original privado conserva exactamente los bytes del adjunto. |
| Cronometría | 2.192 registros, PTS estrictamente creciente, sin convertir a CFR. PTS inicial y final contrastados con FFprobe. Cada intervalo de catálogo resuelve a índices reales. |
| Cobertura | 28 hojas de secuencia para toda la captura. Detección de diferencias por ROI para todas las parejas adyacentes. Inspección visual por muestras densas y pares contiguos en cambios seleccionados. Las 38 ventanas incluyen 36 planos de la pieza y dos tramos incidentales de captura. |
| Catálogo y conteo | 7 bloques visuales, 36 planos, 34 transiciones entre planos aceptados y 30 recursos. Algunas fichas comparten plano o tienen varias apariciones. Los cortes internos de un efecto no se suman de nuevo al conteo de uniones. |
| PNG y contact sheets | 146 PNG de evidencia a 832 × 464 sin añadir anotaciones. 36 hojas por aparición y 28 cronológicas, todas con índice y PTS. Validación de lectura de cada imagen. Las guías visuales propias están en `evidencias/diagramas/`. |
| Reproducción y permisos | Se decodificó la pista visual completa conservando orden. Sin confirmación de derechos de redistribución. Hay overlays y momentos de escritorio en la captura. Se conserva el MP4 íntegro y las imágenes de terceros en la copia privada. |
| Política de medición | Las duraciones de fichas son el delta exacto entre PTS de los extremos seleccionados. El inicio semántico y la fase de mayor transformación pueden caer entre muestras. Las fichas señalan puntos clave de lectura y no atribuyen curvas ni parámetros de autoría. |

## Limitaciones

- Los 53,565 s corresponden al archivo recibido. No se usó el máster de campaña ni se recuperaron sus fps originales.
- Se distinguen el procesamiento exhaustivo de fotogramas y la revisión visual guiada. El análisis sensorial no pretende medir aceleración o trayectoria por píxel para cada capa ni certificar la intención del editor.
- La pausa, las recomendaciones, la interacción con el reproductor y el salto al escritorio contaminan segmentos. En la oficina se clasificaron solo capas reconocibles. El PTS a cada lado de la interrupción no prueba continuidad.
- La compresión limita texturas y contornos. Easing propuesto, cámara virtual, FOV, springs, 3D, refracciones y nombres de software no se atribuyen al autor original.
- Las aplicaciones a AFFiNE conservan el estado de propuesta. El guion y el storyboard quedan fuera de alcance.

[Manifiesto SHA-256](SHA256SUMS.txt) · [Inventario de PTS](inventario-fotogramas.csv) · [Catálogo técnico](03-catalogo-motion-stock.md)
