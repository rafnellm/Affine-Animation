const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const DIST = process.env.DIST;
const types = { '.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.wasm':'application/wasm','.json':'application/json','.woff2':'font/woff2','.ttf':'font/ttf' };
async function open(opts = {}) {
  const browser = opts.browser || await chromium.launch();
  const ctx = opts.ctx || await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: Number(process.env.DSF || 1) });
  await ctx.route('**/*', async route => {
    const u = new URL(route.request().url());
    if (u.hostname !== 'affine.local') return route.abort();
    let p = decodeURIComponent(u.pathname); if (p === '/' ) p = '/index.html';
    const f = path.join(DIST, p);
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: '' });
    route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': types[path.extname(f)] || 'application/octet-stream' } });
  });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', m => { if (m.type() === 'error') logs.push(m.text().slice(0, 200)); });
  page.on('pageerror', e => logs.push('PAGEERROR ' + String(e).slice(0, 200)));
  return { browser, ctx, page, logs };
}
module.exports = { open };
