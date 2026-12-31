// Apertura v2 (0–5 s): sin frase. Plano continuo, cinematográfico: el escritorio → la pantalla es una ventana → el espacio negro.
// Cámara 3D real (35 mm). Proporciones, parallax, recorte por la ventana y desenfoque salen del cálculo.
const fs=require('fs');
const C={doc:'#8C7BFF',draw:'#FF9F43',task:'#2ED573',chat:'#FF6B9A',coral:'#F26B5B'};
const W=640,H=360,F=35,vfov=2*Math.atan(12/F),K=(H/2)/Math.tan(vfov/2);
const SZ=-0.15, D0=2.75;
// ---- Cámara: deslizamiento a velocidad percibida constante, luego velocidad lineal que atraviesa el cristal, luego deriva ----
const TX=3.5;                    // cruce del cristal
const r=(()=>{let lo=.1,hi=3;for(let i=0;i<60;i++){const m=(lo+hi)/2;(TX-1/m) > 0 && (TX-1/m)+1/m>TX?0:0; const tc=TX-1/m; if(tc<0){lo=m;continue} // tc+1/m=TX siempre; elegimos r fijo
 hi=m}return 0.55})();          // ritmo de deslizamiento (log/s); la fase lineal dura 1/r ≈ 1,8 s
const TC=TX-1/r, dC=D0*Math.exp(-r*TC), v0=r*dC, TD=1.2;
function dist(t){ if(t<=TC) return D0*Math.exp(-r*t); if(t<=TX) return dC-v0*(t-TC); const u=Math.min(t-TX,TD); return -v0*(u-u*u/(2*TD)); }
function camAt(t){const d=dist(t),s=Math.min(1,t/TX),e=s*s*(3-2*s);
 const focus = t<3.25 ? Math.max(0.05,d) : (t<3.85 ? Math.max(0.05,d)+(1.75-Math.max(0.05,d))*((t-3.25)/0.6) : 1.75+d);
 return {pos:[0.26*(1-e),1.36-0.11*e,SZ+d],tgt:[0.0,1.25,SZ-1.5],focus}}
// ---- Proyección ----
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
function mk(c){const fw=nrm(sub(c.tgt,c.pos)),rt=nrm(cross(fw,[0,1,0])),up=cross(rt,fw);return{...c,P(p){const d=sub(p,c.pos),z=dot(d,fw);if(z<0.03)return null;return[W/2+dot(d,rt)/z*K,H/2-dot(d,up)/z*K,z]},blur(z){return Math.min(8,3.75*F*F/1000*Math.abs(1/c.focus-1/z))}}}
let fid=0,PFX='a';const pts2=q=>q.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ');
function poly(cm,pts,fill,ex=''){const q=pts.map(p=>cm.P(p));if(q.some(v=>!v))return null;return{z:q.reduce((s,v)=>s+v[2],0)/q.length,q,s:`<polygon points="${pts2(q)}" fill="${fill}" ${ex}/>`}}
const rectZ=(x0,y0,x1,y1,z)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],rectY=(x0,z0,x1,z1,y)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]];
function box(x0,y0,z0,x1,y1,z1,top,front,side){return[[rectY(x0,z0,x1,z1,y1),top],[rectZ(x0,y0,x1,y1,z1),front],[[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],side||front],[[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],side||front]]}
function blurWrap(cm,it){const b=cm.blur(it.z);if(b<=0.4)return it.s;fid++;return `<g filter="url(#${PFX}b${fid})"><defs><filter id="${PFX}b${fid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${b.toFixed(2)}"/></filter></defs>${it.s}</g>`}
// ---- El mundo interior (detrás del cristal): cuatro interfaces a distintas profundidades ----
const PANELS=[ // nombre, x, y, z, w, h, color agente, fondo, encendido completo (s)
 ['Notion',-0.40,1.30,SZ-1.85,0.86,0.54,C.doc,'#ffffff',3.6],
 ['Miro',   0.62,1.52,SZ-2.10,0.80,0.50,C.draw,'#f3f1ee',3.95],
 ['Linear', 0.12,0.92,SZ-3.00,0.90,0.56,C.task,'#141518',4.3],
 ['Slack',  1.20,0.70,SZ-3.80,0.62,0.40,C.chat,'#ffffff',4.55]];
