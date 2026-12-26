// "La constelación" (P03–P08). Bocetos con proyección en perspectiva REAL calculada por código.
// Unidades: metros. Ejes: x derecha, y arriba, z hacia la cámara inicial (la escena se extiende hacia -z).
const fs=require('fs');
const C={doc:'#8C7BFF',draw:'#FF9F43',task:'#2ED573',chat:'#FF6B9A',bad:'#FF4757',Y:'#FFD43B'};
const PANELS=[ // centro, rotY (grados; + = gira su cara hacia +x), tamaño 3.2 × 2.0
 {k:'Notion',c:[-3.2,1.8,2],ry:25,col:C.doc,bg:'#fff',side:'#f4f4f2',ink:'#37352f'},
 {k:'Miro',c:[3.6,2.6,-2],ry:-30,col:C.draw,bg:'#f2f2f2',side:null,ink:'#333'},
 {k:'Linear',c:[-2.4,0.9,-7],ry:15,col:C.task,bg:'#111214',side:'#17181a',ink:'#ddd'},
 {k:'Slack',c:[2.0,1.4,-12],ry:-10,col:C.chat,bg:'#fff',side:'#3f0e40',ink:'#1d1c1d'}];
const PW=3.2,PH=2.0;
const vfov=f=>2*Math.atan(12/f); // equivalente full-frame (sensor 24 mm de alto) → fov vertical de Three.js
const deg=r=>r*180/Math.PI;
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/Math.hypot(...a));
const local=(p,u,v)=>{const r=p.ry*Math.PI/180;const rx=[Math.cos(r),0,-Math.sin(r)];return add(add(p.c,mul(rx,u)),[0,v,0])};
const normal=p=>{const r=p.ry*Math.PI/180;return [Math.sin(r),0,Math.cos(r)]};
const W=640,H=360;
function cam(pos,tgt,f,focus){const fw=norm(sub(tgt,pos)),r=norm(cross(fw,[0,1,0])),u=cross(r,fw);const k=(H/2)/Math.tan(vfov(f)/2);
 return {pos,tgt,f,focus,fw,proj(p){const d=sub(p,pos);const z=dot(d,fw);if(z<0.15)return null;return [W/2+dot(d,r)/z*k,H/2-dot(d,u)/z*k,z]},dist(p){return dot(sub(p,pos),fw)},
 blur(z){return Math.min(9,3.75*f*f/1000*Math.abs(1/focus-1/z))},fog(z){return Math.max(.28,Math.min(1,1-(z-7)/26))}};}
