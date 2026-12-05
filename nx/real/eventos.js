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
