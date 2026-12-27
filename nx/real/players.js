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
 const L=X.players.map(x=>{const p=x.raw,s=x.s,own=!!X.me&&x.id===X.me.id;
  const fr=Array.isArray(s.from)?+s.from[0]:+s.from||0;
  const achs=T(()=>W.allAch().filter(a=>W.has(p,a,s)).map(a=>({n:a.name,d:X.strip(a.desc||''),rar:ren(a.rar),ic:icon(a),season:a.season||'',auto:!!a.auto,hall:false,title:a.title||''})),[])
   .concat((p.hall||[]).map(h=>({n:h.name,d:X.strip(h.desc||''),rar:ren(h.rar),ic:icon(h),season:h.season||'',auto:false,hall:true,title:h.title||''})));
  const titles=T(()=>W.owned(p).map(t=>({n:t.name,rar:ren(t.rar),from:t.from,season:t.season||'',at:t.at||0})),[]);
  const eq=T(()=>W.eqt(p),null);
  const chal=T(()=>W.pchal(p).map(e=>{const m=e.r?T(()=>W.mset(e.r),[e.r.m]):['participacion'];return{t:e.title,m:m.length?m:['participacion'],sy:!!e.sy,at:!!e.at,season:e.season||'',when:e.when||0,goals:e.goals||[],cat:e.c&&e.c.category||'—'}}),[]);
  const hist=feed.filter(f=>f.p===p.id).sort((a,b)=>b.at-a.at).map(f=>({t:f.t,bt:f.bt||'Desafío',pl:f.pl||0,at:f.at,lib:!!f.lib}));
  const stats=Object.fromEntries(CATS.map(c=>{const n=((ST.n||{})[p.id]||{})[c]||{d:0,r:0};return[c,{v:Math.round((((ST.T||{})[p.id]||{})[c]||0)*10)/10,d:n.d||0,r:n.r||0}]}));
  const tro=T(()=>W.rwOwned(p).filter(r=>r.type==='trofeo'&&!W.isSealed(p,r)).map(r=>({n:r.name,season:r.season||'',ic:r.img&&/^img\//.test(r.img)?`<img src="${X.url(r.img)}" alt="" style="height:38px">`:'🏆'})),[]);
  const vids=(D.videos||[]).filter(v=>v.p===p.id).map(v=>({at:parseInt(String(v.id||'').slice(0,8),36)||0,t:v.title,url:v.url,yt:T(()=>W.ytId(v.url),'')||'',s:v.s||D.season}));
  const c=k=>T(()=>W.cos(p,k),null);
  const mar=c('marco'),bor=c('borde'),col=c('color'),emb=c('emblema'),fon=c('fondo'),efe=c('efecto');
  const embs=T(()=>{const seen=new Set();return W.rwOwned(p).filter(r=>r.type==='emblema'&&!W.isSealed(p,r)).filter(r=>{const k=r.img||r.v;if(!k||seen.has(k))return false;seen.add(k);return true}).map(r=>({id:r.id,n:r.name||'Emblema',season:r.season||'',on:!!emb&&(emb.img||emb.v)===(r.img||r.v),ic:!r.v&&/^img\//.test(r.img||'')?`<img src="${X.url(r.img)}" alt="" style="width:44px;height:44px;object-fit:contain">`:`<span style="font-size:32px">${String(r.v||'✦').slice(0,4).replace(/[<>&]/g,'')}</span>`}))},[]);
  let pass={lv:0,pct:0,claim:0};if(own)T(()=>{const q=W.passXP(p);pass={lv:q.lv,pct:q.pct,claim:W.passCanClaim(p,q).length}});
  return{id:x.id,name:x.name,me:own,xp:x.xp,prest:x.prest,av:{...T(()=>W.avSt(p),RB.def(x.id)),pid:x.id},col:x.color,
   rk:{name:x.rank,c:RKC[x.rank]||'#73dbe4',from:fr,next:Array.isArray(s.next)?s.next:null,lvl:x.lvl},
   title:eq?{n:eq.name,rar:ren(eq.rar)}:null,pl:x.pl,plAll:x.plAll,bonus:+p.bonus||0,n:{platino:0,oro:0,plata:0,bronce:0,participacion:0,...(s.n||{})},medals:x.medals,
   sync:syncs.filter(y=>y.p===p.id).length,atm:+s.atm||0,bal:x.bal,ra:T(()=>W.raU(p),''),achs,titles,chal,hist,stats,tro,embs,vids,
   pens:(D.pens||[]).filter(y=>y.p===p.id).map(y=>({v:y.v,why:y.why,at:y.at})),paused:!!p.paused,
   cos:{marco:mar?[mar.name,'neon']:null,borde:bor?[bor.name,'oro']:null,color:col?[col.name,/^#[0-9a-f]{6}$/i.test(col.v||'')?col.v:'#ff8ad8']:null,emblema:emb?[emb.name,String(emb.v||'✦').slice(0,2)]:null,fondo:fon?fon.name:null,efecto:efe?efe.name:null},
   posts:(()=>{const L=[],mk=b=>{const m=String(b||'').toLowerCase();return['platino','oro','plata','bronce'].find(k=>m.includes(k))||'participacion'};
    hist.forEach(f=>{const t=String(f.t||'').replace(/^Auto · /,'');if(f.lib){L.push({k:'bib',at:f.at,t:t.replace(/^Biblioteca · /,''),rar:String(f.bt||'Común'),pl:f.pl});return}L.push(/^Reto/i.test(t)?{k:'reto',at:f.at,t:t.replace(/^Reto:\s*/,''),pl:f.pl}:{k:/sincron/i.test(t+f.bt)?'sync':'desafio',at:f.at,t,m:mk(f.bt),pl:f.pl,season:''})});
    T(()=>[...(D.grants||[]),...W.raGrants()],[]).filter(g=>g.p===p.id&&g.at).forEach(g=>{const a=(D.achs||[]).find(x=>x.id===g.a);if(a)L.push({k:'logro',at:g.at,t:a.name,d:X.strip(a.desc||''),rar:ren(a.rar),ic:icon(a),title:a.title||''})});
    titles.filter(t=>t.at).forEach(t=>L.push({k:'titulo',at:t.at,t:t.n,rar:t.rar,from:t.from}));
    vids.forEach((v,i)=>L.push({k:'video',at:+v.at||0,t:v.t,yt:v.yt,url:v.url}));
    return L.sort((a,b)=>b.at-a.at)})(),
   rc:{marco:mar,borde:bor,color:col,emblema:emb,fondo:fon,efecto:efe},
   fondoImg:T(()=>{const u=W.pfondo(p);return u?X.url(u):''},''),pass}});
 if(X.me)T(()=>{const o=W.avOwn(X.me.raw);if(o===true)Object.keys(RB.CAT).forEach(k=>RB.CAT[k].forEach((_,i)=>OWNX.add(k+':'+i)));else o.forEach(v=>OWNX.add(v))});
 PL=L;const qp=new URLSearchParams(location.search).get('p'),qq=qp&&L.find(x=>x.name===qp||x.id===qp);cur=qq?qq.id:(X.me&&X.me.id)||L[0].id;render();
});
// el perfil todavía pide el dibujo del robot en varios lugares: si es de un jugador, se entrega su avatar de píxeles
{const o=RB.svg;RB.svg=(a,q)=>a&&a.pid&&window.NXPX?NXPX.html('avatar',a.pid):o(a,q)}
// ===== sitio real: avatar, estilo, títulos, cuenta =====
NXD.then(X=>{if(!X)return;
 const vm=document.getElementById('vmode');if(vm)vm.style.display='none';ADMIN=false;
 const st=document.createElement('style');st.textContent='.pf2{display:none!important}';document.head.appendChild(st);
 document.addEventListener('click',async e=>{const t=e.target;let b;
  const stop=()=>{e.preventDefault();e.stopPropagation()};
  if((b=t.closest('#bedit,#sav,#bav'))&&(b.id!=='bav'||P().me)){stop();return NXAVED.open()}
  if(t.closest('#nxsty'))return;
  if(b=t.closest('[data-eq]')){stop();const[n,r]=b.dataset.eq.split('|'),c=P().title,off=c&&c.n===n&&c.rar===r;return NXACT('ttlset',{n:off?'':n})}
  if(b=t.closest('#aed')){stop();return NXACT('accedit')}
  if(b=t.closest('#ainv')){stop();location.href='holocartas.html';return}
  if(b=t.closest('#gpass')){stop();location.href='pase.html';return}
  if(b=t.closest('#aout')){stop();if(!confirm('¿Cerrar sesión?'))return;const k=localStorage.getItem('nx_tok');localStorage.removeItem('nx_tok');try{await NXAPI({action:'logout',token:k})}catch(x){}try{X.W.win.NXG('U=null')}catch(x){}location.href='login.html';return}
  if(b=t.closest('#bshr')){stop();const u=location.origin+location.pathname+'?p='+encodeURIComponent(P().name);try{await navigator.clipboard.writeText(u);NXTOAST('Enlace del perfil copiado')}catch(x){NXTOAST(u)}return}
 },true);
 // los márgenes de perfil ya no existen: se quita su tarjeta del Estilo
 document.head.insertAdjacentHTML('beforeend','<style>.sc[data-k=borde]{display:none!important}</style>');
 // contadores reales de la pestaña Estilo
 const ov=window.view;window.view=function(){ov.apply(this,arguments);if(TAB!=='Estilo')return;let own=[];try{own=X.W.rwOwned(P().raw||X.me.raw)}catch(e){}const n=t=>own.filter(r=>t==='fx2'?['fondo','efecto'].includes(r.type):r.type===t).length;
  document.querySelectorAll('.sc[data-k]').forEach(b=>{const k=b.dataset.k,sm=b.querySelector('small');if(!sm||k==='titulo')return;const c=n(k);sm.textContent=c===1?'1 desbloqueado':c+' desbloqueados'});
  document.querySelectorAll('.sc[data-k] .dot').forEach(d=>d.remove());let sealed=[];try{sealed=X.W.sealedOf(X.me.raw)}catch(e){}document.querySelectorAll('.sc[data-k]').forEach(b=>{const k=b.dataset.k;if(sealed.some(r=>k==='fx2'?['fondo','efecto'].includes(r.type):r.type===k))b.insertAdjacentHTML('afterbegin','<i class="dot" title="Recompensa sin abrir"></i>')})};
 // al recargar después de un cambio, vuelve al mismo jugador y pestaña
 window.NXKEEP={get:()=>({cur,TAB,MODE}),set:o=>{if(o.cur&&PL.find(p=>p.id===o.cur)){cur=o.cur;TAB=o.TAB||TAB;MODE=o.MODE||MODE;render()}}};
});
// admin: acciones sobre el jugador que estás viendo
NXD.then(X=>{if(!X)return;window.NXADMX=()=>{if(MODE!=='prof')return[];const p=X.W.D.players.find(x=>x.id===cur);if(!p)return[];const n=p.name;return[['🏅 Logros de '+n,'grantsheet',{id:p.id}],['± PL','plp',{id:p.id}],['± Reliquias','rqadj',{id:p.id}],['± XP de pase','passadj',{id:p.id}],['✏️ Renombrar','editp',{id:p.id}],['📷 Foto','foto',{id:p.id}],[p.paused?'▶ Reanudar retos':'⏸ Suspender retos','pausep',{id:p.id}],['⬆ Ascender a prestigio','presti',{id:p.id}],['🗑 Borrar jugador','delp',{id:p.id}]]}});

// ===== cosméticos en rombo: avatar, fondo, nombre y emblema del perfil =====
NXD.then(X=>{if(!X)return;const W=X.W;
 document.head.insertAdjacentHTML('beforeend','<style>.rmb .nxhav{position:absolute;inset:0;z-index:1;display:grid;place-items:center}.rmb>.fr,.rmb>.fi,.rmb>.ring{display:none!important}.rmb .lv{display:none!important}#bpen{display:none!important}.hban.nxcos{background-size:cover!important}.pcd .nxemb{margin-left:4px}</style>');
 const oh=window.hero;window.hero=function(){oh.apply(this,arguments);const p=P();if(!p||!p.rc)return;const r=p.rc,b=document.getElementById('bav');
  if(b){b.insertAdjacentHTML('afterbegin',`<div class="nxhav">${NXCOS.avatar({svg:'<div class="nxpxh" style="width:100%;height:100%"></div>',marco:r.marco,efecto:r.efecto,size:Math.round(b.offsetWidth*1.05)||170})}</div>`);const ph=b.querySelector('.nxpxh');if(ph&&window.NXPX){ph.style.display='grid';ph.style.placeItems='center';NXPX.avatar(ph,{seed:p.id,size:Math.round((ph.clientWidth||140)*.9)})}}
  const bn=document.querySelector('#hero .hban');if(bn&&r.fondo&&!p.fondoImg){bn.className='hban';bn.style.position='relative';bn.insertAdjacentHTML('afterbegin',NXCOS.bgEl(r.fondo))}
  const h=document.querySelector('#hero h2');if(h){const sup=h.querySelector('sup');h.style.color='';h.innerHTML=NXCOS.name(p.name,r.color)+NXCOS.emblem(r.emblema)+(sup?sup.outerHTML:'')}
  const sn=document.getElementById('snow');if(sn)sn.remove()};
 window.react2=function(){const el=document.querySelector('#bav .nxpxh')||document.querySelector('#bav .nxr .i');if(!el)return;try{SND.open()}catch(e){}if(el.animate)el.animate([{transform:'translateY(0)'},{transform:'translateY(-10%)'},{transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.3,1.6,.5,1)'})};
 // nombres con su color en la lista de tarjetas
 const ol=window.listView;if(ol)window.listView=function(){ol.apply(this,arguments);document.querySelectorAll('.pcd').forEach(c=>{const id=c.dataset.id||c.dataset.p,p=PL.find(x=>x.id===id||x.name===(c.querySelector('.nm,.vn,b')||{}).textContent);if(!p||!p.rc)return;const n=c.querySelector('.vn,.nm');if(n&&p.rc.color){n.innerHTML=NXCOS.name(p.name,p.rc.color)}})};
 if(MODE==='prof')render();else if(ol)listView();
 // ===== Estilo con el diseño nuevo =====
 const TYP={marco:['Marco','El marco alrededor de tu avatar.',['marco']],fx2:['Banner y efecto','',['fondo','efecto']],color:['Color de nombre','',['color']],emblema:['Emblema','Junto a tu nombre.',['emblema']],titulo:['Título','Se ve bajo tu nombre.',['titulo']]};
 const css=`#nxsty{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;background:#05070acc;backdrop-filter:blur(8px);padding:16px}#nxsty .b{width:min(860px,100%);max-height:90vh;overflow:auto;background:linear-gradient(180deg,#1c2228,#11161a);border:1px solid #343c43;clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%);padding:22px}
 #nxsty h3{margin:0;font:700 22px 'Space Mono',monospace;text-transform:uppercase}#nxsty .sub{color:#a3adb5;font-size:12px;margin:4px 0 14px}#nxsty .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}#nxsty .tabs button{border:1px solid #343c43;background:#0b0d10;color:#a3adb5;padding:7px 12px;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}#nxsty .tabs button.on{background:var(--amber);color:#1a1306;border-color:var(--amber)}
 #nxsty .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}#nxsty .sit{position:relative;border:1px solid #343c43;background:#0b0d10;cursor:pointer;padding:14px 8px 10px;display:grid;justify-items:center;gap:8px;text-align:center;color:#eef0ec}#nxsty .sit:hover{border-color:var(--amber)}#nxsty .sit.on{border-color:var(--teal,#4fd6b8);box-shadow:0 0 0 1px var(--teal,#4fd6b8)}#nxsty .sit.on::after{content:"✔ PUESTO";position:absolute;top:6px;right:6px;font:800 8px 'Fira Sans',sans-serif;letter-spacing:.14em;color:#4fd6b8}
 #nxsty .sit b{font:700 12px 'Fira Sans',sans-serif}#nxsty .sit small{font:800 8px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase}#nxsty .pv{width:96px;height:96px;display:grid;place-items:center}#nxsty .sealed:not(:has(.nxholo)){filter:grayscale(1) brightness(.6)}#nxsty .x{float:right;border:1px solid #343c43;background:#0b0d10;color:#eef0ec;width:36px;height:36px;cursor:pointer}`;
 const RC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#ffc266','Reliquia':'#ff5c8a','Anomalía':'#ff5c8a'};
 function sty(k){const me=X.me;if(!me)return;const raw=me.raw,p=PL.find(x=>x.id===me.id)||{};let own=[];try{own=W.rwOwned(raw)}catch(e){}const sealed=r=>{try{return W.isSealed(raw,r)}catch(e){return false}},svg=RB.svg(p.av||W.avSt(raw));
  let o=document.getElementById('nxsty');if(!o){o=document.createElement('div');o.id='nxsty';document.body.appendChild(o);const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)}
  const T0=TYP[k],cur=p.rc||{};let items;
  if(k==='titulo'){let ts=[];try{ts=W.owned(raw)}catch(e){}const eq=(()=>{try{return W.eqt(raw)}catch(e){return null}})();items=[{none:1,on:!eq},...ts.map(t=>({t,on:eq&&eq.name===t.name}))];
   o.innerHTML=`<div class="b"><button class="x">✕</button><h3>${T0[0]}</h3><p class="sub">${T0[1]}</p>${tabs(k)}<div class="g">${items.map((x,i)=>x.none?`<button class="sit${x.on?' on':''}" data-tt=""><div class="pv" style="font-size:30px">∅</div><b>Sin título</b></button>`:`<button class="sit${x.on?' on':''}" data-tt="${esc(x.t.name)}"><div class="pv"><span style="font:800 11px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:8px 10px;border:1px solid ${RC[x.t.rar]||'#ffc266'};color:${RC[x.t.rar]||'#ffc266'}">${esc(x.t.name)}</span></div><small style="color:${RC[x.t.rar]||'#a3adb5'}">${esc(x.t.rar==='Reliquia'?'Anomalía':x.t.rar||'')}</small></button>`).join('')}</div></div>`}
  else{const types=T0[2],L=own.filter(r=>types.includes(r.type)),slot=r=>r.type,isOn=r=>{const c=cur[r.type];return c&&c.id===r.id};
   const groups=types.map(t=>({t,none:!cur[t],L:L.filter(r=>r.type===t)}));
   const tl={marco:'Marcos',borde:'Márgenes (ahora marcos)',fondo:'Fondos',efecto:'Efectos',color:'Colores',emblema:'Emblemas'};
   o.innerHTML=`<div class="b"><button class="x">✕</button><h3>${T0[0]}</h3><p class="sub">${T0[1]}</p>${tabs(k)}${groups.map(g=>`${types.length>1?`<p class="sub" style="margin-top:14px;color:var(--amber);font:800 10px 'Fira Sans',sans-serif;letter-spacing:.2em;text-transform:uppercase">${tl[g.t]}</p>`:''}<div class="g">${k==='marco'&&g.t==='borde'?'':`<button class="sit${(k==='marco'?!cur.marco&&!cur.borde:g.none)?' on':''}" data-eq="${g.t}" data-id=""><div class="pv">${g.t==='marco'||g.t==='borde'||g.t==='efecto'?NXCOS.avatar({svg,size:78}):'<span style="font-size:30px">∅</span>'}</div><b>Ninguno</b></button>`}${g.L.map(r=>{const sl=sealed(r);return`<button class="sit${isOn(r)?' on':''}${sl?' sealed':''}" data-eq="${r.type}" data-id="${esc(r.id)}" ${sl?'data-sealed="1"':''}><div class="pv">${sl&&NXMYST()?NXHOLO(r.rar,78):NXCOS.thumb(r,svg,{size:82,name:me.name})}</div><b>${sl&&NXMYST()?'Holocarta '+esc(NXRNAME(r.rar)):esc(r.name||'')}</b><small style="color:${RC[r.rar]||'#a3adb5'}">${sl?'🔒 Ábrela en Holocartas':esc(r.rar==='Reliquia'?'Anomalía':r.rar||'')}</small></button>`}).join('')}</div>`).join('')}${L.length?'':'<p class="sub" style="margin-top:12px">Todavía no tienes objetos de este tipo. Consíguelos en la Tienda, el Pase, eventos y logros.</p>'}</div>`}
  o.onclick=e=>{if(e.target===o||e.target.closest('.x'))return o.remove();const tb=e.target.closest('[data-tab]');if(tb)return sty(tb.dataset.tab);
   const tt=e.target.closest('[data-tt]');if(tt){NXACT('ttlset',{n:tt.dataset.tt});o.remove();return}
   const b=e.target.closest('[data-eq]');if(!b)return;if(b.dataset.sealed){location.href='holocartas.html';return}const t=b.dataset.eq,id=b.dataset.id,u={};
   if(k==='marco'){u.marco=id||'none';u.borde='none'}else u[t]=id||'none';NXEQ(u);o.remove()}}
 function tabs(k){return`<div class="tabs">${Object.entries(TYP).map(([kk,v])=>`<button data-tab="${kk}" class="${kk===k?'on':''}">${v[0]}</button>`).join('')}<button data-tab2="av" onclick="NXAVED.open();document.getElementById('nxsty').remove()">🤖 Avatar</button><button onclick="NXACT('accedit');document.getElementById('nxsty').remove()">⚙ Cuenta</button></div>`}
 window.NXSTY=sty;
 {const qs=new URLSearchParams(location.search).get('sty');if(qs&&X.me&&cur===X.me.id)setTimeout(()=>{try{sty(qs)}catch(e){}},300)}
 document.addEventListener('click',e=>{if(!e.target.closest('#bedp'))return;e.preventDefault();e.stopImmediatePropagation();sty('fx2')},true);
 document.addEventListener('click',e=>{const b=e.target.closest('.sc[data-k]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();sty(b.dataset.k==='borde'?'marco':b.dataset.k)},true);
});
// ===== RetroAchievements en el perfil: lo que está jugando y su avance (Biblioteca) =====
NXD.then(X=>{if(!X)return;const W=X.W,T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const LT=T(()=>W.LIBT,[['Común','#a3adb5',1],['Rara','#5aa9ff',2],['Épica','#b57bff',4],['Nexus','#ffc266',8]]);
 const ago2=t=>{const m=(Date.now()-t)/6e4;return m<60?'hace '+Math.max(1,Math.round(m))+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' d'};
 const E=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 // juegos del jugador, el más reciente primero (si retoma uno viejo, vuelve arriba)
 const games=pid=>{const C=T(()=>W.libCache(),null),M={};T(()=>W.LIBGM,[]).forEach(g=>{M[g.id]=g});T(()=>W.libFeat(),[]).forEach(g=>{M[g.id]=Object.assign({},M[g.id]||{id:g.id,t:g.t,cn:g.cn,na:(g.L||[]).length},{ft:1})});
  const O={};if(C)Object.keys(C.got).filter(k=>k.startsWith(pid+'|')).forEach(k=>{const gid=+k.split('|')[1],got=C.got[k],L=Object.entries(got).map(([a,v])=>({a:+a,...v})).sort((x,y)=>y.at-x.at),g=M[gid]||{id:gid,t:'Juego '+gid,cn:'',na:0};
   O[gid]={g,L,n:L.length,nl:L.length,na:+g.na||0,last:L[0]?L[0].at:0,pl:C.feed.filter(x=>x.p===pid&&x.g===gid).reduce((s,x)=>s+x.pl,0)}});
  const RP=T(()=>W.raProg(pid),{h:[],n:null});
  (RP.h||[]).forEach(([gid,t,cn,na,nh,ls,ns])=>{const sc=!nh&&+ns>0;nh=nh||+ns||0;if(!nh)return;const o=O[gid];if(o){o.n=Math.max(o.n,nh);o.na=o.na||na;o.last=Math.max(o.last,ls*1000);if(!o.g.t||/^Juego \d/.test(o.g.t))o.g={...o.g,t,cn}}else O[gid]={g:{id:gid,t,cn,na,ft:(M[gid]||{}).ft},L:[],n:nh,nl:0,na,last:ls*1000,pl:0,sc}});
  const N=RP.n;if(N&&N.g){const o=O[N.g]||(O[N.g]={g:{id:N.g,t:N.t,cn:N.cn,na:0},L:[],n:0,nl:0,na:0,last:0,pl:0});const r=(N.rec||[]).find(x=>x[0]===N.g);if(r){o.na=o.na||r[4];o.n=Math.max(o.n,r[5])}o.last=Math.max(o.last,N.at||0);o.now=N}
  return Object.values(O).sort((a,b)=>b.last-a.last)};
 const card=(x,big)=>{const pc=x.na?Math.min(100,100*x.n/x.na):0;return`<div class="nxra${big?' nxbig':''}"><div class="h"><span class="cn">${E(x.g.cn||'RetroAchievements')}${x.g.ft?' · <b style="color:#ffc266">★ Destacado</b>':''}</span><span class="t2">${ago2(x.last)}</span></div>
  <b class="gt">${E(x.g.t)}</b>${x.now&&x.now.rp&&Date.now()-x.last<36e5*3?`<span class="rp">🎮 ${E(x.now.rp)}</span>`:''}<div class="bar"><i style="width:${pc}%"></i></div><div class="h"><span>${x.n}${x.na?' / '+x.na:''} logros${x.na?' · '+Math.round(pc)+'%':''}</span>${x.pl?`<span class="pl">+${x.pl} PL</span>`:""}</div>
  ${x.sc?`<span class="old">Jugado en Softcore: no cuenta para la Biblioteca (solo Hardcore da PL)</span>`:x.n>x.nl?`<span class="old">${x.n-x.nl} ${x.n-x.nl===1?'logro conseguido':'logros conseguidos'} antes de la Biblioteca (no dan PL)</span>`:''}<div class="nxch">${x.L.slice(0,big?6:4).map(a=>`<span style="--k:${(LT[a.t]||LT[0])[1]}" title="${E(new Date(a.at).toLocaleString('es-MX'))}">${E(a.n||'Logro')}</span>`).join('')}${x.L.length>(big?6:4)?`<span class="more">+${x.L.length-(big?6:4)}</span>`:''}</div>
  <div class="lk"><a href="https://retroachievements.org/game/${+x.g.id}" target="_blank" rel="noopener">Ver en RetroAchievements ↗</a></div></div>`};
 document.head.insertAdjacentHTML('beforeend',`<style>.nxra{padding:12px 13px;border:1px solid #2a3238;border-left:3px solid #73dbe4;background:linear-gradient(180deg,#141a1ff0,#0e1216f0);display:grid;gap:7px;margin-bottom:10px;align-content:start;align-self:start}.nxrab{display:block;width:100%;grid-column:1/-1}
 .nxra .h{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;color:#9aa6ae}.nxra .cn{font:800 9px 'Fira Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#73dbe4}.nxra .t2{font-size:10.5px}
 .nxra .gt{font:700 15px 'Chakra Petch',sans-serif;color:#fff;line-height:1.2}.nxra.nxbig .gt{font-size:19px}.nxra .bar{height:5px;background:#ffffff12}.nxra .bar i{display:block;height:100%;background:linear-gradient(90deg,#73dbe4,#ffc266)}
 .nxra .pl{color:#ffc266;font-weight:800}.nxra .nxch{display:flex;flex-wrap:wrap;gap:4px}.nxra .nxch span{font:700 10px 'Fira Sans',sans-serif;padding:3px 7px;border:1px solid color-mix(in srgb,var(--k) 55%,transparent);color:var(--k);background:color-mix(in srgb,var(--k) 10%,transparent)}.nxra .nxch .more{--k:#9aa6ae}
 .nxra .rp{font-size:12px;color:#cfe9ec;background:#73dbe414;border-left:2px solid #73dbe4;padding:4px 8px}.nxra .old{font-size:11px;color:#8a959c}.nxra .lk a{font-size:11px;color:#73dbe4;text-decoration:none}.nxrag{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}.nxrah{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0 10px;color:#9aa6ae;font-size:12px}.nxrah b{color:#fff;font:700 15px 'Chakra Petch',sans-serif}</style>`);
 window.NXRAG=p=>({G:games(p.id),card});
 FMAP['RetroAchievements']='ra';
 const v0=window.vMuro;window.vMuro=function(p){let h=v0(p);const G=games(p.id),on=T(()=>W.libStart(),0)||G.length;
  // «Jugando ahora» arriba de la columna derecha
  const now=G[0]?`<div class="wbox"><h4>🕹️ ${G[0]&&Date.now()-G[0].last<36e5*2?'Jugando ahora':'Jugó por última vez'}</h4><div class="wb">${card(G[0])}${G.length>1?`<button class="chp" data-ff="RetroAchievements" style="width:100%">Ver sus ${G.length} juegos →</button>`:''}</div></div>`:'';
  if(now)h=h.replace('<div class="wr">','<div class="wr">'+now);
  if(FF==='RetroAchievements'){const body=G.length?`<div class="nxrah" style="grid-column:1/-1"><b>${G.length} ${G.length===1?'juego':'juegos'} en RetroAchievements</b><span>${G.reduce((s,x)=>s+x.n,0)} logros · +${G.reduce((s,x)=>s+x.pl,0)} PL en la Biblioteca</span></div><div class="nxrab">${card(G[0],1)}</div><div class="nxrag">${G.slice(1).map(x=>card(x)).join('')}</div>`
    :`<p class="empty">${!on?'La Biblioteca de RetroAchievements todavía no está abierta.':!p.ra?'Este jugador todavía no vincula su cuenta de RetroAchievements.':'Todavía no ha conseguido logros en Hardcore desde que abrió la Biblioteca.'}</p>`;
   h=h.replace('<p class="empty">Todavía no hay actividad de este tipo.</p>',body)}
  return h};
 // ---- boosters: los activa cada jugador desde su perfil (el Protector de racha se usa solo) ----
 document.head.insertAdjacentHTML('beforeend',`<style>.nxbs{display:grid;gap:8px}.nxbk{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;padding:8px 10px;border:1px solid #343c43;background:#0b0d10aa}.nxbk.on{border-color:#ffc266;box-shadow:0 0 14px #ffc26633}.nxbk.us{opacity:.5}.nxbk .bi{width:44px;height:44px;display:grid;place-items:center;font-size:24px;background:radial-gradient(circle,#ffc26626,transparent 70%)}.nxbk .bi img{width:100%;height:100%;object-fit:contain}.nxbk b{display:block;font:700 13px 'Fira Sans',sans-serif;color:#eef0ec}.nxbk small{display:block;font-size:11px;color:#8a959c;line-height:1.35}.nxbk .st{font:800 9.5px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#73dbe4}.nxbk.on .st{color:#ffc266}.nxbk button{border:0;cursor:pointer;padding:7px 12px;font:800 10.5px 'Fira Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;background:linear-gradient(90deg,#c9f4f5,#ffc266);color:#1a1306}.nxbsr{font-size:12px;color:#cfd6da;margin:0 0 4px}</style>`);
 const BK=()=>T(()=>W.BKT,{}),left=ms=>{const m=Math.max(1,Math.floor(Math.max(0,ms)/6e4)),h=Math.floor(m/60);return h>=24?Math.floor(h/24)+' d '+(h%24)+' h':h>=1?h+' h '+(m%60)+' min':m+' min'};
 const bbox=p=>{const raw=p.raw||(p.me&&X.me.raw);if(!raw)return'';const L=T(()=>W.bstList(raw),[]),R=T(()=>W.dStreak(raw),null),now=Date.now(),fr=R&&R.fr||[];
  const vis=p.me?L:L.filter(b=>b.k!=='congelar'&&b.act&&now<b.end);if(!vis.length&&!p.me)return'';
  const it=b=>{const used=b.k==='congelar'?(fr.find(f=>f.key===b.key)||{}).used:0,st=b.k==='congelar'?(used?'usado':'listo'):!b.act?'disponible':now<b.end?'activo':'usado',K=BK()[b.k]||['Booster','⚡',''];
   const det=b.k==='pl'?`×${b.m} PL · ${b.h} h`:b.k==='congelar'?'Se usa solo si fallas un día':`${b.h} h`;
   return`<div class="nxbk${st==='activo'?' on':st==='usado'?' us':''}"><div class="bi">${b.img?`<img src="${TE(X.url(b.img))}" alt="">`:K[1]}</div><div><b>${TE(b.name||K[0])}</b><small>${TE(K[0])} · ${det}</small><span class="st">${st==='activo'?'● Activo · quedan '+left(b.end-now):st==='usado'?(b.k==='congelar'?'Usado · salvó tu racha':'Ya se usó'):st==='listo'?'Listo · protege tu racha':'Disponible'}</span></div>${p.me&&st==='disponible'?`<button data-bst="${b.key}">Activar</button>`:''}</div>`};
  return`<div class="wbox"><h4>⚡ Boosters${p.me?'':' activos'}</h4><div class="wb nxbs">${p.me&&R?`<p class="nxbsr">🔥 Racha diaria: <b>${R.cur} ${R.cur===1?'día':'días'}</b>${R.free?` · 🧊 ${R.free} protector${R.free===1?'':'es'}`:''}</p>`:''}${vis.map(it).join('')||'<p class="nxbsr" style="color:#8a959c">Aún no tienes boosters. Se consiguen como recompensa en el pase, eventos, logros o la tienda.</p>'}</div></div>`};
 const TE=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 window.NXBBOX=bbox;
 addEventListener('click',async e=>{const b=e.target.closest('[data-bst]');if(!b)return;e.preventDefault();e.stopPropagation();const raw=X.me.raw,it=T(()=>W.bstList(raw),[]).find(x=>x.key===b.dataset.bst);if(!it)return;const K=BK()[it.k]||['Booster'];
  if(!confirm(`¿Activar «${it.name||K[0]}» ahora?\n\n${K[2]||''}\nDura ${it.h} horas desde este momento y no se puede pausar.`))return;b.disabled=true;b.textContent='…';
  const rid='bst:'+it.key,j=await NXAPI({action:'passclaim',rids:[rid]});if(!j||!j.ok){b.disabled=false;b.textContent='Activar';return NXTOAST('No se pudo activar. Revisa tu conexión e inténtalo de nuevo.')}
  T(()=>W.win.NXG(`PASSC.push({p:${JSON.stringify(raw.id)},r:${JSON.stringify(rid)},at:Date.now()})`));NXTOAST('⚡ ¡Booster activado!');try{SND.open()}catch(_){}try{render()}catch(_){}},true);
 try{render()}catch(e){}
});

// ===== Fase 2: perfil limpio (avatar pixel provisional, racha junto a contadores, boosters en un botón, logros recientes, mascota) =====
NXD.then(X=>{if(!X)return;const W=X.W,T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 PL.forEach(p=>{const raw=X.byId[p.id]&&X.byId[p.id].raw;if(!raw)return;p.raw=raw;const R=T(()=>W.dStreak(raw),null);p.racha=R?R.cur:0;
  p.pets=T(()=>W.petOwned(raw),[]);p.pet=T(()=>W.petEq(raw),null);p.petImg=x=>T(()=>NXPX.png('pet',x.v||x.id),'');
  const now=Date.now();p.bstN=T(()=>W.bstList(raw).filter(b=>b.k!=='congelar'&&(!b.act||now<b.end)).length,0);
  const seen=new Set();p.achR=(p.posts||[]).filter(x=>x.k==='logro').map(x=>p.achs.find(a=>a.n===x.t)).filter(a=>a&&!seen.has(a.n)&&seen.add(a.n));p.achs.slice().reverse().forEach(a=>{if(!seen.has(a.n)){seen.add(a.n);p.achR.push(a)}})});
 const px=seed=>T(()=>NXPX.png('avatar',seed),'');
 const deco=()=>{document.querySelectorAll('.mrm').forEach(m=>{if(m.dataset.px)return;const p=P();if(!p)return;m.dataset.px=1;m.innerHTML=`<span><img src="${px(p.id)}" alt="" style="width:100%;height:100%;image-rendering:pixelated"></span>`});
  document.querySelectorAll('.nxpxp').forEach(e=>{if(e.dataset.on)return;e.dataset.on=1;T(()=>NXPX.pet(e,{seed:e.dataset.seed,size:e.clientWidth||72}))});if(!T(()=>W.petVisible(),false))document.querySelectorAll('.wbox').forEach(b=>{const h=b.querySelector('h4');if(h&&/Mascota/.test(h.textContent))b.remove()});const gp=document.getElementById('gpet');if(gp&&!gp.dataset.on){gp.dataset.on=1;gp.onclick=()=>{try{sessionStorage.setItem('nx_arc','m')}catch(e){}location.href='pase.html'}}
  const bb=document.getElementById('bbst');if(bb&&!bb.dataset.on){bb.dataset.on=1;bb.onclick=()=>{const p=P(),h=T(()=>NXBBOX(p),'');drw('⚡ Boosters',h.replace(/^<div class="wbox"><h4>[^<]*<\/h4>/,'').replace(/<\/div>$/,'')||'<p class="empty">Aún no tienes boosters.</p>')}}};
 const ov=window.view;window.view=function(){ov.apply(this,arguments);deco()};
 const oh=window.hero;window.hero=function(){oh.apply(this,arguments);deco()};
 const ol=window.listView;if(ol)window.listView=function(){ol.apply(this,arguments);document.querySelectorAll('.pcd').forEach(c=>{const id=c.dataset.id;if(!id)return;const av=c.querySelector('.av,.pav,.cav,svg');const box=av&&(av.tagName==='svg'?av.parentElement:av);if(box&&!box.dataset.px){box.dataset.px=1;box.innerHTML=`<img src="${px(id)}" alt="" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated">`}})};
 render()});
