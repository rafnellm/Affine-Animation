const { open } = require('./harness.cjs');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const out = {};
  const { browser, page } = await open();
  await page.goto('http://affine.local/index.html?init=empty&room=lab7');
  await page.waitForFunction(() => window.editor && window.doc); await W(2000);
  await page.locator('doc-title').click();
  await page.keyboard.type('Launch: Shared Inbox v2'); await page.keyboard.press('Enter');
  for (const t of ['Product', 'Marketing', 'Launch day']) { await page.keyboard.type(t); await page.keyboard.press('Enter'); }
  await page.keyboard.press('Backspace');
  const ps = page.locator('affine-paragraph'); const a = await ps.nth(0).boundingBox(), d = await ps.nth(2).boundingBox();
  await page.mouse.click(a.x + 1, a.y + a.height / 2); await page.keyboard.down('Shift'); await page.mouse.click(d.x + 150, d.y + d.height / 2); await page.keyboard.up('Shift'); await W(700);
  await page.locator('[aria-label="Create Table"]').first().click(); await W(1200);
  const tv = await page.getByText('Table View').first().boundingBox();
  await page.mouse.click(tv.x + tv.width + 18, tv.y + tv.height / 2); await W(600);
  await page.getByText('Kanban View', { exact: true }).first().click(); await W(1500);
  // drag "Launch day" card to Done column
  const card = page.locator('affine-data-view-kanban-card, [class*="kanban-card"]').filter({ hasText: 'Launch day' }).first();
  const cb = await card.boundingBox(); const done = await page.getByText('Done', { exact: true }).first().boundingBox();
  out.cardFound = !!cb; out.doneFound = !!done;
  if (cb && done) {
    await page.mouse.move(cb.x + 40, cb.y + 20); await page.mouse.down(); await W(150);
    for (let i = 1; i <= 15; i++) { await page.mouse.move(cb.x + 40 + (done.x + 20 - cb.x - 40) * i / 15, cb.y + 20 + (done.y + 60 - cb.y - 20) * i / 15); await W(30); }
    await page.mouse.up(); await W(1200);
  }
  out.statusCells = await page.evaluate(() => { const db = window.doc.getBlocksByFlavour('affine:database')[0].model; const col = db.props.columns.find(c => c.type === 'select'); const opts = Object.fromEntries((col?.data?.options || []).map(o => [o.id, o.value])); return db.children.map(r => r.props.text.toString() + ' -> ' + (opts[db.props.cells[r.id]?.[col.id]?.value] ?? '—')); });
  await page.screenshot({ path: 'T07h-kanban-drag-done.png' });
  // native mind map tool in Edgeless toolbar
  await page.evaluate(() => window.editor.switchEditor('edgeless')); await W(2000);
  const tb = page.locator('edgeless-toolbar-widget, edgeless-toolbar').first();
  out.toolbarTools = await page.evaluate(() => [...document.querySelectorAll('edgeless-toolbar-widget [data-testid], edgeless-toolbar-widget [aria-label]')].map(e => e.getAttribute('data-testid') || e.getAttribute('aria-label')).filter(Boolean).slice(0, 30));
  const mm = page.locator('[data-testid*="mindmap"], [aria-label*="Mind"], edgeless-mindmap-tool-button').first();
  out.mindmapTool = await mm.count();
  if (out.mindmapTool) { await mm.click(); await W(900); }
  await page.screenshot({ path: 'T05c-mindmap-tool.png' });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
