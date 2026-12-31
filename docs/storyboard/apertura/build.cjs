// Apertura P01–P03 (0–5 s): entorno → push-in → entrada a la pantalla → negro atmosférico. Bocetos con perspectiva real.
const fs=require('fs');
const C={doc:'#8C7BFF',draw:'#FF9F43',task:'#2ED573',chat:'#FF6B9A',coral:'#F26B5B'};
const W=640,H=360, F=35; const vfov=2*Math.atan(12/F), K=(H/2)/Math.tan(vfov/2);
const SZ=-0.15; // plano de la pantalla
// ---- Curva de cámara (distancia d a la pantalla) ----
// Velocidad percibida r(t) = crecimiento logarítmico de la pantalla por segundo, con transiciones suaves (slow in/out).
const sm=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const R_A=0.55,R_B=0.30,T1=1.3,T2=1.9,TC=2.55,D0=2.75;
const rOf=t=>R_A+(R_B-R_A)*sm(T1,T2,t);
const DT=1/600;let _d=D0;const tab=[];for(let t=0;t<=TC+1e-9;t+=DT){tab.push(_d);_d*=Math.exp(-rOf(t)*DT)}
const dC=tab[tab.length-1], v0=rOf(TC)*dC, tau=3-TC, aC=2*((dC+0.10)-v0*tau)/(tau*tau);
function dist(t){ if(t<=TC) return tab[Math.min(tab.length-1,Math.round(t/DT))]; const u=Math.min(t,3)-TC; return dC-v0*u-aC*u*u/2; }
function camAt(t){const d=dist(t),s=Math.min(1,t/2.6);return {pos:[0.12*(1-s),1.31-0.06*s,SZ+d],tgt:[0,1.25,SZ],focus:Math.max(0.05,d)}}
// ---- Proyección ----
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
function mk(c){const fw=nrm(sub(c.tgt,c.pos)),r=nrm(cross(fw,[0,1,0])),u=cross(r,fw);return{...c,P(p){const d=sub(p,c.pos),z=dot(d,fw);if(z<0.03)return null;return[W/2+dot(d,r)/z*K,H/2-dot(d,u)/z*K,z]},blur(z){return Math.min(7,3.75*F*F/1000*Math.abs(1/c.focus-1/z))}}}
let fid=0;
function poly(cm,pts,fill,ex=''){const q=pts.map(p=>cm.P(p));if(q.some(v=>!v))return null;const z=q.reduce((s,v)=>s+v[2],0)/q.length;return{z,s:`<polygon points="${q.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ')}" fill="${fill}" ${ex}/>`}}
const rectZ=(x0,y0,x1,y1,z)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]], rectY=(x0,z0,x1,z1,y)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]];
function box(x0,y0,z0,x1,y1,z1,top,front,side){return[[rectY(x0,z0,x1,z1,y1),top],[rectZ(x0,y0,x1,y1,z1),front],[[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],side||front],[[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],side||front]]}
function scene(t){const L=[];const add=(pts,f,ex)=>L.push([pts,f,ex]);
 add(rectZ(-3,0,3,3.2,-0.56),'#ECE8E3');                                        // pared cálida
 // póster propio: cuatro formas = cuatro modos (no copia la referencia)
 add(rectZ(0.55,1.20,1.08,1.92,-0.55),'#F7F3EE','stroke="#d8d0c6" stroke-width="2"'); 
 add(rectZ(0.62,1.62,0.78,1.82,-0.548),C.doc); add(rectZ(0.85,1.62,1.01,1.82,-0.548),C.draw);
 add(rectZ(0.62,1.30,0.78,1.50,-0.548),C.task); add(rectZ(0.85,1.30,1.01,1.50,-0.548),C.chat);
 add(rectZ(-1.08,1.05,-0.58,1.62,-0.55),'#d9d4ce');                              // rejilla
 add(rectZ(-0.98,1.18,-0.76,1.46,-0.545),'#fff'); for(let i=0;i<4;i++)add(rectZ(-0.95,1.40-i*0.06,-0.95+0.10+((i*7)%5)*0.02,1.415-i*0.06,-0.544),C.draw); // boceto (Draw)
 L.push(...box(-1.12,1.86,-0.56,-0.40,1.90,-0.36,C.coral,'#d85a4c'));            // estante
 L.push(...box(-1.0,0.70,-0.56,1.0,0.75,0.25,'#E7E0D8','#cfc6bc'));             // mesa
 add(rectY(-0.62,-0.12,0.62,0.20,0.752),C.coral);                                 // alfombrilla
 L.push(...box(-0.03,0.75,-0.22,0.03,1.03,-0.18,'#2a2b30','#232428'));           // pie
 L.push(...box(-0.39,1.01,-0.19,0.39,1.49,-0.16,'#26272c','#1B1C20'));           // marco monitor
 add(rectZ(-0.355,1.045,0.355,1.455,-0.158),'#07080B','data-screen="1"');         // pantalla
 add(rectZ(0.385,1.30,0.455,1.37,-0.159),C.task); add(rectZ(0.395,1.34,0.405,1.35,-0.1585),'#0b3');          // post-it (Task)
 L.push(...box(-0.22,0.752,0.02,0.22,0.772,0.14,'#f4f1ee','#e0dbd5'));            // teclado
 L.push(...box(0.48,0.752,-0.06,0.74,0.772,0.14,C.doc,'#6f60d8'));                // cuaderno (Doc)
 add(rectY(0.51,-0.03,0.71,0.11,0.7725),'#efeaff'); for(let i=0;i<4;i++)add(rectY(0.53,-0.01+i*0.03,0.66-((i*5)%3)*0.03,0.0+i*0.03,0.773),'#8C7BFF');
 L.push(...box(-0.47,0.752,0.0,-0.36,0.762,0.07,'#111','#222'));                 // móvil (Chat)
 add(rectY(-0.46,0.005,-0.37,0.065,0.763),C.chat,'style="filter:drop-shadow(0 0 6px #FF6B9A)"');
 L.push(...box(0.33,0.752,0.04,0.42,0.86,0.12,'#fafafa','#ededed'));              // taza
 L.push(...box(0.80,0.752,-0.30,0.92,0.95,-0.18,'#7fb069','#5d8f4c'));            // planta
 L.push(...box(-0.78,0.752,-0.05,-0.62,0.77,0.08,C.coral,C.coral));               // lámpara (base)
 L.push(...box(-0.71,0.77,0.0,-0.68,1.40,0.03,C.coral,C.coral)); L.push(...box(-0.71,1.37,0.0,-0.40,1.40,0.15,C.coral,C.coral));
 L.push(...box(-0.50,1.30,0.08,-0.34,1.40,0.22,'#f4f1ee','#e8e4df'));              // pantalla de lámpara
 L.push(...box(-1.15,0.45,0.55,-0.55,1.05,0.95,'#f2f2f2','#e7e7e7'));             // silla (primer término)
 return L;}
