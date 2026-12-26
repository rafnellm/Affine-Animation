/* Storyboard del guion original (docs/guion.md) · boceto sin diseño.
 * Sigue los 7 planos del trailer de 45 s tal como están escritos.
 * Uso: node build.cjs  → storyboard-guion.html (+ PDF y PNG si hay Playwright) */
'use strict';
const fs = require('fs'), path = require('path');

/* ---------- primitivas de boceto (viewBox 320 × 180) ---------- */
const box = (x, y, w, h, label = '', o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.dash ? 'none' : o.fill || '#fff'}" stroke="#111" stroke-width="${o.bold ? 2 : 1.2}" ${o.dash ? 'stroke-dasharray="4 3"' : ''} ${o.rot ? `transform="rotate(${o.rot} ${x + w / 2} ${y + h / 2})"` : ''}/>` + (label ? `<text x="${x + 4}" y="${y + 10}" font-size="${o.fs || 8}" ${o.rot ? `transform="rotate(${o.rot} ${x + w / 2} ${y + h / 2})"` : ''}>${label}</text>` : '');
const lines = (x, y, w, n = 3, gap = 7) => Array.from({ length: n }, (_, i) => `<line x1="${x}" y1="${y + i * gap}" x2="${x + w * (i % 2 ? .7 : .95)}" y2="${y + i * gap}" stroke="#999" stroke-width="1.5"/>`).join('');
const txt = (x, y, s, size = 9, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" ${o.b ? 'font-weight="700"' : ''} ${o.mid ? 'text-anchor="middle"' : ''} fill="${o.c || '#111'}">${s}</text>`;
const mv = (x1, y1, x2, y2, label = '', c = '') => `<path d="M${x1} ${y1} ${c ? `Q${c}` : 'L'} ${x2} ${y2}" fill="none" stroke="#d62828" stroke-width="1.6" marker-end="url(#r)"/>` + (label ? txt((x1 + x2) / 2 + 3, (y1 + y2) / 2 - 4, label, 7.5, { c: '#d62828' }) : '');
const cam = (x1, y1, x2, y2, label = '', c = '') => `<path d="M${x1} ${y1} ${c ? `Q${c}` : 'L'} ${x2} ${y2}" fill="none" stroke="#1f5fd1" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#b)"/>` + (label ? txt((x1 + x2) / 2 + 3, (y1 + y2) / 2 - 4, label, 7.5, { c: '#1f5fd1' }) : '');
const cur = (x, y, name = '') => `<path d="M${x} ${y} l0 10 l3 -3 l2 5 l2 -1 l-2 -5 l4 0 z" fill="#111"/>` + (name ? txt(x + 9, y + 14, name, 7) : '');
const dots = () => { let s = ''; for (let x = 10; x < 320; x += 16) for (let y = 10; y < 180; y += 16) s += `<circle cx="${x}" cy="${y}" r=".7" fill="#bbb"/>`; return s; };
const sticky = (x, y, t, rot = 0) => { const w = Math.max(46, t.length * 5 + 14), c = x + w / 2; return box(x, y, w, 30, '', { rot, fill: '#f3f3f3' }) + `<text x="${c}" y="${y + 18}" font-size="8" text-anchor="middle" ${rot ? `transform="rotate(${rot} ${c} ${y + 15})"` : ''}>${t}</text>`; };
const copy = (s) => txt(160, 172, s, 12, { b: true, mid: true });
const page = (x, y, w, h, n = 4, title = 'Launch v2.0') => box(x, y, w, h, '') + txt(x + 8, y + 16, title, 10, { b: true }) + lines(x + 8, y + 26, w - 16, n);
const card = (x, y, w = 44, h = 26, t = '') => box(x, y, w, h, '', { bold: true }) + (t ? txt(x + w / 2, y + h / 2 + 3, t, 7, { mid: true }) : lines(x + 5, y + 8, w - 10, 2, 7));
const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}" fill="none" stroke="#111" stroke-width="1.4" marker-end="url(#k)"/>`;
const mind = (x, y, n = 4, labels = ['Product', 'Marketing', 'Demo', 'Launch day']) => box(x, y - 8, 46, 16, '', { bold: true }) + txt(x + 23, y + 3, 'Launch v2.0', 7.5, { mid: true }) + labels.slice(0, n).map((l, i) => { const ny = y - 33 + i * 22; return `<path d="M${x + 46} ${y} C ${x + 62} ${y}, ${x + 62} ${ny}, ${x + 78} ${ny}" fill="none" stroke="#111"/>` + box(x + 78, ny - 7, 50, 14, '') + txt(x + 103, ny + 3, l, 7, { mid: true }); }).join('');
const kan = (x, y, cols, cards) => cols.map((c, i) => box(x + i * 74, y, 68, 118, c, { fs: 7.5 }) + (cards[i] || []).map((t, j) => box(x + i * 74 + 5, y + 16 + j * 25, 58, 20, '') + txt(x + i * 74 + 34, y + 29 + j * 25, t, Math.min(6.5, 95 / t.length), { mid: true })).join('')).join('');

