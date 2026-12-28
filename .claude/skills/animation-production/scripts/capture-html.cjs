// Captura determinista por fotograma de una página HTML/SVG/Canvas/Three.js y, opcionalmente, la codifica.
// Contrato: la página expone `window.seek(frame)` (puede devolver una Promise) y NO usa requestAnimationFrame ni Date.now
// para el tiempo de la animación: el tiempo lo decide el fotograma. Así el render es reproducible.
// Uso: node capture-html.cjs <pagina.html> <carpeta_salida> --frames 90 --fps 30 --w 1920 --h 1080 [--from 0] [--scale 1] [--mp4 salida.mp4] [--only 0,45,89]
const path = require('path'), fs = require('fs'), {execFileSync} = require('child_process');
const {chromium} = require('playwright');
const a = process.argv.slice(2); const opt = k => { const i = a.indexOf('--' + k); return i > -1 ? a[i + 1] : undefined; };
const [page, outDir] = a; if (!page || !outDir) { console.error('uso: capture-html.cjs <pagina.html> <salida> --frames N ...'); process.exit(2); }
const N = +(opt('frames') || 1), FPS = +(opt('fps') || 30), W = +(opt('w') || 1920), H = +(opt('h') || 1080), FROM = +(opt('from') || 0), SC = +(opt('scale') || 1);
const ONLY = opt('only') ? opt('only').split(',').map(Number) : null;
fs.mkdirSync(outDir, {recursive: true});
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: W, height: H}, deviceScaleFactor: SC});
  await p.goto('file://' + path.resolve(page)); await p.evaluate(() => document.fonts && document.fonts.ready);
  if (!(await p.evaluate(() => typeof window.seek === 'function'))) { console.error('La página no expone window.seek(frame)'); process.exit(3); }
  const list = ONLY || Array.from({length: N}, (_, i) => FROM + i);
  for (const f of list) {
    await p.evaluate(fr => window.seek(fr), f);
    // fullPage:false a propósito: fullPage con deviceScaleFactor 2 puede bloquear Chromium en este entorno.
    await p.screenshot({path: path.join(outDir, `f${String(f).padStart(5, '0')}.png`), timeout: 120000});
  }
  await b.close(); console.log(`capturados ${list.length} fotogramas en ${outDir}`);
  const mp4 = opt('mp4');
  if (mp4 && !ONLY) { execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-start_number', String(FROM), '-i', path.join(outDir, 'f%05d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', mp4]); console.log('vídeo:', mp4); }
})().catch(e => { console.error(e); process.exit(1); });
