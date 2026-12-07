// NEXUS ARENA · Fondos de la forja: dibuja una escena animada a partir de una receta (capas).
// NXSCENE.render(elemento, receta) · NXSCENE.def() receta base · NXSCENE.presets · NXSCENE.random()
(function(){
 const CSS=`.nxs{position:absolute;inset:0;overflow:hidden;background:#05070a}.nxs>i{position:absolute;inset:-6%;display:block;pointer-events:none;will-change:transform;transition:transform .35s ease-out}
 .nxs .sky{inset:0}.nxs>i>b{position:absolute;inset:0;display:block}.nxs svg{position:absolute;left:-6%;right:-6%;bottom:0;width:112%;height:100%}
 @keyframes nxsRays{0%,100%{transform:translateX(-3%)}50%{transform:translateX(3%)}}@keyframes nxsSweep{0%{background-position:150% 0}100%{background-position:-50% 0}}
 @keyframes nxsTw{0%,100%{opacity:.25}50%{opacity:1}}@keyframes nxsSpin{to{transform:rotate(360deg)}}@keyframes nxsPulse{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}
 @keyframes nxsAur{0%,100%{transform:translateX(-6%) skewX(-8deg);opacity:.55}50%{transform:translateX(6%) skewX(8deg);opacity:.9}}@keyframes nxsFog{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
 @keyframes nxsFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.6%)}}`;
 const st=()=>{if(document.getElementById('nxscss'))return;const s=document.createElement('style');s.id='nxscss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s)};
 const rng=seed=>{let x=(seed|0)||1;return()=>{x^=x<<13;x^=x>>17;x^=x<<5;return((x>>>0)%100000)/100000}};
 const hex=(c,a)=>{c=String(c||'#ffffff');if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return c+Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,'0')};
 const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(String(c).slice(i,i+2),16)||0),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const SIL={
  monolitos:(R,h)=>{let d='',x=-40;while(x<1640){const w=40+R()*120,hh=h*(.35+R()*.65),sl=R()<.5?R()*30:0;d+=`M${x} 900V${900-hh+sl}L${x+w/2} ${900-hh}L${x+w} ${900-hh+(R()<.5?sl:0)}V900Z`;x+=w+R()*90+10}return d},
  montanas:(R,h)=>{let d='M-40 900',x=-40;while(x<1660){const w=120+R()*260;d+=`L${x+w/2} ${900-h*(.45+R()*.55)}L${x+w} ${900-h*(.1+R()*.25)}`;x+=w}return d+'L1660 900Z'},
  picos:(R,h)=>{let d='M-40 900',x=-40;while(x<1660){const w=50+R()*90;d+=`L${x+w*.5} ${900-h*(.5+R()*.5)}L${x+w} ${900-h*(.2+R()*.3)}`;x+=w}return d+'L1660 900Z'},
  ciudad:(R,h)=>{let d='',x=-40;while(x<1640){const w=30+R()*80,hh=h*(.25+R()*.75);d+=`M${x} 900V${900-hh}H${x+w}V900Z`;if(R()<.35)d+=`M${x+w*.45} ${900-hh}V${900-hh-30-R()*40}H${x+w*.55}V${900-hh}Z`;x+=w+R()*12}return d},
  bosque:(R,h)=>{let d='',x=-40;while(x<1640){const w=26+R()*46,hh=h*(.45+R()*.55);d+=`M${x} 900L${x+w/2} ${900-hh}L${x+w} 900Z`;x+=w*.55+R()*20}return d},
  cristales:(R,h)=>{let d='',x=-40;while(x<1640){const w=22+R()*60,hh=h*(.3+R()*.7),tilt=(R()-.5)*30;d+=`M${x} 900L${x+tilt} ${900-hh+w*.6}L${x+w/2+tilt} ${900-hh}L${x+w+tilt} ${900-hh+w*.6}L${x+w} 900Z`;x+=w+R()*70}return d},
  dunas:(R,h)=>{let d='M-40 900',x=-40;d+=`L-40 ${900-h*.5}`;while(x<1660){const w=220+R()*300,y=900-h*(.3+R()*.7);d+=`Q${x+w/2} ${y-h*.3} ${x+w} ${y}`;x+=w}return d+'L1660 900Z'},
  ruinas:(R,h)=>{let d='',x=-40;while(x<1640){const w=18+R()*26,hh=h*(.3+R()*.7),gap=60+R()*140;d+=`M${x} 900V${900-hh}H${x+w}V900Z`;if(R()<.4)d+=`M${x} ${900-hh}H${x+gap+w}V${900-hh+16}H${x}Z`;x+=gap}return d}};
 const SILN={monolitos:'Monolitos',montanas:'Montañas',picos:'Picos',ciudad:'Ciudad',bosque:'Bosque',cristales:'Cristales',dunas:'Dunas',ruinas:'Ruinas'};
 const def=()=>({name:'Nuevo fondo',sp:1,par:1,
  sky:{c1:'#0e2a2c',c2:'#0b0d10',c3:'#05070a',ang:180},
  stars:{on:1,n:90,c:'#cfeff2'},
  aur:{on:0,c1:'#4fd6b8',c2:'#73dbe4',op:.35},
  rays:{on:1,c:'#c9f4f5',op:.06},
  sweep:{on:1,c:'#ffc266',op:.06},
  glow:{on:1,c:'#ffc266',x:60,y:100,s:55,op:.25},
  ring:{on:0,c:'#ffc266',c2:'#73dbe4',x:62,y:42,s:34},
  sil:[{on:1,k:'monolitos',c:'#2c4448',y:70,op:1,seed:7},{on:1,k:'monolitos',c:'#1a2a2d',y:52,op:1,seed:21},{on:0,k:'montanas',c:'#10181a',y:35,op:1,seed:3}],
  fog:{on:1,c:'#9fd8dc',op:.08},
  img:{src:'',op:.6,blend:'normal'},
  vig:.6});
 const merge=(a,b)=>{if(!b||typeof b!=='object')return a;Object.keys(b).forEach(k=>{if(Array.isArray(b[k]))a[k]=b[k].map((x,i)=>typeof x==='object'?merge(Object.assign({},(a[k]||[])[i]||{}),x):x);else if(b[k]&&typeof b[k]==='object')a[k]=merge(Object.assign({},a[k]||{}),b[k]);else a[k]=b[k]});return a};
 const full=r=>merge(def(),JSON.parse(JSON.stringify(r||{})));
 function html(r){r=full(r);const sp=Math.max(.2,+r.sp||1),L=[],S=r.sky;
  L.push(`<i class="sky" data-d="0"><b style="background:linear-gradient(${+S.ang||180}deg,${S.c1},${S.c2} 55%,${S.c3})"></b></i>`);
  if(r.img&&r.img.src)L.push(`<i data-d=".4"><b style="background:url('${String(r.img.src).replace(/['"]/g,'')}') center/cover;opacity:${+r.img.op};mix-blend-mode:${r.img.blend||'normal'}"></b></i>`);
  if(r.stars.on){const R=rng(99);let s='';for(let i=0;i<Math.min(400,+r.stars.n||0);i++){const z=R()<.12?2.2:R()<.4?1.4:.8;s+=`<circle cx="${(R()*1600).toFixed(0)}" cy="${(R()*620).toFixed(0)}" r="${z}" style="animation:nxsTw ${(2+R()*4)/sp}s ${(R()*4).toFixed(2)}s infinite"/>`}L.push(`<i data-d=".15"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" style="top:0;height:100%" fill="${r.stars.c}">${s}</svg></i>`)}
  if(r.aur.on)L.push(`<i data-d=".25"><b style="background:radial-gradient(ellipse 60% 22% at 40% 22%,${hex(r.aur.c1,r.aur.op)},transparent 70%),radial-gradient(ellipse 50% 18% at 70% 30%,${hex(r.aur.c2,r.aur.op)},transparent 70%);filter:blur(18px);animation:nxsAur ${16/sp}s ease-in-out infinite"></b></i>`);
  if(r.glow.on)L.push(`<i data-d=".35"><b style="background:radial-gradient(ellipse ${+r.glow.s}% ${(+r.glow.s)*.75}% at ${+r.glow.x}% ${+r.glow.y}%,${hex(r.glow.c,r.glow.op)},transparent 70%);animation:nxsPulse ${7/sp}s ease-in-out infinite"></b></i>`);
  if(r.rays.on)L.push(`<i data-d=".3"><b style="background:repeating-linear-gradient(105deg,transparent 0 80px,${hex(r.rays.c,r.rays.op)} 80px 120px,transparent 120px 220px);-webkit-mask-image:linear-gradient(180deg,#000,transparent 72%);mask-image:linear-gradient(180deg,#000,transparent 72%);animation:nxsRays ${18/sp}s ease-in-out infinite"></b></i>`);
  if(r.ring.on){const g=r.ring,z=+g.s||30;L.push(`<i data-d=".45"><svg viewBox="0 0 100 100" style="position:absolute;left:${g.x-z/2}%;top:${g.y-z/2}%;width:${z}%;height:auto;aspect-ratio:1;bottom:auto;right:auto" fill="none">
   <g style="transform-origin:50px 50px;animation:nxsSpin ${60/sp}s linear infinite"><circle cx="50" cy="50" r="46" stroke="${hex(g.c2,.35)}" stroke-width=".4" stroke-dasharray="3 5"/></g>
   <circle cx="50" cy="50" r="38" stroke="${hex(g.c2,.25)}" stroke-width=".5"/><g style="transform-origin:50px 50px;animation:nxsSpin ${90/sp}s linear infinite reverse"><circle cx="50" cy="50" r="30" stroke="${hex(g.c,.3)}" stroke-width=".4" stroke-dasharray="12 6"/></g>
   <rect x="38" y="38" width="24" height="24" transform="rotate(45 50 50)" stroke="${g.c}" stroke-width="1" style="filter:drop-shadow(0 0 2px ${g.c})"/><circle cx="50" cy="50" r="4" stroke="${g.c2}" stroke-width=".8" style="transform-origin:50px 50px;animation:nxsPulse ${4/sp}s ease-in-out infinite"/></svg></i>`)}
  r.sil.forEach((l,i)=>{if(!l||!l.on||!SIL[l.k])return;const R=rng(+l.seed||i+1),h=900*(+l.y||50)/100,d=SIL[l.k](R,h),id='nxg'+i+Math.floor(Math.random()*1e6),top=mix(l.c,'#ffffff',.12),bot=mix(l.c,'#000000',.55);
   L.push(`<i data-d="${(.55+i*.25).toFixed(2)}" style="opacity:${+l.op}"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><path d="${d}" fill="url(#${id})"/></svg></i>`)});
  if(r.sweep.on)L.push(`<i data-d=".6"><b style="background:linear-gradient(100deg,transparent 40%,${hex(r.sweep.c,r.sweep.op)} 50%,transparent 60%);background-size:300% 100%;animation:nxsSweep ${14/sp}s ease-in-out infinite"></b></i>`);
  if(r.fog.on)L.push(`<i data-d=".9"><b style="inset:auto -6% 0 -6%;height:45%;width:224%;background:radial-gradient(ellipse 25% 60% at 25% 100%,${hex(r.fog.c,r.fog.op*2)},transparent 70%),radial-gradient(ellipse 25% 60% at 75% 100%,${hex(r.fog.c,r.fog.op*2)},transparent 70%);animation:nxsFog ${60/sp}s linear infinite"></b></i>`);
  if(+r.vig)L.push(`<i data-d="0"><b style="inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 45%,#000000${Math.round(Math.min(1,+r.vig)*230).toString(16).padStart(2,'0')} 100%)"></b></i>`);
  return`<div class="nxs" data-par="${+r.par||0}">${L.join('')}</div>`}
 // movimiento con el cursor: las capas cercanas se mueven más
 let bound=false;const par=()=>{if(bound||(window.NXPERF&&NXPERF.on()))return;bound=true;let raf=0,mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;document.querySelectorAll('.nxs').forEach(s=>{const k=+s.dataset.par||0;s.querySelectorAll(':scope>i[data-d]').forEach(l=>{const d=+l.dataset.d*k;l.style.transform=d?`translate(${(-mx*d*28).toFixed(1)}px,${(-my*d*16).toFixed(1)}px)`:''})})})},{passive:true})};
 function render(el,r){if(!el)return;st();el.innerHTML=html(r);par()}
 const presets={
  'Nexus (torres)':{},
  'Aurora boreal':{sky:{c1:'#061a2c',c2:'#081220',c3:'#04060a'},aur:{on:1,c1:'#4fd6b8',c2:'#b57bff',op:.45},rays:{on:0},sweep:{on:0},glow:{on:0},stars:{n:180},sil:[{on:1,k:'montanas',c:'#14262e',y:42,seed:4},{on:1,k:'bosque',c:'#0c171b',y:30,seed:9},{on:0}],fog:{c:'#cfeff2',op:.06}},
  'Ciudad neón':{sky:{c1:'#2a0c3a',c2:'#120818',c3:'#05040a'},rays:{c:'#ff4fd8',op:.05},sweep:{c:'#4fe0ff',op:.08},glow:{c:'#ff4fd8',x:50,y:90,s:70,op:.3},ring:{on:1,c:'#ff4fd8',c2:'#4fe0ff',x:50,y:38,s:30},sil:[{on:1,k:'ciudad',c:'#3a1450',y:46,seed:12},{on:1,k:'ciudad',c:'#1c0a28',y:30,seed:31},{on:0}],fog:{c:'#ff4fd8',op:.05}},
  'Infierno':{sky:{c1:'#3a0a04',c2:'#1a0604',c3:'#080202'},stars:{on:0},rays:{c:'#ff8a3d',op:.05},sweep:{c:'#ff5a2a',op:.08},glow:{c:'#ff5a2a',x:50,y:105,s:80,op:.45},sil:[{on:1,k:'picos',c:'#4a1408',y:60,seed:5},{on:1,k:'ruinas',c:'#200806',y:40,seed:17},{on:0}],fog:{c:'#ff8a3d',op:.1}},
  'Desierto dorado':{sky:{c1:'#3a2a10',c2:'#1a1208',c3:'#0a0804'},stars:{n:40},rays:{c:'#ffd27a',op:.07},glow:{c:'#ffc266',x:70,y:80,s:40,op:.35},sil:[{on:1,k:'dunas',c:'#5a4220',y:40,seed:2},{on:1,k:'dunas',c:'#2e2210',y:28,seed:8},{on:1,k:'ruinas',c:'#1a1208',y:30,seed:14}],fog:{on:0}},
  'Cueva de cristal':{sky:{c1:'#0c1a3a',c2:'#070c1c',c3:'#03050c'},stars:{n:60,c:'#b57bff'},rays:{c:'#b57bff',op:.05},glow:{c:'#73dbe4',x:50,y:70,s:50,op:.25},ring:{on:1,c:'#b57bff',c2:'#73dbe4',x:50,y:45,s:26},sil:[{on:1,k:'cristales',c:'#3a2a6a',y:75,seed:6},{on:1,k:'cristales',c:'#1a1438',y:50,seed:19},{on:0}],fog:{c:'#b57bff',op:.07}},
  'Bosque nevado':{sky:{c1:'#1c2a3a',c2:'#0e1620',c3:'#06090e'},stars:{n:120},aur:{on:1,c1:'#73dbe4',c2:'#4fd6b8',op:.25},rays:{on:0},glow:{c:'#cfeff2',x:30,y:20,s:30,op:.18},sil:[{on:1,k:'montanas',c:'#3a4a5a',y:55,seed:11},{on:1,k:'bosque',c:'#16222c',y:40,seed:23},{on:1,k:'bosque',c:'#0a1016',y:26,seed:41}],fog:{c:'#ffffff',op:.1}}};
 function random(){const R=Math.random,pk=a=>a[Math.floor(R()*a.length)],h=()=>'#'+[0,0,0].map(()=>Math.floor(40+R()*215).toString(16).padStart(2,'0')).join(''),dk=()=>'#'+[0,0,0].map(()=>Math.floor(R()*50).toString(16).padStart(2,'0')).join('');
  const a=h(),b=h(),K=Object.keys(SIL),base=dk();
  return{name:'Fondo sorpresa',sky:{c1:mix(base,a,.25),c2:base,c3:'#04050a',ang:150+Math.floor(R()*60)},stars:{on:+(R()<.7),n:40+Math.floor(R()*160),c:mix(b,'#ffffff',.6)},aur:{on:+(R()<.35),c1:a,c2:b,op:.3+R()*.2},
   rays:{on:+(R()<.6),c:mix(a,'#ffffff',.5),op:.04+R()*.05},sweep:{on:+(R()<.6),c:b,op:.05+R()*.05},glow:{on:1,c:a,x:Math.floor(20+R()*60),y:Math.floor(60+R()*45),s:Math.floor(35+R()*45),op:.2+R()*.25},
   ring:{on:+(R()<.35),c:a,c2:b,x:Math.floor(30+R()*40),y:Math.floor(30+R()*20),s:Math.floor(20+R()*20)},
   sil:[0,1,2].map(i=>({on:+(i<2||R()<.4),k:pk(K),c:mix(base,a,.35-i*.12),y:Math.floor(70-i*18+R()*10),op:1,seed:Math.floor(R()*999)})),fog:{on:+(R()<.7),c:mix(b,'#ffffff',.5),op:.05+R()*.06},vig:.5+R()*.3}}
 window.NXSCENE={render,html,def,full,presets,random,SIL:SILN};
})();
