// Storyboard v2 · alta fidelidad · todo por código (HTML/CSS/Canvas), sin IA.
// Las UIs de la competencia son APROXIMACIONES hasta tener capturas (D44).
const fs=require('fs');const FONTS=process.argv[2];
const C={bg:'#07080B',doc:'#8C7BFF',draw:'#FF9F43',task:'#2ED573',chat:'#FF6B9A',brand:'#1E96EB',bad:'#FF4757',ink:'#1B1D22'};
const font=`@font-face{font-family:Inter;src:url(file://${FONTS}/inter/Inter-VariableFont_slnt,wght.ttf);font-weight:1 999}@font-face{font-family:Kalam;src:url(file://${FONTS}/kalam/Kalam-Bold.ttf)}@font-face{font-family:Serif4;src:url(file://${FONTS}/source-serif-4/SourceSerif4-SemiBold.ttf)}@font-face{font-family:Plex;src:url(file://${FONTS}/ibm-plex-mono/IBMPlexMono-Bold.ttf)}`;
const base=`${font}*{box-sizing:border-box;margin:0}body{width:1600px;height:900px;overflow:hidden;font-family:Inter;position:relative}
.stage{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,#11131a 0%,#07080B 60%,#030305 100%)}
.vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.75) 100%)}
.grain{position:absolute;inset:0;opacity:.09;mix-blend-mode:overlay;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.cur{position:absolute;width:34px;height:42px}
.app{position:absolute;border-radius:14px;overflow:hidden;font-size:13px}
`;
const cursor=(x,y,c,s=1,label='')=>`<div class="cur" style="left:${x}px;top:${y}px;transform:scale(${s});filter:drop-shadow(0 0 14px ${c}) drop-shadow(0 2px 4px rgba(0,0,0,.6))"><svg width="34" height="42" viewBox="0 0 17 21"><path d="M1 1 L1 16 L5 12.5 L8 19 L11 17.8 L8 11.5 L13 11.5 Z" fill="${c}" stroke="#000" stroke-width=".8"/></svg>${label?`<span style="position:absolute;left:30px;top:30px;background:${c};color:#000;font:700 13px Inter;padding:3px 8px;border-radius:6px;white-space:nowrap">${label}</span>`:''}</div>`;
// --- UIs aproximadas
const notion=(w,h)=>`<div style="display:flex;height:100%;background:#fff;color:#37352f"><div style="width:${w*.22}px;background:#f7f7f5;padding:14px 10px;font-size:12px;color:#5f5e5b;line-height:2">Equipo<br>🏠 Inicio<br>📄 Q1 Launch plan<br>📄 Roadmap<br>📄 Pricing<br>📄 Meeting notes</div><div style="flex:1;padding:${h*.08}px ${w*.06}px"><div style="font-size:${h*.075}px">🚀</div><div style="font:700 ${h*.07}px Inter;margin:6px 0 10px">Q1 Launch plan</div><div style="font-size:12px;line-height:1.7;color:#555">Goal: ship the new onboarding and pricing page.<br>Owner: Product · Status: In progress</div><table style="margin-top:12px;border-collapse:collapse;font-size:12px;width:100%">${[['Milestone','Date','Owner'],['Beta','Feb 20','Ana'],['Launch','Mar 12','Leo'],['Press','Mar 14','Mia']].map((r,i)=>`<tr>${r.map(c=>`<td style="border:1px solid #e9e9e7;padding:5px 7px;${i==0?'color:#888':''}${c=='Mar 12'?';background:#fff3f3;color:#c00;font-weight:700':''}">${c}</td>`).join('')}</tr>`).join('')}</table></div></div>`;
const miro=(w,h)=>`<div style="position:relative;height:100%;background:#f2f2f2;background-image:radial-gradient(#d6d6d6 1px,transparent 1px);background-size:20px 20px"><div style="position:absolute;left:12px;top:${h*.18}px;width:40px;height:${h*.6}px;background:#fff;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.12)"></div><div style="position:absolute;left:50%;top:10px;transform:translateX(-50%);background:#fff;border-radius:8px;padding:6px 14px;font-size:12px;box-shadow:0 2px 8px rgba(0,0,0,.1)">Launch brainstorm</div>${[['Launch Mar 12?','#fff176',.22,.28,-3],['Pricing tiers','#ffcc80',.47,.3,2],['Onboarding v2','#a5d6a7',.3,.6,1],['Press kit','#90caf9',.6,.62,-2]].map(([t,c,x,y,r])=>`<div style="position:absolute;left:${w*x}px;top:${h*y}px;width:${w*.2}px;height:${w*.2}px;background:${c};transform:rotate(${r}deg);padding:10px;font:600 13px Inter;box-shadow:0 3px 6px rgba(0,0,0,.15)">${t}</div>`).join('')}</div>`;
const linear=(w,h)=>`<div style="display:flex;height:100%;background:#0f1011;color:#e6e6e6"><div style="width:${w*.22}px;background:#141516;padding:14px 10px;font-size:12px;color:#8a8f98;line-height:2.1;border-right:1px solid #222">Workspace<br>Inbox<br>My issues<br><b style="color:#ddd">Launch</b><br>Backlog</div><div style="flex:1;padding:12px 14px"><div style="font:600 14px Inter;margin-bottom:10px">Launch · Active issues</div>${[['LAU-12','Landing page copy','Mar 15','#f2c94c'],['LAU-14','Pricing page','Mar 15','#5e6ad2'],['LAU-15','Onboarding emails','Mar 18','#5e6ad2'],['LAU-16','Launch date sync','—','#eb5757']].map(([id,t,d,c])=>`<div style="display:flex;gap:10px;align-items:center;padding:8px 6px;border-bottom:1px solid #1f2023;font-size:12px"><span style="color:#6b6f76;width:52px">${id}</span><span style="width:10px;height:10px;border-radius:50%;border:2px solid ${c}"></span><span style="flex:1">${t}</span><span style="color:${d=='Mar 15'?'#ff6b6b':'#8a8f98'};font-weight:${d=='Mar 15'?700:400}">${d}</span></div>`).join('')}</div></div>`;
const slack=(w,h,n=4)=>`<div style="display:flex;height:100%;background:#fff;color:#1d1c1d"><div style="width:${w*.24}px;background:#3f0e40;color:#cfc3cf;padding:14px 10px;font-size:12px;line-height:2.1">Equipo<br># general<br><b style="color:#fff"># launch</b><br># design</div><div style="flex:1;padding:12px 14px"><div style="font:700 14px Inter;border-bottom:1px solid #eee;padding-bottom:8px;margin-bottom:8px"># launch</div>${[['Ana','#e57373','Launch is Mar 12 per the doc'],['Leo','#64b5f6','Linear says Mar 15 🤔'],['Mia','#81c784','I copied the tasks from the board'],['Ana','#e57373','Which one is the latest?']].slice(0,n).map(([n,c,t],i)=>`<div style="display:flex;gap:8px;margin:8px 0"><div style="width:28px;height:28px;border-radius:6px;background:${c}"></div><div style="font-size:12px"><b>${n}</b> <span style="color:#999;font-size:11px">10:4${i}</span><br><span style="${i==3?'background:#ffe8ee;font-weight:700;padding:1px 4px;border-radius:3px':''}">${t}</span></div></div>`).join('')}</div></div>`;
const app=(kind,x,y,w,h,c,extra='')=>`<div class="app" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;box-shadow:0 0 0 1.5px ${c},0 0 60px ${c}55,0 30px 80px rgba(0,0,0,.7);${extra}">${{notion,miro,linear,slack}[kind](w,h,kind=='slack'&&extra.includes('early')?1:4)}</div>`;
const frames={};
// P02 letras vivas
frames.P02=`<div class="stage"></div><div style="position:absolute;left:50%;top:50%;width:1300px;height:500px;transform:translate(-50%,-50%);background:radial-gradient(ellipse,${C.doc}22,transparent 65%)"></div>
<div style="position:absolute;top:360px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:22px;font-size:78px">
<span style="font-family:Kalam;color:${C.draw};text-shadow:0 0 30px ${C.draw}88">Ideas</span>
<span style="font-weight:650;color:#fff;text-shadow:0 0 24px #fff5">don't<span style="display:inline-block;width:6px;height:86px;background:${C.doc};vertical-align:-10px;margin-left:6px;box-shadow:0 0 18px ${C.doc}"></span></span>
<span style="font-family:Serif4;color:${C.ink};background:#FFE58A;padding:4px 22px 10px;transform:rotate(-3deg);box-shadow:0 18px 40px rgba(0,0,0,.6),0 0 40px #FFE58A44">come</span>
<span style="font-family:Plex;color:${C.task};font-size:80px;text-shadow:0 0 26px ${C.task}88;display:flex;align-items:center;gap:14px"><span style="width:58px;height:58px;border:5px solid ${C.task};border-radius:10px;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 0 20px ${C.task}88"><svg width="40" height="40"><path d="M6 21 l10 10 l18 -22" stroke="${C.task}" stroke-width="6" fill="none"/></svg></span>in one</span>
<span style="color:${C.chat};font-weight:500;border:4px solid ${C.chat};border-radius:70px;padding:0 34px 8px;background:${C.chat}1a;box-shadow:0 0 40px ${C.chat}66;filter:blur(.6px);transform:translateY(-6px) scale(1.04)">shape.</span></div>
${cursor(470,500,C.doc,1.1)}<div class="vig"></div><div class="grain"></div>`;
// P03 cuatro pantallas
const W4=640,H4=330;
frames.P03=`<div class="stage"></div><div style="position:absolute;inset:0;perspective:1600px">
${app('notion',70,60,W4,H4,C.doc,'transform:rotateY(8deg) rotateX(-4deg)')}${app('miro',890,60,W4,H4,C.draw,'transform:rotateY(-8deg) rotateX(-4deg)')}
${app('linear',70,510,W4,H4,C.task,'transform:rotateY(8deg) rotateX(4deg)')}${app('slack',890,510,W4,H4,C.chat,'transform:rotateY(-8deg) rotateX(4deg);--x:early')}</div>
<div style="position:absolute;left:0;right:0;top:438px;text-align:center;font:600 22px Inter;color:#fff;text-shadow:0 0 20px #fff6">Ideas don't come in one shape.</div>
<div style="position:absolute;left:880px;top:50px;width:660px;height:350px;border-radius:14px;box-shadow:0 0 120px ${C.draw}88;opacity:.6"></div>
<div style="position:absolute;right:40px;top:20px;font:600 12px Inter;color:#ffb36b;letter-spacing:.1em">GOLPE 2 / 4</div><div class="vig"></div><div class="grain"></div>`;
// P08 caos
frames.P08=`<div class="stage"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,${C.bad}33,transparent 60%)"></div>
${app('notion',150,90,660,360,C.doc,'transform:rotate(-5deg)')}${app('linear',780,120,660,360,C.task,'transform:rotate(4deg)')}
${app('miro',230,430,620,340,C.draw,'transform:rotate(3deg);filter:blur(1.2px)')}${app('slack',760,410,660,380,C.chat,'transform:rotate(-3deg)')}
${[0,1,2,3].map(i=>`<div style="position:absolute;left:${300+i*14}px;top:${520+i*22}px;width:220px;height:34px;background:#e8f8ee;border:2px solid ${C.task};border-radius:6px;font:600 13px Inter;color:#145c32;padding:7px 10px;transform:rotate(${3-i*2}deg);box-shadow:0 6px 16px rgba(0,0,0,.4)">Onboarding v2 (copy ${i+1})</div>`).join('')}
<div style="position:absolute;left:560px;top:300px;width:520px;height:4px;background:${C.bad};box-shadow:0 0 30px ${C.bad};transform:rotate(2deg)"></div>
<div style="position:absolute;left:565px;top:250px;font:800 30px Inter;color:#fff;background:${C.bad};padding:6px 16px;border-radius:8px;box-shadow:0 0 50px ${C.bad}">Mar 12 ≠ Mar 15</div>
<div style="position:absolute;left:880px;top:700px;font:800 28px Inter;color:${C.ink};background:#fff;padding:12px 20px;border-radius:16px;border:3px solid ${C.chat};box-shadow:0 0 50px ${C.chat}aa;transform:rotate(-2deg)">Which one is the latest?</div>
${cursor(760,430,C.doc,1.4)}${cursor(800,455,C.draw,1.4)}${cursor(770,490,C.task,1.4)}${cursor(820,480,C.chat,1.4)}
<div style="position:absolute;inset:0;mix-blend-mode:screen;opacity:.35;transform:translate(6px,0);filter:hue-rotate(90deg) blur(2px);background:radial-gradient(circle at 790px 470px,${C.bad}66,transparent 120px)"></div>
<div class="vig"></div><div class="grain"></div>`;
// P09 vértigo
const lines=[...Array(70)].map((_,i)=>{const a=i/70*Math.PI*2,r1=160+((i*37)%60),r2=900;return `<line x1="${800+Math.cos(a)*r1}" y1="${450+Math.sin(a)*r1}" x2="${800+Math.cos(a)*r2}" y2="${450+Math.sin(a)*r2}" stroke="${[C.doc,C.draw,C.task,C.chat][i%4]}" stroke-opacity="${.05+(i%5)*.03}" stroke-width="${1+(i%3)}"/>`}).join('');
frames.P09=`<div style="position:absolute;inset:0;background:#030304"></div><svg width="1600" height="900" style="position:absolute;filter:blur(1.5px)">${lines}</svg>
${[['notion',470,250,C.doc],['miro',930,250,C.draw],['linear',470,560,C.task],['slack',930,560,C.chat]].map(([k,x,y,c])=>app(k,x-100,y-55,200,104,c,'opacity:.55;filter:blur(2.5px) brightness(.7)')).join('')}
<div style="position:absolute;left:50%;top:50%;width:520px;height:340px;transform:translate(-50%,-50%);background:radial-gradient(ellipse,#000 40%,transparent 75%)"></div>
<div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font:500 14px Inter;color:#555;letter-spacing:.3em">SILENCIO</div><div class="vig" style="background:radial-gradient(ellipse at center,transparent 30%,#000 95%)"></div><div class="grain"></div>`;
// P10 onda (canvas con luz)
const waveScript=(R,amp,light)=>`<canvas id="c" width="1600" height="900" style="position:absolute;inset:0"></canvas><script>
const c=document.getElementById('c').getContext('2d');const cx=800,cy=470,R=${R},wd=95,amp=${amp};
c.fillStyle='#050507';c.fillRect(0,0,1600,900);
const g=c.createRadialGradient(cx,cy,0,cx,cy,R+40);g.addColorStop(0,'#ffffff');g.addColorStop(${light},'#f4f6f9');g.addColorStop(1,'rgba(255,255,255,0)');
c.save();c.translate(0,0);c.scale(1,1);c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,R+30,(R+30)*.62,0,0,7);c.fill();c.restore();
const pts=[];for(let gy=-40;gy<=40;gy++)for(let gx=-70;gx<=70;gx++){const x=gx*16,z=gy*16;const d=Math.hypot(x,z*1.0);const k=d-R;if(k>wd*2.2)continue;const h=amp*Math.exp(-(k*k)/(2*wd*wd));const dh=-k/(wd*wd)*h;pts.push([x,z,h,dh,d])}
pts.sort((a,b)=>a[1]-b[1]);for(const [x,z,h,dh,d] of pts){const px=cx+x,py=cy+z*.62-h;const inside=d<R-wd*.6;const shade=Math.max(0,Math.min(1,.55+dh*.9));
const r=1.2+h*.045;let col;if(inside){col='rgba(205,208,214,'+(.9)+')'}else{const v=Math.round(90+150*shade);col='rgb('+v+','+v+','+Math.min(255,v+8)+')'}
c.fillStyle=col;c.beginPath();c.arc(px,py,r,0,7);c.fill();if(h>amp*.85){c.fillStyle='rgba(30,150,235,'+(.08*(h/amp))+')';c.beginPath();c.arc(px,py,r*1.8,0,7);c.fill()}}
</script>`;
frames.P10=waveScript(300,46,.55)+`<div style="position:absolute;left:0;right:0;bottom:36px;text-align:center;font:600 13px Inter;color:#8a90a0;letter-spacing:.2em">LA RETÍCULA REAL DE LA PIZARRA SE LEVANTA · UNA SOLA VEZ</div><div class="grain" style="opacity:.05"></div>`;
// P11 lienzo vivo
frames.P11=`<div style="position:absolute;inset:0;background:#fff;background-image:radial-gradient(#e2e2e2 1.3px,transparent 1.4px);background-size:24px 24px"></div>
<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(255,255,255,0) 30%,rgba(230,236,244,.8) 100%)"></div>
<svg width="1600" height="900" style="position:absolute">${[[520,330,C.doc],[1080,300,C.draw],[600,620,C.task],[1060,640,C.chat]].map(([x,y,c])=>`<ellipse cx="${x+8}" cy="${y+40}" rx="46" ry="12" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width="2"/><ellipse cx="${x+8}" cy="${y+40}" rx="80" ry="22" fill="none" stroke="${c}" stroke-opacity=".15" stroke-width="2"/>`).join('')}
</svg>
${cursor(520,290,'#6f5fe0',1.5,'Doc')}${cursor(1080,260,'#e08a2f',1.5,'Draw')}${cursor(600,580,'#22b45f',1.5,'Task')}${cursor(1060,600,'#e0557f',1.5,'Chat')}
<div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;font:600 13px Inter;color:#9aa3b0;letter-spacing:.2em">LIENZO CLARO Y VIVO · LOS AGENTES ATERRIZAN</div>`;
for(const [k,v] of Object.entries(frames))fs.writeFileSync(`frames/${k}.html`,`<!doctype html><meta charset="utf-8"><style>${base}</style><body>${v}</body>`);
