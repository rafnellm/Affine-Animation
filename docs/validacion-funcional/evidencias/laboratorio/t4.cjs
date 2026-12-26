const { open } = require('./harness.cjs');
const { chromium } = require('playwright');
const W = ms => new Promise(r => setTimeout(r, ms));
const findFF = () => { const seen=new Set(); let f=null; const walk=(o,d)=>{ if(!o||typeof o!=='object'||seen.has(o)||d>6||f) return; seen.add(o); if(typeof o.setFlag==='function'&&typeof o.getFlag==='function'){f=o;return;} for(const k of Object.keys(o)){try{walk(o[k],d+1)}catch(e){}} if(o instanceof Map) for(const [,v] of o) walk(v,d+1); }; walk(window.doc,0); window.__ff=f; return !!f; };
(async () => {
  const out = {};
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: Number(process.env.DSF || 1) });
  const A = await open({ browser, ctx }); const page = A.page;
  await page.goto('http://affine.local/index.html?init=empty&room=lab4');
  await page.waitForFunction(() => window.editor && window.doc); await W(2000);
  await page.evaluate(findFF); await page.evaluate(() => window.__ff.setFlag('enable_advanced_block_visibility', false));
  await page.locator('doc-title').click();
  await page.keyboard.type('Launch: Shared Inbox v2'); await page.keyboard.press('Enter');
  await page.keyboard.type('Goal: help small support teams reply faster together.');
  await W(400);
  // ---- T04b display in page (default flag)
  await page.evaluate(() => window.editor.switchEditor('edgeless')); await W(2200);
  await page.mouse.click(300, 200); await page.keyboard.press('Escape');
  await page.keyboard.press('n'); await W(300); await page.mouse.click(700, 250); await W(800);
  await page.keyboard.type('Risks: support load on launch day'); await W(300);
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await W(300);
  await page.mouse.click(200, 800); await W(300);
  const nid = await page.evaluate(() => window.doc.getBlocksByFlavour('affine:note').find(b => b.model.props.displayMode === 'edgeless').id);
  const nb = await page.locator(`affine-edgeless-note[data-block-id="${nid}"]`).boundingBox();
  await page.mouse.click(nb.x + nb.width / 2, nb.y + nb.height - 6); await W(900);
  out.displayBtn = await page.locator('[data-testid="display-in-page"]').count();
  out.displayLabel = out.displayBtn ? await page.locator('[data-testid="display-in-page"]').first().getAttribute('aria-label') : null;
  await page.screenshot({ path: 'T04b-display-in-page-button.png' });
  if (out.displayBtn) { await page.locator('[data-testid="display-in-page"]').first().click(); await W(800); }
  out.modeAfterClick = await page.evaluate(id => window.doc.getBlock(id).model.props.displayMode, nid);
  await page.screenshot({ path: 'T04c-after-click.png' });
  await page.evaluate(() => window.editor.switchEditor('page')); await W(1800);
  out.pageTextAfter = await page.evaluate(() => document.querySelector('affine-page-root')?.innerText.slice(0, 300));
  await page.screenshot({ path: 'T04d-page-includes-canvas-note.png' });
  // ---- T07 database Table -> Kanban (UI: slash + view bar "+")
  await page.locator('affine-page-root').click({ position: { x: 400, y: 40 } }).catch(()=>{});
  await page.keyboard.press('Control+End'); await page.keyboard.press('Enter');
  await page.keyboard.type('/kanban', { delay: 40 }); await W(700);
  await page.screenshot({ path: 'T07a-slash-kanban.png' });
  out.slashItems = await page.evaluate(() => [...document.querySelectorAll('affine-slash-menu .slash-menu-item, affine-slash-menu icon-button')].map(e => e.innerText.trim()).filter(Boolean).slice(0, 12));
  await page.keyboard.press('Escape');
  for (let i = 0; i < 7; i++) await page.keyboard.press('Backspace');
  await page.keyboard.type('/table view', { delay: 40 }); await W(600); await page.keyboard.press('Enter'); await W(1500);
  const plus = page.locator('affine-database .database-view-bar [class*="add"], affine-database data-view-header-views-add, affine-database .dv-icon-20').first();
  // open add-view: find element right of "Table View"
  const tv = await page.getByText('Table View').first().boundingBox();
  await page.mouse.click(tv.x + tv.width + 18, tv.y + tv.height / 2); await W(800);
  await page.screenshot({ path: 'T07b-add-view-menu.png' });
  const kb = page.getByText('Kanban', { exact: true }).first();
  out.kanbanOption = await kb.count();
  if (out.kanbanOption) { await kb.click(); await W(1500); }
  out.dbViews = await page.evaluate(() => { const db = window.doc.getBlocksByFlavour('affine:database')[0]?.model; return db ? db.props.views.map(v => v.mode + ':' + v.name) : null; });
  out.dbColumns = await page.evaluate(() => { const db = window.doc.getBlocksByFlavour('affine:database')[0]?.model; return db ? db.props.columns.map(c => c.type + ':' + c.name) : null; });
  await page.screenshot({ path: 'T07c-kanban-view.png' });
  // ---- T08 collaboration: second tab same room
  const B = await open({ browser, ctx }); const p2 = B.page;
  await p2.goto('http://affine.local/index.html?init=empty&room=lab4'); await p2.waitForFunction(() => window.editor && window.doc); await W(2500);
  out.p2SeesText = await p2.evaluate(() => document.querySelector('affine-page-root')?.innerText.includes('Goal: help small support'));
  await p2.locator('affine-paragraph').first().click(); await p2.keyboard.press('End'); await p2.keyboard.type(' [typed in tab B]'); await W(1500);
  out.p1SeesTabB = await page.evaluate(() => document.querySelector('affine-page-root')?.innerText.includes('[typed in tab B]'));
  out.remoteSelectionEls = await page.evaluate(() => document.querySelectorAll('[class*="remote"], affine-doc-remote-selection-widget, doc-remote-selection').length);
  await page.screenshot({ path: 'T08-tabA-after-remote-edit.png' });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
