const { open } = require('./harness.cjs');
const { chromium } = require('playwright');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const out = {};
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: Number(process.env.DSF || 1) });
  const { page } = await open({ browser, ctx });
  await page.goto('http://affine.local/index.html?init=empty&room=lab5');
  await page.waitForFunction(() => window.editor && window.doc); await W(2000);
  await page.locator('doc-title').click();
  await page.keyboard.type('Launch: Shared Inbox v2'); await page.keyboard.press('Enter');
  await page.keyboard.type('Launch tasks'); await page.keyboard.press('Enter');
  await page.keyboard.type('/table view', { delay: 40 }); await W(600); await page.keyboard.press('Enter'); await W(1500);
  // type row titles
  const titles = ['Beta feedback', 'Pricing page', 'Launch day'];
  const rows = page.locator('affine-database .affine-database-block-row, affine-database data-view-table-row');
  out.rowCount = await rows.count();
  for (let i = 0; i < Math.min(3, out.rowCount); i++) {
    const cell = rows.nth(i).locator('affine-database-cell-container, dv-table-view-cell-container').first();
    const b = await cell.boundingBox(); if (!b) continue;
    await page.mouse.dblclick(b.x + 60, b.y + b.height / 2); await W(300);
    await page.keyboard.type(titles[i]); await page.keyboard.press('Escape'); await W(300);
  }
  await page.screenshot({ path: 'T07d-table-rows.png' });
  const tv = await page.getByText('Table View').first().boundingBox();
  await page.mouse.click(tv.x + tv.width + 18, tv.y + tv.height / 2); await W(700);
  await page.getByText('Kanban View', { exact: true }).first().click(); await W(1500);
  out.dbViews = await page.evaluate(() => window.doc.getBlocksByFlavour('affine:database')[0].model.props.views.map(v => ({ mode: v.mode, name: v.name, groupBy: v.groupBy ? JSON.stringify(v.groupBy).slice(0, 120) : null })));
  out.dbColumns = await page.evaluate(() => window.doc.getBlocksByFlavour('affine:database')[0].model.props.columns.map(c => c.type + ':' + c.name + ':' + JSON.stringify(c.data?.options?.map(o => o.value) || [])));
  await page.screenshot({ path: 'T07e-kanban.png' });
  // --- collaboration: tab B attaches to the same room without init
  const B = await open({ browser, ctx }); const p2 = B.page;
  await p2.goto('http://affine.local/index.html?init=__none&room=lab5');
  await W(4000);
  out.p2HasEditor = await p2.evaluate(() => !!window.editor);
  out.p2Text = await p2.evaluate(() => (document.querySelector('affine-page-root')?.innerText || '').slice(0, 200));
  await p2.screenshot({ path: 'T08a-tabB.png' });
  if (out.p2HasEditor) {
    const t = p2.getByText('Launch tasks').first();
    if (await t.count()) { await t.click(); await p2.keyboard.press('End'); await p2.keyboard.type(' (B)'); await W(1500); }
    out.p1SeesB = await page.evaluate(() => document.querySelector('affine-page-root')?.innerText.includes('Launch tasks (B)'));
    out.remoteCursorEls = await page.evaluate(() => [...document.querySelectorAll('*')].filter(e => /remote/i.test(e.tagName) || /remote-(cursor|selection)/i.test(e.className?.toString?.() || '')).map(e => e.tagName.toLowerCase()).slice(0, 8));
    await page.screenshot({ path: 'T08b-tabA-sees-B.png' });
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
