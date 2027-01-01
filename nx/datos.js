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
 const RARC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Legendaria':'#ffc266','Nexus':'#ffc266','Reliquia':'#ff5c8a','Anomalía':'#ff5c8a','Atemporal':'#4fd6b8','Mítica':'#ff6b4a','Dorado':'#ffd36b'};
 const strip=h=>{const d=document.createElement('div');d.innerHTML=String(h||'').replace(/<(br|\/p|\/li|\/div|\/h\d)[^>]*>/gi,' $&');return(d.textContent||'').replace(/\s+/g,' ').trim()};
 const url=u=>!u?'':/^(data:|https?:|blob:)/.test(u)?u:String(u).replace(/^\.?\//,'');
 const here=location.pathname.split('/').pop()||'inicio.html',LOGIN=here==='login.html',ADMP=['admin.html','forja.html','fondos.html','articulos.html'].includes(here);
 const tok=()=>{try{return localStorage.getItem('nx_tok')||''}catch(e){return''}};
 const SH=(()=>{try{return parent!==window&&parent.NXSHELL?parent.NXSHELL:null}catch(e){return null}})();
 // las secciones viven dentro del contenedor (index.html): si se abren solas, se mandan ahí
 if(!SH){window.NXD=new Promise(()=>{});window.NXON=()=>{};window.NXACT=()=>{};window.NXAV=()=>{};location.replace('./#/'+here+location.search);return}
 // sin sesión no se ve nada: directo a iniciar sesión
 if(!LOGIN&&!ADMP&&!tok()){window.NXD=new Promise(()=>{});window.NXON=()=>{};window.NXACT=()=>{};window.NXAV=()=>{};location.replace('login.html?next='+encodeURIComponent(here+location.search));return}
 let W=null,X=null;
 const unload=ok=>{const l=document.getElementById('nxload');if(!l)return;if(ok){setTimeout(()=>{l.style.opacity='0';setTimeout(()=>l.remove(),300)},40)}else{const t=document.getElementById('nxlt');if(t)t.innerHTML='No se pudo conectar con el Nexus.<br>Revisa tu conexión.<br><button onclick="parent.location.reload()">Reintentar</button>'}};
 // sitio abierto desde antes de una actualización: el contenedor y el motor siguen en la versión vieja y la sección ya es la nueva.
 // Se recarga todo como mucho cada 2 minutos (por si la copia nueva tarda en llegar), y nunca con cambios de admin sin publicar o algo enviándose.
 const viejo=G=>{try{const num=s=>+((/[?&]v=(\d+)/.exec(s||'')||[])[1]||0),s=parent.document.querySelector('script[src*="nx/shell.js"]'),mia=num(CS&&CS.src),suya=num(s&&s.src);
  if(!mia||!suya||mia<=suya||G.dirty||G.PEND||Date.now()-(+sessionStorage.getItem('nx_act')||0)<12e4)return false;
  sessionStorage.setItem('nx_act',String(Date.now()));parent.history.replaceState(null,'','#/'+here+location.search);parent.location.reload();return true}catch(e){return false}};
 const domReady=new Promise(r=>document.readyState!=='loading'?r():addEventListener('DOMContentLoaded',()=>r()));
 window.NXD=Promise.all([SH.ready,domReady]).then(([G])=>{if(!G){unload(false);return null}W=G;
  if(viejo(G))return new Promise(()=>{});
  const U=G.U;if(!LOGIN&&!ADMP){if(!U){location.replace('login.html?next='+encodeURIComponent(here+location.search));return null}if(!G.myP()&&!G.A){location.replace('login.html?pend=1');return null}}
  // qué trae puesto cada avatar (lo decide el motor, js/avatar-robot.js)
  window.NXPXF=id=>G.win.NXPXF(id);
  try{X=build(G)}catch(e){console.warn('NXD',e);X=null}unload(!!X);return X});
 function build(W){const D=W.D,now=Date.now();
  const R=(()=>{try{return W.ranking()}catch(e){return D.players.map(p=>({p,s:W.stats(p),g:0}))}})();
  const players=R.map((x,i)=>{const p=x.p,s=x.s;let svg='',col=PALS[[...String(p.id)].reduce((h,c)=>(h*31+c.charCodeAt(0))%9973,7)%PALS.length];
   try{svg=W.RB.svg(W.avSt(p));const c=(NXPXF(p.id)||{}).c;if(c&&!['#ffffff','#c4c9d8','#5b6280','#2f3550'].includes(c))col=c}catch(e){}
   let bal=0;try{bal=W.rqBal(p)}catch(e){bal=+s.rp||0}
   let tt=p.title;try{tt=W.ttlOf(p)}catch(e){}
   return{id:p.id,name:p.name,bal,pos:i+1,title:tt&&tt.name||'',titleRar:tt&&tt.rar||'',titleCol:RARC[tt&&tt.rar]||'#a3adb5',
    rank:s.rank||'Recluta',pl:+s.pl||0,plAll:+s.plAll||0,xp:+s.xp||0,medals:+s.medals||0,ach:+x.g||0,rp:+s.rp||0,lvl:+s.lvl||0,prest:+s.prest||0,
    streak:+s.streak||0,dstreak:+s.dstreak||0,next:s.next,from:s.from,max:s.max,n:s.n||{},sync:+(s.sync&&s.sync.length||s.sync)||0,paused:!!p.paused,color:col,svg,raw:p,s}});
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
 const busy=()=>{try{return W&&((+W.PEND||0)>0||!!W._sp||(+W.win.__inf||0)>0)}catch(e){return false}};
 // si ya vas saliendo a otra sección, la recarga automática no debe cancelar la salida
 let SALE=0;window.NXSALIR=u=>{SALE=Date.now();clearTimeout(PT);location.href=u};
 try{navigation.addEventListener('navigate',ev=>{if(ev.navigationType!=='reload'&&!ev.hashChange&&!ev.downloadRequest&&!ev.destination.sameDocument){SALE=Date.now();clearTimeout(PT)}})}catch(e){}
 function refresh(){if(!DIRTY)return;if(Date.now()-SALE<15000){clearTimeout(PT);PT=setTimeout(refresh,15000);return}if(OV||busy()){clearTimeout(PT);PT=setTimeout(refresh,600);return}keepSave();location.reload()}
 window.NXPING=()=>{if(window.NXONPING){clearTimeout(PT);PT=setTimeout(()=>{if(!OV)NXONPING()},250);return}if(!OV&&Date.now()-ACT>45000)return;DIRTY=1;clearTimeout(PT);PT=setTimeout(refresh,900)};
 window.NXON=fn=>{NXD.then(x=>{if(x)try{fn(x)}catch(e){console.warn('NXON',e)}})};
 // ---- emblema de cada rango: img/rangos/, o el de la forja que el admin haya elegido (D.rkem) ----
 window.NXRKI=(i,pr)=>{try{if(pr){const f=(W.D.rkpr||[])[Math.min(5,pr)-1],o=f&&(W.D.forja||[]).find(x=>+x.id===+f);if(o&&o.img)return o.img+(/^img\//.test(o.img)?'?h='+(o.h||2):'')}if(pr)return'img/rangos/prestigio-'+Math.min(5,pr)+'.svg';const D=W.D,f=(D.rkem||[])[i],o=f&&(D.forja||[]).find(x=>+x.id===+f);if(o&&o.img)return o.img+(/^img\//.test(o.img)?'?h='+(o.h||2):'');const n=W.RANKS.length;return'img/rangos/'+(1+Math.round(i/Math.max(1,n-1)*5))+'.svg'}catch(e){return'img/rangos/1.svg'}};
 window.NXRKSHOW=(d,fin)=>{if(window.NXRANGO)return NXRANGO(d,fin);const s=document.createElement('script');s.src='nx/rango.js?v=1799200026';s.onload=()=>NXRANGO(d,fin);document.head.appendChild(s)};
 // al entrar: primero la subida de rango y luego los regalos; cada aviso sale una sola vez.
 // El rango más alto ya visto se guarda en «visto» como rk-prestigio-nivel, así no se repite en otro dispositivo.
 NXD.then(x=>{if(!x||!x.me||['login.html','holocartas.html','obs.html','companero.html','admin.html','forja.html','fondos.html','articulos.html'].includes(here))return;const m=x.me,k=m.prest*100+m.lvl;let v=0;try{x.W.visSet(m.raw).forEach(q=>{const z=/^rk-(\d+)-(\d+)$/.exec(q);if(z)v=Math.max(v,+z[1]*100+ +z[2])})}catch(e){}
  if(k<=v)return regalo(x);const pr=m.prest&&!m.lvl,R=x.W.RANKS,d={img:NXRKI(m.lvl,pr?m.prest:0),antes:pr?NXRKI(R.length-1):NXRKI(m.lvl-1),titulo:pr?'Alcanzaste el':'Alcanzaste el rango',nombre:pr?'Prestigio '+['I','II','III','IV','V','VI','VII','VIII','IX','X'][Math.min(9,m.prest-1)]:m.rank,sig:R[m.lvl+1]};
  setTimeout(()=>NXRKSHOW(d,ir=>{try{x.W.markSeen(m.raw,['rk-'+m.prest+'-'+m.lvl])}catch(e){}if(ir){if(here==='players.html')regalo(x);else location.href='players.html?p=me'}else regalo(x)}),600)});
 // regalos sin descifrar: aviso animado, una sola vez
 const regalo=x=>{let r=null;try{r=x.W.sealedOf(x.me.raw).find(q=>/^reg-/.test(q.id))}catch(e){}if(!r)return;try{if(localStorage.getItem('nx_'+r.id+'_'+x.me.id))return}catch(e){}
  const s=document.createElement('script');s.src='nx/regalo.js?v=1799200026';s.onload=()=>NXREGALO(r,x);document.head.appendChild(s)};
 // editor de avatar: se carga la primera vez que se abre
 window.NXAVED={open:o=>{const s=document.createElement('script');s.src='nx/avatar-editor.js?v=1799200026';s.onload=()=>NXAVED.open(o);s.onerror=()=>NXTOAST('No se pudo abrir el editor. Revisa tu conexión.');document.head.appendChild(s)}};
 // entradas al juego secreto (nx/shell.js)
 addEventListener('keydown',e=>{try{parent.NXKON(e)}catch(x){}},true);
 if(['inicio.html','muro.html'].includes(here))document.addEventListener('click',e=>{if(e.target.closest('.logo .dia,.mtop .logo'))try{parent.NXKOD()}catch(x){}});
 window.NXREFRESH=()=>{keepSave();location.reload()};
 NXD.then(x=>{if(x)setTimeout(keepLoad,60)});
 // ---- acciones reales ----
 window.NXACT=(a,data,html)=>{ACT=Date.now();if(!W){NXTOAST('Un momento, cargando…');return}try{W.win.NXRUN(a,data||{},html)}catch(e){NXTOAST('No se pudo completar la acción.')}};
 window.NXCALL=(fn,...a)=>{ACT=Date.now();if(!W)return;try{return W[fn](...a)}catch(e){console.warn(e);NXTOAST('No se pudo completar la acción.')}};
 // equipar varias ranuras a la vez (p. ej. marco y margen fusionados)
 window.NXEQ=upd=>{ACT=Date.now();if(!W)return;try{W.win.NXG(`(async()=>{const p=myP();if(!p)return;const prev={...(EQ[p.id]||{})};EQ[p.id]={...prev,...${JSON.stringify(upd)}};PEND++;render();sfx('equip');const j=await api({action:'equip',token:TOK(),eq:EQ[p.id]});PEND--;if(j.ok){softSync();toast('Listo, ya lo traes puesto.')}else{EQ[p.id]=prev;render();toast(j.error||'No se pudo equipar.')}})()`)}catch(e){NXTOAST('No se pudo equipar.')}};
 window.NXAPI=async obj=>{if(!W)await NXD;if(!W)return{ok:false,error:'Sin conexión con NEXUS.'};return W.api(Object.assign({token:tok()},obj))};
 window.NXOVL=on=>{OV=on;if(!on){clearTimeout(PT);PT=setTimeout(()=>{if(window.NXONPING)NXONPING();else refresh()},window.NXONPING?150:400)}};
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
 // recompensas sorpresa: antes de descifrarla solo se ve una holocarta del color de su rareza
 const HRC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Legendaria':'#ffc266','Mítica':'#ff6b4a','Reliquia':'#ff5c8a','Anomalía':'#ff5c8a','_':'#e0675c','Nexus':'#ffc266','Dorado':'#ffd36b'};
 // avatares redondos en todo el sitio nuevo (los marcos originales son circulares)
 {const cs=document.createElement('style');cs.textContent=`.psw .nm .mav,.pi .mav,.mrm,.mrm span,.mvpc .mav,.stack:not(.nxeng *) span,.stack:not(.nxeng *) span i,.pl .m,.pl .m i,.top .chip .av,.top .av{clip-path:circle(50%)!important;border-radius:50%}.nxavc::before,.nxavc::after{transform:none!important;border-radius:50%!important;inset:4%!important}`;document.head.appendChild(cs)}
 window.NXMYST=()=>!!(X&&X.D&&X.D.rwMyst!==false);
 // rareza de una recompensa u holocarta: Anomalía no existe aquí (es solo de desafíos y logros)
 window.NXRWR=r=>['Reliquia','Anomalía','Legendaria','Mítica'].includes(r)?'Nexus':r||'Común';
 window.NXRCOL=r=>HRC[NXRWR(r)]||'#a3adb5';
 window.NXRNAME=r=>NXRWR(r);
 // ---- holocarta «plano técnico»: NXCARD(rareza,{html,n,t}?) · sin segundo dato es la carta cifrada. Se adapta al ancho que le des.
 // La figura también cambia con la rareza (1 a 4 rombos), para no depender solo del color.
 {const NV={'Común':1,'Rara':2,'Épica':3,'Nexus':4},rom=q=>`M50 ${50-q}L${50+q} 50L50 ${50+q}L${50-q} 50Z`;
  const fig=r=>{const n=NV[r]||0;return`<g fill="none" stroke="var(--k)">${[44,35.5,28].slice(0,n?n-1:1).map((q,i)=>`<path d="${rom(q)}" stroke-width="${i?1.4:2.4}"/>`).join('')}${n===4?'<path d="M50 0V6M50 94V100M0 50H6M94 50H100" stroke-width="2.4"/>':''}</g><path d="${rom(n?20:22)}" fill="${n?'var(--k)':'none'}" stroke="var(--k)" stroke-width="2"/>`};
  const bar=t=>{let h=7,x=0,o='';for(let i=0;x<120;i++){h=(h*31+t.charCodeAt(i%t.length)+i)%997;const w=1+h%4;o+=`M${x} 0h${w}v10h-${w}z`;x+=w+1+(h>>3)%3}return`<svg class="br" viewBox="0 0 120 10" preserveAspectRatio="none"><path d="${o}" fill="currentColor"/></svg>`};
  const E=t=>String(t??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  window.NXCARD=(rar,f)=>{const r=NXRWR(rar),cif=r==='Cifrada',k=cif?'#73dbe4':HRC[r]||'#a3adb5';return`<div class="nxkw"><div class="nxk${f?' ab':''}" data-r="${E(r)}" style="--k:${k}"><div class="h"><b>${E(r)}</b><i>${cif?'NX-??':'NX-0'+(NV[r]||1)}</i></div><div class="w">${f?`<div class="ob">${f.html||''}</div>`:`<svg class="fg" viewBox="0 0 100 100" aria-hidden="true">${fig(r)}<text x="50" y="50" dy=".36em" text-anchor="middle" fill="${cif?'var(--k)':'#0b0d10'}">?</text></svg>`}</div>${f?`<div class="t"><b>${E(f.n)}</b><small>${E(f.t||'')}</small></div>`:''}<div class="p">${bar((f&&f.n||'')+r+'NEXUS')}</div></div></div>`};
  window.NXHOLO=(rar,sz)=>`<div class="nxholo" style="height:${sz||84}px;width:${Math.round((sz||84)*.715)}px;margin:auto">${NXCARD(rar)}</div>`;
  const c=document.createElement('style');c.textContent=`.nxkw{container-type:inline-size;width:100%;aspect-ratio:5/7}.nxk{position:relative;display:flex;flex-direction:column;width:100%;height:100%;overflow:hidden;background:#14191d;color:#eef0ec;outline:max(1px,.8cqw) solid var(--k);outline-offset:calc(max(1px,.8cqw)*-1);text-align:left}
  .nxk .h{display:flex;justify-content:space-between;align-items:center;padding:0 5cqw;height:12cqw;flex:none;background:var(--k);color:#0b0d10;font:700 6cqw/1 'Space Mono',monospace;letter-spacing:-.03em}.nxk .h b,.nxk .h i{font:inherit;font-style:normal;color:inherit}
  .nxk .w{position:relative;flex:1;min-height:0;display:grid;place-items:center;background:repeating-linear-gradient(-45deg,transparent 0 3cqw,#ffffff0b 3cqw 4cqw)}.nxk .fg{width:72cqw;height:72cqw;display:block}.nxk .fg text{font:700 25px 'Space Mono',monospace}
  .nxk.ab .w{margin:5cqw 5cqw 0;background:#0b0d10}.nxk .ob{display:grid;place-items:center;width:100%;height:100%;overflow:hidden;font-size:34cqw;line-height:1}.nxk .ob img{max-width:86%;max-height:86%;object-fit:contain}
  .nxk .t{padding:4.5cqw 5cqw 0;flex:none}.nxk .t b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font:700 8cqw/1.1 'Space Mono',monospace;letter-spacing:-.05em}.nxk .t small{display:block;margin-top:1.5cqw;font:500 max(11px,5cqw)/1.2 'Fira Sans',sans-serif;color:#a3adb5}
  .nxk .p{flex:none;padding:5cqw;color:var(--k)}.nxk .br{display:block;width:100%;height:7cqw}
  .nxh,.nxk{--mx:50%;--my:50%;transition:transform .15s}html body .nxh::after,html body .nxk::after{content:'';display:block!important;position:absolute;inset:0;z-index:3;pointer-events:none;mix-blend-mode:color-dodge;opacity:.6;background:radial-gradient(circle at var(--mx) var(--my),#ffffff70,transparent 42%),linear-gradient(115deg,transparent 22%,#ff6bc677 36%,#73dbe477 46%,#ffe06677 56%,transparent 72%);background-size:100% 100%,250% 250%;background-position:0 0,var(--mx) var(--my)}
  html body .nxh[data-r="Épica"]::after,html body .nxk[data-r="Épica"]::after{opacity:.8}html body .nxh[data-r="Nexus"]::after,html body .nxh.gold::after,html body .nxk[data-r="Nexus"]::after,html body .nxh[data-r="Anomalía"]::after,html body .nxk[data-r="Anomalía"]::after{opacity:1;animation:nxirs 4s linear infinite}@keyframes nxirs{to{filter:hue-rotate(360deg)}}html body .hc .nxk::after{display:none!important}
  @container (max-width:110px){.nxk .h b,.nxk .h i{display:none}.nxk .h{height:10cqw}.nxk .p{padding:7cqw}.nxk .br{height:11cqw}}@media(prefers-reduced-motion:reduce){.nxk::after,.nxh::after{animation:none!important}}html.nxperf .nxk::after,html.nxperf .nxh::after{animation:none!important}`;document.head.appendChild(c);
  // todas las holocartas se inclinan y el brillo sigue al cursor (la grande de «Holocartas» tiene su propio movimiento)
  const quieta=matchMedia('(prefers-reduced-motion:reduce)').matches;let act=null;const suelta=()=>{if(!act)return;act.style.transform='';act.style.removeProperty('--mx');act.style.removeProperty('--my');act=null};
  document.addEventListener('pointermove',e=>{const z=e.target.closest&&e.target.closest('.nxh,.nxkw'),h=z&&!z.closest('.hc')?z.matches('.nxkw')?z.querySelector('.nxk'):z:null;if(h!==act)suelta();if(!h||e.pointerType==='touch')return;act=h;const r=z.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
   h.style.setProperty('--mx',(x*100).toFixed(1)+'%');h.style.setProperty('--my',(y*100).toFixed(1)+'%');if(!quieta)h.style.transform=`perspective(600px) rotateY(${((x-.5)*18).toFixed(1)}deg) rotateX(${((.5-y)*18).toFixed(1)}deg)`});document.documentElement.addEventListener('pointerleave',suelta)}
 window.NXRW=r=>{if(!r||!W)return'';const E=t=>String(t??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));try{
  if(r.type==='reliquias')return'<div class="nxrq" style="font-size:54px;display:grid;place-items:center">💎</div>';
  if(r.type==='titulo')return`<div class="nxcos"><span style="font:800 12px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border:1px solid #ffc266;color:#ffc266;text-align:center">${E(r.name||'Título')}</span></div>`;
  if(r.type==='lote'&&window.NXAV2){let m={};try{m=X.me&&NXPXF(X.me.id)||{}}catch(e){}const L=NXAV2.LOTES[r.v]||[];return`<div style="display:flex;flex-wrap:wrap;justify-content:center;align-content:center;width:100%;height:100%">${L.map(k=>{const q=NXAV2.PIEZAS[k];return`<img src="${NXPX.spec({c:m.c,e:m.e,[q.s]:k})}" alt="${q.n}" title="${q.n}" style="width:33.3%;max-width:none;max-height:none;object-fit:contain;image-rendering:pixelated">`}).join('')}</div>`}
  if(r.type==='avatar'&&window.NXAV2&&NXAV2.pieza(r.v)){const q=NXAV2.PIEZAS[NXAV2.pieza(r.v)];let m={};try{m=X.me&&NXPXF(X.me.id)||{}}catch(e){}return`<div style="width:82%;aspect-ratio:1;margin:auto"><img src="${NXPX.spec(q.s==='f'?{f:q.id}:{c:m.c,e:m.e,[q.s]:q.id})}" alt="" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated"></div>`}
  if(r.type==='avatar')return'<div style="font-size:40px;display:grid;place-items:center">🎁</div>';
  if(['marco','borde','color','fondo','emblema','efecto'].includes(r.type)&&window.NXCOS){let svg='';try{svg=W.RB.svg(W.avSt(X.me.raw))}catch(e){}return`<div style="display:grid;place-items:center;width:100%;height:100%">${NXCOS.thumb(r,svg,{size:90,name:X.me?X.me.name:'Aa'})}</div>`}
  return''}catch(e){return''}};
 // ---- acceso rápido a tus Holocartas por descifrar ----
 function holoBadge(){if(!X||!X.me||here==='holocartas.html')return;let n=0;try{n=W.sealedOf(X.me.raw).length}catch(e){}const old=document.getElementById('nxholo');if(old)old.remove();
  const t=document.querySelector('.top');if(!t)return;const b=document.createElement('a');b.id='nxholo';b.href='holocartas.html';b.title=n?'Holocartas por descifrar':'Holocartas';b.innerHTML=`<svg viewBox="0 0 20 28" width="17" height="24" aria-hidden="true"><path d="M1 1h18v26H1z" fill="#14191d" stroke="#73dbe4" stroke-width="2"/><path d="M1 1h18v5H1z" fill="#73dbe4"/><path d="M10 10l5 6-5 6-5-6z" fill="#73dbe4"/></svg><b>${n}</b>`;
  b.style.cssText="display:inline-flex;align-items:center;gap:6px;margin-right:8px;padding:0 12px;height:44px;border:1px solid #73dbe4;background:#0b0d10cc;color:#73dbe4;font:700 14px 'Space Mono',monospace;text-decoration:none;box-shadow:0 0 16px #73dbe444;animation:nxhb 2s ease-in-out infinite";if(!n){b.style.borderColor='#343c43';b.style.color='#8a959c';b.style.boxShadow='none';b.style.animation='none'}
  if(!document.getElementById('nxhbk')){const k=document.createElement('style');k.id='nxhbk';k.textContent='@keyframes nxhb{50%{box-shadow:0 0 4px #73dbe422}}';document.head.appendChild(k)}
  t.insertBefore(b,t.firstChild)}
 NXD.then(()=>holoBadge());
 // ---- Escuadrón en cualquier sección (barra inferior o Tab) y teclas 1-6 ----
 let SQ=null,SQL=null;const carga=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u+'?v='+(SH.V||'');s.onload=ok;s.onerror=no;document.head.appendChild(s)});
 window.NXSQ=async()=>{if(!X)return;if(!SQ){SQL=SQL||(async()=>{if(!window.NXPX)await carga('nx/nx-pixel.js');if(!window.NXRA)await carga('nx/nxra.js');if(!window.NXSQX)await carga('nx/escuadron.js');SQ=NXSQX(X);SQ.offsetWidth})();try{await SQL}catch(e){SQL=null;return}}SQ.classList.toggle('on')};
 const abierta=()=>OV||!!document.querySelector('#nxgear,#nxlg,.pause.on,.det.on,.pop2.on');
 addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&innerWidth>900&&!LOGIN&&!ADMP&&!abierta()&&(document.activeElement===document.body||!document.activeElement||(SQ&&SQ.classList.contains('on')))){e.preventDefault();NXSQ();return}try{parent.NXKEY&&parent.NXKEY(e,abierta())}catch(x){}});
 // ---- modo admin dentro de cada sección (como el sitio anterior) ----
 const ADMQ={
  'inicio.html':[['📰 Nueva noticia','newn'],['🛠 Notas de versión','notes'],['🗳 Nueva encuesta','polled'],['🎉 Evento en el inicio','evplace'],['📝 Ajustes de la temporada','settings']],
  'desafios.html':[['💠 Nuevo desafío','newc'],['🏅 Nuevo logro','newa'],['⚙ Logros automáticos','amp'],['🎮 Editar emuladores','emuedit'],['⚖ Penalizaciones','penset']],
  'retos.html':[['Girar la ruleta (nueva cadena)','cadena'],['Agregar un contrato a la cadena','newd'],['Plazo para definir contratos','rdf'],['Fecha límite de evidencias','rdl'],['Cerrar la cadena','endround']],
  'torneos.html':[['🏆 Nuevo torneo','tnew'],['👁 Mostrar/ocultar Torneos','trnon']],
  'rankings.html':[['📝 Ajustes de la temporada','settings'],['🏆 Trofeos de temporada','trcfg'],['⏭ Siguiente ronda','nextround'],['🔒 Cerrar temporada','closes']],
  'videos.html':[['🎬 Agregar video','addv']],
  'players.html':[['➕ Nuevo jugador','newp']],
  'tienda.html':[['🛒 Nuevo artículo','shopnew'],['⚙ Ajustes de la tienda','shopcfg'],['👁 Abrir/cerrar tienda','shopon'],['🎨 Catálogo de cosméticos','coscat']],
  'pase.html':[['⚙ Configurar pase','passcfg'],['🎁 Nueva recompensa','passrw'],['🎯 Nueva misión','passmis']],
  'eventos.html':[['🎉 Nuevo evento','evnew']],
  'linea-tiempo.html':[['📍 Nuevo pin','newt']],
  'holocartas.html':[['🎴 Probar apertura','lootdemo']],
 };
 function admBar(){if(!W||LOGIN||ADMP)return;let A=null;try{A=W.A}catch(e){}if(!A)return;
  const st=document.createElement('style');st.textContent=`#nxadm{position:fixed;left:12px;bottom:12px;z-index:2147481000;display:flex;align-items:center;gap:6px;padding:6px;background:#0b0d10f2;border:1px solid #ffc26688;box-shadow:0 12px 40px #000c;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}
  #nxadm button,#nxadm a{border:1px solid #343c43;background:#14191d;color:#eef0ec;cursor:pointer;padding:8px 12px;font:inherit;letter-spacing:inherit;text-decoration:none;white-space:nowrap}
  #nxadm .tg{color:#ffc266;border-color:#ffc26666}#nxadm .pb{background:#ffc266;color:#1a1306;border-color:#ffc266}#nxadm .pb[disabled]{opacity:.35;cursor:default}
  #nxadm .dt{color:#ff9f8f;padding:0 6px}#nxadm.min .hd{display:none!important}#nxadm.min{padding:0;background:none;border:0;box-shadow:none;clip-path:none;opacity:.28;transition:opacity .2s}#nxadm.min:hover,#nxadm.min.dirty{opacity:1}#nxadm.min .tg{width:28px;height:28px;padding:0;display:grid;place-items:center;font-size:13px;background:#0b0d10cc;position:relative}#nxadm.min .tg span{display:none}#nxadm.min.dirty .tg::after{content:'';position:absolute;top:-3px;right:-3px;width:8px;height:8px;border-radius:50%;background:#ffc266;box-shadow:0 0 8px #ffc266}body[data-nxpg=inicio] #nxadm.min{left:72px}
  #nxadmm{position:fixed;left:12px;bottom:62px;z-index:2147481001;min-width:280px;max-height:60vh;overflow:auto;background:#0b0d10f7;border:1px solid #343c43;box-shadow:0 20px 50px #000c;padding:6px}
  #nxadmm button{display:flex;width:100%;gap:10px;border:0;background:none;color:#eef0ec;cursor:pointer;padding:10px 12px;text-align:left;font:600 13px 'Fira Sans',sans-serif}#nxadmm button:hover{background:#ffffff0d;color:#ffc266}#nxadmm h6{margin:8px 10px 4px;font:800 9px 'Fira Sans',sans-serif;letter-spacing:.2em;color:#a3adb5;text-transform:uppercase}
  @media(max-width:900px){#nxadm{bottom:calc(108px + env(safe-area-inset-bottom));right:58px;padding:6px;clip-path:none;letter-spacing:.04em;font-size:11px;border-color:#ffc266}#nxadm.min{right:auto}#nxadm a[href="admin.html"],#nxadmm [data-i=g0]{display:none}#nxadm .tg span{display:none}#nxadm button{padding:11px 10px}#nxadm .pb{margin-left:auto}#nxadm .dt{letter-spacing:0;text-transform:none;font:500 12px/1.15 'Fira Sans',sans-serif;flex:1}#nxadmm{bottom:138px;max-width:calc(100vw - 24px)}}`;document.head.appendChild(st);
  const MOBA=matchMedia('(max-width:900px)').matches,b=document.createElement('div');b.id='nxadm';b.classList.add('min');document.body.dataset.nxpg=here.replace('.html','');
  b.innerHTML=`<button class="tg" data-x="min" title="Herramientas de admin">⚙<span> Admin</span></button><span class="hd" style="display:contents"><button data-x="menu">${MOBA?'Editar':'Editar aquí'} ▾</button><a href="admin.html">Panel</a><span class="dt" id="nxadmd"></span><button data-x="undo" title="Deshacer">↶</button><button class="pb" data-x="pub">Publicar</button></span>`;
  document.body.appendChild(b);
  const upd=()=>{let n=0,d=false;try{n=W.UNDO.length;d=!!W.dirty}catch(e){}const e=document.getElementById('nxadmd');if(e)e.textContent=d?(n||1)+(MOBA?'':n===1?' cambio':' cambios')+' sin publicar':'';const p=b.querySelector('.pb');if(p)p.disabled=!d;b.classList.toggle('dirty',d);if(MOBA&&d!==upd.d)b.classList.toggle('min',!d);upd.d=d};upd();setInterval(upd,1500);
  const menu=()=>{let m=document.getElementById('nxadmm');if(m){m.remove();return}m=document.createElement('div');m.id='nxadmm';
   const L=(ADMQ[here]||[]).slice(),X2=(typeof window.NXADMX==='function'?window.NXADMX():[])||[];
   m.innerHTML=(X2.length?`<h6>Lo que estás viendo</h6>`+X2.map((x,i)=>`<button data-i="x${i}">${x[0]}</button>`).join(''):'')+(L.length?`<h6>Esta sección</h6>`+L.map((x,i)=>`<button data-i="${i}">${x[0]}</button>`).join(''):'')+`<h6>General</h6><button data-i="g0">⚙ Panel completo</button><button data-i="g1">📥 Evidencias por revisar</button>`;
   m.onclick=e=>{const k=(e.target.closest('[data-i]')||{}).dataset;if(!k)return;m.remove();const i=k.i;
    if(i==='g0')return location.href='admin.html';if(i==='g1')return NXACT('evpend');
    if(i[0]==='x'){const x=X2[+i.slice(1)];return NXACT(x[1],x[2]||{})}const x=L[+i];if(x[1]==='coscat')return location.href='admin.html?cc=1';if(x[1]==='nextround'&&!confirm('¿Pasar a la siguiente ronda de retos?'))return;NXACT(x[1],x[2]||{})};
   document.body.appendChild(m)};
  b.onclick=e=>{const x=(e.target.closest('[data-x]')||{}).dataset;if(!x||!x.x)return;
   if(x.x==='min'){b.classList.toggle('min');if(b.classList.contains('min')){const m=document.getElementById('nxadmm');if(m)m.remove()}}
   if(x.x==='menu')menu();if(x.x==='undo')NXACT('undo');if(x.x==='pub')NXACT('publish')};
  document.addEventListener('click',e=>{const m=document.getElementById('nxadmm');if(m&&!e.target.closest('#nxadmm,#nxadm'))m.remove()})}
 NXD.then(x=>{if(x)admBar()});
 // ---- avisos ----
 window.NXTOAST=t=>{try{parent.NXTOAST(t)}catch(e){}};
 // coloca el avatar real dentro de un rombo/círculo
 window.NXAV=(el,svg,shape,cara)=>{if(!el||!svg)return;if(shape!=='sq')el.classList.add('nxavc');const cp=shape==='sq'?'none':'circle(46% at 50% 50%)';el.querySelectorAll('.nxav').forEach(x=>x.remove());const sp=document.createElement('span');sp.className='nxav';sp.style.cssText=`position:absolute;inset:${shape==='sq'?0:'7%'};clip-path:${cp};display:block;z-index:1;pointer-events:none`;sp.innerHTML=svg;const v=sp.querySelector('img');if(v&&(shape!=='sq'||cara))v.style.transform='scale(1.2) translate(1.6%,14%)';el.appendChild(sp);el.querySelectorAll(':scope>span:not(.nxav)').forEach(x=>x.style.visibility='hidden')};
 // tarjeta del jugador (arriba a la derecha) en todas las pantallas
 function chip(){if(!X||!X.me)return;if(!window.NXPX&&!chip.ld){chip.ld=1;const s1=document.createElement('script'),sc=document.createElement('script');s1.src='nx/avatar-piezas.js?v=1799200026';s1.onload=()=>document.head.appendChild(sc);sc.src='nx/nx-pixel.js?v=1799200026';sc.onload=()=>chip();document.head.appendChild(s1)}const me=X.me;const pxa=window.NXPX?(()=>{try{return'<img src="'+NXPX.png('avatar',me.id)+'" alt="" style="width:100%;height:100%;image-rendering:pixelated">'}catch(e){return''}})():'';let pet=null;try{if(X.W.petVisible())pet=X.W.petEq(me.raw)}catch(e){}let fb='';try{const u=X.W.pfondo(me.raw);if(u)fb=url(u)}catch(e){}
  document.querySelectorAll('.top .chip').forEach(c=>{const b=c.querySelector('b'),sm=c.querySelector('small'),av=c.querySelector('.av');const E=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
   if(b)b.innerHTML=`${E(me.name)} <i>#${me.pos}</i>`;
   if(sm&&sm.querySelector('#reln')){sm.querySelector('#reln').textContent=me.bal;if(sm.firstChild&&sm.firstChild.nodeType===3)sm.firstChild.textContent=me.rank+' · '}else if(sm)sm.innerHTML=`${me.rank} · <em>💎 ${me.bal}</em>`;
   if(av&&me.svg){av.style.position='relative';av.style.overflow='visible';av.style.color='transparent';av.style.border='0';av.style.background='none';if(window.NXCOS){const c=NXCOS.of(X.W,me.raw);av.innerHTML=NXCOS.avatar({svg:pxa||me.svg,marco:c.marco,size:Math.max(30,av.offsetWidth||34)})}else NXAV(av,me.svg)}
   {const o=c.querySelector('.nxpetc');if(o)o.remove();if(pet&&window.NXPX){const i=document.createElement('img');i.className='nxpetc';i.title=pet.name;try{i.src=NXPX.png('pet',pet.v||pet.id)}catch(e){}i.style.cssText='width:30px;height:30px;image-rendering:pixelated;margin-left:8px;align-self:center;filter:drop-shadow(0 0 6px #4fd6b866)';c.appendChild(i)}}
   if(fb)c.style.background=`linear-gradient(90deg,#0b0d10e6,#0b0d1077),url('${fb}') center/cover`;c.style.cursor='pointer';c.title='Ir a mi perfil';c.onclick=()=>location.href='players.html?p=me'})}
 NXD.then(()=>chip());
 // Admin ⇄ Player sin cerrar sesión: el acceso de admin se guarda aparte en este equipo, ligado a tu cuenta de jugador
 const MOBD=matchMedia('(max-width:900px)').matches;
 const miPid=()=>{try{return String((W.U&&W.U.pid)||'')}catch(e){return''}};
 const vista=()=>{try{const g=JSON.parse(localStorage.getItem('nx_admin_g')||'null');return g&&g.a&&tok()&&(!g.pid||g.pid===miPid())?g:null}catch(e){return null}};
 function cambiar(aAdmin){try{if(aAdmin){const g=vista();if(!g)return;localStorage.setItem('nx_admin',g.a);localStorage.removeItem('nx_admin_g')}
   else{if(W.dirty&&!confirm('Hay cambios sin publicar y se perderán. ¿Cambiar a Player de todos modos?'))return;W.win.NXG('dirty=false');localStorage.setItem('nx_admin_g',JSON.stringify({pid:miPid(),a:localStorage.getItem('nx_admin')}));localStorage.removeItem('nx_admin')}}catch(e){NXTOAST('No se pudo cambiar de modo.');return}
  NXTOAST(aAdmin?'🛡 Modo Admin':'🎮 Modo Player');setTimeout(()=>{if(!aAdmin&&ADMP)location.href='inicio.html';top.location.reload()},500)}
 // botón de ajustes ⚙: cuenta, avisos y salir
 function gear(b){let m=document.getElementById('nxgear');if(m){m.remove();return}m=document.createElement('div');m.id='nxgear';const r=b.getBoundingClientRect();
  m.style.cssText=`position:fixed;top:${r.bottom+8}px;right:${Math.max(8,innerWidth-r.right)}px;z-index:2147482000;min-width:230px;background:#0b0d10f7;border:1px solid #343c43;box-shadow:0 20px 50px #000c;padding:6px;font:600 13px 'Fira Sans',sans-serif`;
  let adm=false;try{adm=!!localStorage.getItem('nx_admin')}catch(e){}const L=[['🎒','Mi inventario y estilo','inv'],['🎴','Holocartas','holo'],['👤','Datos de mi cuenta','acc'],['👾','Editar mi avatar','av'],['⧉','Modo compañero','comp'],...(adm?[['⚙','Panel de admin','adm'],['🎮','Cambiar a Player','aplayer']]:vista()?[['🛡','Cambiar a Admin','aadmin']]:[]),['⚡','Modo rendimiento: '+(window.NXPERF?NXPERF.label():'Automático'),'perf'],...(MOBD&&SH.musica&&SH.musica()!=null?[['🎵','Música: '+(SH.musica()?'activada':'apagada'),'mus']]:[]),...(MOBD&&!adm&&!vista()?[['🛡','Acceso de administrador','alog']]:[]),['🚪','Cerrar sesión','out']].filter(x=>!MOBD||!['comp','adm'].includes(x[2]));
  m.innerHTML=L.map(([i,t,k])=>`<button data-g="${k}" style="display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;color:#eef0ec;cursor:pointer;padding:10px;text-align:left;font:inherit">${i} ${t}</button>`).join('');
  m.onclick=async e=>{const k=(e.target.closest('[data-g]')||{}).dataset;if(!k||!k.g)return;m.remove();
   if(k.g==='mus'){const on=SH.musica(1);NXTOAST(on?'Música activada.':'Música apagada.');return}
   if(k.g==='perf'&&window.NXPERF){const v=NXPERF.mode(),n=v==='auto'?'1':v==='1'?'0':'auto';NXPERF.set(n);NXTOAST('⚡ Modo rendimiento: '+NXPERF.label()+(n!=='0'?'. Menos efectos, más fluidez.':'.'));setTimeout(()=>location.reload(),1100);return}if(k.g==='inv')location.href='players.html?p=me&sty=marco';if(k.g==='holo')location.href='holocartas.html';if(k.g==='acc')NXACT('accedit');if(k.g==='av')NXAVED.open();if(k.g==='comp'){if(window.NXCOMP)NXCOMP.open();else{const w=open('companero.html','nxcomp','width=340,height=500,menubar=no,toolbar=no,location=no');if(!w)location.href='companero.html'}}if(k.g==='adm')location.href='admin.html';if(k.g==='alog'){NXACT('login');let n=0;const t=setInterval(()=>{let a=null;try{a=W.win.NXG('A')}catch(x){}if(a&&a.sha&&localStorage.getItem('nx_admin')){clearInterval(t);setTimeout(()=>top.location.reload(),900)}else if(++n>600)clearInterval(t)},500)}if(k.g==='aplayer')cambiar(false);if(k.g==='aadmin')cambiar(true);
   if(k.g==='out'){if(!confirm('¿Cerrar sesión?'))return;const t=tok();try{localStorage.removeItem('nx_tok');localStorage.removeItem('nx_admin_g')}catch(x){}try{if(t)await NXAPI({action:'logout',token:t})}catch(x){}try{W.win.NXG('U=null')}catch(x){}location.href='login.html'}};
  document.body.appendChild(m)}
 window.NXGEAR=gear;
 document.addEventListener('click',e=>{const g=document.getElementById('nxgear');if(g&&!e.target.closest('#nxgear,.top .icon,#cfg'))g.remove();const b=e.target.closest('.top .icon');if(!b||b.id==='comp'||LOGIN||ADMP)return;e.preventDefault();e.stopPropagation();gear(b)},true);
})();

