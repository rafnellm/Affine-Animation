# Limitaciones

## Lo que Claude puede hacer con esta Skill (comprobado en el entorno cloud, dic. 2026)
- Razonar y documentar como equipo de estudio: brief, tratamiento, beats, storyboard, specs, blueprints, revisiones.
- Producir bocetos, storyboards, planos de cámara y animaciones **en código** (HTML/SVG/Canvas, Remotion, Three.js) y renderizarlos a PNG/MP4.
- Inspeccionar **imágenes fijas** (fotogramas, hojas de contactos, comparaciones) y medir especificaciones, negros, congelados, cortes, saltos de luminancia y sonoridad.

## Lo que no puede o depende de terceros
| Limitación | Consecuencia | Mitigación |
|---|---|---|
| No reproduce vídeo | Judder, flicker sutil, sensación de ritmo y fluidez no se perciben directamente | Fotogramas consecutivos, `qc-scan.sh`, y **revisión humana** del MP4 antes de aprobar movimiento |
| No escucha audio | La calidad sonora, la mezcla y la emoción musical no se juzgan | Métricas (LUFS, picos, silencios) + revisión humana |
| Sin GPU en entornos cloud | Three.js por software: escenas pesadas (miles de instancias, postproceso) pueden tardar mucho | Medir con un plano de prueba antes de planificar; reducir resolución en previews |
| Sin herramientas DCC (Blender, After Effects, Cinema 4D, Toon Boom) salvo instalación | Personajes con rig complejo, simulaciones y dibujo cuadro a cuadro quedan fuera o muy limitados | Rig de marionetas SVG/Canvas para personajes simples; importar assets externos |
| Sin generación de imágenes en la Skill | El acabado ilustrativo depende de assets o de código | Style frames hechos en código o assets del equipo |
| Red restringida en algunos entornos | Capturas de webs de terceros o fuentes externas pueden estar bloqueadas | Pedir assets al equipo; usar fuentes locales |
| Subagentes | Dependen del entorno y de que el usuario lo permita | Roles en secuencia en una sola sesión |
| Licencias (Remotion, GSAP, fuentes, música, UIs de terceros) | Riesgo legal en uso comercial | Verificar antes de entregar [V] |
| La validación de esta Skill la hizo el mismo modelo que la escribió | Sesgo de autor | Repetir los escenarios en sesiones nuevas (p. ej., evals con `skill-creator`) y con revisores humanos |
| Las instrucciones se cargan una vez por sesión | Tras una compactación larga solo se conservan las primeras ~5.000 tokens | Volver a invocar `/animation-production`; las reglas críticas están al principio de `SKILL.md` |
