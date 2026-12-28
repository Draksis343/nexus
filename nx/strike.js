// NEXUS ARENA · juego secreto «Nexus Strike» (NXSTRIKE). Lo carga nx/shell.js con el código Konami o al tocar el logo.
// Las reglas y velocidades son las de siempre (js/secciones/juego-secreto.js) para que los récords sigan siendo justos.
(()=>{
const TACTIL=matchMedia('(pointer:coarse)').matches,G={on:false,on2:[]};let el=null,M=null;
const q=s=>el.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const yo=()=>{const U=M.NXG('U');return U&&U.pid||''},mejores=()=>M.NXG('arcBest()')||[],nom=id=>(M.NXG('D').players.find(p=>p.id===id)||{}).name||'?',ava=id=>{try{return M.NXPX.html('avatar',id)}catch(e){return''}};
const MUS={on:false},CHD=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mf=m=>440*Math.pow(2,(m-69)/12);
const MEL=[{0:76,3:74,4:72,6:69,8:72,10:74,12:76,14:79},{0:77,3:76,4:74,6:72,8:69,10:72,12:74,14:72},{0:72,3:74,4:76,6:79,8:76,10:74,12:72,14:67},{0:71,3:72,4:74,6:76,8:79,10:77,12:74,14:71}];
function musStart(){if(G.mute||MUS.on||!G.on)return;try{G.ac=G.ac||new (window.AudioContext||window.webkitAudioContext)();G.ac.resume&&G.ac.resume()}catch(e){return}const a=G.ac;MUS.on=true;MUS.step=0;MUS.t=a.currentTime+.08;MUS.g=a.createGain();MUS.g.gain.value=.5;MUS.g.connect(a.destination);
 if(!MUS.nb||MUS.nb.sampleRate!==a.sampleRate){const b=a.createBuffer(1,Math.floor(a.sampleRate*.3),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MUS.nb=b}
 MUS.iv=setInterval(musTick,25)}
function musStop(){MUS.on=false;clearInterval(MUS.iv);try{MUS.g&&MUS.g.disconnect()}catch(e){}MUS.g=null}
function musTick(){const a=G.ac;if(!a||!MUS.on)return;const bpm=G.st==='play'?138+Math.min(42,(G.wave-1)*4):G.st==='pause'?100:116,sp=60/bpm/4;
 while(MUS.t<a.currentTime+.15){musNote(MUS.step,MUS.t,sp);MUS.t+=sp;MUS.step=(MUS.step+1)%64}}
function musNote(s,t,sp){const a=G.ac,bar=Math.floor(s/16),i=s%16,ch=CHD[bar],play=G.st==='play',v=G.st==='pause'?.35:1;
 const tone=(f,d,type,vol)=>{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(MUS.g);o.start(t);o.stop(t+d+.03)};
 const noise=(d,vol,hp)=>{const n=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();n.buffer=MUS.nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(vol*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(f).connect(g).connect(MUS.g);n.start(t);n.stop(t+d+.03)};
 if(i%2===0)tone(mf(ch[0]-24+(i%4===2?12:0)),sp*1.7,'triangle',.24);
 tone(mf(ch[i%3]+12+(i>=8?12:0)),sp*.85,'square',.028);
 const m=MEL[bar][i];if(m)tone(mf(m),sp*(play?2.6:3.2),'square',play?.045:.032);
 if(play||G.st==='over'){if(i%8===0){const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.32*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g).connect(MUS.g);o.start(t);o.stop(t+.16)}
  if(i%8===4)noise(.13,.13,1400);if(i%2===1)noise(.03,.035,7000)}}
function arcSnd(f,d,type,vol,slide){if(G.mute)return;try{G.ac=G.ac||new (window.AudioContext||window.webkitAudioContext)();const a=G.ac,o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(vol||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}catch(e){}}
function arcStart(){musStart();Object.assign(G,{st:'play',score:0,lives:3,wave:0,pl:{x:240,y:660,inv:90,cd:0},pb:[],eb:[],en:[],fx:[],on2:[],t:0,msg:0});arcWave();arcUI();arcSnd(440,.12,'square',.05,880)}
function arcWave(){G.wave++;G.en=[];const rows=Math.min(5,3+Math.floor(G.wave/3)),cols=8;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const ty=r===0?2:r<2?1:0;G.en.push({sx:60+c*52,sy:90+r*46,x:240+(Math.random()-.5)*400,y:-40-r*40-c*8,ty,hp:ty===2?2:1,st:'in',k:Math.random()*6,dv:0})}G.msg=120;G.eb=[]}
const ECOL=['#eef0ec','#73dbe4','#ff7772'],EPTS=[50,100,150];
function arcBoom(x,y,c,n){G.on2.push({x,y,r:6,m:n>20?90:34,c});for(let i=0;i<(n||16);i++){const a=Math.random()*6.28,v=1+Math.random()*3.5;G.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:30+Math.random()*20,c})}}
function arcStep(){const P=G.pl,K=G.keys;G.t++;
 G.stars.forEach(s=>{s.y+=s.v*(G.st==='play'?1.6:.6);if(s.y>720){s.y=0;s.x=Math.random()*480}});
 if(G.st!=='play')return;
 let dx=0;if(K.arrowleft||K.a)dx-=5.2;if(K.arrowright||K.d)dx+=5.2;if(G.touch&&G.tx!=null){const d=G.tx-P.x;dx=Math.max(-7,Math.min(7,d*.3))}P.x=Math.max(22,Math.min(458,P.x+dx));
 P.cd--;const fire=K[' ']||G.touch||G.mouse||K.z;if(fire&&P.cd<=0&&G.pb.length<4&&P.inv<90){G.pb.push({x:P.x,y:P.y-22});P.cd=13;arcSnd(880,.07,'square',.025,1320)}
 if(P.inv>0)P.inv--;
 G.pb.forEach(b=>b.y-=10);G.pb=G.pb.filter(b=>b.y>-10);
 const sway=Math.sin(G.t/60)*30,spd=1+G.wave*.12;
 G.en.forEach(e=>{e.k+=.05;const tx=e.sx+sway,ty=e.sy+Math.sin(e.k)*3;
  if(e.st==='in'){e.x+=(tx-e.x)*.05;e.y+=(ty-e.y)*.05;if(Math.abs(tx-e.x)<2&&Math.abs(ty-e.y)<2)e.st='f'}
  else if(e.st==='f'){e.x=tx;e.y=ty}
  else if(e.st==='d'){e.dv+=.035*spd;e.y+=2.6*spd;e.x+=Math.sin(e.dv)*3.2+(P.x-e.x)*.006;if(e.y>760){e.y=-30;e.st='in'}}
  if(e.st!=='in'&&Math.random()<(.0007+G.wave*.00035)*(e.st==='d'?6:1))G.eb.push({x:e.x,y:e.y+12,vx:(P.x-e.x)*.004,vy:3+G.wave*.18})});
 if(G.t%Math.max(40,150-G.wave*12)===0){const L=G.en.filter(e=>e.st==='f');if(L.length){const e=L[Math.floor(Math.random()*L.length)];e.st='d';e.dv=0;arcSnd(300,.25,'sawtooth',.02,120)}}
 G.eb.forEach(b=>{b.x+=b.vx;b.y+=b.vy});G.eb=G.eb.filter(b=>b.y<740);
 G.pb.forEach(b=>G.en.forEach(e=>{if(!b.dead&&e.hp>0&&Math.abs(b.x-e.x)<18&&Math.abs(b.y-e.y)<16){b.dead=1;e.hp--;if(e.hp<=0){G.score+=EPTS[e.ty]*(e.st==='d'?2:1);arcBoom(e.x,e.y,ECOL[e.ty]);arcSnd(160,.18,'triangle',.06,60)}else arcSnd(600,.05,'square',.03)}}));
 G.pb=G.pb.filter(b=>!b.dead);G.en=G.en.filter(e=>e.hp>0);
 if(P.inv<=0){const hit=G.eb.some(b=>Math.abs(b.x-P.x)<14&&Math.abs(b.y-P.y)<14)||G.en.some(e=>Math.abs(e.x-P.x)<22&&Math.abs(e.y-P.y)<20);
  if(hit){G.lives--;arcBoom(P.x,P.y,'#73dbe4',40);arcBoom(P.x,P.y,'#ffc266',30);arcSnd(90,.6,'sawtooth',.08,30);G.eb=[];P.inv=150;if(G.lives<=0){G.st='over';arcOver()}}}
 G.fx.forEach(f=>{f.x+=f.vx;f.y+=f.vy;f.vx*=.96;f.vy*=.96;f.l--});G.fx=G.fx.filter(f=>f.l>0);
 if(!G.en.length){G.score+=500*G.wave;arcWave();arcSnd(523,.15,'square',.05);setTimeout(()=>arcSnd(784,.2,'square',.05),130)}
 if(G.msg>0)G.msg--}
// ---- dibujo: pixel art de un solo color, sin brillos ----
const B3=(t)=>t.trim().split('\n');
const SPR={
nave:B3(`
......a......
.....aaa.....
.....aaa.....
....aacaa....
....accca....
...aaccca....
..aaaacaaaa..
.aaaaaaaaaaa.
aaa.aaaaa.aaa
aa..aa.aa..aa
a...a...a...a`),
e0:[B3(`
..p.....p..
...p...p...
..ppppppp..
.pp.ppp.pp.
ppppppppppp
p.ppppppp.p
p.p.....p.p
...pp.pp...`),B3(`
..p.....p..
p..p...p..p
p.ppppppp.p
ppp.ppp.ppp
ppppppppppp
.ppppppppp.
..p.....p..
.p.......p.`)],
e1:[B3(`
....ccc....
..ccccccc..
.ccccccccc.
.cc..c..cc.
.ccccccccc.
...c.c.c...
..c.c.c.c..
.c.......c.`),B3(`
....ccc....
..ccccccc..
.ccccccccc.
.cc..c..cc.
.ccccccccc.
...c.c.c...
...c...c...
..c.....c..`)],
e2:[B3(`
r.....r.....r
rr...rrr...rr
.rrrrrrrrrrr.
..rrwrrrwrr..
..rrrrrrrrr..
.rrr.rrr.rrr.
rr....r....rr
r...........r`),B3(`
.r....r....r.
.rr..rrr..rr.
..rrrrrrrrr..
..rrwrrrwrr..
.rrrrrrrrrrr.
rrrr.rrr.rrrr
r.....r.....r
.............`)]};
const COL={a:'#ffc266',c:'#73dbe4',p:'#eef0ec',r:'#ff7772',w:'#0b0d10'},CEL=3;
const LZ={};const spr=(k,L)=>{if(LZ[k])return LZ[k];const w=Math.max(...L.map(f=>f.length)),c=document.createElement('canvas');c.width=w*CEL;c.height=L.length*CEL;const x=c.getContext('2d');L.forEach((f,j)=>[...f].forEach((q,i)=>{if(COL[q]){x.fillStyle=COL[q];x.fillRect(i*CEL,j*CEL,CEL,CEL)}}));return LZ[k]=c};
const pon=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2));
const rombo=(g,x,y,r)=>{g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.closePath()};
function fondo(g){const y0=G.fy=(G.fy||0)+(G.st==='play'?1.1:.35);g.fillStyle='#0b0d10';g.fillRect(0,0,480,720);
 // plano técnico: círculos que giran despacio y marcas × que bajan
 g.save();g.strokeStyle='#eef0ec';g.globalAlpha=.09;g.lineWidth=1.5;g.translate(240,360);g.rotate(-y0/900);[130,215,330].forEach((r,i)=>{g.setLineDash(i===1?[2,9]:[]);g.beginPath();g.arc(0,0,r,0,6.29);g.stroke()});g.setLineDash([]);g.beginPath();g.moveTo(-420,0);g.lineTo(420,0);g.moveTo(0,-420);g.lineTo(0,420);g.stroke();g.restore();
 g.fillStyle='#343c43';for(let x=40;x<480;x+=80)for(let y=(y0%80)-40;y<760;y+=80){const a=Math.round(x),b=Math.round(y);[[-4,-4],[-2,-2],[0,0],[2,2],[4,4],[4,-4],[2,-2],[-2,2],[-4,4]].forEach(([i,j])=>g.fillRect(a+i,b+j,2,2))}
 G.stars.forEach(s=>{if(s.v<1.6)return;g.fillStyle=s.v>2.1?'#a3adb5':'#565f67';const h=G.st==='play'?6:3;g.fillRect(Math.round(s.x),Math.round(s.y),3,h)})}
