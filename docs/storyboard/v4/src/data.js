/* AFFiNE · Storyboard V4 — fuente de datos (se compila a storyboard-data.json).
 * Tiempos en segundos [t0, t1), 30 fps propuestos: frame = round(t × 30). Tiempos = hipótesis de montaje (V4 §3).
 * cls: real (UI real capturada, EV) · codigo (comportamiento verificado en código, sin captura de app) ·
 *      editorial (metáfora / recurso cinematográfico) · mixto (UI real + capa editorial).
 * pending: capturas de la app pendientes según la validación funcional (A1–A5). */
'use strict';

const FPS = 30;
const C0 = 0, C1 = 1, C2 = 2; // índices de color de cursor
const NAMES = ['Ava', 'Leo', 'Kai']; // nombres ficticios de colaboradores

/* ---------- atajos de capas ---------- */
const bg = style => ({ t: 'bg', style });
const ev = (id, crop, x = 0, y = 0, w = 1600, h = 900, extra = {}) => ({ t: 'ui', ev: id, crop, x, y, w, h, ...extra });
const cur = (x, y, c, extra = {}) => ({ t: 'cursor', x, y, c, ...extra });
const vec = (from, to, extra = {}) => ({ t: 'vector', from, to, ...extra });
const cam = (from, to, label, extra = {}) => ({ t: 'vector', from, to, kind: 'cam', label, ...extra });
const foc = (x, y, w, h, label, extra = {}) => ({ t: 'focus', x, y, w, h, label, ...extra });
const lab = (x, y, text, k) => ({ t: 'label', x, y, text, k });
const copy = (text, x, y, extra = {}) => ({ t: 'copy', text, x, y, ...extra });
const win = (kind, x, y, w, h, extra = {}) => ({ t: 'window', kind, x, y, w, h, ...extra });
const chip = (text, x, y, extra = {}) => ({ t: 'chip', text, x, y, ...extra });
const ch = (x, y, pose, extra = {}) => ({ t: 'character', x, y, pose, s: .7, ...extra });

/* Recortes de las capturas reales (coordenadas 1x del laboratorio, 1600 × 1000). 16:9 salvo indicación. */
const CROP = {
  page: [24, 20, 1552, 873],             // EV-01 Page: título + cuerpo + tabla, con márgenes
  pageWide: [100, 60, 1400, 787.5],
  edgeFull: [0, 100, 1600, 900],          // EV-02 Edgeless completo con toolbar
  edgeNote: [420, 380, 760, 427.5],       // EV-02 nota del documento
  edit: [450, 300, 1150, 646.9],          // EV-03 / EV-05 nota del documento + nota nueva
  displayTb: [520, 120, 700, 393.75],     // EV-06 toolbar de nota
  fit: [150, 240, 1300, 731.25],          // EV-09 mapa + conector + forma (Fit to screen)
  mmTool: [400, 430, 880, 495],           // EV-10 herramienta de mapa mental nativa
  views: [380, 330, 700, 393.75],         // EV-11 menú de vistas
  kanban: [380, 180, 1180, 663.75],       // EV-12 Kanban
  select: [150, 100, 900, 506.25],        // EV-13 selección + toolbar
  table: [380, 180, 840, 472.5],          // EV-14 tabla
  collab: [380, 160, 840, 472.5],         // EV-15 colaboración, cursor remoto
};

/* ---------- catálogo de SPEC (marco referencial) ---------- */
const SPECS = {
  '001': { name: 'Cinematic Frames & Flow Lines', ref: 'Linear Releases', path: 'lote-01/SPEC-001_cinematic-frames-flow-lines.md' },
  '002': { name: 'Spatial UI Composition', ref: 'Microsoft Loop', path: 'lote-01/SPEC-002_spatial-ui-composition.md' },
  '003': { name: 'UI Layer Extraction', ref: 'Microsoft Loop', path: 'lote-01/SPEC-003_ui-layer-extraction.md' },
  '004': { name: 'AI Visual Storytelling', ref: 'Bloom', path: 'lote-01/SPEC-004_ai-visual-storytelling.md' },
  '005': { name: 'Interactive Canvas Choreography', ref: 'FigJam', path: 'lote-01/SPEC-005_interactive-canvas-choreography.md' },
  '006': { name: 'Generative Information Systems', ref: 'Parallel', path: 'lote-01/SPEC-006_generative-information-systems.md' },
  '007': { name: 'Physics-Based Motion', ref: 'Parallel', path: 'lote-01/SPEC-007_physics-based-motion.md' },
  '008': { name: 'Semantic Particle Reveal', ref: 'Linear Insights', path: 'lote-02/SPEC-008_semantic-particle-reveal.md' },
  '009': { name: 'Progressive Mind Map Assembly', ref: 'Linear Agent', path: 'lote-02/SPEC-009_progressive-mind-map-assembly.md' },
  '010': { name: 'AI Interaction Storytelling', ref: 'Notion Agents', path: 'lote-02/SPEC-010_ai-interaction-storytelling.md' },
  '011': { name: 'Character Motion System', ref: 'Notion Agents', path: 'lote-02/SPEC-011_character-motion-system.md' },
  '012': { name: 'Semantic Sculptural Transformation', ref: 'Atelier Cologne × FutureDeluxe', path: 'lote-04/SPEC-012_semantic-sculptural-transformation.md' },
};

const SCENES = [
  { id: '01', name: 'The Noise', t0: 0, t1: 4, intent: 'Mostrar la fricción de contexto: la misma idea repartida en ventanas que no se hablan.', specs: { main: ['001', '005'], support: ['002', '006'] } },
  { id: '02', name: 'Breaking Boundaries', t0: 4, t1: 8, intent: 'Romper las barreras entre herramientas (no las ideas) y converger en un espacio común.', specs: { main: ['001', '007'], support: ['006', '008', '003'] } },
  { id: '03', name: 'Enter AFFiNE', t0: 8, t1: 10, intent: 'Materializar la unidad como escultura modular y revelar AFFiNE por match cut.', specs: { main: ['012', '002'], support: ['001', '003'] } },
  { id: '04', name: 'Write', t0: 10, t1: 15, intent: 'Escritura y colaboración reales en Page.', specs: { main: ['005'], support: ['002'] } },
  { id: '05', name: 'The Infinite Unfold', t0: 15, t1: 24, intent: 'Descubrir el MISMO documento, como una nota, en Edgeless.', specs: { main: ['002', '003'], support: ['001', '012'] } },
  { id: '06', name: 'Connect', t0: 24, t1: 28, intent: 'Construir relaciones con herramientas reales del lienzo.', specs: { main: ['005'], support: ['001', '006'] } },
  { id: '07', name: 'Intelligence', t0: 28, t1: 36, intent: 'Entender una acción de IA real y su resultado (condicional a A2).', specs: { main: ['010', '009', '011'], support: ['004', '008'] } },
  { id: '08', name: 'Execute', t0: 36, t1: 41, intent: 'Pasar de texto a tareas estructuradas con acciones reales.', specs: { main: ['005', '003'], support: ['006'] } },
  { id: '09', name: 'The Flow', t0: 41, t1: 45, intent: 'Resolver y recordar la marca.', specs: { main: ['001', '012'], support: [] } },
];

