// Apertura v3 (0–8 s). Referencias medidas fotograma a fotograma (ver README §2):
//  R1 · zoom-in del logo de ElevenLabs: quietud y después una aceleración que crece linealmente en escala logarítmica (≈30/s²) hasta atravesar el hueco.
//  R2 · apertura del recuadro (Flows Agent): un caret que se engrosa en una línea vertical (0,17 s) y se abre a lo ancho en ~1,1 s con ease-out, mientras crece un poco en alto (55 % → 100 %).
//  R3 · Apple: las interfaces se ven una a una, de cerca, y al final la cámara se aleja y se ven todas.
const fs=require('fs');
const C={doc:'#8C7BFF',draw:'#FF9F43',task:'#2ED573',chat:'#FF6B9A',coral:'#F26B5B'};
const W=640,H=360,F=35,K=(H/2)/Math.tan(Math.atan(12/F));
const SZ=-0.15,D0=2.75,TX=2.4,DX=0.2; // se pasa al interior cuando la pantalla ya llena el cuadro de sobra (d=0,2 m)
// ---------- Cámara, parte 1: escritorio (R1) ----------
const R0=0.12,TA=1.75,d1=D0*Math.exp(-R0*TA),KA=(Math.log(d1/DX)-R0*(TX-TA))/((TX-TA)**2/2);
function deskDist(t){return t<=TA?D0*Math.exp(-R0*t):d1*Math.exp(-R0*(t-TA)-KA*(t-TA)**2/2)}
const deskRate=t=>t<=TA?R0:R0+KA*(t-TA);
// ---------- Interfaces (R2 + R3) ----------
// Disposición "estilo Linear": las cuatro giradas igual (25° en Y, 10° hacia atrás en X) y apiladas una detrás de otra en diagonal.
// Orden de construcción de atrás hacia delante: cada interfaz nueva se abre DELANTE de la anterior, así la activa nunca queda tapada.
// Combinación v3 + v3.1 (decisión 31-dic): cada interfaz se abre DE FRENTE y repartida en el espacio (v3);
// en el alejamiento final las cuatro giran y se ordenan en una pila en perspectiva, una detrás de otra (estilo Linear).
const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
const RY=25*Math.PI/180, RX=-10*Math.PI/180;
const rotA=([u,v,w],ry,rx)=>{const y1=v*Math.cos(rx)-w*Math.sin(rx),z1=v*Math.sin(rx)+w*Math.cos(rx);return[u*Math.cos(ry)+z1*Math.sin(ry),y1,-u*Math.sin(ry)+z1*Math.cos(ry)]};
const STEP=[0.30,-0.07,0.62], BACK=[-0.61,1.43,SZ-6.0]; // la pila queda MÁS ALLÁ de Slack: el alejamiento nunca atraviesa una interfaz
const FRONT=[[-0.50,1.30,SZ-1.8],[0.75,1.55,SZ-2.6],[0.05,0.80,SZ-3.4],[1.10,0.95,SZ-4.2]]; // posiciones de v3
const PANELS=[['Notion',C.doc,'#ffffff',2.65,1.08],['Miro',C.draw,'#f3f1ee',4.10,0.90],['Linear',C.task,'#141518',5.30,0.75],['Slack',C.chat,'#ffffff',6.30,0.60]]
 .map(([n,col,bg,t0,dur],i)=>({n,col,bg,t0,dur,w:0.86,h:0.54,cF:FRONT[i],cS:BACK.map((v,k)=>v+STEP[k]*i),c:FRONT[i].slice(),ry:0,rx:0}));
const MORPH=[[6.55,7.6],[6.7,7.75],[6.95,7.9],[7.1,8.0]]; // reordenación: Notion y Miro (que quedan detrás de la cámara) salen antes y pasan de largo por los lados
// Tras el giro de C11, las MISMAS cuatro interfaces vuelven a quedar de frente y se ven todas a la vez, en general (R4 · Apple).
// Sin pantallas extra: solo Notion, Miro, Linear y Slack.
const TW=7.5, TF=8.3, TEND=8.6;   // giro hasta 7,5 s · paso a frente 7,5–8,3 s · respiro hasta 8,6 s
const FINAL=[[-0.48,1.60,SZ-5.00],[0.47,1.63,SZ-5.15],[-0.45,0.97,SZ-4.90],[0.50,0.99,SZ-5.05]]; // 2×2 con ligeras diferencias de profundidad
function morphAt(p,i,t){const [a,b]=MORPH[i];let u=Math.min(1,Math.max(0,(Math.min(t,TW)-a)/(b-a)));u=ease(u);
 return{c:p.cF.map((v,k)=>v+(p.cS[k]-v)*u),ry:RY*u,rx:RX*u}}