function nave(g,x,y,vis){if(!vis)return;pon(g,spr('nave',SPR.nave),x,y);if(G.st!=='play')return;const l=G.t%8<4?6:12;g.fillStyle='#73dbe4';[-15,0,12].forEach((d,i)=>{if(i===1)return;g.fillRect(Math.round(x+d),Math.round(y+18),3,l)});g.fillStyle='#eef0ec';g.fillRect(Math.round(x-3),Math.round(y+15),6,l)}
function arcDraw(){const g=G.g;g.imageSmoothingEnabled=false;fondo(g);
 if(G.st==='title'||G.st==='over')return;
 G.en.forEach(e=>{const k='e'+e.ty,f=Math.floor(G.t/24)%2;if(e.ty===2&&e.hp>1){g.strokeStyle='#ff7772';g.lineWidth=2;rombo(g,Math.round(e.x),Math.round(e.y),25);g.stroke()}pon(g,spr(k+f,SPR[k][f]),e.x,e.y)});
 G.pb.forEach(b=>{g.fillStyle='#ffc266';g.fillRect(Math.round(b.x)-2,Math.round(b.y)-9,4,15)});
 G.eb.forEach(b=>{g.fillStyle='#ff7772';rombo(g,Math.round(b.x),Math.round(b.y),7);g.fill();g.fillStyle='#0b0d10';g.fillRect(Math.round(b.x)-1.5,Math.round(b.y)-1.5,3,3)});
 G.fx.forEach(f=>{const z=f.l>28?9:f.l>14?6:3;g.fillStyle=f.c;g.fillRect(Math.round(f.x/3)*3-z/2,Math.round(f.y/3)*3-z/2,z,z)});
 (G.on2=G.on2.filter(o=>(o.r+=5)<o.m)).forEach(o=>{g.strokeStyle=o.c;g.lineWidth=3;rombo(g,o.x,o.y,o.r);g.stroke()});
 if(G.lives>0)nave(g,G.pl.x,G.pl.y,!(G.pl.inv>0&&Math.floor(G.t/5)%2));
 if(G.msg>0&&G.st==='play'){const k=Math.min(1,(120-G.msg)/12,G.msg/12),w=Math.round(480*k);g.fillStyle='#eef0ec';g.fillRect(240-w/2,338,w,72);g.save();g.beginPath();g.rect(240-w/2,338,w,72);g.clip();g.fillStyle='#0b0d10';g.textAlign='left';g.font='700 38px "Space Mono",monospace';g.fillText('OLEADA '+String(G.wave).padStart(2,'0'),28,387);let a=352,h=G.wave*37+7;while(a<452){h=(h*31+11)%997;const q=2+h%4;g.fillRect(a,352,q,44);a+=q+2+(h>>3)%3}g.restore()}
 if(G.st==='pause'){g.fillStyle='#0b0d10cc';g.fillRect(0,0,480,720);g.fillStyle='#eef0ec';g.textAlign='center';g.font='700 40px "Space Mono",monospace';g.fillText('PAUSA',240,356);g.fillStyle='#a3adb5';g.font='400 17px "Fira Sans",sans-serif';g.fillText(TACTIL?'Toca para seguir':'Presiona P o Esc para seguir',240,388)}
 hud()}