const WORDS=[['Ideas',0.5,C.draw,'cursive',''],["don't",1.0,'#fff','Inter',''],['come',1.5,'#1B1D22','DejaVu Serif','note'],['in one',2.0,C.task,'DejaVu Sans Mono',''],['shape.',2.5,C.chat,'Inter','bubble']];
function screenText(cm,t){let s='';const xs=[-0.27,-0.135,0.0,0.14,0.28];WORDS.forEach(([w,ta,col,fam,deco],i)=>{if(t<ta)return;const a=Math.min(1,(t-ta)/0.12);const p=cm.P([xs[i],1.24,SZ+0.002]);if(!p)return;const fs=0.034*K/p[2];
  if(deco==='note')s+=`<rect x="${p[0]-fs*1.2}" y="${p[1]-fs*0.9}" width="${fs*2.4}" height="${fs*1.3}" fill="#FFE58A" opacity="${a}"/>`;
  if(deco==='bubble')s+=`<rect x="${p[0]-fs*1.6}" y="${p[1]-fs*0.95}" width="${fs*3.2}" height="${fs*1.35}" rx="${fs*0.5}" fill="#26262c" opacity="${a}"/>`;
  s+=`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" font-family="${fam}" font-weight="700" font-size="${fs.toFixed(1)}" fill="${col}" opacity="${a}">${w}</text>`});
 if(t<0.5){const p=cm.P([0,1.24,SZ+0.002]);if(p){const fs=0.034*K/p[2];s+=`<rect x="${p[0]-fs*0.04}" y="${p[1]-fs*0.8}" width="${Math.max(1.5,fs*0.07)}" height="${fs}" fill="#fff"/>`}}
 return s}