/* ---------- planos del guion ---------- */
const PL = [];
const plano = (n, t, nombre, texto, guion, nota, vi) => PL.push({ n, t, nombre, texto, guion, nota, vi });
const V = (t, draw, que, mov, tr, beat = false) => ({ t, draw, que, mov, tr, beat });

plano(1, '0–4', 'Gancho', 'Ideas don\'t stay in one shape.',
  'Notas sueltas del lanzamiento ("v2.0?", "launch date?", "demo") flotan dispersas y se atraen hacia el centro.', '', [
  V('0.0–1.5', sticky(30, 25, 'v2.0?', -8) + sticky(215, 35, 'launch date?', 6) + sticky(70, 115, 'demo', 5) + sticky(215, 110, 'pricing', -5) + mv(40, 70, 30, 85, 'flotan', '20 75') + mv(270, 80, 285, 95) + copy('Ideas don\'t stay in one shape.'),
    'Notas sueltas del lanzamiento, dispersas por el encuadre, cada una flotando a su ritmo.', 'Deriva lenta de cada nota. Cámara fija.', 'Empiezan a atraerse →', true),
  V('1.5–4.0', sticky(90, 50, 'v2.0?', -4) + sticky(180, 55, 'launch date?', 3) + sticky(115, 95, 'demo', 2) + sticky(170, 100, 'pricing', -2) + mv(20, 35, 80, 50) + mv(305, 40, 270, 50) + mv(30, 160, 100, 125) + mv(300, 160, 240, 130) + box(80, 40, 160, 100, '', { dash: true }),
    'Las notas se atraen hacia el centro y se juntan.', 'Movimiento hacia el centro con aceleración suave. Cámara fija.', 'Al tocarse, se alinean en un documento →'),
]);
plano(2, '4–11', 'Documento', 'Write.',
  'Los fragmentos forman un documento que crece solo; 2 o 3 cursores del equipo escriben a la vez.',
  'En AFFiNE nada se escribe solo: cada línea que crece debe tener su cursor visible (validación F8; captura A3).', [
  V('4.0–6.0', page(90, 20, 140, 140, 0) + sticky(105, 45, 'v2.0?') + sticky(160, 75, 'demo') + mv(150, 110, 160, 92, '') + txt(100, 175, 'las notas se vuelven las primeras líneas', 8),
    'Las notas se alinean y se convierten en las primeras líneas de un documento “Launch v2.0”.', 'Las notas encajan en el documento. Cámara fija.', 'Entran los cursores →'),
  V('6.0–9.0', page(70, 10, 180, 145, 0) + txt(80, 50, '• Product', 10) + cur(132, 43, 'Ava') + txt(80, 72, '• Marketing', 10) + txt(80, 94, '• Demo — rec', 10) + cur(150, 87, 'Leo') + txt(80, 116, '• Launch d', 10) + cur(130, 109, 'Kai') + copy('Write.'),
    '2–3 cursores del equipo escriben a la vez; el documento crece.', 'Push-in lento hacia el texto. El texto aparece detrás de cada cursor.', 'El documento queda completo →'),
  V('9.0–11.0', page(70, 15, 180, 150, 6) + cam(160, 120, 160, 90) + txt(160, 176, 'la cámara se prepara para alejarse', 8, { mid: true, c: '#1f5fd1' }),
    'El documento ya está completo y en reposo.', 'Cámara quieta un instante; empieza a retroceder al final.', 'La cámara se aleja → despliegue'),
]);
plano(3, '11–20', 'El despliegue ★', 'Then go further.',
  'La cámara se aleja y el documento se abre en la pizarra infinita. Cada bloque se vuelve tarjeta.',
  'En AFFiNE el documento pasa a Edgeless como UNA sola nota; no se divide solo en tarjetas. La división en tarjetas sería un efecto editorial y habría que rotularlo (validación F2).', [
  V('11.0–13.0', dots() + page(110, 45, 100, 85, 4) + box(70, 15, 180, 150, '', { dash: true }) + cam(110, 45, 75, 20, 'se aleja') + cam(210, 130, 245, 160),
    'El borde de la página desaparece y debajo aparece el lienzo de puntos.', 'Dolly out continuo. El documento se hace pequeño en el centro.', 'Sigue el alejamiento →', true),
  V('13.0–16.0', dots() + page(125, 60, 70, 60, 3) + box(30, 15, 260, 140, '', { dash: true }) + cam(125, 60, 40, 25) + cam(195, 120, 280, 150) + copy('Then go further.'),
    'El documento flota en una pizarra infinita.', 'El dolly out termina y la cámara se detiene.', 'El documento se abre →'),
  V('16.0–20.0', dots() + box(30, 30, 70, 50, '', { dash: true }) + txt(34, 92, 'documento', 7) + card(130, 25, 50, 28, 'Product') + card(200, 30, 50, 28, 'Marketing') + card(140, 85, 50, 28, 'Demo') + card(215, 95, 50, 28, 'Launch day') + mv(100, 45, 127, 38) + mv(100, 55, 196, 44, '', '150 70') + mv(100, 65, 137, 98) + mv(100, 75, 212, 108, '', '160 130'),
    'Cada bloque del documento sale y se vuelve una tarjeta en la pizarra.', 'Las tarjetas se separan del documento una a una (escalonado). Cámara fija.', 'Las tarjetas se conectan →'),
]);
plano(4, '20–29', 'Pizarra', 'Draw.',
  'Tarjetas conectadas, notas adhesivas, formas y conectores que se arman en tiempo real.',
  'Conector real: herramienta C, arrastre del origen al destino (captura A5). Cada elemento nuevo con su cursor.', [
  V('20.0–23.0', dots() + card(40, 30, 50, 28, 'Product') + card(40, 110, 50, 28, 'Demo') + card(140, 30, 50, 28, 'Marketing') + card(140, 110, 50, 28, 'Launch day') + sticky(240, 30, 'press kit') + `<circle cx="262" cy="125" r="18" fill="none" stroke="#111" stroke-width="1.4"/>` + cur(255, 60, 'Ava') + copy('Draw.'),
    'Aparecen notas adhesivas y formas junto a las tarjetas.', 'Cada elemento entra con un pequeño “pop” de escala. Cámara fija.', 'Se trazan los conectores →'),
  V('23.0–26.0', dots() + card(40, 30, 50, 28, 'Product') + card(40, 110, 50, 28, 'Demo') + card(140, 30, 50, 28, 'Marketing') + card(140, 110, 50, 28, 'Launch day') + sticky(240, 30, 'press kit') + `<circle cx="262" cy="125" r="18" fill="none" stroke="#111" stroke-width="1.4"/>` + link(90, 44, 138, 44) + link(65, 58, 65, 108) + `<path d="M190 124 C 215 124, 215 125, 236 125" fill="none" stroke="#d62828" stroke-width="1.6" stroke-dasharray="2 2"/>` + cur(234, 121, 'Leo'),
    'Los conectores unen tarjetas, notas y formas.', 'Cada línea nace en su origen y sigue al cursor hasta el destino.', 'Se seleccionan notas →'),
  V('26.0–29.0', dots() + card(40, 30, 50, 28, 'Product') + card(40, 110, 50, 28, 'Demo') + card(140, 30, 50, 28, 'Marketing') + card(140, 110, 50, 28, 'Launch day') + sticky(240, 30, 'press kit') + link(90, 44, 138, 44) + link(65, 58, 65, 108) + `<circle cx="262" cy="125" r="18" fill="none" stroke="#111" stroke-width="1.4"/>` + link(190, 124, 242, 124) + box(30, 20, 175, 130, '', { dash: true }) + cur(205, 150) + txt(210, 170, 'selección', 7.5),
    'Pizarra armada. Se seleccionan las notas con un marco.', 'Cámara fija. El marco de selección se arrastra en diagonal.', 'Se abre AFFiNE AI →'),
]);
plano(5, '29–35', 'IA', 'Plan.',
  'Se seleccionan las notas, AFFiNE AI → Generate mind map; el mapa "Launch v2.0" crece con 4 ramas.',
  'La acción real se llama “Ask AI → Brainstorm ideas with mind map” y requiere cuenta Cloud. Falta grabarla (A2). Si A2 falla, el mapa se construye a mano (variante B).', [
  V('29.0–31.0', box(70, 20, 180, 130, '') + txt(80, 38, '✦ AFFiNE AI', 10, { b: true }) + txt(80, 60, 'Summarize', 8) + `<rect x="76" y="68" width="168" height="16" fill="#eee" stroke="#111"/>` + txt(80, 80, 'Generate mind map', 8.5, { b: true }) + txt(80, 102, 'Generate outline', 8) + cur(225, 75),
    'Con las notas seleccionadas se abre AFFiNE AI → “Generate mind map”.', 'Primer plano del menú. Cámara fija.', 'Aparece la raíz →', true),
  V('31.0–33.0', dots() + box(70, 72, 46, 16, '', { bold: true }) + txt(93, 83, 'Launch v2.0', 7.5, { mid: true }) + `<path d="M116 80 C 130 80, 130 47, 146 47" fill="none" stroke="#d62828" stroke-width="1.4" stroke-dasharray="3 2"/>` + mv(118, 80, 145, 80, 'brotan'),
    'Aparece la raíz “Launch v2.0” y empiezan a brotar las ramas.', 'Las ramas crecen desde la raíz. Cámara fija.', 'Terminan de crecer las 4 ramas →'),
  V('33.0–35.0', dots() + mind(70, 80) + copy('Plan.'),
    'El mapa queda completo con 4 ramas: Product, Marketing, Demo y Launch day.', 'Micro push-in. Pausa para leer.', 'Las ramas se vuelven tabla →'),
]);
plano(6, '35–40', 'Kanban', 'Ship.',
  'Las ramas se vuelven tabla, la vista pasa a Kanban y las tarjetas van a Done hasta "Launch day · Dec 12".',
  'No hay transformación real de mapa a tabla: “Create Table” convierte bloques seleccionados del documento. El paso mapa → tabla sería un corte editorial. El arrastre a Done es manual (A4).', [
  V('35.0–36.5', mind(20, 80) + mv(150, 80, 180, 80) + box(185, 30, 120, 100, 'Tabla') + ['Product', 'Marketing', 'Demo', 'Launch day'].map((t, i) => `<line x1="185" y1="${55 + i * 18}" x2="305" y2="${55 + i * 18}" stroke="#111"/>` + txt(192, 67 + i * 18, t, 7.5)).join(''),
    'Las ramas del mapa se reordenan como filas de una tabla.', 'Las ramas se alinean en vertical y se convierten en filas.', 'Cambio de vista →', true),
  V('36.5–38.0', txt(15, 22, 'Table View  →  Kanban View', 10, { b: true }) + kan(15, 32, ['Todo', 'In Progress', 'Done'], [['Product', 'Marketing', 'Demo', 'Launch day']]),
    'La tabla pasa a vista Kanban: Todo / In Progress / Done.', 'Corte o deslizamiento a las columnas.', 'Las tarjetas avanzan →'),
  V('38.0–40.0', kan(15, 20, ['Todo', 'In Progress', 'Done'], [[], ['Demo'], ['Product', 'Marketing', 'Launch day · Dec 12']]) + mv(50, 70, 168, 95, '', '110 20') + cur(222, 96) + box(166, 83, 64, 26, '', { dash: true }) + copy('Ship.'),
    'Las tarjetas van a “Done”, la última “Launch day · Dec 12”.', 'Arrastre de tarjetas hacia Done con el cursor. Cámara fija.', 'Zoom out →'),
]);
plano(7, '40–45', 'Cierre', 'One space for every shape of an idea.',
  'Zoom out hasta ver todo el espacio. Logo, URL y etiqueta open source.', 'Logo oficial pendiente de conseguir. Aviso “Concepto no oficial” según producción.', [
  V('40.0–42.0', dots() + box(120, 70, 30, 24, '') + card(160, 60, 26, 14, '') + card(160, 92, 26, 14, '') + `<g transform="translate(195 80) scale(.45)">${mind(0, 0)}</g>` + `<g transform="translate(60 60) scale(.25)">${kan(0, 0, ['', '', ''], [])}</g>` + box(55, 50, 210, 70, '', { dash: true }) + cam(160, 85, 300, 165) + txt(250, 140, 'zoom out', 7.5, { c: '#1f5fd1' }),
    'Se ve todo el espacio: documento, pizarra, mapa y Kanban juntos.', 'Zoom out amplio y lento.', 'Fundido al logo →', true),
  V('42.0–45.0', box(110, 30, 100, 40, '') + txt(160, 57, 'AFFiNE', 18, { b: true, mid: true }) + txt(160, 92, 'One space for every shape of an idea.', 11, { b: true, mid: true }) + txt(160, 112, 'affine.pro · open source', 9, { mid: true }) + txt(160, 165, 'Concepto no oficial. Sin afiliación con AFFiNE.', 7, { mid: true, c: '#777' }),
    'Logo, URL, etiqueta open source y mensaje final.', 'Cámara fija. Pausa hasta el final.', 'Fin.'),
]);