/* ---------- viñetas P01–P29 ---------- */
const P = [];
const add = o => P.push(o);

/* 01 · The Noise */
const deskScreen = [bg('digital'), win('board', 80, 120, 480, 340, { blur: 1 }), win('doc', 560, 160, 520, 420, { anchor: true }), win('tasks', 1080, 200, 440, 330, { blur: 1 })];
add({ id: 'P01', scene: '01', t0: 0, t1: 1.0, title: 'Escritorio físico · la pantalla como portal', cls: 'editorial', hero: false,
  shot: 'Plano general → plano medio (escritorio sobrio)', camera: 'Dolly in lento hacia la pantalla; luz lateral izquierda amplia; sin giros.',
  action: 'Escritorio mate con un monitor que muestra el proyecto Launch v2.0 repartido en tres ventanas. Nadie en cuadro.',
  transition: 'Entrada por la pantalla (dolly in continuo que convierte el borde del monitor en el borde del cuadro).',
  copy: '—', sound: 'Ambiente de habitación; zumbido tenue de equipo.',
  specs: ['002', '001'], specNotes: { '002': 'capas físico / pantalla / ventanas', '001': 'la pantalla es el marco ancla' },
  evidence: [], pending: [], notes: 'Propuesta breve, no requisito (V4 §1). Si en el animatic no aporta comprensión, empezar en P02.',
  layers: [bg('room'), { t: 'desk', screenLayers: deskScreen }, { t: 'camframe', x: 520, y: 170, w: 560, h: 340, label: 'DESTINO DOLLY IN' }, cam([380, 760], [600, 560], 'DOLLY IN')] });

add({ id: 'P02', scene: '01', t0: 1.0, t1: 2.2, title: 'Tres ventanas, una misma idea', cls: 'editorial',
  shot: 'Plano medio digital, tres profundidades', camera: 'Parallax leve lateral (izq.→der.); rack focus del tablero a la ventana ancla.',
  action: 'Documento (ancla, centro), pizarra (fondo izq.) y tareas (fondo der.) entran escalonadas. "Launch date?" aparece repetido en dos ventanas.',
  transition: 'Continuidad: los cursores entran sobre las mismas ventanas.',
  copy: '—', sound: 'Clics aislados, desfasados entre sí.',
  specs: ['001', '002', '006'], specNotes: { '001': 'entrada escalonada + ancla central', '002': 'capas a distinta profundidad', '006': 'la misma unidad de información repetida (ID estable)' },
  evidence: [], pending: [], notes: 'Ventanas editoriales genéricas: sin logos ni interfaces de terceros (V4 §1).',
  layers: [bg('digital'), win('board', 110, 140, 470, 330, { blur: 1, tilt: 6, title: 'Board · Launch v2.0' }), win('tasks', 1030, 190, 460, 330, { blur: 1, tilt: -6, title: 'Tasks · Launch v2.0' }),
    win('doc', 560, 230, 500, 400, { anchor: true, title: 'Doc · Launch v2.0' }), chip('Launch date?', 640, 560, { dot: '#1E96EB' }), chip('Launch date?', 1130, 450, { dot: '#1E96EB', opacity: .8 }),
    vec([40, 300], [140, 290], { label: '1' }), vec([1580, 330], [1480, 320], { label: '2' }), vec([810, 880], [810, 650], { label: '3 (ancla)' }), foc(545, 215, 530, 430, 'FOCO: ANCLA')] });

add({ id: 'P03', scene: '01', t0: 2.2, t1: 4.0, title: 'Cursores en conflicto (ping-pong)', cls: 'editorial',
  shot: 'Plano medio; inserto rápido sobre el fragmento huérfano', camera: 'Fija; un reencuadre corto (push-in 5%) hacia el fragmento sin destino.',
  action: 'Ava arrastra "Launch day" del documento a la pizarra; Leo lo devuelve a tareas; Kai lo pierde a medio camino. 2–3 acciones sucesivas, legibles.',
  transition: 'Los marcos se separan visiblemente; salida hacia el ancla (P04).',
  copy: 'Opcional: "Your ideas move." (solo si no roba lectura)', sound: 'Clics desfasados, pequeño “error” tonal al soltar el fragmento.',
  specs: ['005', '006', '001'], specNotes: { '005': 'cursor con causalidad: llega antes que la reacción', '006': 'fragmento con identidad que no encuentra destino', '001': 'rutas interrumpidas' },
  evidence: [], pending: [], notes: 'Cursores editoriales (nombres ficticios). No representan colaboración real de AFFiNE en esta escena.',
  layers: [bg('digital'), win('board', 110, 140, 470, 330, { tilt: 6, title: 'Board · Launch v2.0' }), win('tasks', 1030, 190, 460, 330, { tilt: -6, title: 'Tasks · Launch v2.0' }),
    win('doc', 560, 230, 500, 400, { anchor: true, title: 'Doc · Launch v2.0' }),
    cur(470, 300, C0, { label: NAMES[0], trail: [[720, 520], [600, 420], [470, 300]] }), chip('Launch day', 330, 330, { dot: '#e0447c' }),
    cur(1330, 430, C1, { label: NAMES[1], trail: [[420, 360], [800, 250], [1330, 430]] }),
    cur(880, 720, C2, { label: NAMES[2], trail: [[1180, 470], [1000, 620], [880, 720]], broken: true }), chip('Launch day', 760, 740, { ghost: true, dot: '#7a5af8' }),
    copy('Your ideas move.', 80, 830, { size: 44, opacity: .9 }), lab(1280, 832, 'COPY OPCIONAL', 'edit')] });

/* 02 · Breaking Boundaries */
add({ id: 'P04', scene: '02', t0: 4.0, t1: 5.0, title: 'Atracción entre marcos (anticipación)', cls: 'editorial',
  shot: 'Plano medio', camera: 'Fija con micro push-in (≈3%) para tensar; el ancla no se mueve.',
  action: 'Los marcos laterales se inclinan hacia el ancla; tensión en bordes (primeras grietas en esquinas). Un cursor abandona su trayectoria fallida.',
  transition: 'Corte en acción al primer contacto (P05).',
  copy: '—', sound: 'Sube tensión; silencio breve antes del primer impacto.',
  specs: ['007', '001'], specNotes: { '007': 'anticipación antes del impacto', '001': 'marcos hacia el ancla común' },
  evidence: [], pending: [], notes: 'El contenido principal sigue legible en todo momento.',
  layers: [bg('digital'), win('board', 150, 230, 420, 300, { tilt: 3, crack: ['tr'], title: 'Board · Launch v2.0' }), win('tasks', 1030, 230, 420, 300, { tilt: -3, crack: ['tl'], title: 'Tasks · Launch v2.0' }),
    win('doc', 600, 200, 400, 360, { anchor: true, title: 'Doc · Launch v2.0' }),
    vec([380, 610], [560, 560], { label: 'atracción' }), vec([1220, 610], [1040, 560], { label: 'atracción', lx: 1080 }),
    cur(1250, 760, C2, { trail: [[1060, 700], [1250, 760]], broken: true }), foc(560, 180, 480, 400, 'ANCLA FIJA')] });

