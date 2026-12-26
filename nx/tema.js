// NEXUS ARENA · fondos «plano técnico»: una receta = un fondo. El Default es el fondo del sitio.
// NXPLANO.render(elemento, receta) · NXPLANO.DEF · NXPLANO.PRE (plantillas) · NXPLANO.random()
(function(){
 const DEF={bg:'#0b0d10',c:'#ffffff',tr:'cruces',tt:64,to:.1,fg:'circulos',x:86,y:71,s:100,fo:.1,ej:1,fi:1,gi:-1,ve:240,sn:1,img:'',io:.35};
 const PRE={Default:{},Radar:{fg:'circulos',x:50,y:52,s:75,tr:'puntos',c:'#73dbe4',fo:.17,fi:0,ve:120,sn:0},Rombos:{fg:'rombos',x:50,y:50,s:90,c:'#ffc266',fo:.15,to:.08,fi:0,ve:300,sn:0},Colmena:{fg:'hexagonos',x:20,y:78,s:105,tr:'puntos',tt:44,c:'#4fd6b8',fo:.15,sn:0},'Milimétrico':{x:12,y:20,s:80,tr:'rejilla',tt:48,to:.07,sn:0},Rayado:{fg:'rombos',x:88,y:30,s:110,tr:'diagonales',tt:34,to:.06,c:'#ff7772',fo:.15,sn:0}};
 const css=`.nxpl{position:absolute;inset:0;overflow:hidden;pointer-events:none}.nxpl .tr{position:absolute;inset:0;width:100%;height:100%}.nxpl .gi{position:absolute;aspect-ratio:1;transform:translate(-50%,-50%)}.nxpl .gi svg{position:static;display:block;width:100%;height:100%;will-change:transform;animation:nxgi var(--t,240s) linear infinite}@keyframes nxgi{to{transform:rotate(var(--v,-360deg))}}@media(prefers-reduced-motion:reduce){.nxpl .gi svg{animation:none}}`;
 let uid=0;const col=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d,num=(v,d)=>isFinite(+v)?+v:d;
 function html(r,mini){const R=Object.assign({},DEF,r||{}),id='nxp'+(++uid),t=Math.max(12,num(R.tt,64)),C=col(R.c,'#ffffff'),fo=num(R.fo,.1),to=num(R.to,.1),perf=!!(window.NXPERF&&NXPERF.on());
  const shp=(x,y,q)=>R.fg==='circulos'?`<circle cx="${x}" cy="${y}" r="${q}"/>`:R.fg==='rombos'?`<path d="M${x} ${y-q}L${x+q} ${y}L${x} ${y+q}L${x-q} ${y}Z"/>`:`<path d="M${[0,1,2,3,4,5].map(k=>(x+q*Math.cos(k*Math.PI/3)).toFixed(1)+' '+(y+q*Math.sin(k*Math.PI/3)).toFixed(1)).join('L')}Z"/>`;
  const m=t/2,T={cruces:`<path d="M${m-4} ${m-4}l8 8M${m+4} ${m-4}l-8 8"/>`,puntos:`<circle cx="${m}" cy="${m}" r="1.3" fill="${C}" stroke="none"/>`,rejilla:`<path d="M0 .5H${t}M.5 0V${t}"/>`,diagonales:`<path d="M0 ${t}L${t} 0"/>`}[R.tr]||'';
  return`<div class="nxpl" style="background:${col(R.bg,'#0b0d10')}">${R.img?`<div style="position:absolute;inset:0;background:url('${String(R.img).replace(/['"()\\]/g,'')}') center/cover;opacity:${num(R.io,.35)}"></div>`:''}<svg class="tr"><defs><pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse"><g stroke="${C}" stroke-opacity="${to}" fill="none" fill-opacity="${Math.min(1,to*2.5)}">${T}</g></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>${R.fg==='nada'?'':`<div class="gi" style="left:${num(R.x,86)}%;top:${num(R.y,71)}%;width:${num(R.s,100)*1.1}%;${mini?'':`min-width:${num(R.s,100)*9}px`}"><svg viewBox="0 0 1720 1720" style="--v:${num(R.gi,-1)*360}deg;--t:${Math.max(20,num(R.ve,240))}s;${mini||perf||!+R.gi?'animation:none':''}"><g fill="none" stroke="${C}" stroke-opacity="${fo}" stroke-width="${mini?8:1.2}">${[165,325,600,850].map(q=>shp(860,860,q)).join('')}${+R.fi?shp(540,860,100)+shp(405,860,34)+shp(320,860,22)+shp(255,860,42):''}${+R.ej?'<path d="M10 860H1710M860 10V1710M259 259L1461 1461M1461 259L860 860"/>':''}</g></svg></div>`}</div>`}
 function render(el,r,mini){if(!el)return;if(!document.getElementById('nxplc')){const s=document.createElement('style');s.id='nxplc';s.textContent=css;(document.head||document.documentElement).appendChild(s)}el.innerHTML=html(r,mini)}
 const pk=a=>a[Math.random()*a.length|0];
 window.NXPLANO={DEF,PRE,render,html,random:()=>({fg:pk(['circulos','rombos','hexagonos']),tr:pk(['cruces','puntos','rejilla','diagonales']),c:pk(['#ffffff','#ffc266','#73dbe4','#4fd6b8','#ff7772']),x:Math.random()*100|0,y:Math.random()*100|0,s:60+(Math.random()*80|0),tt:36+(Math.random()*20|0)*2,fo:.14,to:.07,gi:pk([-1,1]),fi:pk([0,1]),sn:0})};
})();
// NEXUS ARENA · temas del sitio nuevo: colores, partículas, escarcha y fondo (escena, degradado, espacio o imagen con movimiento)
(function(){
 const TH={
  nexus:{n:'Nexus',a:'#ffc266',c:'#73dbe4',h:0,s:1,pt:'polvo',fr:0,d:'El original: ámbar y cian.'},
  invierno:{n:'Invierno',a:'#bfe9ff',c:'#73dbe4',h:25,s:.9,pt:'nieve',fr:1,d:'Hielo, nieve y escarcha.'},
  infierno:{n:'Infierno',a:'#ff7a3a',c:'#ffc266',h:-160,s:1.2,pt:'brasas',fr:0,d:'Brasas que suben.'},
  navidad:{n:'Navidad',a:'#ff5a5a',c:'#4fd6b8',h:-170,s:1.05,pt:'nieve',fr:1,d:'Rojo y verde con nieve.'},
  neon:{n:'Neón',a:'#ff6bc6',c:'#73dbe4',h:110,s:1.25,pt:'estrellas',fr:0,d:'Rosa y morado arcade.'},
  esmeralda:{n:'Esmeralda',a:'#3ddc84',c:'#ffc266',h:-40,s:1,pt:'luciernagas',fr:0,d:'Verde selva y luciérnagas.'},
  halloween:{n:'Halloween',a:'#ff8a3d',c:'#b57bff',h:-130,s:1.1,pt:'hojas',fr:0,d:'Calabaza, morado y hojas.'},
  sombra:{n:'Sombra',a:'#e6e6e6',c:'#a3adb5',h:0,s:0,pt:'polvo',fr:0,d:'Blanco y negro elegante.'}};
 const PT={ninguna:'Ninguna',polvo:'Polvo de luz',nieve:'Nieve',brasas:'Brasas',estrellas:'Estrellas',luciernagas:'Luciérnagas',hojas:'Hojas',burbujas:'Burbujas'};
 window.NXTHEMES=TH;window.NXPARTS=PT;
 const css=document.createElement('style');css.id='nxthc';
 // el logo de NEXUS ARENA siempre conserva sus colores
 const FIX=`.logo,.brand,.lg,#nxtl{--amber:#ffc266;--cyan:#73dbe4}
 .nxfr{position:absolute!important;grid-area:auto!important;left:0;right:0;top:-1px;height:16px;pointer-events:none;z-index:3;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='16' viewBox='0 0 120 16'%3E%3Cpath d='M0 0h120v3c-4 0-5 7-7 11-2-5-3-9-7-10-3 1-3 5-5 6-2-2-3-6-6-6-4 0-4 9-7 12-2-6-3-11-8-12-3 0-4 4-6 5-1-2-3-5-6-5-4 0-5 6-8 9-2-4-3-8-6-9-3 1-4 6-7 7-2-3-3-7-7-7S7 10 5 13C4 9 3 4 0 3z' fill='%23e8f7ff' fill-opacity='.85'/%3E%3C/svg%3E") repeat-x;filter:drop-shadow(0 2px 3px #9fe7ef66)}
 #nxpt{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
 .scene .nxbg{position:absolute;inset:-4%;z-index:0;background-size:cover;background-position:center}`;
 let P=null,RAF=0,MO=null,FON=false,FT=0;
 function parts(kind){cancelAnimationFrame(RAF);let c=document.getElementById('nxpt');if(!kind||kind==='ninguna'){if(c)c.remove();return}
  if(!c){c=document.createElement('canvas');c.id='nxpt';(document.body||document.documentElement).appendChild(c)}
  const x=c.getContext('2d');let W=0,H=0;const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
  const lite=matchMedia('(prefers-reduced-motion:reduce)').matches,perf=!!(window.NXPERF&&NXPERF.on()),N0=lite?0:({nieve:90,brasas:60,estrellas:80,luciernagas:28,hojas:22,burbujas:30,polvo:45}[kind]||40),N=perf?Math.round(N0*.3):N0;let skip=0;
  const col=getComputedStyle(document.documentElement).getPropertyValue('--amber').trim()||'#ffc266',cyan=getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim()||'#73dbe4';
  const F=Array.from({length:N},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.6+Math.random()*2.2,s:.2+Math.random()*.9,p:Math.random()*6.28,o:.3+Math.random()*.6}));
  const t=()=>{if(perf&&(skip^=1)){RAF=requestAnimationFrame(t);return}x.clearRect(0,0,W,H);F.forEach(f=>{f.p+=.02;
   if(kind==='nieve'){f.y+=f.s;f.x+=Math.sin(f.p)*.5;x.fillStyle='#ffffff';x.globalAlpha=f.o*.8;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}
   else if(kind==='brasas'){f.y-=f.s*1.2;f.x+=Math.sin(f.p)*.6;x.fillStyle=f.r>1.8?'#ffc266':'#ff7a3a';x.globalAlpha=f.o*(.5+.5*Math.sin(f.p*3));x.fillRect(f.x,f.y,f.r,f.r)}
   else if(kind==='estrellas'){x.fillStyle='#ffffff';x.globalAlpha=f.o*(.3+.7*Math.abs(Math.sin(f.p)));x.fillRect(f.x,f.y,f.r*.8,f.r*.8)}
   else if(kind==='luciernagas'){f.x+=Math.cos(f.p)*.4;f.y+=Math.sin(f.p*.7)*.4;const g=x.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*5);g.addColorStop(0,'#d9ff8a');g.addColorStop(1,'transparent');x.fillStyle=g;x.globalAlpha=.6*Math.abs(Math.sin(f.p));x.beginPath();x.arc(f.x,f.y,f.r*5,0,7);x.fill()}
   else if(kind==='hojas'){f.y+=f.s*.8;f.x+=Math.sin(f.p)*1.2;x.save();x.translate(f.x,f.y);x.rotate(f.p);x.fillStyle=f.r>1.6?'#ff8a3d':'#b5564e';x.globalAlpha=f.o;x.beginPath();x.ellipse(0,0,f.r*2.6,f.r*1.3,0,0,7);x.fill();x.restore()}
   else if(kind==='burbujas'){f.y-=f.s*.7;f.x+=Math.sin(f.p)*.4;x.strokeStyle=cyan;x.globalAlpha=f.o*.6;x.beginPath();x.arc(f.x,f.y,f.r*2.5,0,7);x.stroke()}
   else{f.y-=f.s*.25;f.x+=Math.sin(f.p)*.3;x.fillStyle=col;x.globalAlpha=f.o*.5;x.beginPath();x.arc(f.x,f.y,f.r*.7,0,7);x.fill()}
   if(f.y>H+10){f.y=-10;f.x=Math.random()*W}if(f.y<-10){f.y=H+10;f.x=Math.random()*W}if(f.x>W+10)f.x=-10;if(f.x<-10)f.x=W+10});x.globalAlpha=1;RAF=requestAnimationFrame(t)};
  if(N)t()}
 // v31 (sistema de diseño): la escarcha ya no va en cada caja; solo en lo del evento en vivo
 const FSEL='.live,.evc';
 function frost(on){FON=!!on;clearTimeout(FT);if(MO){MO.disconnect();MO=null}if(!on){document.querySelectorAll('.nxfr').forEach(e=>e.remove());return}
  const put=()=>{if(!FON)return;document.querySelectorAll(FSEL).forEach(el=>{if(el.querySelector(':scope>.nxfr'))return;if(el.getBoundingClientRect().width<120)return;if(getComputedStyle(el).position==='static')el.style.position='relative';const i=document.createElement('i');i.className='nxfr';el.prepend(i)})};
  put();MO=new MutationObserver(()=>{clearTimeout(FT);FT=setTimeout(put,250)});MO.observe(document.body,{childList:true,subtree:true})}
 function bg(b){const sc=document.getElementById('scene');if(!sc)return;let el=sc.querySelector('.nxbg');const kids=[...sc.children].filter(e=>!e.classList.contains('nxbg'));
  if(!b||!b.m||b.m==='escena')b={m:'plano',r:{}};else if(b.m==='forja'&&b.r&&b.r.k==='plano')b={m:'plano',r:b.r};
  if(!el){el=document.createElement('div');el.className='nxbg';sc.prepend(el)}
  const c1=b.c1||'#0b2b2a',c2=b.c2||'#0b0d10',c3=b.c3||'#ffc266',dim=Math.max(0,Math.min(.9,b.dim==null?.45:+b.dim));
  const pat={rejilla:`linear-gradient(${c3}14 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,${c3}14 1px,transparent 1px) 0 0/48px 48px,`,diagonal:`repeating-linear-gradient(135deg,${c3}10 0 2px,transparent 2px 22px),`,estrellas:`radial-gradient(1.5px 1.5px at 20% 30%,#fff9,transparent),radial-gradient(1px 1px at 70% 20%,#fff8,transparent),radial-gradient(1.5px 1.5px at 40% 80%,#fff7,transparent),radial-gradient(1px 1px at 85% 65%,#fff9,transparent),radial-gradient(1px 1px at 10% 70%,#fff6,transparent),`,hex:`radial-gradient(circle at 50% 50%,${c3}18 2px,transparent 3px) 0 0/34px 30px,`}[b.pat]||'';
  if(b.m==='plano'){const k=JSON.stringify(b.r||{});kids.forEach(x=>x.style.display='none');if(el.dataset.k===k&&el.firstChild)return;el.dataset.k=k;el.style.cssText='inset:0;background:none;filter:none';NXPLANO.render(el,b.r);return}
  delete el.dataset.k;
  if(b.m==='forja'&&b.r){if(window.NXSCENE){el.style.background='';el.style.filter='none';NXSCENE.render(el,b.r)}else{const sc2=document.createElement('script');sc2.src='nx/escena.js';sc2.onload=()=>bg(b);document.head.appendChild(sc2)}kids.forEach(k=>k.style.display='none');return}
  el.innerHTML='';
  if(b.m==='imagen'&&b.img){el.style.background=`linear-gradient(#0b0d10${Math.round(dim*255).toString(16).padStart(2,'0')},#0b0d10${Math.round(dim*255).toString(16).padStart(2,'0')}),url('${String(b.img).replace(/'/g,'')}') center/cover`;kids.forEach(k=>{if(!/sky|vig|fog/.test(k.className))k.style.display='none'})}
  else if(b.m==='espacio'){el.style.background=`${pat||''}radial-gradient(ellipse at 70% 20%,${c3}33,transparent 45%),radial-gradient(ellipse at 20% 80%,${c1}55,transparent 55%),${c2}`;kids.forEach(k=>{if(!/vig/.test(k.className))k.style.display='none'})}
  else{el.style.background=`${pat}radial-gradient(ellipse at 50% 0%,${c3}22,transparent 60%),linear-gradient(${+b.ang||160}deg,${c1},${c2})`;kids.forEach(k=>{if(!/vig|fog/.test(k.className))k.style.display='none'})}}
 window.NXTHEME=t=>{t=t||{};P=TH[t.p]||TH.nexus;const a=t.a||P.a,c=t.c||P.c,r=document.documentElement;r.style.setProperty('--amber',a);r.style.setProperty('--cyan',c);
  if(!css.isConnected)(document.head||document.documentElement).appendChild(css);css.textContent=FIX+`.scene>svg,.scene>.sky,.scene>.rays{filter:hue-rotate(${P.h}deg) saturate(${P.s})}`;
  const go=()=>{const pl=!t.bg||!t.bg.m||t.bg.m==='escena'||t.bg.m==='plano'||(t.bg.r&&t.bg.r.k==='plano'),sn=+Object.assign({},NXPLANO.DEF,(t.bg||{}).r||{}).sn,pg=location.pathname.split('/').pop(),fest=pg==='inicio.html'||pg==='eventos.html'||pg==='login.html';parts(!fest?'ninguna':t.pt||(pl&&P===TH.nexus?(sn?'nieve':'ninguna'):P.pt));frost(false);bg(t.bg)};if(document.body)go();else addEventListener('DOMContentLoaded',go)};
 try{const c=JSON.parse(localStorage.getItem('nx_th2')||'null');if(c)NXTHEME(c)}catch(e){}
 if(window.NXD)NXD.then(x=>{if(!x)return;const t=x.D.theme2||null;NXTHEME(t);try{localStorage.setItem('nx_th2',JSON.stringify(t||{}))}catch(e){}});
})();