function inner(cm,t){const out=[];
 for(const [n,x,y,z,w,h,col,bg,ton] of PANELS){
  // antes del cruce: presencias tenues (se intuyen, no se leen). Después: se encienden suaves, escalonadas.
  const lit = t<TX ? 0.14 : 0.14+0.86*Math.min(1,Math.max(0,(t-(ton-0.45))/0.45));
  const ex=`opacity="${lit.toFixed(2)}" style="filter:drop-shadow(0 0 ${(4+16*lit).toFixed(0)}px ${col})"`;
  const p=poly(cm,rectZ(x-w/2,y-h/2,x+w/2,y+h/2,z),bg,ex+` stroke="${col}" stroke-width="1.2"`);if(!p)continue;
  let s=p.s;const ink=bg==='#141518'?'#3a3d46':'#d6d3cf';
  const ln=(x0,y0,x1,y1,c)=>{const q=poly(cm,rectZ(x0,y0,x1,y1,z+0.002),c,`opacity="${lit.toFixed(2)}"`);if(q)s+=q.s};
  ln(x-w/2,y+h/2-0.06,x+w/2,y+h/2,bg==='#141518'?'#1f2126':'#ebe8e4');
  for(let i=0;i<4;i++)ln(x-w/2+0.07,y+h/2-0.13-i*0.08,x-w/2+0.07+w*(0.55-((i*3)%4)*0.09),y+h/2-0.15-i*0.08,i==0?col:ink);
  const lab=cm.P([x-w/2,y+h/2+0.03,z]);if(lab)s+=`<text x="${lab[0]}" y="${lab[1]}" font-size="${Math.max(6,0.05*K/lab[2]).toFixed(1)}" font-family="Inter" font-weight="700" fill="${col}" opacity="${lit.toFixed(2)}">${n}</text>`;
  out.push({z:p.z,s})}
 out.sort((a,b)=>b.z-a.z);return out.map(it=>blurWrap(cm,it)).join('')}
const innerBg=`<rect width="${W}" height="${H}" fill="#07080B"/><rect width="${W}" height="${H}" fill="url(#haze)"/>`;
// ---- Escritorio ----
function scene(){const L=[];const add=(p,f,ex)=>L.push([p,f,ex]);
 add(rectZ(-3,0,3,3.2,-0.56),'url(#wall)');
 add(rectZ(0.55,1.20,1.08,1.92,-0.55),'#F7F3EE','stroke="#d8d0c6" stroke-width="2"');
 add(rectZ(0.62,1.62,0.78,1.82,-0.548),C.doc);add(rectZ(0.85,1.62,1.01,1.82,-0.548),C.draw);add(rectZ(0.62,1.30,0.78,1.50,-0.548),C.task);add(rectZ(0.85,1.30,1.01,1.50,-0.548),C.chat);
 add(rectZ(-1.08,1.05,-0.58,1.62,-0.55),'#d9d4ce');add(rectZ(-0.98,1.18,-0.76,1.46,-0.545),'#fff');for(let i=0;i<4;i++)add(rectZ(-0.95,1.40-i*0.06,-0.95+0.10+((i*7)%5)*0.02,1.415-i*0.06,-0.544),C.draw);
 L.push(...box(-1.12,1.86,-0.56,-0.40,1.90,-0.36,C.coral,'#d85a4c'));
 L.push(...box(-1.0,0.70,-0.56,1.0,0.75,0.25,'#E7E0D8','#cfc6bc'));
 add(rectY(-0.62,-0.12,0.62,0.20,0.752),C.coral);
 add(rectY(-0.5,-0.15,0.5,0.12,0.7522),'url(#spill)');                          // luz de la pantalla sobre la mesa
 L.push(...box(-0.03,0.75,-0.22,0.03,1.03,-0.18,'#2a2b30','#232428'));
 L.push(...box(-0.39,1.01,-0.19,0.39,1.49,-0.16,'#26272c','#1B1C20'));
 add(rectZ(-0.355,1.045,0.355,1.455,-0.158),'#07080B','data-screen="1"');
 add(rectZ(0.385,1.30,0.455,1.37,-0.159),C.task);
 L.push(...box(-0.22,0.752,0.02,0.22,0.772,0.14,'#f4f1ee','#e0dbd5'));
 L.push(...box(0.48,0.752,-0.06,0.74,0.772,0.14,C.doc,'#6f60d8'));add(rectY(0.51,-0.03,0.71,0.11,0.7725),'#efeaff');
 L.push(...box(-0.47,0.752,0.0,-0.36,0.762,0.07,'#111','#222'));add(rectY(-0.46,0.005,-0.37,0.065,0.763),C.chat);
 L.push(...box(0.33,0.752,0.04,0.42,0.86,0.12,'#fafafa','#ededed'));
 L.push(...box(0.80,0.752,-0.30,0.92,0.95,-0.18,'#7fb069','#5d8f4c'));
 L.push(...box(-0.78,0.752,-0.05,-0.62,0.77,0.08,C.coral,C.coral));L.push(...box(-0.71,0.77,0.0,-0.68,1.40,0.03,C.coral,C.coral));L.push(...box(-0.71,1.37,0.0,-0.40,1.40,0.15,C.coral,C.coral));L.push(...box(-0.50,1.30,0.08,-0.34,1.40,0.22,'#f4f1ee','#e8e4df'));
 L.push(...box(-1.15,0.45,0.55,-0.55,1.05,0.95,'#f2f2f2','#e7e7e7'));
 return L}
