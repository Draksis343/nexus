// NEXUS ARENA · avisos de Windows (solo dentro de la app de escritorio).
// Cada 5 minutos revisa los datos de la liga y avisa lo nuevo: contratos para ti, respuestas, logros y videos.
(function(){
 const T=window.__TAURI__,N=T&&T.notification;if(!N)return;
 const KEY='nx_avisos',RECIENTE=2*864e5;
 const ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
 let base='';
 async function api(){if(ls('nx_api'))return ls('nx_api');if(!base){const d=await(await fetch('data.json?t='+Date.now(),{cache:'no-store'})).json();base=(d.fb&&d.fb.url)||''}return base}
 const post=async(u,o)=>(await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)})).json();
 const avisar=(title,body)=>{try{N.sendNotification({title,body})}catch(e){}};
 async function revisar(){
  const h=new Date().getHours(),token=ls('nx_tok');if(h<8||h>=22||!token)return; // de noche no molesta: avisa en la mañana
  try{
   const u=await api();if(!u)return;
   const [yo,j]=await Promise.all([post(u,{action:'me',token}),fetch(u+'?action=all').then(r=>r.json())]);
   if(!yo.ok||!yo.pid||!j.ok)return;
   const me=String(yo.pid),now=Date.now(),nombre=p=>((j.profiles||[]).find(x=>String(x.pid)===String(p))||{}).n||'Un jugador';
   let visto=null;try{visto=JSON.parse(ls(KEY)||'null')}catch(e){}
   const primera=!visto;visto=visto||{};
   const nuevo=(k,at)=>{if(!at||now-at>RECIENTE||visto[k])return false;visto[k]=at;return true};
   const out=[],logros={};
   (j.libres||[]).forEach(c=>{if(String(c.b)===me&&!c.r&&nuevo('c:'+c.id,c.at))out.push(['⚔️ Te retaron',nombre(c.a)+' te puso un contrato'+(c.g?' en «'+c.g+'»':'')])});
   const mios={};(j.libres||[]).forEach(c=>{if(String(c.a)===me)mios[c.id]=c});(j.defs||[]).forEach(d=>{if(String(d.p)===me)mios[d.d]=d});
   (j.duels||[]).forEach(r=>{if(mios[r.d]&&String(r.p)!==me&&nuevo('r:'+r.d+':'+r.p+':'+r.e,r.at))out.push(['📜 Tu contrato',nombre(r.p)+': '+r.e])});
   (j.ra||[]).forEach(a=>{if(nuevo('l:'+a.p+':'+a.a,a.at))(logros[a.p]=logros[a.p]||[]).push(a.t||'un logro')});
   Object.keys(logros).forEach(p=>{const L=logros[p];out.push(['🏆 '+(p===me?'Conseguiste':nombre(p)+' consiguió')+(L.length>1?' '+L.length+' logros':' un logro'),L.slice(0,3).join(', ')])});
   (j.vids||[]).forEach(v=>{if(String(v.p)!==me&&nuevo('v:'+v.id,v.at))out.push(['🎬 Video nuevo',nombre(v.p)+': '+v.title])});
   Object.keys(visto).forEach(k=>{if(now-visto[k]>RECIENTE)delete visto[k]});
   try{localStorage.setItem(KEY,JSON.stringify(visto))}catch(e){return}
   if(primera){avisar('NEXUS ARENA','Avisos activados. Aquí te enterarás de contratos, logros y videos.');return}
   out.slice(0,3).forEach(x=>avisar(x[0],x[1]));
   if(out.length>3)avisar('NEXUS ARENA','Y '+(out.length-3)+' novedades más.');
  }catch(e){}
 }
 (async()=>{try{if(!await N.isPermissionGranted()&&await N.requestPermission()!=='granted')return}catch(e){return}
  setTimeout(revisar,8000);setInterval(revisar,5*60e3)})();
})();