let fid=0;
function quad(cm,p,u0,v0,u1,v1,fill,extra=''){const pts=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>cm.proj(local(p,u,v)));if(pts.some(q=>!q))return '';return `<polygon points="${pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="${fill}" ${extra}/>`}
function panel(cm,p,o={}){const q=Object.assign({},p);if(o.drift){const cen=[0,1.7,-4.5];q.c=add(p.c,mul(sub(cen,p.c),o.drift))}
 const z=cm.dist(q.c);const b=cm.blur(z),fog=o.lit===false?.12:cm.fog(z);fid++;
 let s=`<g opacity="${fog.toFixed(2)}" filter="url(#b${fid})"><defs><filter id="b${fid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${b.toFixed(2)}"/></filter></defs>`;
 s+=quad(cm,q,-PW/2,-PH/2,PW/2,PH/2,q.bg,`stroke="${q.col}" stroke-width="${o.hero?3:1.6}" style="filter:drop-shadow(0 0 ${o.lit===false?0:14}px ${q.col})"`);
 if(q.side)s+=quad(cm,q,-PW/2,-PH/2,-PW/2+PW*.22,PH/2,q.side);
 const L=(u,v,w,col,h=.06)=>quad(cm,q,u,v,u+w,v+h,col);
 if(q.k=='Notion'){s+=L(-.75,.62,1.3,'#222',.13)+L(-.75,.4,1.9,'#ccc')+L(-.75,.28,1.6,'#ccc');for(let i=0;i<4;i++)s+=L(-.75,.05-i*.22,2.2,'#e6e6e6',.02)+L(-.7,-.06-i*.22,.5,'#bbb')+L(.0,-.06-i*.22,.45,i==1?C.bad:'#bbb',.07)}
 if(q.k=='Miro'){[['#fff176',-1.1,.1],['#ffcc80',-.2,.25],['#a5d6a7',-.75,-.7],['#90caf9',.55,-.6]].forEach(([c2,u,v])=>s+=quad(cm,q,u,v,u+.6,v+.6,c2))}
 if(q.k=='Linear'){for(let i=0;i<5;i++)s+=L(-.75,.6-i*.3,2.0,'#2a2b2e',.02)+L(-.7,.68-i*.3,1.2,'#9a9ca2')+L(1.05,.68-i*.3,.35,i<2?C.bad:'#6b6f76')}
 if(q.k=='Slack'){for(let i=0;i<4;i++)s+=quad(cm,q,-.75,.55-i*.38,-.6,.7-i*.38,['#e57373','#64b5f6','#81c784','#e57373'][i])+L(-.5,.62-i*.38,1.5-((i*3)%4)*.2,i==3&&o.q?C.chat:'#bbb',i==3&&o.q?.1:.06)}
 const t=cm.proj(local(q,-PW/2+.05,PH/2+.18));if(t)s+=`<text x="${t[0]}" y="${t[1]}" font-size="${Math.max(7,Math.min(20,190/z))}" fill="${q.col}" font-family="Inter" font-weight="700">${q.k}</text>`;
 return {z,svg:s+'</g>'}}
function thread(cm,a,b,col,lift=1.2,w=2.5){let pts=[];for(let i=0;i<=24;i++){const t=i/24;const m=add(mul(add(a,b),.5),[0,lift,0]);const p=add(add(mul(a,(1-t)*(1-t)),mul(m,2*t*(1-t))),mul(b,t*t));const q=cm.proj(p);if(q)pts.push(q)}
 return `<polyline points="${pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" style="filter:drop-shadow(0 0 6px ${col})" opacity=".9"/>`}
