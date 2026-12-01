/* Compila el storyboard: valida datos, escribe storyboard-data.json, beat-sheet.md y storyboard.html (autónomo). */
'use strict';
const fs = require('fs'), path = require('path');
const SRC = __dirname, OUT = path.join(__dirname, '..');
const D = require('./data.js');
const errors = [], warns = [];
const fr = t => Math.round(t * D.FPS);

// tiempos y frames
D.PANELS.forEach(p => { p.f0 = fr(p.t0); p.f1 = fr(p.t1); p.frames = p.f1 - p.f0; });
D.VARB.forEach(p => { p.f0 = fr(p.t0); p.f1 = fr(p.t1); p.frames = p.f1 - p.f0; });
// validaciones de continuidad
const ids = D.PANELS.map(p => p.id);
ids.forEach((id, i) => { if (id !== 'P' + String(i + 1).padStart(2, '0')) errors.push(`ID fuera de secuencia: ${id}`); });
if (D.PANELS.length !== 29) errors.push(`Se esperaban 29 viñetas, hay ${D.PANELS.length}`);
if (D.PANELS[0].f0 !== 0) errors.push('La primera viñeta no empieza en el frame 0');
D.PANELS.forEach((p, i) => {
  if (p.f1 <= p.f0) errors.push(`${p.id}: duración no positiva`);
  const n = D.PANELS[i + 1]; if (n && n.f0 !== p.f1) errors.push(`${p.id}→${n.id}: ${n.f0 > p.f1 ? 'hueco' : 'solape'} de ${Math.abs(n.f0 - p.f1)} frames`);
  const sc = D.SCENES.find(s => s.id === p.scene); if (!sc) errors.push(`${p.id}: escena inexistente`);
  else if (p.t0 < sc.t0 || p.t1 > sc.t1) errors.push(`${p.id}: fuera de los límites de la escena ${sc.id}`);
  if (!(p.specs || []).length) errors.push(`${p.id}: sin SPEC`);
  (p.specs || []).forEach(s => { if (!D.SPECS[s]) errors.push(`${p.id}: SPEC desconocida ${s}`); });
  ['shot', 'camera', 'action', 'copy', 'sound', 'cls'].forEach(k => { if (!p[k]) errors.push(`${p.id}: falta ${k}`); });
  if (!p.layers || !p.layers.length) errors.push(`${p.id}: sin capas visuales`);
  if (p.copy && /"([^"]+)"/.test(p.copy)) { const w = p.copy.match(/"([^"]+)"/)[1].trim().split(/\s+/).length; if (w > 5) warns.push(`${p.id}: copy de ${w} palabras (> 5, regla de estrategia.md)`); }
});
const last = D.PANELS[D.PANELS.length - 1]; if (last.f1 !== 1350) errors.push(`Duración total ${last.f1} frames ≠ 1350`);
D.SCENES.forEach((s, i) => { const n = D.SCENES[i + 1]; if (n && n.t0 !== s.t1) errors.push(`Escenas ${s.id}/${n.id} no contiguas`); });
Object.keys(D.SPECS).forEach(s => { if (!D.PANELS.some(p => (p.specs || []).includes(s))) errors.push(`SPEC-${s} sin aplicación en P01–P29`); });
D.SCENES.forEach(s => [...s.specs.main, ...s.specs.support].forEach(id => { if (!D.PANELS.some(p => p.scene === s.id && p.specs.includes(id))) warns.push(`Escena ${s.id}: SPEC-${id} declarada en V4 pero sin viñeta que la aplique`); }));
// Variante B dentro de 28–36 s y contigua
D.VARB.forEach((p, i) => { const n = D.VARB[i + 1]; if (n && n.f0 !== p.f1) errors.push(`Variante B ${p.id}→${n.id} no contigua`); });
if (D.VARB[0].f0 !== 840 || D.VARB[D.VARB.length - 1].f1 !== 1080) errors.push('Variante B no cubre exactamente 840–1080');
// evidencias referenciadas existen
const evDir = path.join(OUT, 'assets', 'ev');
const usedEV = new Set(); const walk = ls => (ls || []).forEach(L => { if (L.t === 'ui') usedEV.add(L.ev); if (L.screenLayers) walk(L.screenLayers); });
[...D.PANELS, ...D.VARB, ...D.ATMOS].forEach(p => { walk(p.layers); (p.states || []).forEach(s => walk(s.layers)); });
usedEV.add('EV-06'); // lámina del personaje
usedEV.forEach(e => { if (!fs.existsSync(path.join(evDir, e + '.jpg'))) errors.push(`Falta asset ${e}`); });

if (errors.length) { console.error('ERRORES:\n - ' + errors.join('\n - ')); process.exit(1); }