add({ id: 'P05', scene: '02', t0: 5.0, t1: 6.5, title: 'HERO 1 · Fusión: fractura localizada de bordes', cls: 'editorial', hero: 'Fusión',
  shot: 'Plano medio → inserto macro de la esquina de contacto', camera: 'Tres micro-sacudidas sincronizadas con los impactos (amortiguadas); inserto macro de 0,3 s en el 2.º contacto.',
  action: 'Dos o tres contactos escalonados entre marcos. Solo se fractura la zona de borde/esquina: fragmentos de vidrio angulares con trayectoria corta que salen de cuadro. El texto y los módulos de información NO se rompen.',
  transition: 'Las superficies quedan alineadas (P06).',
  copy: '—', sound: 'Tres impactos agrupados y contenidos (1-2-3), sin reverberación larga.',
  specs: ['007', '001', '003'], specNotes: { '007': 'impactos agrupados + asentamiento (adaptación propia, no literal de Parallel)', '001': 'marcos y perspectiva común', '003': 'el contenido conserva identidad, sin duplicados' },
  evidence: [], pending: [], notes: 'Separar visualmente esquirlas (vidrio, sin significado) de datos (unidades sólidas con ID).',
  layers: [bg('digital'), win('board', 180, 230, 420, 300, { crack: ['tr', 'br'], title: 'Board · Launch v2.0' }), win('tasks', 1000, 230, 420, 300, { crack: ['tl', 'bl'], title: 'Tasks · Launch v2.0' }),
    win('doc', 600, 200, 400, 360, { anchor: true, crack: ['tl', 'bl', 'tr', 'br'], title: 'Doc · Launch v2.0' }),
    { t: 'shards', x: 600, y: 205, dir: -2.0, n: 8, reach: 190, seed: 3 }, { t: 'shards', x: 1000, y: 205, dir: -1.1, n: 8, reach: 190, seed: 9 },
    { t: 'shards', x: 600, y: 555, dir: 2.1, n: 6, reach: 200, seed: 21 }, { t: 'shards', x: 1000, y: 555, dir: 1.0, n: 6, reach: 200, seed: 27 },
    lab(540, 150, '1', 'edit'), lab(1040, 150, '2', 'edit'), lab(1040, 590, '3', 'edit'),
    foc(560, 170, 80, 80, ''), foc(960, 170, 80, 80, ''), foc(560, 515, 80, 80, ''), foc(960, 515, 80, 80, ''),
    { t: 'text', x: 800, y: 860, text: 'Fractura SOLO en esquinas de contacto · el texto y los módulos permanecen intactos', align: 'middle', size: 22, fill: '#e4572e', weight: 700 }],
  states: [
    { label: 'Inicial · contacto 1 (izq.)', layers: [bg('digital'), win('board', 180, 230, 420, 300, { crack: ['tr'] }), win('tasks', 1040, 230, 420, 300), win('doc', 600, 200, 400, 360, { anchor: true, crack: ['tl'] }), { t: 'shards', x: 600, y: 205, dir: -2.0, n: 6, reach: 150, seed: 3 }] },
    { label: 'Intermedio · contactos 2–3', layers: [bg('digital'), win('board', 180, 230, 420, 300, { crack: ['tr', 'br'] }), win('tasks', 1000, 230, 420, 300, { crack: ['tl', 'bl'] }), win('doc', 600, 200, 400, 360, { anchor: true, crack: ['tl', 'bl', 'tr', 'br'] }), { t: 'shards', x: 1000, y: 205, dir: -1.1, n: 8, reach: 190, seed: 9 }, { t: 'shards', x: 1000, y: 555, dir: 1.0, n: 6, reach: 200, seed: 27 }] },
    { label: 'Final · bordes unidos, esquirlas fuera', layers: [bg('digital'), win('board', 200, 230, 400, 300), win('tasks', 1000, 230, 400, 300), win('doc', 600, 200, 400, 360, { anchor: true }), { t: 'shards', x: 800, y: 40, dir: -1.57, n: 4, reach: 60, seed: 5, trails: false }] },
  ] });

add({ id: 'P06', scene: '02', t0: 6.5, t1: 8.0, title: 'Espacio común: las unidades convergen al núcleo', cls: 'editorial',
  shot: 'Plano medio-general', camera: 'Dolly out corto (≈10%) para dar aire al núcleo; perspectiva común.',
  action: 'Las superficies se alinean en un plano. Las unidades semánticas (formas sólidas con ID) viajan de su origen al centro en pequeños grupos y empiezan a formar el núcleo escultórico. Las últimas esquirlas salen de cuadro, separadas de los datos.',
  transition: 'Disolución por forma: el núcleo gana volumen y luz → P07.',
  copy: 'Opcional: "Break the boundaries."', sound: 'Resolución de los impactos en un pulso que empieza a coordinarse.',
  specs: ['006', '008', '012'], specNotes: { '006': 'unidades persistentes agrupadas por significado', '008': 'revelación escalonada de grupos semánticos', '012': 'inicio del núcleo modular' },
  evidence: [], pending: [], notes: 'Metáfora explícitamente editorial: no simula importación ni migración desde software de terceros.',
  layers: [bg('digital'), { t: 'rect', x: 260, y: 170, w: 1080, h: 520, r: 14, fill: '#ffffff', opacity: .75 },
    { t: 'units', items: [
      { x: 420, y: 260, label: 'Goal', to: [800, 430] }, { x: 380, y: 520, label: 'Launch date', to: [800, 430], hi: true }, { x: 1190, y: 250, label: 'Product', to: [800, 430] },
      { x: 1230, y: 560, label: 'Launch day', to: [800, 430] }, { x: 640, y: 620, label: 'Demo', to: [800, 430] }, { x: 980, y: 640, label: 'Marketing', to: [800, 430] }] },
    { t: 'sculpt', x: 800, y: 440, s: .45, paths: false, opacity: .85 }, { t: 'shards', x: 1340, y: 170, dir: -.6, n: 4, reach: 120, seed: 31, trails: false },
    cam([1500, 820], [1560, 870], 'DOLLY OUT'), copy('Break the boundaries.', 80, 840, { size: 40, opacity: .9 }), lab(1260, 820, 'COPY OPCIONAL', 'edit')] });

/* 03 · Enter AFFiNE */
add({ id: 'P07', scene: '03', t0: 8.0, t1: 9.2, title: 'Composición escultórica modular (puente)', cls: 'editorial', hero: 'Fusión (resolución)',
  shot: 'Plano general → plano medio', camera: 'Arco breve 8–12° alrededor del núcleo y asentamiento frontal (valores de ensayo SPEC-012, no medidos de la obra).',
  action: 'Escultura terminada: DocumentCore (losa con las líneas de Launch v2.0), módulos en 3 familias de material, rutas ancladas, sombra de contacto, horizonte discreto y luz lateral.',
  transition: 'Match cut por silueta: la losa se vuelve frontal y coincide con el documento de Page (P08).',
  copy: '—', sound: 'Convergencia armónica; resolución tonal al asentarse.',
  specs: ['012', '002', '001'], specNotes: { '012': 'módulos, materialidad, luz y escala (sin botánica ni paleta de Atelier)', '002': 'capas y profundidad', '001': 'ancla central' },
  evidence: [], pending: ['Excepción 3D localizada pendiente de aprobación (control 2.5D obligatorio)'], notes: 'Representación editorial del pensamiento organizado; no es UI ni mecanismo de IA.',
  layers: [bg('sculpt'), { t: 'sculpt', x: 800, y: 470, s: 1.15, label: true }, cam([300, 720], [520, 640], 'ARCO 8–12°', { curve: [0, 80] }), lab(1260, 60, 'EDITORIAL · SPEC-012', 'edit')] });

