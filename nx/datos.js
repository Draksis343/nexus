// NEXUS ARENA · puente entre las pantallas nuevas y la lógica real del sitio.
// Carga nx/motor.html (el sitio original, invisible) en un iframe y expone:
//  NXD ............ promesa con los datos ya calculados (primera carga)
//  NXON(fn) ....... ejecuta fn(X) ahora y cada vez que los datos cambian
//  NXACT(a,datos) . ejecuta una acción real del sitio (como si se pulsara su botón)
//  NXAPI(obj) ..... llama al servidor de cuentas con tu sesión
//  NXTOAST(texto) . aviso flotante
(function(){
 const CS=document.currentScript;
 const PALS=['#73dbe4','#ffc266','#3ddc84','#5aa9ff','#ff7772','#ff8a3d','#ff6bc6','#b57bff','#4fd6b8','#d9b95b'];
 const RARC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Legendaria':'#d9b95b','Nexus':'#d9b95b','Reliquia':'#ff5c8a','Anomalía':'#ff5c8a','Atemporal':'#4fd6b8','Mítica':'#ff6b4a'};
 const strip=h=>{const d=document.createElement('div');d.innerHTML=String(h||'').replace(/<(br|\/p|\/li|\/div|\/h\d)[^>]*>/gi,' $&');return(d.textContent||'').replace(/\s+/g,' ').trim()};
 const url=u=>!u?'':/^(data:|https?:|blob:)/.test(u)?u:String(u).replace(/^\.?\//,'');
 const here=location.pathname.split('/').pop()||'index.html',LOGIN=here==='login.html',ADMP=here==='admin.html';
 const tok=()=>{try{return localStorage.getItem('nx_tok')||''}catch(e){return''}};
 // sin sesión no se ve nada: directo a iniciar sesión
 if(!LOGIN&&!ADMP&&!tok()){window.NXD=new Promise(()=>{});window.NXON=()=>{};window.NXACT=()=>{};window.NXAV=()=>{};location.replace('login.html?next='+encodeURIComponent(here+location.search));return}
 let FR=null,W=null,X=null;const FNS=[];
 const wait=new Promise(res=>{
  const f=document.createElement('iframe');FR=f;const VV=((CS&&CS.src)||'').split('v=')[1]||String(Date.now());f.src='nx/motor.html?v='+VV;f.title='NEXUS';f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.allowTransparency=true;
  f.style.cssText='position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none;background:transparent;color-scheme:normal';
  const to=setTimeout(()=>res(null),25000);
  f.onload=()=>{const Wn=f.contentWindow;let n=0;const t=setInterval(()=>{if(Wn.NXREADY){clearInterval(t);Wn.NXREADY.then(()=>{clearTimeout(to);
   const G=new Proxy({},{get:(_,k)=>k==='win'?Wn:typeof k==='string'?Wn.NXG(k):undefined});res(G.D&&G.D.players?G:null)},()=>res(null))}else if(++n>200){clearInterval(t);res(null)}},50)};
  const add=()=>(document.body||document.documentElement).appendChild(f);if(document.body)add();else addEventListener('DOMContentLoaded',add)});
 const unload=ok=>{const l=document.getElementById('nxload');if(!l)return;if(ok){setTimeout(()=>{l.style.opacity='0';setTimeout(()=>l.remove(),400)},120)}else{const t=document.getElementById('nxlt');if(t)t.innerHTML='No se pudo conectar con el Nexus.<br>Revisa tu conexión.<br><button onclick="location.reload()">Reintentar</button>'}};
 window.NXD=wait.then(G=>{if(!G){unload(false);return null}W=G;
  const U=G.U;if(!LOGIN&&!ADMP){if(!U){location.replace('login.html?next='+encodeURIComponent(here+location.search));return null}if(!G.myP()){location.replace('login.html?pend=1');return null}}
  try{X=build(G)}catch(e){console.warn('NXD',e);X=null}unload(!!X);return X});
 function build(W){const D=W.D,now=Date.now();
  const R=(()=>{try{return W.ranking()}catch(e){return D.players.map(p=>({p,s:W.stats(p),g:0}))}})();
  const players=R.map((x,i)=>{const p=x.p,s=x.s;let svg='',col=PALS[i%PALS.length];
   try{svg=W.RB.svg(W.avSt(p),{thumb:true});const m=svg.match(/data-c="(#[0-9a-fA-F]{3,8})"/);if(m)col=m[1]}catch(e){}
   const photo=p.img&&/^data:image\//.test(p.img)?p.img:'';
   let bal=0;try{bal=W.rqBal(p)}catch(e){bal=+s.rp||0}
   return{id:p.id,name:p.name,bal,pos:i+1,title:p.title&&p.title.name||'',titleRar:p.title&&p.title.rar||'',titleCol:RARC[p.title&&p.title.rar]||'#a3adb5',
    rank:s.rank||'Recluta',pl:+s.pl||0,plAll:+s.plAll||0,xp:+s.xp||0,medals:+s.medals||0,ach:+x.g||0,rp:+s.rp||0,lvl:+s.lvl||0,prest:+s.prest||0,
    streak:+s.streak||0,next:s.next,from:s.from,max:s.max,n:s.n||{},sync:+(s.sync&&s.sync.length||s.sync)||0,paused:!!p.paused,color:col,svg,photo,raw:p,s}});
  const byId=Object.fromEntries(players.map(p=>[p.id,p]));
  const pname=id=>(byId[id]||{}).name||'—';
  const left=D.sEnd?Math.max(0,Math.ceil((D.sEnd-now)/864e5)):null;
  const season={name:D.season||'',start:D.sStart,end:D.sEnd,left,logo:url(D.slogo),slogan:D.slogan||'',rounds:D.rounds||{total:0,cur:0}};
  let mp=null;try{mp=W.myP()}catch(e){}
  return{W,D,players,byId,pname,season,url,strip,RARC,U:W.U,me:mp&&byId[mp.id]||null}}
 // ---- refresco: después de una acción tuya que cambia algo, la pantalla se recarga en el mismo lugar ----
 let OV=false,PT=null,ACT=0,DIRTY=0;
 const keepSave=()=>{try{const o={p:here,y:scrollY,s:{}};document.querySelectorAll('[id]').forEach(e=>{if(e.scrollTop>0)o.s[e.id]=e.scrollTop});if(window.NXKEEP&&NXKEEP.get)o.k=NXKEEP.get();sessionStorage.setItem('nx_keep',JSON.stringify(o))}catch(e){}};
 const keepLoad=()=>{try{const o=JSON.parse(sessionStorage.getItem('nx_keep')||'null');sessionStorage.removeItem('nx_keep');if(!o||o.p!==here)return;if(o.k&&window.NXKEEP&&NXKEEP.set)NXKEEP.set(o.k);requestAnimationFrame(()=>{scrollTo(0,o.y||0);Object.entries(o.s||{}).forEach(([i,v])=>{const e=document.getElementById(i);if(e)e.scrollTop=v})})}catch(e){}};
 const busy=()=>{try{return W&&((+W.PEND||0)>0||!!W._sp)}catch(e){return false}};
 function refresh(){if(!DIRTY)return;if(OV||busy()){clearTimeout(PT);PT=setTimeout(refresh,600);return}keepSave();location.reload()}
 window.NXPING=()=>{if(window.NXONPING){clearTimeout(PT);PT=setTimeout(()=>{if(!OV)NXONPING()},250);return}if(!OV&&Date.now()-ACT>45000)return;DIRTY=1;clearTimeout(PT);PT=setTimeout(refresh,900)};
 window.NXON=fn=>{NXD.then(x=>{if(x)try{fn(x)}catch(e){console.warn('NXON',e)}})};
 window.NXREFRESH=()=>{keepSave();location.reload()};
 NXD.then(x=>{if(x)setTimeout(keepLoad,60)});
 // ---- acciones reales ----
 window.NXACT=(a,data,html)=>{ACT=Date.now();if(!W){NXTOAST('Un momento, cargando…');return}try{W.win.NXRUN(a,data||{},html)}catch(e){NXTOAST('No se pudo completar la acción.')}};
 window.NXCALL=(fn,...a)=>{ACT=Date.now();if(!W)return;try{return W[fn](...a)}catch(e){console.warn(e);NXTOAST('No se pudo completar la acción.')}};
 window.NXAPI=async obj=>{if(!W)await NXD;if(!W)return{ok:false,error:'Sin conexión con NEXUS.'};return W.api(Object.assign({token:tok()},obj))};
 window.NXOVL=on=>{OV=on;if(!FR)return;FR.style.cssText=on?'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;opacity:1;pointer-events:auto;background:transparent':'position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none;background:transparent';
  if(on)FR.removeAttribute('aria-hidden');else{FR.setAttribute('aria-hidden','true');clearTimeout(PT);PT=setTimeout(()=>{if(window.NXONPING)NXONPING();else refresh()},window.NXONPING?150:500)}};
 // ---- fragmentos de la interfaz original dentro de las pantallas nuevas (.nxeng): sus botones ejecutan la acción real ----
 const ES=document.createElement('style');ES.textContent=`.nxeng{font:500 13px/1.5 'Fira Sans',sans-serif;color:#cfd6da}.nxeng p{margin:6px 0}.nxeng a{color:#73dbe4}
 .nxeng .btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #ffc266;background:#ffc266;color:#1a1306;cursor:pointer;font:800 11px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:9px 14px;margin:4px 6px 4px 0}
 .nxeng .btn.secondary,.nxeng .btn.ghost{background:transparent;color:#eef0ec;border-color:#343c43}.nxeng .btn:hover{filter:brightness(1.12)}.nxeng .btn.small{padding:7px 11px;font-size:10px}
 .nxeng .field,.nxeng input,.nxeng select,.nxeng textarea{width:100%;box-sizing:border-box;background:#0b0d10;border:1px solid #343c43;color:#eef0ec;padding:9px 10px;font:500 13px 'Fira Sans',sans-serif;margin:3px 0}
 .nxeng .badge{display:inline-block;padding:3px 8px;border:1px solid #343c43;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase}.nxeng .badge.cyan{color:#73dbe4;border-color:#73dbe466}.nxeng .badge.amber{color:#ffc266;border-color:#ffc26666}.nxeng .badge.red{color:#ff7772;border-color:#ff777266}
 .nxeng .subtle,.nxeng .muted{color:#a3adb5}.nxeng .mono{font-family:'Space Mono',monospace}.nxeng .evp{display:flex;gap:8px;align-items:center}.nxeng .stack{display:grid;gap:8px}.nxeng .red{color:#ff7772}.nxeng .cyan{color:#73dbe4}`;
 (document.head||document.documentElement).appendChild(ES);
 document.addEventListener('click',e=>{const b=e.target.closest('.nxeng [data-a]');if(!b)return;e.preventDefault();e.stopPropagation();
  const box=b.closest('.nxeng');let h='';box.querySelectorAll('input,select,textarea').forEach(i=>{const c=i.cloneNode(false);c.setAttribute('value',i.value);if(i.tagName==='SELECT'){h+=`<input ${i.id?`id="${i.id}"`:''} class="${i.className}" ${Object.entries(i.dataset).map(([k,v])=>`data-${k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${v}"`).join(' ')} value="${String(i.value).replace(/"/g,'&quot;')}">`}else if(i.tagName==='TEXTAREA'){h+=`<textarea ${i.id?`id="${i.id}"`:''} class="${i.className}">${i.value.replace(/</g,'&lt;')}</textarea>`}else h+=c.outerHTML});
  NXACT(b.dataset.a,{...b.dataset},h)},true);
 // ---- vista real de una recompensa/cosmético (misma que el sitio original; necesita nx/cos.css) ----
 window.NXRW=r=>{if(!r||!W)return'';const E=t=>String(t??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));try{
  if(r.type==='reliquias')return'<div class="nxrq" style="font-size:54px;display:grid;place-items:center">💎</div>';
  if(r.type==='titulo')return`<div class="nxcos"><span style="font:800 12px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border:1px solid #ffc266;color:#ffc266;text-align:center">${E(r.name||'Título')}</span></div>`;
  if(r.type==='avatar'){const[k,i]=String(r.v||'').split(':');if(k&&X&&X.me){const a={...W.avSt(X.me.raw),[k]:+i};return`<div style="width:78%;aspect-ratio:1;margin:auto;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:#0b0d10;overflow:hidden">${W.RB.svg(a,{thumb:true})}</div>`}return''}
  if(['marco','borde','color','fondo','emblema'].includes(r.type))return`<div class="nxcos">${W.rwThumb(r.type,r.v,{a:r.a,e:r.v,c:r.c})}</div>`;
  return''}catch(e){return''}};
 // ---- música del sitio (general, por sección o del evento) con botón de bocina ----
 const SECK={'desafios.html':'desafios','retos.html':'retos','rankings.html':'rankings','pase.html':'pase','tienda.html':'tienda','players.html':'jugadores','linea-tiempo.html':'tiempo','eventos.html':'evento'};
 function music(){if(!W||ADMP)return;const D=W.D;let m=null;try{if(here==='eventos.html'){const e=(D.events||[]).find(x=>+x.start<=Date.now()&&(!+x.end||+x.end>Date.now()));if(e&&e.music&&e.music.src)m=e.music}}catch(e){}
  if(!m){const k=SECK[here];if(k&&D.secMusic&&D.secMusic[k]&&D.secMusic[k].src)m=D.secMusic[k]}if(!m&&D.music&&D.music.src)m=D.music;if(!m)return;
  const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
  let muted=ls('nx_mute','0')==='1',vol=Math.max(0,Math.min(1,+ls('nx_vol','0.5')));
  const a=new Audio(url(m.src));a.loop=true;a.volume=vol;a.muted=muted;
  try{const st=JSON.parse(sessionStorage.getItem('nx_mpos')||'null');if(st&&st.s===m.src)a.currentTime=st.t||0}catch(e){}
  addEventListener('pagehide',()=>{try{sessionStorage.setItem('nx_mpos',JSON.stringify({s:m.src,t:a.currentTime}))}catch(e){}});
  const go=()=>{if(!muted)a.play().catch(()=>{})};go();['pointerdown','keydown'].forEach(ev=>addEventListener(ev,go,{once:true}));
  const b=document.createElement('div');b.id='nxsnd';b.innerHTML=`<button title="Música: ${String(m.name||'').replace(/\.[a-z0-9]+$/i,'').replace(/"/g,'')}" aria-label="Música"></button><input type="range" min="0" max="100" aria-label="Volumen">`;
  const st=document.createElement('style');st.textContent="#nxsnd{position:fixed;right:18px;bottom:18px;z-index:2147480000;display:flex;align-items:center;gap:8px;flex-direction:row-reverse}#nxsnd button{width:42px;height:42px;border:1px solid #343c43;background:#0b0d10dd;color:#ffc266;font-size:18px;cursor:pointer;display:grid;place-items:center;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}#nxsnd button:hover{border-color:#ffc266}#nxsnd input{width:0;opacity:0;transition:.25s;accent-color:#ffc266}#nxsnd:hover input,#nxsnd.op input{width:110px;opacity:1}@media(max-width:900px){#nxsnd{bottom:96px;right:12px}}";document.head.appendChild(st);document.body.appendChild(b);
  const bt=b.querySelector('button'),rg=b.querySelector('input');rg.value=Math.round(vol*100);
  const ui=()=>{bt.textContent=muted||vol===0?'🔇':'🔊'};ui();
  bt.onclick=e=>{e.stopPropagation();muted=!muted;a.muted=muted;try{localStorage.setItem('nx_mute',muted?'1':'0')}catch(x){}if(!muted)a.play().catch(()=>{});b.classList.add('op');clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove('op'),2500);ui()};
  rg.oninput=()=>{vol=rg.value/100;a.volume=vol;try{localStorage.setItem('nx_vol',vol)}catch(x){}if(vol>0&&muted){muted=false;a.muted=false;try{localStorage.setItem('nx_mute','0')}catch(x){}a.play().catch(()=>{})}ui()}}
 NXD.then(x=>{if(x)music()});
 // ---- acceso rápido a tus Holocartas por descifrar ----
 function holoBadge(){if(!X||!X.me||here==='holocartas.html')return;let n=0;try{n=W.sealedOf(X.me.raw).length}catch(e){}const old=document.getElementById('nxholo');if(old)old.remove();if(!n)return;
  const t=document.querySelector('.top');if(!t)return;const b=document.createElement('a');b.id='nxholo';b.href='holocartas.html';b.title='Holocartas por descifrar';b.innerHTML=`🎴<b>${n}</b>`;
  b.style.cssText="display:inline-flex;align-items:center;gap:6px;margin-right:8px;padding:0 12px;height:44px;border:1px solid #73dbe4;background:#0b0d10cc;color:#73dbe4;font:700 14px 'Space Mono',monospace;text-decoration:none;box-shadow:0 0 16px #73dbe444;animation:nxhb 2s ease-in-out infinite";
  if(!document.getElementById('nxhbk')){const k=document.createElement('style');k.id='nxhbk';k.textContent='@keyframes nxhb{50%{box-shadow:0 0 4px #73dbe422}}';document.head.appendChild(k)}
  t.insertBefore(b,t.firstChild)}
 NXD.then(()=>holoBadge());
 // ---- tema del sitio nuevo (lo elige el admin; se guarda en los datos como theme2) ----
 window.NXTHEMES={nexus:{n:'Nexus',a:'#ffc266',c:'#73dbe4',h:0,s:1,d:'El original: ámbar y cian.'},invierno:{n:'Invierno',a:'#bfe9ff',c:'#73dbe4',h:25,s:.9,d:'Hielo, azules fríos.'},infierno:{n:'Infierno',a:'#ff7a3a',c:'#ffc266',h:-160,s:1.2,d:'Brasas y fuego.'},navidad:{n:'Navidad',a:'#ff5a5a',c:'#4fd6b8',h:-170,s:1.05,d:'Rojo y verde festivo.'},neon:{n:'Neón',a:'#ff6bc6',c:'#73dbe4',h:110,s:1.25,d:'Rosa y morado arcade.'},esmeralda:{n:'Esmeralda',a:'#3ddc84',c:'#ffc266',h:-40,s:1,d:'Verde selva.'},halloween:{n:'Halloween',a:'#ff8a3d',c:'#b57bff',h:-130,s:1.1,d:'Calabaza y morado.'},sombra:{n:'Sombra',a:'#e6e6e6',c:'#a3adb5',h:0,s:0,d:'Blanco y negro elegante.'}};
 window.NXTHEME=t=>{t=t||{};const P=NXTHEMES[t.p]||NXTHEMES.nexus,a=t.a||P.a,c=t.c||P.c,r=document.documentElement;r.style.setProperty('--amber',a);r.style.setProperty('--cyan',c);
  let st=document.getElementById('nxth');if(!st){st=document.createElement('style');st.id='nxth';document.head.appendChild(st)}st.textContent=`.scene{filter:hue-rotate(${P.h}deg) saturate(${P.s})}`};
 try{const c=JSON.parse(localStorage.getItem('nx_th2')||'null');if(c)NXTHEME(c)}catch(e){}
 NXD.then(x=>{if(!x)return;const t=x.D.theme2||null;NXTHEME(t);try{localStorage.setItem('nx_th2',JSON.stringify(t||{}))}catch(e){}});
 // ---- avisos ----
 window.NXTOAST=t=>{let e=document.getElementById('nxtoast');if(!e){e=document.createElement('div');e.id='nxtoast';e.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);z-index:2147483600;max-width:min(560px,92vw);padding:12px 18px;border:1px solid #ffc266;background:#11161af7;color:#eef0ec;font:600 13px/1.45 'Fira Sans',sans-serif;box-shadow:0 12px 40px #000c;opacity:0;transition:.3s;pointer-events:none;text-align:center";document.body.appendChild(e)}
  e.textContent=t;e.style.opacity='1';e.style.transform='translate(-50%,0)';clearTimeout(e._t);e._t=setTimeout(()=>{e.style.opacity='0';e.style.transform='translate(-50%,20px)'},Math.min(9000,2600+t.length*35))};
 // coloca el avatar real dentro de un rombo/círculo
 window.NXAV=(el,svg,shape)=>{if(!el||!svg)return;const cp=shape==='circ'?'circle(48% at 50% 50%)':shape==='sq'?'none':'polygon(50% 4%,96% 50%,50% 96%,4% 50%)';el.querySelectorAll('.nxav').forEach(x=>x.remove());const sp=document.createElement('span');sp.className='nxav';sp.style.cssText=`position:absolute;inset:${shape==='sq'?0:'7%'};clip-path:${cp};display:block;z-index:1;pointer-events:none`;sp.innerHTML=svg;const v=sp.querySelector('svg');if(v){v.style.cssText='width:100%;height:100%;display:block'}el.appendChild(sp);el.querySelectorAll(':scope>span:not(.nxav)').forEach(x=>x.style.visibility='hidden')};
 // tarjeta del jugador (arriba a la derecha) en todas las pantallas
 function chip(){if(!X||!X.me)return;const me=X.me;let fb='';try{const u=X.W.pfondo(me.raw);if(u)fb=url(u)}catch(e){}
  document.querySelectorAll('.top .chip').forEach(c=>{const b=c.querySelector('b'),sm=c.querySelector('small'),av=c.querySelector('.av');const E=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
   if(b)b.innerHTML=`${E(me.name)} <i>#${me.pos}</i>`;
   if(sm&&sm.querySelector('#reln')){sm.querySelector('#reln').textContent=me.bal;if(sm.firstChild&&sm.firstChild.nodeType===3)sm.firstChild.textContent=me.rank+' · '}else if(sm)sm.innerHTML=`${me.rank} · <em>💎 ${me.bal}</em>`;
   if(av&&me.svg){av.style.position='relative';av.style.overflow='hidden';av.style.color='transparent';NXAV(av,me.svg,'sq')}
   if(fb)c.style.background=`linear-gradient(90deg,#0b0d10e6,#0b0d1077),url('${fb}') center/cover`;c.style.cursor='pointer';c.title='Ir a mi perfil';c.onclick=()=>location.href='players.html?p=me'})}
 NXD.then(()=>chip());
 // botón de ajustes ⚙: cuenta, avisos y salir
 function gear(b){let m=document.getElementById('nxgear');if(m){m.remove();return}m=document.createElement('div');m.id='nxgear';const r=b.getBoundingClientRect();
  m.style.cssText=`position:fixed;top:${r.bottom+8}px;right:${Math.max(8,innerWidth-r.right)}px;z-index:2147482000;min-width:230px;background:#0b0d10f7;border:1px solid #343c43;box-shadow:0 20px 50px #000c;padding:6px;font:600 13px 'Fira Sans',sans-serif`;
  let adm=false;try{adm=!!localStorage.getItem('nx_admin')}catch(e){}const L=[['👤','Datos de mi cuenta','acc'],['🤖','Editar mi avatar','av'],...(adm?[['⚙','Panel de admin','adm']]:[]),['🛟','Sitio clásico','cl'],['🚪','Cerrar sesión','out']];
  m.innerHTML=L.map(([i,t,k])=>`<button data-g="${k}" style="display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;color:#eef0ec;cursor:pointer;padding:10px;text-align:left;font:inherit">${i} ${t}</button>`).join('');
  m.onclick=async e=>{const k=(e.target.closest('[data-g]')||{}).dataset;if(!k||!k.g)return;m.remove();
   if(k.g==='acc')NXACT('accedit');if(k.g==='av')NXACT('rbedit');if(k.g==='cl')location.href='clasico/';if(k.g==='adm')location.href='admin.html';
   if(k.g==='out'){if(!confirm('¿Cerrar sesión?'))return;const t=tok();try{localStorage.removeItem('nx_tok')}catch(x){}try{if(t)await NXAPI({action:'logout',token:t})}catch(x){}location.href='login.html'}};
  document.body.appendChild(m)}
 document.addEventListener('click',e=>{const g=document.getElementById('nxgear');if(g&&!e.target.closest('#nxgear,.top .icon'))g.remove();const b=e.target.closest('.top .icon');if(!b||LOGIN||ADMP)return;e.preventDefault();e.stopPropagation();gear(b)},true);
})();
