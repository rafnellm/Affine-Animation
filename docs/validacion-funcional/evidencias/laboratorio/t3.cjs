const { open } = require('./harness.cjs');
const W = ms => new Promise(r => setTimeout(r, ms));
const findFF = () => { const seen=new Set(); let f=null; const walk=(o,d)=>{ if(!o||typeof o!=='object'||seen.has(o)||d>6||f) return; seen.add(o); if(typeof o.setFlag==='function'&&typeof o.getFlag==='function'){f=o;return;} for(const k of Object.keys(o)){try{walk(o[k],d+1)}catch(e){}} if(o instanceof Map) for(const [,v] of o) walk(v,d+1); }; walk(window.doc,0); window.__ff=f; return !!f; };
(async () => {
  const out = {};
  const { browser, ctx, page, logs } = await open();
  await page.goto('http://affine.local/index.html?init=empty&room=lab3');
  await page.waitForFunction(() => window.editor && window.doc); await W(2000);
  await page.evaluate(findFF);
  await page.evaluate(() => window.__ff.setFlag('enable_advanced_block_visibility', false));
  out.flagDefault = await page.evaluate(() => window.__ff.getFlag('enable_advanced_block_visibility'));
  await page.locator('doc-title').click();
  await page.keyboard.type('Launch: Shared Inbox v2'); await page.keyboard.press('Enter');
  await page.keyboard.type('Goal: help small support teams reply faster together.'); await page.keyboard.press('Enter');
  await page.keyboard.type('Plan: beta feedback, pricing page, launch post.');
  await W(500);
  await page.evaluate(() => window.editor.switchEditor('edgeless')); await W(2500);
  // create note with N tool
  await page.mouse.click(300, 200); await page.keyboard.press('Escape');
  await page.keyboard.press('n'); await W(300); await page.mouse.click(1250, 300); await W(800);
  await page.keyboard.type('Risks: support load on launch day'); await W(400);
  await page.keyboard.press('Escape'); await W(500);
  const notes = () => page.evaluate(() => window.doc.getBlocksByFlavour('affine:note').map(b => ({ id: b.id, mode: b.model.props.displayMode })));
  out.notesBefore = await notes();
  const newId = out.notesBefore.find(n => n.mode === 'edgeless')?.id;
  // select note (single click on it) and screenshot toolbar
  const nb = await page.locator(`[data-block-id="${newId}"]`).first().boundingBox(); out.newNoteBox = nb;
  await page.mouse.click(nb.x + 10, nb.y + nb.height - 8); await W(800);
  await page.screenshot({ path: 'T04b-note-selected-toolbar.png' });
  out.slicerVisibleDefault = await page.locator('[aria-label="Slicer"], editor-icon-button:has-text("Slicer")').count();
  out.displayBtn = await page.locator('[data-testid="display-in-page"]').count();
  out.displayBtnLabel = await page.locator('[data-testid="display-in-page"]').first().getAttribute('aria-label').catch(() => null);
  if (out.displayBtn) { await page.locator('[data-testid="display-in-page"]').first().click(); await W(800); }
  out.notesAfterToggle = await notes();
  await page.screenshot({ path: 'T04c-after-display-in-page.png' });
  await page.evaluate(() => window.editor.switchEditor('page')); await W(2000);
  out.pageText = await page.evaluate(() => document.querySelector('affine-page-root')?.innerText.slice(0, 400));
  await page.screenshot({ path: 'T04d-page-with-canvas-note.png' });
  // T06 slicer with flag on
  await page.evaluate(() => window.editor.switchEditor('edgeless')); await W(2000);
  await page.evaluate(() => window.__ff.setFlag('enable_advanced_block_visibility', true)); await W(300);
  await page.mouse.click(200, 150); await W(300);
  await page.mouse.click(nb.x + 10, nb.y + nb.height - 8); await W(800);
  out.slicerVisibleAdvanced = await page.locator('[aria-label="Slicer"]').count();
  await page.screenshot({ path: 'T06-slicer-advanced-flag.png' });
  // T05 shapes, connector, mindmap via surface API (engine operations)
  out.surface = await page.evaluate(() => {
    const s = window.doc.getBlocksByFlavour('affine:surface')[0].model;
    const notes = window.doc.getBlocksByFlavour('affine:note').map(b => b.id);
    const shape = s.addElement({ type: 'shape', shapeType: 'rect', xywh: '[900,-300,220,90]', text: undefined });
    const c1 = s.addElement({ type: 'connector', source: { id: notes[0] }, target: { id: notes[1] } });
    let mm = null, mmErr = null;
    try { mm = s.addElement({ type: 'mindmap', children: { text: 'Launch v2', children: [{ text: 'Product' }, { text: 'Marketing' }, { text: 'Demo' }, { text: 'Launch day' }] } }); } catch (e) { mmErr = String(e).slice(0, 200); }
    return { shape, c1, mm, mmErr, types: s.elementModels.map(e => e.type) };
  });
  await W(1200);
  await page.mouse.click(200, 150); await page.keyboard.press('Escape');
  await page.keyboard.press('Shift+1').catch(()=>{}); await W(400);
  await page.evaluate(() => { const g = window.editor.std?.get ? null : null; });
  await page.screenshot({ path: 'T05-canvas-elements.png' });
  // zoom to fit using the fit button (bottom-left)
  await page.mouse.click(32, 960); await W(1200);
  await page.screenshot({ path: 'T05b-canvas-fit.png' });
  console.log(JSON.stringify(out, null, 1));
  console.log('LOGS', logs.filter(l => !/ERR_FAILED|NetworkError|clipboard/.test(l)).slice(0, 6).join('\n'));
  await browser.close();
})();