function frameDesk(t){fid=0;const cm=mk(camAt(t));const items=[];for(const [pts,f,ex] of scene(t)){const q=poly(cm,pts,f,ex||'');if(q)items.push(q)}
 items.sort((a,b)=>b.z-a.z);let s=`<rect width="${W}" height="${H}" fill="#ECE8E3"/>`;
 for(const it of items){const b=cm.blur(it.z);if(b>0.4){fid++;s+=`<g filter="url(#b${fid})"><defs><filter id="b${fid}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${b.toFixed(2)}"/></filter></defs>${it.s}</g>`}else s+=it.s}
 s+=screenText(cm,t); return {svg:s,cm}}
function frameInside(t){ // negro atmosférico estilo Linear (P03)
 let s=`<rect width="${W}" height="${H}" fill="#07080B"/><rect width="${W}" height="${H}" fill="url(#haze)"/><rect width="${W}" height="${H}" filter="url(#grain)" opacity=".10"/>`;
 if(t<3.4){const k=(t-3)/0.4;[['Ideas',-260,C.draw],["shape.",250,C.chat]].forEach(([w,x,c])=>s+=`<text x="${W/2+x*(1+k*1.5)}" y="${H/2+20}" text-anchor="middle" font-size="${120+k*160}" font-family="Inter" font-weight="800" fill="${c}" opacity="${0.6*(1-k)}" filter="url(#bl6)">${w}</text>`)}
 const P=[['Notion',3.5,-190,-30,1.0,C.doc,'#fff'],['Miro',4.0,200,-70,0.62,C.draw,'#f2f2f2'],['Linear',4.5,25,85,0.42,C.task,'#111214'],['Slack',4.75,120,5,0.28,C.chat,'#fff']];
 for(const [n,ta,x,y,sc,col,bg] of P){const a=Math.max(0,Math.min(1,(t-ta)/0.3));if(a<=0)continue;const w=260*sc,h=160*sc;
  s+=`<g opacity="${(a*(0.35+0.65*sc)).toFixed(2)}" ${sc<0.5?'filter="url(#bl2)"':''}><rect x="${W/2+x-w/2}" y="${H/2+y-h/2}" width="${w}" height="${h}" rx="${6*sc}" fill="${bg}" stroke="${col}" stroke-width="1.5" style="filter:drop-shadow(0 0 ${18*a}px ${col})"/><text x="${W/2+x-w/2}" y="${H/2+y-h/2-6}" font-size="${Math.max(8,16*sc)}" font-family="Inter" font-weight="700" fill="${col}">${n}</text></g>`}
 return {svg:s+`<rect width="${W}" height="${H}" fill="url(#vig)"/>`}}
