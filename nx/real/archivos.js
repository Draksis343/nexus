// Archivos (antes «Pase de temporada»): Archivo de la temporada, Archivo de mascotas y Archivos anteriores.
// Diseño en columnas: número grande, nombre, rareza, tipo e imagen del objeto; a la izquierda la información del Archivo.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const RCOL={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Legendaria':'#ffc266','Mítica':'#ff6b4a','Reliquia':'#ff5c8a','Anomalía':'#ff5c8a','Nexus':'#ffc266'};
 const TYP={mascota:'Mascota',reliquias:'Reliquias',booster:'Booster',titulo:'Título',trofeo:'Trofeo',emblema:'Emblema',marco:'Marco',fondo:'Fondo de perfil',color:'Color de nombre',efecto:'Efecto de perfil',avatar:'Pieza de avatar',borde:'Margen',objeto:'Objeto',descarga:'Descarga',tarjeta:'Tarjeta'};
 const me=X.me,raw=me&&me.raw;if(!raw)return;
 const pad=n=>String(n).padStart(3,'0'),fmt=n=>Number(n||0).toLocaleString('es-MX');
 const P=T(()=>W.PS(),D.pass||{}),arcN=+(D.archN||0)||Math.max(1,(D.seasons||[]).length);
 const ARC='Archivo '+pad(arcN);
 $('reln').textContent=me.bal;
 const sub=$('arsub');if(sub)sub.textContent=ARC+' · '+(X.season.name||'')+(X.season.left!=null?' · termina en '+X.season.left+' días':'');
 const lvOf=r=>T(()=>W.rlv(r),+r.lv||1);
 let TAB=(()=>{try{return sessionStorage.getItem('nx_arc')||'t'}catch(e){return't'}})();
 const has=id=>T(()=>W.passHas(me.id,id),false);
 const rarOf=r=>({Reliquia:'Nexus','Anomalía':'Nexus',Legendaria:'Nexus','Mítica':'Nexus'}[r.rar]||r.rar||'Común');
 const icon=(r,sm)=>{const t=r.type,sz=sm?64:92;
  if(t==='mascota')return`<div class="pc" data-pet="${esc(r.v||r.id)}" style="width:${sz}px;height:${sz}px"></div>`;
  if(r.img&&/^img\//.test(r.img))return`<img src="${esc(X.url(r.img))}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain;filter:drop-shadow(0 8px 16px #000a)">`;
  if(t==='avatar'&&window.NXAV2&&NXAV2.pieza(r.v))return`<div style="width:${sz}px;height:${sz}px">${NXRW(r)}</div>`;
  if(t==='reliquias')return`<div class="q">💎${+r.v||0}</div>`;
  if(t==='booster')return`<div class="q">⚡${r.v==='pl'?'×'+(+r.bm||2):''}</div>`;
  const g=G[t==='trofeo'||t==='emblema'?'insignia':t]||G.insignia;return`<div class="g">${g}</div>`};
 // una recompensa dentro de un nivel con varias
 const item=(x,got)=>{const rar=rarOf(x);return`<div class="arm" style="--rc:${RCOL[rar]||'#a3adb5'}" title="${esc(x.desc||x.name)}"><div class="im">${icon(x,true)}</div><div><b>${esc(x.name)}${got===true?' ✔':''}</b><small>${esc(TYP[x.type]||'Objeto')} · <em>${esc(rar)}</em></small></div></div>`};
 // ---- columnas ----
 const groups=(rewards,lvf)=>{const by={};rewards.forEach(r=>{const lv=lvf(r);(by[lv]=by[lv]||[]).push(r)});return by};
 const pickMain=L=>L.find(r=>r.type==='mascota')||L.find(r=>r.type==='trofeo')||L.find(r=>r.img)||L.find(r=>r.type!=='reliquias')||L[0];
 function cols(N,by,q,canClaim,mode){let h='';const cur=Math.min(N,q.lv+1);
  for(let lv=1;lv<=N;lv++){const L=by[lv]||[];if(!L.length&&mode!=='t')continue;const r=L.length?pickMain(L):null,got=L.length&&L.every(x=>has(x.id)),un=q.lv>=lv,can=canClaim&&un&&!got&&L.length;
   const rar=r?rarOf(r):'—',rc=RCOL[rar]||'#a3adb5';
   const st=got?'✔ Reclamado':can?`<button data-claim="${L.map(x=>esc(x.id)).join(',')}">Reclamar</button>`:un?'Desbloqueado':`🔒 ${fmt(q.at?q.at(lv):lv*q.per)} ${q.unit||'XP'}`;
   const body=L.length>1?`<div class="multi">${L.map(item).join('')}</div>`:`<div class="t">${esc(r?r.name:'Sin recompensa')}</div><div class="r">${esc(rar)}</div>
    <div class="k">${esc(r?TYP[r.type]||'Objeto':'')}<small>${esc(r&&r.desc?String(r.desc).slice(0,48):'')}</small></div>
    <div class="im">${r?icon(r):''}</div>`;
   h+=`<article class="ar-col${lv===cur&&!got?' cur':''}${got?' got':''}${!un?' lock':''}" data-lv="${lv}" style="--rc:${rc}"><div class="n">${lv}<sup>+</sup></div>${body}<div class="st">${st}</div></article>`}
  return h}
 function arcCols(){const A=(D.passArc||[]).slice().sort((a,b)=>String(a.season||'').localeCompare(String(b.season||''))||(+a.lv||0)-(+b.lv||0));if(!A.length)return'<p class="ar-empty">Todavía no hay Archivos anteriores.</p>';
  const by=new Map();A.forEach(r=>{const k=(r.season||'')+'|'+(+r.lv||0);if(!by.has(k))by.set(k,[]);by.get(k).push(r)});
  return[...by.values()].map(L=>{const r=pickMain(L),n=L.filter(x=>has(x.id)).length,got=n===L.length,rar=rarOf(r),rc=RCOL[rar]||'#a3adb5';
   const body=L.length>1?`<div class="multi">${L.map(x=>item(x,has(x.id))).join('')}</div>`:`<div class="t">${esc(r.name)}</div><div class="r">${esc(rar)}</div><div class="k">${esc(TYP[r.type]||'Objeto')}<small>${esc(r.season||'')}</small></div><div class="im">${icon(r)}</div>`;
   return`<article class="ar-col${got?' got':' lock'}" style="--rc:${rc}"><div class="n">${+r.lv||'—'}<sup>+</sup></div>${body}<div class="st">${got?'✔ Lo tienes':n?`Tienes ${n} de ${L.length}`:'No lo conseguiste'}</div></article>`}).join('')}
 // ---- lado izquierdo ----
 const logo=`<div class="ar-logo"><i></i><div><b>NEXUS <span>ARENA</span></b><small>JUEGA · SUPERA · TRASCIENDE</small></div></div>`;
 const xpBox=(q,label)=>{const u=q.unit||'XP',U=u==='XP'?'XP':u;return q.lv>=q.N?`<div class="ar-xp"><b>${fmt(q.xp)} <small>${U}</small></b><p>¡${label} completo!</p><div class="bar"><i style="width:100%"></i></div></div>`:`<div class="ar-xp"><b>${fmt(q.into)} <small>/ ${fmt(q.per)} ${q.per===1&&u==='logros'?'logro':U}</small></b><p>Te ${q.per-q.into===1?'falta':'faltan'} <b style="font:inherit;color:#fff">${fmt(q.per-q.into)} ${q.per-q.into===1&&u==='logros'?'logro':U}</b> para el nivel ${q.lv+1}${u==='logros'?` · llevas ${fmt(q.xp)} en total`:''}</p><div class="bar"><i style="width:${Math.min(100,q.into/q.per*100)}%"></i></div></div>`};
 function sideT(q){const ms=(P.missions||[]).map(m=>{let v=0;const n=Math.max(1,+m.n||1);v=T(()=>W.misDone(m,raw)?n:(W.misAuto(m)?W.misCount(m,raw):0),0);return{t:m.t,x:+m.xp||0,v:Math.min(v,n),n}});
  return logo+`<div class="ar-name"><small>${ARC}</small><b>${esc(X.season.name||P.name||'Temporada')}</b><em>Nivel ${q.lv} de ${q.N} · ${P.status==='Activo'?'Gratis para todos':esc(P.status||'')}</em></div>`+xpBox(q,'Archivo')+
  `<div><div class="ar-h"><span>Misiones de temporada · ${ms.filter(m=>m.v>=m.n).length}/${ms.length}</span><button id="hq" title="¿Cómo consigo XP?">?</button></div>${ms.map(m=>`<div class="ar-m${m.v>=m.n?' ok':''}"><b>${esc(m.t)}<em>+${m.x} XP</em></b><div class="pb"><i style="width:${m.v/m.n*100}%"></i></div><small>${m.v>=m.n?'✔ Completada':m.v+' / '+m.n}</small></div>`).join('')||'<p style="color:#8a959c;font-size:12px">Sin misiones por ahora.</p>'}</div>`}
 function sideM(q){const own=T(()=>W.petOwned(raw),[]),eq=T(()=>W.petEq(raw),null),cfg=T(()=>W.petCfg(),{});
  return logo+`<div class="ar-name" style="--acc:#4fd6b8"><small>ARCHIVO DE MASCOTAS</small><b>Compañeros de NEXUS</b><em>100 niveles · sin caducidad · a tu ritmo</em></div>`+
  (q.on?xpBox(q,'Archivo de mascotas'):`<div class="ar-xp"><p>El Archivo de mascotas todavía no arranca.</p></div>`)+
  `<div class="ar-h"><span>Tu mascota</span><button id="hq" title="¿Cómo avanzo en el Archivo de mascotas?">?</button></div>
   <div class="ar-pet"><div class="c" id="peq"></div><div><b>${eq?esc(eq.name):'Sin mascota'}</b><small>${eq?'Te acompaña en tu perfil y en tu tarjeta.':'Reclama la del nivel 1 para tener tu primer compañero.'}</small></div></div>
   ${own.length?`<div class="ar-h"><span>Tus mascotas · ${own.length}</span></div><div class="ar-pets">${own.map(r=>`<button data-eq="${esc(r.id)}" class="${eq&&eq.id===r.id?'on':''}" title="${esc(r.name)}"><img src="${T(()=>NXPX.png('pet',r.v||r.id),'')}" alt=""></button>`).join('')}${eq?'<button data-eq="none" title="Guardar mascota" style="color:#8a959c;font-size:16px">✕</button>':''}</div>`:''}`}
 function sideA(){const S=[...new Set((D.passArc||[]).map(r=>r.season||'—'))];return logo+`<div class="ar-name"><small>ARCHIVOS ANTERIORES</small><b>${S.length} ${S.length===1?'archivo':'archivos'}</b><em>${esc(S.join(' · '))}</em></div><p style="color:#8a959c;font-size:12px;line-height:1.5">Lo que se pudo conseguir en temporadas pasadas. Lo que lograste reclamar se queda contigo.</p>`}
 // ---- ventana «?» ----
 const XL={participacion:'Participar en un desafío',bronce:'Núcleo de bronce',plata:'Núcleo de plata',oro:'Núcleo de oro',platino:'Núcleo de platino',reto:'Cumplir un contrato',logro:'Obtener un logro'};
 function help(){const pet=TAB==='m',xp=P.xp||{};
  if(pet){const st=T(()=>W.petCfg().start,0);$('ov').innerHTML=`<div class="bx"><h3>¿Cómo avanzo en el Archivo de mascotas?<button data-x>✕</button></h3>
   <p>Avanza con tus <b>logros</b>, a tu ritmo y sin caducidad: cada logro vale 1. De RetroAchievements solo cuentan los de <b>modo Hardcore</b>; también cuentan los de Steam, los de Minecraft y los logros del sitio. Solo valen los conseguidos desde que se activó el Archivo de mascotas${st?' (el '+new Date(st).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'})+')':''}.</p>
   <div class="xl"><div><span>Niveles 1 – 10</span><b>1 logro por nivel</b></div><div><span>Niveles 11 – 40</span><b>2 logros por nivel</b></div><div><span>Niveles 41 – 70</span><b>3 logros por nivel</b></div><div><span>Niveles 71 – 100</span><b>4 logros por nivel</b></div><div><span>Total para completarlo</span><b>280 logros</b></div></div></div>`;$('ov').classList.add('on');try{SND.open()}catch(e){}return}
  const rows=Object.entries(xp).filter(([k])=>XL[k]).map(([k,v])=>`<div><span>${XL[k]}</span><b>+${v} XP</b></div>`).join('')+'<div><span>Desafíos de eventos y torneos</span><b>Según cada uno</b></div><div><span>Misiones de temporada</span><b>Según cada misión</b></div>';
  $('ov').innerHTML=`<div class="bx"><h3>¿Cómo consigo XP del Archivo?<button data-x>✕</button></h3><p>Todo lo que haces en la liga da XP. Cada ${fmt(T(()=>W.passXP(raw).per,150))} XP subes un nivel y desbloqueas su recompensa. El Archivo termina con la temporada.</p><div class="xl">${rows}</div></div>`;$('ov').classList.add('on');try{SND.open()}catch(e){}}
 $('ov').onclick=e=>{if(e.target.id==='ov'||e.target.closest('[data-x]'))$('ov').classList.remove('on')};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&$('ov').classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();$('ov').classList.remove('on')}},true);
 document.head.insertAdjacentHTML('beforeend',`<style>.ar-col .multi{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;justify-content:center;gap:8px;margin:12px 0;border-top:2px solid #eef0ec;padding-top:8px;scrollbar-width:none}
 .ar-col .arm{display:grid;justify-items:center;text-align:center;gap:3px;padding-bottom:7px;border-bottom:1px solid #ffffff14}.ar-col .arm:last-child{border:0}
 .ar-col .arm .im{flex:none;min-height:66px;height:66px;margin:0}.ar-col .arm .im .g{width:56px;height:56px}.ar-col .arm .im .q{font-size:22px}
 .ar-col .arm b{display:block;font:800 11px/1.2 'Fira Sans',sans-serif;text-transform:uppercase;color:#eef0ec}.ar-col .arm small{font:600 9px 'Fira Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8a959c}.ar-col .arm em{font-style:normal;color:var(--rc)}.ar-col.cur .arm small,.ar-col.cur .arm em{color:#ffffffcc}</style>`);
 // ---- dibujar ----
 const PETV=T(()=>W.petVisible(),false);if(!PETV){const tb=document.querySelector('#tabs [data-t="m"]');if(tb)tb.remove();if(TAB==='m')TAB='t'}
 function draw(){document.querySelectorAll('#tabs .tb').forEach(b=>b.classList.toggle('on',b.dataset.t===TAB));const ar=$('ar');ar.style.setProperty('--acc',TAB==='m'?'#4fd6b8':'#e0475e');
  let q,h,side,can=[];
  if(TAB==='m'){const cfg=T(()=>W.petCfg(),{rewards:[],N:100});q=T(()=>W.petXP(raw),{xp:0,lv:0,per:150,N:100,into:0,on:false});h=cols(100,groups(cfg.rewards,r=>T(()=>W.petRlv(r),+r.lv)),q,q.on,'m');side=sideM(q);can=T(()=>W.petCanClaim(raw,q),[])}
  else if(TAB==='a'){h=arcCols();side=sideA();q=null}
  else{q=T(()=>W.passXP(raw),{xp:0,lv:0,per:150,N:+P.levels||30,into:0});h=cols(q.N,groups((P.rewards||[]).filter(r=>T(()=>W.dispOk(r,'Archivo'),true)),lvOf),q,P.status==='Activo','t');side=sideT(q);can=T(()=>W.passCanClaim(raw,q),[])}
  $('scr').innerHTML=h;$('side').innerHTML=side;
  const ka=$('ka');ka.style.display=TAB==='a'?'none':'';ka.disabled=!can.length;ka.textContent=can.length?`Reclamar todo (${can.length})`:'Nada por reclamar';
  document.querySelectorAll('#scr [data-pet]').forEach(el=>T(()=>NXPX.pet(el,{seed:el.dataset.pet,size:el.clientWidth||92})));
  const pe=$('peq'),eq=TAB==='m'?T(()=>W.petEq(raw),null):null;if(pe&&eq)T(()=>NXPX.pet(pe,{seed:eq.v||eq.id,size:84}));
  if($('hq'))$('hq').onclick=help;
  document.querySelectorAll('[data-claim]').forEach(b=>b.onclick=e=>{e.stopPropagation();const ids=b.dataset.claim.split(',');NXCALL(TAB==='m'?'petClaimDo':'passClaimDo',ids)});
  document.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>NXCALL('petEquip',b.dataset.eq));
  setTimeout(()=>{const c=document.querySelector('.ar-col.cur')||[...document.querySelectorAll('.ar-col:not(.got)')][0];const s=$('scr');if(c)s.scrollLeft=Math.max(0,c.offsetLeft-s.clientWidth/2+c.offsetWidth/2);else s.scrollLeft=0;bar()},30)}
 function bar(){const s=$('scr'),w=s.scrollWidth||1,v=s.clientWidth;$('bar').style.left=(s.scrollLeft/w*100)+'%';$('bar').style.width=Math.min(100,v/w*100)+'%';const n=document.querySelectorAll('#scr .ar-col').length;$('pos').textContent=n?`${n} ${TAB==='a'?'objetos':'niveles'}`:''}
 $('scr').addEventListener('scroll',bar,{passive:true});
 $('scr').addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){$('scr').scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
 $('nl').onclick=()=>{$('scr').scrollLeft-=190*3;try{SND.tick()}catch(e){}};$('nr').onclick=()=>{$('scr').scrollLeft+=190*3;try{SND.tick()}catch(e){}};
 document.querySelectorAll('#tabs .tb').forEach(b=>b.onclick=()=>{TAB=b.dataset.t;try{sessionStorage.setItem('nx_arc',TAB)}catch(e){}try{SND.open()}catch(e){}draw()});
 $('ka').onclick=()=>{if(TAB==='m')NXCALL('petClaimDo',null);else NXCALL('passClaimDo',null)};
 addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;const k=e.key.toLowerCase(),o=PETV?['t','m','a']:['t','a'];if(k==='q'||k==='e'){const i=(o.indexOf(TAB)+(k==='e'?1:o.length-1))%o.length;TAB=o[i];try{sessionStorage.setItem('nx_arc',TAB)}catch(_){}draw()}});
 window.NXONPING=()=>draw();
 draw()});