add({ id: 'P08', scene: '03', t0: 9.2, t1: 10.0, title: 'Match cut a Page de AFFiNE', cls: 'mixto',
  shot: 'Plano frontal de lectura', camera: 'Fija, frontal. La perspectiva de la losa se aplana hasta coincidir con el documento.',
  action: 'Contorno de la losa (línea discontinua) = rectángulo del documento en Page. Aparece la UI real; la marca, solo si está presente en la UI.',
  transition: 'Corte por coincidencia de contorno y texto persistente.',
  copy: '—', sound: 'Cambio a pulso coordinado (inicio del ritmo AFFiNE).',
  specs: ['002', '003', '012'], specNotes: { '002': 'estado A Page real', '003': 'shared element: una sola instancia visible', '012': 'match cut desde la escultura' },
  evidence: ['EV-01'], pending: [], notes: 'Captura real del editor (contenido de laboratorio "Launch: Shared Inbox v2"); regrabar con Launch v2.0. Hero logo reservado al cierre.',
  layers: [bg('paper'), ev('EV-01', CROP.page), { t: 'rect', x: 380, y: 70, w: 840, h: 630, r: 8, stroke: '#2f6fde', sw: 3, dash: '14 10' }, lab(380, 720, 'CONTORNO DE LA LOSA = DOCUMENTO', 'edit'), lab(1220, 840, 'UI REAL · EV-01', 'real')] });

/* 04 · Write */
add({ id: 'P09', scene: '04', t0: 10.0, t1: 11.4, title: 'Page real: Launch v2.0', cls: 'real',
  shot: 'Plano medio frontal', camera: 'Fija; drift ≤ 2 %.', action: 'Título y primeras líneas; el cursor de Ava se sitúa al final del texto e inicia la escritura.',
  transition: 'Push-in a macro de escritura (P10).', copy: 'Opcional fuera de UI: "Write."', sound: 'Teclas selectivas sobre el pulso.',
  specs: ['005', '002'], specNotes: { '005': 'cursor ancla la acción', '002': 'UI frontal legible' },
  evidence: ['EV-01'], pending: [], notes: 'Usar el contenido final de Launch v2.0 en la regrabación.',
  layers: [bg('paper'), ev('EV-01', CROP.page), cur(918, 112, C0, { label: NAMES[0], click: true }), foc(395, 75, 560, 100, 'TÍTULO'), lab(1220, 840, 'UI REAL · EV-01', 'real')] });

add({ id: 'P10', scene: '04', t0: 11.4, t1: 13.5, title: 'El texto crece detrás de los colaboradores', cls: 'mixto',
  shot: 'Macro de la acción', camera: 'Push-in a macro; travelling lateral corto siguiendo el cursor de Leo.',
  action: 'Ava y Leo escriben a la vez en bloques distintos; el texto aparece carácter a carácter DETRÁS de cada cursor (nunca por magia). Se escriben Product · Marketing · Demo · Launch day (se reutilizan en P24–P25).',
  transition: 'Asentamiento (P11).', copy: '—', sound: 'Dos ritmos de tecleo que se coordinan.',
  specs: ['005'], specNotes: { '005': 'cursores con nombre, color estable, acción anclada' },
  evidence: ['EV-01', 'EV-15', 'CT-11'], pending: ['A3 (nombres en cursores en la app)'], notes: 'Motor verificado (sincronización + cursor remoto). Si no hay captura A3: alternativa con un cursor.',
  layers: [bg('paper'), ev('EV-01', [400, 180, 640, 360]), cur(500, 392, C0, { label: NAMES[0], s: 1.6 }), cur(612, 476, C1, { label: NAMES[1], s: 1.6 }),
    vec([560, 372], [760, 372], { label: 'el texto crece tras el cursor', w: 3 }), vec([680, 456], [860, 456], { w: 3 }),
    ev('EV-15', [400, 205, 400, 225], 1060, 640, 480, 225, { border: '#1b8a5a' }), lab(1060, 600, 'EVIDENCIA: CURSOR REMOTO REAL · EV-15', 'real'),
    lab(40, 840, 'A3 PENDIENTE: nombres', 'pend'), lab(40, 30, 'UI REAL · EV-01 + CURSORES (NOMBRES FICTICIOS)', 'mixto')] });

add({ id: 'P11', scene: '04', t0: 13.5, t1: 15.0, title: 'Hacia el selector Page / Edgeless', cls: 'mixto',
  shot: 'Plano medio', camera: 'Pull-back corto y pan hacia arriba-derecha para incluir la cabecera.',
  action: 'El texto se asienta. El cursor viaja al selector de modos. Se fija el rectángulo del documento como ancla del shared element.',
  transition: 'Continuidad de cursor (P12).', copy: '—', sound: 'Pulso estable; micro-silencio preparatorio al final.',
  specs: ['002', '003'], specNotes: { '002': 'estado A preparado', '003': 'rect fuente del shared element' },
  evidence: ['EV-01', 'CT-01'], pending: ['A1 (selector de la cabecera)'], notes: 'El selector es una recreación marcada hasta la captura A1. No inventar chrome adicional.',
  layers: [bg('paper'), ev('EV-01', CROP.pageWide, 0, 90, 1600, 810), { t: 'mock', kind: 'modeswitch', x: 1330, y: 14, w: 210, h: 64, tag: 'RECREACIÓN · A1 PENDIENTE' },
    { t: 'rect', x: 300, y: 150, w: 940, h: 640, r: 6, stroke: '#2f6fde', sw: 3, dash: '10 8' }, lab(300, 805, 'RECT ANCLA (shared element)', 'edit'), cur(1300, 160, C0, { trail: [[900, 420], [1150, 260], [1300, 160]] }), cam([700, 500], [820, 380], 'PAN')] });

/* 05 · The Infinite Unfold */
add({ id: 'P12', scene: '05', t0: 15.0, t1: 16.5, title: 'Clic real: Edgeless', cls: 'codigo',
  shot: 'Inserto macro del selector', camera: 'Fija, macro.', action: 'Clic en "Edgeless" (o Alt+S). AFFiNE cambia de vista SIN animación nativa.',
  transition: 'Corte seco de la app, cubierto por la transición editorial de P13.', copy: '—', sound: 'Clic = motivo sonoro; acento principal arranca aquí.',
  specs: ['002', '005'], specNotes: { '002': 'cambio de estado A→B', '005': 'acción precede a la reacción' },
  evidence: ['CT-01'], pending: ['A1'], notes: 'Etiqueta y posición del selector según captura A1; hasta entonces placeholder marcado.',
  layers: [bg('paper'), { t: 'mock', kind: 'modeswitch', x: 540, y: 330, w: 210, h: 64, sc: 2.5, on: 'edgeless', tag: 'RECREACIÓN · A1 PENDIENTE' }, cur(905, 420, C0, { s: 2.2, click: true }), lab(540, 560, 'Alt+S (CT-01) · cambio SIN animación nativa', 'code')] });