const defs=`<defs><radialGradient id="haze" cx="50%" cy="60%" r="65%"><stop offset="0" stop-color="#151a28"/><stop offset="1" stop-color="#07080B" stop-opacity="0"/></radialGradient><radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter><filter id="bl6"><feGaussianBlur stdDeviation="6"/></filter><filter id="bl2"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`;
// ---- Fotogramas clave ----
const KF=[
 {t:0.0,id:'A1',p:'P01',ver:'Plano general del escritorio ya en movimiento (sin arranque desde parado). El monitor está oscuro y en el centro solo parpadea el caret.',int:'Contexto humano y cálido en un vistazo. El único punto oscuro del cuadro es la pantalla, así que el ojo va ahí: curiosidad.'},
 {t:0.8,id:'A2',p:'P02',ver:'La cámara avanza; la silla y la lámpara (primer término) se desplazan más rápido que la pared: parallax real. Aparece Ideas, a mano alzada.',int:'El espectador entiende que entramos. La primera palabra ya conecta con el boceto naranja de la rejilla.'},
 {t:1.6,id:'A3',p:'P02',ver:'Ideas don\'t come. La cámara empieza a frenar con suavidad. Entre A2 y A3 la silla sale por la izquierda y el cuaderno morado (Doc) y el móvil rosa (Chat) por abajo; el post-it verde (Task) y el póster de cuatro formas siguen en cuadro.',int:'Cada objeto del escritorio es un modo de trabajar y lleva el color de su agente: el problema ya está sembrado antes de que aparezcan los agentes.'},
 {t:2.4,id:'A4',p:'P02',ver:'Respiración: la cámara va más lenta mientras se completa la frase. La pantalla ocupa ~70 % del ancho; el marco y el post-it en los bordes.',int:'Momento de lectura. La lentitud aquí no aburre porque hay algo que leer y se está completando: es la cima de la curiosidad.'},
 {t:2.85,id:'A5',p:'P02→P03',ver:'Aceleración final: el marco sale por los bordes, la frase crece y se desenfoca. El negro de la pantalla llena el cuadro.',int:'Liberación en el golpe de los 3 s. El negro de la pantalla es el mismo negro del espacio que viene: la transición es continua, sin corte.'},
 {t:3.25,id:'A6',p:'P03',ver:'Dentro: negro profundo con niebla y grano. Ideas y shape. pasan por los bordes, enormes y desenfocados.',int:'Hemos atravesado la frase. El silencio visual da un instante para reubicarse.'},
 {t:4.95,id:'A7',p:'P03',ver:'Las interfaces nacen de la oscuridad por luz, no por escala: Notion cerca, Miro a media distancia, Linear y Slack al fondo, Notion, Miro y Linear en los golpes de 3,5 / 4 / 4,5 s; Slack llega a contratiempo (4,75 s), como una interrupción.',int:'Comprender el espacio. Aquí paramos: el siguiente plano son los cursores (P04).'}];
function card(k){const f=k.t<3?frameDesk(k.t):frameInside(k.t);const d=k.t<3?dist(k.t):null;
 const lens=k.t<3?`35 mm · distancia a pantalla ${d.toFixed(2)} m · foco en la pantalla`:'35 mm · cámara avanzando lentamente';
 return `<div class="c"><div class="h"><b>${k.id} · ${k.p}</b><span>${k.t.toFixed(2)} s · f${Math.round(k.t*30)}</span></div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}${f.svg}</svg><div class="l">${lens}</div><dl><dt>Mostramos</dt><dd>${k.ver}</dd><dt>Intención</dt><dd>${k.int}</dd></dl></div>`}
// ---- Curva de velocidad percibida ----
const rate=(fn,t,h=1/60)=>{const a=fn(t),b=fn(t+h);return a>0.06&&b>0.06?Math.log(a/b)/h:null};
const curves=[
 ['Propuesta (3 s: ritmo medio → respiración suave → aceleración en el golpe)',dist,'#FFD43B',3],
 ['Dolly a velocidad constante (3 s): lento al principio, atropellado al final',t=>2.75-(2.85/3)*t,'#ff7a7a',2],
 ['Demasiado rápido (1 s ease-in-out): dinámico pero no da curiosidad',t=>{const u=Math.min(1,t/1);const e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;return 2.75-2.85*e},'#7fd1ff',2],
 ['Demasiado lento (6 s): aburre',t=>2.75*Math.exp(-Math.log(2.75/0.68)/6*t),'#9a9fb0',2]];
