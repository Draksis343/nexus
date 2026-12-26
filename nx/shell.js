// Prueba del servidor nuevo (Supabase): ?api=supabase lo activa solo en este navegador, ?api=gas regresa al de siempre
(()=>{try{const q=new URLSearchParams(location.search).get('api');if(q==='supabase'){localStorage.setItem('nx_api','https://gffqkagllqzlzdyiroxa.supabase.co/functions/v1/api');localStorage.removeItem('nx_tok')}else if(q==='gas'){localStorage.removeItem('nx_api');localStorage.removeItem('nx_tok')}}catch(e){}})();
// App de escritorio (Tauri): los enlaces a otros sitios se abren en el navegador, no dentro de la app
const NXAPP=!!(window.__TAURI__||/[?&]app=1\b/.test(location.search));window.NXAPP=NXAPP;
function nxExterno(doc){if(!NXAPP||!doc||doc.__nxext)return;doc.__nxext=1;doc.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,doc.baseURI)}catch(x){return}
 if(u.origin!==location.origin||a.target==='_blank'){const op=window.__TAURI__&&window.__TAURI__.opener;if(op&&/^https?:/.test(u.protocol)){e.preventDefault();op.openUrl(u.href)}}},true)}
nxExterno(document);
// avisos de Windows (solo en la app)
if(window.__TAURI__){const s=document.createElement('script');s.src='nx/avisos-app.js?v='+(((document.currentScript||{}).src||'').split('v=')[1]||Date.now());document.head.appendChild(s)}
// NEXUS ARENA · contenedor del sitio.
// Mantiene vivos el motor (datos y lógica) y la música mientras navegas: cada sección se abre dentro de #pg.
(function(){
 const CS=document.currentScript,V=((CS&&CS.src)||'').split('v=')[1]||String(Date.now());
 // ---- enlaces viejos ----
 const q=location.search,h0=decodeURIComponent((location.hash||'').replace(/^#\/?/,''));
 if(/[?&]obs=/.test(q)){const p=new URLSearchParams(q);location.replace('obs.html?t='+encodeURIComponent(p.get('obs'))+'&v='+encodeURIComponent(p.get('v')||'llave'));return}
 const LEG={desafios:'desafios.html',retos:'retos.html',rankings:'rankings.html',cuenta:'players.html?p=me',pase:'pase.html',tienda:'tienda.html',torneos:'torneos.html',videos:'videos.html',evento:'eventos.html',tiempo:'linea-tiempo.html',guia:'guia.html',recomendaciones:'recomendaciones.html',muro:'muro.html',logros:'desafios.html',panel:'admin.html',registro:'admin.html',accs:'admin.html',historial:'admin.html'};
 // celular: versión tipo red social (muro, videos, ranking y perfil); lo pesado queda para PC
 const MOB=matchMedia('(max-width:900px)').matches,MOK=['muro.html','videos.html','rankings.html','players.html','login.html','retos.html','goty.html','quiniela.html','obs.html'];
 const route=()=>{const h=decodeURIComponent((location.hash||'').replace(/^#\/?/,''));if(!h)return MOB?'muro.html':'inicio.html';if(/^[a-z0-9-]+\.html/i.test(h))return h;const[k,id]=h.split('/');if(k==='jugadores')return'players.html'+(id?'?p='+encodeURIComponent(id):'');return LEG[k]||'inicio.html'};
 const pg=document.getElementById('pg');
 // ---- motor (un solo motor para todo el sitio) ----
 const eng=document.createElement('iframe');eng.id='eng';eng.title='NEXUS';eng.setAttribute('aria-hidden','true');eng.tabIndex=-1;eng.src='nx/motor.html?v='+V;
 const HIDE='position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none;background:transparent',SHOW='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:50;opacity:1;pointer-events:auto;background:transparent';
 eng.style.cssText=HIDE;document.body.appendChild(eng);
 let G=null;const ready=new Promise(res=>{const to=setTimeout(()=>res(null),30000);eng.onload=()=>{const Wn=eng.contentWindow;let n=0;const t=setInterval(()=>{if(Wn.NXREADY){clearInterval(t);Wn.NXREADY.then(()=>{clearTimeout(to);
   G=new Proxy({},{get:(_,k)=>k==='win'?Wn:typeof k==='string'?Wn.NXG(k):undefined});res(G.D&&G.D.players?G:null)},()=>res(null))}else if(++n>400){clearInterval(t);res(null)}},40)}});
 const cw=()=>{try{return pg.contentWindow}catch(e){return null}};
 // ---- lo que el motor avisa ----
 window.NXDONE=()=>{try{ftData().catch(()=>{})}catch(e){}const w=cw();try{w&&w.NXREFRESH&&w.NXREFRESH()}catch(e){}};
 window.NXPING=()=>{const w=cw();try{w&&w.NXPING&&w.NXPING()}catch(e){}};
 window.NXOVL=on=>{eng.style.cssText=on?SHOW:HIDE;if(on)eng.removeAttribute('aria-hidden');else eng.setAttribute('aria-hidden','true');const w=cw();try{w&&w.NXOVL&&w.NXOVL(on)}catch(e){}};
 window.NXTOAST=t=>{let e=document.getElementById('nxtoast');if(!e){e=document.createElement('div');e.id='nxtoast';document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),Math.min(9000,2600+String(t).length*35))};
 // ---- música (sigue sonando al cambiar de sección) ----
 const SECK={'desafios.html':'desafios','retos.html':'retos','rankings.html':'rankings','pase.html':'pase','tienda.html':'tienda','players.html':'jugadores','linea-tiempo.html':'tiempo','eventos.html':'evento'};
 const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},lset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const M={a:null,src:'',muted:ls('nx_mute','0')==='1',vol:Math.max(0,Math.min(1,+ls('nx_vol','0.5'))),tv:1,cur:null,page:'',fadeT:null};
 const snd=document.getElementById('nxsnd'),sbt=snd.querySelector('button'),srg=snd.querySelector('input');srg.value=Math.round(M.vol*100);
 const ui=()=>{sbt.textContent=M.muted||M.vol===0?'🔇':'🔊';snd.hidden=!M.cur;sbt.title=M.cur?'Música: '+String(M.cur.name||'').replace(/\.[a-z0-9]+$/i,''):'Música'};
 const level=()=>M.vol*M.tv;
 const ALL=new Set();
 const fade=(a,to,ms,done)=>{const from=a.volume,t0=performance.now(),id=a._f=(a._f||0)+1;const st=()=>{if(a._f!==id)return;const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(st);else done&&done()};st()};
 function pick(page){if(!G)return null;const D=G.D;let m=null;try{if(page==='eventos.html'){const e=(D.events||[]).find(x=>+x.start<=Date.now()&&(!+x.end||+x.end>Date.now()));if(e&&e.music&&e.music.src)m=e.music}}catch(e){}
  if(!m){const k=SECK[page];if(k&&D.secMusic&&D.secMusic[k]&&D.secMusic[k].src)m=D.secMusic[k]}if(!m&&D.music&&D.music.src)m=D.music;return m}
 const kill=(x,ms)=>{ALL.delete(x);const stop=()=>{x._f=(x._f||0)+1;x.pause();x.removeAttribute('src');x.load()};if(ms){fade(x,0,ms);setTimeout(stop,ms+80)}else stop()};
 const resume=()=>{const a=M.a;if(!a||M.muted||!a.paused)return;a.play().then(()=>{if(M.a!==a)return a.pause();fade(a,level(),900)}).catch(()=>{})};
 ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,resume));
 function play(m){M.cur=m;ui();if(!m){ALL.forEach(x=>kill(x,500));M.a=null;M.src='';return}
  M.tv=Math.max(0,Math.min(1,m.vol==null?1:+m.vol));
  if(M.src===m.src&&M.a){M.a._f=(M.a._f||0)+1;M.a.volume=level();return}
  ALL.forEach(x=>kill(x,600));
  const a=new Audio(String(m.src).replace(/^\.?\//,''));a.loop=true;a.volume=0;a.muted=M.muted;M.a=a;M.src=m.src;ALL.add(a);
  resume()}
 sbt.onclick=e=>{e.stopPropagation();M.muted=!M.muted;lset('nx_mute',M.muted?'1':'0');ALL.forEach(x=>{x.muted=M.muted;if(M.muted)x.pause()});if(!M.muted&&M.a){M.a.volume=level();resume()}snd.classList.add('op');clearTimeout(snd._t);snd._t=setTimeout(()=>snd.classList.remove('op'),2500);ui()};
 srg.oninput=()=>{M.vol=srg.value/100;lset('nx_vol',M.vol);if(M.a)M.a.volume=level();if(M.vol>0&&M.muted){M.muted=false;lset('nx_mute','0');if(M.a){M.a.muted=false;resume()}}ui()};
 // ---- acceso a la línea de tiempo ----
 const tl=document.getElementById('nxtl');tl.onclick=()=>{pg.contentWindow.location.href='linea-tiempo.html'};
 addEventListener('keydown',e=>{if(e.key!=='Escape'||e.target.closest&&e.target.closest('input,textarea,select'))return;const w=cw();try{w&&w.NXESC&&w.NXESC()}catch(x){}});
 // ---- cada vez que cambia la sección ----
 pg.addEventListener('load',()=>{let w=null,path='';try{w=pg.contentWindow;path=w.location.pathname.split('/').pop()+w.location.search;nxExterno(w.document);if(!MOB&&eng.getAttribute('aria-hidden'))w.focus()}catch(e){}
  if(path){history.replaceState(null,'','#/'+path);try{document.title=w.document.title||'NEXUS ARENA'}catch(e){}}
  const pgn=path.split('?')[0];M.page=pgn;document.body.dataset.pg=pgn.replace('.html','');
  if(MOB&&pgn&&!MOK.includes(pgn)){try{pg.contentWindow.location.replace(pgn==='inicio.html'?'muro.html':'muro.html?pc='+encodeURIComponent(pgn))}catch(e){}return}
  if(MOB)mobPage(pgn,path);else ftPage(pgn,path);
  if(!['login.html','admin.html','forja.html','fondos.html','articulos.html'].includes(pgn))ready.then(()=>play(pick(pgn)));else if(pgn==='login.html')play(null);
  tl.hidden=pgn!=='inicio.html'});
 // ---- barra inferior de PC: accesos con teclas 1-7, misiones, evento, escuadrón y sonido ----
 const FT=[['inicio.html','Inicio'],['desafios.html','Desafíos'],['retos.html','Contratos'],['pase.html','Archivos'],['rankings.html','Rankings'],['players.html?p=me','Perfil'],['quiniela.html','Quinielas']],ft=document.getElementById('nxft'),fm=document.getElementById('ftmas');let FEV=null;
 const irA=u=>{try{const w=cw();if(w.location.pathname.split('/').pop()+w.location.search===u)return;SFX('open');w.location.href=u}catch(e){}};
 if(ft&&!MOB){ft.innerHTML=FT.map(([u,t],i)=>`<button data-u="${u}" title="${t} (tecla ${i+1})"><kbd>${i+1}</kbd>${t}${u==='retos.html'?'<span class="n" id="ftc"></span>':u==='quiniela.html'?'<span class="n a" id="ftqn"></span>':''}</button>`).join('')+`<span class="sp"></span><button data-u="desafios.html" data-x="dm" id="ftd" hidden title="Misiones diarias"></button><button data-u="eventos.html" data-x="ev" id="fte" hidden title="Ver el evento"></button><i class="ln"></i><button id="ftq" title="Escuadrón: quién juega qué (tecla Tab)"><i class="rb"></i>Escuadrón <em>0</em></button><button id="ftx" title="Más secciones" aria-haspopup="true">Más ▴</button>`;
  ft.appendChild(snd);fm.innerHTML=[['eventos.html','Eventos'],['linea-tiempo.html','Línea de tiempo'],['holocartas.html','Holocartas'],['videos.html','Videos'],['tienda.html','Tienda'],['guia.html','Guía'],['recomendaciones.html','Feedback']].map(([u,t])=>`<button data-u="${u}">${t}</button>`).join('');
  const cl=()=>fm.classList.remove('on');[ft,fm].forEach(n=>n.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;cl();irA(b.dataset.u)}));
  ft.querySelector('#ftx').onclick=e=>{e.stopPropagation();fm.classList.toggle('on')};document.addEventListener('click',e=>{if(!fm.contains(e.target))cl()});
  ft.querySelector('#ftq').onclick=()=>{cl();try{cw().NXSQ()}catch(e){}}}
 // teclas 1-6 (también desde la página): no actúan al escribir ni con una ventana abierta
 window.NXKEY=(e,ov)=>{if(MOB||e.ctrlKey||e.altKey||e.metaKey||!/^[1-7]$/.test(e.key)||!document.body.classList.contains('ft'))return;const t=e.target;if(ov||t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;irA(FT[e.key-1][0])};
 addEventListener('keydown',e=>NXKEY(e,!eng.getAttribute('aria-hidden')));
 async function ftData(){if(!ft||MOB)return;const g=await ready;if(!g||!document.body.classList.contains('ft'))return;const q=x=>{try{return g.win.NXG(x)}catch(e){return null}},$=i=>document.getElementById(i);
  const me=q('(myP()||{}).id'),D=g.D,now=Date.now();
  const c=(D.duels||[]).filter(d=>d.lb&&d.b===me&&d.status==='Pendiente').length;$('ftc').textContent=c||'';{const K=D.quin||{},n=K.on?(K.L||[]).filter(x=>x&&x.on&&(x.cats||[]).length&&(!x.cierre||+x.cierre>now)).length:0;$('ftqn').textContent=n||''}
  const dm=me&&q('(()=>{const C=dmCfg();if(!C||!C.on)return null;const x=dmDay(myP(),dayN(Date.now()));return x&&x.M.length?[x.done,x.M.length]:null})()'),b=$('ftd');b.hidden=!dm;if(dm){b.className=dm[0]>=dm[1]?'ok':'';b.innerHTML=`Misiones <em>${dm[0]}/${dm[1]}</em>`}
  FEV=(D.events||[]).filter(x=>+x.start<=now&&+x.end>now).sort((a,b)=>b.start-a.start)[0]||null;ftCd();
  const on=(q('RAP')||[]).filter(r=>r.n&&r.n.at&&now-r.n.at<15*6e4&&r.p!==me).length,s=$('ftq');s.querySelector('em').textContent=on;s.querySelector('i').className='rb'+(on?' on':'')}
 function ftCd(){const b=document.getElementById('fte');if(!b)return;const ms=FEV?+FEV.end-Date.now():0;b.hidden=!(ms>0);if(ms>0){const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;b.innerHTML='';b.append(String(FEV.title||'Evento').slice(0,22)+' ');const x=document.createElement('em');x.textContent=d?`${d}d ${h}h`:`${h}h ${m}m`;b.append(x)}}
 setInterval(()=>ftData().catch(()=>{}),60000);
 function ftPage(pgn,path){if(MOB)return;document.body.classList.toggle('ft',!['login.html','obs.html'].includes(pgn));ft.querySelectorAll('button[data-u]:not([data-x])').forEach(b=>b.classList.toggle('on',b.dataset.u===path||(b.dataset.u===pgn&&!b.dataset.u.includes('?'))));fm.classList.remove('on');ftData().catch(()=>{})}
 // ---- barra inferior del celular (red social) ----
 let mnav=null;
 function mobPage(pgn,path){
  try{const d=pg.contentDocument;if(d&&!d.getElementById('nxmobcss')){const st=d.createElement('style');st.id='nxmobcss';st.textContent='nav.dock,.dock,#nxmore,.more{display:none!important}body{padding-bottom:calc(78px + env(safe-area-inset-bottom))!important}';(d.head||d.documentElement).appendChild(st)}}catch(e){}
  if(!mnav){const st=document.createElement('style');st.textContent=`#nxmnav{position:fixed;left:0;right:0;bottom:0;z-index:45;display:grid;grid-template-columns:repeat(5,1fr);align-items:center;padding:8px 6px calc(8px + env(safe-area-inset-bottom));background:#0b0d10f2;border-top:1px solid #ffffff14;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
#nxmnav[hidden]{display:none}#nxmnav button{display:flex;flex-direction:column;align-items:center;gap:3px;border:0;background:none;color:#9aa5ad;font:700 10px 'Fira Sans',sans-serif;letter-spacing:.04em;cursor:pointer;padding:2px 0}
#nxmnav button i{font-style:normal;font-size:21px;line-height:1;filter:grayscale(1) brightness(1.4);opacity:.75}#nxmnav button.on{color:#eef0ec}#nxmnav button.on i{filter:none;opacity:1}
#nxmnav .pl i{width:48px;height:48px;margin-top:-24px;border-radius:15px;display:grid;place-items:center;background:#ffc266;color:#0b0d10;font:800 26px 'Fira Sans',sans-serif;filter:none;opacity:1;box-shadow:0 8px 20px #ffc26655,0 0 0 4px #0b0d10;transform:rotate(45deg)}#nxmnav .pl i b{transform:rotate(-45deg)}`;document.head.appendChild(st);
   mnav=document.createElement('nav');mnav.id='nxmnav';mnav.innerHTML='<button data-u="muro.html"><i>🏠</i>Muro</button><button data-u="videos.html"><i>🎬</i>Videos</button><button class="pl" data-u="+" aria-label="Publicar"><i><b>+</b></i></button><button data-u="retos.html"><i>📜</i>Contratos</button><button data-u="players.html?p=me"><i>👤</i>Perfil</button>';document.body.appendChild(mnav);
   mnav.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const u=b.dataset.u;SFX('open');let cur='';try{cur=pg.contentWindow.location.pathname.split('/').pop()}catch(x){}
    if(u==='+'){if(cur==='muro.html'){try{pg.contentWindow.NXNEW()}catch(x){}}else pg.contentWindow.location.href='muro.html?new=1';return}
    pg.contentWindow.location.href=u})}
  mnav.hidden=pgn==='login.html'||pgn==='obs.html';
  const meP=pgn==='players.html'&&/p=me/.test(path);mnav.querySelectorAll('[data-u]').forEach(b=>{const u=b.dataset.u;b.classList.toggle('on',u===pgn||(u==='players.html?p=me'&&meP))})}
 // ---- API para las secciones ----
 window.NXSHELL={ready,V,
  async resess(){const g=await ready;if(!g)return;try{await g.sessLoad();await g.syncAll();g.ovlApply()}catch(e){}},
  music:()=>{if(M.page)play(pick(M.page))},
  go:u=>{pg.contentWindow.location.href=u},
  sfx:k=>SFX(k)};
 // ---- sonidos de botones del sitio nuevo (D.sfx2; por defecto los dos sonidos nuevos) ----
 const SFX0={hover:'snd/nx-cursor.mp3',tick:'snd/nx-cursor.mp3',open:'snd/nx-clic.mp3',close:'',ok:'snd/nx-clic.mp3',back:''},SP={},SLT={};
 function SFX(k){try{if(!(k in SFX0))return;const now=Date.now();if(now-(SLT[k]||0)<(k==='hover'?70:40))return;SLT[k]=now;
  const w=eng.contentWindow;let src=SFX0[k],vol=.8;try{if(w&&w.NXG){if(!w.NXG('FXON()'))return;const c=w.NXG('(D.sfx2||{})')||{};if(c[k]!=null&&c[k]!=='')src=c[k]==='-'?'':c[k];if(c.vol!=null&&c.vol!=='')vol=Math.max(0,Math.min(1,+c.vol))}}catch(e){}
  if(!src)return;const a=(SP[src]=SP[src]||new Audio(src)).cloneNode();a.volume=vol;a.play().catch(()=>{})}catch(e){}}
 // atrás/adelante del navegador con #ruta
 addEventListener('hashchange',()=>{let cur='';try{const w=pg.contentWindow;cur=w.location.pathname.split('/').pop()+w.location.search}catch(e){}const r=route();if(r!==cur)pg.contentWindow.location.replace(r)});
 pg.src=route();
 if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