// storyboard-data.json (fuente de verdad, sin imágenes)
const data = { meta: { title: 'AFFiNE · From Noise to Flow — Storyboard V4', version: '4.0-storyboard', date: '2026-12-01', fps: D.FPS, duration_s: 45, frames: 1350, aspect: '16:9', status: 'Storyboard estático para revisión. No animatic, no aprobación final.', evidenceSource: 'docs/validacion-funcional/ (editor oficial AFFiNE v0.27.4, laboratorio)' },
  SPECS: D.SPECS, SCENES: D.SCENES, PANELS: D.PANELS, VARB: D.VARB, ATMOS: D.ATMOS, NAMES: D.NAMES };
fs.writeFileSync(path.join(OUT, 'storyboard-data.json'), JSON.stringify(data, null, 1));

// beat-sheet.md generado (tabla) — el texto de consolidación vive en esquema-consolidado.md
const tc = s => s.toFixed(1);
let md = `# Beat sheet · Storyboard V4 (generado desde storyboard-data.json)\n\n> Archivo generado por \`node src/build.cjs\`. No editar a mano: modificar \`src/data.js\` y recompilar. Análisis y decisiones: [esquema-consolidado.md](esquema-consolidado.md) · [decision-log.md](decision-log.md).\n\n45 s · 1350 frames · 30 fps propuestos · 16:9. Intervalos [inicio, fin). Clase: **real** (captura EV) · **codigo** (verificado en código, sin captura de app) · **editorial** (metáfora) · **mixto**.\n\n## Escenas\n\n| Escena | Tiempo (s) | Frames | Intención | SPEC protagonistas / apoyo |\n|---|---|---|---|---|\n`;
D.SCENES.forEach(s => { md += `| ${s.id} ${s.name} | ${s.t0}–${s.t1} | ${fr(s.t0)}–${fr(s.t1) - 1} | ${s.intent} | ${s.specs.main.join(', ')} / ${s.specs.support.join(', ') || '—'} |\n`; });
md += `\n## Viñetas P01–P29\n\n| ID | Esc. | Tiempo (s) | Frames | Dur. | Objetivo | Plano | Cámara | Acción | Transición | Copy | Sonido (cue) | SPEC | Clase | Evidencia | Pendiente |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
const cell = x => String(x || '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
D.PANELS.forEach(p => { md += `| ${p.id}${p.hero ? ' ★' : ''} | ${p.scene} | ${tc(p.t0)}–${tc(p.t1)} | ${p.f0}–${p.f1 - 1} | ${(p.t1 - p.t0).toFixed(1)} s | ${cell(p.title)} | ${cell(p.shot)} | ${cell(p.camera)} | ${cell(p.action)} | ${cell(p.transition)} | ${cell(p.copy)} | ${cell(p.sound)} | ${p.specs.join(', ')} | ${p.cls} | ${cell((p.evidence || []).join(', '))} | ${cell((p.pending || []).join('; '))} |\n`; });
md += `\n★ = hero moment (Fusión P05–P07 · Despliegue Edgeless P13–P14 · Mapa mental P23).\n\n## Variante B · Intelligence sin IA (28–36 s)\n\n| ID | Tiempo (s) | Frames | Objetivo | Acción | SPEC | Clase | Evidencia |\n|---|---|---|---|---|---|---|---|\n`;
D.VARB.forEach(p => { md += `| ${p.id} | ${tc(p.t0)}–${tc(p.t1)} | ${p.f0}–${p.f1 - 1} | ${cell(p.title)} | ${cell(p.action)} | ${p.specs.join(', ')} | ${p.cls} | ${cell(p.evidence.join(', '))} |\n`; });
md += `\n## Validación automática\n\n- Viñetas: ${D.PANELS.length} · total ${last.f1} frames · huecos/solapes: 0 · SPEC sin aplicar: 0.\n${warns.length ? warns.map(w => `- Aviso: ${w}`).join('\n') : '- Sin avisos.'}\n`;
fs.writeFileSync(path.join(OUT, 'beat-sheet.md'), md);

// HTML autónomo
const imgs = {}; usedEV.forEach(e => { imgs[e] = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(evDir, e + '.jpg')).toString('base64'); });
const safe = s => s.replace(/<\/(script)/gi, '<\\/$1');
let html = fs.readFileSync(path.join(SRC, 'template.html'), 'utf8');
const put = (k, v) => { html = html.split(k).join(v); };
put('/*@@CSS@@*/', fs.readFileSync(path.join(SRC, 'styles.css'), 'utf8'));
put('/*@@DATA@@*/', safe(JSON.stringify(data)));
put('/*@@IMGS@@*/', JSON.stringify(imgs));
put('/*@@RENDER@@*/', safe(fs.readFileSync(path.join(SRC, 'render.js'), 'utf8')));
put('/*@@CHARACTER@@*/', safe(fs.readFileSync(path.join(SRC, 'character.js'), 'utf8')));
put('/*@@APP@@*/', safe(fs.readFileSync(path.join(SRC, 'app.js'), 'utf8')));
fs.writeFileSync(path.join(OUT, 'storyboard.html'), html);
console.log(`OK · ${D.PANELS.length} viñetas · ${last.f1} frames · ${usedEV.size} capturas EV · html ${(html.length / 1024).toFixed(0)} KB`);
warns.forEach(w => console.log('AVISO:', w));
