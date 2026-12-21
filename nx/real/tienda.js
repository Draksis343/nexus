// Tienda con el catálogo REAL del sitio y tu saldo real de Reliquias.
// Comprar y equipar usan la lógica real del sitio (se guardan en tu cuenta).
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,shop=D.shop||{},now=Date.now();if(!(shop.items||[]).length)return;
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const me=X.me,raw=me.raw;
 ME={name:me.name,lvl:me.lvl+1,rank:me.rank,av:T(()=>W.avSt(raw),ME.av)};
 const own=T(()=>W.rwOwned(raw),[]),key=r=>r.type+'|'+String(r.v);
 const ownK=new Set(own.map(key));
 const avail=i=>T(()=>W.shopOpen(i),true)||T(()=>W.shopMine(raw.id,i),false);
 ITEMS=shop.items.filter(i=>i.rw&&avail(i)).map((i,k)=>{const r=i.rw;return{id:k,_id:i.id,_it:i,t:r.type,n:r.name,r:r.rar==='Reliquia'?'Anomalía':(r.rar||'Común'),p:T(()=>W.shopPr(i),+i.price||0),o:Math.max(+i.price||0,+i.old||0),v:r.v,nw:now-(+i.at||0)<14*864e5?1:0,sync:+i.sync||0,feat:!!i.feat,_k:key(r)}}).filter(x=>TN[x.t]&&x.t!=='borde');
 {for(const k of ['borde','marco','emblema','avatar']){const bi=TYPES.findIndex(t=>t[0]===k);if(bi>=0)TYPES.splice(bi,1)}} // v31: solo efectos, colores de nombre y fondos
 OWN=new Set(ITEMS.filter(x=>ownK.has(x._k)).map(x=>x.id));
 EQ={marco:null,fondo:null,emblema:null,color:null,borde:null,efecto:null};
 Object.keys(EQ).forEach(t=>{const c=T(()=>W.cos(raw,t),null);if(c){const f=ITEMS.find(x=>x._k===key(c));if(f)EQ[t]=f.id}});
 REL=me.bal;SYNC=T(()=>W.allSyncs().filter(x=>x.p===raw.id).length,0);SUBT=shop.t||'Tienda de Reliquias';
 window.ROTPCT=T(()=>W.shopRot().pct,0);const SD=T(()=>W.shopDaily(now),null),byId=id=>(ITEMS.find(x=>x._id===id)||{}).id;
 const fe=(SD&&SD.feat&&ITEMS.find(x=>x._id===SD.feat.id))||ITEMS.find(x=>x.feat)||[...ITEMS].sort((a,b)=>b.p-a.p)[0];FEAT=fe.id;
 DAILY=SD?SD.daily.map(byId).filter(i=>i!=null&&i!==FEAT):[];if(!SD){const seed=Math.floor(now/864e5);for(let k=0;DAILY.length<4&&k<80;k++){const i=(seed*7+k*13)%ITEMS.length;if(i!==FEAT&&!DAILY.includes(i))DAILY.push(i)}}
 WISH=new Set();SEL=null;TRY={};
 boot();
 // lista de deseos guardada en este dispositivo
 try{WISH=new Set(JSON.parse(localStorage.getItem('nx_wish')||'[]').map(k=>(ITEMS.find(x=>x._id===k)||{}).id).filter(i=>i!=null))}catch(e){}
 setInterval(()=>{try{localStorage.setItem('nx_wish',JSON.stringify([...WISH].map(i=>(ITEMS.find(x=>x.id===i)||{})._id).filter(Boolean)))}catch(e){}},1500);
 // acciones reales
 const rid=x=>{const o=own.find(r=>key(r)===x._k);return o&&o.id};
 document.addEventListener('click',e=>{const b=e.target.closest('#buy,#eqb,#unq');if(!b)return;const x=SEL!=null?ITEMS.find(y=>y.id===SEL):null;if(!x)return;e.preventDefault();e.stopPropagation();
  if(b.id==='buy'){const st=T(()=>W.shopState(x._it,raw),['buy']);if(st[0]!=='buy')return NXTOAST(st[1]||'No se puede comprar ahora.');NXACT('shopbuy',{id:x._id})}
  if(b.id==='eqb'){const r=rid(x);if(!r)return NXTOAST('No encontré ese objeto en tu inventario. Recarga la página.');NXACT('equip',{t:x.t,id:r})}
  if(b.id==='unq')NXACT('equip',{t:x.t,id:''})},true);
 if(!shop.on){const m=document.querySelector('main');if(m)m.innerHTML='<p style="margin:80px auto;max-width:420px;text-align:center;color:var(--muted);font-size:15px">🔒 La tienda todavía no abre. ¡Pronto!</p>'}
});
// admin: artículo elegido
NXD.then(X=>{if(!X)return;window.NXADMX=()=>{const x=SEL!=null?ITEMS.find(y=>y.id===SEL):null;return x?[['✏️ Editar «'+x.n+'»','shopedit',{id:x._id}],['🗑 Quitar de la tienda','shopdel',{id:x._id}]]:[]}});
// cosméticos en rombo: tarjetas y probador con el dibujo nuevo
NXD.then(X=>{if(!X||!window.NXCOS)return;
 const rw=x=>x?{type:x.t,v:x.v,name:x.n,rar:x.r}:null;
 const o1=window.render1;window.render1=function(x,av){if(['marco','borde','efecto','fondo','color','emblema'].includes(x.t))return`<div style="width:100%;height:100%;display:grid;place-items:center">${NXCOS.thumb(rw(x),(window.NXPX&&X.me?NXPX.html('avatar',X.me.id):RB.svg(av||ME.av,{thumb:1})),{size:140,name:ME.name})}</div>`;return o1.apply(this,arguments)};
 const ot=window.tryv;window.tryv=function(){ot.apply(this,arguments);const g=k=>{const v=k in TRY?TRY[k]:EQ[k];return v==null?null:ITEMS.find(x=>x.id===v)},tav=document.querySelector('#tryc .tav');if(!tav)return;
  const av=(()=>{const a=g('avatar');if(!a)return ME.av;const[k,i]=String(a.v).split(':');return{...ME.av,[k]:+i}})();
  const mk=g('marco'),bk=g('borde'),fx=g('efecto'),bg=g('fondo'),cl=g('color'),em=g('emblema');
  tav.innerHTML=NXCOS.avatar({svg:(window.NXPX&&X.me?NXPX.html('avatar',X.me.id):RB.svg(av,{thumb:1})),marco:rw(mk),efecto:rw(fx),size:Math.round(tav.offsetWidth||180)});
  const bgv=document.querySelector('#tryc .bgv');if(bgv){bgv.remove()}const stg=document.querySelector('#tryc .tstage');if(stg&&bg){stg.style.position='relative';stg.insertAdjacentHTML('afterbegin',NXCOS.bgEl(rw(bg)));const tv=stg.querySelector('.tav');if(tv){tv.style.position='relative';tv.style.zIndex=1}}
  const nm=document.querySelector('#tryc .tname b');if(nm){nm.removeAttribute('style');nm.innerHTML=NXCOS.name(ME.name,rw(cl))+NXCOS.emblem(rw(em))}const e2=document.querySelector('#tryc .tname em');if(e2)e2.remove()};
 if(typeof boot==='function')boot();
});