function setPoses(t){PANELS.forEach((p,i)=>{const m=morphAt(p,i,t);
 const k=ease(Math.min(1,Math.max(0,(t-TW-i*0.05)/(TF-TW-0.15))));   // escalonado 0,05 s: Notion primero
 p.c=m.c.map((v,j)=>v+(FINAL[i][j]-v)*k);p.ry=m.ry*(1-k);p.rx=m.rx*(1-k)})}
const PP=(p,u,v,off=0)=>{const r=rotA([u,v,off],p.ry,p.rx);return[p.c[0]+r[0],p.c[1]+r[1],p.c[2]+r[2]]};
const quad=(p,u0,v0,u1,v1,off=0)=>[PP(p,u0,v0,off),PP(p,u1,v0,off),PP(p,u1,v1,off),PP(p,u0,v1,off)];
// curva de apertura medida en R2 (ancho normalizado frente a tiempo normalizado)
const OPEN=[[0,0.03],[0.09,0.12],[0.18,0.22],[0.27,0.35],[0.36,0.49],[0.45,0.6],[0.55,0.7],[0.64,0.79],[0.73,0.86],[0.82,0.93],[0.91,0.97],[1,1]];
const lerpTab=(T,u)=>{u=Math.min(1,Math.max(0,u));for(let i=1;i<T.length;i++)if(u<=T[i][0]){const[a,b]=[T[i-1],T[i]];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}return 1};
function openState(p,t){ if(t<p.t0) return null; const L=0.17;
 if(t<p.t0+L){const k=(t-p.t0)/L;return{w:0.012,h:0.55*k,line:true}}
 const u=(t-p.t0-L)/p.dur; return{w:Math.max(0.012,lerpTab(OPEN,u)),h:0.55+0.45*Math.min(1,Math.max(0,u))**0.8,line:false,u}}
// ---------- Cámara, parte 2: dentro ----------
const close=(p,d=1.05,dx=0)=>({pos:[p.cF[0]+dx,p.cF[1],p.cF[2]+d],tgt:p.cF.slice()}); // de frente
const N=PANELS;
const KEYS=[ // t, cámara. Entre claves: ease in-out (fluido, sin arranques secos)
 [TX,  {pos:[0,1.27,SZ],tgt:[-0.3,1.29,SZ-2]}],
 [3.95,close(N[0],1.05)],                    // push lento hacia Notion mientras se abre
 [4.35,close(N[1],1.25,-0.05)],[5.2,close(N[1],1.05)],
 [5.55,close(N[2],1.25,-0.05)],[6.2,close(N[2],1.05)],
 [6.5,close(N[3],1.2,-0.05)], [7.0,close(N[3],1.05)],
 [8.0, {pos:[-0.30,1.80,SZ-2.40],tgt:[-0.08,1.30,SZ-5.15]}]];   // mismo alejamiento que v3.2: C11 no cambia
// Al girar a frente, la cámara se funde (sin parar) hacia un encuadre frontal de las cuatro
const FRONTCAM=t=>{const d=Math.min(1,Math.max(0,(t-TF)/(TEND-TF)));return{pos:[0.02+0.03*d,1.30,SZ-2.55+0.08*d],tgt:[0.01,1.30,SZ-5.02]}};   // deriva lenta sobre el muro (Apple)   // deriva lenta sobre el muro (Apple)  // algo de lado (≈30° de la normal): las capas se abren como en el hero de Linear   // alejamiento: se ven las cuatro
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function insideCam(t){const o=insideCamOld(t);if(t<=TW)return o;const w=ease(Math.min(1,(t-TW)/(TF-TW))),f=FRONTCAM(t);return{pos:mix(o.pos,f.pos,w),tgt:mix(o.tgt,f.tgt,w)}}
function insideCamOld(t){for(let i=1;i<KEYS.length;i++)if(t<=KEYS[i][0]){const[ta,a]=KEYS[i-1],[tb,b]=KEYS[i];const k=ease((t-ta)/(tb-ta));return{pos:mix(a.pos,b.pos,k),tgt:mix(a.tgt,b.tgt,k)}}return KEYS[KEYS.length-1][1]}
const FOCUS=[[3.95,N[0]],[5.2,N[1]],[6.2,N[2]],[7.0,N[3]],[99,{c:[0,1.3,SZ-5.0]}]];
function focusIn(t,cam){ // el foco sigue al panel activo y cambia cuando empieza el viaje al siguiente
 const best=FOCUS.find(([tt])=>t<tt)[1];
 return Math.hypot(...best.c.map((v,i)=>v-cam.pos[i]))}