function dust(cm,n=140,seed=7){let s='',r=seed;const rnd=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<n;i++){const p=[rnd()*24-12,rnd()*7-1.5,rnd()*30-20];const q=cm.proj(p);if(!q||q[0]<0||q[0]>W||q[1]<0||q[1]>H)continue;const sz=Math.min(5,6/q[2]);s+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${sz.toFixed(2)}" fill="#cfd6ff" opacity="${Math.min(.5,1.5/q[2]).toFixed(2)}"/>`}return s}
function phrase(cm){const words=[["Ideas",-2.6,C.draw,'Kalam'],["don't",-1.25,'#fff','Inter'],["come",-.05,'#1B1D22','Serif4'],["in one",1.25,C.task,'Plex'],["shape.",2.6,C.chat,'Inter']];let s='';
 for(const [w,x,c,f] of words){const q=cm.proj([x,1.6,9.2]);if(!q)continue;const sz=0.42*((H/2)/Math.tan(vfov(cm.f)/2))/q[2];const bl=cm.blur(q[2]);s+=`<text x="${q[0]}" y="${q[1]+sz*.35}" text-anchor="middle" font-size="${sz.toFixed(0)}" fill="${c}" font-family="${f}" font-weight="700" ${w=='come'?`style="paint-order:stroke" stroke="#FFE58A" stroke-width="${sz*.5}"`:''} filter="url(#pb)" opacity=".9">${w}</text>`}
 return `<defs><filter id="pb"><feGaussianBlur stdDeviation="${cm.blur(2.3).toFixed(1)}"/></filter></defs>`+s}
function cursorAt(cm,p,col){const q=cm.proj(p);if(!q)return '';const s=Math.max(.6,Math.min(2.2,9/q[2]));return `<g transform="translate(${q[0]},${q[1]}) scale(${s})" style="filter:drop-shadow(0 0 8px ${col})"><path d="M0 0 L0 14 L4 11 L6.5 16 L9 15 L6.5 10 L11 10 Z" fill="${col}" stroke="#000" stroke-width=".8"/></g>`}
function scene(cm,o={}){fid+=1;let items=PANELS.map(p=>{const lit=o.lit?o.lit.includes(p.k):true;return panel(cm,p,{lit,hero:o.hero==p.k,drift:o.drift,q:o.q})});items.sort((a,b)=>b.z-a.z);
 let s=`<rect width="${W}" height="${H}" fill="#06070a"/><rect width="${W}" height="${H}" fill="url(#atm)"/>`+dust(cm)+items.map(i=>i.svg).join('');
 if(o.threads)s+=o.threads.map(([a,b,col,l])=>thread(cm,a,b,col,l)).join('');
 if(o.cards)for(let i=0;i<7;i++){const t=i/6;const a=local(PANELS[1],-.3,-.2),b=local(PANELS[2],.2,.3);const m=add(mul(add(a,b),.5),[0.6,0.3,2.0]);const p=add(add(mul(a,(1-t)*(1-t)),mul(m,2*t*(1-t))),mul(b,t*t));const q=cm.proj(p);if(!q)continue;const sz=.55*((H/2)/Math.tan(vfov(cm.f)/2))/q[2];s+=`<rect x="${q[0]-sz/2}" y="${q[1]-sz*.18}" width="${sz}" height="${sz*.36}" rx="${sz*.05}" fill="#e8f8ee" stroke="${C.task}" stroke-width="1.5" filter="url(#cb${i})" opacity=".95"/><defs><filter id="cb${i}"><feGaussianBlur stdDeviation="${cm.blur(q[2]).toFixed(1)}"/></filter></defs>`}
 if(o.notifs)for(let i=0;i<5;i++){const p=add(local(PANELS[3],.4,.3),[ -0.3*i, .85*i, 3.0*i]);const q=cm.proj(p);if(!q)continue;const sz=1.1*(1+i*.5)*((H/2)/Math.tan(vfov(cm.f)/2))/q[2];s+=`<rect x="${q[0]-sz/2}" y="${q[1]-sz*.16}" width="${sz}" height="${sz*.32}" rx="${sz*.16}" fill="#fff" stroke="${C.chat}" stroke-width="2" opacity="${i==4?1:(0.55-i*.08).toFixed(2)}"/>${i==4?`<text x="${q[0]}" y="${q[1]+sz*.06}" text-anchor="middle" font-size="${(sz*.068).toFixed(0)}" font-family="Inter" font-weight="800" fill="#1B1D22">Which one is the latest?</text>`:''}`}
 if(o.cursors)o.cursors.forEach(([k,u,v,col])=>{s+=cursorAt(cm,local(PANELS.find(p=>p.k==k),u,v),col)});
 if(o.phrase)s+=phrase(cm);
 if(o.text)o.text.forEach(([k,u,v,t,col,sz])=>{const q=cm.proj(local(PANELS.find(p=>p.k==k),u,v));if(q){const z=q[2];s+=`<text x="${q[0]}" y="${q[1]}" font-size="${(sz*((H/2)/Math.tan(vfov(cm.f)/2))/z).toFixed(0)}" font-family="Inter" font-weight="800" fill="${col}" filter="url(#tb${k})" style="paint-order:stroke" stroke="#fff" stroke-width="3">${t}</text><defs><filter id="tb${k}"><feGaussianBlur stdDeviation="${cm.blur(z).toFixed(1)}"/></filter></defs>`}});
 // legibilidad del protagonista
 if(o.hero){const p=PANELS.find(p=>p.k==o.hero);const q=Object.assign({},p);if(o.drift)q.c=add(p.c,mul(sub([0,1.7,-4.5],p.c),o.drift));const a=cm.proj(local(q,-PW/2,0)),b=cm.proj(local(q,PW/2,0));if(a&&b){const wf=Math.abs(b[0]-a[0])/W;const ang=deg(Math.acos(Math.abs(dot(normal(p),mul(cm.fw,-1)))));o.leg=`${o.hero}: ${(wf*100).toFixed(0)} % del ancho · cara girada ${ang.toFixed(0)}° respecto a cámara`}}
 return s+`<rect width="${W}" height="${H}" fill="url(#vig)"/>`}
const defsG=`<defs><radialGradient id="atm" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="#141826"/><stop offset="1" stop-color="#06070a" stop-opacity="0"/></radialGradient><radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient></defs>`;
// ---------- FOTOGRAMAS CLAVE
const K=[
 {id:'K1',t:'3,0 s',p:'P03',pos:[0,1.6,10.9],tgt:[0,1.55,0],f:24,focus:12,o:{phrase:1,lit:['Notion']},
  ver:'La cámara atraviesa la frase de P02. Las letras se abren hacia los bordes, enormes y desenfocadas (primer término). Detrás, en la oscuridad, se enciende Notion.',
  sentir:'"Hay un espacio detrás del mensaje". La primera sensación de profundidad.',prep:'Las letras desaparecen por los bordes y el espacio queda revelado.'},
 {id:'K2',t:'4,7 s',p:'P03',pos:[0,1.9,8.6],tgt:[0,1.45,-3],f:24,focus:9,o:{},
  ver:'Plano general en gran angular: las cuatro apps ya encendidas, escalonadas en profundidad (Notion cerca a la izquierda, Miro a media distancia a la derecha y arriba, Linear lejos y abajo, Slack al fondo).',
  sentir:'Comprender el espacio: cuatro lugares distintos y separados. Cada una cayó con un golpe desde el fondo.',prep:'La cámara frena casi del todo: el espacio ya está claro y ahora toca identificar.'},
 {id:'K3',t:'5,6 s',p:'P04',pos:[0.9,1.85,7.9],tgt:[-1.4,1.6,-1],f:35,focus:6.6,o:{hero:'Notion',cursors:[['Notion',.3,.1,C.doc]]},
  ver:'Arco lateral muy lento. El foco está en Notion (término medio) y aparece Doc. Las demás apps se desenfocan detrás.',
  sentir:'Identificar: "esto es Notion y este es su agente".',prep:'El foco empieza a viajar hacia el fondo, siguiendo la profundidad.'},
 {id:'K4',t:'7,6 s',p:'P04',pos:[1.4,1.95,7.3],tgt:[0.4,1.5,-5],f:35,focus:19.5,o:{hero:'Slack',cursors:[['Notion',.3,.1,C.doc],['Miro',-.2,.3,C.draw],['Linear',.2,.2,C.task],['Slack',.1,.1,C.chat]]},
  ver:'Fin del cambio de foco por profundidad: Notion → Miro → Linear → Slack (un golpe por app). Slack queda nítido al fondo y los cuatro agentes están presentes.',
  sentir:'El sistema completo: cuatro apps y cuatro agentes, cada uno en su sitio. Aún hay orden.',prep:'Todo está quieto y en equilibrio: el momento justo para romperlo con un corte.'},
 {id:'K5',t:'8,3 s',p:'P05',pos:[-2.25,1.72,4.3],tgt:[-3.0,1.55,2.15],f:85,focus:2.4,cut:1,o:{hero:'Notion',cursors:[['Notion',.25,-.25,C.doc]],text:[['Notion',.0,-.17,'Mar 12',C.bad,.16]]},
  ver:'CORTE a un inserto en teleobjetivo: la celda de la fecha en Notion. Doc escribe "Mar 12".',
  sentir:'Cambio de estado: del espacio amplio y ordenado a un detalle concreto. Algo va a pasar.',prep:'De la celda sale un hilo de luz que se va hacia el fondo.'},
 {id:'K6',t:'9,6 s',p:'P05',pos:[-1.05,1.6,6.6],tgt:[-2.7,1.15,-7],f:85,focus:13.9,o:{hero:'Linear',threads:[[local(PANELS[0],0,-.17),local(PANELS[2],1.2,.6),C.doc,.4]],text:[['Notion',.0,-.17,'Mar 12',C.bad,.16],['Linear',1.05,.6,'Mar 15',C.bad,.22]]},
  ver:'El teleobjetivo comprime: Notion queda delante y desenfocado ("Mar 12"), y Linear detrás y nítido ("Mar 15"). El hilo une las dos fechas a través del espacio.',
  sentir:'Dos verdades a distintas distancias. El desajuste se cuenta con la profundidad, no con un cartel.',prep:'Desde Miro, fuera de cuadro a la derecha, empieza a entrar algo.'},
 {id:'K7',t:'11,0 s',p:'P06',pos:[1.3,1.85,-0.6],tgt:[-2.3,1.05,-7],f:50,focus:5.4,o:{hero:'Linear',cards:1,cursors:[['Linear',.2,.2,C.task]]},
  ver:'Lente normal. Las copias de la tarea salen de Miro y cruzan el cuadro muy cerca de cámara (primer término), hasta apilarse en Linear.',
  sentir:'La información se duplica y viaja sin control. El parallax de las tarjetas hace sentir la velocidad sin mover la cámara deprisa.',prep:'La cámara empieza a elevarse siguiendo el último hilo.'},
 {id:'K8',t:'13,2 s',p:'P07',pos:[0.2,6.6,7.2],tgt:[0.6,1.1,-6.5],f:35,focus:21,o:{hero:'Slack',q:1,threads:[[local(PANELS[0],.3,0),local(PANELS[3],-.5,.3),C.doc,1.6],[local(PANELS[1],0,0),local(PANELS[3],.3,.4),C.draw,1.0],[local(PANELS[2],.5,.2),local(PANELS[3],-.2,-.2),C.task,1.2]],notifs:1},
  ver:'Grúa: la cámara sube y retrocede. Vista desde arriba: todos los hilos acaban en Slack y los avisos se apilan subiendo hacia cámara, hasta "Which one is the latest?".',
  sentir:'La revelación del problema entero: todo converge en una pregunta sin respuesta.',prep:'La cámara empieza a orbitar y a "cerrar" la lente.'},
 {id:'K9',t:'15,6 s',p:'P08',pos:[11.5,2.7,9.0],tgt:[0,1.7,-4.5],f:85,focus:20,o:{hero:'Linear',drift:.32,threads:[[local(PANELS[0],0,0),local(PANELS[2],0,0),C.doc,.6],[local(PANELS[1],0,0),local(PANELS[3],0,0),C.draw,.4],[local(PANELS[2],0,0),local(PANELS[1],0,0),C.task,.8],[local(PANELS[3],0,0),local(PANELS[0],0,0),C.chat,.5]],cursors:[['Linear',-.4,.1,C.doc],['Linear',-.2,0,C.draw],['Linear',-.3,-.2,C.task],['Linear',-.1,-.1,C.chat]]},
  ver:'Fin de la órbita, desde fuera de la constelación y con teleobjetivo: los paneles se han juntado, se tapan unos a otros y los hilos forman un nudo. Los cursores chocan en el centro.',
  sentir:'Asfixia: todo apilado, sin aire. Es el pico del caos.',prep:'Desde aquí arranca P09: el vértigo abre la lente de golpe y el espacio se libera.'},
];
const legOut={};
const kfHtml=K.map(k=>{fid=0;const cm=cam(k.pos,k.tgt,k.f,k.focus);const o=Object.assign({},k.o);const svg=scene(cm,o);legOut[k.id]=o.leg||'';
 return `<div class="c"><div class="h"><b>${k.id} · ${k.p}</b>${k.cut?'<span class="cut">CORTE</span>':''}<span>${k.t} · ${k.f} mm (FOV vertical ${deg(vfov(k.f)).toFixed(0)}°)</span></div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defsG}${svg}</svg>
 <dl><dt>Mostramos</dt><dd>${k.ver}</dd><dt>Percibe</dt><dd>${k.sentir}</dd><dt>Prepara</dt><dd>${k.prep}</dd><dt>Legibilidad</dt><dd>${o.leg||'Ninguna UI protagonista (plano de espacio)'}</dd></dl></div>`}).join('');
const fontCss=`@font-face{font-family:Inter;src:url(file://${process.argv[2]}/inter/Inter-VariableFont_slnt,wght.ttf);font-weight:1 999}@font-face{font-family:Kalam;src:url(file://${process.argv[2]}/kalam/Kalam-Bold.ttf)}@font-face{font-family:Serif4;src:url(file://${process.argv[2]}/source-serif-4/SourceSerif4-SemiBold.ttf)}@font-face{font-family:Plex;src:url(file://${process.argv[2]}/ibm-plex-mono/IBMPlexMono-Bold.ttf)}`;
const css=`${fontCss}body{font-family:Inter;background:#0d0e12;color:#e8eaf0;margin:24px}h1{font-size:20px;margin:0}.k{color:#8a90a0;font-size:12px;margin:4px 0 16px}.g{display:grid;grid-template-columns:repeat(3,${W}px);gap:16px}.c{background:#15171d;border-radius:10px;padding:8px}.h{display:flex;gap:8px;font-size:12px;margin-bottom:6px;align-items:center}.h span:last-child{margin-left:auto;color:#8a90a0}.cut{background:${C.bad};color:#fff;font-weight:800;font-size:10px;padding:1px 6px;border-radius:4px}svg{display:block;border-radius:5px}dl{display:grid;grid-template-columns:72px 1fr;gap:3px 8px;font-size:11px;margin:7px 2px 0}dt{color:#8a90a0}dd{margin:0;color:#d6d9e0}`;
fs.writeFileSync('fotogramas-clave.html',`<!doctype html><meta charset="utf-8"><style>${css}body{width:${W*3+64}px}</style><h1>La constelación · P03–P08 · fotogramas clave</h1><div class="k">Perspectiva real calculada por código: posición de cámara, lente (FOV), foco (desenfoque según distancia) y niebla atmosférica. Boceto: las UIs son esquemáticas.</div><div class="g">${kfHtml}</div>`);
// ---------- PLANTA (vista cenital)
const S=26,ox=300,oz=470;const X=x=>ox+x*S,Z=z=>oz+z*S;// z positivo hacia abajo en la planta (cámara inicial abajo)
let pl=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" font-family="Inter"><rect width="900" height="900" fill="#0d0e12"/>`;
for(let x=-12;x<=22;x+=2)pl+=`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="900" stroke="#1b1d24"/>`;for(let z=-18;z<=16;z+=2)pl+=`<line x1="0" y1="${Z(z)}" x2="900" y2="${Z(z)}" stroke="#1b1d24"/>`;
pl+=`<text x="20" y="30" font-size="18" font-weight="700" fill="#fff">Planta de cámara · vista cenital</text><text x="20" y="50" font-size="11" fill="#8a90a0">Cuadrícula de 2 m. Grosor del panel = su cara; flecha = hacia dónde mira la interfaz.</text>`;
PANELS.forEach(p=>{const a=local(p,-PW/2,0),b=local(p,PW/2,0),n=normal(p);pl+=`<line x1="${X(a[0])}" y1="${Z(a[2])}" x2="${X(b[0])}" y2="${Z(b[2])}" stroke="${p.col}" stroke-width="6" stroke-linecap="round"/><line x1="${X(p.c[0])}" y1="${Z(p.c[2])}" x2="${X(p.c[0]+n[0]*1.6)}" y2="${Z(p.c[2]+n[2]*1.6)}" stroke="${p.col}" stroke-width="2" marker-end="url(#pa)"/><text x="${X(p.c[0])-30}" y="${Z(p.c[2])-12}" font-size="12" font-weight="700" fill="${p.col}">${p.k} · y=${p.c[1]} m · giro ${p.ry>0?'+':''}${p.ry}°</text>`});
for(let i=0;i<3;i++){const a=PANELS[i].c,b=PANELS[i+1].c;const d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);pl+=`<line x1="${X(a[0])}" y1="${Z(a[2])}" x2="${X(b[0])}" y2="${Z(b[2])}" stroke="#555" stroke-dasharray="3 4"/><text x="${X((a[0]+b[0])/2)+6}" y="${Z((a[2]+b[2])/2)}" font-size="10" fill="#888">${d.toFixed(1)} m</text>`}
pl+=`<line x1="${X(-3)}" y1="${Z(9.2)}" x2="${X(3)}" y2="${Z(9.2)}" stroke="#fff" stroke-width="2" stroke-dasharray="6 3"/><text x="${X(3.2)}" y="${Z(9.2)+4}" font-size="11" fill="#ccc">frase de P02 (z = 9,2)</text>`;
const segs=[['A',0,4,'#7fd1ff'],['B',4,7,'#ffb36b'],['C',7,9,'#ff7a9a']];
segs.forEach(([n,a,b,col])=>{const pts=K.slice(a,b).map(k=>`${X(k.pos[0])},${Z(k.pos[2])}`).join(' ');pl+=`<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.5"/>`});
K.forEach(k=>{const hf=2*Math.atan(Math.tan(vfov(k.f)/2)*16/9);const fw=norm(sub(k.tgt,k.pos));const a0=Math.atan2(fw[0],-fw[2]);const L=3.2;const l=[k.pos[0]+Math.sin(a0-hf/2)*L,k.pos[2]-Math.cos(a0-hf/2)*L],r=[k.pos[0]+Math.sin(a0+hf/2)*L,k.pos[2]-Math.cos(a0+hf/2)*L];
 pl+=`<polygon points="${X(k.pos[0])},${Z(k.pos[2])} ${X(l[0])},${Z(l[1])} ${X(r[0])},${Z(r[1])}" fill="#FFD43B22" stroke="#FFD43B" stroke-width="1"/><circle cx="${X(k.pos[0])}" cy="${Z(k.pos[2])}" r="4" fill="#FFD43B"/><text x="${X(k.pos[0])+({K2:-26,K3:8,K4:8,K6:-26,K8:-26}[k.id]||8)}" y="${Z(k.pos[2])+({K3:16,K4:-6,K8:-6,K2:16}[k.id]||14)}" font-size="12" font-weight="800" fill="#FFD43B" paint-order="stroke" stroke="#0d0e12" stroke-width="3">${k.id}</text>`});
