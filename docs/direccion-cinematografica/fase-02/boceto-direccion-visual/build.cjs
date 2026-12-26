// Tablero visual de la dirección visual (fase 02). Generado por código, sin IA.
const fs=require('fs');
const FONTS=process.argv[2]; // ruta a @toeverything/theme/fonts (copia local de solo lectura)
const C={bg:'#07080B',doc:'#8C7BFF',draw:'#FF9F43',task:'#2ED573',chat:'#FF6B9A',brand:'#1E96EB',grid:'#E6E6E6',white:'#FFFFFF',bad:'#FF4757',ink:'#1B1D22'};
const W=500,H=281;
const font=`@font-face{font-family:Inter;src:url(file://${FONTS}/inter/Inter-VariableFont_slnt,wght.ttf);font-weight:1 999}
@font-face{font-family:Kalam;src:url(file://${FONTS}/kalam/Kalam-Bold.ttf)}
@font-face{font-family:Serif4;src:url(file://${FONTS}/source-serif-4/SourceSerif4-SemiBold.ttf)}
@font-face{font-family:Plex;src:url(file://${FONTS}/ibm-plex-mono/IBMPlexMono-Bold.ttf)}`;
const cursor=(x,y,c,kind='doc',s=1)=>{const base=`<path d="M0 0 L0 16 L4 12 L7 19 L10 18 L7 11 L12 11 Z" fill="${c}" stroke="#000" stroke-width="0.8"/>`;
 const extra={doc:`<rect x="14" y="2" width="1.6" height="12" fill="${c}"/>`,draw:`<circle cx="15" cy="15" r="2.5" fill="${c}"/>`,task:`<path d="M13 12 l2 2 l4 -5" stroke="${c}" stroke-width="1.6" fill="none"/>`,chat:`<rect x="13" y="8" width="9" height="6" rx="3" fill="${c}"/>`}[kind];
 return `<g transform="translate(${x},${y}) scale(${s})">${base}${extra}</g>`};