add({ id: 'P13', scene: '05', t0: 16.5, t1: 19.0, title: 'HERO 2 · El mismo documento se convierte en UNA nota', cls: 'mixto', hero: 'Despliegue Edgeless',
  shot: 'Plano medio en perspectiva compartida', camera: 'Retroceso suave con la superficie; perspectiva común para documento y lienzo.',
  action: 'Shared element: el documento completo pasa de Page a nota en el lienzo. Se oculta el original (máscara); hay UNA sola instancia visible; el texto es idéntico; no se divide en tarjetas.',
  transition: 'Continúa en dolly out (P14).', copy: '—', sound: 'Apertura armónica tras el acento.',
  specs: ['002', '003'], specNotes: { '002': 'estados A Page / B Edgeless reales', '003': 'extracción editorial con máscara, sin ghosting' },
  evidence: ['EV-01', 'EV-02', 'CT-02'], pending: [], notes: 'Validación F1/F2: mismo ID de bloque; el título del documento NO aparece dentro de la nota en Edgeless → el ancla de continuidad es el cuerpo del texto, no el título.',
  layers: [bg('affine'), { t: 'rect', x: 150, y: 110, w: 520, h: 330, r: 8, stroke: '#9aa0a8', sw: 2, dash: '8 8' }, lab(150, 70, 'POSICIÓN INICIAL (ORIGINAL OCULTO)', 'edit'),
    ev('EV-02', CROP.edgeNote, 660, 300, 820, 461, { tilt: -3 }), vec([420, 300], [700, 420], { label: 'shared element', curve: [0, -60] }), lab(1100, 800, 'UI REAL · EV-02', 'real')],
  states: [
    { label: 'Inicial · Page (EV-01)', layers: [bg('paper'), ev('EV-01', CROP.page)] },
    { label: 'Intermedio · una instancia en tránsito', layers: [bg('affine'), ev('EV-02', CROP.edgeNote, 380, 160, 920, 517, { tilt: -4, opacity: .95 })] },
    { label: 'Final · nota en Edgeless (EV-02)', layers: [bg('affine'), ev('EV-02', CROP.edgeFull)] },
  ] });

add({ id: 'P14', scene: '05', t0: 19.0, t1: 22.0, title: 'Dolly out: el lienzo infinito', cls: 'mixto', hero: 'Despliegue Edgeless',
  shot: 'Plano general', camera: 'Dolly out continuo (curva 25/75), sin giro. El documento queda como isla.',
  action: 'Se descubre el lienzo de puntos alrededor de la nota. Atmósfera de luz suave y espacio negativo (SPEC-012), sin fragmentar el documento ni hacer crecer notas sin causa.',
  transition: 'Hold de lectura (P15).', copy: '—', sound: 'Textura amplia, sin "whoosh" de tráiler.',
  specs: ['002', '001', '012'], specNotes: { '002': 'escala y capas', '001': 'ancla persistente', '012': 'luz y espacio, sin módulos' },
  evidence: ['EV-02'], pending: [], notes: 'Los controles reales de zoom (−, Fit to screen) permiten que el zoom out sea interacción real si se desea.',
  layers: [bg('affine'), { t: 'rect', x: 0, y: 0, w: 1600, h: 900, fill: '#eaf4fc', opacity: .35 }, ev('EV-02', CROP.edgeNote, 600, 300, 400, 225),
    { t: 'camframe', x: 380, y: 175, w: 840, h: 473, label: 'ENCUADRE P13' }, { t: 'camframe', x: 120, y: 30, w: 1360, h: 765, label: '' },
    cam([600, 300], [330, 140], 'DOLLY OUT'), cam([1000, 525], [1270, 690], ''), lab(1180, 840, 'UI REAL · EV-02', 'real')] });

add({ id: 'P15', scene: '05', t0: 22.0, t1: 24.0, title: 'Hold de lectura · herramientas visibles', cls: 'real',
  shot: 'Plano general frontal', camera: 'Fija (hold ≥ 1,8 s para el copy).', action: 'Documento real como una nota + toolbar inferior. El cursor se dirige a la herramienta Nota.',
  transition: 'Corte por acción a P16.', copy: 'Candidato: "Think beyond the page."', sound: 'Groove estable.',
  specs: ['002', '005'], specNotes: { '002': 'composición legible', '005': 'cursor hacia herramienta nativa' },
  evidence: ['EV-02'], pending: [], notes: 'Copy candidato, no claim oficial.',
  layers: [bg('affine'), ev('EV-02', CROP.edgeFull), copy('Think beyond the page.', 70, 130, { size: 58 }), cur(700, 840, C0, { trail: [[900, 600], [700, 840]] }), foc(660, 810, 120, 80, 'NOTA (N)'), lab(1180, 30, 'UI REAL · EV-02', 'real')] });

/* 06 · Connect */
add({ id: 'P16', scene: '06', t0: 24.0, t1: 25.5, title: 'Nota nueva junto al documento', cls: 'real',
  shot: 'Plano medio', camera: 'Reencuadre corto (pan ≤ 15 %) hacia la nota nueva.', action: 'Herramienta Nota (N) → clic → escribir. La nota nueva aparece a la derecha del documento.',
  transition: 'Corte por acción a P17.', copy: '—', sound: 'Ataque suave de creación.',
  specs: ['005'], specNotes: { '005': 'herramienta → clic → resultado' },
  evidence: ['EV-03', 'EV-05'], pending: [], notes: 'Nota nueva = solo Edgeless (no aparece en Page). Texto final de la nota a definir con dirección (p. ej. "Launch channels").',
  layers: [bg('affine'), ev('EV-03', CROP.edit), cur(1290, 650, C0, { click: true }), foc(1040, 560, 560, 210, 'NOTA NUEVA'), cam([700, 450], [820, 450], 'PAN'), lab(60, 840, 'UI REAL · EV-03', 'real')] });

add({ id: 'P17', scene: '06', t0: 25.5, t1: 27.0, title: 'Conector: nace en el origen, termina en el borde destino', cls: 'mixto',
  shot: 'Macro → plano general breve', camera: 'Macro siguiendo la punta del trazo; corte a plano general de 0,5 s.',
  action: 'Herramienta Conector (C): arrastre desde la nota del documento hasta la nota nueva; el trazo curvo con flecha termina en el borde.',
  transition: 'Corte a resultado estable (P18).', copy: '—', sound: '"Snap" en la conexión.',
  specs: ['005', '001'], specNotes: { '005': 'acción precede a resultado, geometría fiel', '001': 'ruta anclada entre marcos' },
  evidence: ['EV-09'], pending: ['A5 (gesto de arrastre del conector en la app)'], notes: 'Conector verificado en motor (EV-09). El solapamiento mapa/nota de EV-09 es un artefacto del laboratorio; en la regrabación, el mapa irá separado. Elementos de lienzo dibujados en <canvas>: usar captura 3× o SVG con geometría real.',
  layers: [bg('affine'), ev('EV-09', CROP.fit), cur(905, 224, C1, { label: NAMES[1] }), vec([700, 505], [890, 235], { label: 'arrastre', curve: [-60, -40] }), foc(660, 190, 290, 340, 'CONECTOR'), lab(60, 840, 'A5 PENDIENTE: gesto', 'pend'), lab(1240, 840, 'UI REAL · EV-09', 'real')] });