// sonidos de los botones: todos pasan por el reproductor del contenedor (lista nueva del panel)
NXD.then(()=>{let S;try{S=SND}catch(e){return}if(!S)return;const P=k=>()=>{try{parent.NXSHELL.sfx(k)}catch(e){}};
 S.hover=P('hover');S.tick=P('tick');S.open=P('open');S.close=P('close');window.NXSFX=k=>{try{parent.NXSHELL.sfx(k)}catch(e){}}});
// ===== Sistema de diseño v31: Q / E cambian de pestaña en cualquier sección =====
(()=>{const SEL=['.tabs2 .tb[data-k],.tabs2 .tb[data-v],.tabs2 .tb[data-t],.tabs2 .tb[data-ct]','.ptabs .ptab','#tabs .tb'];
 const bar=()=>{if(document.querySelector('.ar-tabs'))return null;for(const s of SEL){const L=[...document.querySelectorAll(s)].filter(b=>b.offsetParent);if(L.length>1)return L}return null};
 const hint=()=>{const L=bar();if(!L)return;const p=L[0].parentElement;if(!p||p.querySelector('.nxqe'))return;const q=document.createElement('span');q.className='nxqe';q.textContent='Q';const e=q.cloneNode();e.textContent='E';p.insertBefore(q,L[0]);L[L.length-1].after(e)};
 addEventListener('keydown',ev=>{if(ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=(ev.key||'').toLowerCase();if(k!=='q'&&k!=='e')return;const t=ev.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;if(document.querySelector('.modal.on,#modal:not(.hidden),.ar-ov.on'))return;
  const L=bar();if(!L)return;let i=L.findIndex(b=>b.classList.contains('on'));if(i<0)i=0;const n=L[(i+(k==='e'?1:L.length-1))%L.length];if(n){ev.preventDefault();n.click()}});
 if(window.NXD)NXD.then(()=>setTimeout(hint,400));else addEventListener('load',()=>setTimeout(hint,400))})();

// Fondo atenuado y tecla Esc en las secciones
// Esc regresa al Command Center (si hay una ventana abierta, Esc solo la cierra)
(function(){const here=location.pathname.split('/').pop()||'inicio.html';if(['inicio.html','login.html','muro.html','obs.html','companero.html'].includes(here))return;
 const abierta=()=>{const m=document.getElementById('nxsty');if(m){m.remove();return true}try{const g=parent!==window&&parent.document.getElementById('eng');if(g&&!g.getAttribute('aria-hidden'))return true}catch(e){}
  return[...document.querySelectorAll('.on,.open')].some(el=>{const c=getComputedStyle(el);return c.position==='fixed'&&c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>.05&&c.pointerEvents!=='none'&&el.offsetWidth>200&&el.offsetHeight>150})};
 // fondo atenuado en las secciones (como en la demo de la app); el Command Center queda igual
 document.head.insertAdjacentHTML('beforeend','<style>.vig{display:none!important}.bgs::after{content:"";position:absolute;inset:0;z-index:5;pointer-events:none}.bgs::after{background:linear-gradient(90deg,#0b0d10a6,#0b0d1080 60%,#0b0d1066)}</style>');
 window.NXESC=()=>{if(abierta())return;const b=document.querySelector('button.back');if(b)b.click();else NXSALIR(['forja.html','fondos.html','articulos.html'].includes(here)?'admin.html':'inicio.html')};
 addEventListener('keydown',e=>{if(e.key!=='Escape'||e.repeat||e.target.closest&&e.target.closest('input,textarea,select'))return;if(abierta()){if(!document.getElementById('nxsty'))return}else{e.preventDefault();window.NXESC()}},true);
})();
