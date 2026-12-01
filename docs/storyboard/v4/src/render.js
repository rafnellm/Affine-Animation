/* AFFiNE · Storyboard V4 — motor de dibujo estático (SVG).
 * Sin dependencias. Cada viñeta se describe con capas declarativas en storyboard-data.json.
 * Coordenadas del fotograma: 1600 × 900 (16:9). Las capturas reales usan coordenadas 1x
 * del laboratorio (1600 × 1000) para recortar (crop) y se insertan en un rectángulo destino.
 * No es código de animación: solo compone fotogramas fijos para revisión. */
(function (global) {
  'use strict';
  const W = 1600, H = 900;
  const C = {
    ink: '#121212', ink2: '#5d5d63', mute: '#8e8d91', line: '#e3e2e4', paper: '#ffffff',
    grid: '#e6e6e6', accent: '#1E96EB', accentSoft: '#cdebff', warm: '#efe9e2',
    move: '#e4572e', cam: '#2f6fde', glass: '#bfe3f7',
    curs: ['#e0447c', '#14a37f', '#7a5af8'],
  };
  let uid = 0;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const a = o => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
  const t = (tag, attrs, inner) => inner === undefined ? `<${tag} ${a(attrs || {})}/>` : `<${tag} ${a(attrs || {})}>${inner}</${tag}>`;
  const g = (attrs, inner) => t('g', attrs, inner);
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const FONT = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";

  function defs(p) {
    return `<defs>
      <linearGradient id="${p}room" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f1ec"/><stop offset="1" stop-color="#d9d3cb"/></linearGradient>
      <linearGradient id="${p}desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbbfb1"/><stop offset="1" stop-color="#a89a8a"/></linearGradient>
      <linearGradient id="${p}digital" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f4"/><stop offset="1" stop-color="#d7dce4"/></linearGradient>
      <linearGradient id="${p}sculpt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".62" stop-color="#eef3f8"/><stop offset=".63" stop-color="#e4eaf0"/><stop offset="1" stop-color="#f3f6f9"/></linearGradient>
      <linearGradient id="${p}lightL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e9edf1"/></linearGradient>
      <linearGradient id="${p}side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d3d9df"/><stop offset="1" stop-color="#b9c1c9"/></linearGradient>
      <linearGradient id="${p}front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7ebef"/><stop offset="1" stop-color="#cfd6dd"/></linearGradient>
      <radialGradient id="${p}vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>
      <radialGradient id="${p}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#cdebff" stop-opacity=".9"/><stop offset="1" stop-color="#cdebff" stop-opacity="0"/></radialGradient>
      <filter id="${p}sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#1b2430" flood-opacity=".16"/></filter>
      <filter id="${p}shs" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#1b2430" flood-opacity=".18"/></filter>
      <filter id="${p}b1"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="${p}b2"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="${p}b3"><feGaussianBlur stdDeviation="9"/></filter>
      <pattern id="${p}dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#d4d4d8"/></pattern>
      <pattern id="${p}hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#fff8e6"/><line x1="0" y1="0" x2="0" y2="14" stroke="#f2c14e" stroke-width="5" opacity=".45"/></pattern>
      <marker id="${p}amove" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.move}"/></marker>
      <marker id="${p}acam" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.cam}"/></marker>
      <marker id="${p}agrey" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9" fill="none" stroke="#7d7d84" stroke-width="1.6"/></marker>
    </defs>`;
  }

  /* ---------- primitivas ---------- */
  const blurF = (p, b) => b ? `url(#${p}b${b})` : undefined;

  function bg(L, p) {
    switch (L.style) {
      case 'room': return t('rect', { width: W, height: H, fill: `url(#${p}room)` }) + t('rect', { width: W, height: H, fill: `url(#${p}lightL)` });
      case 'digital': {
        let lines = '';
        for (let x = 0; x <= W; x += 80) lines += t('line', { x1: x, y1: 0, x2: x, y2: H, stroke: '#c9d0da', 'stroke-width': .6, opacity: .5 });
        for (let y = 0; y <= H; y += 80) lines += t('line', { x1: 0, y1: y, x2: W, y2: y, stroke: '#c9d0da', 'stroke-width': .6, opacity: .5 });
        return t('rect', { width: W, height: H, fill: `url(#${p}digital)` }) + lines + t('rect', { width: W, height: H, fill: `url(#${p}vig)` });
      }
      case 'affine': return t('rect', { width: W, height: H, fill: '#fff' }) + t('rect', { width: W, height: H, fill: `url(#${p}dots)` });
      case 'paper': return t('rect', { width: W, height: H, fill: '#fff' });
      case 'sculpt': return t('rect', { width: W, height: H, fill: `url(#${p}sculpt)` }) + t('ellipse', { cx: 800, cy: 330, rx: 520, ry: 260, fill: `url(#${p}glow)`, opacity: .55 });
      case 'black': return t('rect', { width: W, height: H, fill: '#0f1114' });
      default: return t('rect', { width: W, height: H, fill: L.fill || '#fff' });
    }
  }

  function desk(L, p) {
    // escritorio físico sobrio, luz lateral izquierda, monitor como portal
    const mx = L.mx || 520, my = L.my || 170, mw = L.mw || 560, mh = L.mh || 340;
    let s = '';
    s += t('polygon', { points: `0,${H} 0,610 ${W},560 ${W},${H}`, fill: `url(#${p}desk)` });
    s += t('polygon', { points: `0,610 ${W},560 ${W},572 0,622`, fill: '#9c8e7f', opacity: .6 });
    s += t('ellipse', { cx: mx + mw / 2, cy: my + mh + 150, rx: mw * .55, ry: 26, fill: '#3b3026', opacity: .18, filter: blurF(p, 2) });
    s += t('rect', { x: mx + mw / 2 - 18, y: my + mh, width: 36, height: 120, fill: '#8c8f94' });
    s += t('rect', { x: mx + mw / 2 - 110, y: my + mh + 112, width: 220, height: 16, rx: 6, fill: '#9a9da2' });
    s += t('rect', { x: mx - 14, y: my - 14, width: mw + 28, height: mh + 28, rx: 14, fill: '#222428', filter: `url(#${p}sh)` });
    s += t('rect', { x: mx, y: my, width: mw, height: mh, rx: 4, fill: L.screen === 'dark' ? '#1a1c20' : '#e9edf2' });
    s += t('polygon', { points: `${mx + mw * .65},${my} ${mx + mw},${my} ${mx + mw},${my + mh * .45}`, fill: '#fff', opacity: .07 });
    // teclado + objetos sobrios
    s += t('polygon', { points: `${mx + 40},${my + mh + 190} ${mx + mw - 40},${my + mh + 180} ${mx + mw - 10},${my + mh + 230} ${mx + 10},${my + mh + 242}`, fill: '#d9dbdf', filter: `url(#${p}shs)` });
    s += t('rect', { x: 210, y: 600, width: 90, height: 120, rx: 10, fill: '#cfc6bb', filter: `url(#${p}shs)` });
    s += t('ellipse', { cx: 255, cy: 600, rx: 45, ry: 10, fill: '#b8ad9f' });
    if (L.lamp !== false) s += t('polygon', { points: '0,0 380,0 900,900 0,900', fill: '#fff', opacity: .1 });
    return g({ class: 'desk' }, s) + (L.screenLayers ? g({ transform: `translate(${mx} ${my}) scale(${mw / W} ${mh / H})`, 'clip-path': `inset(0)` }, render(L.screenLayers, p)) : '');
  }

  function persp(L) {
    // perspectiva simulada: skew + escala (sin 3D real)
    const tx = [];
    if (L.tilt) tx.push(`translate(${L.x + L.w / 2} ${L.y + L.h / 2})`, `skewY(${L.tilt})`, `scale(${1 - Math.abs(L.tilt) / 90} 1)`, `translate(${-(L.x + L.w / 2)} ${-(L.y + L.h / 2)})`);
    if (L.rot) tx.push(`rotate(${L.rot} ${L.x + L.w / 2} ${L.y + L.h / 2})`);
    return tx.join(' ') || undefined;
  }

  function windowL(L, p) {
    const { x, y, w, h } = L;
    let s = t('rect', { x, y, width: w, height: h, rx: 10, fill: '#fff', stroke: L.anchor ? C.ink : '#c8ccd3', 'stroke-width': L.anchor ? 2 : 1, filter: `url(#${p}sh)` });
    if (L.thick) s = t('rect', { x: x + 6, y: y + 8, width: w, height: h, rx: 10, fill: '#b9c0c9' }) + s;
    s += t('rect', { x, y, width: w, height: 34, rx: 10, fill: '#f3f4f6' }) + t('rect', { x, y: y + 24, width: w, height: 10, fill: '#f3f4f6' });
    [0, 1, 2].forEach(i => s += t('circle', { cx: x + 18 + i * 16, cy: y + 17, r: 5, fill: '#d5d8de' }));
    s += t('text', { x: x + 70, y: y + 22, 'font-size': 14, fill: C.ink2, 'font-family': FONT }, esc(L.title || ''));
    const cx = x + 24, cy = y + 56;
    if (L.kind === 'doc') {
      s += t('text', { x: cx, y: cy + 14, 'font-size': 22, 'font-weight': 700, fill: C.ink, 'font-family': FONT }, esc(L.head || 'Launch v2.0'));
      (L.lines || [0.9, 0.7, 0.8, 0.5, 0.75]).forEach((r, i) => s += t('rect', { x: cx, y: cy + 36 + i * 22, width: (w - 48) * r, height: 8, rx: 4, fill: '#d9dce1' }));
    } else if (L.kind === 'board') {
      [[0, 0, '#ffe8a3'], [1, 0, '#cdebff'], [0, 1, '#d8f5e5'], [1, 1, '#f9d7e3']].forEach(([i, j, f]) =>
        s += t('rect', { x: cx + i * (w * .42), y: cy + j * (h * .32), width: w * .34, height: h * .24, rx: 6, fill: f }));
      s += t('path', { d: `M${cx + w * .34} ${cy + h * .12} C ${cx + w * .4} ${cy + h * .12}, ${cx + w * .36} ${cy + h * .44}, ${cx + w * .42} ${cy + h * .44}`, fill: 'none', stroke: '#9aa0a8', 'stroke-width': 2 });
    } else if (L.kind === 'tasks') {
      (L.rows || ['Product', 'Marketing', 'Demo', 'Launch day']).forEach((r, i) => {
        s += t('rect', { x: cx, y: cy + i * 34, width: 16, height: 16, rx: 3, fill: 'none', stroke: '#a7adb6', 'stroke-width': 1.6 });
        s += t('text', { x: cx + 28, y: cy + 13 + i * 34, 'font-size': 16, fill: C.ink2, 'font-family': FONT }, esc(r));
      });
    }
    if (L.crack) L.crack.forEach(c => s += crack(L, c));
    if (L.glow) s += t('rect', { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: 13, fill: 'none', stroke: C.accent, 'stroke-width': 3, opacity: .55 });
    return g({ transform: persp(L), filter: blurF(p, L.blur), opacity: L.opacity }, s);
  }

  function crack(L, corner) {
    // fractura localizada SOLO en borde/esquina (nunca sobre el texto)
    const { x, y, w, h } = L;
    const pts = { tl: [x, y, 1, 1], tr: [x + w, y, -1, 1], bl: [x, y + h, 1, -1], br: [x + w, y + h, -1, -1], r: [x + w, y + h / 2, -1, 0], l: [x, y + h / 2, 1, 0] }[corner];
    if (!pts) return '';
    const [px, py, sx, sy] = pts; let d = '';
    const R = rnd(Math.round(px * 7 + py * 13));
    for (let i = 0; i < 5; i++) {
      const ang = (sy === 0 ? (sx > 0 ? 0 : Math.PI) : Math.atan2(sy, sx)) + (R() - .5) * 1.3;
      const len = 28 + R() * 46;
      d += `M${px} ${py} l${Math.cos(ang) * len * .5} ${Math.sin(ang) * len * .5} l${Math.cos(ang + .3) * len * .5} ${Math.sin(ang + .3) * len * .5} `;
    }
    return t('path', { d, stroke: '#7fb6d8', 'stroke-width': 1.6, fill: 'none', opacity: .9 }) + t('circle', { cx: px, cy: py, r: 5, fill: '#fff', stroke: '#7fb6d8' });
  }

  function shards(L, p) {
    const R = rnd(L.seed || 7); let s = '';
    for (let i = 0; i < (L.n || 8); i++) {
      const ang = (L.dir || 0) + (R() - .5) * (L.spread || 1.6);
      const d = 30 + R() * (L.reach || 140);
      const cx = L.x + Math.cos(ang) * d, cy = L.y + Math.sin(ang) * d, r = 11 + R() * 20;
      const pts = [0, 1, 2].map(k => { const aa = R() * 6.28; return `${cx + Math.cos(aa) * r},${cy + Math.sin(aa) * r}`; }).join(' ');
      s += t('polygon', { points: pts, fill: C.glass, opacity: .75, stroke: '#ffffff', 'stroke-width': 1.2 });
      if (L.trails !== false) s += t('line', { x1: L.x + Math.cos(ang) * 14, y1: L.y + Math.sin(ang) * 14, x2: cx - Math.cos(ang) * r, y2: cy - Math.sin(ang) * r, stroke: '#9cc9e4', 'stroke-width': 1, 'stroke-dasharray': '3 4', opacity: .8 });
    }
    return g({}, s);
  }

  function chip(L) {
    const w = L.w || (L.text.length * 8.6 + 34);
    let s = t('rect', { x: L.x, y: L.y, width: w, height: 32, rx: 16, fill: L.fill || '#fff', stroke: L.stroke || '#c6ccd4', 'stroke-dasharray': L.ghost ? '4 4' : undefined });
    s += t('rect', { x: L.x + 9, y: L.y + 11, width: 10, height: 10, rx: 2, fill: L.dot || '#9aa3ad' });
    s += t('text', { x: L.x + 26, y: L.y + 21, 'font-size': 14, fill: C.ink2, 'font-family': FONT }, esc(L.text));
    return g({ opacity: L.opacity }, s);
  }

  function cursor(L, p) {
    const col = L.color || C.curs[L.c || 0];
    let s = '';
    if (L.trail) {
      const pts = L.trail.map(q => q.join(',')).join(' ');
      s += t('polyline', { points: pts, fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: .75 });
      if (L.broken) { const [bx, by] = L.trail[L.trail.length - 1]; s += t('path', { d: `M${bx - 9} ${by - 9} l18 18 M${bx + 9} ${by - 9} l-18 18`, stroke: col, 'stroke-width': 3 }); }
    }
    const sc = L.s || 1;
    s += g({ transform: `translate(${L.x} ${L.y}) scale(${sc})`, filter: `url(#${p}shs)` },
      t('path', { d: 'M0 0 L0 26 L7 20 L12 31 L17 29 L12 18 L21 18 Z', fill: col, stroke: '#fff', 'stroke-width': 2, 'stroke-linejoin': 'round' }) +
      (L.label ? t('rect', { x: 18, y: 28, width: L.label.length * 8.2 + 16, height: 22, rx: 6, fill: col }) + t('text', { x: 26, y: 43, 'font-size': 13, fill: '#fff', 'font-weight': 600, 'font-family': FONT }, esc(L.label)) : ''));
    if (L.click) s += t('circle', { cx: L.x + 1, cy: L.y + 1, r: 16, fill: 'none', stroke: col, 'stroke-width': 2, opacity: .7 }) + t('circle', { cx: L.x + 1, cy: L.y + 1, r: 26, fill: 'none', stroke: col, 'stroke-width': 1, opacity: .35 });
    return g({}, s);
  }

  function vector(L, p) {
    const [x1, y1] = L.from, [x2, y2] = L.to; const k = L.kind === 'cam' ? 'cam' : 'move';
    const col = k === 'cam' ? C.cam : C.move;
    let d = `M${x1} ${y1} L${x2} ${y2}`;
    if (L.curve) { const mx = (x1 + x2) / 2 + L.curve[0], my = (y1 + y2) / 2 + L.curve[1]; d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`; }
    let s = t('path', { d, fill: 'none', stroke: col, 'stroke-width': L.w || 4, 'marker-end': `url(#${p}a${k})`, 'stroke-dasharray': k === 'cam' ? '14 8' : undefined, opacity: .92 });
    if (L.label) s += t('text', { x: (L.lx ?? (x1 + x2) / 2 + 10), y: (L.ly ?? (y1 + y2) / 2 - 12), 'font-size': 18, 'font-weight': 700, fill: col, 'font-family': FONT, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 4 }, esc(L.label));
    return s;
  }

  function camframe(L) {
    // encuadre de destino de cámara (rectángulo azul discontinuo)
    return t('rect', { x: L.x, y: L.y, width: L.w, height: L.h, fill: 'none', stroke: C.cam, 'stroke-width': 3, 'stroke-dasharray': '18 10' }) +
      (L.label ? t('text', { x: L.x + 10, y: L.y - 10, 'font-size': 17, 'font-weight': 700, fill: C.cam, 'font-family': FONT, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 4 }, esc(L.label)) : '');
  }

  function focus(L) {
    const { x, y, w, h } = L, k = 26; const col = L.color || C.accent;
    const d = `M${x} ${y + k} V${y} H${x + k} M${x + w - k} ${y} H${x + w} V${y + k} M${x + w} ${y + h - k} V${y + h} H${x + w - k} M${x + k} ${y + h} H${x} V${y + h - k}`;
    return t('path', { d, fill: 'none', stroke: col, 'stroke-width': 4 }) + (L.label ? t('text', { x, y: y + h + 26, 'font-size': 16, 'font-weight': 700, fill: col, 'font-family': FONT, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 4 }, esc(L.label)) : '');
  }

  function copy(L) {
    return t('text', { x: L.x, y: L.y, 'font-size': L.size || 64, 'font-weight': L.weight || 700, fill: L.fill || C.ink, 'text-anchor': L.align || 'start', 'font-family': FONT, 'letter-spacing': L.ls ?? -1.5, opacity: L.opacity }, esc(L.text));
  }

  function label(L) {
    // etiqueta de anotación dentro del cuadro (estado de evidencia o pendiente)
    const w = L.text.length * 8.4 + 22;
    const col = { real: '#1b8a5a', code: '#2f6fde', edit: '#8a5cf6', pend: '#c07a00', mixto: '#0f766e' }[L.k || 'pend'];
    return g({}, t('rect', { x: L.x, y: L.y, width: w, height: 28, rx: 6, fill: '#fff', stroke: col, 'stroke-width': 2 }) +
      t('text', { x: L.x + 11, y: L.y + 19, 'font-size': 14, 'font-weight': 700, fill: col, 'font-family': FONT }, esc(L.text)));
  }

  function ui(L, p, imgs) {
    // captura real del editor (EV-xx). crop en coordenadas 1x del laboratorio (1600x1000)
    const [cx, cy, cw, ch] = L.crop || [0, 50, 1600, 900];
    const id = `${p}clip${uid++}`;
    let s = `<clipPath id="${id}"><rect x="${L.x}" y="${L.y}" width="${L.w}" height="${L.h}" rx="${L.r ?? 8}"/></clipPath>`;
    const sx = L.w / cw, sy = L.h / ch;
    const href = imgs[L.ev] || '';
    if (L.frame !== false) s += t('rect', { x: L.x, y: L.y, width: L.w, height: L.h, rx: L.r ?? 8, fill: '#fff', filter: L.flat ? undefined : `url(#${p}sh)` });
    s += g({ 'clip-path': `url(#${id})` }, t('image', { href, x: L.x - cx * sx, y: L.y - cy * sy, width: 1600 * sx, height: 1000 * sy, preserveAspectRatio: 'none' }));
    if (L.border) s += t('rect', { x: L.x, y: L.y, width: L.w, height: L.h, rx: L.r ?? 8, fill: 'none', stroke: L.border, 'stroke-width': 2 });
    return g({ transform: persp(L), filter: blurF(p, L.blur), opacity: L.opacity }, s);
  }

  function mock(L, p) {
    // recreación marcada: no hay captura real (pendiente A1/A2)
    const { x, y, w, h } = L; let s = t('rect', { x, y, width: w, height: h, rx: 10, fill: `url(#${p}hatch)`, stroke: '#c07a00', 'stroke-width': 2, 'stroke-dasharray': '8 6', filter: `url(#${p}shs)` });
    if (L.kind === 'aimenu') {
      s += t('rect', { x: x + 14, y: y + 14, width: w - 28, height: 34, rx: 8, fill: '#fff' }) + t('text', { x: x + 30, y: y + 37, 'font-size': 16, 'font-weight': 700, fill: C.ink, 'font-family': FONT }, '✦ Ask AI');
      ['Summarize', 'Generate outline', 'Brainstorm ideas with mind map', 'Generate presentation'].forEach((r, i) => {
        const hi = r.startsWith('Brainstorm');
        s += t('rect', { x: x + 14, y: y + 60 + i * 40, width: w - 28, height: 34, rx: 6, fill: hi ? C.accentSoft : '#ffffffcc', stroke: hi ? C.accent : 'none', 'stroke-width': 2 });
        s += t('text', { x: x + 30, y: y + 82 + i * 40, 'font-size': 15, fill: C.ink, 'font-weight': hi ? 700 : 400, 'font-family': FONT }, esc(r));
      });
    } else if (L.kind === 'aipanel') {
      s += t('text', { x: x + 20, y: y + 32, 'font-size': 15, 'font-weight': 700, fill: C.ink, 'font-family': FONT }, 'AI panel · preview');
      s += miniTree(x + 40, y + 70, .55, L.progress ?? 1);
      const bt = ['Insert below', 'Discard', 'Retry'];
      bt.forEach((b, i) => { const hi = i === 0 && L.hi; s += t('rect', { x: x + 20 + i * 140, y: y + h - 52, width: 128, height: 34, rx: 8, fill: hi ? C.accent : '#fff', stroke: '#c8ccd3' }) + t('text', { x: x + 84 + i * 140, y: y + h - 30, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 600, fill: hi ? '#fff' : C.ink, 'font-family': FONT }, b); });
    } else if (L.kind === 'modeswitch') {
      s += t('rect', { x: x + 16, y: y + 14, width: 76, height: 36, rx: 8, fill: '#fff', stroke: '#c8ccd3' }) + t('text', { x: x + 54, y: y + 38, 'text-anchor': 'middle', 'font-size': 14, fill: C.ink, 'font-family': FONT }, 'Page');
      s += t('rect', { x: x + 98, y: y + 14, width: 96, height: 36, rx: 8, fill: L.on === 'edgeless' ? C.accentSoft : '#fff', stroke: L.on === 'edgeless' ? C.accent : '#c8ccd3', 'stroke-width': 2 }) + t('text', { x: x + 146, y: y + 38, 'text-anchor': 'middle', 'font-size': 14, fill: C.ink, 'font-family': FONT }, 'Edgeless');
    } else if (L.kind === 'logo') {
      s = t('rect', { x, y, width: w, height: h, rx: 12, fill: 'none', stroke: '#9aa0a8', 'stroke-width': 2, 'stroke-dasharray': '10 8' });
      s += t('text', { x: x + w / 2, y: y + h / 2 + 22, 'text-anchor': 'middle', 'font-size': 64, 'font-weight': 700, fill: C.ink, 'font-family': FONT, 'letter-spacing': -1 }, 'AFFiNE');
    }
    if (L.tag) s += t('text', { x: x + w - 12, y: y + h + 22, 'text-anchor': 'end', 'font-size': 14, 'font-weight': 700, fill: '#c07a00', 'font-family': FONT }, esc(L.tag));
    const tr = L.sc ? `translate(${x} ${y}) scale(${L.sc}) translate(${-x} ${-y})` : persp(L);
    return g({ transform: tr }, s);
  }

  function miniTree(x, y, sc, prog) {
    // árbol editorial (raíz → ramas). Paleta de ramas tomada de EV-09 (mapa nativo)
    const cols = ['#6b4ee6', '#e8559b', '#f27b2a', '#f2c230'];
    const labels = ['Product', 'Marketing', 'Demo', 'Launch day'];
    let s = '';
    const rx = x, ry = y + 120 * sc;
    labels.forEach((lb, i) => {
      if (prog < .3 + i * .17) return;
      const ny = y + i * 80 * sc, nx = x + 260 * sc;
      s += t('path', { d: `M${rx + 150 * sc} ${ry} C ${rx + 210 * sc} ${ry}, ${nx - 70 * sc} ${ny + 16 * sc}, ${nx} ${ny + 16 * sc}`, fill: 'none', stroke: cols[i], 'stroke-width': 3 * sc + 1 });
      s += t('rect', { x: nx, y: ny, width: 150 * sc, height: 34 * sc, rx: 8 * sc, fill: '#fff', stroke: cols[i], 'stroke-width': 3 * sc + .5 });
      s += t('text', { x: nx + 14 * sc, y: ny + 23 * sc, 'font-size': 18 * sc, fill: C.ink, 'font-family': FONT }, lb);
    });
    if (prog > 0) {
      s += t('rect', { x: rx, y: ry - 22 * sc, width: 150 * sc, height: 44 * sc, rx: 8 * sc, fill: '#fff', stroke: '#4aa5ec', 'stroke-width': 4 * sc + .5 });
      s += t('text', { x: rx + 16 * sc, y: ry + 8 * sc, 'font-size': 22 * sc, 'font-weight': 700, fill: C.ink, 'font-family': FONT }, 'Launch v2.0');
    }
    return s;
  }

  function mindmap(L) { return g({ opacity: L.opacity }, miniTree(L.x, L.y, L.s || 1, L.progress ?? 1)); }

  function note(L, p) {
    const { x, y, w, h } = L;
    let s = t('rect', { x, y, width: w, height: h, rx: 6, fill: L.fill || '#fff', stroke: L.sel ? C.accent : '#e3e2e4', 'stroke-width': L.sel ? 2.5 : 1, filter: `url(#${p}shs)` });
    (L.text || []).forEach((ln, i) => s += t('text', { x: x + 22, y: y + 36 + i * 28, 'font-size': i === 0 && L.bold ? 22 : 17, 'font-weight': i === 0 && L.bold ? 700 : 400, fill: C.ink, 'font-family': FONT }, esc(ln)));
    if (L.bars) L.bars.forEach((r, i) => s += t('rect', { x: x + 22, y: y + 30 + (L.text || []).length * 28 + i * 20, width: (w - 44) * r, height: 7, rx: 3.5, fill: '#dfe2e6' }));
    return g({ transform: persp(L), filter: blurF(p, L.blur), opacity: L.opacity }, s);
  }

  function connector(L, p) {
    const [x1, y1] = L.from, [x2, y2] = L.to; const dx = x2 - x1;
    return t('path', { d: `M${x1} ${y1} C ${x1 + dx * .5} ${y1}, ${x2 - dx * .5} ${y2}, ${x2} ${y2}`, fill: 'none', stroke: '#7d7d84', 'stroke-width': 2.5, 'marker-end': `url(#${p}agrey)`, 'stroke-dasharray': L.partial ? '400' : undefined, 'stroke-dashoffset': L.partial ? 400 * (1 - L.partial) : undefined });
  }

  function units(L) {
    let s = '';
    (L.items || []).forEach((u, i) => {
      const sz = u.s || 26;
      s += t('rect', { x: u.x - sz / 2, y: u.y - sz / 2, width: sz, height: sz, rx: 5, fill: u.fill || (u.hi ? C.accent : '#6f7783'), opacity: u.o ?? 1 });
      if (u.label) s += t('text', { x: u.x + sz / 2 + 6, y: u.y + 5, 'font-size': 13, fill: C.ink2, 'font-family': FONT }, esc(u.label));
      if (u.to) s += t('line', { x1: u.x, y1: u.y, x2: u.to[0], y2: u.to[1], stroke: '#aab2bd', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' });
    });
    return s;
  }

  function dots(L) {
    // campo semántico determinista (SPEC-006/008): unidades con grupo, no ruido
    const R = rnd(L.seed || 11); let s = '';
    for (let i = 0; i < (L.n || 60); i++) {
      const grp = i % (L.groups || 4);
      let x = L.x + R() * L.w, y = L.y + R() * L.h;
      if (L.grouped) { const gx = L.x + (grp + .5) * L.w / (L.groups || 4), gy = L.y + L.h / 2; x = gx + (x - (L.x + L.w / 2)) * .16; y = gy + (y - gy) * .3; }
      s += t('circle', { cx: x, cy: y, r: grp === 0 && L.hiFirst ? 5 : 3.4, fill: grp === 0 && L.hiFirst ? C.accent : '#8a94a1', opacity: .75 });
    }
    return s;
  }

  function sculpt(L, p) {
    // composición escultórica modular (SPEC-012) en 2.5D: ancla + módulos + rutas + sombras
    const cx = L.x || 800, cy = L.y || 470, k = L.s || 1;
    const box = (x, y, w, d, hh, faces) => {
      // caja isométrica simple: top, front, side
      const top = `${x},${y} ${x + w},${y - d * .5} ${x + w + d},${y} ${x + d},${y + d * .5}`;
      const front = `${x},${y} ${x + d},${y + d * .5} ${x + d},${y + d * .5 + hh} ${x},${y + hh}`;
      const side = `${x + d},${y + d * .5} ${x + w + d},${y} ${x + w + d},${y + hh} ${x + d},${y + d * .5 + hh}`;
      return t('polygon', { points: front, fill: faces?.[1] || `url(#${p}front)` }) + t('polygon', { points: side, fill: faces?.[2] || `url(#${p}side)` }) + t('polygon', { points: top, fill: faces?.[0] || `url(#${p}top)` });
    };
    let s = '';
    s += t('ellipse', { cx, cy: cy + 175 * k, rx: 420 * k, ry: 46 * k, fill: '#5a6672', opacity: .12, filter: blurF(p, 3) });
    // reflejo bajo, intensidad baja
    s += g({ opacity: .08, transform: `translate(0 ${2 * (cy + 160 * k)}) scale(1 -1)` }, box(cx - 230 * k, cy - 40 * k, 300 * k, 170 * k, 34 * k));
    // rutas de relación
    const paths = [[-330, -60, -150, -10], [-300, 90, -120, 40], [250, -120, 120, -40], [300, 70, 140, 30]];
    paths.forEach(([ax, ay, bx, by]) => s += t('path', { d: `M${cx + ax * k} ${cy + ay * k} Q ${cx + (ax + bx) / 2 * k} ${cy + (ay - 60) * k} ${cx + bx * k} ${cy + by * k}`, fill: 'none', stroke: '#8fa3b6', 'stroke-width': 2, opacity: L.paths === false ? 0 : .8 }));
    // núcleo: DocumentCore (losa delgada, identidad persistente)
    s += g({ filter: `url(#${p}sh)` }, box(cx - 230 * k, cy - 40 * k, 300 * k, 170 * k, 34 * k));
    // líneas de texto grabadas en la cara superior (persistencia semántica)
    for (let i = 0; i < 4; i++) s += t('line', { x1: cx - 170 * k + i * 26 * k, y1: cy - 40 * k + 5 * k + i * 13 * k, x2: cx + 10 * k + i * 26 * k, y2: cy - 40 * k - 85 * k + 5 * k + i * 13 * k + 80 * k, stroke: '#c5ced7', 'stroke-width': 3 * k });
    // módulos: 3 familias (mate gris, satinado blanco, acento suave)
    const mods = L.mods || [[-360, -80, 70, 40, 36, 0], [-330, 70, 56, 34, 60, 1], [230, -150, 64, 40, 48, 2], [280, 50, 80, 46, 30, 0], [170, 120, 44, 28, 70, 1]];
    const fam = [[`url(#${p}top)`, '#cfd6dd', '#b7c0c9'], ['#ffffff', '#eef1f4', '#dce2e8'], ['#e6f3fc', '#bfe0f6', '#9fcdee']];
    mods.forEach(([mx, my, w, d, hh, f]) => s += g({ filter: `url(#${p}shs)` }, box(cx + mx * k, cy + my * k, w * k, d * k, hh * k, fam[f])));
    if (L.label) s += t('text', { x: cx - 230 * k, y: cy + 120 * k, 'font-size': 15, fill: C.ink2, 'font-family': FONT }, 'DocumentCore · Launch v2.0');
    return g({ filter: blurF(p, L.blur), opacity: L.opacity }, s);
  }

  function character(L) { return global.AFF_CHAR(L); }

  function rect(L) { return t('rect', { x: L.x, y: L.y, width: L.w, height: L.h, rx: L.r || 0, fill: L.fill || 'none', stroke: L.stroke, 'stroke-width': L.sw, opacity: L.opacity, 'stroke-dasharray': L.dash }); }
  function text(L) { return t('text', { x: L.x, y: L.y, 'font-size': L.size || 16, fill: L.fill || C.ink2, 'font-weight': L.weight, 'text-anchor': L.align, 'font-family': FONT }, esc(L.text)); }

  const REG = { bg, desk, window: windowL, shards, chip, cursor, vector, camframe, focus, copy, label, ui, mock, mindmap, note, connector, units, dots, sculpt, character, rect, text };

  function render(layers, p, imgs) {
    return (layers || []).map(L => {
      const f = REG[L.t];
      if (!f) return `<!-- capa desconocida ${L.t} -->`;
      const out = f(L, p, imgs || global.AFF_IMGS || {});
      return L.group ? g({ opacity: L.gop, filter: blurF(p, L.gblur) }, out) : out;
    }).join('');
  }

  function frame(layers, opts) {
    const p = 'f' + (uid++) + '_';
    const vb = opts && opts.vb ? opts.vb : `0 0 ${W} ${H}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${esc((opts && opts.alt) || 'viñeta')}">${defs(p)}${render(layers, p)}</svg>`;
  }

  global.AFF_RENDER = { frame, render, C, W, H, FONT, esc };
})(window);
