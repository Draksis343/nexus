// NEXUS ARENA · Sección: catálogo de artículos (Forja de artículos)
// D.arts = [{id,type,v,c,img,name,desc,rar,bm,bh,dest:'tienda'|'recompensa'|''}]: cada cosmético vive en UN solo lugar.
// Si alguien intenta poner en la tienda un artículo de recompensas (o al revés), el cambio se deshace con un aviso.
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
const ARTT=['marco','color','fondo','efecto','emblema','avatar','titulo','booster','objeto','descarga','trofeo','tarjeta','borde'];
function artK(r){if(!r||!ARTT.includes(r.type))return'';const t=r.type,n=String(r.name||'').trim().toLowerCase();
 if(['marco','efecto','avatar','borde'].includes(t))return t+'|'+r.v;if(t==='color')return t+'|'+String(r.v||'').toLowerCase()+'|'+(r.c||'');
 if(t==='emblema')return t+'|'+(r.img||r.v||'');if(t==='titulo')return t+'|'+n;if(t==='booster')return t+'|'+r.v+'|'+(r.bm||'')+'|'+(r.bh||'')+'|'+n;
 return t+'|'+(r.img||'')+'|'+n+'|'+(r.v==null?'':r.v)}
// dónde se usa cada recompensa: tienda o recompensas (pase, logros, núcleo de eventos, adviento)
function artUses(DD){DD=DD||D;const L=[],add=(r,where,lbl,ref)=>{if(r&&ARTT.includes(r.type))L.push({r,where,lbl,ref})};
 (((DD.shop||{}).items)||[]).forEach(i=>add(i.rw,'tienda','Tienda · '+(+i.price||0)+' 💎',{k:'shop',id:i.id}));
 (((DD.pass||{}).rewards)||[]).forEach(r=>add(r,'recompensa','Pase · nivel '+r.lv,{k:'pass',id:r.id}));
 (DD.achs||[]).forEach(a=>{if(a.rw)add(a.rw,'recompensa','Logro «'+(a.name||'')+'»',{k:'ach',id:a.id})});
 (((DD.trn||{}).L)||[]).forEach(t=>{if(t.rwc)add(t.rwc,'recompensa','Torneo «'+(t.title||'')+'» · campeón',{k:'trc',id:t.id});if(t.rwp)add(t.rwp,'recompensa','Torneo «'+(t.title||'')+'» · participación',{k:'trp',id:t.id})});
 (DD.events||[]).forEach(e=>{(e.core||[]).forEach(r=>add(r,'recompensa','Evento «'+(e.title||'')+'» · Núcleo',{k:'core',ev:e.id,id:r.id}));const R=(e.adv||{}).rw||{};Object.keys(R).forEach(d=>add(R[d],'recompensa','Evento «'+(e.title||'')+'» · Adviento día '+d,{k:'adv',ev:e.id,d}))});
 return L}
function artOf(r,DD){DD=DD||D;const A=DD.arts||[];if(!r)return null;return(r.aid&&A.find(a=>a.id===r.aid))||A.find(a=>artK(a)===artK(r))||null}
function artBad(DD){DD=DD||D;if(!(DD.arts||[]).length)return[];return artUses(DD).filter(u=>{const a=artOf(u.r,DD);return a&&a.dest&&a.dest!==u.where}).map(u=>({...u,a:artOf(u.r,DD)}))}
// candado: si un cambio pone un artículo en el lugar equivocado, se deshace
{const t0=touch;touch=function(){if(window.__artok){window.__artok=0;return t0.apply(this,arguments)}try{if(pre!==null&&(D.arts||[]).length){const b1=artBad(D),b0=artBad(JSON.parse(pre));if(b1.length>b0.length){const k0=new Set(b0.map(x=>x.lbl+'|'+x.a.id)),x=b1.find(z=>!k0.has(z.lbl+'|'+z.a.id))||b1[0];
  D=JSON.parse(pre);pre=null;pend=null;toast(`⛔ «${x.a.name||'Ese artículo'}» es de ${x.a.dest==='tienda'?'la Tienda':'Recompensas'}: no se puede poner en ${x.where==='tienda'?'la tienda':'recompensas'}. Cámbialo en la Forja de artículos.`);try{closeM()}catch(e){}render();return}}}catch(e){}return t0.apply(this,arguments)}}