function camAt(t){setPoses(t);
 if(t<TX){const d=deskDist(t),s=Math.min(1,t/TX),e=s*s*(3-2*s);return{pos:[0.18*(1-e),1.34-0.07*e,SZ+d],tgt:[-0.05*e,1.25,SZ-1.5],focus:Math.max(0.05,d),blurMul:1+Math.min(3,deskRate(t)/4)}}
 const c=insideCam(t);return{...c,focus:focusIn(t,c),blurMul:1}}
// ---------- Proyección ----------
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
function mk(c){const fw=nrm(sub(c.tgt,c.pos)),rt=nrm(cross(fw,[0,1,0])),up=cross(rt,fw);return{...c,P(p){const d=sub(p,c.pos),z=dot(d,fw);if(z<0.03)return null;return[W/2+dot(d,rt)/z*K,H/2-dot(d,up)/z*K,z]},blur(z){return Math.min(8,3.75*F*F/1000*Math.abs(1/c.focus-1/z))}}}
let fid=0,PFX='a';const pts2=q=>q.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ');
function poly(cm,pts,fill,ex=''){const q=pts.map(p=>cm.P(p));if(q.some(v=>!v))return null;return{z:q.reduce((s,v)=>s+v[2],0)/q.length,q,s:`<polygon points="${pts2(q)}" fill="${fill}" ${ex}/>`}}
const rectZ=(x0,y0,x1,y1,z)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],rectY=(x0,z0,x1,z1,y)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]];
function box(x0,y0,z0,x1,y1,z1,top,front,side){return[[rectY(x0,z0,x1,z1,y1),top],[rectZ(x0,y0,x1,y1,z1),front],[[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],side||front],[[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],side||front]]}
function blurWrap(cm,it,extra=0){const b=cm.blur(it.z)*(cm.blurMul||1)+extra;if(b<=0.4)return it.s;fid++;return `<g filter="url(#${PFX}b${fid})"><defs><filter id="${PFX}b${fid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${Math.min(10,b).toFixed(2)}"/></filter></defs>${it.s}</g>`}
// ---------- Mundo interior ----------
function panelSVG(cm,p,t){const st=openState(p,t);if(!st)return null;const{col,bg}=p;const w=p.w*st.w,h=p.h*st.h;
 if(st.line){const q=poly(cm,quad(p,-0.006,-h/2,0.006,h/2),col,`style="filter:drop-shadow(0 0 8px ${col})"`);return q&&{z:q.z,s:q.s}}
 const glow=4+16*Math.min(1,st.u);const q=poly(cm,quad(p,-w/2,-h/2,w/2,h/2),bg,`stroke="${col}" stroke-width="1.2" style="filter:drop-shadow(0 0 ${glow.toFixed(0)}px ${col})"`);if(!q)return null;
 let s=q.s;const ink=bg==='#141518'?'#3a3d46':'#d6d3cf';const cont=Math.min(1,Math.max(0,(st.u-0.45)/0.4)); // el contenido aparece cuando ya casi está abierta
 const ln=(x0,y0,x1,y1,cl)=>{const r=poly(cm,quad(p,x0,y0,x1,y1,0.002),cl,`opacity="${cont.toFixed(2)}"`);if(r)s+=r.s};
 if(cont>0){ln(-w/2,h/2-0.06,w/2,h/2,bg==='#141518'?'#1f2126':'#ebe8e4');for(let i=0;i<4;i++)ln(-w/2+0.07,h/2-0.13-i*0.08,-w/2+0.07+w*(0.55-((i*3)%4)*0.09),h/2-0.15-i*0.08,i==0?col:ink);
  const lab=cm.P(PP(p,-w/2,h/2+0.035));if(lab)s+=`<text x="${lab[0]}" y="${lab[1]}" font-size="${Math.max(6,0.05*K/lab[2]).toFixed(1)}" font-family="Inter" font-weight="700" fill="${col}" opacity="${cont.toFixed(2)}">${p.n}</text>`}
 return{z:q.z,s}}
