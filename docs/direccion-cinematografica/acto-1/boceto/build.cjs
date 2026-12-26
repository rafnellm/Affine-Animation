/* Acto I · storyboard en boceto (sin imágenes generadas). Uso: node build.cjs [--export] */
'use strict';
const fs = require('fs'), path = require('path');
const txt = (x, y, s, size = 9, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" ${o.b ? 'font-weight="700"' : ''} ${o.mid ? 'text-anchor="middle"' : ''} fill="${o.c || '#111'}">${s}</text>`;
const mv = (x1, y1, x2, y2, l = '', c = '') => `<path d="M${x1} ${y1} ${c ? `Q${c}` : 'L'} ${x2} ${y2}" fill="none" stroke="#d62828" stroke-width="1.6" marker-end="url(#r)"/>` + (l ? txt((x1 + x2) / 2 + 3, (y1 + y2) / 2 - 4, l, 7.5, { c: '#d62828' }) : '');
const cam = (x1, y1, x2, y2, l = '', c = '') => `<path d="M${x1} ${y1} ${c ? `Q${c}` : 'L'} ${x2} ${y2}" fill="none" stroke="#1f5fd1" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#b)"/>` + (l ? txt((x1 + x2) / 2 + 3, (y1 + y2) / 2 - 4, l, 7.5, { c: '#1f5fd1' }) : '');
const dash = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#1f5fd1" stroke-dasharray="4 3"/>`;
/* luz de ventana: rayos desde la izquierda */
const sun = (op = .5) => `<g opacity="${op}" stroke="#e0a030" stroke-width="1">${[0, 1, 2].map(i => `<line x1="0" y1="${30 + i * 18}" x2="40" y2="${40 + i * 18}"/>`).join('')}</g>` + txt(4, 22, 'luz ☀', 7, { c: '#c08020' });
/* cruz de la ventana como reflejo */
const cross = (x, y, s = 1) => `<g stroke="#e0a030" stroke-width="${1.2 * s}" opacity=".8"><line x1="${x}" y1="${y - 18 * s}" x2="${x}" y2="${y + 18 * s}"/><line x1="${x - 14 * s}" y1="${y}" x2="${x + 14 * s}" y2="${y}"/></g>`;
const laptop = (x, y, w, persp = 0) => { const h = w * .62, k = w * .1; const sx = persp * w * .08; return `<path d="M${x + sx} ${y} L${x + w} ${y + persp * 4} L${x + w} ${y + h} L${x + sx} ${y + h - persp * 4} Z" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M${x + sx + 4} ${y + 4} L${x + w - 4} ${y + 4 + persp * 4} L${x + w - 4} ${y + h - 4} L${x + sx + 4} ${y + h - 4 - persp * 4} Z" fill="#fafafa" stroke="#999"/><path d="M${x + sx - k} ${y + h + 10} L${x + w + k * .6} ${y + h + 10} L${x + w} ${y + h} L${x + sx} ${y + h} Z" fill="#eee" stroke="#111" stroke-width="1.2"/>`; };
const desk = (y) => `<line x1="0" y1="${y}" x2="320" y2="${y}" stroke="#111" stroke-width="1.4"/><line x1="0" y1="${y + 10}" x2="320" y2="${y + 10}" stroke="#bbb"/>`;
const notebook = (x, y) => `<rect x="${x}" y="${y}" width="40" height="18" fill="#fff" stroke="#111" transform="skewX(-20)"/>` + `<g transform="translate(${x - 4} ${y + 3}) scale(.5)" stroke="#555" fill="none"><rect x="4" y="2" width="10" height="7"/><rect x="26" y="2" width="10" height="7"/><rect x="15" y="17" width="10" height="7"/><path d="M14 6 L26 6 M9 9 L18 17"/></g>`;
const cup = (x, y, s = 1) => `<rect x="${x}" y="${y}" width="${12 * s}" height="${14 * s}" rx="2" fill="#fff" stroke="#111"/>`;
const title = (x, y, op = 1) => `<g opacity="${op}">${txt(x, y, 'Ideas don\'t stay in one shape.', 10, { c: '#444' })}</g>`;

const V = [];
const P = (id, t, fr, draw, que, cama, tr, son, ref) => V.push({ id, t, fr, draw, que, cama, tr, son, ref });

P('1A', '0,0–1,6 s', '0–47', sun() + desk(118) + notebook(80, 104) + cup(120, 98) + laptop(160, 60, 80, 1) + cross(205, 80, .6) + `<rect x="40" y="18" width="110" height="30" fill="none" stroke="#bbb" stroke-dasharray="2 3"/>` + txt(44, 30, 'espacio para el título', 7, { c: '#999' }) + txt(70, 140, 'idea en papel', 7, { c: '#555' }) + `<path d="M85 136 L90 124" stroke="#555"/>` + cam(150, 172, 185, 150) + txt(190, 160, 'dolly in (desde 0,6 s)', 7.5, { c: '#1f5fd1' }),
  'Plano general 3/4. Mesa de roble, pared de yeso, laptop abierta. El cuaderno con el boceto de cajas y flechas es la idea en papel; la pantalla es lo más brillante.',
  '35 mm, a la altura de los ojos, algo por encima de la mesa. Quieta hasta 0,6 s; después, dolly in lento.', 'Movimiento continuo, sin corte →', 'Tono de sala, mañana lejana', 'Loop V01-B (dispositivo en la mesa); REF-012 (luz como material)');
P('1B', '1,6–3,4 s', '48–101', sun(.35) + desk(135) + cup(18, 112, 1.4) + laptop(95, 50, 130, 0) + cross(130, 75, .8) + title(85, 34) + txt(240, 48, '↑ entra con fundido', 7, { c: '#d62828' }) + cam(160, 172, 160, 150, 'dolly + arco 3/4 → frontal') + `<path d="M40 165 Q 160 185 280 165" fill="none" stroke="#1f5fd1" stroke-dasharray="3 3"/>`,
  'Plano medio frontal. Aparece el título sobre la pared, encima de la laptop. La taza se desenfoca a la izquierda.',
  'El dolly sigue y la cámara gira unos 20° hasta quedar frontal a la pantalla, alineando sus 4 vértices.', 'Sale el título; la cámara se acerca →', 'Entra un pad grave y cálido', 'Loop V01-B (alinear los 4 vértices); CTX-001 (la idea antes que la marca)');
P('1C', '3,4–4,5 s', '102–134', laptop(30, 10, 260, 0) + `<rect x="120" y="30" width="80" height="120" fill="#fff" stroke="#999"/>` + `<g stroke="#bbb" stroke-width="2"><line x1="130" y1="45" x2="160" y2="45"/><line x1="130" y1="55" x2="190" y2="55"/><line x1="130" y1="63" x2="175" y2="63"/></g>` + cross(70, 70, 1.2) + dash(20, 2, 280, 176) + cam(40, 170, 80, 140) + cam(280, 170, 240, 140) + txt(60, 176, 'push-in', 7.5, { c: '#1f5fd1' }) + txt(205, 120, 'la exposición sube', 7.5, { c: '#c08020' }) + mv(200, 160, 250, 172, 'acelera'),
  'Primer plano: la pantalla ocupa el 80 % del cuadro. Dentro, una página con pocas líneas: la misma idea, ya en digital. El reflejo de la cruz de la ventana sigue en el cristal.',
  'El empuje acelera (la velocidad del último segundo es unas 3 veces la del tramo medio). Foco en la pantalla; el mundo físico se desenfoca.', 'Atravesamos el cristal →', 'El pad abre su filtro; el aire sube', 'REF-008 (cambio de escala que primero comunica el concepto)');
P('1D', '4,5–5,0 s', '135–149', `<rect x="0" y="0" width="320" height="180" fill="#fbfaf6"/>` + `<g opacity=".35">${Array.from({ length: 20 }, (_, i) => `<line x1="${i * 16}" y1="0" x2="${i * 16}" y2="180" stroke="#ccc" stroke-width=".5"/>`).join('')}</g>` + cross(110, 90, 3) + mv(110, 90, 60, 40, '') + mv(110, 90, 200, 50, 'la cruz se vuelve líneas del espacio') + mv(110, 90, 230, 150, ''),
  'La pantalla llena todo el cuadro. Solo quedan la luz, la retícula de píxel y la cruz de luz. Es el umbral.',
  'La cámara cruza el cristal. Sin destello blanco total: la continuidad es de forma.', 'Continuo → ACTO II: la cruz de luz se separa del cristal y forma las primeras líneas del espacio digital; la retícula de píxel se convierte en el suelo', 'Inhalación ascendente, corte en seco en el frame 150', 'REF-001 (la línea como relación); motivo de continuidad propio');

/* plano cenital de la cámara */
const plan = `<svg viewBox="0 0 320 150"><defs>${'<marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#1f5fd1"/></marker>'}</defs><rect width="320" height="150" fill="#fff"/>
<rect x="60" y="20" width="200" height="30" fill="none" stroke="#111"/>${txt(64, 32, 'mesa (vista cenital)', 7)}
<rect x="170" y="24" width="40" height="18" fill="#eee" stroke="#111"/>${txt(190, 36, 'laptop', 6.5, { mid: true })}
<line x1="0" y1="8" x2="320" y2="8" stroke="#111"/>${txt(4, 6, 'pared', 6.5)}
<line x1="2" y1="20" x2="2" y2="140" stroke="#e0a030" stroke-width="3"/>${txt(8, 140, 'ventana (luz)', 7, { c: '#c08020' })}
<circle cx="110" cy="130" r="4" fill="#1f5fd1"/>${txt(84, 145, 'A · 0 s (3/4)', 7, { c: '#1f5fd1' })}
<path d="M110 130 Q 150 100 190 85" fill="none" stroke="#1f5fd1" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#b)"/>
<circle cx="190" cy="85" r="4" fill="#1f5fd1"/>${txt(196, 88, 'B · 3,4 s (frontal)', 7, { c: '#1f5fd1' })}
<path d="M190 85 L190 48" stroke="#1f5fd1" stroke-width="2.2" marker-end="url(#b)"/>${txt(196, 66, 'C · 5,0 s atraviesa la pantalla', 7, { c: '#1f5fd1' })}
${txt(200, 125, 'arco ≈ 20° · sin zoom · sin roll', 7, { c: '#555' })}</svg>`;

const defs = `<defs><marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#d62828"/></marker><marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#1f5fd1"/></marker></defs>`;
const cell = v => `<div class="c"><div class="h"><b>${v.id}</b><span>${v.t} · frames ${v.fr}</span></div><svg viewBox="0 0 320 180">${defs}<rect width="320" height="180" fill="#fff"/>${v.draw}</svg>
<p><b>Qué pasa:</b> ${v.que}</p><p><b>Cámara:</b> ${v.cama}</p><p class="tr"><b>Transición:</b> ${v.tr}</p><p class="s"><b>Sonido:</b> ${v.son} · <b>Ref.:</b> ${v.ref}</p></div>`;
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Acto I · boceto</title>
<style>body{font:13px/1.35 Arial,Helvetica,sans-serif;color:#111;background:#fff;margin:24px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:20px 0 6px;border-bottom:1px solid #111}
.g{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.c{break-inside:avoid}.c svg,.plan svg{width:100%;border:1.5px solid #111;display:block}.h{display:flex;justify-content:space-between;margin-bottom:3px}.h span,.tr,.s,.ley{color:#555}.c p{margin:4px 0 0}.plan{max-width:640px}
@media (max-width:700px){.g{grid-template-columns:1fr}}@media print{body{margin:0}@page{size:A4 landscape;margin:10mm}}</style></head><body>
<h1>Acto I · The Beginning — storyboard en boceto (0–5 s)</h1>
<p class="ley">PROPUESTA, sin aprobar. Un solo movimiento de cámara continuo, sin cortes. <span style="color:#1f5fd1">Azul discontinuo</span> = cámara · <span style="color:#d62828">rojo</span> = movimiento de elementos · <span style="color:#c08020">ámbar</span> = luz de ventana y cruz de luz (motivo de continuidad de toda la película). El título se compone en código.</p>
<div class="g">${V.map(cell).join('')}</div>
<h2>Recorrido de la cámara (vista cenital)</h2><div class="plan">${plan}</div>
</body></html>`;
const out = path.join(__dirname, 'acto-1-boceto.html');
fs.writeFileSync(out, html); console.log('OK', V.length, 'viñetas');
if (process.argv.includes('--export')) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1300, height: 900 }, deviceScaleFactor: 2 }); await p.goto('file://' + out);
  await p.screenshot({ path: path.join(__dirname, 'acto-1-boceto.png'), fullPage: true });
  await p.pdf({ path: path.join(__dirname, 'acto-1-boceto.pdf'), format: 'A4', landscape: true, printBackground: true }); await b.close(); console.log('exportado');
})();