add({ id: 'P18', scene: '06', t0: 27.0, t1: 28.0, title: 'Resultado estable · entrada para la IA', cls: 'mixto',
  shot: 'Plano medio', camera: 'Fija; push-in muy leve hacia la nota que alimentará la IA.', action: 'Relación visible. Foco en la nota de entrada. Campo de puntos editorial muy tenue solo si mejora la jerarquía.',
  transition: 'Selección de la nota (P19).', copy: '—', sound: 'Pulso; preparación de la capa de tensión de IA.',
  specs: ['005', '006'], specNotes: { '005': 'estado estable', '006': 'campo editorial opcional (no gráfico nativo)' },
  evidence: ['EV-09'], pending: [], notes: 'Sin tiempo para una acción compleja nueva.',
  layers: [bg('affine'), ev('EV-09', CROP.fit), { t: 'dots', x: 960, y: 330, w: 560, h: 200, n: 36, groups: 3, seed: 5 }, foc(895, 155, 640, 140, 'ENTRADA DE IA'), lab(60, 840, 'PUNTOS: EDITORIAL OPCIONAL', 'edit')] });

/* 07 · Intelligence (condicional) */
add({ id: 'P19', scene: '07', t0: 28.0, t1: 29.3, title: 'Selección del contenido real + personaje en atención', cls: 'mixto',
  shot: 'Plano medio', camera: 'Push-in a la nota seleccionada.', action: 'Clic en el borde de la nota: selección real con su toolbar. El personaje editorial aparece pequeño, sin tapar texto.',
  transition: 'Macro de la acción de IA (P20).', copy: '—', sound: 'Entra la capa de tensión breve de IA.',
  specs: ['010', '011'], specNotes: { '010': 'contexto: selección real exigida por la acción', '011': 'personaje en pose de atención, fuera del chrome' },
  evidence: ['EV-06'], pending: ['A2'], notes: 'Si no se valida la IA → usar la Variante B (hoja aparte).',
  layers: [bg('affine'), ev('EV-06', CROP.displayTb), ch(1420, 640, 'attention'), lab(1150, 760, 'PERSONAJE EDITORIAL', 'edit'), foc(330, 160, 1000, 300, 'SELECCIÓN REAL'), lab(60, 840, 'UI REAL · EV-06', 'real')] });

add({ id: 'P20', scene: '07', t0: 29.3, t1: 30.8, title: 'Ask AI → Brainstorm ideas with mind map', cls: 'codigo',
  shot: 'Macro editorial de la etiqueta auténtica', camera: 'Push-in macro sobre el menú; aislar la etiqueta, después volver a la UI.',
  action: 'Botón "Ask AI" → acción "Brainstorm ideas with mind map". Sin prompt inventado.',
  transition: 'Clic → estado de espera (P21).', copy: '—', sound: 'Clic de selección; tensión breve.',
  specs: ['010', '004'], specNotes: { '010': 'invocación por la acción real', '004': 'causa → acción, foco selectivo' },
  evidence: ['CT-05', 'CT-06'], pending: ['A2'], notes: 'Etiquetas verificadas en código; aspecto de la UI recreado hasta la captura A2.',
  layers: [bg('affine'), { t: 'mock', kind: 'aimenu', x: 330, y: 110, w: 520, h: 230, sc: 1.75, tag: 'RECREACIÓN · A2 PENDIENTE' }, cur(1000, 435, C0, { s: 1.8, click: true }), foc(330, 380, 910, 80, 'ETIQUETA REAL (CT-05)'), ch(1400, 640, 'attention', { s: .9 }), lab(60, 840, 'COMPORTAMIENTO POR CÓDIGO', 'code')] });

add({ id: 'P21', scene: '07', t0: 30.8, t1: 32.0, title: 'Espera auténtica (pendiente) · personaje procesando', cls: 'codigo',
  shot: 'Plano medio', camera: 'Fija.', action: 'Panel de IA con vista previa cargando. Personaje en pose de procesamiento. Pequeña agrupación semántica editorial si cabe. Sin porcentajes ni búsquedas inventadas.',
  transition: 'Vista previa completa (P22). Compresión temporal declarada.', copy: '—', sound: 'Textura granular suave; sin "beep" por partícula.',
  specs: ['010', '011', '008'], specNotes: { '010': 'estado auténtico pendiente de A2', '011': 'pose de procesamiento', '008': 'agrupación semántica editorial (opcional)' },
  evidence: ['CT-07'], pending: ['A2 (tiempo real de espera y aspecto del panel)'], notes: 'Si la espera real es mayor que el beat: compresión temporal, nunca métrica de velocidad.',
  layers: [bg('affine'), { t: 'mock', kind: 'aipanel', x: 260, y: 90, w: 560, h: 420, sc: 1.6, progress: .4, tag: 'RECREACIÓN · A2 PENDIENTE' }, ch(1360, 640, 'processing', { s: .9 }), { t: 'dots', x: 1200, y: 200, w: 300, h: 160, n: 24, groups: 3, grouped: true, seed: 8, hiFirst: true }, lab(60, 840, 'COMPORTAMIENTO POR CÓDIGO', 'code')] });

add({ id: 'P22', scene: '07', t0: 32.0, t1: 33.0, title: 'Insert below · la cámara viaja al resultado', cls: 'codigo',
  shot: 'Plano medio → reencuadre', camera: 'Desplazamiento animado hacia la derecha (comportamiento nativo: mapa insertado ~100 px a la derecha de la selección).',
  action: 'Confirmación explícita: clic en "Insert below". El mapa aparece en el lienzo; la cámara se dirige a él; la raíz queda seleccionada.',
  transition: 'Revelado del mapa (P23).', copy: '—', sound: 'Acento secundario en la confirmación.',
  specs: ['010', '004'], specNotes: { '010': 'confirmación explícita', '004': 'resultado con foco' },
  evidence: ['CT-07'], pending: ['A2'], notes: 'Movimiento de cámara nativo (setViewportByBound animado) según código; captura pendiente.',
  layers: [bg('affine'), { t: 'mock', kind: 'aipanel', x: 120, y: 120, w: 560, h: 420, sc: 1.3, progress: 1, hi: true, tag: 'RECREACIÓN · A2 PENDIENTE' }, cur(235, 640, C0, { s: 1.6, click: true }), { t: 'camframe', x: 900, y: 160, w: 640, h: 480, label: 'DESTINO DE CÁMARA (NATIVO)' }, cam([840, 400], [960, 400], ''), lab(60, 840, 'COMPORTAMIENTO POR CÓDIGO', 'code')] });