function inner(cm,t){const out=[];for(const p of N){const r=panelSVG(cm,p,t);if(r)out.push(r)}out.sort((a,b)=>b.z-a.z);return out.map(it=>blurWrap(cm,it)).join('')}
const innerBg=`<rect width="${W}" height="${H}" fill="#07080B"/><rect width="${W}" height="${H}" fill="url(#haze)"/>`;
// ---------- Escritorio ----------
function scene(){const L=[];const add=(p,f,ex)=>L.push([p,f,ex]);
 add(rectZ(-3,0,3,3.2,-0.56),'url(#wall)');
 add(rectZ(0.55,1.20,1.08,1.92,-0.55),'#F7F3EE','stroke="#d8d0c6" stroke-width="2"');add(rectZ(0.62,1.62,0.78,1.82,-0.548),C.doc);add(rectZ(0.85,1.62,1.01,1.82,-0.548),C.draw);add(rectZ(0.62,1.30,0.78,1.50,-0.548),C.task);add(rectZ(0.85,1.30,1.01,1.50,-0.548),C.chat);
 add(rectZ(-1.08,1.05,-0.58,1.62,-0.55),'#d9d4ce');add(rectZ(-0.98,1.18,-0.76,1.46,-0.545),'#fff');for(let i=0;i<4;i++)add(rectZ(-0.95,1.40-i*0.06,-0.95+0.10+((i*7)%5)*0.02,1.415-i*0.06,-0.544),C.draw);
 L.push(...box(-1.12,1.86,-0.56,-0.40,1.90,-0.36,C.coral,'#d85a4c'));L.push(...box(-1.0,0.70,-0.56,1.0,0.75,0.25,'#E7E0D8','#cfc6bc'));add(rectY(-0.62,-0.12,0.62,0.20,0.752),C.coral);add(rectY(-0.5,-0.15,0.5,0.12,0.7522),'url(#spill)');
 L.push(...box(-0.03,0.75,-0.22,0.03,1.03,-0.18,'#2a2b30','#232428'));L.push(...box(-0.39,1.01,-0.19,0.39,1.49,-0.16,'#26272c','#1B1C20'));add(rectZ(-0.355,1.045,0.355,1.455,-0.158),'#07080B','data-screen="1"');add(rectZ(0.385,1.30,0.455,1.37,-0.159),C.task);
 L.push(...box(-0.22,0.752,0.02,0.22,0.772,0.14,'#f4f1ee','#e0dbd5'));L.push(...box(0.48,0.752,-0.06,0.74,0.772,0.14,C.doc,'#6f60d8'));add(rectY(0.51,-0.03,0.71,0.11,0.7725),'#efeaff');
 L.push(...box(-0.47,0.752,0.0,-0.36,0.762,0.07,'#111','#222'));add(rectY(-0.46,0.005,-0.37,0.065,0.763),C.chat);L.push(...box(0.33,0.752,0.04,0.42,0.86,0.12,'#fafafa','#ededed'));L.push(...box(0.80,0.752,-0.30,0.92,0.95,-0.18,'#7fb069','#5d8f4c'));
 L.push(...box(-0.78,0.752,-0.05,-0.62,0.77,0.08,C.coral,C.coral));L.push(...box(-0.71,0.77,0.0,-0.68,1.40,0.03,C.coral,C.coral));L.push(...box(-0.71,1.37,0.0,-0.40,1.40,0.15,C.coral,C.coral));L.push(...box(-0.50,1.30,0.08,-0.34,1.40,0.22,'#f4f1ee','#e8e4df'));
 L.push(...box(-1.15,0.45,0.55,-0.55,1.05,0.95,'#f2f2f2','#e7e7e7'));return L}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const DUST=[...Array(40)].map(()=>[-0.9+1.8*rnd(),0.85+0.9*rnd(),-0.4+2.4*rnd(),rnd()]);