// ---- marcador ----
let H0='';const hud=()=>{const s=G.st==='play'||G.st==='pause',k=[G.score,G.wave,G.lives,G.st].join();if(k===H0)return;H0=k;q('.sc').textContent=G.score.toLocaleString('es-MX');q('.ol').textContent=G.wave||'—';q('.vi').innerHTML=[0,1,2].map(i=>`<i class="${G.st==='title'||i<G.lives?'':'n'}"></i>`).join('')};
const num=n=>(+n||0).toLocaleString('es-MX');
function tabla(){const L=mejores().slice(0,8),me=yo();return L.length?L.map((x,i)=>`<li class="${x.p===me?'yo':''}"><span>${i+1}</span>${ava(x.p)}<b>${esc(nom(x.p))}</b><em>${num(x.s)}</em></li>`).join(''):'<p>Nadie ha jugado todavía. Sé el primero.</p>'}
function arcUI(){const u=q('.pan');el.classList.toggle('jug',G.st==='play'||G.st==='pause');q('.tb').innerHTML=tabla();const me=yo(),L=mejores(),i=L.findIndex(x=>x.p===me),m=L[i];
 if(G.st==='title')u.innerHTML=`<div class="tt"><small>Encontraste el secreto</small><h1>Nexus<b>Strike</b></h1><p>Defiende la arena.${m?` Tu récord es <u>${num(m.s)}</u>${i?`; te faltan ${num(L[i-1].s-m.s+1)} para pasar a ${esc(nom(L[i-1].p))}`:', el mejor de la liga'}.`:''}</p><button class="go">Jugar</button><p class="ay">${TACTIL?'Arrastra el dedo para moverte. El disparo es automático.':'<span><kbd>←</kbd><kbd>→</kbd> moverte</span><span><kbd>Espacio</kbd> disparar</span><span><kbd>P</kbd> pausa</span>'}</p></div>`;
 else if(G.st==='over')u.innerHTML=`<div class="tt"><small>Llegaste a la oleada ${G.wave}</small><h1 class="fin">${num(G.score)}</h1><p class="ms">${me?'Guardando tu puntuación…':'Inicia sesión para guardar tus puntuaciones.'}</p><button class="go">Otra vez</button></div>`;
 else u.innerHTML='';const b=q('.go');if(b){b.onclick=()=>{if(!G.saving)arcStart()};try{b.focus({preventScroll:true})}catch(e){}}hud()}