add({ id: 'P23', scene: '07', t0: 33.0, t1: 36.0, title: 'HERO 3 · Mapa mental: raíz → ramas → hold', cls: 'mixto', hero: 'Mapa mental',
  shot: 'Plano medio → hold frontal', camera: 'Fija con micro push-in en el hold.', action: 'Revelado editorial progresivo del mapa REALMENTE obtenido (raíz, conectores, hijos) y pausa de lectura. El personaje vuelve hacia el resultado y sale de foco.',
  transition: 'Match cut editorial a Page (P24).', copy: 'Candidato: "Make connections."', sound: 'Resolución de la capa de IA.',
  specs: ['009', '011', '008'], specNotes: { '009': 'raíz → ramas → hold, sin topología inventada', '011': 'pose de resultado y salida', '008': 'revelado escalonado' },
  evidence: ['EV-09', 'CT-07'], pending: ['A2 (contenido real del mapa)'], notes: 'Mapa reconstruido en SVG con el estilo del mapa nativo real (inserto EV-09) y colocado a la derecha de la nota de entrada, como lo inserta AFFiNE (CT-07). En EV-09 el mapa se solapa con la nota: es un artefacto del laboratorio (creado por API), no un comportamiento del producto. Contenido final = captura A2. No afirmar generación instantánea.',
  layers: [bg('affine'), { t: 'note', x: 90, y: 300, w: 380, h: 150, text: ['Launch channels', 'X · Product Hunt · Email'], bold: true, sel: false }, { t: 'mindmap', x: 590, y: 170, s: 1.55, progress: 1 }, ch(1420, 640, 'result', { opacity: .55 }),
    ev('EV-09', [430, 450, 290, 163], 40, 620, 340, 191, { border: '#1b8a5a' }), lab(40, 580, 'ESTILO NATIVO REAL · EV-09', 'real'), copy('Make connections.', 1100, 840, { size: 48, align: 'middle' }), lab(40, 30, 'RECONSTRUCCIÓN SVG · contenido final: A2', 'edit')],
  states: [
    { label: 'Raíz', layers: [bg('affine'), { t: 'mindmap', x: 300, y: 250, s: 1.6, progress: .15 }] },
    { label: 'Conectores + ramas', layers: [bg('affine'), { t: 'mindmap', x: 300, y: 250, s: 1.6, progress: .65 }] },
    { label: 'Hold (resultado)', layers: [bg('affine'), { t: 'mindmap', x: 300, y: 250, s: 1.6, progress: 1 }] },
  ] });

/* 08 · Execute */
add({ id: 'P24', scene: '08', t0: 36.0, t1: 37.0, title: 'Match cut editorial: etiqueta del mapa → párrafos', cls: 'mixto',
  shot: 'Inserto → plano medio', camera: 'Match cut por posición de la palabra "Launch day".', action: 'Corte explícito de una etiqueta del mapa a los párrafos del mismo proyecto en Page. NO es un morph de rama a fila: son representaciones distintas.',
  transition: 'Match cut.', copy: '—', sound: 'Corte rítmico en tiempo fuerte.',
  specs: ['003', '005'], specNotes: { '003': 'identidad del contenido entre representaciones', '005': 'continuidad de acción' },
  evidence: ['EV-09', 'EV-13'], pending: [], notes: 'Requiere que los párrafos existan desde P10 (continuidad propuesta).',
  layers: [bg('paper'), ev('EV-09', [180, 450, 560, 315], 40, 160, 700, 394, { opacity: .9 }), ev('EV-13', CROP.select, 820, 160, 740, 416), vec([640, 430], [880, 370], { label: 'MATCH CUT', curve: [0, -80] }), lab(40, 600, 'EDITORIAL', 'edit'), lab(1300, 600, 'UI REAL · EV-13', 'real')] });

add({ id: 'P25', scene: '08', t0: 37.0, t1: 38.5, title: 'Seleccionar bloques → Create Table', cls: 'real',
  shot: 'Plano medio', camera: 'Push-in al botón; vuelta a plano medio para ver las filas.', action: 'Selección de los párrafos → botón "Create Table" en la toolbar → cada párrafo es una fila.',
  transition: 'Corte a la barra de vistas (P26).', copy: '—', sound: 'Clic + asentamiento.',
  specs: ['005', '003'], specNotes: { '005': 'cursor → botón → resultado', '003': 'los bloques se mueven a la tabla (mismo contenido)' },
  evidence: ['EV-13', 'EV-14', 'CT-09'], pending: [], notes: 'Antes/después reales.',
  layers: [bg('paper'), ev('EV-13', CROP.select), cur(835, 160, C0, { s: 1.5, click: true }), foc(790, 120, 90, 80, 'Create Table'), lab(1240, 840, 'UI REAL · EV-13', 'real')],
  states: [
    { label: 'Antes · selección (EV-13)', layers: [bg('paper'), ev('EV-13', CROP.select)] },
    { label: 'Después · tabla (EV-14)', layers: [bg('paper'), ev('EV-14', CROP.table)] },
  ] });

add({ id: 'P26', scene: '08', t0: 38.5, t1: 40.0, title: '+ → Kanban View', cls: 'real',
  shot: 'Inserto del menú → plano medio', camera: 'Push-in al menú; corte a plano medio del tablero.', action: '"+" → "Kanban View". Se crea "Status" con Todo / In Progress / Done (+ No Status).',
  transition: 'Corte a hold (P27).', copy: '—', sound: 'Clic; las columnas entran con stagger discreto.',
  specs: ['005', '006'], specNotes: { '005': 'acción real', '006': 'agrupación por significado (estado)' },
  evidence: ['EV-11', 'EV-12'], pending: [], notes: 'Etiquetas reales: "Todo", "In Progress" (no "To do / In progress").',
  layers: [bg('paper'), ev('EV-11', CROP.views), cur(820, 335, C0, { s: 1.5, click: true }), foc(395, 300, 720, 76, 'Kanban View'), lab(1240, 840, 'UI REAL · EV-11', 'real')],
  states: [
    { label: 'Menú de vistas (EV-11)', layers: [bg('paper'), ev('EV-11', CROP.views)] },
    { label: 'Kanban con Status automático (EV-12)', layers: [bg('paper'), ev('EV-12', CROP.kanban)] },
  ] });

add({ id: 'P27', scene: '08', t0: 40.0, t1: 41.0, title: 'Hold del tablero', cls: 'real',
  shot: 'Plano medio frontal', camera: 'Fija.', action: 'Lectura del tablero. Sin arrastre de tarjetas mientras A4 no esté verificado en la app; nada se completa solo.',
  transition: 'Transición por encuadre del mismo proyecto (P28).', copy: 'Candidato: "Turn ideas into action."', sound: 'Pulso hacia resolución.',
  specs: ['006', '005'], specNotes: { '006': 'estructura legible', '005': 'sin movimiento sin causa' },
  evidence: ['EV-12'], pending: ['A4 (arrastre de tarjeta)'], notes: 'Si A4 se verifica, se puede añadir un único arrastre con cursor visible.',
  layers: [bg('paper'), ev('EV-12', CROP.kanban), copy('Turn ideas into action.', 800, 860, { size: 46, align: 'middle' }), lab(40, 790, 'A4 PENDIENTE: sin arrastre', 'pend'), lab(1240, 30, 'UI REAL · EV-12', 'real')] });