// ---------- C13 · Texto en primer plano (R5 · Grok) ----------
// Medido en la referencia: corte seco del UI a un primer plano extremo de la frase (letras cortadas por los bordes,
// ~40 % del alto de cuadro), deriva lenta lateral (~0,25 anchos de cuadro/s), un deslizamiento rápido a las palabras
// siguientes y un alejamiento que revela que la frase es el mensaje dentro de la interfaz.
// (El alejamiento de Grok queda tapado por la pausa del reproductor en la grabación: su curva es una propuesta.)
const TT=8.6, TALL=10.2;
const MSG='Which one is the latest?', FS=13;               // ⚠ frase y tipografía provisionales
const cw=ch=>' iljt.,!?\''.includes(ch)?0.29:('mwMW'.includes(ch)?0.84:(ch===ch.toUpperCase()&&ch.trim()?0.68:0.56));
const tW=str=>[...str].reduce((a,ch)=>a+cw(ch)*FS,0);
const PAN={x:150,y:60,w:340,h:240};
const BW=tW(MSG)+34, BX=PAN.x+PAN.w-18-BW, BY=PAN.y+PAN.h-58, BH=26, TX0=BX+11, TY0=BY+17.5;
const at=i=>TX0+tW(MSG.slice(0,i));                       // x del carácter i
const wc=(a,b)=>(at(MSG.indexOf(a))+at(MSG.indexOf(b)+b.length))/2;
const SCLOSE=13;
function textCam(t){const yc=TY0-FS*0.36;
 const x1=wc('one','is'), x2=x1+0.16*W/SCLOSE, x3=wc('latest?','latest?')-0.10*W/SCLOSE, x4=x3+0.06*W/SCLOSE;
 if(t<9.25)return{S:SCLOSE,cx:x1+(x2-x1)*(t-TT)/(9.25-TT),cy:yc,m:0};               // deriva lenta
 if(t<9.5){const k=ease((t-9.25)/0.25);return{S:SCLOSE,cx:x2+(x3-x2)*k,cy:yc,m:0}}  // deslizamiento a "latest?"
 if(t<9.75)return{S:SCLOSE,cx:x3+(x4-x3)*(t-9.5)/0.25,cy:yc,m:0};                   // se asienta
 const k=ease(Math.min(1,(t-9.75)/0.4));                                            // alejamiento 0,4 s
 const S=Math.exp(Math.log(SCLOSE)*(1-k)), dx=(x4-(PAN.x+PAN.w/2))*k, dy=(yc-(PAN.y+PAN.h/2))*k; // la frase viaja en línea recta en pantalla hasta su sitio
 return{S,cx:x4-dx/S,cy:yc-dy/S,m:k}}
const mixc=(a,b,k)=>'#'+[0,1,2].map(i=>Math.round(parseInt(a.substr(1+2*i,2),16)*(1-k)+parseInt(b.substr(1+2*i,2),16)*k).toString(16).padStart(2,'0')).join('');
function textScene(t){const v=textCam(t),m=v.m;const T=`translate(${W/2} ${H/2}) scale(${v.S}) translate(${-v.cx} ${-v.cy})`;
 const ln=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="${c}"/>`;
 let g=`<rect x="${PAN.x}" y="${PAN.y}" width="${PAN.w}" height="${PAN.h}" rx="6" fill="#FFF4F8" stroke="${C.chat}" stroke-width="${1.2}" />`+
  `<rect x="${PAN.x}" y="${PAN.y}" width="${PAN.w}" height="20" rx="6" fill="#f4f1ef"/>`+
  `<text x="${PAN.x+2}" y="${PAN.y-7}" font-size="11" font-weight="600" fill="${C.chat}">Slack</text>`+
  ln(PAN.x+18,PAN.y+40,150,C.chat)+ln(PAN.x+18,PAN.y+60,90,'#e4e0dc')+ln(PAN.x+18,PAN.y+80,120,'#e4e0dc')+ln(PAN.x+18,PAN.y+100,70,'#e4e0dc')+
  `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="13" fill="${C.chat}" opacity="${m}"/>`+
  `<text x="${TX0}" y="${TY0}" font-size="${FS}" font-weight="500" fill="${mixc(C.chat,'#ffffff',m)}">${MSG}</text>`;
 return innerBg+`<g opacity="${m}"><rect x="${W/2-PAN.w/2*v.S}" y="${H/2-PAN.h/2*v.S}" width="${PAN.w*v.S}" height="${PAN.h*v.S}" fill="${C.chat}" opacity=".0"/></g>`+
  `<g transform="${T}" ${m>0.02?`filter="url(#${PFX}gl)"`:''}>${g}</g>`+
  `<defs><filter id="${PFX}gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="${6/v.S}" result="b"/><feFlood flood-color="${C.chat}" flood-opacity="${0.55*m}"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`+
  `<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".08"/><rect width="${W}" height="${H}" fill="url(#vig)" opacity="${m}"/>`}
