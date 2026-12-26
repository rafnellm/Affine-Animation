# Fase 03 · Storyboard (v3: bocetos con cámara y efectos)

**Fecha:** 26-dic-2026. **Estado:** v3 para revisar.

> **Decisión del equipo (26-dic):** el storyboard se hace **en bocetos**. Las imágenes generadas cuestan tiempo y a veces salen mal, y el objetivo del storyboard es ver **cómo funciona todo: efectos y cámaras**. Por eso:
> - el v2 de alta fidelidad ([v2-alta-fidelidad/](v2-alta-fidelidad/)) queda solo como referencia de atmósfera;
> - el [brief para Gemini](brief-gemini.md) queda descartado;
> - el acabado visual llega en los styleframes (fase 04).
>
> **v3:** cada boceto lleva una capa de cámara (marco inicial discontinuo, marco final amarillo, flechas de movimiento) y etiquetas con los efectos de cada plano.
**Se basa en:**
- [narrativa-v5.md](../../direccion-cinematografica/fase-02/narrativa-v5.md): apertura congelada, funciones base, CTA y frase aprobados.
- [ritmo-y-estructura.md](../../direccion-cinematografica/fase-02/ritmo-y-estructura.md) (aprobado).
- [direccion-visual.md](../../direccion-cinematografica/fase-02/direccion-visual.md).

**Hojas:** [hoja-1.png](hoja-1.png) (P01–P10, 0–20,5 s) · [hoja-2.png](hoja-2.png) (P11–P19, 20,5–60 s) · datos en [planos.json](planos.json).
Son bocetos hechos con código (`node build.cjs <ruta-fuentes-affine>`). Muestran composición, cámara, tiempos y sonido; **no el estilo final**. Las pantallas marcadas "UI real" se recrearán fielmente a partir de capturas (D44).

## Planos

| Plano | Tiempo | Bloque | Qué pasa |
|---|---|---|---|
| P01 | 0–0,5 s | 1 Letras | Negro; solo parpadea un cursor |
| P02 | 0,5–3 s | 1 Letras | *Ideas don't come in one shape.*: una palabra por golpe, cada una con su estilo |
| P03 | 3–5 s | 2 Pantallas | Notion, Miro, Linear y Slack (reales) caen en las esquinas, una por golpe |
| P04 | 5–8 s | 3 Agentes | Doc, Draw, Task y Chat aparecen en su app |
| P05 | 8–10 s | 4 Caos | Fecha en Notion ≠ fecha en Linear: destello rojo |
| P06 | 10–12 s | 4 Caos | Draw mueve una nota; Task la copia a mano ×4 |
| P07 | 12–14 s | 4 Caos | Slack: *"Which one is the latest?"* |
| P08 | 14–16 s | 4 Caos | Todo se solapa y los cursores chocan: pico y corte a silencio |
| P09 | 16–19 s | 5 Vértigo | Dolly-in con el FOV abriéndose; todo se aleja; silencio |
| P10 | 19–20,5 s | 6 Onda | La retícula real se levanta en relieve desde el centro (una sola vez) |
| P11 | 20,5–22 s | 6 Onda | Se asienta el lienzo claro y vivo; los agentes aterrizan |
| P12 | 22–27 s | 7 Funciones | *Write it.* / *Draw it.*: el mismo documento como página y como pizarra |
| P13 | 27–32 s | 7 Funciones | *Ask AI.*: el mapa mental brota solo |
| P14 | 32–37 s | 7 Funciones | *Plan it.*: tabla → Kanban, la tarjeta llega a Done |
| P15 | 37–42 s | 7 Funciones | *Always the latest.*: documento sincronizado en vivo |
| P16 | 42–47 s | 7 Funciones | *Together.*: los cuatro agentes en el mismo documento |
| P17 | 47–52 s | 7 Funciones | *Open source. Local-first. Yours.* |
| P18 | 52–57 s | 8 Cierre | Las estelas de los agentes dibujan el símbolo de AFFiNE; golpe final |
| P19 | 57–60 s | 8 Cierre | *One space for every shape of an idea.* Silencio y fundido |

## Propuestas nuevas en esta versión (por aprobar)

- **P15, frase *"Always the latest."*:** responde literalmente a *"Which one is the latest?"* de P07. Así el problema y la solución riman.
- **P05–P07:** contenido concreto del caos (fecha desincronizada, tarea copiada, pregunta en Slack). Desarrolla el bloque 4 sin cambiar lo aprobado.

## Pendiente

- Capturas: las 4 apps (para P03–P08), la IA con Cloud (P13) y los documentos sincronizados (P15).
- Verificar la redacción de P17 en la web oficial.
- Prueba de render de la onda (P10–P11), con autorización.