pl+=`<g font-size="11" fill="#cfd3dc"><rect x="610" y="70" width="280" height="330" rx="8" fill="#15171d"/><text x="625" y="92" font-weight="700" fill="#fff">Tramos de cámara</text><text x="625" y="114" fill="#7fd1ff">A · 3–8 s · continuo: avance + arco</text><text x="625" y="134" fill="#ffb36b">B · 8–12 s · CORTE: inserto → hilos</text><text x="625" y="154" fill="#ff7a9a">C · 12–16 s · grúa → órbita exterior</text><text x="625" y="178">Triángulo = campo de visión (según la lente)</text>${K.map((k,i)=>`<text x="625" y="${202+i*20}" fill="#FFD43B">${k.id}<tspan fill="#cfd3dc"> · ${k.t} · ${k.f} mm${k.cut?" · CORTE":""}</tspan></text>`).join("")}</g>`;
pl+=`<defs><marker id="pa" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#ccc"/></marker></defs></svg>`;
fs.writeFileSync('planta.svg',pl);
// ---------- CORTE LATERAL (z horizontal, y vertical)
const SX=30,SY=48,bx=690,by=420;const ZX=z=>bx+z*SX/1.0*-1*-1, YY=y=>by-y*SY;// z mayor a la derecha (cámara inicial a la derecha)
const zx=z=>60+(z+18)*SX;let ct=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="520" font-family="Inter"><rect width="1200" height="520" fill="#0d0e12"/><text x="20" y="30" font-size="18" font-weight="700" fill="#fff">Corte lateral · altura y mirada de cámara</text><text x="20" y="50" font-size="11" fill="#8a90a0">Eje horizontal = profundidad z (m), cámara inicial a la derecha · eje vertical = altura y (m)</text>`;
for(let z=-18;z<=14;z+=2)ct+=`<line x1="${zx(z)}" y1="70" x2="${zx(z)}" y2="${by}" stroke="#1b1d24"/><text x="${zx(z)}" y="${by+16}" font-size="9" fill="#666" text-anchor="middle">${z}</text>`;
for(let y=0;y<=7;y++)ct+=`<line x1="40" y1="${YY(y)}" x2="1180" y2="${YY(y)}" stroke="#1b1d24"/><text x="30" y="${YY(y)+3}" font-size="9" fill="#666" text-anchor="end">${y}</text>`;
ct+=`<line x1="40" y1="${YY(0)}" x2="1180" y2="${YY(0)}" stroke="#444"/>`;
PANELS.forEach(p=>ct+=`<rect x="${zx(p.c[2])-4}" y="${YY(p.c[1]+PH/2)}" width="8" height="${PH*SY}" fill="${p.col}"/><text x="${zx(p.c[2])+8}" y="${YY(p.c[1]+PH/2)+12}" font-size="11" font-weight="700" fill="${p.col}">${p.k}</text>`);
ct+=`<line x1="${zx(9.2)}" y1="${YY(2.2)}" x2="${zx(9.2)}" y2="${YY(1)}" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/><text x="${zx(9.2)+6}" y="${YY(2.3)}" font-size="10" fill="#ccc">frase</text>`;
ct+=`<polyline points="${K.map(k=>`${zx(k.pos[2])},${YY(k.pos[1])}`).join(' ')}" fill="none" stroke="#FFD43B" stroke-width="1.5" stroke-dasharray="4 3"/>`;
K.forEach(k=>{const fw=norm(sub(k.tgt,k.pos));const L=2.4;ct+=`<circle cx="${zx(k.pos[2])}" cy="${YY(k.pos[1])}" r="4" fill="#FFD43B"/><line x1="${zx(k.pos[2])}" y1="${YY(k.pos[1])}" x2="${zx(k.pos[2]+fw[2]*L)}" y2="${YY(k.pos[1]+fw[1]*L)}" stroke="#FFD43B" stroke-width="2" marker-end="url(#ca)"/><text x="${zx(k.pos[2])+6}" y="${YY(k.pos[1])-8}" font-size="10" font-weight="700" fill="#FFD43B" paint-order="stroke" stroke="#0d0e12" stroke-width="3">${k.id}</text>`});
ct+=`<text x="${zx(-6)}" y="${YY(6.9)}" font-size="11" fill="#ff7a9a">K8: grúa a 6,6 m, mirando 25° hacia abajo → se ve la convergencia en Slack</text><defs><marker id="ca" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#FFD43B"/></marker></defs></svg>`;
fs.writeFileSync('corte-lateral.svg',ct);
fs.writeFileSync('leg.json',JSON.stringify(legOut,null,1));