async function arcOver(){arcUI();const me=yo();if(!me)return;G.saving=true;const s=G.score,w=G.wave,di=t=>{const m=q('.ms');if(m&&G.st==='over')m.innerHTML=t};
 try{const j=await M.api({action:'score',token:M.NXG('TOK()'),score:s,wave:w});G.saving=false;
  if(j.ok){const A=M.NXG('ARC'),v=A.find(x=>x.p===me);if(!v)A.push({p:me,s:j.best,w,at:Date.now()});else if(j.best>v.s){v.s=j.best;v.w=w}const L=mejores(),i=L.findIndex(x=>x.p===me)+1;di(j.nuevo&&s>0?`<u>Nuevo récord.</u> Eres el ${i}.º de la liga.`:`Tu récord sigue siendo ${num(j.best)}.`);q('.tb').innerHTML=tabla()}
  else di(j.error==='sesion'?'Tu sesión caducó: no se guardó.':'No se pudo guardar.')}catch(e){G.saving=false;di('No se pudo guardar. Revisa tu conexión.')}}

const CSS=`#nxst{position:fixed;inset:0;z-index:2147482800;background:#0b0d10;color:#eef0ec;font:17px/1.4 'Fira Sans',sans-serif;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:36px;height:100vh;height:100dvh;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
#nxst .cv{position:relative;height:100vh;height:100dvh;aspect-ratio:2/3;border:solid #343c43;border-width:0 1px}#nxst canvas{display:block;width:100%;height:100%;image-rendering:pixelated}
#nxst .iz,#nxst .de{align-self:center;width:100%;max-width:300px}#nxst .iz{justify-self:end}
#nxst .bx{--e:#6b757d;padding:16px 18px;background:linear-gradient(var(--e),var(--e)) 0 0/14px 2px,linear-gradient(var(--e),var(--e)) 0 0/2px 14px,linear-gradient(var(--e),var(--e)) 100% 0/14px 2px,linear-gradient(var(--e),var(--e)) 100% 0/2px 14px,linear-gradient(var(--e),var(--e)) 0 100%/14px 2px,linear-gradient(var(--e),var(--e)) 0 100%/2px 14px,linear-gradient(var(--e),var(--e)) 100% 100%/14px 2px,linear-gradient(var(--e),var(--e)) 100% 100%/2px 14px,#14191d;background-repeat:no-repeat}
#nxst .bx>div+div{margin-top:16px}#nxst .bx label{display:block;color:#a3adb5;font-size:15px}#nxst .sc{font:700 40px/1.1 'Space Mono',monospace;letter-spacing:-.06em;color:#ffc266}#nxst .ol{font:700 28px/1.1 'Space Mono',monospace}#nxst .vi{display:flex;gap:12px;padding:7px 4px}#nxst .vi i{width:14px;height:14px;transform:rotate(45deg);background:#ffc266}#nxst .vi i.n{background:none;box-shadow:inset 0 0 0 2px #343c43}
#nxst h3{margin:0 0 10px;font:700 18px 'Space Mono',monospace;letter-spacing:-.05em}#nxst ol{margin:0;padding:0;list-style:none}#nxst li{display:grid;grid-template-columns:18px 34px minmax(0,1fr) auto;gap:10px;align-items:center;padding:5px 0;border-top:1px solid #343c43}#nxst li span{color:#a3adb5;font:700 14px 'Space Mono',monospace}#nxst li img{width:34px;height:34px;image-rendering:pixelated;background:#0b0d10}#nxst li b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nxst li em{font:700 15px 'Space Mono',monospace;letter-spacing:-.04em;font-style:normal}#nxst li.yo b,#nxst li.yo em{color:#ffc266}#nxst .de p{margin:0;color:#a3adb5}
#nxst .pan{position:absolute;inset:0;display:grid;place-items:center;padding:20px;pointer-events:none}#nxst .tt{pointer-events:auto;text-align:center;max-width:24em}#nxst .tt small{font-size:17px;color:#cfd6da}#nxst h1{margin:6px 0 14px;font:700 clamp(46px,10.5vh,88px)/.88 'Space Mono',monospace;letter-spacing:-.09em;text-transform:uppercase}#nxst h1 b{display:block;color:#ffc266}#nxst h1.fin{color:#ffc266}#nxst .tt p{margin:0 0 22px;color:#cfd6da}#nxst u{color:#ffc266;text-decoration:none;font-weight:500}#nxst .tt .ay{margin:22px 0 0;font-size:15px;color:#a3adb5}#nxst kbd{display:inline-block;margin-right:5px;padding:1px 8px;border:1px solid #565f67;font:700 14px 'Space Mono',monospace;color:#eef0ec}#nxst .ay{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px}#nxst .ay span{white-space:nowrap}
#nxst .go{min-width:190px;padding:15px 30px;border:0;background:#ffc266;color:#1a1306;font:800 18px 'Fira Sans',sans-serif;cursor:pointer}#nxst button:focus-visible{outline:3px solid #73dbe4;outline-offset:3px}
#nxst .bt{position:absolute;top:16px;right:16px;display:flex;gap:8px;z-index:2}#nxst .bt button{width:46px;height:46px;display:grid;place-items:center;border:1px solid #565f67;background:#0b0d10;color:#eef0ec;cursor:pointer;font-size:26px;line-height:1}#nxst .bt button:hover{border-color:#eef0ec}
@media(max-width:900px),(max-aspect-ratio:11/10){#nxst{grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr);gap:0;justify-items:center}#nxst .iz{justify-self:stretch;max-width:none;padding:10px 118px 10px 14px;min-height:66px;box-sizing:border-box}#nxst .iz .bx{padding:0;background:none;display:flex;gap:18px;align-items:end}#nxst .bx>div+div{margin:0}#nxst .bx label{font-size:13px}#nxst .sc{font-size:24px;min-width:4.2em}#nxst .ol{font-size:24px}#nxst .vi{gap:9px;padding:6px 2px}#nxst .vi i{width:11px;height:11px}#nxst .bt{top:10px;right:10px}
 #nxst .cv{height:auto;width:min(100vw,calc((100dvh - 66px)*.6667));border-width:1px 0}#nxst .de{align-self:start;max-width:none;padding:0 16px;box-sizing:border-box;position:absolute;left:0;right:0;bottom:max(12px,env(safe-area-inset-bottom));z-index:1}#nxst .de .bx{background:none;padding:0}#nxst li:nth-child(n+4){display:none}#nxst.jug .de{display:none}#nxst .pan{place-items:start center;padding-top:9vh}#nxst h1{font-size:clamp(46px,16vw,76px)}}`;