const glow=(x,y,r,c,o=0.35)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}" filter="url(#blur)"/>`;
const defs=`<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter><filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter></defs>`;
const win=(x,y,w,h,c,title,body='',fill='#12141A')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${c}" stroke-width="1.2"/><circle cx="${x+9}" cy="${y+9}" r="2.2" fill="${c}"/><text x="${x+17}" y="${y+12}" font-size="8" fill="${c}" font-family="Inter">${title}</text>${body}`;
// --- Frame 1: letras vivas
const f1=`<rect width="${W}" height="${H}" fill="${C.bg}"/>${glow(250,140,120,C.doc,0.12)}
<g font-size="27" transform="translate(28,152)">
<text x="0" y="0" font-family="Kalam" fill="${C.draw}">Ideas</text>
<text x="78" y="0" font-family="Inter" font-weight="600" fill="#fff">don't</text><rect x="152" y="-22" width="2" height="27" fill="${C.doc}"/>
<rect x="166" y="-28" width="72" height="38" fill="#FFE58A" transform="rotate(-3 202 -9)"/><text x="172" y="0" font-family="Serif4" fill="${C.ink}" transform="rotate(-3 202 -9)">come</text>
<rect x="240" y="-19" width="17" height="17" rx="3" fill="none" stroke="${C.task}" stroke-width="2"/><path d="M243 -11 l4 4 l7 -9" stroke="${C.task}" stroke-width="2.4" fill="none"/>
<text x="263" y="0" font-family="Plex" fill="${C.task}" font-size="24">in one</text>
<rect x="360" y="-27" width="88" height="37" rx="18" fill="${C.chat}" opacity="0.18" stroke="${C.chat}"/><text x="370" y="0" font-family="Inter" font-weight="500" fill="${C.chat}">shape.</text>
</g>${cursor(150,170,C.doc,"doc")}`;
// --- Frame 2: cuatro pantallas + agentes
const pos=[[30,25,C.doc,'Doc','doc'],[290,25,C.draw,'Draw','draw'],[30,150,C.task,'Task','task'],[290,150,C.chat,'Chat','chat']];
const bodies={Doc:`<rect x="45" y="55" width="110" height="5" rx="2" fill="#fff" opacity=".8"/><rect x="45" y="68" width="150" height="3" fill="#fff" opacity=".3"/><rect x="45" y="77" width="130" height="3" fill="#fff" opacity=".3"/>`,
 Draw:`<path d="M310 80 q30 -30 60 0 t60 -10" stroke="${C.draw}" stroke-width="2" fill="none"/><rect x="420" y="55" width="40" height="28" fill="#FFE58A" opacity=".8"/>`,
 Task:`<rect x="45" y="178" width="55" height="70" rx="4" fill="none" stroke="${C.task}" opacity=".6"/><rect x="108" y="178" width="55" height="70" rx="4" fill="none" stroke="${C.task}" opacity=".6"/><rect x="50" y="186" width="45" height="14" rx="3" fill="${C.task}" opacity=".35"/>`,
 Chat:`<rect x="305" y="180" width="110" height="20" rx="10" fill="${C.chat}" opacity=".25"/><rect x="340" y="208" width="120" height="20" rx="10" fill="#fff" opacity=".12"/>`};
const f2=`<rect width="${W}" height="${H}" fill="${C.bg}"/>`+pos.map(([x,y,c,n,k])=>glow(x+90,y+50,70,c,0.18)+win(x,y,180,106,c,n,bodies[n])+cursor(x+150,y+70,c,k,1.2)).join('');
// --- Frame 3: vacío / vértigo
const f3=`<rect width="${W}" height="${H}" fill="${C.bg}"/>`+pos.map(([x,y,c],i)=>{const cx=250+(x+90-250)*0.55,cy=140+(y+53-140)*0.55;return `<rect x="${cx-27}" y="${cy-16}" width="54" height="32" rx="4" fill="none" stroke="${c}" opacity=".5"/><line x1="${cx}" y1="${cy}" x2="${250+(x+90-250)*1.4}" y2="${140+(y+53-140)*1.4}" stroke="${c}" stroke-dasharray="2 5" opacity=".35"/>`}).join('')+`<text x="250" y="270" text-anchor="middle" font-family="Inter" font-size="9" fill="#555">todo se aleja · la cámara avanza · silencio</text>`;
// --- Frame 4: la onda sobre la retícula real
let dots='';const cx=250,cy=150,R=150,wd=42;
for(let y=6;y<H;y+=12)for(let x=6;x<W;x+=12){const r=Math.hypot(x-cx,(y-cy)*1.25);const d=r-R;
 if(d>wd*1.6)continue;const h=Math.exp(-(d*d)/(2*wd*wd))*14;const slope=-d/(wd*wd)*h;
 const shade=Math.max(0,Math.min(1,0.5+slope*0.06));const col=`rgb(${Math.round(200-70*shade)},${Math.round(200-70*shade)},${Math.round(205-70*shade)})`;
 dots+=`<circle cx="${x}" cy="${(y-h).toFixed(1)}" r="${(1.1+h*0.12).toFixed(2)}" fill="${col}"/>`;}
const f4=`<rect width="${W}" height="${H}" fill="${C.bg}"/><defs><radialGradient id="front" cx="${cx}" cy="${cy}" r="${R+wd*1.6}" gradientUnits="userSpaceOnUse"><stop offset="0.75" stop-color="#fff"/><stop offset="0.9" stop-color="#e9eef5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="${cx}" cy="${cy}" rx="${R+wd*1.5}" ry="${(R+wd*1.5)/1.25}" fill="url(#front)"/>${dots}
<ellipse cx="${cx}" cy="${cy-4}" rx="${R}" ry="${R/1.25}" fill="none" stroke="${C.brand}" stroke-width="1.5" opacity=".55" filter="url(#soft)"/>`;
// --- Frame 5: lienzo vivo con UI y agentes
let g='';for(let y=10;y<H;y+=16)for(let x=10;x<W;x+=16)g+=`<circle cx="${x}" cy="${y}" r="1" fill="${C.grid}"/>`;
const f5=`<rect width="${W}" height="${H}" fill="#fff"/>${g}
<rect x="120" y="60" width="260" height="150" rx="8" fill="#fff" stroke="#e3e3e3"/><text x="140" y="92" font-family="Inter" font-weight="700" font-size="15" fill="${C.ink}">Product plan</text>
<rect x="140" y="104" width="190" height="4" rx="2" fill="#d8d8d8"/><rect x="140" y="114" width="160" height="4" rx="2" fill="#d8d8d8"/>
<rect x="140" y="132" width="60" height="58" rx="5" fill="#f5f7fa" stroke="#e3e3e3"/><rect x="208" y="132" width="60" height="58" rx="5" fill="#f5f7fa" stroke="#e3e3e3"/><rect x="276" y="132" width="60" height="58" rx="5" fill="#f5f7fa" stroke="#e3e3e3"/><rect x="282" y="140" width="48" height="12" rx="3" fill="${C.brand}" opacity=".85"/>
${cursor(355,95,'#6f5fe0','doc')}${cursor(95,150,'#e08a2f','draw')}${cursor(300,200,'#22b45f','task')}${cursor(395,170,'#e0557f','chat')}`;
// --- Frame 6: palabra → UI
const f6=`<rect width="${W}" height="${H}" fill="#fff"/>${g}<text x="70" y="150" font-family="Inter" font-weight="650" font-size="34" fill="${C.ink}">Write</text><text x="172" y="150" font-family="Inter" font-weight="650" font-size="34" fill="${C.ink}" opacity=".35">it.</text>
<path d="M175 140 C 240 140, 250 100, 300 95" stroke="${C.brand}" stroke-dasharray="3 4" fill="none"/>
<rect x="300" y="60" width="160" height="150" rx="8" fill="#fff" stroke="#e3e3e3"/><text x="314" y="88" font-family="Inter" font-weight="700" font-size="13" fill="${C.ink}">Write</text>${[0,1,2,3,4].map(i=>`<rect x="314" y="${100+i*12}" width="${120-i*12}" height="4" rx="2" fill="#d8d8d8"/>`).join('')}
<text x="250" y="262" text-anchor="middle" font-family="Inter" font-size="9" fill="#888">la palabra no desaparece: se convierte en el bloque real</text>`;
const frames=[['1 · Oscuridad viva — letras vivas','0–3 s',f1],['2 · Cuatro pantallas y agentes','3–8 s',f2],['3 · Vacío (vértigo)','16–19 s',f3],['4 · La onda sobre la retícula real','19–22 s',f4],['5 · Lienzo vivo (azul de marca aparece)','22 s →',f5],['6 · Palabra → interfaz','funciones',f6]];
const frameHtml=frames.map(([t,tc,s])=>`<div class="c"><div class="h"><b>${t}</b><span>${tc}</span></div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}${s}</svg></div>`).join('');
const sw=(name,hex,note,dark)=>`<div class="sw"><div class="chip" style="background:${hex};${dark?'border:1px solid #333':''}"></div><b>${name}</b><code>${hex}</code><small>${note}</small></div>`;
const html=`<!doctype html><meta charset="utf-8"><style>${font}
body{background:#0d0e12;color:#e8eaf0;font-family:Inter,sans-serif;margin:28px;width:1560px}h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;margin:28px 0 10px;color:#cfd3dc;border-top:1px solid #222;padding-top:16px}.k{color:#8a90a0;font-size:12px}
.g{display:grid;grid-template-columns:repeat(3,${W}px);gap:18px}.c{background:#15171d;border-radius:10px;padding:10px}.h{display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px}.h span{color:#8a90a0}
.row{display:flex;gap:14px;flex-wrap:wrap}.sw{background:#15171d;border-radius:10px;padding:10px;width:170px;font-size:12px}.chip{height:54px;border-radius:6px;margin-bottom:8px}.sw code{display:block;color:#9aa;margin:2px 0}.sw small{color:#8a90a0}
.type{background:#07080B;border-radius:10px;padding:26px 30px;font-size:58px;display:flex;align-items:center;gap:18px}.spec{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:10px;font-size:12px;color:#aab}.spec div{background:#15171d;border-radius:8px;padding:10px}
.bar{display:flex;height:34px;border-radius:6px;overflow:hidden;font-size:10px}.bar div{display:flex;align-items:center;justify-content:center;color:#000;font-weight:600}</style>
<h1>AFFiNE · Dirección visual (fase 02) · tablero</h1><div class="k">Generado con código (SVG + fuentes reales de AFFiNE). Composición y lenguaje, no el estilo final ni la UI exacta.</div>
<h2>A · Arco de luz y momentos clave</h2><div class="g">${frameHtml}</div>
<h2>B · Color</h2><div class="row">${sw('Fondo oscuro',C.bg,'bloques 1–5',true)}${sw('Doc','#8C7BFF','índigo · no es azul de marca')}${sw('Draw','#FF9F43','rotulador')}${sw('Task','#2ED573','avance')}${sw('Chat','#FF6B9A','aviso')}${sw('Error (caos)',C.bad,'solo copias desactualizadas')}${sw('Azul AFFiNE',C.brand,'EXCLUSIVO desde la onda')}${sw('Lienzo','#FFFFFF','fondo AFFiNE',true)}${sw('Retícula',C.grid,'edgelessGrid (token real)',true)}</div>
<h2>C · Tipografía (fuentes incluidas en AFFiNE · licencia SIL OFL)</h2>
<div class="type"><span style="font-family:Kalam;color:${C.draw}">Ideas</span><span style="font-family:Inter;font-weight:600">don't<span style="display:inline-block;width:4px;height:54px;background:${C.doc};vertical-align:middle;margin-left:3px"></span></span><span style="font-family:Serif4;color:${C.ink};background:#FFE58A;padding:0 12px;transform:rotate(-3deg);display:inline-block">come</span><span style="font-family:Plex;color:${C.task};font-size:50px">☑ in one</span><span style="font-family:Inter;font-weight:500;color:${C.chat};border:2px solid ${C.chat};border-radius:40px;padding:0 22px">shape.</span></div>
<div class="spec"><div><b style="font-family:Kalam;font-size:18px;color:${C.draw}">Kalam</b><br>a mano · Draw</div><div><b style="font-size:18px">Inter</b><br>tecleada · Doc · textos de funciones</div><div><b style="font-family:Serif4;font-size:18px">Source Serif 4</b><br>nota adhesiva</div><div><b style="font-family:Plex;font-size:18px;color:${C.task}">IBM Plex Mono</b><br>casilla · Task</div><div><b style="font-size:18px;color:${C.chat}">Inter Medium</b><br>burbuja · Chat</div></div>
<div style="background:#fff;border-radius:10px;padding:22px 30px;margin-top:12px;color:${C.ink};font-size:44px;font-weight:650">Write it. <span style="opacity:.35">Draw it.</span> <span style="opacity:.2">Plan it.</span> <span style="font-size:14px;font-weight:400;color:#888">— Inter Semibold · 2–3 palabras · mínimo 0,6 s en pantalla</span></div>
<h2>D · Cursores de los agentes (forma + color, por accesibilidad)</h2>
<svg width="1500" height="110" style="background:#07080B;border-radius:10px">${[['Doc · recto, constante',C.doc,'doc'],['Draw · en arcos',C.draw,'draw'],['Task · saltos precisos',C.task,'task'],['Chat · nervioso',C.chat,'chat']].map(([n,c,k],i)=>{const x=60+i*370;const trail={doc:`<line x1="${x-50}" y1="55" x2="${x-4}" y2="55" stroke="${c}" stroke-width="2"/>`,draw:`<path d="M${x-60} 70 q20 -40 50 -15" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`,task:[0,1,2].map(j=>`<circle cx="${x-50+j*15}" cy="58" r="2.5" fill="${c}"/>`).join(''),chat:[0,1,2].map(j=>`<rect x="${x-55+j*16}" y="${48+(j%2)*10}" width="6" height="6" fill="${c}" opacity="${0.3+j*0.3}"/>`).join('')}[k];return trail+cursor(x,40,c,k,2)+`<text x="${x+40}" y="62" font-family="Inter" font-size="14" fill="${c}">${n}</text>`}).join('')}</svg>
<h2>E · Cámara y ritmo (60 s · ~120 BPM)</h2>
<div class="bar">${[['Letras',3,'#8C7BFF'],['Pantallas',2,'#FF9F43'],['Agentes',3,'#2ED573'],['Caos',8,'#FF6B9A'],['Vértigo',3,'#444'],['Onda',3,'#1E96EB'],['Funciones (selección base)',25,'#9fd0f5'],['CTA (en espera)',13,'#cfd8e3']].map(([n,d,c])=>`<div style="flex:${d};background:${c}">${n} · ${d}s</div>`).join('')}</div>
<svg width="1500" height="200" style="margin-top:12px;background:#15171d;border-radius:10px">
<text x="20" y="24" font-family="Inter" font-size="13" fill="#cfd3dc">Vértigo (vista lateral)</text>
<rect x="40" y="90" width="22" height="16" fill="#888"/><path d="M62 98 L200 50 M62 98 L200 146" stroke="#666" stroke-dasharray="3 3"/><path d="M110 98 L260 30 M110 98 L260 166" stroke="${C.brand}"/><rect x="110" y="90" width="22" height="16" fill="${C.brand}"/><line x1="64" y1="120" x2="108" y2="120" stroke="#aaa" marker-end="url(#a)"/><text x="60" y="140" font-family="Inter" font-size="10" fill="#aaa">cámara avanza · FOV 35°→75°</text>
${[300,340,380,420].map((x,i)=>`<rect x="${x}" y="${70+i*4}" width="10" height="${56-i*8}" fill="${[C.doc,C.draw,C.task,C.chat][i]}" opacity=".7"/><line x1="${x+12}" y1="${98}" x2="${x+40}" y2="98" stroke="#555" stroke-dasharray="2 3"/>`).join('')}<text x="300" y="160" font-family="Inter" font-size="10" fill="#aaa">las capas se alejan en Z</text>
<text x="620" y="24" font-family="Inter" font-size="13" fill="#cfd3dc">La onda (perfil del fondo en el tiempo)</text>
${[0,1,2,3].map(i=>{const y=60+i*36,x0=640;let p=`M${x0} ${y}`;for(let x=0;x<380;x+=4){const d=x-(40+i*100);p+=` L${x0+x} ${(y-Math.exp(-(d*d)/800)*(22-i*5)).toFixed(1)}`}return `<path d="${p}" stroke="${i==3?'#888':C.brand}" fill="none" stroke-width="1.6"/><text x="1030" y="${y+3}" font-family="Inter" font-size="10" fill="#aaa">${['nace en el centro','se expande','se amortigua','se asienta plano'][i]}</text>`}).join('')}
<text x="1180" y="24" font-family="Inter" font-size="13" fill="#cfd3dc">Reglas</text>${['Un movimiento por plano','Cortes en el golpe','Lento solo: vértigo + onda','≤ 3 destellos/s','Cámara por fotograma (determinista)'].map((t,i)=>`<text x="1180" y="${54+i*26}" font-family="Inter" font-size="12" fill="#e8eaf0">• ${t}</text>`).join('')}
<defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#aaa"/></marker></defs></svg>`;
fs.writeFileSync('direccion-visual.html',html);