function frame(t){if(t>=TT)return textScene(t);fid=0;const cm=mk(camAt(t));let s='';
 if(t<TX){const items=[];let scr=null;for(const [p,f,ex] of scene()){const q=poly(cm,p,f,ex||'');if(!q)continue;if(ex&&ex.includes('data-screen'))scr=q;items.push(q)}
  items.sort((a,b)=>b.z-a.z);s+=`<rect width="${W}" height="${H}" fill="#ECE8E3"/>`;
  for(const it of items){s+=blurWrap(cm,it);if(it===scr)s+=`<defs><clipPath id="${PFX}win"><polygon points="${pts2(scr.q)}"/></clipPath></defs><g clip-path="url(#${PFX}win)">${innerBg}</g>`}
  for(const [x,y,z,a] of DUST){const p=cm.P([x+0.02*Math.sin(t*0.8+a*6),y+0.015*t,z]);if(!p)continue;const rr=0.004*K/p[2];if(rr>2.2)continue;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${Math.max(0.5,rr).toFixed(2)}" fill="#fff" opacity="${(0.35+0.4*a)/(1+cm.blur(p[2])*0.4)}"/>`}
  s+=`<rect width="${W}" height="${H}" fill="url(#sun)"/><rect width="${W}" height="${H}" fill="url(#vig)" opacity=".45"/>`;
 } else s+=innerBg+inner(cm,t)+`<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".10"/><rect width="${W}" height="${H}" fill="url(#vig)"/>`;
 return s}
const defs=`<defs><linearGradient id="wall" x1="0" x2="1"><stop offset="0" stop-color="#F3E7D8"/><stop offset=".5" stop-color="#ECE8E3"/><stop offset="1" stop-color="#E2DFDC"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".28"/><stop offset=".45" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient><radialGradient id="spill" cx="50%" cy="10%" r="70%"><stop offset="0" stop-color="#5a6cff" stop-opacity=".35"/><stop offset="1" stop-color="#5a6cff" stop-opacity="0"/></radialGradient><radialGradient id="haze" cx="50%" cy="55%" r="65%"><stop offset="0" stop-color="#151a28"/><stop offset="1" stop-color="#07080B" stop-opacity="0"/></radialGradient><radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter></defs>`;
const KF=[
 {t:0.0, id:'C1',ver:'Escritorio en calma, luz de mañana, polvo. Monitor encendido y negro.',int:'Contemplación. Como el logo quieto de la referencia: el cuadro se deja mirar.'},
 {t:1.6, id:'C2',ver:'Casi igual: la cámara solo ha avanzado ~20 cm (deriva). La silla empieza a desplazarse.',int:'La quietud carga la tensión. El ojo ya está en la pantalla.'},
 {t:2.05,id:'C3',ver:'Aceleración (R1): la pantalla crece cada vez más rápido. El primer término se desenfoca con la velocidad.',int:'Absorción: fluido, sin golpe, pero decidido.'},
 {t:2.28,id:'C4',ver:'El marco sale por los bordes. Solo queda el negro de la pantalla.',int:'Como atravesar el hueco del logo: el negro de la pantalla ES el espacio siguiente.'},
 {t:2.75,id:'C5',ver:'Negro profundo con niebla. Nace una línea vertical morada: un caret (R2).',int:'Silencio visual y una sola señal de vida.'},
 {t:3.3, id:'C6',ver:'La línea se abre a lo ancho (ease-out) y crece un poco en alto. La cámara se acerca despacio.',int:'La interfaz se abre como un plano que se abre, no aparece de golpe.'},
 {t:3.85,id:'C7',ver:'Notion abierta, de cerca (~75 % del cuadro). El contenido aparece al final de la apertura.',int:'Reconocer: "esto es Notion". Una sola cosa a la vez.'},
 {t:4.6, id:'C8',ver:'La cámara viaja en profundidad; Notion queda atrás desenfocada; Miro se abre de frente.',int:'Fluidez: el viaje une las interfaces, no hay cortes.'},
 {t:5.85,id:'C9',ver:'Linear se abre de frente, más rápido (0,75 s).',int:'El ritmo se acelera poco a poco: prepara el caos.'},
 {t:6.85,id:'C10',ver:'Slack abierta (0,6 s, la más rápida).',int:'La cuarta llega antes de que acabe de asentarse la tercera.'},
 {t:7.45,id:'C11',ver:'Las cuatro giran en perspectiva mientras la cámara retrocede. El giro se queda así: no llegan a formar la pila.',int:'Las piezas sueltas se inclinan: anuncian que hay algo más grande.'},
 {t:8.4, id:'C12',ver:'Las cuatro vuelven de la perspectiva al frente y quedan juntas en 2×2, todas a la vista (Apple). Solo nuestras cuatro interfaces.',int:'Ver el conjunto, en general: cuatro lugares separados. Aquí entran los cursores.'},
 {t:8.62,id:'C13a',ver:'CORTE SECO (Grok). Primer plano extremo de la frase: "…one is", letras cortadas por los bordes, rosa de Slack sobre su fondo claro.',int:'Leer de cerca, casi demasiado cerca: la frase importa.'},
 {t:9.2, id:'C13b',ver:'Deriva lateral lenta sobre las palabras (≈0,25 anchos de cuadro por segundo).',int:'El ojo lee al ritmo de la cámara.'},
 {t:9.55,id:'C13c',ver:'Tras un deslizamiento rápido (0,25 s), la cámara se asienta en "latest?".',int:'La palabra clave queda sola en cuadro.'},
 {t:9.9, id:'C13d',ver:'Alejamiento (0,4 s): la frase encoge y su fondo se convierte en el panel de Slack; aparece la burbuja.',int:'Entender de dónde viene la frase.'},
 {t:10.2,id:'C13e',ver:'Revelado: la frase es un mensaje dentro de Slack.',int:'La pregunta vive en una de las cuatro apps.'}];
function card(k){PFX=k.id;const c=camAt(k.t);const info=k.t>=TT?`inserto · texto ×${textCam(k.t).S.toFixed(1)}`:k.t<TX?`a ${deskDist(k.t).toFixed(2)} m del cristal · velocidad ${deskRate(k.t).toFixed(2)}/s`:`dentro · foco ${c.focus.toFixed(2)} m`;
 return `<div class="c"><div class="h"><b>${k.id}</b><span>${k.t.toFixed(2)} s · f${Math.round(k.t*30)}</span></div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}${frame(k.t)}</svg><div class="l">35 mm · ${info}</div><dl><dt>Mostramos</dt><dd>${k.ver}</dd><dt>Intención</dt><dd>${k.int}</dd></dl></div>`}
// ---------- Gráficos: referencia medida frente a propuesta ----------
const REF_ZOOM=[[1.617,23],[1.634,25],[1.667,25],[1.701,27],[1.734,30],[1.768,35],[1.801,41],[1.834,49],[1.868,59],[1.901,77],[1.934,117],[1.968,164],[2.001,210]];
const REF_CARD=[[3.30,16],[3.37,48],[3.43,80],[3.50,120],[3.57,168],[3.63,216],[3.70,272],[3.77,320],[3.83,360],[3.90,400],[3.97,432],[4.03,464],[4.10,488],[4.17,504],[4.23,520],[4.30,536],[4.37,544],[4.50,548],[4.60,552]];
function chart(title,xs,ys,series,xl,yl,ylab){const GW=640,GH=300,gx=x=>60+(x-xs[0])/(xs[1]-xs[0])*(GW-90),gy=y=>GH-40-(y-ys[0])/(ys[1]-ys[0])*(GH-90);let g=`<svg width="${GW}" height="${GH}" font-family="Inter"><rect width="${GW}" height="${GH}" fill="#15171d" rx="10"/><text x="16" y="22" font-size="13" font-weight="700" fill="#fff">${title}</text>`;
 for(const y of yl)g+=`<line x1="60" x2="${GW-30}" y1="${gy(y)}" y2="${gy(y)}" stroke="#262a33"/><text x="54" y="${gy(y)+4}" font-size="10" fill="#777" text-anchor="end">${y}</text>`;
 for(const x of xl)g+=`<line x1="${gx(x)}" x2="${gx(x)}" y1="40" y2="${GH-40}" stroke="#262a33"/><text x="${gx(x)}" y="${GH-24}" font-size="10" fill="#777" text-anchor="middle">${x}</text>`;
 series.forEach(([n,pts,col,dash],i)=>{g+=`<polyline points="${pts.map(([x,y])=>gx(x).toFixed(1)+','+gy(y).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.5" ${dash?'stroke-dasharray="4 4"':''}/>`;if(dash)pts.forEach(([x,y])=>g+=`<circle cx="${gx(x)}" cy="${gy(y)}" r="2.5" fill="${col}"/>`);g+=`<rect x="76" y="${46+i*16}" width="12" height="3" fill="${col}"/><text x="94" y="${51+i*16}" font-size="11" fill="#cfd3dc">${n}</text>`});
 return g+`<text x="${GW-30}" y="${GH-8}" font-size="10" fill="#888" text-anchor="end">${ylab}</text></svg>`}
// zoom: escala relativa (log) alineando el inicio de la aceleración
const refZ=REF_ZOOM.map(([t,s])=>[t-1.617,Math.log(s/23)]);
const ours=[];for(let t=TA-0.2;t<=TX;t+=1/60)ours.push([t-TA,Math.log(deskDist(Math.max(0,TA-0.0))/deskDist(t))]);
const g1=chart('Zoom-in: R1 medido (puntos) frente a la propuesta',[-0.2,0.8],[0,4.5],[['R1 · ElevenLabs, tamaño del logo (medido)',refZ,'#7fd1ff',true],['Propuesta · tamaño de la pantalla (0,65 s)',ours,'#FFD43B']],[-0.2,0,0.2,0.4,0.6,0.8],[0,1,2,3,4],'s desde el inicio de la aceleración · eje Y: ln(crecimiento)');
const refC=REF_CARD.map(([t,w])=>[t-3.30,w/552]);const oc=[];for(let u=0;u<=1;u+=0.02)oc.push([u*1.08,lerpTab(OPEN,u)]);
const g2=chart('Apertura de la interfaz: R2 medido (puntos) frente a la propuesta',[0,1.35],[0,1.05],[['R2 · Flows Agent, ancho del recuadro (medido)',refC,'#7fd1ff',true],['Propuesta · Notion (1,08 s; luego 0,9 / 0,75 / 0,6 s)',oc,'#FFD43B']],[0,0.25,0.5,0.75,1,1.25],[0,0.25,0.5,0.75,1],'s desde que la línea empieza a abrirse · eje Y: ancho normalizado');
// línea de tiempo
const tl=(()=>{const GW=1960,GH=110,gx=t=>20+t/TALL*(GW-40);let s=`<svg width="${GW}" height="${GH}" font-family="Inter"><rect width="${GW}" height="${GH}" fill="#15171d" rx="10"/>`;
 const seg=(a,b,y,col,txt)=>s+=`<rect x="${gx(a)}" y="${y}" width="${gx(b)-gx(a)}" height="22" rx="4" fill="${col}" opacity=".85"/><text x="${gx(a)+6}" y="${y+15}" font-size="11" fill="#0d0e12" font-weight="700">${txt}</text>`;
 seg(0,TA,12,'#cfc6bc','Escritorio · quietud con deriva');seg(TA,TX,12,'#FFD43B','Zoom-in (R1)');seg(TX,TALL,12,'#2a2e38','');s+=`<text x="${gx(TX)+6}" y="27" font-size="11" fill="#aaa">Dentro · negro atmosférico</text>`;
 for(const p of N){seg(p.t0,p.t0+0.17+p.dur,44,p.col,p.n);}seg(7.0,TW,44,'#e8eaf0','Giro');seg(TW,TEND,44,'#bfc5d2','De frente (Apple)');seg(TT,TALL,44,C.chat,'Texto (Grok)');
 for(let t=0;t<=TALL;t++)s+=`<line x1="${gx(t)}" x2="${gx(t)}" y1="74" y2="82" stroke="#666"/><text x="${gx(t)}" y="96" font-size="10" fill="#888" text-anchor="middle">${t}s</text>`;
 KF.forEach(k=>s+=`<circle cx="${gx(k.t)}" cy="78" r="3" fill="#FFD43B"/><text x="${gx(k.t)}" y="72" font-size="9" fill="#FFD43B" text-anchor="middle">${k.id}</text>`);return s+'</svg>'})();
const css=`body{font-family:Inter,sans-serif;background:#0d0e12;color:#e8eaf0;margin:24px;width:${W*3+64}px}h1{font-size:20px;margin:0}.k{color:#8a90a0;font-size:12px;margin:4px 0 14px}.g{display:grid;grid-template-columns:repeat(3,${W}px);gap:16px}.c{background:#15171d;border-radius:10px;padding:8px}.h{display:flex;font-size:12px;margin-bottom:6px}.h span{margin-left:auto;color:#8a90a0}svg{display:block;border-radius:5px}.l{font-size:11px;color:#FFD43B;margin:6px 2px 0}dl{display:grid;grid-template-columns:70px 1fr;gap:3px 8px;font-size:11px;margin:5px 2px 0}dt{color:#8a90a0}dd{margin:0}.tl{grid-column:span 3}`;
fs.writeFileSync('apertura-bocetos.html',`<!doctype html><meta charset="utf-8"><style>${css}</style><h1>Apertura v4.2 · 0–10,2 s · escritorio → zoom-in → interfaces una a una → giro en perspectiva → las cuatro de frente (Apple) → texto en primer plano (Grok)</h1><div class="k">Propuesta en bocetos. Movimientos calcados de las referencias medidas (R1 ElevenLabs zoom-in, R2 apertura del recuadro, R3 una a una, R4 Apple, todas a la vista, R5 texto de Grok). Escritorio e interfaces esquemáticos. Paramos antes de los cursores.</div><div class="g"><div class="tl">${tl}</div>${KF.map(card).join('')}<div class="c">${g1}</div><div class="c">${g2}</div></div>`);
console.log('KA',KA.toFixed(1),'rate fin',deskRate(TX).toFixed(1),'d(1.6)',deskDist(1.6).toFixed(2),'d(2.2)',deskDist(2.2).toFixed(2),'d(2.42)',deskDist(2.42).toFixed(3));
