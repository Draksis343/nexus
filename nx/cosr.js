// NEXUS ARENA · cosméticos para el avatar en rombo.
// Marcos y márgenes (fusionados) se dibujan alrededor del rombo; fondos, efectos, colores de nombre y emblemas también.
(function(){
 const G=(...c)=>`linear-gradient(135deg,${c.join(',')})`,C=(...c)=>`conic-gradient(from var(--nxa),${c.join(',')})`,S=(a,b,w=6)=>`repeating-linear-gradient(45deg,${a} 0 ${w}px,${b} ${w}px ${w*2}px)`;
 // receta: b fondo del marco · g brillo · w grosor (%) · a animación · d adorno arriba · s adornos a los lados · l luces · px pixelado · tx textura
 const F={
  neon:{b:'#73dbe4',g:'#73dbe4',a:'pulse'},oro:{b:G('#fff1c4','#ffc266','#b3741c','#ffe08a')},solar:{b:C('#ffc266','#fff1c4','#b3741c','#ffc266'),g:'#ffc266',a:'spin'},
  rubi:{b:G('#ffb3b3','#ff4d4d','#8a1020','#ff7a7a'),g:'#ff4d4d'},amatista:{b:G('#ecdcff','#b57bff','#5a2fa8','#d1b0ff'),g:'#b57bff'},esmeralda:{b:G('#c8ffe0','#3ddc84','#0d6b3a','#8af0b8'),g:'#3ddc84'},
  zafiro:{b:G('#cfe2ff','#4a8cff','#132f80','#8ab4ff'),g:'#4a8cff'},cristal:{b:G('#ffffffcc','#c4f0ff99','#ffffff55','#9fe7efcc'),g:'#c4f0ff',a:'shine'},sombra:{b:G('#2a2033','#0b0d10','#3d2b50'),g:'#6a3fa8'},
  doble:{b:'#ffc266',in:'#73dbe4',g:'#ffc266'},pulso:{b:'#ff6bc6',g:'#ff6bc6',a:'pulse'},electrico:{b:G('#ffffff','#73dbe4','#1f6fff','#73dbe4'),g:'#73dbe4',a:'flicker'},
  fuego:{b:G('#ffe08a','#ff8a3d','#d6453b','#ff8a3d'),g:'#ff6b2a',a:'flame',d:'🔥'},arcoiris:{b:G('#ff4d4d','#ffc266','#3ddc84','#4a8cff','#b57bff'),g:'#ff6bc6',a:'hue'},
  plasma:{b:C('#ff6bc6','#73dbe4','#b57bff','#ff6bc6'),g:'#ff6bc6',a:'spin'},orbita:{b:'#343c43',g:'#73dbe4',orb:1},strike:{b:S('#ffc266','#d6453b',5),g:'#ff7772'},
  pixel:{b:G('#73dbe4','#b57bff','#ff6bc6'),px:1},escarcha:{b:G('#ffffff','#9fe7ef','#4da3ff'),g:'#9fe7ef',d:'❄️',cap:1},laurel:{b:G('#fff1c4','#d9b95b','#8a6a1a'),s:'🌿',g:'#d9b95b'},
  corona:{b:G('#fff1c4','#ffc266','#b3741c'),d:'👑',g:'#ffc266'},gloria:{b:G('#fff8dc','#ffc266','#ffe08a'),g:'#ffe08a',a:'shine',rays:1},alas:{b:G('#fff1c4','#ffc266','#b3741c'),wings:1,g:'#ffc266'},
  leyenda:{b:C('#ffc266','#b57bff','#ffc266','#73dbe4','#ffc266'),g:'#d9b95b',a:'spin',d:'✦'},fenix:{b:G('#ffe08a','#ff8a3d','#d6453b'),d:'🔥',wings:1,g:'#ff8a3d',a:'flame'},
  portal:{b:C('#5a2fa8','#b57bff','#1b0b3a','#73dbe4','#5a2fa8'),g:'#b57bff',a:'spin'},galaxia:{b:C('#1b0b3a','#b57bff','#4a8cff','#1b0b3a','#ff6bc6','#1b0b3a'),g:'#b57bff',a:'spin',stars:1},
  tormenta:{b:G('#cfe2ff','#4a8cff','#0b1a3a'),g:'#4a8cff',a:'flicker',d:'⚡'},tplasma:{b:C('#ff6bc6','#b57bff','#73dbe4','#ff6bc6'),g:'#ff6bc6',a:'spin flicker',d:'⚡'},
  prisma:{b:G('#ff9ad5','#73dbe4','#ffe08a','#b57bff','#9fffd1'),g:'#ffffff',a:'hue shine'},plata:{b:G('#ffffff','#c9d1d8','#6b7680','#e8edf0'),g:'#c9d1d8'},
  marquesina:{b:'#2a1a08',l:['#ffc266'],g:'#ffc266'},fuego8:{b:G('#ffe08a','#ff8a3d','#d6453b'),px:1,g:'#ff8a3d'},gameboy:{b:G('#9bbc0f','#8bac0f','#306230'),px:1},
  glitch:{b:G('#ff4d6d','#73dbe4','#ffffff'),a:'glitch'},invasor:{b:'#3ddc84',px:1,d:'👾',g:'#3ddc84'},moneda:{b:G('#fff1c4','#ffc266','#b3741c'),px:1,d:'🪙'},
  arcade:{b:'#ff6bc6',in:'#73dbe4',g:'#ff6bc6',a:'pulse'},coronanav:{b:G('#ff5a5a','#ffc266','#3ddc84'),d:'👑',g:'#ffc266'},baston:{b:S('#ffffff','#e0263a',5),g:'#ff7772'},
  nevado:{b:G('#e8f7ff','#9fe7ef','#4a8cff'),cap:1,g:'#c4f0ff'},luces:{b:'#0f3d2a',l:['#ff4d4d','#ffc266','#3ddc84','#4a8cff']},acebo:{b:G('#3ddc84','#0d6b3a'),s:'🌿',d:'🔴',g:'#3ddc84'},
  gorro:{b:G('#ff5a5a','#b3121f'),d:'🎅',cap:1},reno:{b:G('#c48a5a','#6b4226'),d:'🦌'},regalo:{b:S('#e0263a','#3ddc84',7),d:'🎀',g:'#ff7772'},esfera:{b:G('#ff7a7a','#b3121f','#ffc266'),d:'🎄',g:'#ff4d4d'},
  estrellanav:{b:G('#3ddc84','#0d6b3a'),d:'⭐',g:'#ffc266'},galleta:{b:G('#e8b07a','#a0622d'),d:'🍪',dots:'#ffffff'},campanas:{b:G('#fff1c4','#ffc266','#b3741c'),d:'🔔',g:'#ffc266'},
  ano2027:{b:G('#fff1c4','#ffc266','#ffe08a','#b3741c'),g:'#ffe08a',a:'shine',d:'🎆',stars:1},brujula:{b:G('#fff1c4','#d9b95b','#6b4a10'),d:'🧭',g:'#d9b95b'},
  // márgenes que ahora son marcos
  'bd:energia':{b:C('#73dbe4','transparent','#73dbe4','transparent','#73dbe4'),g:'#73dbe4',a:'spin'},'bd:holo':{b:G('#ff9ad5','#73dbe4','#ffe08a','#9fffd1'),a:'hue',g:'#ffffff'},
  'bd:neonarcade':{b:'#73dbe4',in:'#ff6bc6',g:'#73dbe4',a:'pulse'},'bd:pixel8':{b:G('#ff6bc6','#ffc266','#73dbe4'),px:1},'bd:guirnalda':{b:G('#3ddc84','#0d6b3a'),l:['#ff4d4d','#ffc266']},
  'bd:envoltura':{b:S('#4a8cff','#ffffff',6),d:'🎀'},'bd:auroranav':{b:G('#3ddc84','#73dbe4','#b57bff'),g:'#3ddc84',a:'hue'},'bd:galleta':{b:G('#e8b07a','#a0622d'),dots:'#ffffff'},
 };
 const key=r=>!r?null:(r.type==='borde'?(F['bd:'+r.v]?'bd:'+r.v:r.v):r.v);
 const recipe=r=>{const k=key(r);return k&&F[k]||(r?{b:G('#ffc266','#73dbe4')}:null)};
 const CSS=`@property --nxa{syntax:'<angle>';inherits:false;initial-value:0deg}
 .nxr{position:relative;width:var(--sz,100%);aspect-ratio:1;flex:none;isolation:isolate}
 .nxr>.o,.nxr>.i,.nxr>.in2{position:absolute;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
 .nxr>.o{inset:0;background:var(--fb,#343c43)}.nxr.px>.o{clip-path:polygon(50% 0,56% 6%,62% 6%,62% 12%,68% 12%,68% 18%,74% 18%,74% 24%,80% 24%,80% 30%,86% 30%,86% 36%,92% 36%,92% 42%,98% 42%,100% 50%,98% 58%,92% 58%,92% 64%,86% 64%,86% 70%,80% 70%,80% 76%,74% 76%,74% 82%,68% 82%,68% 88%,62% 88%,62% 94%,56% 94%,50% 100%,44% 94%,38% 94%,38% 88%,32% 88%,32% 82%,26% 82%,26% 76%,20% 76%,20% 70%,14% 70%,14% 64%,8% 64%,8% 58%,2% 58%,0 50%,2% 42%,8% 42%,8% 36%,14% 36%,14% 30%,20% 30%,20% 24%,26% 24%,26% 18%,32% 18%,32% 12%,38% 12%,38% 6%,44% 6%)}
 .nxr>.in2{inset:var(--w,7%);background:var(--fi)}
 .nxr>.i{inset:calc(var(--w,7%) + var(--w2,0%));background:#0b0d10;overflow:hidden}.nxr>.i>svg,.nxr>.i>img{position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover}
 .nxr.gl{filter:drop-shadow(0 0 calc(var(--szpx,80px)*.08) var(--fg))}
 .nxr.spin>.o{animation:nxspin 4s linear infinite}@keyframes nxspin{to{--nxa:360deg}}
 .nxr.pulse{animation:nxpul 2s ease-in-out infinite}@keyframes nxpul{50%{filter:drop-shadow(0 0 calc(var(--szpx,80px)*.16) var(--fg))}}
 .nxr.hue>.o{animation:nxhue 6s linear infinite}@keyframes nxhue{to{filter:hue-rotate(360deg)}}
 .nxr.flicker>.o{animation:nxfl 2.2s steps(1) infinite}@keyframes nxfl{0%,100%{opacity:1}42%{opacity:.55}44%{opacity:1}46%{opacity:.4}48%{opacity:1}}
 .nxr.flame>.o{background-size:100% 200%;animation:nxflm 1.6s ease-in-out infinite alternate}@keyframes nxflm{to{background-position:0 100%;filter:brightness(1.25)}}
 .nxr.shine>.o::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,#ffffffcc 50%,transparent 65%);background-size:250% 100%;animation:nxsh 3.2s linear infinite}@keyframes nxsh{from{background-position:130% 0}to{background-position:-130% 0}}
 .nxr.glitch>.o{animation:nxgli 1.8s steps(2) infinite}@keyframes nxgli{0%,90%,100%{transform:none;filter:none}92%{transform:translate(2px,-1px);filter:hue-rotate(90deg)}95%{transform:translate(-2px,1px);filter:hue-rotate(-90deg)}}
 .nxr .dc{position:absolute;left:50%;top:-6%;transform:translateX(-50%);font-size:calc(var(--szpx,80px)*.22);line-height:1;z-index:3;filter:drop-shadow(0 2px 3px #000a)}
 .nxr .sd{position:absolute;top:44%;font-size:calc(var(--szpx,80px)*.2);z-index:3}.nxr .sd.l{left:-8%;transform:scaleX(-1) rotate(-20deg)}.nxr .sd.r{right:-8%;transform:rotate(-20deg)}
 .nxr .wg{position:absolute;top:30%;width:34%;height:36%;z-index:-1;background:linear-gradient(180deg,#fff1c4,var(--fg,#ffc266));clip-path:polygon(100% 20%,0 0,15% 30%,0 45%,20% 60%,5% 75%,100% 100%)}.nxr .wg.l{left:-22%}.nxr .wg.r{right:-22%;transform:scaleX(-1)}
 .nxr .cap{position:absolute;left:12%;right:12%;top:-2%;height:30%;z-index:2;background:radial-gradient(circle at 50% 100%,#fff 0 40%,transparent 41%) 0 0/16% 60% repeat-x;filter:drop-shadow(0 1px 2px #9fe7ef);clip-path:polygon(50% 0,100% 100%,0 100%)}
 .nxr .lt{position:absolute;width:7%;aspect-ratio:1;border-radius:50%;z-index:3;transform:translate(-50%,-50%);animation:nxlt 1.4s steps(1) infinite;box-shadow:0 0 6px currentColor;background:currentColor}@keyframes nxlt{50%{opacity:.25}}
 .nxr .ob{position:absolute;inset:-4%;z-index:3;animation:nxsp2 6s linear infinite}.nxr .ob i{position:absolute;width:9%;aspect-ratio:1;border-radius:50%;background:#73dbe4;box-shadow:0 0 8px #73dbe4}@keyframes nxsp2{to{transform:rotate(360deg)}}
 .nxr .st{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 80% 40%,#fff,transparent),radial-gradient(2px 2px at 60% 85%,#fff,transparent),radial-gradient(1.5px 1.5px at 35% 70%,#fff,transparent);animation:nxtw 2s ease-in-out infinite alternate}@keyframes nxtw{to{opacity:.35}}
 .nxr .ry{position:absolute;inset:-30%;z-index:-1;background:repeating-conic-gradient(from 0deg,#ffe08a33 0 8deg,transparent 8deg 22deg);animation:nxsp2 18s linear infinite;-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}
 .nxr .dt{position:absolute;inset:0;z-index:2;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:radial-gradient(circle,var(--dtc) 1.2px,transparent 1.8px) 0 0/12% 12%;-webkit-mask:linear-gradient(#000,#000);opacity:.8}
 .nxr canvas.fx{position:absolute;inset:-12%;width:124%;height:124%;z-index:4;pointer-events:none}
 .nxname{display:inline-block}`;
 const st=document.createElement('style');st.id='nxcosr';st.textContent=CSS;(document.head||document.documentElement).appendChild(st);
 // luces alrededor del rombo
 const lights=(cols,n=16)=>Array.from({length:n},(_,i)=>{const t=i/n,side=Math.floor(t*4),u=(t*4)%1,P=[[50,0],[100,50],[50,100],[0,50],[50,0]],a=P[side],b=P[side+1],x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;return`<i class="lt" style="left:${x}%;top:${y}%;color:${cols[i%cols.length]};animation-delay:${(i%3)*.45}s"></i>`}).join('');
 /** Avatar en rombo con el marco equipado.
  *  o: {svg|img, marco, borde, efecto, size(px), w(grosor %)} — marco/borde/efecto son recompensas {type,v} */
 function avatar(o){if(!window.NXROMBO)return avatarC(o);o=o||{};const fr=o.marco||o.borde||null,R=recipe(fr)||{b:'#343c43'},sz=o.size||80,cls=['nxr'];
  if(R.g)cls.push('gl');if(R.px)cls.push('px');if(R.a)cls.push(...R.a.split(' '));
  const st=`--sz:${o.size?sz+'px':'100%'};--szpx:${sz}px;--fb:${R.b};--fg:${R.g||'transparent'};--w:${o.w||(fr?8:5)}%;${R.in?`--fi:${R.in};--w2:4%;`:''}${R.dots?`--dtc:${R.dots};`:''}`;
  const pic=o.img?`<img src="${o.img}" alt="">`:(o.svg||'');
  let x='';if(R.rays)x+='<span class="ry"></span>';if(R.wings)x+='<span class="wg l"></span><span class="wg r"></span>';
  x+='<span class="o"></span>'+(R.in?'<span class="in2"></span>':'')+(R.dots?'<span class="dt"></span>':'')+`<span class="i">${pic}</span>`;
  if(R.cap)x+='<span class="cap"></span>';if(R.l)x+=lights(R.l);if(R.orb)x+='<span class="ob"><i style="left:46%;top:-4%"></i><i style="left:92%;top:46%;background:#ffc266"></i></span>';if(R.stars)x+='<span class="st"></span>';
  if(R.d)x+=`<span class="dc">${R.d}</span>`;if(R.s)x+=`<span class="sd l">${R.s}</span><span class="sd r">${R.s}</span>`;
  if(o.efecto)x+=`<canvas class="fx" data-fx="${String(o.efecto.v||'').replace(/"/g,'')}" data-c="${String(o.efecto.c||'').replace(/"/g,'')}"></canvas>`;
  return`<div class="${cls.join(' ')}" style="${st}">${x}</div>`}
 // ---- diseño circular (los marcos originales del sitio, tal cual) ----
 const ORN=new Set(['ano2027','brujula','coronanav','estrellanav','fuego8','galaxia','galleta','gloria','laurel','luces','marquesina','portal','prisma','tormenta','tplasma']);
 const CCSS=`.nxrc{position:relative;display:inline-grid;place-items:center;flex:none;vertical-align:middle}.nxrc>.avatar{margin:0!important;position:relative}.nxrc>.avatar>.pic{position:absolute;inset:0;border-radius:50%;overflow:hidden;display:grid;place-items:center;z-index:1}.nxrc>.avatar>.pic>svg,.nxrc>.avatar>.pic>img{width:100%;height:100%;object-fit:cover;display:block}.nxrc>.avatar>.pic>img,.nxrc>.avatar>.pic>.nxpxh>canvas{image-rendering:pixelated;transform:scale(1.52) translate(1.6%,10.5%)}.nxrc>canvas.fx{position:absolute;inset:-6%;width:112%;height:112%;z-index:4;pointer-events:none}`;
 {const s2=document.createElement('style');s2.id='nxcosc';s2.textContent=CCSS;(document.head||document.documentElement).appendChild(s2)}
 function avatarC(o){o=o||{};const sz=o.size||80,fr=o.marco&&o.marco.v?String(o.marco.v).replace(/\W/g,''):'',bd='';
  const k=fr&&ORN.has(fr)?.6:fr?.74:.8,inr=Math.round(sz*k),pic=o.img?`<img src="${o.img}" alt="">`:(o.svg||'');
  const fx=o.efecto?`<canvas class="fx" data-fx="${String(o.efecto.v||'').replace(/"/g,'')}" data-c="${String(o.efecto.c||'').replace(/"/g,'')}" data-rd="1"></canvas>`:'';
  return`<div class="nxcos nxrc" style="width:${o.size?sz+'px':'100%'};height:${o.size?sz+'px':'100%'};--s:${sz}px"><div class="avatar${fr?' fr-'+fr:''}${bd?' bd-'+bd:''}" style="width:${inr}px;height:${inr}px;font-size:${Math.round(inr*.38)}px"><span class="pic">${pic}</span></div>${fx}</div>`}
 // ---- efectos animados (partículas alrededor del avatar) ----
 const EM={regalos:['🎁'],caramelos:['🍬','🍭'],trineo:['🛷'],monedas:['🪙'],invasores:['👾'],petalos:['🌸'],copos:['❄️'],estrellasnav:['⭐','✨'],luces:['💡']};
 const PC={oro:'#ffc266',brillos:'#ffffff',chispas:'#ffe08a',fuego:'#ff7a3a',luciernagas:'#d9ff8a',burbujas:'#73dbe4',estrellas:'#ffffff',polvo:'#c4f0ff',aurora:'#3ddc84',rayos:'#73dbe4',humo:'#a3adb5',confeti:'*',orbes:'#b57bff',ondas:'#73dbe4',vortice:'#b57bff',snow:'#ffffff',matrix:'#3ddc84',pix8:'*'};
 const live=new Set();
 function runFx(c){if(c._run)return;c._run=1;const k=c.dataset.fx,col=c.dataset.c||PC[k]||'#ffc266',em=EM[k],x=c.getContext('2d');let W=c.width=c.offsetWidth*1.5||120,H=c.height=c.offsetHeight*1.5||120;
  const N=em?7:k==='matrix'?14:k==='ondas'||k==='orbes'||k==='vortice'?6:22;const R=()=>({x:Math.random()*W,y:Math.random()*H,v:.3+Math.random()*.9,p:Math.random()*6.3,r:1+Math.random()*2.4,c:col==='*'?['#ff4d4d','#ffc266','#3ddc84','#4a8cff','#ff6bc6'][Math.floor(Math.random()*5)]:col});const P=Array.from({length:N},R);
  const f=()=>{if(!c.isConnected){live.delete(c);return}x.clearRect(0,0,W,H);const cx=W/2,cy=H/2;P.forEach((q,i)=>{q.p+=.03;
   if(em){q.y+=q.v*.7;x.globalAlpha=.9;x.font=`${Math.round(W*.09)}px serif`;x.fillText(em[i%em.length],q.x,q.y);if(q.y>H+10){q.y=-10;q.x=Math.random()*W}return}
   if(k==='ondas'){const r=((q.p*12+i*20)%(W*.6));x.strokeStyle=col;x.globalAlpha=Math.max(0,1-r/(W*.6))*.7;x.lineWidth=2;x.beginPath();if(c.dataset.rd)x.arc(cx,cy,r,0,7);else{x.moveTo(cx,cy-r);x.lineTo(cx+r,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r,cy);x.closePath()}x.stroke();return}
   if(k==='orbes'||k==='vortice'){const a=q.p*(k==='vortice'?1.6:1)+i*1.05,rr=W*(k==='vortice'?.18+.2*((i/N+q.p*.05)%1):.42);x.fillStyle=col;x.globalAlpha=.85;x.beginPath();x.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,q.r*1.6,0,7);x.fill();return}
   if(k==='matrix'){q.y+=q.v*3;x.fillStyle=col;x.globalAlpha=.8;x.font=`${Math.round(W*.07)}px monospace`;x.fillText(String.fromCharCode(0x30a0+Math.floor(Math.random()*90)),q.x,q.y);if(q.y>H){q.y=0;q.x=Math.random()*W}return}
   if(k==='rayos'){if(Math.random()<.03){x.strokeStyle=col;x.globalAlpha=.9;x.lineWidth=1.5;x.beginPath();let px=Math.random()*W,py=0;x.moveTo(px,py);for(let s=0;s<6;s++){px+=(Math.random()-.5)*W*.2;py+=H/6;x.lineTo(px,py)}x.stroke()}return}
   const up=['fuego','chispas','humo','burbujas','oro','polvo','brillos','aurora'].includes(k);q.y+=up?-q.v:q.v;q.x+=Math.sin(q.p)*.6;
   x.fillStyle=q.c;x.globalAlpha=k==='humo'?.25:(k==='brillos'||k==='estrellas'?.4+.6*Math.abs(Math.sin(q.p*2)):.8);
   if(k==='confeti'||k==='pix8')x.fillRect(q.x,q.y,q.r*2,q.r*(k==='pix8'?2:1.2));else{x.beginPath();x.arc(q.x,q.y,k==='humo'?q.r*4:q.r,0,7);x.fill()}
   if(q.y<-10){q.y=H+10;q.x=Math.random()*W}if(q.y>H+10){q.y=-10;q.x=Math.random()*W}});requestAnimationFrame(f)};live.add(c);f()}
 const scan=()=>document.querySelectorAll('canvas.fx[data-fx]').forEach(runFx);
 new MutationObserver(()=>{clearTimeout(scan.t);scan.t=setTimeout(scan,120)}).observe(document.documentElement,{childList:true,subtree:true});
 // ---- nombre con su color/efecto (usa las clases originales, en nx/cos.css) ----
 function name(text,r){const E=String(text).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));if(!r||!r.v)return`<span class="nxname">${E}</span>`;
  const v=String(r.v);if(/^#[0-9a-f]{3,8}$/i.test(v))return`<span class="nxname" style="color:${v}">${E}</span>`;
  if(v==='degradado')return`<span class="nxname" style="background:linear-gradient(90deg,var(--amber),var(--cyan));-webkit-background-clip:text;background-clip:text;color:transparent">${E}</span>`;
  return`<span class="nxcos nxname"><span class="nm-fx-${v.replace(/^fx:/,'')}" style="-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;background-size:200% auto;animation:nmv 3s linear infinite">${E}</span></span>`}
 // ---- todo lo equipado de un jugador ----
 function of(W,p){const g=t=>{try{return W.cos(p,t)||null}catch(e){return null}};return{marco:g('marco'),borde:g('borde'),fondo:g('fondo'),efecto:g('efecto'),color:g('color'),emblema:g('emblema')}}
 function emblem(r){if(r&&!r.v&&/^img\//.test(r.img||''))r={v:r.img,a:r.a};if(!r||!r.v)return'';if(/^img\/|\.(svg|png|webp)$/i.test(String(r.v)))return`<span class="nxcos" style="display:inline-block"><img src="${String(r.v).replace(/"/g,'')}" alt="" style="width:1.3em;height:1.3em;object-fit:contain;vertical-align:-.25em;margin:0 0 0 6px"></span>`;return`<span class="nxcos" style="display:inline-block"><span class="emb ${r.a?'ea-'+String(r.a).replace(/\W/g,''):''}" style="margin:0 0 0 6px">${String(r.v).slice(0,4)}</span></span>`}
 function bgEl(r,extra){return r&&r.v?`<div class="nxcos" style="position:absolute;inset:0;z-index:0;overflow:hidden;${extra||''}"><div class="fbp bg-${String(r.v).replace(/\W/g,'')}" style="width:100%!important;height:100%!important;border:0;border-radius:0"></div></div>`:''}
 // vista previa de una recompensa cosmética para tienda, pase, holocartas…
 function thumb(r,svg,o){o=o||{};if(!r)return'';if(r.type==='marco'||r.type==='borde')return avatar({svg,marco:r,size:o.size||90});
  if(r.type==='efecto')return avatar({svg,efecto:r,size:o.size||90});
  if(r.type==='fondo')return`<div style="position:relative;width:100%;height:100%;min-height:70px;display:grid;place-items:center">${bgEl(r)}<div style="position:relative;z-index:1">${avatar({svg,size:(o.size||90)*.6})}</div></div>`;
  if(r.type==='color')return`<div style="display:grid;place-items:center;gap:6px">${avatar({svg,size:(o.size||90)*.55})}<b style="font:700 15px 'Space Mono',monospace">${name(o.name||'Aa',r)}</b></div>`;
  if(r.type==='emblema')return`<div style="font-size:${Math.round((o.size||90)*.45)}px">${emblem(r)}</div>`;return''}
 window.NXCOS={avatar,name,of,emblem,bgEl,thumb,F,recipe};
})();
