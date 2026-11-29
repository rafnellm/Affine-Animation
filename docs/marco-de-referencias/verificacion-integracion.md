# Verificación de la integración · Lotes 01–03

El [índice maestro](00-indice-maestro.md) enlaza 11 fichas de referencia, 11 especificaciones y 8 fichas de obra. El [registro](02-registro-de-decisiones.md) conserva diez entradas de procedencia con el alcance de cada decisión. El [Lote 03](lotes/lote-03/AFFINE_Marco_Referencial_Lote_03.md) consolida los lotes 01 y 02, cuyos Markdown se conservan íntegros. Consulta también la [matriz](03-matriz-de-integracion.md) y el [registro de evidencias](registro-de-evidencias.md).

| Control | Resultado |
|---|---|
| Integridad de entrada | 58 entradas del manifiesto SHA-256 verificadas. Incluyen los 9 MOV y 4 JPEG originales. |
| Video y audio | FFmpeg completó la decodificación de los 9 MOV y los 9 MP4. La salida nula emitió avisos de marcas de tiempo DTS repetidas al escribir su salida. |
| Imágenes | Los 4 JPEG originales y 18 fotogramas se decodificaron con FFmpeg. Pillow cargó las imágenes incrustadas de los informes. |
| HTML local | Se analizaron los cuatro HTML y se verificaron sus rutas relativas. El catálogo declara nueve reproductores MP4. La prueba de reproducción en navegador quedó pendiente por falta del ejecutable de Chromium. |
| Derechos y privacidad | La copia privada conserva el catálogo, los HTML, los medios, los fotogramas y los protocolos históricos. El directorio público contiene documentación propia, metadatos y enlaces candidatos. |
| Producción | Pendiente de autorización humana y validación de UI. Los tiempos de evidencia corresponden a las grabaciones locales. |

Para revisar los medios con Claude Code, utiliza el ZIP original entregado para integración y abre `docs/marco-de-referencias/biblioteca-local.html` después de extraerlo. Conserva rutas y nombres según el [manifiesto](manifest-evidencias.json).
