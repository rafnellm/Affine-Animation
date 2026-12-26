// Mapa de ritmo: golpe (Apple) + respiración (Linear) + alma (Notion). Generado por código.
const fs=require('fs');const X=s=>60+s*23.5,W=1540;
const seg=[[0,3,'Letras vivas','A'],[3,5,'4 pant.','A'],[5,8,'Agentes','N'],[8,16,'Caos','A'],[16,19,'Vértigo','L'],[19,22,'La onda','L'],[22,52,'Funciones · 6 × golpe + plano continuo','AL'],[52,60,'Logo + frase','L']];
const col={A:'#FF9F43',L:'#8C7BFF',N:'#2ED573',AL:'#1E96EB'};
const E=[[0,.35],[3,.55],[5,.5],[8,.7],[12,.9],[16,.95],[16.5,.08],[19,.1],[20,.85],[22,.45],[24,.7],[27,.4],[29,.7],[32,.4],[34,.7],[37,.4],[39,.72],[42,.4],[44,.75],[47,.4],[49,.8],[52,.3],[56,1],[58,.15],[60,0]];
const ey=v=>330-v*190;const path='M'+E.map(([s,v])=>`${X(s)} ${ey(v)}`).join(' L');
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="900" font-family="Inter,Arial"><rect width="${W}" height="900" fill="#0d0e12"/>
<text x="60" y="44" font-size="24" font-weight="700" fill="#fff">Mapa de ritmo · dinámico y cinematográfico</text>
<text x="60" y="70" font-size="13" fill="#8a90a0">Golpe (Apple) + respiración (Linear) + alma (Notion). Boceto de estructura, no de estilo.</text>`;
// acts
[[0,16,'ACTO I · El problema'],[16,22,'GIRO'],[22,52,'ACTO II · La respuesta'],[52,60,'CIERRE']].forEach(([a,b,n])=>s+=`<rect x="${X(a)}" y="100" width="${X(b)-X(a)-2}" height="26" fill="#1b1e26"/><text x="${X(a)+8}" y="118" font-size="12" font-weight="700" fill="#cfd3dc">${n}</text>`);
// grid
for(let t=0;t<=60;t+=5)s+=`<line x1="${X(t)}" y1="135" x2="${X(t)}" y2="340" stroke="#222"/><text x="${X(t)}" y="358" font-size="11" fill="#666" text-anchor="middle">${t}s</text>`;
s+=`<text x="60" y="150" font-size="11" fill="#8a90a0">ENERGÍA</text><path d="${path}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
[[16.5,'silencio'],[19.5,'onda: liberación'],[56,'golpe final del logo']].forEach(([t,n])=>s+=`<text x="${X(t)+4}" y="${t==56?135+10:300}" font-size="11" fill="#aab">${n}</text>`);
// dominance bands
seg.forEach(([a,b,n,k])=>{const y=380;if(k=='AL'){s+=`<rect x="${X(a)}" y="${y}" width="${X(b)-X(a)-2}" height="15" fill="${col.A}"/><rect x="${X(a)}" y="${y+15}" width="${X(b)-X(a)-2}" height="15" fill="${col.L}"/>`}else s+=`<rect x="${X(a)}" y="${y}" width="${X(b)-X(a)-2}" height="30" fill="${col[k]}"/>`;s+=`<text x="${X(a)+4}" y="${y+48}" font-size="11" fill="#cfd3dc">${n}</text>`});
s+=`<rect x="${X(5)}" y="440" width="${X(60)-X(5)}" height="6" fill="${col.N}"/><text x="${X(5)}" y="462" font-size="11" fill="${col.N}">Notion: los agentes (personajes) recorren todo el vídeo, de 5 s al logo</text>`;
// legend
[['Apple','golpe: cortes al compás, letras vivas, la palabra se convierte en producto',col.A],['Linear','respiración: oscuridad, luz, profundidad, cámara lenta continua, silencio',col.L],['Notion','alma: personajes, causa → consecuencia, calidez de la UI clara, humor discreto',col.N]].forEach(([n,d,c],i)=>s+=`<rect x="60" y="${500+i*26}" width="14" height="14" fill="${c}"/><text x="84" y="${512+i*26}" font-size="13" fill="#e8eaf0"><tspan font-weight="700">${n}</tspan> — ${d}</text>`);
// formula
s+=`<text x="60" y="618" font-size="16" font-weight="700" fill="#fff">Fórmula de cada función (unos 5 s): golpe → plano continuo → gesto → corte por forma</text>`;
const f=[[0,.6,'GOLPE','Entra la palabra',col.A],[.6,4,'PLANO CONTINUO','La palabra se convierte en la UI real; la cámara empuja lenta, sin cortes',col.L],[2.2,3.6,'GESTO','Un agente actúa (arrastra, conecta, marca)',col.N],[4,5,'CORTE POR FORMA','Una forma de este plano es la siguiente palabra',col.AL]];
const fx=t=>60+t*280;f.forEach(([a,b,n,d,c],i)=>{const y=640+(i==2?62:0);s+=`<rect x="${fx(a)}" y="${y}" width="${fx(b)-fx(a)-3}" height="50" rx="6" fill="${c}" opacity=".9"/><text x="${fx(a)+8}" y="${y+20}" font-size="12" font-weight="700" fill="#000">${n}</text><text x="${fx(a)+8}" y="${y+38}" font-size="10.5" fill="#111">${d}</text>`});
s+=`<text x="60" y="800" font-size="16" font-weight="700" fill="#fff">Hilos que unen inicio, desarrollo y cierre</text>`;
['Mecanismo Apple tres veces: letras vivas (inicio) → Write it. (funciones) → frase final (cierre)','La luz como historia (Linear): oscuro → onda → lienzo claro → azul de marca en el logo','Los agentes (Notion): pelean → aterrizan → colaboran → sus estelas dibujan el logo'].forEach((t,i)=>s+=`<text x="60" y="${828+i*22}" font-size="13" fill="#cfd3dc">${i+1}. ${t}</text>`);
s+='</svg>';fs.writeFileSync('ritmo.svg',s);