// polvo en suspensión (semilla fija): da aire y profundidad a la luz de la mañana
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const DUST=[...Array(40)].map(()=>[-0.9+1.8*rnd(),0.85+0.9*rnd(),-0.4+2.4*rnd(),rnd()]);
function frame(t){fid=0;const cm=mk(camAt(t));let s='';
 if(dist(t)>0.03){ // aún fuera: escritorio + ventana al interior recortada por la pantalla
  const items=[];let scr=null;for(const [p,f,ex] of scene()){const q=poly(cm,p,f,ex||'');if(!q)continue;if(ex&&ex.includes('data-screen'))scr=q;items.push(q)}
  items.sort((a,b)=>b.z-a.z);s+=`<rect width="${W}" height="${H}" fill="#ECE8E3"/>`;
  for(const it of items){s+=blurWrap(cm,it);if(it===scr){s+=`<defs><clipPath id="${PFX}win"><polygon points="${pts2(scr.q)}"/></clipPath></defs><g clip-path="url(#${PFX}win)">${innerBg}${inner(cm,t)}</g>`}}
  for(const [x,y,z,a] of DUST){const p=cm.P([x+0.02*Math.sin(t*0.8+a*6),y+0.015*t,z]);if(!p)continue;const b=cm.blur(p[2]);const rr=0.004*K/p[2];if(rr>2.2)continue;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${Math.max(0.5,0.004*K/p[2]).toFixed(2)}" fill="#fff" opacity="${(0.35+0.4*a)/(1+b*0.4)}"/>`}
  s+=`<rect width="${W}" height="${H}" fill="url(#sun)"/>`;
 } else { s+=innerBg+inner(cm,t)+`<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".10"/>`; }
 return s+`<rect width="${W}" height="${H}" fill="url(#vig)" opacity="${t<TX?0.45:1}"/>`}
const defs=`<defs><linearGradient id="wall" x1="0" x2="1"><stop offset="0" stop-color="#F3E7D8"/><stop offset=".5" stop-color="#ECE8E3"/><stop offset="1" stop-color="#E2DFDC"/></linearGradient>
<linearGradient id="sun" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".28"/><stop offset=".45" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>
<radialGradient id="spill" cx="50%" cy="10%" r="70%"><stop offset="0" stop-color="#5a6cff" stop-opacity=".35"/><stop offset="1" stop-color="#5a6cff" stop-opacity="0"/></radialGradient>
<radialGradient id="haze" cx="50%" cy="55%" r="65%"><stop offset="0" stop-color="#151a28"/><stop offset="1" stop-color="#07080B" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter></defs>`;
const KF=[
 {t:0.0,id:'B1',p:'P01',ver:'Luz de mañana lateral, polvo en el aire. El escritorio en calma. El monitor encendido pero oscuro: dentro se intuyen cuatro brillos de color, desenfocados.',int:'Calma y belleza primero (cine, no anuncio). Algo vive dentro de esa pantalla y no sabemos qué: la pregunta.'},
 {t:1.0,id:'B2',p:'P01',ver:'La cámara ya se desliza (arranca en movimiento) en un arco suave que se centra. La silla y la lámpara pasan más rápido que la pared.',int:'Una mirada que se acerca con decisión, sin prisa. El parallax dice "esto es un lugar real".'},
 {t:2.1,id:'B3',p:'P01',ver:'La pantalla gana tamaño. A través del cristal los brillos tienen parallax propio: hay profundidad DENTRO del monitor.',int:'El descubrimiento clave: la pantalla no es una superficie, es una ventana.'},
 {t:2.9,id:'B4',p:'P01→P02',ver:'El marco sale por los bordes. Luz azulada de la pantalla en la mesa. El interior ocupa casi todo el cuadro.',int:'Pasamos de mirar la ventana a estar en el umbral. La luz cálida cede ante la luz fría.'},
 {t:3.3,id:'B5',p:'P02',ver:'Cruce del cristal a velocidad constante (sin golpe). Solo queda el negro y las cuatro presencias, aún tenues.',int:'Entrar, no saltar. La continuidad es la emoción: el mismo plano nos ha llevado de un escritorio a otro mundo.'},
 {t:4.0,id:'B6',p:'P02',ver:'Dentro, la cámara desacelera y el foco viaja a Notion (rack focus). Notion y Miro se encienden suave.',int:'Primer reconocimiento: "eso es una app que uso".'},
 {t:4.95,id:'B7',p:'P02',ver:'Las cuatro encendidas: Notion cerca, Miro media, Linear y Slack al fondo. Cámara casi quieta.',int:'Comprender el espacio: cuatro lugares separados. Aquí paramos: después vienen los cursores (P04).'}];
function card(k){PFX=k.id;const d=dist(k.t);return `<div class="c"><div class="h"><b>${k.id} · ${k.p}</b><span>${k.t.toFixed(2)} s · f${Math.round(k.t*30)}</span></div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}${frame(k.t)}</svg><div class="l">35 mm · ${d>0?`a ${d.toFixed(2)} m del cristal`:`${(-d).toFixed(2)} m dentro`} · foco ${camAt(k.t).focus.toFixed(2)} m</div><dl><dt>Mostramos</dt><dd>${k.ver}</dd><dt>Intención</dt><dd>${k.int}</dd></dl></div>`}
// ---- Gráfico de velocidad percibida ----
const rate=(fn,t,h=1/60)=>{const a=fn(t),b=fn(t+h);return a>0.05&&b>0.05?Math.log(a/b)/h:null};
const sm=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const prev=(()=>{const rA=.55,rB=.30,T1=1.3,T2=1.9,TC2=2.55,DT=1/600;let d=D0;const tb=[];for(let t=0;t<=TC2;t+=DT){tb.push(d);d*=Math.exp(-(rA+(rB-rA)*sm(T1,T2,t))*DT)}const dc=tb[tb.length-1],v=.3*dc,a=2*((dc+.1)-v*.45)/(.45*.45);return t=>t<=TC2?tb[Math.round(t/DT)]:dc-v*(t-TC2)-a*(t-TC2)**2/2})();
const curves=[['Propuesta v2: deslizamiento constante y cruce a velocidad constante (cine)',dist,'#FFD43B',3],['v1 descartada: respiración + golpe (con la frase; más dinámica)',prev,'#ff7a7a',2],['Demasiado rápido (1 s)',t=>{const u=Math.min(1,t);const e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;return D0-2.85*e},'#7fd1ff',2],['Demasiado lento (7 s)',t=>D0*Math.exp(-Math.log(D0/0.6)/7*t),'#9a9fb0',2]];
const GW=1240,GH=300,gx=t=>70+t/5*(GW-110),gy=v=>GH-40-v/3*(GH-80);
let g=`<svg width="${GW}" height="${GH}" font-family="Inter"><rect width="${GW}" height="${GH}" fill="#15171d" rx="10"/>`;
for(let v=0;v<=3;v+=0.5)g+=`<line x1="70" x2="${GW-40}" y1="${gy(v)}" y2="${gy(v)}" stroke="#262a33"/><text x="60" y="${gy(v)+4}" font-size="10" fill="#777" text-anchor="end">${v}</text>`;
for(let t=0;t<=5;t+=0.5)g+=`<line x1="${gx(t)}" x2="${gx(t)}" y1="30" y2="${GH-40}" stroke="${t%1?'#1d2028':'#2a2e38'}"/><text x="${gx(t)}" y="${GH-24}" font-size="10" fill="#777" text-anchor="middle">${t}s</text>`;
g+=`<rect x="${gx(TC)}" y="30" width="${gx(TX)-gx(TC)}" height="${GH-70}" fill="#FFD43B" opacity=".06"/><text x="${gx(TC)+4}" y="${GH-48}" font-size="10" fill="#FFD43B">aproximación al cristal</text><line x1="${gx(TX)}" x2="${gx(TX)}" y1="30" y2="${GH-40}" stroke="#fff" stroke-dasharray="3 3"/><text x="${gx(TX)+4}" y="44" font-size="10" fill="#fff">cruce 3,5 s</text><text x="${gx(TX)+4}" y="${GH-48}" font-size="10" fill="#aaa">dentro: desacelera y se queda casi quieta</text>`;
curves.forEach(([n,fn,col,w])=>{let p=[];for(let t=0;t<=3.6;t+=1/60){const v=rate(fn,t);if(v!==null&&v<3.2)p.push(`${gx(t).toFixed(1)},${gy(v).toFixed(1)}`)}g+=`<polyline points="${p.join(' ')}" fill="none" stroke="${col}" stroke-width="${w}"/>`});
curves.forEach(([n,,col],i)=>g+=`<rect x="${GW-560}" y="${58+i*18}" width="12" height="3" fill="${col}"/><text x="${GW-542}" y="${63+i*18}" font-size="11" fill="#cfd3dc">${n}</text>`);
g+=`<text x="70" y="22" font-size="14" font-weight="700" fill="#fff">Velocidad percibida del acercamiento (cuánto crece la pantalla por segundo)</text></svg>`;
const css=`body{font-family:Inter,sans-serif;background:#0d0e12;color:#e8eaf0;margin:24px;width:${W*3+64}px}h1{font-size:20px;margin:0}.k{color:#8a90a0;font-size:12px;margin:4px 0 14px}.g{display:grid;grid-template-columns:repeat(3,${W}px);gap:16px}.c{background:#15171d;border-radius:10px;padding:8px}.h{display:flex;font-size:12px;margin-bottom:6px}.h span{margin-left:auto;color:#8a90a0}svg{display:block;border-radius:5px}.l{font-size:11px;color:#FFD43B;margin:6px 2px 0}dl{display:grid;grid-template-columns:70px 1fr;gap:3px 8px;font-size:11px;margin:5px 2px 0}dt{color:#8a90a0}dd{margin:0}`;
fs.writeFileSync('apertura-bocetos.html',`<!doctype html><meta charset="utf-8"><style>${css}</style><h1>Apertura v2 · 0–5 s · sin frase, un solo plano cinematográfico</h1><div class="k">Propuesta en revisión. El escritorio es esquemático (lo diseñáis vosotros). Paramos antes de los cursores.</div><div class="g">${KF.map(card).join('')}<div class="c" style="grid-column:span 2">${g}</div></div>`);
console.log('r',r.toFixed(3),'TC',TC.toFixed(2),'dC',dC.toFixed(2),'v0',v0.toFixed(2),'d(1)',dist(1).toFixed(2),'d(2)',dist(2).toFixed(2),'d(2.8)',dist(2.8).toFixed(2),'d(5)',dist(5).toFixed(2));
