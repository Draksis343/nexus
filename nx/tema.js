// NEXUS ARENA · fondos «plano técnico»: una receta = un fondo. El Default es el fondo del sitio.
// NXPLANO.render(elemento, receta) · DEF · PRE (plantillas) · random() · norm(receta) · SPR (dibujos de píxeles) · FIGS/TRS (listas)
// Receta: bg, c · trama (tr, tr2, al, tt, ts, to, tm, td, tv, ta) · figs:[{t,x,y,s,fo,c,es,mv,gi,ve,fi,ej}] · retro (pa, crt, su, px, dt, c2) · img, io · sn
(function(){
 const DEF={bg:'#0b0d10',c:'#ffffff',tr:'cruces',tr2:'',al:0,tt:64,ts:8,to:.1,tm:'quieto',td:3,tv:12,ta:14,pa:0,crt:0,su:0,sv:3,px:0,dt:0,c2:'#1c2228',fg:'circulos',x:86,y:71,s:100,fo:.1,ej:1,fi:1,gi:-1,ve:240,sn:1,img:'',io:.35};
 const FD={t:'circulos',x:50,y:50,s:60,fo:.18,c:'',es:'lineas',mv:'giro',gi:-1,ve:240,fi:0,ej:0};
 // dibujos propios de juegos retro: una X = un píxel
 const SPR={
  alien:['...XXXXX...','..XXXXXXX..','.XX.XXX.XX.','.XXXXXXXXX.','..X.XXX.X..','.X.X...X.X.','X..X...X..X','..XX...XX..'],
  corazon:['.XX...XX.','XXXX.XXXX','XXXXXXXXX','XXXXXXXXX','.XXXXXXX.','..XXXXX..','...XXX...','....X....'],
  mando:['...XX...XX...','.XXXXXXXXXXX.','XXX.XXXXX.XXX','XX...XXX.X.XX','XXX.XXXXX.XXX','XXXXXXXXXXXXX','XXXX.....XXXX','.XX.......XX.'],
  cartucho:['.XXXXXXXX.','XXXXXXXXXX','XX......XX','XX.XXXX.XX','XX.XXXX.XX','XX......XX','XXXXXXXXXX','XXXXXXXXXX','.X.XXXX.X.','.X.X..X.X.'],
  nave:['....X....','....X....','...XXX...','...X.X...','X..XXX..X','X.XXXXX.X','XXXXXXXXX','XX.XXX.XX','X...X...X'],
  calavera:['.XXXXXXX.','XXXXXXXXX','X..XXX..X','X..XXX..X','XXXX.XXXX','.XXXXXXX.','..X.X.X..','..XXXXX..'],
  moneda:['..XXXX..','.XXXXXX.','XXX..XXX','XXX..XXX','XXX..XXX','XXX..XXX','XXX..XXX','XXX..XXX','.XXXXXX.','..XXXX..'],
  espada:['........XXX','.......XXXX','......XXXX.','.....XXXX..','X...XXXX...','XX.XXXX....','.XXXXX.....','..XXX......','.XXXXX.....','XXX..XX....','XX.........'],
  estrella:['....X....','....X....','...XXX...','XXXXXXXXX','.XXXXXXX.','..XXXXX..','..XXXXX..','.XXX.XXX.','.X.....X.'],
  cruceta:['...XXX...','...XXX...','...XXX...','XXXXXXXXX','XXXX.XXXX','XXXXXXXXX','...XXX...','...XXX...','...XXX...'],
  pieza:['XXX.XXX.XXX','XXX.XXX.XXX','XXX.XXX.XXX','...........','....XXX....','....XXX....','....XXX....'],
  bomba:['......XX.','.....X..X','....X....','..XXXXX..','.XXXXXXX.','XX.XXXXXX','XX.XXXXXX','XXXXXXXXX','.XXXXXXX.','..XXXXX..'],
  llave:['XXXX.......','X..XXXXXXXX','X..X...X.X.','XXXX...X.X.']};
 const SN={alien:'Alien',corazon:'Corazón',mando:'Mando',cartucho:'Cartucho',nave:'Nave',calavera:'Calavera',moneda:'Moneda',espada:'Espada',estrella:'Estrella',cruceta:'Cruceta',pieza:'Bloques',bomba:'Bomba',llave:'Llave'};
 const FIGS=[['circulos','Círculos'],['rombos','Rombos'],['hexagonos','Hexágonos'],['cuadros','Cuadros'],['triangulos','Triángulos'],...Object.entries(SN)];
 const TRS=[['cruces','Cruces'],['puntos','Puntos'],['mas','Signos +'],['pixel','Píxeles'],['botones','Botones'],['rejilla','Rejilla'],['diagonales','Diagonales'],...Object.entries(SN)];
 const f=(t,o)=>({...FD,t,...o});
 const PRE={Default:{},Radar:{fg:'circulos',x:50,y:52,s:75,tr:'puntos',c:'#73dbe4',fo:.17,fi:0,ve:120,sn:0},Rombos:{fg:'rombos',x:50,y:50,s:90,c:'#ffc266',fo:.15,to:.08,fi:0,ve:300,sn:0},Colmena:{fg:'hexagonos',x:20,y:78,s:105,tr:'puntos',tt:44,c:'#4fd6b8',fo:.15,sn:0},'Milimétrico':{x:12,y:20,s:80,tr:'rejilla',tt:48,to:.07,sn:0},Rayado:{fg:'rombos',x:88,y:30,s:110,tr:'diagonales',tt:34,to:.06,c:'#ff7772',fo:.15,sn:0},
  'Oleada arcade':{c:'#4fd6b8',tr:'alien',ts:26,tt:84,to:.13,tm:'ola',ta:20,tv:5,pa:1,crt:.12,figs:[f('alien',{x:78,y:58,s:46,mv:'flota',ve:7})],sn:0},
  'Dos jugadores':{c:'#ffffff',tr:'botones',ts:15,tt:58,to:.12,tm:'itinerante',td:3,tv:9,figs:[f('mando',{x:22,y:70,s:44,c:'#ffc266',mv:'flota',ve:9}),f('mando',{x:80,y:28,s:30,c:'#73dbe4',mv:'flota',ve:7})],sn:0},
  'Vuelo espacial':{c:'#73dbe4',tr:'pixel',tr2:'mas',ts:5,tt:46,to:.28,tm:'lluvia',tv:9,figs:[f('nave',{x:72,y:55,s:26,fo:.3,mv:'flota',ve:5}),f('circulos',{x:14,y:16,s:44,fo:.14,ve:200})],sn:0},
  'Píxeles':{c:'#b57bff',tr:'pixel',ts:9,tt:30,to:.24,tm:'parpadeo',tv:4,px:18,dt:35,c2:'#2a2140',figs:[],sn:0},
  'Autopista':{c:'#ff7772',tr:'pixel',ts:3,tt:60,to:.3,tm:'parpadeo',tv:6,su:1,figs:[f('circulos',{x:50,y:44,s:34,fo:.4,c:'#ffc266',ve:120})],sn:0},
  'Tesoro':{c:'#ffc266',tr:'moneda',tr2:'llave',ts:20,tt:80,to:.12,tm:'itinerante',td:5,tv:10,pa:1,figs:[f('espada',{x:24,y:62,s:40,mv:'quieto'}),f('calavera',{x:82,y:40,s:30,mv:'flota',ve:6})],sn:0}};
 const css=`.nxpl{position:absolute;inset:0;overflow:hidden;pointer-events:none}.nxpl .tr,.nxpl .im{position:absolute;inset:0}.nxpl .gi{position:absolute;aspect-ratio:1;transform:translate(-50%,-50%)}.nxpl .gi>i{display:block;width:100%;height:100%;will-change:transform}.nxpl .gi svg{position:static;display:block;width:100%;height:100%}
 .nxpl i{font-style:normal}.nxpl .mo{animation-iteration-count:infinite;animation-timing-function:var(--e,linear)}
 .nxpl .giro{animation-name:nxgi}.nxpl .flota{animation-name:nxfl;animation-direction:alternate;--e2:ease-in-out}.nxpl .pulso{animation-name:nxpu;animation-direction:alternate}.nxpl .cruza{animation-name:nxcz}
 .nxpl .itin{animation-name:nxit;will-change:transform}.nxpl .co{position:absolute;top:calc(var(--p)*-1);bottom:calc(var(--p)*-1);will-change:transform}.nxpl .ola{animation-name:nxol;animation-direction:alternate}.nxpl .llu{animation-name:nxll}.nxpl .par{animation-name:nxpa;animation-direction:alternate}
 .nxpl .su{position:absolute;left:0;right:0;bottom:0;height:36%;overflow:hidden;border-top:2px solid var(--k)}.nxpl .su>i{position:absolute;left:-60%;right:-60%;top:0;height:260%;transform:perspective(260px) rotateX(58deg);transform-origin:50% 0;overflow:hidden}.nxpl .su b{position:absolute;inset:-64px 0 0;animation-name:nxsu}
 .nxpl .pxs i{position:absolute;bottom:-12px;animation-name:nxpx}.nxpl .crt{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#000 0 1px,transparent 1px 4px)}
 @keyframes nxgi{to{transform:rotate(var(--v,-360deg))}}@keyframes nxfl{from{transform:translateY(-5%)}to{transform:translateY(5%)}}@keyframes nxpu{from{transform:scale(.9)}to{transform:scale(1.08)}}@keyframes nxcz{from{transform:translateX(var(--z0))}to{transform:translateX(var(--z1))}}
 @keyframes nxit{to{transform:translate(var(--dx),var(--dy))}}@keyframes nxol{from{transform:translateY(calc(var(--a)*-1))}to{transform:translateY(var(--a))}}@keyframes nxll{to{transform:translateY(var(--p))}}@keyframes nxpa{0%,30%{opacity:.12}100%{opacity:1}}@keyframes nxsu{to{transform:translateY(64px)}}@keyframes nxpx{to{transform:translateY(-112vh)}}
 @media(prefers-reduced-motion:reduce){.nxpl .mo{animation:none!important}}`;
 const col=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d,num=(v,d,a,b)=>{let n=v===''||v==null||!isFinite(+v)?d:+v;if(a!=null)n=Math.max(a,n);if(b!=null)n=Math.min(b,n);return n};
 // las recetas viejas (una sola figura) se leen igual que antes
 function norm(r){const R=Object.assign({},DEF,r||{});R.figs=(r&&Array.isArray(r.figs)?r.figs:R.fg==='nada'?[]:[{t:R.fg,x:R.x,y:R.y,s:R.s,fo:R.fo,gi:+R.gi||-1,ve:R.ve,fi:R.fi,ej:R.ej,mv:+R.gi?'giro':'quieto'}]).slice(0,5).map(q=>Object.assign({},FD,q));return R}
 // un dibujo de píxeles como trazo, uniendo los píxeles seguidos; sep = cada píxel aparte (para verlo en líneas)
 const spr=(k,x,y,z,sep)=>{const S=SPR[k],w=Math.max(S[0].length,S.length),u=z/w,ox=x-S[0].length*u/2,oy=y-S.length*u/2,n=v=>+v.toFixed(2);let d='';S.forEach((l,j)=>{for(let i=0;i<l.length;i++)if(l[i]==='X'){let e=i;if(!sep)while(l[e+1]==='X')e++;d+=`M${n(ox+i*u)} ${n(oy+j*u)}h${n((e-i+1)*u)}v${n(u)}h${n(-(e-i+1)*u)}z`;i=e}});return d};
 const forma=(t,x,y,q)=>{const pol=(n,o)=>`<path d="M${Array.from({length:n},(_,k)=>{const a=o+k*2*Math.PI/n;return(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('L')}Z"/>`;return t==='rombos'?pol(4,-Math.PI/2):t==='cuadros'?pol(4,Math.PI/4):t==='hexagonos'?pol(6,0):t==='triangulos'?pol(3,-Math.PI/2):`<circle cx="${x}" cy="${y}" r="${q}"/>`};
 // lo que va en una casilla de la trama
 function casilla(k,x,y,t,z,n){const m=z/2,P=d=>`<path d="${d}" fill="none"/>`,R=v=>+v.toFixed(2);if(SPR[k])return`<path d="${spr(k,x,y,z)}" stroke="none"/>`;
  if(k==='cruces')return P(`M${R(x-m)} ${R(y-m)}l${z} ${z}M${R(x+m)} ${R(y-m)}l${-z} ${z}`);if(k==='puntos')return`<circle cx="${x}" cy="${y}" r="${R(z/6.2)}" stroke="none"/>`;if(k==='mas')return P(`M${R(x-m)} ${y}h${z}M${x} ${R(y-m)}v${z}`);
  if(k==='pixel')return`<path d="M${R(x-m)} ${R(y-m)}h${z}v${z}h${-z}z" stroke="none"/>`;if(k==='rejilla')return P(`M${x-t/2} ${y-t/2+.5}h${t}M${x-t/2+.5} ${y-t/2}v${t}`);if(k==='diagonales')return P(`M${x-t/2} ${y+t/2}l${t} ${-t}`);
  if(k==='botones')return[`<path d="M${x} ${R(y-m)}L${R(x+m)} ${R(y+m*.8)}H${R(x-m)}Z" fill="none"/>`,`<circle cx="${x}" cy="${y}" r="${m}" fill="none"/>`,P(`M${R(x-m*.9)} ${R(y-m*.9)}l${R(m*1.8)} ${R(m*1.8)}M${R(x+m*.9)} ${R(y-m*.9)}l${R(-m*1.8)} ${R(m*1.8)}`),`<path d="M${R(x-m*.9)} ${R(y-m*.9)}h${R(m*1.8)}v${R(m*1.8)}h${R(-m*1.8)}z" fill="none"/>`][n];return''}
 const uri=(w,h,g)=>`url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${g}</svg>`).replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29')}')`;
 function trama(R,C,quieto){if(!R.tr||R.tr==='nada')return'';const t=num(R.tt,64,12,240),z=num(R.ts,8,2,t),to=num(R.to,.1,0,1),p=t*2,lin=['rejilla','diagonales'].includes(R.tr);
  const cel=q=>q.map(n=>{const i=n%2,j=n>>1,B=(i+j)%2;if(B&&+R.al&&!lin)return'';return casilla(B&&R.tr2&&R.tr2!=='nada'?R.tr2:R.tr,t/2+i*t,t/2+j*t,t,z,n)}).join('');
  const tile=q=>uri(p,p,`<g stroke="${C}" stroke-opacity="${to}" fill="${C}" fill-opacity="${Math.min(1,to*1.6)}" stroke-width="${z>14?1.6:1}">${cel(q)}</g>`),T=tile([0,1,2,3]),bg=`background-image:${T};background-size:${p}px ${p}px`,m=quieto?'quieto':R.tm,v=num(R.tv,12,1,120),st=`--e:${+R.pa?`steps(${Math.max(4,Math.round(t/6))})`:'linear'}`;
  if(m==='itinerante'){const D=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]][num(R.td,3,0,7)|0];return`<i class="tr itin mo" style="inset:-${p}px;${bg};--dx:${D[0]*p}px;--dy:${D[1]*p}px;animation-duration:${v}s;${st}"></i>`}
  if(m==='ola'||m==='lluvia'){const W=Math.max(innerWidth,(window.screen||{}).width||0),k=Math.max(1,Math.ceil(W/t/56)),w=t*k,n=Math.ceil(W/w)+1,a=num(R.ta,14,2,120);let h='';for(let i=0;i<n;i++){const r=((i*73+31)%97)/97;h+=`<i class="co mo ${m==='ola'?'ola':'llu'}" style="left:${i*w}px;width:${w}px;background-position-x:${-((i*k)%2)*t}px;${m==='ola'?`animation-delay:${(-i*v/7).toFixed(2)}s;animation-duration:${v}s`:`animation-duration:${(v*(.6+r)).toFixed(2)}s;animation-delay:${(-r*v).toFixed(2)}s`}"></i>`}
   return`<i class="tr nxco" style="--p:${p}px;--a:${a}px;--e:${+R.pa?'steps(6)':m==='ola'?'ease-in-out':'linear'}">${h}</i><style>.nxco>.co{${bg}}</style>`}
  if(m==='parpadeo')return[[0],[3],[1],[2]].map((q,i)=>`<i class="tr par mo" style="background-image:${tile(q)};background-size:${p*(i%2?1:1)}px ${p}px;animation-duration:${(v*(.7+i*.23)).toFixed(2)}s;animation-delay:${-(i*v/3).toFixed(2)}s;--e:${+R.pa?'steps(3)':'ease-in-out'}"></i>`).join('');
  return`<i class="tr" style="${bg}"></i>`}
 function figura(q,C,mini,quieto,pa,i){const k=col(q.c,C),fo=num(q.fo,.18,0,1),s=num(q.s,60,4,220),v=num(q.ve,240,2,600),px=!!SPR[q.t],mv=quieto||q.mv==='quieto'?'':q.mv;
  const an=mv?`class="mo ${mv}" style="--v:${(+q.gi||-1)*360}deg;animation-duration:${mv==='giro'?Math.max(10,v):v}s;--e:${pa?`steps(${mv==='giro'?32:8})`:mv==='giro'||mv==='cruza'?'linear':'ease-in-out'}${mv==='cruza'?`;--z0:${(+q.gi||-1)<0?'100vw':'-100vw'};--z1:${(+q.gi||-1)<0?'-100vw':'100vw'}`:''}"`:'';
  const sv=px?`<svg viewBox="0 0 1000 1000" shape-rendering="${q.mv==='giro'?'auto':'crispEdges'}"><path d="${spr(q.t,500,500,980,q.es!=='relleno')}" ${q.es==='relleno'||mini?`fill="${k}" fill-opacity="${fo*.7}"`:`fill="${k}" fill-opacity="${(fo*.22).toFixed(3)}" stroke="${k}" stroke-opacity="${fo}" stroke-width="${mini?14:1.6}"`} ${q.es==='relleno'||mini?'':'vector-effect="non-scaling-stroke"'}/></svg>`
   :`<svg viewBox="0 0 1720 1720"><g fill="none" stroke="${k}" stroke-opacity="${fo}" stroke-width="${mini?8:1.2}" ${mini?'':'vector-effect="non-scaling-stroke"'}>${[165,325,600,850].map(r=>forma(q.t,860,860,r)).join('')}${+q.fi?[[540,100],[405,34],[320,22],[255,42]].map(([x,r])=>forma(q.t,x,860,r)).join(''):''}${+q.ej?'<path d="M10 860H1710M860 10V1710M259 259L1461 1461M1461 259L860 860"/>':''}</g></svg>`;
  return`<div class="gi" data-f="${i}" style="left:${num(q.x,50)}%;top:${num(q.y,50)}%;width:${(s*(px?.8:1.1)).toFixed(1)}%;${mini?'':`min-width:${(s*(px?6:9)).toFixed(0)}px`}"><i ${an}>${sv}</i></div>`}
 function html(r,mini){const R=norm(r),C=col(R.c,'#ffffff'),B=col(R.bg,'#0b0d10'),quieto=mini||!!(window.NXPERF&&NXPERF.on()),pa=+R.pa;let g='';
  if(R.img)g+=`<div class="im" style="background:url('${String(R.img).replace(/['"()\\]/g,'')}') center/cover;opacity:${num(R.io,.35)}"></div>`;
  // degradado de píxeles: tres franjas de tablero cada vez más llenas, como en las consolas viejas
  if(+R.dt){const c2=col(R.c2,'#1c2228'),h=num(R.dt,35,5,100)/4,u=mini?2:6,F=[[[0,0]],[[0,0],[2,2]],[[0,0],[2,0],[0,2],[2,2],[1,1],[3,3]]];g+=F.map((q,i)=>`<i class="tr" style="inset:auto 0 ${(h*(3-i)).toFixed(2)}%;height:${(h+.2).toFixed(2)}%;background:${uri(4*u,4*u,`<path fill="${c2}" d="${q.map(([x,y])=>`M${x*u} ${y*u}h${u}v${u}h${-u}z`).join('')}"/>`)}"></i>`).join('')+`<i class="tr" style="inset:auto 0 0;height:${h.toFixed(2)}%;background:${c2}"></i>`}
  g+=trama(R,C,quieto)+R.figs.map((q,i)=>figura(q,C,mini,quieto,pa,i)).join('');
  if(+R.su)g+=`<div class="su" style="--k:${C}66"><i><b class="${quieto?'':'mo'}" style="animation-duration:${num(R.sv,3,.5,20)}s;--e:${pa?'steps(8)':'linear'};background:${uri(64,64,`<path d="M0 1h64M32 0v64" stroke="${C}" stroke-opacity=".42" stroke-width="2"/>`)}"></b></i></div>`;
  if(+R.px&&!mini)g+=`<div class="pxs">${Array.from({length:num(R.px,0,0,60)},(_,i)=>{const a=(i*61.8)%100,z=[3,5,8][i%3];return`<i class="${quieto?'':'mo'}" style="left:${a.toFixed(1)}%;width:${z}px;height:${z}px;background:${C};opacity:${[.5,.32,.2][i%3]};${quieto?`bottom:${(i*37)%100}%`:`animation-duration:${14+(i*7)%22}s;animation-delay:${-(i*5.3)%36}s`};--e:${pa?'steps(60)':'linear'}"></i>`}).join('')}</div>`;
  if(+R.crt)g+=`<div class="crt" style="opacity:${num(R.crt,.15,0,.6)}"></div>`;
  return`<div class="nxpl" style="background:${B}">${g}</div>`}
 function render(el,r,mini){if(!el)return;if(!document.getElementById('nxplc')){const s=document.createElement('style');s.id='nxplc';s.textContent=css;(document.head||document.documentElement).appendChild(s)}el.innerHTML=html(r,mini)}
 const ico=(k,z)=>{const s=z||26;return SPR[k]?`<svg viewBox="0 0 26 26" width="${s}" height="${s}" shape-rendering="crispEdges"><path d="${spr(k,13,13,24)}" fill="currentColor"/></svg>`:`<svg viewBox="0 0 26 26" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6">${FIGS.some(x=>x[0]===k)?forma(k,13,13,11.5)+forma(k,13,13,6):k==='botones'?[0,1,2,3].map(n=>casilla(k,7+(n%2)*12,7+(n>>1)*12,13,8,n)).join(''):`<g fill="currentColor">${[0,1,2,3].map(n=>casilla(k,6.5+(n%2)*13,6.5+(n>>1)*13,13,k==='puntos'?12:k==='pixel'?6:7,n)).join('')}</g>`}</svg>`};
 const pk=a=>a[Math.random()*a.length|0],ri=(a,b)=>a+Math.random()*(b-a)|0;
 window.NXPLANO={DEF,FD,PRE,SPR,FIGS,TRS,render,html,norm,ico,random:()=>{const n=ri(1,4),tr=pk(TRS)[0],s=!!SPR[tr],tt=s?ri(60,110):ri(18,36)*2;return norm({c:pk(['#ffffff','#ffc266','#73dbe4','#4fd6b8','#ff7772','#b57bff']),tr,tr2:Math.random()<.3&&s?pk(Object.keys(SPR)):'',al:+(Math.random()<.4),tt,ts:s||tr==='botones'?ri(14,28):ri(5,10),to:s?.13:.12,tm:pk(['quieto','itinerante','ola','lluvia','parpadeo']),td:ri(0,8),tv:ri(5,14),ta:ri(10,30),pa:+(Math.random()<.35),crt:Math.random()<.3?.12:0,su:0,px:Math.random()<.3?14:0,sn:0,figs:Array.from({length:n},(_,i)=>({...FD,t:pk(FIGS)[0],x:n===1?ri(20,80):ri(8+i*34,34+i*30),y:ri(20,80),s:ri(26,n===1?90:56),fo:.2,es:pk(['lineas','lineas','relleno']),mv:pk(['giro','flota','pulso','quieto']),ve:8})).map(q=>q.mv==='giro'?{...q,ve:200,gi:pk([-1,1])}:q)})}};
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
