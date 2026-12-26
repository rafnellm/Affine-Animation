/* Personaje editorial original de IA (SPEC-011) — propuesta para storyboard.
 * Dos siluetas: A "Folio" (bloque con esquina doblada) y B "Nodo" (nodo con satélite).
 * Tres poses: attention · processing · result. Rasgos mínimos: dos ojos, sin boca, sin accesorios.
 * Es un recurso EDITORIAL: no forma parte del chrome de AFFiNE ni representa un agente nativo. */
(function (global) {
  'use strict';
  const INK = '#121212', ACC = '#1E96EB', ACC2 = '#cdebff';
  const tt = (tag, o, inner) => `<${tag} ${Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}="${v}"`).join(' ')}${inner === undefined ? '/>' : `>${inner}</${tag}>`}`;

  function eyes(pose, cx, cy, gap, solid) {
    const c = solid ? '#fff' : INK;
    if (pose === 'processing') return tt('line', { x1: cx - gap - 7, y1: cy, x2: cx - gap + 7, y2: cy, stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' }) + tt('line', { x1: cx + gap - 7, y1: cy, x2: cx + gap + 7, y2: cy, stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' });
    if (pose === 'result') return tt('path', { d: `M${cx - gap - 8} ${cy + 3} q8 -10 16 0 M${cx + gap - 8} ${cy + 3} q8 -10 16 0`, fill: 'none', stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' });
    const dy = pose === 'attention' ? -4 : 0, dx = pose === 'attention' ? 4 : 0;
    return tt('circle', { cx: cx - gap + dx, cy: cy + dy, r: 6.5, fill: c }) + tt('circle', { cx: cx + gap + dx, cy: cy + dy, r: 6.5, fill: c });
  }

  function folio(pose, solid) {
    // cuerpo: cuadrado redondeado con esquina superior derecha doblada (motivo "bloque/documento")
    const body = 'M-48 -40 Q-48 -52 -36 -52 L22 -52 L48 -26 L48 40 Q48 52 36 52 L-36 52 Q-48 52 -48 40 Z';
    const fold = 'M22 -52 L22 -34 Q22 -26 30 -26 L48 -26';
    const fill = solid ? INK : '#fff';
    let s = tt('path', { d: body, fill, stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }) + tt('path', { d: fold, fill: solid ? '#444' : ACC2, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' });
    s += eyes(pose, -2, -4, 15, solid);
    if (!solid) s += extras(pose, 0, 0);
    const rot = pose === 'attention' ? 'rotate(-8)' : '';
    return `<g transform="${rot}">${s}</g>`;
  }

  function nodo(pose, solid) {
    // cuerpo: círculo con satélite unido por un enlace (motivo "nodo de mapa")
    const fill = solid ? INK : '#fff';
    const sat = pose === 'processing' ? [52, -46] : pose === 'result' ? [70, -10] : [56, -40];
    let s = tt('line', { x1: 26, y1: -20, x2: sat[0], y2: sat[1], stroke: INK, 'stroke-width': 5 });
    s += tt('circle', { cx: sat[0], cy: sat[1], r: 13, fill: solid ? INK : ACC, stroke: INK, 'stroke-width': 4 });
    s += tt('circle', { cx: 0, cy: 0, r: 50, fill, stroke: INK, 'stroke-width': 5 });
    s += eyes(pose, -2, -4, 15, solid);
    if (!solid) s += extras(pose, 0, 0);
    const rot = pose === 'attention' ? 'rotate(-8)' : '';
    return `<g transform="${rot}">${s}</g>`;
  }

  function extras(pose) {
    if (pose === 'attention') return tt('path', { d: 'M62 -70 l10 -10 M74 -56 l14 -4 M50 -82 l2 -14', stroke: ACC, 'stroke-width': 4, 'stroke-linecap': 'round' });
    if (pose === 'processing') {
      // tres bloques en órbita (no spinner infinito; indica espera editorial)
      return [0, 1, 2].map(i => { const a = -1.9 + i * .65; return tt('rect', { x: Math.cos(a) * 82 - 7, y: Math.sin(a) * 82 - 7, width: 14, height: 14, rx: 3, fill: i === 1 ? ACC : '#9aa3ad' }); }).join('') +
        tt('path', { d: 'M-70 -44 A82 82 0 0 1 20 -80', fill: 'none', stroke: '#c9d3dd', 'stroke-width': 3, 'stroke-dasharray': '4 7' });
    }
    if (pose === 'result') return tt('path', { d: 'M58 34 l10 10 l20 -24', fill: 'none', stroke: ACC, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    return '';
  }

  global.AFF_CHAR = function (L) {
    const s = L.s || 1, fn = L.variant === 'B' ? nodo : folio;
    return `<g transform="translate(${L.x} ${L.y}) scale(${s})" opacity="${L.opacity ?? 1}">${fn(L.pose || 'attention', !!L.solid)}</g>`;
  };
})(window);