/* 09 · The Flow */
add({ id: 'P28', scene: '09', t0: 41.0, t1: 42.0, title: 'Vista general coherente del espacio', cls: 'mixto',
  shot: 'Plano general', camera: 'Dolly out final lento ("Fit to screen" real).', action: 'Documento como nota + conector + nota + mapa mental en el mismo lienzo (combinación real, EV-09). Motivo modular mínimo de luz.',
  transition: 'Fundido de luz hacia el cierre (P29).', copy: '—', sound: 'Resolución musical inicia.',
  specs: ['001', '012'], specNotes: { '001': 'sistema coherente de marcos y rutas', '012': 'recurrencia mínima de luz/materialidad' },
  evidence: ['EV-09', 'EV-10'], pending: [], notes: 'Combinación real (EV-09/EV-10): la base de datos vive dentro de la nota del documento y también se ve en el lienzo. El solapamiento mapa/nota de EV-09 es un artefacto del laboratorio: la regrabación debe mostrar el mapa a la derecha de la nota. No fabricar una pantalla conjunta imposible.',
  layers: [bg('affine'), ev('EV-09', CROP.fit, 200, 110, 1200, 675), { t: 'camframe', x: 200, y: 110, w: 1200, h: 675, label: 'FIT TO SCREEN' }, cam([800, 450], [1500, 860], 'DOLLY OUT'), lab(60, 840, 'UI REAL · EV-09', 'real')] });

add({ id: 'P29', scene: '09', t0: 42.0, t1: 45.0, title: 'Cierre: marca y mensaje', cls: 'editorial',
  shot: 'Plano frontal', camera: 'Fija; hold ≥ 3 s.', action: 'Logo (asset oficial pendiente) y mensaje final. Aviso de concepto independiente en el caso de estudio y descripción.',
  transition: 'Fin.', copy: 'Baseline: "One space for every shape of an idea."', sound: 'Resolución final; sin voz.',
  specs: ['012', '001'], specNotes: { '012': 'luz/materialidad como lenguaje, no nuevo efecto', '001': 'composición de ancla' },
  evidence: [], pending: ['Asset oficial de logo y normas de marca'], notes: 'El copy baseline tiene 8 palabras: conflicto con la regla de ≤ 5 palabras de estrategia.md (ver decision-log).',
  layers: [bg('sculpt'), { t: 'mock', kind: 'logo', x: 560, y: 230, w: 480, h: 150, tag: 'LOGO OFICIAL PENDIENTE' }, copy('One space for every shape of an idea.', 800, 520, { size: 52, align: 'middle' }), { t: 'text', x: 800, y: 840, text: 'Unofficial concept. Not affiliated with AFFiNE.', align: 'middle', size: 18, fill: '#8e8d91' }] });

/* ---------- Variante B (sin IA): mapa mental nativo manual ---------- */
const VARB = [
  { id: 'P19B', t0: 28.0, t1: 29.3, title: 'Herramienta de mapa mental nativa', cls: 'real', shot: 'Plano medio', camera: 'Push-in a la toolbar.', action: 'Cursor abre el grupo de mapa mental de la toolbar: 5 estilos reales.', copy: '—', sound: 'Clic.', specs: ['005', '009'], evidence: ['EV-10'], pending: [],
    layers: [bg('affine'), ev('EV-10', CROP.mmTool), cur(760, 700, C0, { s: 1.4, click: true }), foc(560, 610, 560, 160, '5 ESTILOS NATIVOS'), lab(1240, 840, 'UI REAL · EV-10', 'real')] },
  { id: 'P20B', t0: 29.3, t1: 30.8, title: 'Clic en el lienzo · raíz', cls: 'mixto', shot: 'Plano medio', camera: 'Fija.', action: 'Clic en el lienzo junto a la nota; escribir la raíz "Launch v2.0".', copy: '—', sound: 'Tecleo.', specs: ['009', '005'], evidence: ['EV-10'], pending: [],
    layers: [bg('affine'), { t: 'mindmap', x: 520, y: 300, s: 1.6, progress: .1 }, cur(780, 470, C0, { label: NAMES[0] }), lab(60, 840, 'RECONSTRUCCIÓN SVG (geometría EV-09)', 'edit')] },
  { id: 'P21B', t0: 30.8, t1: 33.0, title: 'Tab: ramas una a una', cls: 'mixto', shot: 'Plano medio', camera: 'Seguimiento leve del nodo activo.', action: 'Tab crea hijos; se escriben Product, Marketing, Demo, Launch day (construcción manual real).', copy: '—', sound: 'Ataques suaves por nodo.', specs: ['009', '005'], evidence: ['EV-09'], pending: [],
    layers: [bg('affine'), { t: 'mindmap', x: 420, y: 230, s: 1.6, progress: .65 }, cur(1100, 470, C0, { label: NAMES[0] }), lab(60, 840, 'Tab = nodo hijo (código de atajos)', 'code')] },
  { id: 'P22B', t0: 33.0, t1: 36.0, title: 'Hold del mapa construido', cls: 'mixto', shot: 'Plano medio frontal', camera: 'Fija; micro push-in.', action: 'Resultado real y legible. Sin personaje de IA (no se exhibe IA).', copy: 'Candidato: "Make connections."', sound: 'Resolución.', specs: ['009', '008'], evidence: ['EV-09'], pending: [],
    layers: [bg('affine'), { t: 'mindmap', x: 420, y: 170, s: 1.6, progress: 1 }, ev('EV-09', [430, 450, 290, 163], 40, 620, 340, 191, { border: '#1b8a5a' }), lab(40, 580, 'ESTILO NATIVO REAL · EV-09', 'real'), copy('Make connections.', 1100, 840, { size: 48, align: 'middle' })] },
];

/* ---------- Lámina atmosférica ---------- */
const ATMOS = [
  { id: 'AT1', title: 'Realidad física breve', note: 'Escritorio sobrio, superficies mate, luz lateral amplia, sombra de contacto; pantalla como portal.', layers: [bg('room'), { t: 'desk', screenLayers: [bg('digital'), win('doc', 560, 200, 480, 380, { anchor: true })] }] },
  { id: 'AT2', title: 'Entorno digital tenso', note: 'Frames rígidos, perspectiva común, densidad y oclusión; tensión por contraste, no por cambio dark→light.', layers: [bg('digital'), win('board', 110, 160, 470, 330, { tilt: 6, blur: 1 }), win('tasks', 1030, 190, 460, 330, { tilt: -6, blur: 1 }), win('doc', 560, 230, 500, 400, { anchor: true, crack: ['tr'] }), { t: 'shards', x: 1060, y: 230, dir: -.8, n: 5, reach: 120, seed: 4 }] },
  { id: 'AT3', title: 'Espacio AFFiNE abierto', note: 'Blanco, grid de puntos real, espacio negativo, UI legible; un acento (#1E96EB) para foco/acción.', layers: [bg('affine'), ev('EV-02', CROP.edgeNote, 560, 260, 480, 270), { t: 'rect', x: 0, y: 0, w: 1600, h: 900, fill: '#eaf4fc', opacity: .25 }] },
  { id: 'AT4', title: 'Escultura modular (SPEC-012)', note: 'Losa ancla + 3 familias de material (mate, satinado, acento suave), sombras suaves, horizonte discreto. Sin botánica ni paleta de Atelier.', layers: [bg('sculpt'), { t: 'sculpt', x: 800, y: 470, s: 1.05 }] },
];

module.exports = { FPS, SPECS, SCENES, PANELS: P, VARB, ATMOS, NAMES };
