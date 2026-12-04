// Panel de admin conectado a la lógica real del sitio.
// Cada opción abre el formulario/acción original (se muestra encima) o una lista con botones reales.
NXD.then(X=>{if(!X)return;const W=X.W,Wn=W.win;
 const G=n=>Wn.NXG(n);                 // valor actual dentro del motor
 const DD=()=>G('D');                  // datos vivos (cambian al editar)
 const isA=()=>!!G('A');
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const fd=t=>t?new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'}):'—';
 const run=(a,d)=>NXACT(a,d||{});
 // ---------- sin sesión de admin: pedir acceso ----------
 if(!isA()){$('main').innerHTML=`<div style="position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:20px;pointer-events:none"><div style="max-width:520px;text-align:center;pointer-events:auto"><div style="font-size:42px">🔐</div><h2 style="font:700 24px 'Space Mono',monospace;margin:10px 0">Acceso de administrador</h2><p class="ad-lead">Entra con tu usuario de GitHub, el repositorio y tu token (los mismos que usabas en el sitio anterior). Se guardan solo en este dispositivo.</p><button class="bt y" id="alog" style="margin-top:10px">Entrar como admin</button></div></div>`;
  $('alog').onclick=()=>run('login');const cp=document.querySelector('.top .chip');if(cp)cp.style.visibility='hidden';$('rail').style.visibility='hidden';const sb=document.querySelector('.ad-search,.srch,[id=cpo]');const pb=$('pub');if(pb)pb.style.display='none';
  try{if(sessionStorage.getItem('nx_alog')){sessionStorage.removeItem('nx_alog');NXTOAST('No se pudo abrir el panel con esos datos. Revisa usuario, repositorio y que el token tenga permiso «Contents: Read and write».')}}catch(e){}
  $('alog').addEventListener('click',()=>{try{sessionStorage.setItem('nx_alog','1')}catch(e){}});
  // espera a que el inicio de sesión termine de verdad (token revisado y datos cargados) antes de recargar
  const ok=()=>{try{const a=G('A');return!!(a&&a.sha&&localStorage.getItem('nx_admin'))}catch(e){return false}};
  let pt=null;$('alog').addEventListener('click',()=>{clearInterval(pt);let n=0;pt=setInterval(()=>{if(ok()){clearInterval(pt);location.reload()}else if(++n>120){clearInterval(pt);try{sessionStorage.removeItem('nx_alog')}catch(e){}}},500)});
  window.NXONPING=()=>{if(ok())location.reload()};return}
 try{sessionStorage.removeItem('nx_alog')}catch(e){}
 // ---------- ocultar lo que todavía no existe en el sitio ----------
 const NO=new Set(['rangos','titulos','biblio','tope','sinc','montos','reglas','pago','misiones','misprog','hist','rota','forja','creador','mc','sonidos','equipos','premios']);
 for(let i=IT.length-1;i>=0;i--)if(NO.has(IT[i].id))IT.splice(i,1);
 // ---------- estado real ----------
 const ev0=()=>(DD().events||[]).find(e=>e.cc)||(DD().events||[])[0];
 const tog=()=>{const D=DD();TOG.retoson=!D.retosOff;TOG.trnon=!!(D.trn&&D.trn.on);TOG.shopon=!!(D.shop&&D.shop.on);const e=ev0();TOG.evento=!!(e&&e.cc);TOG.musicaon=!!D.music};
 const todo=()=>{const D=DD();let ev=0,ca=0,re=0,ac=0;ev=T(()=>G('evPend')().length,0);
  ca=(D.duels||[]).filter(d=>{const s=T(()=>G('dst')(d),'');return!['Cumplido','No cumplido','Rechazado'].includes(s)&&T(()=>(G('DUR')[d.id]||{}).u,'')}).length;
  const F=G('FB');re=F&&F.items?F.items.filter(x=>!/^Evidencia/i.test(x.etiqueta||x.tag||'')).length:0;const AC=G('ACC');ac=AC&&AC.items?AC.items.filter(x=>!x.pid&&x.estado!=='bloqueado').length:0;
  TODO.length=0;TODO.push(['evid','📥','Evidencias por revisar',ev,'var(--red)','Videos de desafíos y retos'],['calif','✅','Retos por calificar',ca,'var(--amber)','Ronda '+((D.rounds||{}).cur||'—')],['cuentas','🔑','Cuentas por aprobar',ac,'var(--cyan)',AC&&AC.items?'Cuentas sin jugador':'Abre la lista para revisar'],['recos','💡','Recomendaciones',re,'#b57bff','Buzón de los jugadores']);
  Object.keys(cnt).forEach(k=>delete cnt[k]);cnt.buzon=ev+re;cnt.retos=ca;cnt.jugadores=ac};
 // valores visibles en cada fila
 const vals=()=>{const D=DD(),v=(id,t)=>{const x=BY[id];if(x)x.v=t};
  v('ajtemp',D.season);v('ronda',`Ronda ${(D.rounds||{}).cur||0} de ${(D.rounds||{}).total||0}`);v('tiempo',(D.tl||[]).length+' pines');v('editj',D.players.length+' jugadores');
  v('listad',(D.challenges||[]).filter(c=>c.status!=='Finalizado').length+' activos');v('predef',(D.achs||[]).length+' logros');v('noticias',(D.news||[]).length+' avisos');v('encuestas',(D.polls||[]).length+' encuestas');
  v('videos',(D.videos||[]).length+' videos');v('arts',((D.shop||{}).items||[]).length+' artículos');v('pase',((D.pass||{}).rewards||[]).length+' recompensas');v('nucleo',(D.events||[]).length+' eventos');v('calif',(D.duels||[]).length+' retos en la ronda')};
 // ---------- textos del resumen ----------
 const sea=()=>{const D=DD(),left=D.sEnd?Math.max(0,Math.ceil((D.sEnd-Date.now())/864e5)):null,pc=D.sStart&&D.sEnd?Math.min(100,Math.max(0,(Date.now()-D.sStart)/(D.sEnd-D.sStart)*100)):0;
  const s=document.querySelector('.ad-sea .ad-pn');if(!s)return;s.querySelector('small').textContent=String(D.season||'').split('·')[0].toUpperCase().slice(0,40);s.querySelector('.big').textContent=D.season||'';
  const kv=s.querySelectorAll('.kv b');if(kv[0])kv[0].textContent=left==null?'—':left+' días';if(kv[1])kv[1].textContent=`${(D.rounds||{}).cur||0} / ${(D.rounds||{}).total||0}`;if(kv[2])kv[2].textContent=D.players.length;const b=s.querySelector('.ad-bar i');if(b)b.style.width=pc.toFixed(1)+'%';
  document.querySelectorAll('.ad-sw').forEach(w=>{const t=w.querySelector('[data-t]');if(t&&['misiones','musicaon'].includes(t.dataset.t))w.style.display='none';if(t&&t.dataset.t==='evento'){const e=ev0();w.querySelector('b').textContent='🎉 '+(e?e.title:'Evento')}});
  document.querySelectorAll('.ad-qb[data-o="forja"]').forEach(b=>b.style.display='none')};
 // ---------- barra de publicar ----------
 window.pub=function(){const n=T(()=>G('UNDO').length,0),dirty=!!G('dirty');$('pub').classList.toggle('on',dirty);$('pubn').textContent=dirty?(n?n+(n===1?' cambio sin publicar':' cambios sin publicar'):'Cambios sin publicar'):'';const L=DD().log||[];$('pubt').textContent=dirty&&L.length?'Último: '+L[L.length-1].t:''};
 window.change=function(){};
 $('pubu').onclick=()=>run('undo');$('pubp').onclick=()=>run('publish');
 $('pubv').onclick=()=>{const n=T(()=>G('UNDO').length,0),L=(DD().log||[]).slice(-Math.max(n,1)).reverse();drawer('☁️ Publicación','Cambios sin publicar','Nada de esto lo ven los jugadores hasta que pulses Publicar.',`<div class="ad-list">${L.map((x,i)=>`<div class="ad-row"><span class="ic">${i+1}</span><div class="t"><b>${esc(x.t)}</b><p>${new Date(x.at).toLocaleString('es-MX')}</p></div></div>`).join('')||'<p class="ad-lead">Sin detalle.</p>'}</div>`,`<button class="bt y" data-nx="publish">Publicar todo</button>`)};
 // ---------- cajón ----------
 const drawer=(crumb,title,help,body,foot)=>{$('dwb').innerHTML=`<div class="crumb">${crumb}</div><h3>${title}</h3>${help?`<div class="help">💡 ${help}</div>`:''}<div id="dwc">${body}</div><div class="ad-dwf"><button class="bt" data-x>Cerrar</button>${foot||''}</div>`;$('dw').classList.add('on');$('dw').setAttribute('aria-hidden','false');$('dwb').querySelector('[data-x]').onclick=close};
 const btn=(t,a,d,cls)=>`<button class="bt${cls?' '+cls:''}" data-nx="${a}" ${Object.entries(d||{}).map(([k,v])=>`data-${k}="${esc(v)}"`).join(' ')}>${t}</button>`;
 const rowL=(ic,t,p,acts)=>`<div class="ad-row"><span class="ic">${ic}</span><div class="t"><b>${t}</b>${p?`<p>${p}</p>`:''}</div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${acts}</div></div>`;
 const list=a=>`<div class="ad-list">${a.join('')||'<p class="ad-lead">No hay nada todavía.</p>'}</div>`;
 const frag=h=>`<div class="nxeng nxfrag">${h}</div>`;
 document.head.insertAdjacentHTML('beforeend','<style>.nxfrag .panel{border:1px solid #343c43;background:#11161a;padding:14px;margin:0 0 12px}.nxfrag h2,.nxfrag h3{font:700 15px "Space Mono",monospace;margin:4px 0 10px}.nxfrag .grid,.nxfrag .stack{display:grid;gap:10px}.nxfrag table{width:100%;border-collapse:collapse;font-size:12px}.nxfrag td,.nxfrag th{padding:6px;border-bottom:1px solid #ffffff10;text-align:left}.nxfrag .row,.nxfrag .fl,.nxfrag .mg{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.nxfrag img{max-width:100%}#dwc .ad-row{display:flex!important;flex-wrap:wrap;align-items:center;gap:8px 12px}#dwc .ad-row .t{flex:1 1 220px;min-width:0}#dwc .ad-row>div:last-child{flex:1 1 100%;justify-content:flex-start!important;padding-left:38px}#dwc .ad-row .bt{padding:7px 11px;font-size:10px}</style>');
 // botones de los cajones → acción real
 $('dwb').addEventListener('click',e=>{const b=e.target.closest('[data-nx]');if(!b)return;e.preventDefault();const d={...b.dataset};const a=d.nx;delete d.nx;
  if(a==='__vid')return vidForm(d.i!=null&&d.i!==''?+d.i:null);if(a==='__viddel')return vidDel(+d.i);run(a,d)});
 // ---------- listas reales ----------
 const L={
  tiempo:()=>list((DD().tl||[]).map(t=>rowL('📍',esc(t.name||t.title||'Temporada'),esc(t.state||''),btn('Editar','editt',{id:t.id})+btn('Quitar','delt',{id:t.id},'r'))))+`<div style="margin-top:12px">${btn('＋ Agregar pin','newt',{},'y')}</div>`,
  editj:()=>list(DD().players.map(p=>rowL('👤',esc(p.name)+(p.paused?' <small style="color:#ff9f8f">(retos suspendidos)</small>':''),`PL extra: ${+p.bonus||0}`,btn('Logros','grantsheet',{id:p.id})+btn('± PL','plp',{id:p.id})+btn('± 💎','rqadj',{id:p.id})+btn('± XP pase','passadj',{id:p.id})+btn('Renombrar','editp',{id:p.id})+btn('Foto','foto',{id:p.id})+btn(p.paused?'Reanudar':'Suspender','pausep',{id:p.id})+btn('Borrar','delp',{id:p.id},'r'))))+`<div style="margin-top:12px">${btn('＋ Agregar jugador','newp',{},'y')}</div>`,
  cuentas:()=>{const AC=G('ACC');if(!AC.items&&!AC.loading)T(()=>G('accLoad')());return frag(T(()=>G('accs')(),'')||'<p>Cargando…</p>')},
  listad:()=>{const C=(DD().challenges||[]).slice().sort((a,b)=>(a.status==='Finalizado')-(b.status==='Finalizado')||(+b.start||0)-(+a.start||0));
   return list(C.map(c=>rowL(c.rarity==='Atemporal'?'∞':c.rarity==='Nexus'?'◆':'💠',esc(c.title),`${esc(c.game||'')} · ${esc(c.status||'')} · ${esc(c.rarity||'')}${c.end?' · cierra '+fd(c.end):''}`,btn('Resultados','reg',{c:c.id})+btn('+ Logro','newgoal',{c:c.id})+btn('Editar','editc',{id:c.id})+btn('Borrar','delc',{id:c.id},'r'))))+`<div style="margin-top:12px">${btn('＋ Nuevo desafío','newc',{},'y')}</div>`},
  predef:()=>list((DD().achs||[]).map(a=>rowL('🏅',esc(a.name),`${esc(a.rar||'')} · ${esc(a.desc||'')}`,btn('Editar','edita',{id:a.id})+btn('Borrar','dela',{id:a.id},'r'))))+`<div style="margin-top:12px;display:flex;gap:8px">${btn('＋ Nuevo logro','newa',{},'y')}${btn('⚙ Logros automáticos','amp')}</div>`,
  penal:()=>`<p class="ad-lead">Primero ajusta los montos y luego aplica las penalizaciones pendientes (jugadores que no cumplieron).</p><div style="display:flex;gap:8px">${btn('Montos de penalización','penset')}${btn('Aplicar penalizaciones','penapply',{},'r')}</div>`,
  calif:()=>{const D=DD();return list((D.duels||[]).map(d=>{const s=T(()=>G('dst')(d),d.status||''),ed=T(()=>G('edf')(d),d),r=(T(()=>G('DUR')[d.id],null)||{}),ev=r.u?`<a href="${esc(String(r.u).split('\n')[0])}" target="_blank" rel="noopener">▶ evidencia</a>`:'';
    return rowL('⚔️',`${esc(X.pname(d.a))} reta a ${esc(X.pname(d.b))}`,`${esc(ed.game||'Sin juego')} · ${esc(s)} ${ev}`,btn('Calificar / editar','editd',{id:d.id})+(r.u?btn('Publicar video','vpubd',{id:d.id}):'')+btn('Borrar','deld',{id:d.id},'r'))}))+`<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">${btn('＋ Nuevo reto','newd',{},'y')}${btn('🎲 Generar aleatorios','randd')}${btn('🏁 Terminar ronda','endround',{},'r')}</div>`},
  plazo:()=>`<div style="display:flex;gap:8px;flex-wrap:wrap">${btn('⏳ Plazo para retar','rdf')}${btn('📅 Fecha límite para evidencias','rdl')}</div>`,
  torneos:()=>{const L0=((DD().trn||{}).L)||[];return list(L0.map(t=>rowL('🏆',esc(t.title),`${esc(t.status||'')} · ${esc(t.game||'')}`,btn('Editar','tedit',{id:t.id})+btn('Inscritos','tplayers',{id:t.id})+btn('Armar llaves','tbuild',{id:t.id})+btn('OBS','tobs',{id:t.id})+btn('Borrar','tdel',{id:t.id},'r'))))+`<p class="ad-lead" style="margin-top:10px">El marcador en vivo de un torneo se maneja desde <a href="clasico/#torneos" style="color:#73dbe4">la vista clásica</a>.</p><div style="margin-top:12px">${btn('＋ Nuevo torneo','tnew',{},'y')}</div>`},
  nucleo:()=>list((DD().events||[]).map(e=>rowL('🎉',esc(e.title),`${fd(e.start)} – ${fd(e.end)} · ${(e.core||[]).length} recompensas`,btn('Editar','evedit',{id:e.id})+btn('+ Recompensa','evpz',{id:e.id})+btn(e.cc?'Quitar del inicio':'Poner en el inicio','evcc',{id:e.id})+btn('Música','evmus',{id:e.id})+btn('Borrar','evdel',{id:e.id},'r'))+(e.core||[]).map((z,i)=>rowL('🎁',esc(z.name||z.type),esc(z.rar||''),btn('Editar','evpz',{id:e.id,z:z.id})+btn('Quitar','evpzdel',{id:e.id,z:z.id},'r'))).join('')))+`<div style="margin-top:12px">${btn('＋ Nuevo evento','evnew',{},'y')}</div>`,
  adviento:()=>list((DD().events||[]).filter(e=>e.adv).map(e=>rowL('📅',esc(e.adv.t||'Calendario')+' · '+esc(e.title),`${e.adv.on?'Activo':'Apagado'} · ${Object.keys(e.adv.rw||{}).length} días con regalo`,btn('Configurar','advcfg',{id:e.id})+btn('Ver regalos','advopen',{id:e.id})+btn('Rellenar vacíos','advfill',{id:e.id}))))||'<p class="ad-lead">Ningún evento tiene calendario. Actívalo en «Configurar» de un evento.</p>',
  noticias:()=>list((DD().news||[]).slice().sort((a,b)=>b.at-a.at).map(n=>rowL('📰',esc(n.title),fd(n.at),btn('Editar','editn',{id:n.id})+btn('Borrar','deln',{id:n.id},'r'))))+`<div style="margin-top:12px;display:flex;gap:8px">${btn('＋ Nuevo aviso','newn',{},'y')}${btn('🛠 Notas de actualización','notes')}</div>`,
  encuestas:()=>list((DD().polls||[]).map(q=>rowL('🗳️',esc(q.q||q.title||'Encuesta'),q.closed?'Cerrada':'Abierta',btn('Editar','polled',{id:q.id})+btn(q.closed?'Reabrir':'Cerrar','pollcl',{id:q.id})+btn('Borrar','polldel',{id:q.id},'r'))))+`<div style="margin-top:12px">${btn('＋ Nueva encuesta','polled',{},'y')}</div>`,
  videos:()=>list((DD().videos||[]).slice().reverse().map(v=>{const i=DD().videos.indexOf(v),y=(String(v.url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)||[])[1];
    return`<div class="ad-row vrow"><span class="vth">${y?`<img src="https://i.ytimg.com/vi/${y}/mqdefault.jpg" alt="">`:'▶'}</span><div class="t"><b>${esc(v.title||'Video')}</b><p>${esc(v.tag||'Sin etiqueta')} · ${esc(X.pname(v.p))}${/^d:/.test(v.src||'')?' · subido desde un reto':''}</p></div><div style="display:flex;gap:6px">${btn('Editar','__vid',{i})}${btn('Quitar','__viddel',{i},'r')}</div></div>`}))+`<div style="margin-top:12px">${btn('＋ Compartir video','__vid',{i:''},'y')}</div>`,
  arts:()=>{const I=((DD().shop||{}).items||[]);return list(I.map(it=>rowL(it.feat?'★':'🛒',esc((it.rw||{}).name||'Artículo'),`${esc((it.rw||{}).type||'')} · ${esc((it.rw||{}).rar||'')} · 💎 ${+it.price||0}${+it.sync?' · ✦ '+it.sync:''}`,btn('Editar','shopedit',{id:it.id})+btn('Borrar','shopdel',{id:it.id},'r'))))+`<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">${btn('＋ Nuevo artículo','shopnew',{},'y')}${btn('⚙ Ajustes de la tienda','shopcfg')}</div>`},
  pase:()=>{const P=T(()=>G('PS')(),DD().pass||{});return`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${btn('⚙ Configurar pase (niveles, XP)','passcfg','','y')}${btn('＋ Recompensa','passrw')}${btn('＋ Misión','passmis')}${btn('Reiniciar pase','passreset',{},'r')}</div><div class="ad-sec">Recompensas</div>`+list((P.rewards||[]).slice().sort((a,b)=>(+a.lv||0)-(+b.lv||0)).map(r=>rowL('🎁',`Nv ${T(()=>G('rlv')(r),r.lv)} · ${esc(r.name||r.type)}`,`${esc(r.type)} · ${esc(r.rar||'')}`,btn('Editar','passrw',{id:r.id})+btn('Borrar','passrwdel',{id:r.id},'r'))))+`<div class="ad-sec">Misiones</div>`+list((P.missions||[]).map(m=>rowL('🎯',esc(m.t),`+${m.xp||0} XP`,btn('Editar','passmis',{id:m.id})+btn('Borrar','passmisdel',{id:m.id},'r'))))},
  recos:()=>{const F=G('FB');if(!F.items&&!F.loading)T(()=>G('fbLoad')());return frag(T(()=>G('recs')(),'')||'<p>Cargando…</p>')},
  registro:()=>frag(T(()=>G('registro')(),'')),
  tema:()=>{const cur=DD().theme2||{p:'nexus'},TH=window.NXTHEMES;return`<div class="nxths">${Object.entries(TH).map(([k,t])=>`<button class="nxth${(cur.p||'nexus')===k?' on':''}" data-th="${k}" style="--a:${t.a};--c:${t.c}"><span class="sw"><i></i><i></i></span><b>${esc(t.n)}</b><small>${esc(t.d)}</small></button>`).join('')}</div>
   <div class="ad-sec">Ajuste fino (opcional)</div><div style="display:flex;gap:14px;flex-wrap:wrap"><label class="fl"><span>Color principal</span><input type="color" id="tha" value="${cur.a||(TH[cur.p]||TH.nexus).a}"></label><label class="fl"><span>Color secundario</span><input type="color" id="thc" value="${cur.c||(TH[cur.p]||TH.nexus).c}"></label></div>
   <p class="ad-lead">Se ve al instante aquí; los jugadores lo ven al publicar.</p><div style="display:flex;gap:8px"><button class="bt y" id="thsave">Guardar tema</button><button class="bt" id="thx">Volver al original</button></div>`},
 };
 // tema: vista previa y guardado
 document.head.insertAdjacentHTML('beforeend','<style>.nxths{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:14px}.nxth{text-align:left;border:1px solid #343c43;background:#0b0d10;color:#eef0ec;cursor:pointer;padding:12px;display:grid;gap:4px}.nxth.on{border-color:var(--a);box-shadow:0 0 0 1px var(--a),0 0 18px color-mix(in srgb,var(--a) 30%,transparent)}.nxth .sw{display:flex;gap:4px;margin-bottom:4px}.nxth .sw i{width:22px;height:22px;transform:rotate(45deg) scale(.75);background:var(--a)}.nxth .sw i+i{background:var(--c)}.nxth b{font:700 13px "Space Mono",monospace}.nxth small{font-size:11px;color:#a3adb5}</style>');
 let THP=null;$('dwb').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(b){const t=NXTHEMES[b.dataset.th];THP={p:b.dataset.th};$('tha').value=t.a;$('thc').value=t.c;document.querySelectorAll('.nxth').forEach(x=>x.classList.toggle('on',x===b));NXTHEME(THP);return}
  if(e.target.id==='thsave'){const t=THP||DD().theme2||{p:'nexus'},o={p:t.p||'nexus'},P=NXTHEMES[o.p];if($('tha').value!==P.a)o.a=$('tha').value;if($('thc').value!==P.c)o.c=$('thc').value;NXEDIT(`(()=>{D.theme2=${JSON.stringify(o)};pend='Cambió el tema del sitio';touch()})()`);NXTHEME(o);NXTOAST('Tema guardado. Publica para que lo vean todos.');return}
  if(e.target.id==='thx'){NXEDIT(`(()=>{delete D.theme2;pend='Volvió al tema original';touch()})()`);NXTHEME(null);THP=null}});
 $('dwb').addEventListener('input',e=>{if(e.target.id==='tha'||e.target.id==='thc'){const t=THP||DD().theme2||{p:'nexus'};THP={p:t.p||'nexus',a:$('tha').value,c:$('thc').value};NXTHEME(THP)}});
 // ---------- qué hace cada opción ----------
 const ACT={ajtemp:'settings',ronda:'nextround',trofeos:'trcfg',tarde:'sfix',cerrar:'closes',nuevoj:'newp',nuevod:'newc',nuevol:'newa',emus:'emuedit',nuevor:'newd',random:'randd',nuevot:'tnew',nuevoe:'evnew',push:'pushsend',cosm:'coscat',loot:'lootdemo',ra:'rasetup',arcade:'arcreset',fondo:'bgx',logo:'slogo',pie:'creditedit',musica:'musica',evid:'evpend',publicar:'publish',deshacer:'undo',versiones:'vers',descargar:'dl',xp:'passcfg',rel:'shopcfg'};
 const LIS={tema:'tema',tiempo:'tiempo',editj:'editj',cuentas:'cuentas',listad:'listad',predef:'predef',penal:'penal',calif:'calif',plazo:'plazo',obs:'torneos',nucleo:'nucleo',adviento:'adviento',noticias:'noticias',encuestas:'encuestas',videos:'videos',arts:'arts',pase:'pase',recos:'recos',registro:'registro'};
 const TGA={retoson:'retoson',trnon:'trnon',shopon:'shopon',evento:'evcc'};
 let OPEN=null;
 window.open=function(id){const x=BY[id];if(!x)return;RECENT=[id,...RECENT.filter(r=>r!==id)].slice(0,4);
  if(TGA[id]){const e=ev0();return run(TGA[id],id==='evento'&&e?{id:e.id}:{})}
  if(ACT[id]){if(id==='ronda'&&!confirm('¿Pasar a la siguiente ronda de retos?'))return;return run(ACT[id])}
  if(LIS[id]){OPEN=id;const c=CATS.find(k=>k[0]===x.cat);drawer(`${c[1]} ${c[2]}`,`${x.ic} ${esc(x.n)}`,esc(x.d),L[LIS[id]]());return}
  NXTOAST('Esta opción todavía no está disponible.')};
 // interruptores
 document.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b||!$('main').contains(b))return;e.preventDefault();e.stopPropagation();const k=b.dataset.t;if(TGA[k]){const ev=ev0();run(TGA[k],k==='evento'&&ev?{id:ev.id}:{})}},true);
 const oc=window.close;window.close=function(){OPEN=null;oc()};
 // ---------- videos con etiqueta (se guardan en los datos del sitio) ----------
 const VT=[['Desafío','💠'],['Reto','⚔️'],['Torneo','🏆'],['Evento','🎉'],['Otro','🎬']];
 window.vidForm=function(i){const D=DD(),v=i!=null?D.videos[i]:{title:'',url:'',tag:'Otro',p:''};
  drawer('📰 Noticias y avisos',i!=null?'✏️ Editar video':'🎬 Compartir video','Pega el enlace de YouTube, ponle título y etiqueta, y elige de quién es.',`<label class="fl"><span>Enlace de YouTube</span><input id="vu" value="${esc(v.url||'')}" placeholder="https://youtu.be/…"></label><label class="fl"><span>Título</span><input id="vt" value="${esc(v.title||'')}"></label><label class="fl"><span>Etiqueta</span><select id="vg">${VT.map(([t,ic])=>`<option${(v.tag||'Otro')===t?' selected':''}>${t}</option>`).join('')}</select></label><label class="fl"><span>Jugador</span><select id="vp"><option value="">— Ninguno —</option>${D.players.map(p=>`<option value="${p.id}"${v.p===p.id?' selected':''}>${esc(p.name)}</option>`).join('')}</select></label>`,`<button class="bt y" id="vsave">Guardar</button>`);
  $('vsave').onclick=()=>{const u=$('vu').value.trim(),t=$('vt').value.trim(),g=$('vg').value,p=$('vp').value;if(!/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(u))return NXTOAST('Pega un enlace de YouTube válido.');
   const o=JSON.stringify({i,u,t:t||'Video',g,p});NXEDIT(`(()=>{const o=${o};D.videos=D.videos||[];if(o.i!=null){const v=D.videos[o.i];if(v){v.url=o.u;v.title=o.t;v.tag=o.g;v.p=o.p}}else D.videos.push({id:uid(),p:o.p,s:D.season,url:o.u,title:o.t,tag:o.g,at:Date.now()});pend=(o.i!=null?'Editó':'Compartió')+' el video «'+o.t+'»';touch()})()`);close()}};
 const vidDel=i=>{const v=DD().videos[i];if(!v||!confirm('¿Quitar el video «'+(v.title||'')+'»?'))return;NXEDIT(`(()=>{pend='Quitó un video';D.videos.splice(${i},1);touch()})()`)};
 window.NXEDIT=code=>{try{G(`(()=>{pre=JSON.stringify(D);${code}})()`)}catch(e){NXTOAST('No se pudo guardar.')}};
 // ---------- redibujar cuando cambian los datos ----------
 const redraw=()=>{tog();todo();vals();rail();main();sea();pub();if(OPEN&&$('dw').classList.contains('on')){const c=$('dwc');if(c){const y=$('dwb').scrollTop;c.innerHTML=L[LIS[OPEN]]();$('dwb').scrollTop=y}}};
 window.NXONPING=redraw;
 // chip de arriba
 const ch=document.querySelector('.top .chip b');if(ch){const n=X.me?X.me.name:((G('A')||{}).owner||'Admin');ch.innerHTML=esc(n)}const sm=document.querySelector('.top .chip small');if(sm)sm.innerHTML='Admin · <a href="#" id="alo" style="color:#ff9f8f">salir</a>';
 const alo=$('alo');if(alo)alo.onclick=e=>{e.preventDefault();run('logout');setTimeout(()=>location.reload(),600)};
 redraw();
 addEventListener('beforeunload',e=>{if(G('dirty')){e.preventDefault();e.returnValue=''}});
 // la primera vez carga cuentas y buzón para los contadores
 setTimeout(()=>{T(()=>G('accLoad')());T(()=>G('fbLoad')())},400);
});