/* ---------- HTML ---------- */
const defs = `<defs><marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#d62828"/></marker><marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#1f5fd1"/></marker><marker id="k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#111"/></marker></defs>`;
let k = 0;
const cell = (p, v) => `<div class="c"><div class="h"><b>${p.n}.${p.vi.indexOf(v) + 1}</b> <span>${v.beat ? '♪ golpe · ' : ''}${v.t} s</span></div><svg viewBox="0 0 320 180">${defs}<rect width="320" height="180" fill="#fff"/>${v.draw}</svg>
<p><b>Qué pasa:</b> ${v.que}</p><p><b>Movimiento:</b> ${v.mov}</p><p class="tr"><b>Transición:</b> ${v.tr}</p></div>`;
const timeline = `<div class="tl">${PL.map(p => { const [a, b] = p.t.split('–').map(Number); return `<div style="flex:${b - a}"><b>${p.n}</b> ${p.nombre}<br><span>${p.t} s</span></div>`; }).join('')}</div>`;
const body = PL.map(p => `<h2>${p.n} · ${p.nombre} <span>${p.t} s · “${p.texto}”</span></h2><p class="gu"><b>Guion:</b> ${p.guion}</p>${p.nota ? `<p class="nv"><b>Nota de validación:</b> ${p.nota}</p>` : ''}<div class="g">${p.vi.map(v => cell(p, v)).join('')}</div>`).join('');
const total = PL.reduce((s, p) => s + p.vi.length, 0);
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Storyboard del guion</title>
<style>body{font:13px/1.35 Arial,Helvetica,sans-serif;color:#111;background:#fff;margin:24px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:24px 0 4px;border-bottom:1px solid #111;padding-bottom:3px;break-after:avoid}h2 span{font-weight:400;color:#555}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}.c{break-inside:avoid}.c svg{width:100%;border:1.5px solid #111;display:block}.h{display:flex;justify-content:space-between;margin-bottom:3px}.h span{color:#555}
.c p{margin:4px 0 0}.tr{color:#555}.ley{color:#555;margin:0 0 8px}.gu{margin:4px 0}.nv{margin:2px 0;color:#7a4b00;font-size:12px}
.tl{display:flex;border:1.5px solid #111;margin:10px 0}.tl div{padding:4px 6px;border-right:1px solid #111;font-size:11px;overflow:hidden}.tl div:last-child{border-right:0}.tl span{color:#555}
@media (max-width:700px){.g{grid-template-columns:1fr}.tl{flex-wrap:wrap}}@media print{body{margin:0}@page{size:A4 landscape;margin:10mm}}</style></head><body>
<h1>AFFiNE · Storyboard del guion (45 s, 16:9)</h1>
<p class="ley">Basado tal cual en <b>docs/guion.md</b>: 7 planos, ${total} viñetas. Boceto sin diseño. <span style="color:#d62828">Flecha roja</span> = algo se mueve · <span style="color:#1f5fd1">flecha azul discontinua</span> = la cámara se mueve · caja discontinua = encuadre, selección o posición anterior · ♪ = golpe de música (0, 11, 29, 35 y 40 s).<br>
Las <span style="color:#7a4b00">notas de validación</span> señalan dónde AFFiNE real se comporta distinto de lo escrito. El guion no se ha modificado.</p>
${timeline}${body}</body></html>`;
const out = path.join(__dirname, 'storyboard-guion.html');
fs.writeFileSync(out, html);
console.log('OK', PL.length, 'planos,', total, 'viñetas');

/* ---------- exportación opcional ---------- */
if (process.argv.includes('--export')) (async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });
  await pg.goto('file://' + out);
  await pg.screenshot({ path: path.join(__dirname, 'storyboard-guion.png'), fullPage: true });
  await pg.pdf({ path: path.join(__dirname, 'storyboard-guion.pdf'), format: 'A4', landscape: true, printBackground: true });
  await b.close(); console.log('PNG y PDF exportados');
})();
