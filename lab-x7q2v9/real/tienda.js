// Tienda con el catálogo REAL del sitio (165 objetos) y tu saldo real de Reliquias.
// Las compras son de prueba: no se guardan ni se descuentan en el sitio.
NXD.then(X=>{if(!X)return;const D=X.D,shop=D.shop||{},now=Date.now();if(!(shop.items||[]).length)return;
 RAR['Nexus']='#d9b95b';RO['Nexus']=1;
 const kw=(v,m,d)=>{v=String(v||'').toLowerCase();for(const[k,c]of m)if(v.includes(k))return c;return d};
 const COL=[['solar','#ffc266'],['oro','#ffc266'],['dorad','#ffc266'],['amatista','#b57bff'],['esmeralda','#3ddc84'],['zafiro','#4a8cff'],['rubi','#ff4d4d'],['rubí','#ff4d4d'],['cristal','#c4f0ff'],['hielo','#9fe7ef'],['escarcha','#9fe7ef'],['fuego','#ff8a3d'],['infierno','#ff6b4a'],['nexus','#73dbe4'],['neon','#ff6bc6'],['neón','#ff6bc6'],['plata','#c9d1d8'],['acero','#a3adb5'],['galax','#b57bff'],['plasma','#ff6bc6'],['tormenta','#5aa9ff'],['prisma','#ff9ad5'],['laurel','#3ddc84'],['navid','#ff4d4d'],['luces','#ffc266'],['portal','#b57bff'],['brujula','#d9b95b'],['galleta','#c98a2a'],['gloria','#ffc266']];
 const BGS=[['galax','radial-gradient(circle at 70% 30%,#b57bff66,transparent 50%),radial-gradient(circle at 20% 80%,#5aa9ff55,transparent 50%),#0b0a1a'],['aurora','linear-gradient(135deg,#0b2b2a,#1c4b5a 40%,#3ddc84 75%,#73dbe4)'],['plasma','linear-gradient(135deg,#2a0b3a,#ff6bc6 60%,#ffc266)'],['fuego','linear-gradient(180deg,#2a0b0b,#ff6b3a 70%,#ffc266)'],['holo','linear-gradient(120deg,#73dbe4,#ff6bc6,#ffc266,#73dbe4)'],['oro','repeating-conic-gradient(from 0deg at 50% 100%,#ffc26655 0 8deg,transparent 8deg 18deg),#2a1d05'],['nieve','repeating-linear-gradient(115deg,#ffffff18 0 2px,transparent 2px 22px),linear-gradient(135deg,#9fe7ef,#2a5a7a 60%,#0b1a24)']];
 const SVG=t=>({borde:'⭕',efecto:'✨',avatar:'🤖'}[t]||'🎁');
 const L=shop.items.filter(i=>i.rw).map(i=>({rw:i.rw,price:+i.price||0,feat:!!i.feat,at:+i.at||0,stock:+i.stock||0,sync:+i.sync||0}));
 const T={marco:'frame',fondo:'bg',emblema:'badge',color:'name',borde:'borde',efecto:'efecto',avatar:'avatar'};
 let fi=L.findIndex(x=>x.feat);if(fi<0){let b=0;L.forEach((x,i)=>{if(x.price>L[b].price)b=i});fi=b}
 const f=L.splice(fi,1)[0];L.splice(5,0,f);
 ITEMS.length=0;L.forEach((x,i)=>{const r=x.rw,t=T[r.type]||r.type,o={id:i,t,n:r.name,r:r.rar||'Común',p:x.price,d:r.desc||({frame:'Marco de perfil.',bg:'Fondo de tarjeta de Player.',badge:'Emblema junto a tu nombre.',name:'Color de tu nombre.',borde:'Margen de tu foto.',efecto:'Efecto animado en tu perfil.',avatar:'Pieza para tu robot.'}[t]||''),new:now-x.at<14*864e5?1:0};
  const c=kw(r.v+' '+r.name,COL,{'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#ffc266'}[o.r]);
  if(t==='frame')Object.assign(o,{f1:c,f2:o.r==='Nexus'||o.r==='Épica'?c+'88':'',bw:o.r==='Nexus'?'5px':o.r==='Épica'?'4px':'3px',crown:o.r==='Nexus'?1:0});
  if(t==='bg')o.bg=kw(r.v,BGS,`linear-gradient(135deg,${c}55,#0b0d10)`);
  if(t==='badge')Object.assign(o,{b1:c,e:r.v||'★'});
  if(t==='name')o.ng=/^#/.test(r.v)?`linear-gradient(90deg,${r.v},${r.v})`:'linear-gradient(90deg,#ffc266,#ff6bc6,#73dbe4)';
  if(x.sync)o.d+=` Requiere ${x.sync} medalla${x.sync>1?'s':''} de Sincronía.`;
  ITEMS.push(o)});
 // categorías del sitio
 CAT.length=0;[['all','Todo'],['frame','Marcos'],['bg','Fondos'],['badge','Emblemas'],['name','Color de nombre'],['borde','Margen de foto'],['efecto','Efectos'],['avatar','Piezas de robot']].forEach(c=>CAT.push(c));
 const opv=pv;window.pv=function(x,big){if(['borde','efecto','avatar'].includes(x.t)){const c=kw(x.n,COL,'#73dbe4');return x.t==='borde'?`<div style="width:54%;aspect-ratio:1;border-radius:50%;border:4px solid ${c};box-shadow:0 0 16px ${c};display:grid;place-items:center;font:700 14px 'Space Mono',monospace;color:${c}">DR</div>`:`<div style="font-size:42px;filter:drop-shadow(0 0 12px ${c})">${SVG(x.t)}</div>`}return opv(x,big)};
 // rotación diaria (cambia cada día) y sin ofertas inventadas
 const seed=Math.floor(now/864e5);DAILY.length=0;for(let k=0;DAILY.length<4&&k<50;k++){const i=(seed*7+k*13)%ITEMS.length;if(i!==5&&!DAILY.includes(i))DAILY.push(i)}
 Object.keys(SALE).forEach(k=>delete SALE[k]);
 OWN=new Set();EQ={frame:null,bg:null,badge:null,name:null,title:null};REL=X.me.bal;$('rel').textContent=REL;
 const t=document.querySelector('.ttl small');if(t)t.textContent=shop.t||'Gasta tus Reliquias';
 document.querySelector('.mainz').insertAdjacentHTML('beforebegin','');
 const opb=probe;window.probe=function(){opb();const lv=document.querySelector('#pcard .lv');if(lv)lv.textContent=`NV ${X.me.lvl} · ${X.me.rank}`;const n=document.querySelector('#pcard .nc');if(n)n.textContent=X.me.name};
 tabs();main();probe();sel2();wish();
 const m=$('main');m.insertAdjacentHTML('afterbegin',`<div style="margin:0 0 12px;padding:10px 14px;border:1px dashed #73dbe466;background:#73dbe40d;color:#cfd6da;font-size:12.5px">🛒 Catálogo real del sitio · ${ITEMS.length} objetos${shop.on?'':' · la tienda está <b>cerrada</b> para los jugadores'}. Las compras aquí son de prueba y no gastan tus Reliquias.</div>`);
 const om=main;window.main=function(){om();const fe=document.querySelector('.feat'),F=ITEMS[5];if(fe&&F){const h=fe.querySelector('h2');if(h)h.textContent=F.n;const k=fe.querySelector('.lbl.k');if(k){k.textContent=F.r+(F.new?' · nuevo':'');k.style.setProperty('--k',RAR[F.r])}}if(!$('main').querySelector('.nxinfo')){$('main').insertAdjacentHTML('afterbegin',`<div class="nxinfo" style="margin:0 0 12px;padding:10px 14px;border:1px dashed #73dbe466;background:#73dbe40d;color:#cfd6da;font-size:12.5px">🛒 Catálogo real del sitio · ${ITEMS.length} objetos${shop.on?'':' · la tienda está <b>cerrada</b> para los jugadores'}. Las compras aquí son de prueba y no gastan tus Reliquias.</div>`)}};main();
});
