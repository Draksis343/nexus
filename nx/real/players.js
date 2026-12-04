// Perfil de jugadores con datos REALES (solo lectura)
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D;
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const RKC={Recluta:'#4fd6b8',Rival:'#5aa9ff',Veterano:'#b57bff','Élite':'#73dbe4',Maestro:'#ff7772',Leyenda:'#ffc266'};
 const ren=r=>r==='Reliquia'?'Anomalía':r||'Común';
 const icon=a=>a&&a.icon?(/^img\//.test(a.icon)?`<img src="${X.url(a.icon)}" alt="" style="width:26px;height:26px;object-fit:contain">`:esc(String(a.icon).slice(0,4))):'🏅';
 SEASON=D.season||SEASON;SLOGAN=D.slogan||'';
 const cats=T(()=>W.stCats(),null);if(cats&&cats.length){CATS.length=0;cats.forEach(c=>CATS.push(c))}
 const ST=T(()=>W.stTable(''),{T:{},n:{}});
 const feed=T(()=>W.feed(),[]),syncs=T(()=>W.allSyncs(),[]);
 const L=X.players.map(x=>{const p=x.raw,s=x.s,own=x.id===X.me.id;
  const fr=Array.isArray(s.from)?+s.from[0]:+s.from||0;
  const achs=T(()=>W.allAch().filter(a=>W.has(p,a,s)).map(a=>({n:a.name,d:X.strip(a.desc||''),rar:ren(a.rar),ic:icon(a),season:a.season||'',auto:!!a.auto,hall:false,title:a.title||''})),[])
   .concat((p.hall||[]).map(h=>({n:h.name,d:X.strip(h.desc||''),rar:ren(h.rar),ic:icon(h),season:h.season||'',auto:false,hall:true,title:h.title||''})));
  const titles=T(()=>W.owned(p).map(t=>({n:t.name,rar:ren(t.rar),from:t.from,season:t.season||'',at:t.at||0})),[]);
  const eq=T(()=>W.eqt(p),null);
  const chal=T(()=>W.pchal(p).map(e=>{const m=e.r?T(()=>W.mset(e.r),[e.r.m]):['participacion'];return{t:e.title,m:m.length?m:['participacion'],sy:!!e.sy,at:!!e.at,season:e.season||'',when:e.when||0,goals:e.goals||[],cat:e.c&&e.c.category||'—'}}),[]);
  const hist=feed.filter(f=>f.p===p.id).sort((a,b)=>b.at-a.at).map(f=>({t:f.t,bt:f.bt||'Desafío',pl:f.pl||0,at:f.at}));
  const stats=Object.fromEntries(CATS.map(c=>{const n=((ST.n||{})[p.id]||{})[c]||{d:0,r:0};return[c,{v:Math.round((((ST.T||{})[p.id]||{})[c]||0)*10)/10,d:n.d||0,r:n.r||0}]}));
  const tro=T(()=>W.rwOwned(p).filter(r=>r.type==='trofeo'&&!W.isSealed(p,r)).map(r=>({n:r.name,season:r.season||'',ic:r.img&&/^img\//.test(r.img)?`<img src="${X.url(r.img)}" alt="" style="height:38px">`:'🏆'})),[]);
  const vids=(D.videos||[]).filter(v=>v.p===p.id).map(v=>({at:parseInt(String(v.id||'').slice(0,8),36)||0,t:v.title,url:v.url,yt:T(()=>W.ytId(v.url),'')||'',s:v.s||D.season}));
  const c=k=>T(()=>W.cos(p,k),null);
  const mar=c('marco'),bor=c('borde'),col=c('color'),emb=c('emblema'),fon=c('fondo'),efe=c('efecto');
  let pass={lv:0,pct:0,claim:0};if(own)T(()=>{const q=W.passXP(p);pass={lv:q.lv,pct:q.pct,claim:W.passCanClaim(p,q).length}});
  return{id:x.id,name:x.name,me:own,xp:x.xp,prest:x.prest,av:T(()=>W.avSt(p),RB.def(x.id)),col:x.color,
   rk:{name:x.rank,c:RKC[x.rank]||'#73dbe4',from:fr,next:Array.isArray(s.next)?s.next:null,lvl:x.lvl},
   title:eq?{n:eq.name,rar:ren(eq.rar)}:null,pl:x.pl,plAll:x.plAll,bonus:+p.bonus||0,n:{platino:0,oro:0,plata:0,bronce:0,participacion:0,...(s.n||{})},medals:x.medals,
   sync:syncs.filter(y=>y.p===p.id).length,atm:+s.atm||0,bal:x.bal,ra:T(()=>W.raU(p),''),achs,titles,chal,hist,stats,tro,vids,
   pens:(D.pens||[]).filter(y=>y.p===p.id).map(y=>({v:y.v,why:y.why,at:y.at})),paused:!!p.paused,
   cos:{marco:mar?[mar.name,'neon']:null,borde:bor?[bor.name,'oro']:null,color:col?[col.name,/^#[0-9a-f]{6}$/i.test(col.v||'')?col.v:'#ff8ad8']:null,emblema:emb?[emb.name,String(emb.v||'✦').slice(0,2)]:null,fondo:fon?fon.name:null,efecto:efe?efe.name:null},
   posts:(()=>{const L=[],mk=b=>{const m=String(b||'').toLowerCase();return['platino','oro','plata','bronce'].find(k=>m.includes(k))||'participacion'};
    hist.forEach(f=>{const t=String(f.t||'').replace(/^Auto · /,'');L.push(/^Reto/i.test(t)?{k:'reto',at:f.at,t:t.replace(/^Reto:\s*/,''),pl:f.pl}:{k:/sincron/i.test(t+f.bt)?'sync':'desafio',at:f.at,t,m:mk(f.bt),pl:f.pl,season:''})});
    T(()=>[...(D.grants||[]),...W.raGrants()],[]).filter(g=>g.p===p.id&&g.at).forEach(g=>{const a=(D.achs||[]).find(x=>x.id===g.a);if(a)L.push({k:'logro',at:g.at,t:a.name,d:X.strip(a.desc||''),rar:ren(a.rar),ic:icon(a),title:a.title||''})});
    titles.filter(t=>t.at).forEach(t=>L.push({k:'titulo',at:t.at,t:t.n,rar:t.rar,from:t.from}));
    vids.forEach((v,i)=>L.push({k:'video',at:+v.at||0,t:v.t,yt:v.yt,url:v.url}));
    return L.sort((a,b)=>b.at-a.at)})(),
   fondoImg:T(()=>{const u=W.pfondo(p);return u?X.url(u):''},''),pass}});
 T(()=>{const o=W.avOwn(X.me.raw);if(o===true)Object.keys(RB.CAT).forEach(k=>RB.CAT[k].forEach((_,i)=>OWNX.add(k+':'+i)));else o.forEach(v=>OWNX.add(v))});
 PL=L;const qp=new URLSearchParams(location.search).get('p'),qq=qp&&L.find(x=>x.name===qp||x.id===qp);cur=qq?qq.id:(X.me&&X.me.id)||L[0].id;render();
});
// ===== sitio real: avatar, estilo, títulos, cuenta =====
NXD.then(X=>{if(!X)return;
 const vm=document.getElementById('vmode');if(vm)vm.style.display='none';ADMIN=false;
 const st=document.createElement('style');st.textContent='.pf2{display:none!important}';document.head.appendChild(st);
 document.addEventListener('click',async e=>{const t=e.target;let b;
  const stop=()=>{e.preventDefault();e.stopPropagation()};
  if(b=t.closest('#bedit,#sav')){stop();return NXACT('rbedit')}
  if(b=t.closest('.sc[data-k]')){stop();return NXACT('stysheet',{k:b.dataset.k})}
  if(b=t.closest('[data-eq]')){stop();const[n,r]=b.dataset.eq.split('|'),c=P().title,off=c&&c.n===n&&c.rar===r;return NXACT('ttlset',{n:off?'':n})}
  if(b=t.closest('#aed')){stop();return NXACT('accedit')}
  if(b=t.closest('#ainv')){stop();location.href='holocartas.html';return}
  if(b=t.closest('#gpass')){stop();location.href='pase.html';return}
  if(b=t.closest('#aout')){stop();if(!confirm('¿Cerrar sesión?'))return;const k=localStorage.getItem('nx_tok');localStorage.removeItem('nx_tok');try{await NXAPI({action:'logout',token:k})}catch(x){}try{X.W.win.NXG('U=null')}catch(x){}location.href='login.html';return}
  if(b=t.closest('#bshr')){stop();const u=location.origin+location.pathname+'?p='+encodeURIComponent(P().name);try{await navigator.clipboard.writeText(u);NXTOAST('Enlace del perfil copiado')}catch(x){NXTOAST(u)}return}
 },true);
 // contadores reales de la pestaña Estilo
 const ov=window.view;window.view=function(){ov.apply(this,arguments);if(TAB!=='Estilo')return;let own=[];try{own=X.W.rwOwned(P().raw||X.me.raw)}catch(e){}const n=t=>own.filter(r=>t==='fx2'?['fondo','efecto'].includes(r.type):r.type===t).length;
  document.querySelectorAll('.sc[data-k]').forEach(b=>{const k=b.dataset.k,sm=b.querySelector('small');if(!sm||k==='titulo')return;const c=n(k);sm.textContent=c===1?'1 desbloqueado':c+' desbloqueados'});
  document.querySelectorAll('.sc[data-k] .dot').forEach(d=>d.remove());let sealed=[];try{sealed=X.W.sealedOf(X.me.raw)}catch(e){}document.querySelectorAll('.sc[data-k]').forEach(b=>{const k=b.dataset.k;if(sealed.some(r=>k==='fx2'?['fondo','efecto'].includes(r.type):r.type===k))b.insertAdjacentHTML('afterbegin','<i class="dot" title="Recompensa sin abrir"></i>')})};
 // al recargar después de un cambio, vuelve al mismo jugador y pestaña
 window.NXKEEP={get:()=>({cur,TAB,MODE}),set:o=>{if(o.cur&&PL.find(p=>p.id===o.cur)){cur=o.cur;TAB=o.TAB||TAB;MODE=o.MODE||MODE;render()}}};
});
// admin: acciones sobre el jugador que estás viendo
NXD.then(X=>{if(!X)return;window.NXADMX=()=>{if(MODE!=='prof')return[];const p=X.W.D.players.find(x=>x.id===cur);if(!p)return[];const n=p.name;return[['🏅 Logros de '+n,'grantsheet',{id:p.id}],['± PL','plp',{id:p.id}],['± Reliquias','rqadj',{id:p.id}],['± XP de pase','passadj',{id:p.id}],['✏️ Renombrar','editp',{id:p.id}],['📷 Foto','foto',{id:p.id}],[p.paused?'▶ Reanudar retos':'⏸ Suspender retos','pausep',{id:p.id}],['⬆ Ascender a prestigio','presti',{id:p.id}],['🗑 Borrar jugador','delp',{id:p.id}]]}});
