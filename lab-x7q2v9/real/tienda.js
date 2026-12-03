// Tienda con el catálogo REAL del sitio y tu saldo real de Reliquias.
// Las compras son de prueba: no se guardan ni se descuentan en el sitio.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,shop=D.shop||{},now=Date.now();if(!(shop.items||[]).length)return;
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const me=X.me,raw=me.raw;
 ME={name:me.name,lvl:me.lvl+1,rank:me.rank,av:T(()=>W.avSt(raw),ME.av)};
 const own=T(()=>W.rwOwned(raw),[]),key=r=>r.type+'|'+String(r.v);
 const ownK=new Set(own.map(key));
 ITEMS=shop.items.filter(i=>i.rw).map((i,k)=>{const r=i.rw;return{id:k,t:r.type,n:r.name,r:r.rar==='Reliquia'?'Anomalía':(r.rar||'Común'),p:+i.price||0,v:r.v,nw:now-(+i.at||0)<14*864e5?1:0,sync:+i.sync||0,feat:!!i.feat,_k:key(r)}}).filter(x=>TN[x.t]);
 OWN=new Set(ITEMS.filter(x=>ownK.has(x._k)).map(x=>x.id));
 EQ={marco:null,fondo:null,emblema:null,color:null,borde:null,efecto:null};
 Object.keys(EQ).forEach(t=>{const c=T(()=>W.cos(raw,t),null);if(c){const f=ITEMS.find(x=>x._k===key(c));if(f)EQ[t]=f.id}});
 REL=me.bal;SYNC=T(()=>W.allSyncs().filter(x=>x.p===raw.id).length,0);SUBT=shop.t||'Tienda de Reliquias';
 const fe=ITEMS.find(x=>x.feat)||[...ITEMS].sort((a,b)=>b.p-a.p)[0];FEAT=fe.id;
 const seed=Math.floor(now/864e5);DAILY=[];for(let k=0;DAILY.length<4&&k<80;k++){const i=(seed*7+k*13)%ITEMS.length;if(i!==FEAT&&!DAILY.includes(i))DAILY.push(i)}
 WISH=new Set();SEL=null;TRY={};
 boot();
 if(!shop.on){const n=document.createElement('div');n.style.cssText="position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:30;font:600 11px 'Fira Sans',sans-serif;color:#a3adb5;pointer-events:none;text-shadow:0 2px 8px #000";n.innerHTML='ℹ️ La tienda está <b style="color:#ffc266">cerrada</b> en el sitio real. Las compras aquí son de prueba.';document.body.appendChild(n)}
});
