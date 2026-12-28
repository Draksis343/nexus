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
 const MOB=matchMedia('(max-width:900px)').matches,MOK=['muro.html','videos.html','rankings.html','players.html','login.html','retos.html','goty.html','quiniela.html','holocartas.html','obs.html'];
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
 window.NXAVOPEN=o=>{const w=cw();try{w.NXAVED.open(o)}catch(e){}};
 window.NXPING=()=>{const w=cw();try{w&&w.NXPING&&w.NXPING()}catch(e){}};
 window.NXOVL=on=>{eng.style.cssText=on?SHOW:HIDE;if(on)eng.removeAttribute('aria-hidden');else eng.setAttribute('aria-hidden','true');const w=cw();try{w&&w.NXOVL&&w.NXOVL(on)}catch(e){}};
 window.NXTOAST=t=>{let e=document.getElementById('nxtoast');if(!e){e=document.createElement('div');e.id='nxtoast';document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),Math.min(9000,2600+String(t).length*35))};
 // ---- música (sigue sonando al cambiar de sección) ----
 const SECK={'desafios.html':'desafios','retos.html':'retos','rankings.html':'rankings','pase.html':'pase','tienda.html':'tienda','players.html':'jugadores','linea-tiempo.html':'tiempo','eventos.html':'evento'};
 const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},lset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const M={a:null,src:'',muted:ls('nx_mute','0')==='1',vol:Math.max(0,Math.min(1,+ls('nx_vol','0.5'))),tv:1,cur:null,page:'',fadeT:null};
 const snd=document.getElementById('nxsnd'),sbt=snd.querySelector('button'),srg=snd.querySelector('input');srg.value=Math.round(M.vol*100);
 const ui=()=>{sbt.innerHTML=NXIC(M.muted||M.vol===0?'mudo':'sonido',18);snd.hidden=!M.cur;sbt.title=M.cur?'Música: '+String(M.cur.name||'').replace(/\.[a-z0-9]+$/i,''):'Música'};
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
  if(!mnav){const st=document.createElement('style');st.textContent=`#nxmnav{position:fixed;left:0;right:0;bottom:0;z-index:45;display:grid;grid-template-columns:repeat(5,1fr);align-items:stretch;padding:0 4px env(safe-area-inset-bottom);background:#0b0d10;border-top:1px solid #343c43}
#nxmnav[hidden]{display:none}#nxmnav button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:66px;border:0;background:none;color:#a3adb5;font:500 13px/1 'Fira Sans',sans-serif;cursor:pointer;padding:0}#nxmnav svg{display:block}
#nxmnav button.on{color:#ffc266}#nxmnav button.on::before{content:'';position:absolute;top:-1px;left:22%;right:22%;height:3px;background:#ffc266}#nxmnav button:focus-visible{outline:2px solid #73dbe4;outline-offset:-3px}
#nxmnav .pl i{width:46px;height:46px;display:grid;place-items:center;background:#ffc266;color:#1a1306;transform:rotate(45deg);margin-top:-20px;outline:5px solid #0b0d10}#nxmnav .pl i svg{transform:rotate(-45deg)}`;document.head.appendChild(st);
   mnav=document.createElement('nav');mnav.id='nxmnav';mnav.innerHTML=[['muro.html','casa','Muro'],['videos.html','video','Videos'],['+'],['retos.html','contrato','Contratos'],['players.html?p=me','perfil','Perfil']].map(([u,k,n])=>k?`<button data-u="${u}">${NXIC(k,26)}${n}</button>`:`<button class="pl" data-u="+" aria-label="Crear" aria-haspopup="true"><i>${NXIC('mas',20)}</i></button>`).join('');document.body.appendChild(mnav);
   mnav.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const u=b.dataset.u;SFX('open');let cur='';try{cur=pg.contentWindow.location.pathname.split('/').pop()}catch(x){}
    if(u==='+'){mas();return}cierra();
    pg.contentWindow.location.href=u})}
  cierra();mnav.hidden=pgn==='login.html'||pgn==='obs.html';
  const meP=pgn==='players.html'&&/p=me/.test(path);mnav.querySelectorAll('[data-u]').forEach(b=>{const u=b.dataset.u;b.classList.toggle('on',u===pgn||(u==='players.html?p=me'&&meP))})}
 // botón +: qué quieres crear. Los admins ven además la ruleta, las quinielas y los desafíos
 let hoja=null;const cierra=()=>{if(hoja){hoja.remove();hoja=null}};
 const IC={post:'M4 5h16v11H9l-5 4z',cto:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',vid:'M4 5h16v14H4zM10 9l5 3-5 3z',qui:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10',rul:'M12 3a9 9 0 1 0 9 9M12 3l4 0M12 3l3 3M12 9v3l2 2',des:'M12 3l9 9-9 9-9-9zM12 8v8M8 12h8',qn:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM12 10v4M10 12h4'};
 async function mas(){if(hoja)return cierra();const g=await ready,D=(g&&g.D)||{},adm=!!(g&&g.A),now=Date.now(),cad=(D.duels||[]).some(d=>!d.lb),K=D.quin||{},qa=!!(K.on&&(K.L||[]).some(q=>q&&q.on&&(q.cats||[]).length));
  if(!document.getElementById('nxmascss')){const st=document.createElement('style');st.id='nxmascss';st.textContent=`#nxmas{position:fixed;inset:0;z-index:44;display:flex;align-items:flex-end;background:#0b0d10d9}#nxmas>div{width:100%;max-height:78vh;overflow:auto;padding:20px 16px calc(112px + env(safe-area-inset-bottom));background:#14191d;border-top:2px solid #ffc266;animation:nxms .18s ease-out}@keyframes nxms{from{transform:translateY(24px)}}#nxmas h2{margin:0 0 12px;font:700 20px 'Space Mono',monospace;letter-spacing:-.05em;color:#eef0ec}#nxmas h2+.a,#nxmas .a+.a{margin-top:8px}#nxmas h2:not(:first-child){margin-top:24px;font-size:16px;color:#a3adb5}
#nxmas .a{display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px;align-items:center;width:100%;min-height:64px;padding:9px 14px 9px 9px;border:0;background:#0b0d10;color:#eef0ec;text-align:left;cursor:pointer}#nxmas .a:active{background:#1c2228}#nxmas svg{box-sizing:border-box;width:44px;height:44px;padding:10px;background:#1c2228;fill:none;stroke:#eef0ec;stroke-width:1.8}#nxmas b{display:block;font:700 16px 'Fira Sans',sans-serif}#nxmas small{display:block;margin-top:1px;font:400 14px 'Fira Sans',sans-serif;color:#a3adb5}#nxmas .m svg{stroke:#ffc266}@media(prefers-reduced-motion:reduce){#nxmas>div{animation:none}}`;document.head.appendChild(st)}
  const it=(k,ic,t,s,c)=>`<button class="a ${c||''}" data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[ic]}"/></svg><span><b>${t}</b><small>${s}</small></span></button>`;
  hoja=document.createElement('div');hoja.id='nxmas';hoja.setAttribute('role','dialog');hoja.setAttribute('aria-label','Crear');
  hoja.innerHTML=`<div><h2>Crear</h2>${it('post','post','Publicación','Texto, clip o encuesta en el muro')}${it('cnew','cto','Contrato','Reta a alguien o déjalo abierto a todos')}${it('vnew','vid','Video','Comparte un video de YouTube')}${qa&&!adm?it('quin','qui','Llenar mi quiniela','Hay una quiniela abierta'):''}
   ${adm?`<h2>Administrador</h2>${cad?it('ronda','rul','Ver la cadena','Ya hay una ronda en curso','m'):it('cadena','rul','Girar la ruleta','Empieza una ronda de contratos en cadena','m')}${it('newc','des','Desafío','Crea un desafío para la liga','m')}${it('qnew','qn','Quiniela','Categorías, opciones y fecha de cierre','m')}${it('quin','qui','Ver quinielas','Activar, editar o marcar ganadores','m')}`:''}</div>`;
  hoja.onclick=e=>{const b=e.target.closest('[data-k]');if(!b){if(e.target===hoja)cierra();return}const k=b.dataset.k,w=pg.contentWindow;SFX('open');cierra();let cur='';try{cur=w.location.pathname.split('/').pop()}catch(x){}
   if(k==='post'){if(cur==='muro.html'){try{w.NXNEW()}catch(x){}}else w.location.href='muro.html?new=1'}
   else if(k==='newc'||k==='vnew'){try{g.win.NXRUN(k,{})}catch(x){NXTOAST('Un momento, cargando…')}}
   else w.location.href={cnew:'retos.html?do=cnew',cadena:'retos.html?do=cadena',ronda:'retos.html?v=ronda',qnew:'quiniela.html?do=nueva',quin:'quiniela.html'}[k]};
  document.body.appendChild(hoja)}
 // ---- juego secreto: código Konami en cualquier página, o tocar el logo (Command Center y Muro) ----
 const KON=['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'];let kb=[],enJuego=false;
 const kod=()=>document.getElementById('nxkod');
 async function strike(){if(enJuego)return;const k=kod();if(k)k.remove();enJuego=true;const g=await ready;if(!g){enJuego=false;return}
  const ab=()=>{ALL.forEach(x=>x.pause());NXSTRIKE(g.win,()=>{enJuego=false;resume();try{pg.contentWindow.focus()}catch(e){}})};
  if(window.NXSTRIKE)return ab();const s=document.createElement('script');s.src='nx/strike.js?v='+V;s.onload=ab;s.onerror=()=>{enJuego=false;NXTOAST('No se pudo abrir. Revisa tu conexión.')};document.head.appendChild(s)}
 window.NXKON=e=>{if(enJuego)return;const t=e.target;if(!e.key||t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;kb.push(e.key.toLowerCase());kb=kb.slice(-10);if(kb.join()===KON.join()){kb=[];strike()}};
 addEventListener('keydown',NXKON,true);
 window.NXKOD=()=>{if(enJuego||kod())return;const w=document.createElement('div');w.id='nxkod';w.setAttribute('role','dialog');w.setAttribute('aria-label','Introduce el código');let S=[];
  const A={arrowup:'M12 5 20 15H4Z',arrowdown:'M12 19 4 9h16Z',arrowleft:'M5 12 15 4v16Z',arrowright:'M19 12 9 20V4Z'},ic=k=>A[k]?`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${A[k]}"/></svg>`:k.toUpperCase(),bt=(k,n)=>`<button data-k="${k}" class="k-${k}" aria-label="${n}">${ic(k)}</button>`;
  w.innerHTML=`<style>#nxkod{position:fixed;inset:0;z-index:2147482700;display:grid;place-items:center;padding:16px;background:#0b0d10d9;color:#eef0ec;font:17px 'Fira Sans',sans-serif;touch-action:manipulation;user-select:none;-webkit-user-select:none}#nxkod>div{width:100%;max-width:400px;box-sizing:border-box;padding:16px 20px 24px;background:#14191d;border-top:2px solid #ffc266}#nxkod header{display:flex;align-items:center;justify-content:space-between}#nxkod h2{margin:0;font:700 21px 'Space Mono',monospace;letter-spacing:-.05em}#nxkod button{border:0;background:none;color:inherit;cursor:pointer;display:grid;place-items:center}#nxkod button:focus-visible{outline:2px solid #73dbe4;outline-offset:2px}#nxkod .x{width:44px;height:44px;margin-right:-12px;font-size:26px;color:#a3adb5}
  #nxkod .s{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;margin:14px 0 24px}#nxkod .s i{aspect-ratio:1;display:grid;place-items:center;background:#0b0d10;border-bottom:2px solid #343c43;font:700 16px 'Space Mono',monospace;font-style:normal;color:#ffc266}#nxkod .s i.f{border-color:#ffc266}#nxkod .s svg{width:62%}#nxkod .mal .s i{border-color:#ff7772}
  #nxkod .p{display:flex;justify-content:space-between;align-items:center}#nxkod .d{display:grid;grid-template:repeat(3,56px)/repeat(3,56px)}#nxkod .d button,#nxkod .ab button{background:#1c2228}#nxkod .d svg{width:24px}#nxkod button[data-k]:active{background:#ffc266;color:#1a1306}#nxkod .k-arrowup{grid-area:1/2}#nxkod .k-arrowleft{grid-area:2/1}#nxkod .k-arrowright{grid-area:2/3}#nxkod .k-arrowdown{grid-area:3/2}#nxkod .d::after{content:'';grid-area:2/2;background:#1c2228}#nxkod .ab{display:flex;gap:14px}#nxkod .ab button{width:62px;height:62px;font:700 24px 'Space Mono',monospace}#nxkod .ab .k-b{margin-top:30px}#nxkod .ab .k-a{margin-bottom:30px}</style>
  <div><header><h2>Introduce el código</h2><button class="x" aria-label="Cerrar">×</button></header><div class="s"></div><div class="p"><div class="d">${bt('arrowup','Arriba')+bt('arrowleft','Izquierda')+bt('arrowright','Derecha')+bt('arrowdown','Abajo')}</div><div class="ab">${bt('b','B')+bt('a','A')}</div></div></div>`;
  const ver=()=>{w.querySelector('.s').innerHTML=KON.map((_,i)=>`<i class="${S[i]?'f':''}">${S[i]?ic(S[i]):''}</i>`).join('')};ver();
  w.onclick=e=>{if(e.target===w||e.target.closest('.x')){w.remove();return}const b=e.target.closest('[data-k]');if(!b)return;S.push(b.dataset.k);SFX('tick');try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}
   if(S.some((x,i)=>x!==KON[i])){ver();const c=w.lastElementChild;c.classList.add('mal');S=[];setTimeout(()=>{c.classList.remove('mal');ver()},420);return}ver();if(S.length===10)strike()};
  document.body.appendChild(w);window.focus();w.querySelector('.x').focus({preventScroll:true})};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&kod()){e.stopImmediatePropagation();kod().remove()}},true);
 // ---- API para las secciones ----
 window.NXSHELL={ready,V,
  async resess(){const g=await ready;if(!g)return;try{await g.sessLoad();await g.syncAll();g.ovlApply()}catch(e){}},
  music:()=>{if(M.page)play(pick(M.page))},
  go:u=>{pg.contentWindow.location.href=u},
  // música desde el menú ⚙ (celular): null si la sección no tiene
  musica:t=>{if(t){if(!M.vol)M.vol=.5;sbt.click()}return M.cur?!M.muted&&M.vol>0:null},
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
