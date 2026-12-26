// Eventos de temporada con datos REALES (solo lectura)
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,L=D.events||[];if(!L.length)return;
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const PL2=X.players.map(p=>({id:p.id,name:p.name,av:T(()=>W.avSt(p.raw),RB.def(p.id)),c:p.color}));
 PLY.length=0;PL2.forEach(p=>PLY.push(p));ME={id:X.me.id,name:X.me.name};
 const AI=['🏅','❄️','🔥','🎄','🧶','🏠','⭐','🎁'];
 EVS=L.map(e=>{const done={};T(()=>W.evDoneL(e),[]).forEach(x=>{const id=String(x.k).split(':')[1];(done[id]=done[id]||[]).push(x.p)});
  let adv=null;if(e.adv&&e.adv.on){const n=T(()=>W.advN(e),+e.adv.n||31),raw=T(()=>W.advRaw(e,Date.now()),0),got=[];for(let k=1;k<=n;k++)if(T(()=>W.advGot(e,X.me.id,k),false))got.push(k);adv={n,s:Date.now()-(raw-1)*864e5,got}}
  return{id:e.id,title:e.title,sub:e.sub||'',color:/^#[0-9a-f]{6}$/i.test(e.color||'')?e.color:'#ff4d6d',img:e.img?X.url(e.img):'',bg:'linear-gradient(160deg,#1b3a52,#0b1520)',
   start:+e.start||0,end:+e.end||0,season:e.season||'',snow:/winter|navid|invier/i.test(e.title+' '+(e.sub||'')),desc:X.strip(e.desc||''),
   ch:(e.ch||[]).map(c=>({id:c.id,name:c.name,desc:c.desc||'',dif:c.dif||'Medio',pl:+c.pl||0,xp:+c.xp||0})),
   ac:(e.ac||[]).map((a,i)=>({id:a.id,name:a.name,desc:a.desc||'',rar:a.rar||'Común',pl:+a.pl||0,xp:+a.xp||0,i:AI[i%AI.length]})),
   core:T(()=>W.evCore(e),e.core||[]).map(z=>({type:z.type,name:z.name,rar:z.rar||'Épica',v:z.v})),
   parts:T(()=>W.evParts(e),[]),done,adv,mcip:e.mcip||'',links:e.links||[]}});
 const live=EVS.find(e=>st(e)==='En curso')||EVS[0];CUR=live.id;TAB=null;render();
});
// acciones reales: participar, salir y reclamar el regalo del día
NXD.then(X=>{if(!X)return;const W=X.W;
 document.addEventListener('click',e=>{const b=e.target.closest('#join,#leave,#advc');if(!b)return;e.preventDefault();e.stopPropagation();
  const ev=(X.D.events||[]).find(x=>x.id===CUR);if(!ev)return;
  if(b.id==='join')NXACT('evjoin',{id:ev.id});
  if(b.id==='leave')NXACT('evleave',{id:ev.id});
  if(b.id==='advc'){let k=0;try{k=W.advToday(ev)}catch(x){}NXACT('advclaim',{id:ev.id,d:k})}},true);
});
// holocartas del evento con la vista real de cada recompensa
NXD.then(X=>{if(!X)return;const st=document.createElement('style');st.textContent='.hc .hi.nxr{width:96px;height:96px}.hc .hi.nxr::before{display:none}.hc .hi.nxr .nxcos>*{transform:scale(1.15)}';document.head.appendChild(st);
 const paint=()=>{const e=(X.D.events||[]).find(x=>x.id===CUR);if(!e)return;let core=[];try{core=X.W.evCore(e)}catch(x){core=e.core||[]}
  let mine=new Set();try{const raw=X.me&&X.me.raw;if(raw)X.W.rwOwned(raw).forEach(r=>{if(r.ev===e.id&&!X.W.isSealed(raw,r))mine.add(String(r.id))})}catch(x){}const my=window.NXMYST&&NXMYST();
  document.querySelectorAll('.holo .hc').forEach((c,i)=>{const r=core[i],hi=c.querySelector('.hi');if(!r||!hi)return;
   if(my&&!mine.has('ev-'+e.id+'-'+r.id)){hi.classList.add('nxr');hi.innerHTML=NXHOLO(r.rar,84);c.title='Holocarta '+NXRNAME(r.rar);const b=c.querySelector('.hn b');if(b)b.textContent='Holocarta sorpresa';return}
   const h=NXRW(r);if(h){hi.classList.add('nxr');hi.innerHTML=h}})};
 const od=window.detail;window.detail=function(e){od(e);paint()};paint()});