const cerrar=()=>{musStop();G.on=false;cancelAnimationFrame(G.raf);['keydown','keyup'].forEach(k=>removeEventListener(k,tec,true));el.remove();el=null;try{G.ac&&G.ac.close()}catch(e){}G.ac=null;if(G.fin)G.fin()};
const pausa=()=>{if(G.st==='play')G.st='pause';else if(G.st==='pause')G.st='play'};
const tec=e=>{if(!G.on)return;e.stopImmediatePropagation();const k=e.key.toLowerCase();if(e.type==='keyup'){G.keys[k]=0;return}
 const b=document.activeElement,otro=b&&b.closest&&b.closest('#nxst .bt');
 if(['arrowleft','arrowright','arrowup','arrowdown',' '].includes(k)&&!(otro&&k===' '))e.preventDefault();G.keys[k]=1;
 if(k==='escape'){e.preventDefault();if(G.st==='play'||G.st==='pause')pausa();else cerrar()}else if(k==='p')pausa();
 else if((k==='enter'||k===' ')&&!otro&&!e.repeat&&(G.st==='title'||G.st==='over')&&!G.saving){e.preventDefault();arcStart()}};
function arcLoop(now){if(!G.on)return;G.acc+=Math.min(100,now-G.last);G.last=now;while(G.acc>=16.67){arcStep();G.acc-=16.67}arcDraw();G.raf=requestAnimationFrame(arcLoop)}
// motor = ventana del motor (datos, sesión y servidor) · fin = al salir
window.NXSTRIKE=(motor,fin)=>{if(G.on||!motor)return;M=motor;Object.assign(G,{on:true,fin,keys:{},st:'title',on2:[],en:[],fx:[],pb:[],eb:[],lives:3,wave:0,score:0,saving:false,touch:0,tx:null,t:0});H0='';
 // encontrarlo ya cuenta (para el logro secreto), aunque no se juegue
 const me=yo(),A=M.NXG('ARC');if(me&&A&&!A.some(x=>x.p===me)){A.push({p:me,s:0,w:0,at:Date.now()});M.api({action:'score',token:M.NXG('TOK()'),score:0,wave:0}).catch(()=>{})}
 try{G.mute=!!localStorage.getItem('nx_arc_mute')}catch(e){}
 el=document.createElement('div');el.id='nxst';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Nexus Strike');
 el.innerHTML=`<style>${CSS}</style><div class="iz"><div class="bx"><div><label>Puntuación</label><div class="sc">0</div></div><div><label>Oleada</label><div class="ol">—</div></div><div><label>Vidas</label><div class="vi"></div></div></div></div><div class="cv"><canvas width="480" height="720"></canvas><div class="pan"></div></div><div class="de"><div class="bx"><h3>Mejores pilotos</h3><ol class="tb"></ol></div></div><div class="bt"><button data-m aria-label="Sonido"></button><button data-x aria-label="Salir">×</button></div>`;
 document.body.appendChild(el);const ic=()=>{q('[data-m]').innerHTML=NXIC(G.mute?'mudo':'sonido',20)};ic();
 q('[data-x]').onclick=cerrar;q('[data-m]').onclick=e=>{G.mute=!G.mute;ic();e.currentTarget.blur();if(G.mute)musStop();else musStart();try{localStorage.setItem('nx_arc_mute',G.mute?'1':'')}catch(x){}};
 G.cv=q('canvas');G.g=G.cv.getContext('2d');G.stars=Array.from({length:90},()=>({x:Math.random()*480,y:Math.random()*720,v:.4+Math.random()*2.2}));
 const tp=e=>{const r=G.cv.getBoundingClientRect();return(e.clientX-r.left)/r.width*480};
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(G.st==='pause'&&e.pointerType!=='mouse'){G.st='play';return}if(G.st!=='play')return;if(e.pointerType==='mouse')G.mouse=1;else{G.touch=1;G.tx=tp(e)}});
 el.addEventListener('pointermove',e=>{if(G.touch&&e.pointerType!=='mouse')G.tx=tp(e)});['pointerup','pointercancel'].forEach(k=>el.addEventListener(k,()=>{G.mouse=0;G.touch=0;G.tx=null}));
 el.addEventListener('contextmenu',e=>e.preventDefault());
 ['keydown','keyup'].forEach(k=>addEventListener(k,tec,true));window.focus();arcUI();G.last=performance.now();G.acc=0;G.raf=requestAnimationFrame(arcLoop);musStart()};
document.addEventListener('visibilitychange',()=>{if(G.on&&document.hidden&&G.st==='play')G.st='pause'});
addEventListener('blur',()=>{if(G.on)G.keys={}});
})();
