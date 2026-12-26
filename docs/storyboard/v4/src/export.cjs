/* Exporta vistas estáticas del storyboard con el Playwright ya instalado (sin dependencias nuevas).
 * Uso: node src/export.cjs  → export/*.png y export/storyboard-v4.pdf
 * Falla si la página hace peticiones de red o lanza errores. */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'export');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  const problems = [];
  pg.on('pageerror', e => problems.push('pageerror: ' + e));
  pg.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  pg.on('request', r => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:')) problems.push('red: ' + u); });
  await pg.goto('file://' + path.join(ROOT, 'storyboard.html'));
  await pg.waitForFunction(() => window.AFF_READY === true, null, { timeout: 30000 });
  await pg.addStyleTag({ content: 'header.top{display:none!important}' });
  const shots = [['#overview', 'contact-sheet'], ['#heroes', 'hero-moments'], ['#variant-b', 'escena-07B-variante-sin-ia'], ['#character', 'personaje'], ['#atmosphere', 'atmosfera'], ['#trace', 'trazabilidad-spec']];
  const scenes = await pg.$$eval('section[id^="scene-"]', els => els.map(e => e.id));
  scenes.forEach(id => shots.push(['#' + id, 'escena-' + id.slice(6)]));
  for (const [sel, name] of shots) { const el = await pg.$(sel); await el.screenshot({ path: path.join(OUT, name + '.png') }); }
  const pdf = await b.newPage({ viewport: { width: 1600, height: 1000 } });
  await pdf.goto('file://' + path.join(ROOT, 'storyboard.html'));
  await pdf.waitForFunction(() => window.AFF_READY === true, null, { timeout: 30000 });
  await pdf.pdf({ path: path.join(OUT, 'storyboard-v4.pdf'), format: 'A3', landscape: true, printBackground: true, margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' } });
  await b.close();
  const files = fs.readdirSync(OUT).sort();
  console.log(files.map(f => `${f}  ${(fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0)} KB`).join('\n'));
  if (problems.length) { console.error('PROBLEMAS:\n' + problems.join('\n')); process.exit(1); }
  console.log('OK · sin errores ni peticiones de red');
})();