// admin: evento abierto
NXD.then(X=>{if(!X)return;window.NXADMX=()=>{const e=(X.W.D.events||[]).find(x=>x.id===CUR);if(!e)return[];return[['✏️ Editar «'+e.title+'»','evedit',{id:e.id}],['🎁 Agregar recompensa','evpz',{id:e.id}],['📅 Calendario de adviento','advcfg',{id:e.id}],['💎 Rellenar días vacíos','advfill',{id:e.id}],['🎵 Música del evento','evmus',{id:e.id}],[e.cc?'Quitar del inicio':'Poner en el inicio','evcc',{id:e.id}],['🗑 Borrar evento','evdel',{id:e.id}]]}});
// ===== Eventos «plano técnico»: los pasados son franjas que se abren; el que está en curso muestra sus logros en la misma rejilla (nx/evlog.js) =====
NXD.then(X=>{if(!X||!window.NXEVL)return;const V=NXEVL,me=X.me&&X.me.id,ev=id=>V.leer(X).find(e=>e.id===id);
 const pinta=()=>{const y=$('scr').scrollTop;render();$('scr').scrollTop=y};V.pinta(pinta);V.abre=id=>{CUR=id};
 const od=window.detail;window.detail=function(e){od(e);const d=ev(e.id),S=$('scr'),q=s=>S.querySelector(s);
  const pr=q('.prog');if(pr&&d){const n=V.got(d,me),t=d.L.length;pr.outerHTML=t?`<div class="evpr"><small>Tu progreso</small><b>${n}<i>/${t}</i></b><span class="evsg">${t<=30?d.L.map((_,j)=>`<i class="${j<n?'y':''}"></i>`).join(''):''}</span></div>`:''}
  const a=q('.track'),b=q('.ach'),s1=a&&a.closest('.sec'),s2=b&&b.closest('.sec'),main=q('.grid>div');[s1,s2].forEach(s=>s&&s.remove());
  if(d&&main&&(d.L.length||d.veil))main.insertAdjacentHTML('afterbegin',`<div class="sec"><div class="shd"><h3>Desafíos y logros</h3></div>${V.cuerpo(d,me)}</div>`);
  if(d&&d.veil){const h=q('.holo');if(h)h.closest('.sec').remove()}
  S.querySelectorAll('.pan h4').forEach(h=>{if(/Cómo funciona/.test(h.textContent))h.closest('.pan').remove()});
  S.querySelectorAll('.shd h3,.pan h4').forEach(h=>{const t=h.firstChild;if(t&&t.nodeType===3)t.textContent=t.textContent.replace(/^[^\p{L}¿¡]+/u,'')})};
 const pas=()=>EVS.filter(e=>st(e)==='Finalizado').sort((a,b)=>b.end-a.end);
 window.render=function(){sw();const c=EVS.find(x=>x.id===CUR),k=TAB||(c?st(c):'En curso');
  if(k==='Finalizado'){V.leer(X);const L=pas();$('scr').innerHTML=L.length?`<div class="evps">${L.map(e=>V.franja(V.all().find(q=>q.id===e.id),me)).join('')}</div>`:'<p class="empty">Todavía no hay eventos pasados.</p>';return}
  if(TAB){list();return}document.documentElement.style.setProperty('--ev','#ffc266');detail(c)};
 // al recargar por un cambio propio, vuelve a donde estaba
 window.NXKEEP={get:()=>({CUR,TAB,op:V.ST.op,sel:V.ST.sel}),set:o=>{if(EVS.some(e=>e.id===o.CUR))CUR=o.CUR;TAB=o.TAB||null;Object.assign(V.ST.op,o.op);Object.assign(V.ST.sel,o.sel);render()}};
 document.head.insertAdjacentHTML('beforeend',`<style>
 .ep::before{background:none}.scr{padding-top:4px}
 html body .hero{min-height:270px;border:0;background:#14191de6;clip-path:none;align-items:end}html body .hero .bg{opacity:.75}html body .hero:hover .bg{transform:none}
 .hero h2{font-size:clamp(38px,5vw,64px);text-shadow:none}.hero .dt{font-size:11px;letter-spacing:.1em;text-transform:none}.hero .cd b{color:#eef0ec!important;text-shadow:none!important}.hero .cd em{font-size:10px}
 html body .hero .bt{clip-path:none!important;box-shadow:none!important}html body .hero .bt.y{background:#ffc266!important;border-color:#ffc266!important;color:#1a1306!important}
 .evpr{justify-self:end;text-align:right}.evpr small{display:block;font:700 11px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#cfd6da}.evpr b{font:700 56px/1.05 'Space Mono',monospace;letter-spacing:-.06em}.evpr b i{font-style:normal;color:#a3adb5}.evpr .evsg{margin-top:4px}.evpr .evsg i.y{background:#ffc266}
 .shd h3{font-size:16px;letter-spacing:-.03em}.shd small,.pan h4 small{font-size:11px;letter-spacing:.06em;text-transform:none}.pan h4{font-size:13px}html body .pan::after,html body .pan::before{display:none!important}
 html body .evc{clip-path:none;height:150px}.evps{padding-top:6px}
 @media(max-width:1150px){.evpr{justify-self:start;text-align:left}.evpr .evsg{justify-content:flex-start}}
 </style>`);
 render()});