const GW=1240,GH=300,gx=t=>70+t/5*(GW-110),gy=r=>GH-40-r/3*(GH-80);
let g=`<svg width="${GW}" height="${GH}" font-family="Inter"><rect width="${GW}" height="${GH}" fill="#15171d" rx="10"/>`;
for(let r=0;r<=3;r+=0.5)g+=`<line x1="70" x2="${GW-40}" y1="${gy(r)}" y2="${gy(r)}" stroke="#262a33"/><text x="60" y="${gy(r)+4}" font-size="10" fill="#777" text-anchor="end">${r}</text>`;
for(let t=0;t<=5;t+=0.5)g+=`<line x1="${gx(t)}" x2="${gx(t)}" y1="30" y2="${GH-40}" stroke="${t%1?'#1d2028':'#2a2e38'}"/><text x="${gx(t)}" y="${GH-24}" font-size="10" fill="#777" text-anchor="middle">${t}s</text>`;
WORDS.forEach(([w,ta,c])=>g+=`<line x1="${gx(ta)}" x2="${gx(ta)}" y1="30" y2="${GH-40}" stroke="${c}" stroke-dasharray="2 3" opacity=".7"/><text x="${gx(ta)+3}" y="44" font-size="10" fill="${c}">${w}</text>`);
g+=`<rect x="${gx(1.9)}" y="30" width="${gx(2.55)-gx(1.9)}" height="${GH-70}" fill="#FFD43B" opacity=".06"/><text x="${gx(1.92)}" y="${GH-48}" font-size="10" fill="#FFD43B">respiración (lectura)</text><text x="${gx(2.6)}" y="${GH-48}" font-size="10" fill="#FFD43B">golpe</text><rect x="${gx(3)}" y="30" width="${gx(5)-gx(3)}" height="${GH-70}" fill="#fff" opacity=".03"/><text x="${gx(3.05)}" y="${GH-48}" font-size="10" fill="#aaa">dentro de la pantalla (P03)</text>`;
curves.forEach(([n,fn,col,w])=>{let pts=[];for(let t=0;t<=3.0;t+=1/60){const r=rate(fn,t);if(r!==null&&r<3.2)pts.push(`${gx(t).toFixed(1)},${gy(r).toFixed(1)}`)}g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="${w}"/>`});
curves.forEach(([n,,col],i)=>g+=`<rect x="${GW-540}" y="${58+i*18}" width="12" height="3" fill="${col}"/><text x="${GW-522}" y="${63+i*18}" font-size="11" fill="#cfd3dc">${n}</text>`);
g+=`<text x="70" y="22" font-size="14" font-weight="700" fill="#fff">Velocidad percibida del zoom-in (cuánto crece la pantalla por segundo)</text><text x="14" y="${GH/2}" font-size="10" fill="#888" transform="rotate(-90 14 ${GH/2})">crecimiento (log/s)</text></svg>`;
const css=`body{font-family:Inter,sans-serif;background:#0d0e12;color:#e8eaf0;margin:24px;width:${W*3+64}px}h1{font-size:20px;margin:0}.k{color:#8a90a0;font-size:12px;margin:4px 0 14px}.g{display:grid;grid-template-columns:repeat(3,${W}px);gap:16px}.c{background:#15171d;border-radius:10px;padding:8px}.h{display:flex;font-size:12px;margin-bottom:6px}.h span{margin-left:auto;color:#8a90a0}svg{display:block;border-radius:5px}.l{font-size:11px;color:#FFD43B;margin:6px 2px 0}dl{display:grid;grid-template-columns:70px 1fr;gap:3px 8px;font-size:11px;margin:5px 2px 0}dt{color:#8a90a0}dd{margin:0}`;
fs.writeFileSync('apertura-bocetos.html',`<!doctype html><meta charset="utf-8"><style>${css}</style><h1>Apertura · P01–P03 (0–5 s) · bocetos con perspectiva real</h1><div class="k">Propuesta en revisión. Entorno, objetos y tipografías son esquemáticos (las fuentes definitivas son Kalam, Inter, Source Serif 4 e IBM Plex Mono). Paramos antes de los cursores.</div><div class="g">${KF.map(card).join('')}<div class="c" style="grid-column:span 2">${g}</div></div>`);
console.log('dC',dC.toFixed(2),'aC',aC.toFixed(1),'d(1.6)',dist(1.6).toFixed(2),'d(2.4)',dist(2.4).toFixed(2),'d(3)',dist(3).toFixed(2));
