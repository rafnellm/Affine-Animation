const { open } = require('./harness.cjs');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const out = {};
  const { browser, page } = await open();
  await page.goto('http://affine.local/index.html?init=empty&room=lab6');
  await page.waitForFunction(() => window.editor && window.doc); await W(2000);
  await page.locator('doc-title').click();
  await page.keyboard.type('Launch: Shared Inbox v2'); await page.keyboard.press('Enter');
  await page.keyboard.type('Product'); await page.keyboard.press('Enter');
  await page.keyboard.type('Marketing'); await page.keyboard.press('Enter');
  await page.keyboard.type('Demo'); await page.keyboard.press('Enter');
  await page.keyboard.type('Launch day'); await W(400);
  // select the 4 paragraphs with a text selection (shift+click)
  const ps = page.locator('affine-paragraph');
  const a = await ps.nth(0).boundingBox(), d = await ps.nth(3).boundingBox();
  await page.mouse.click(a.x + 1, a.y + a.height / 2);
  await page.keyboard.down('Shift'); await page.mouse.click(d.x + 200, d.y + d.height / 2); await page.keyboard.up('Shift');
  await W(900);
  await page.screenshot({ path: 'T07f-select-blocks-toolbar.png' });
  const btn = page.locator('editor-icon-button[aria-label="Create Table"], [data-testid="e.convert-to-database"], editor-icon-button:has(svg)').filter({ hasText: '' });
  const create = page.locator('[aria-label="Create Table"]');
  out.createTableBtn = await create.count();
  if (out.createTableBtn) { await create.first().click(); await W(1500); }
  out.dbRows = await page.evaluate(() => { const db = window.doc.getBlocksByFlavour('affine:database')[0]?.model; return db ? db.children.map(c => c.props.text?.toString()) : null; });
  await page.screenshot({ path: 'T07g-blocks-to-table.png' });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
