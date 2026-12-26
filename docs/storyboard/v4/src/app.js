/* Monta el storyboard a partir de window.AFF_DATA (inyectado por build.cjs). Sin red ni dependencias. */
(function () {
  'use strict';
  const D = window.AFF_DATA, R = window.AFF_RENDER, esc = R.esc;
  const $ = s => document.querySelector(s);
  const CLS = { real: 'UI REAL', codigo: 'POR CÓDIGO', editorial: 'EDITORIAL', mixto: 'MIXTO' };
  const scol = id => `var(--s${id})`;
  const tc = s => { const m = Math.floor(s / 60), r = (s - m * 60); return `${String(m).padStart(2, '0')}:${r.toFixed(1).padStart(4, '0')}`; };
  const specTag = (id, main) => `<span class="tag spec ${main ? 'main' : ''}" title="${esc(D.SPECS[id].name)} · ${esc(D.SPECS[id].ref)}">SPEC-${id}</span>`;

  function panelHTML(p, opts = {}) {
    const sc = D.SCENES.find(s => s.id === p.scene) || { specs: { main: [] } };
    const tags = [`<span class="tag ${p.cls}">${CLS[p.cls]}</span>`];
    if (p.hero) tags.push(`<span class="tag hero">HERO · ${esc(p.hero)}</span>`);
    (p.pending || []).forEach(x => tags.push(`<span class="tag pend">PENDIENTE · ${esc(x)}</span>`));
    const specs = (p.specs || []).map(id => specTag(id, sc.specs.main.includes(id))).join('');
    const specNotes = p.specNotes ? Object.entries(p.specNotes).map(([k, v]) => `<b>${k}</b> ${esc(v)}`).join(' · ') : '';
    const states = p.states ? `<div class="states" style="--n:${p.states.length}">${p.states.map(s => `<figure>${R.frame(s.layers, { alt: s.label })}<figcaption>${esc(s.label)}</figcaption></figure>`).join('')}</div>` : '';
    return `<article class="panel" id="${p.id}">
      <div class="fr"><div class="hdr"><span class="id">${p.id}</span><span class="tc">${tc(p.t0)} → ${tc(p.t1)} · f ${p.f0}–${p.f1 - 1} · ${(p.t1 - p.t0).toFixed(1)} s</span></div>
        ${R.frame(p.layers, { alt: p.title }).replace('<svg ', '<svg class="main" ')}${states}</div>
      <div class="notes"><p class="t">${esc(p.title)}</p><div>${tags.join('')}</div>
        <dl>
          <dt>Plano</dt><dd>${esc(p.shot)}</dd>
          <dt>Cámara</dt><dd>${esc(p.camera)}</dd>
          <dt>Acción</dt><dd>${esc(p.action)}</dd>
          ${p.transition ? `<dt>Transición</dt><dd>${esc(p.transition)}</dd>` : ''}
          <dt>Copy</dt><dd>${esc(p.copy || '—')}</dd>
          <dt>Sonido</dt><dd>${esc(p.sound || '—')}</dd>
          <dt>SPEC</dt><dd>${specs}${specNotes ? `<div style="font-size:12px;color:var(--ink2);margin-top:4px">${specNotes}</div>` : ''}</dd>
          <dt>Evidencia</dt><dd>${(p.evidence || []).length ? p.evidence.join(' · ') : '— (editorial)'}</dd>
        </dl>
        ${p.notes ? `<div class="warn">${esc(p.notes)}</div>` : ''}
      </div></article>`;
  }

  function overview() {
    const total = 45;
    const bar = D.SCENES.map(s => `<div style="flex:${s.t1 - s.t0};background:${scol(s.id)}" title="${esc(s.name)}">${s.id} ${esc(s.name)}</div>`).join('');
    const ticks = Array.from({ length: 10 }, (_, i) => `<span>${i * 5}s</span>`).join('');
    const ptl = D.PANELS.map(p => `<span class="${p.hero ? 'hero' : ''}" style="left:${p.t0 / total * 100}%;width:${(p.t1 - p.t0) / total * 100}%">${p.id.slice(1)}</span>`).join('');
    const thumbs = D.PANELS.map(p => `<a class="thumb" href="#${p.id}" style="--c:${scol(p.scene)}">${R.frame(p.layers, { alt: p.title })}${p.hero ? '<span class="tag hero hb">HERO</span>' : ''}
      <div class="cap"><b>${p.id}</b> · ${tc(p.t0)} · ${(p.t1 - p.t0).toFixed(1)} s<br>${esc(p.title)}<br><span class="tag ${p.cls}" style="font-size:10px">${CLS[p.cls]}</span>${(p.pending || []).length ? '<span class="tag pend" style="font-size:10px">PEND.</span>' : ''}</div></a>`).join('');
    const ids = Object.keys(D.SPECS);
    const rows = D.PANELS.map(p => {
      const sc = D.SCENES.find(s => s.id === p.scene);
      return `<tr><td><a href="#${p.id}">${p.id}</a> <span style="color:var(--mute)">${sc.id}</span></td>${ids.map(id => (p.specs || []).includes(id) ? `<td class="dot ${sc.specs.main.includes(id) ? 'm' : 's'}">●</td>` : '<td></td>').join('')}</tr>`;
    }).join('');
    const totals = ids.map(id => D.PANELS.filter(p => (p.specs || []).includes(id)).length);
    return `<section class="sheet" id="overview"><h2>Vista general · 45 s · 1350 frames (30 fps propuestos)</h2>
      <p class="sub">Contact sheet de las 29 viñetas (P01–P29). Clic en una miniatura para ir a su hoja. Tiempos = hipótesis de montaje para el animatic.</p>
      <div class="timeline">${bar}</div><div class="ticks">${ticks}<span>45s</span></div>
      <div class="ptl">${ptl}</div>
      <div class="contact">${thumbs}</div>
      <h3 style="margin:22px 0 8px">Cobertura SPEC por viñeta (● negro = SPEC protagonista de la escena · ● azul = apoyo)</h3>
      <table class="matrix"><tr><th>Viñeta</th>${ids.map(id => `<th title="${esc(D.SPECS[id].name)}">${id}</th>`).join('')}</tr>${rows}
      <tr><th>Total</th>${totals.map(n => `<th>${n}</th>`).join('')}</tr></table></section>`;
  }

  function heroes() {
    const pick = ['P05', 'P13', 'P23'].map(id => D.PANELS.find(p => p.id === id));
    return `<section class="sheet" id="heroes"><h2>Tres hero moments</h2><p class="sub">Fusión (02) · Despliegue Edgeless (05) · Mapa mental (07). Cada uno conserva una acción protagonista por beat.</p>
      <div class="heroband">${pick.map(p => `<div class="card">${R.frame(p.layers)}<h3>${p.id} · ${esc(p.hero)}</h3><p>${esc(p.title)} — ${p.t0}–${p.t1} s</p></div>`).join('')}</div></section>`;
  }

  function scene(s) {
    const ps = D.PANELS.filter(p => p.scene === s.id);
    return `<section class="sheet" id="scene-${s.id}" style="--c:${scol(s.id)}">
      <div class="scenehead"><div><div class="big">${s.id} · ${esc(s.name)}</div><p class="sub" style="margin:8px 0 0">${esc(s.intent)}</p></div>
      <div style="text-align:right"><div class="tc" style="font:700 15px ui-monospace,monospace">${tc(s.t0)} → ${tc(s.t1)} · ${s.t1 - s.t0} s · f ${s.t0 * 30}–${s.t1 * 30 - 1}</div>
      <div style="margin-top:6px">${s.specs.main.map(id => specTag(id, true)).join('')}${s.specs.support.map(id => specTag(id, false)).join('')}</div></div></div>
      ${s.id === '07' ? '<div class="warn"><b>Escena condicional.</b> La ejecución real de AFFiNE AI no se puede aprobar hasta la captura A2. Ver la <a href="#variant-b">Variante B</a> (mapa mental nativo manual, sin IA).</div>' : ''}
      ${ps.map(p => panelHTML(p)).join('')}</section>`;
  }

  function variantB() {
    return `<section class="sheet" id="variant-b" style="--c:var(--s07)"><div class="scenehead"><div><div class="big">07-B · Sin IA</div>
      <p class="sub" style="margin:8px 0 0">Sustituye P19–P23 (28–36 s) si A2 no se valida: mapa mental nativo construido a mano, con cursor. No se exhibe IA ni el personaje.</p></div></div>
      ${D.VARB.map(p => panelHTML(Object.assign({ scene: '07' }, p))).join('')}</section>`;
  }

  function charSheet() {
    const F = l => R.frame(l, { vb: '0 0 400 300' });
    const sil = v => F([{ t: 'rect', x: 0, y: 0, w: 400, h: 300, fill: '#fff' }, { t: 'character', x: 200, y: 160, s: 1.5, variant: v, pose: 'neutral', solid: true }]);
    const pose = (v, p) => F([{ t: 'bg', style: 'affine' }, { t: 'character', x: 200, y: 160, s: 1.35, variant: v, pose: p }]);
    const inUI = F([{ t: 'bg', style: 'affine' }, { t: 'ui', ev: 'EV-06', crop: [520, 200, 700, 393.75], x: 0, y: 0, w: 400, h: 225, flat: true, frame: false }, { t: 'character', x: 350, y: 250, s: .45, pose: 'attention' }]);
    return `<section class="sheet" id="character"><h2>Personaje original de IA · lámina A/B (SPEC-011)</h2>
      <p class="sub">Compacto, geométrico, rasgos mínimos (dos ojos, sin boca ni accesorios). Editorial: fuera del chrome nativo; no representa un agente configurable de AFFiNE. No toma rasgos de Notion. Distinto de los cursores colaboradores.</p>
      <div class="grid4"><div class="card">${sil('A')}<h3>Silueta A · "Folio"</h3><p>Bloque con esquina doblada: eco del documento/bloque. Lectura fuerte en miniatura.</p></div>
      <div class="card">${sil('B')}<h3>Silueta B · "Nodo"</h3><p>Nodo con satélite enlazado: eco del mapa mental. Más "relacional", menos "documento".</p></div>
      <div class="card">${inUI}<h3>Escala en contexto</h3><p>Prueba de tamaño junto a la UI real (EV-06): pequeño, sin tapar texto.</p></div>
      <div class="card"><h3>Reglas</h3><p>Entra en P19 (atención), procesa en P21, resultado en P23 y sale de foco. Sin parpadeo constante, sin rebote en cada estado. Transiciones de expresión de 6–12 frames (hipótesis SPEC-011). Control obligatorio: versión sin personaje.</p></div></div>
      <div class="grid3" style="margin-top:14px">${['attention', 'processing', 'result'].map(p => `<div class="card">${pose('A', p)}<h3>A · ${p}</h3></div>`).join('')}</div>
      <div class="grid3" style="margin-top:14px">${['attention', 'processing', 'result'].map(p => `<div class="card">${pose('B', p)}<h3>B · ${p}</h3></div>`).join('')}</div></section>`;
  }

  function atmos() {
    const sw = [['#FFFFFF', 'Papel / fondo (UI)'], ['#121212', 'Tinta (UI)'], ['#8E8D91', 'Secundario (UI)'], ['#E6E6E6', 'Grid Edgeless (UI)'], ['#1E96EB', 'Acento: brand-color (token real)'], ['#CDEBFF', 'Nota azul (token real)'], ['#EEF3F8', 'Ciclorama escultura (propuesta)'], ['#D9D3CB', 'Escritorio mate (propuesta)']];
    return `<section class="sheet" id="atmosphere"><h2>Lámina atmosférica · Noise → Flow</h2>
      <p class="sub">Tres espacios con la misma lógica de materiales y anclas: realidad física breve → entorno digital tenso → espacio AFFiNE abierto, con la escultura modular como puente (SPEC-012). Tema claro de baseline; la tensión se expresa por densidad, oclusión y contraste.</p>
      <div class="grid4">${D.ATMOS.map(a => `<div class="card">${R.frame(a.layers)}<h3>${a.id} · ${esc(a.title)}</h3><p>${esc(a.note)}</p></div>`).join('')}</div>
      <h3 style="margin:18px 0 6px">Color (tokens reales de AFFiNE verificados en código + dos neutros propuestos)</h3>
      <div class="swatches">${sw.map(([c, n]) => `<div><i style="background:${c}"></i><b>${c}</b><br>${esc(n)}</div>`).join('')}</div>
      <h3 style="margin:18px 0 6px">Materiales y luz</h3>
      <p class="sub" style="margin:0">Mate/satinado; vidrio SOLO en fracturas localizadas (02); luz lateral amplia + relleno discreto; sombras de contacto; reflejo bajo y débil (eliminar si duplica lectura). Nada de liquid glass global, bloom agresivo ni partículas decorativas. La profundidad de campo nunca borra texto decisivo.</p></section>`;
  }

  function trace() {
    const ids = Object.keys(D.SPECS);
    const rows = ids.map(id => {
      const ps = D.PANELS.filter(p => (p.specs || []).includes(id));
      const vb = D.VARB.filter(p => (p.specs || []).includes(id));
      const uses = ps.map(p => `<a href="#${p.id}">${p.id}</a>${p.specNotes && p.specNotes[id] ? ` <span style="color:var(--ink2)">(${esc(p.specNotes[id])})</span>` : ''}`).join('<br>');
      return `<tr><td><b>SPEC-${id}</b><br>${esc(D.SPECS[id].name)}<br><span style="color:var(--mute)">${esc(D.SPECS[id].ref)}</span></td><td>${ps.length}${vb.length ? ` (+${vb.length} en 07-B)` : ''}</td><td>${uses}</td></tr>`;
    }).join('');
    return `<section class="sheet" id="trace"><h2>Trazabilidad de los 12 recursos</h2><p class="sub">Aplicación explícita de cada SPEC en las viñetas. Ubicaciones y tratamientos = propuesta del handoff V4, no aprobación de dirección.</p>
      <table><tr><th style="width:230px">SPEC</th><th style="width:70px">Viñetas</th><th>Dónde y cómo</th></tr>${rows}</table></section>`;
  }

  function pendings() {
    const all = [...D.PANELS, ...D.VARB].filter(p => (p.pending || []).length);
    return `<section class="sheet" id="pending"><h2>Pendientes y límites</h2>
      <table><tr><th>Viñeta</th><th>Pendiente</th><th>Efecto en el storyboard</th></tr>${all.map(p => `<tr><td><a href="#${p.id}">${p.id}</a></td><td>${p.pending.map(esc).join('<br>')}</td><td>${esc(p.notes || '')}</td></tr>`).join('')}</table>
      <p class="sub" style="margin-top:12px">Las capturas reales provienen del editor oficial de AFFiNE v0.27.4 ejecutado en laboratorio (sin chrome de la app) y muestran contenido de prueba "Launch: Shared Inbox v2": hay que regrabarlas con el proyecto Launch v2.0. Fuente: docs/validacion-funcional/.</p></section>`;
  }

  $('#app').innerHTML = `<section class="sheet" id="cover"><h1>AFFiNE · From Noise to Flow — Storyboard V4</h1>
      <p class="sub">Storyboard visual estático para revisión de dirección (Fase 05). 45 s · 16:9 · inglés · sin voz en off · 30 fps propuestos. <b>No es animatic ni aprobación final.</b> Concepto independiente, sin afiliación con AFFiNE.</p>
      <div class="legend"><span><i class="sw" style="background:var(--real)"></i>UI real (captura EV)</span><span><i class="sw" style="background:var(--code)"></i>Comportamiento por código (sin captura de app)</span><span><i class="sw" style="background:var(--edit)"></i>Metáfora editorial</span><span><i class="sw" style="background:var(--mixto)"></i>Mixto (UI real + capa editorial)</span><span><i class="sw" style="background:var(--pend)"></i>Pendiente (A1–A5 / aprobación)</span>
      <span><i class="sw" style="background:#e4572e"></i>Flecha roja = movimiento de sujeto</span><span><i class="sw" style="background:#2f6fde"></i>Flecha azul discontinua = cámara</span><span><i class="sw" style="border:2px dashed #2f6fde;background:none"></i>Encuadre de destino de cámara</span><span><i class="sw" style="border:2px solid #1E96EB;background:none"></i>Foco</span></div></section>`
    + overview() + heroes() + D.SCENES.map(scene).join('') + variantB() + charSheet() + atmos() + trace() + pendings();
  document.querySelector('header.top nav').innerHTML = ['cover:Portada', 'overview:Vista general', 'heroes:Heroes', ...D.SCENES.map(s => `scene-${s.id}:${s.id}`), 'variant-b:07-B', 'character:Personaje', 'atmosphere:Atmósfera', 'trace:SPEC', 'pending:Pendientes'].map(x => { const [h, l] = x.split(':'); return `<a href="#${h}">${l}</a>`; }).join('');
  window.AFF_READY = true;
})();
