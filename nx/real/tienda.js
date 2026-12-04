// Tienda con el catálogo REAL del sitio y tu saldo real de Reliquias.
// Comprar y equipar usan la lógica real del sitio (se guardan en tu cuenta).
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,shop=D.shop||{},now=Date.now();if(!(shop.items||[]).length)return;
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const me=X.me,raw=me.raw;
 ME={name:me.name,lvl:me.lvl+1,rank:me.rank,av:T(()=>W.avSt(raw),ME.av)};
 const own=T(()=>W.rwOwned(raw),[]),key=r=>r.type+'|'+String(r.v);
 const ownK=new Set(own.map(key));
 const avail=i=>T(()=>W.shopOpen(i),true)||T(()=>W.shopMine(raw.id,i),false);
 ITEMS=shop.items.filter(i=>i.rw&&avail(i)).map((i,k)=>{const r=i.rw;return{id:k,_id:i.id,_it:i,t:r.type,n:r.name,r:r.rar==='Reliquia'?'Anomalía':(r.rar||'Común'),p:+i.price||0,v:r.v,nw:now-(+i.at||0)<14*864e5?1:0,sync:+i.sync||0,feat:!!i.feat,_k:key(r)}}).filter(x=>TN[x.t]);
 OWN=new Set(ITEMS.filter(x=>ownK.has(x._k)).map(x=>x.id));
 EQ={marco:null,fondo:null,emblema:null,color:null,borde:null,efecto:null};
 Object.keys(EQ).forEach(t=>{const c=T(()=>W.cos(raw,t),null);if(c){const f=ITEMS.find(x=>x._k===key(c));if(f)EQ[t]=f.id}});
 REL=me.bal;SYNC=T(()=>W.allSyncs().filter(x=>x.p===raw.id).length,0);SUBT=shop.t||'Tienda de Reliquias';
 const fe=ITEMS.find(x=>x.feat)||[...ITEMS].sort((a,b)=>b.p-a.p)[0];FEAT=fe.id;
 const seed=Math.floor(now/864e5);DAILY=[];for(let k=0;DAILY.length<4&&k<80;k++){const i=(seed*7+k*13)%ITEMS.length;if(i!==FEAT&&!DAILY.includes(i))DAILY.push(i)}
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
