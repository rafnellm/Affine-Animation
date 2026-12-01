/* Storyboard simple (boceto) · AFFiNE V4 — sin diseño: cajas, líneas y flechas.
 * Genera storyboard-simple.html (estático, sin JavaScript). Uso: node build-simple.cjs */
'use strict';
const fs = require('fs'), path = require('path');

/* ---------- primitivas de boceto (viewBox 320 × 180) ---------- */
const S = [];
const box = (x, y, w, h, label = '', o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.dash ? 'none' : '#fff'}" stroke="#111" stroke-width="${o.bold ? 2 : 1.2}" ${o.dash ? 'stroke-dasharray="4 3"' : ''}/>` + (label ? `<text x="${x + 4}" y="${y + 10}" font-size="8">${label}</text>` : '');
const lines = (x, y, w, n = 3, gap = 7) => Array.from({ length: n }, (_, i) => `<line x1="${x}" y1="${y + i * gap}" x2="${x + w * (i % 2 ? .7 : .95)}" y2="${y + i * gap}" stroke="#999" stroke-width="1.5"/>`).join('');
const txt = (x, y, s, size = 9, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" ${o.b ? 'font-weight="700"' : ''} ${o.mid ? 'text-anchor="middle"' : ''} fill="${o.c || '#111'}">${s}</text>`;
const mv = (x1, y1, x2, y2, label = '', c = '') => `<path d="M${x1} ${y1} ${c ? `Q${c}` : 'L'} ${x2} ${y2}" fill="none" stroke="#d62828" stroke-width="1.6" marker-end="url(#r)"/>` + (label ? txt((x1 + x2) / 2 + 3, (y1 + y2) / 2 - 4, label, 7.5, { c: '#d62828' }) : '');
const cam = (x1, y1, x2, y2, label = '', c = '') => `<path d="M${x1} ${y1} ${c ? `Q${c}` : 'L'} ${x2} ${y2}" fill="none" stroke="#1f5fd1" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#b)"/>` + (label ? txt((x1 + x2) / 2 + 3, (y1 + y2) / 2 - 4, label, 7.5, { c: '#1f5fd1' }) : '');
const cur = (x, y, name = '') => `<path d="M${x} ${y} l0 10 l3 -3 l2 5 l2 -1 l-2 -5 l4 0 z" fill="#111"/>` + (name ? txt(x + 9, y + 14, name, 7) : '');
const crack = (x, y) => `<path d="M${x - 6} ${y - 6} l4 4 l-3 2 l5 3 M${x + 6} ${y - 5} l-4 4 l3 2" stroke="#111" fill="none" stroke-width="1"/>`;
const shards = (x, y, dx, dy) => [0, 1, 2].map(i => `<path d="M${x + dx * (i + 1) * 8 + i * 3} ${y + dy * (i + 1) * 8} l4 -2 l-1 5 z" fill="none" stroke="#111"/>`).join('');
const dots = () => { let s = ''; for (let x = 10; x < 320; x += 16) for (let y = 10; y < 180; y += 16) s += `<circle cx="${x}" cy="${y}" r=".7" fill="#bbb"/>`; return s; };
const sq = (x, y, s = 6) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" fill="#111"/>`;
const mind = (x, y, n = 4, labels = ['Product', 'Marketing', 'Demo', 'Launch day']) => box(x, y - 7, 40, 14, '') + txt(x + 20, y + 3, 'Launch v2.0', 7, { mid: true }) + labels.slice(0, n).map((l, i) => { const ny = y - 30 + i * 20; return `<path d="M${x + 40} ${y} C ${x + 55} ${y}, ${x + 55} ${ny}, ${x + 70} ${ny}" fill="none" stroke="#111"/>` + box(x + 70, ny - 6, 44, 12, '') + txt(x + 92, ny + 3, l, 6.5, { mid: true }); }).join('');
const face = (x, y, mood = '') => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#111" stroke-width="1.4"/>` + (mood === 'think' ? `<line x1="${x - 4}" y1="${y - 1}" x2="${x - 1}" y2="${y - 1}" stroke="#111"/><line x1="${x + 1}" y1="${y - 1}" x2="${x + 4}" y2="${y - 1}" stroke="#111"/>` : `<circle cx="${x - 3}" cy="${y - 1}" r="1.2" fill="#111"/><circle cx="${x + 3}" cy="${y - 1}" r="1.2" fill="#111"/>`);
const page = (x, y, w, h, title = 'Launch v2.0') => box(x, y, w, h, '') + txt(x + 8, y + 16, title, 10, { b: true }) + lines(x + 8, y + 26, w - 16, 4);
const sw = (x, y, on) => box(x, y, 26, 11, '') + txt(x + 13, y + 8, 'Page', 6.5, { mid: true }) + `<rect x="${x + 27}" y="${y}" width="36" height="11" fill="${on ? '#e8e8e8' : '#fff'}" stroke="#111"/>` + txt(x + 45, y + 8, 'Edgeless', 6.5, { mid: true });

const P = (id, t, scene, draw, que, mov, tr) => S.push({ id, t, scene, draw, que, mov, tr });

/* ---------- 01 · The Noise ---------- */
P('P01', '0.0–1.0', '01 The Noise', box(110, 25, 100, 62, '') + lines(120, 40, 80, 3) + `<rect x="155" y="87" width="10" height="20" fill="#111"/><line x1="0" y1="120" x2="320" y2="112" stroke="#111"/>` + cam(60, 160, 120, 95, 'dolly in'),
  'Escritorio real. En la pantalla, el proyecto Launch v2.0 repartido en tres ventanas.', 'La cámara avanza hacia la pantalla.', 'Entramos a través de la pantalla →');
P('P02', '1.0–2.2', '01 The Noise', box(30, 45, 80, 60, 'Pizarra') + box(210, 50, 80, 60, 'Tareas') + box(115, 35, 90, 80, 'Doc', { bold: true }) + lines(123, 55, 70, 4) + mv(5, 75, 28, 75) + mv(318, 80, 292, 80) + mv(160, 175, 160, 118),
  'Tres ventanas de la misma idea (documento, pizarra, tareas). El documento es el ancla.', 'Las ventanas entran una a una. Leve paralaje.', 'Aparecen los cursores →');
P('P03', '2.2–4.0', '01 The Noise', box(30, 45, 80, 60, 'Pizarra') + box(210, 50, 80, 60, 'Tareas') + box(115, 35, 90, 80, 'Doc', { bold: true }) + mv(150, 95, 75, 80, '', '110 60') + cur(72, 76, 'Ava') + mv(80, 70, 240, 70, '', '160 40') + cur(240, 66, 'Leo') + mv(240, 100, 175, 150, '', '230 140') + cur(172, 146, 'Kai') + txt(185, 160, '✕', 10) + txt(10, 172, '“Your ideas move.” (opcional)', 8),
  'Tres cursores mueven el mismo dato de una ventana a otra. Uno se pierde por el camino.', 'Cursores en ping-pong, desordenados. Cámara fija.', 'Las ventanas se separan →');

/* ---------- 02 · Breaking Boundaries ---------- */
P('P04', '4.0–5.0', '02 Breaking Boundaries', box(25, 55, 80, 60, 'Pizarra') + box(215, 55, 80, 60, 'Tareas') + box(115, 40, 90, 80, 'Doc', { bold: true }) + mv(60, 130, 100, 118, 'se atraen') + mv(260, 130, 220, 118, 'se atraen'),
  'Las ventanas empiezan a atraerse hacia el documento.', 'Ventanas hacia el centro. Cámara fija; el ancla no se mueve.', 'Corte en el primer choque →');
P('P05', '5.0–6.5', '02 Breaking Boundaries', box(45, 55, 70, 60, 'Pizarra') + box(205, 55, 70, 60, 'Tareas') + box(115, 40, 90, 80, 'Doc', { bold: true }) + crack(115, 44) + crack(205, 44) + crack(115, 116) + crack(205, 116) + shards(115, 40, -1, -1) + shards(205, 40, 1, -1) + shards(205, 120, 1, 1) + txt(160, 170, '1 · 2 · 3 choques — solo se rompen las esquinas', 8, { mid: true }),
  'HERO 1 · Las ventanas chocan: se rompen solo los bordes, como vidrio. El texto queda intacto.', '3 golpes seguidos; trozos que salen del cuadro.', 'Los bordes quedan unidos →');
P('P06', '6.5–8.0', '02 Breaking Boundaries', box(40, 30, 240, 120, '', { dash: true }) + [[70, 50], [250, 50], [70, 130], [250, 130], [160, 140]].map(([x, y]) => sq(x, y) + mv(x, y, 160 + (x - 160) * .25, 85 + (y - 85) * .25)).join('') + box(145, 75, 30, 20, '') + txt(10, 172, '“Break the boundaries.” (opcional)', 8),
  'Todo pasa a un solo espacio. Los datos (cuadrados) viajan al centro y forman un núcleo.', 'Los datos convergen al centro. La cámara se aleja un poco.', 'El núcleo toma volumen →');

/* ---------- 03 · Enter AFFiNE ---------- */
P('P07', '8.0–9.2', '03 Enter AFFiNE', `<path d="M110 80 L190 60 L240 80 L160 100 Z M110 80 L110 88 L160 108 L160 100 M160 108 L240 88 L240 80" fill="#fff" stroke="#111" stroke-width="1.4"/>` + box(60, 55, 18, 14) + box(255, 50, 18, 14) + box(70, 110, 14, 18) + box(250, 110, 18, 12) + cam(60, 160, 120, 150, 'arco', '90 175'),
  'La idea organizada como una escultura simple: una losa (el documento) y bloques alrededor.', 'Pequeño giro de cámara alrededor de la escultura.', 'La losa se pone de frente → match cut');
P('P08', '9.2–10.0', '03 Enter AFFiNE', page(95, 20, 130, 140) + box(90, 15, 140, 150, '', { dash: true }) + txt(160, 175, 'la forma de la losa = el documento en AFFiNE', 8, { mid: true }),
  'La losa coincide con el documento real en Page de AFFiNE.', 'Plano frontal. Cámara fija.', 'Ya estamos dentro de AFFiNE →');

/* ---------- 04 · Write ---------- */
P('P09', '10.0–11.4', '04 Write', page(70, 15, 180, 150) + cur(185, 22, 'Ava'),
  'Documento real “Launch v2.0” en Page. Ava empieza a escribir.', 'Cámara fija.', 'Nos acercamos a lo que se escribe →');
P('P10', '11.4–13.5', '04 Write', box(40, 20, 240, 140, '') + txt(55, 45, '• Product', 10) + txt(55, 65, '• Marketing', 10) + cur(110, 58, 'Ava') + txt(55, 85, '• Demo', 10) + txt(55, 105, '• Launch d', 10) + cur(110, 98, 'Leo') + mv(140, 115, 200, 115, 'el texto sale detrás del cursor'),
  'Ava y Leo escriben a la vez: Product, Marketing, Demo, Launch day.', 'Acercamiento a la escritura. El texto aparece detrás de cada cursor.', 'Cursor hacia el selector de modo →');
P('P11', '13.5–15.0', '04 Write', page(60, 30, 170, 140) + sw(240, 8) + mv(200, 110, 255, 22, 'cursor', '250 80') + cur(255, 18),
  'El texto ya está. El cursor va al botón Page / Edgeless.', 'La cámara sube un poco para ver la parte de arriba.', 'Clic →');

/* ---------- 05 · The Infinite Unfold ---------- */
P('P12', '15.0–16.5', '05 The Infinite Unfold', `<g transform="translate(70 60) scale(2.8)">${sw(0, 0, true)}</g>` + cur(205, 82) + txt(160, 150, 'clic en Edgeless (o Alt+S)', 9, { mid: true }),
  'Clic en “Edgeless”.', 'Primer plano del botón.', 'El documento se transforma →');
P('P13', '16.5–19.0', '05 The Infinite Unfold', dots() + box(20, 20, 120, 110, '', { dash: true }) + txt(25, 140, 'antes (Page)', 8) + box(170, 55, 110, 80, '', { bold: true }) + lines(180, 70, 90, 4) + mv(140, 75, 168, 90, 'el mismo documento'),
  'HERO 2 · El MISMO documento pasa a ser UNA tarjeta en el lienzo. No se divide.', 'La página se encoge y se coloca sobre el lienzo de puntos.', 'La cámara empieza a alejarse →');
P('P14', '19.0–22.0', '05 The Infinite Unfold', dots() + box(140, 75, 40, 30, '', { bold: true }) + lines(145, 83, 30, 3, 6) + box(100, 50, 120, 80, '', { dash: true }) + box(30, 15, 260, 150, '', { dash: true }) + cam(140, 75, 60, 30, 'se aleja') + cam(180, 105, 260, 150),
  'Aparece el lienzo infinito alrededor del documento.', 'La cámara se aleja despacio (dolly out).', 'Pausa para leer →');
P('P15', '22.0–24.0', '05 The Infinite Unfold', dots() + box(120, 55, 80, 60, '', { bold: true }) + lines(128, 68, 64, 4) + box(80, 150, 160, 18, 'herramientas') + cur(150, 150) + txt(10, 25, '“Think beyond the page.”', 12, { b: true }),
  'Pausa: el documento como tarjeta y las herramientas abajo.', 'Cámara fija. El cursor va a la herramienta Nota.', 'Clic en Nota →');

/* ---------- 06 · Connect ---------- */
P('P16', '24.0–25.5', '06 Connect', dots() + box(40, 50, 100, 75, '', { bold: true }) + lines(48, 64, 84, 4) + box(190, 60, 90, 40, 'Nota nueva') + cur(240, 90) + mv(150, 80, 186, 80),
  'Aparece una nota nueva al lado del documento.', 'La cámara se mueve un poco hacia la nota.', 'Herramienta conector →');
P('P17', '25.5–27.0', '06 Connect', dots() + box(40, 50, 100, 75, '', { bold: true }) + lines(48, 64, 84, 4) + box(190, 60, 90, 40, 'Nota nueva') + `<path d="M140 90 C 165 90, 165 80, 188 80" fill="none" stroke="#111" stroke-width="1.6" marker-end="url(#k)"/>` + cur(186, 76, 'Leo') + txt(140, 120, 'la línea nace en el documento y llega a la nota', 7.5),
  'Se conecta el documento con la nota.', 'Plano cercano siguiendo la línea; después, plano general.', 'Pausa en el resultado →');
P('P18', '27.0–28.0', '06 Connect', dots() + box(40, 50, 100, 75, '') + lines(48, 64, 84, 4) + box(190, 60, 90, 40, 'Launch channels', { bold: true }) + `<path d="M140 90 C 165 90, 165 80, 188 80" fill="none" stroke="#111" marker-end="url(#k)"/>` + box(184, 54, 102, 52, '', { dash: true }),
  'Relación lista. La atención va a la nota que usará la IA.', 'Cámara fija; ligero acercamiento a la nota.', 'Seleccionar la nota →');

/* ---------- 07 · Intelligence ---------- */
P('P19', '28.0–29.3', '07 Intelligence', dots() + box(90, 50, 140, 60, 'Launch channels', { bold: true }) + box(86, 46, 148, 68, '', { dash: true }) + face(270, 140) + txt(250, 165, 'personaje', 7),
  'Se selecciona la nota. Aparece el personaje de IA (pequeño, atento).', 'Acercamiento a la nota.', 'Abrir “Ask AI” →');
P('P20', '29.3–30.8', '07 Intelligence', box(80, 25, 160, 120, '') + txt(90, 42, '✦ Ask AI', 10, { b: true }) + txt(90, 62, 'Summarize', 8) + txt(90, 80, 'Generate outline', 8) + `<rect x="86" y="88" width="148" height="16" fill="#eee" stroke="#111"/>` + txt(90, 100, 'Brainstorm ideas with mind map', 8, { b: true }) + txt(90, 120, 'Generate presentation', 8) + cur(215, 96) + face(275, 140),
  '“Ask AI” → “Brainstorm ideas with mind map”.', 'Primer plano del menú.', 'Espera →');
P('P21', '30.8–32.0', '07 Intelligence', box(70, 25, 180, 120, 'Panel de IA') + txt(160, 85, '· · ·', 16, { mid: true }) + face(280, 140, 'think') + txt(255, 165, 'pensando', 7),
  'La IA trabaja. El personaje “piensa”.', 'Cámara fija. Espera corta.', 'Aparece la vista previa →');
P('P22', '32.0–33.0', '07 Intelligence', box(20, 25, 160, 120, 'Vista previa') + `<g transform="translate(35 85) scale(.75)">${mind(0, 0)}</g>` + `<rect x="30" y="125" width="54" height="14" fill="#ddd" stroke="#111"/>` + txt(57, 135, 'Insert below', 7, { mid: true }) + cur(60, 130) + box(200, 40, 100, 80, '', { dash: true }) + cam(182, 80, 198, 80, 'cámara →'),
  'Clic en “Insert below”: el mapa se coloca en el lienzo.', 'La cámara viaja hacia el mapa (lo hace AFFiNE solo).', 'Vemos crecer el mapa →');
P('P23', '33.0–36.0', '07 Intelligence', dots() + box(15, 70, 60, 30, 'Launch channels') + mind(110, 85) + face(290, 150) + txt(160, 172, '“Make connections.”', 11, { b: true, mid: true }),
  'HERO 3 · El mapa mental crece: raíz → ramas. Pausa para leer.', 'Primero la raíz y luego cada rama, una a una. Cámara casi fija.', 'Match cut de “Launch day” →');

/* ---------- 08 · Execute ---------- */
P('P24', '36.0–37.0', '08 Execute', box(20, 60, 70, 20, '') + txt(55, 73, 'Launch day', 8, { mid: true }) + mv(95, 70, 170, 70, 'match cut') + box(175, 25, 125, 120, 'Page') + txt(185, 55, 'Product', 8) + txt(185, 70, 'Marketing', 8) + txt(185, 85, 'Demo', 8) + txt(185, 100, 'Launch day', 8, { b: true }),
  'De la palabra del mapa al mismo texto en el documento (corte editorial).', 'Corte en la misma posición de la palabra.', 'Seleccionar el texto →');
P('P25', '37.0–38.5', '08 Execute', box(15, 30, 120, 110, 'Antes') + ['Product', 'Marketing', 'Demo', 'Launch day'].map((t, i) => `<rect x="25" y="${50 + i * 18}" width="60" height="12" fill="#ddd"/>` + txt(27, 59 + i * 18, t, 7.5)).join('') + txt(70, 152, '[Create Table]', 8, { mid: true }) + mv(140, 85, 175, 85) + box(180, 30, 125, 110, 'Después') + ['Product', 'Marketing', 'Demo', 'Launch day'].map((t, i) => `<line x1="185" y1="${55 + i * 18}" x2="300" y2="${55 + i * 18}" stroke="#111"/>` + txt(190, 67 + i * 18, t, 7.5)).join(''),
  'Se seleccionan los párrafos → “Create Table” → cada línea es una fila.', 'Acercamiento al botón y vuelta para ver la tabla.', '“+” → Kanban →');
P('P26', '38.5–40.0', '08 Execute', txt(15, 25, 'Table View  +  →  Kanban View', 10, { b: true }) + ['No Status', 'Todo', 'In Progress', 'Done'].map((c, i) => box(15 + i * 76, 40, 70, 120, c) + (i === 0 ? [0, 1, 2].map(j => box(20, 55 + j * 32, 60, 26, '')).join('') : '')).join(''),
  '“+” → “Kanban View”. Se crean las columnas Todo / In Progress / Done.', 'Primer plano del menú; corte al tablero.', 'Pausa →');
P('P27', '40.0–41.0', '08 Execute', ['No Status', 'Todo', 'In Progress', 'Done'].map((c, i) => box(15 + i * 76, 20, 70, 120, c)).join('') + [0, 1, 2].map(j => box(20, 35 + j * 32, 60, 26, '')).join('') + txt(160, 165, '“Turn ideas into action.”', 11, { b: true, mid: true }),
  'Pausa en el tablero. Las tarjetas no se mueven solas.', 'Cámara fija.', 'Nos alejamos →');

/* ---------- 09 · The Flow ---------- */
P('P28', '41.0–42.0', '09 The Flow', dots() + box(110, 70, 40, 30, '', { bold: true }) + box(170, 72, 30, 14, '') + `<path d="M150 85 L168 80" stroke="#111"/>` + `<g transform="translate(205 85) scale(.5)">${mind(0, 0)}</g>` + box(95, 50, 175, 70, '', { dash: true }) + cam(160, 85, 300, 165, 'se aleja'),
  'Vista de todo: documento, nota y mapa en el mismo espacio.', 'La cámara se aleja hasta verlo todo.', 'Fundido al cierre →');
P('P29', '42.0–45.0', '09 The Flow', box(110, 45, 100, 40, '') + txt(160, 72, 'AFFiNE', 18, { b: true, mid: true }) + txt(160, 115, 'One space for every shape of an idea.', 11, { b: true, mid: true }) + txt(160, 165, 'Unofficial concept. Not affiliated with AFFiNE.', 7, { mid: true, c: '#777' }),
  'Logo y mensaje final.', 'Cámara fija. Pausa larga.', 'Fin.');

/* ---------- HTML ---------- */
const defs = `<defs><marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#d62828"/></marker><marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#1f5fd1"/></marker><marker id="k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#111"/></marker></defs>`;
const cell = p => `<div class="c"><div class="h"><b>${p.id}</b> <span>${p.t} s</span></div><svg viewBox="0 0 320 180">${defs}<rect width="320" height="180" fill="#fff"/>${p.draw}</svg>
<p><b>Qué pasa:</b> ${p.que}</p><p><b>Movimiento:</b> ${p.mov}</p><p class="tr"><b>Transición:</b> ${p.tr}</p></div>`;
const scenes = [...new Set(S.map(p => p.scene))];
const body = scenes.map(sc => `<h2>${sc}</h2><div class="g">${S.filter(p => p.scene === sc).map(cell).join('')}</div>`).join('');
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AFFiNE · Storyboard simple</title>
<style>body{font:13px/1.35 Arial,Helvetica,sans-serif;color:#111;background:#fff;margin:24px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 8px;border-bottom:1px solid #111;padding-bottom:3px;break-after:avoid}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.c{break-inside:avoid}.c svg{width:100%;border:1.5px solid #111;display:block}.h{display:flex;justify-content:space-between;margin-bottom:3px}.h span{color:#555}
.c p{margin:4px 0 0}.tr{color:#555}.ley{color:#555;margin:0 0 6px}@media print{body{margin:0}@page{size:A4 landscape;margin:10mm}}</style></head><body>
<h1>AFFiNE · Storyboard simple (45 s)</h1>
<p class="ley">Boceto sin diseño: cada viñeta explica qué pasa, cómo se mueve y cómo pasa a la siguiente. <span style="color:#d62828">Flecha roja</span> = algo se mueve · <span style="color:#1f5fd1">flecha azul discontinua</span> = la cámara se mueve · caja discontinua = encuadre o posición anterior.<br>
Escena 07: si la IA no se valida (captura A2 pendiente), el mismo mapa se construye a mano con la herramienta nativa, sin personaje.</p>
${body}</body></html>`;
fs.writeFileSync(path.join(__dirname, 'storyboard-simple.html'), html);
console.log('OK', S.length, 'viñetas');
