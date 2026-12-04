// Forja de emblemas conectada: la biblioteca de emblemas se guarda en los datos del sitio (D.forja)
// y un emblema se puede poner como icono de un logro (se sube como SVG a img/forja/).
NXD.then(X=>{const W=X&&X.W;const T=(f,d)=>{try{return f()}catch(e){return d}};
 if(!W||!T(()=>W.A,null)){document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:#0b0d10f2;color:#cfd6da;font:600 15px Fira Sans,sans-serif;text-align:center">La forja es solo para el admin.<br><br><a href="admin.html" style="color:#ffc266">Ir al panel de admin</a></div>');return}
 const D=()=>W.D,clone=o=>JSON.parse(JSON.stringify(o));
 // botón para volver al panel
 const hd=document.querySelector('.fg-tt');if(hd)hd.insertAdjacentHTML('afterbegin','<a href="admin.html" style="display:inline-block;margin-bottom:4px;color:#73dbe4;font:800 10px Fira Sans,sans-serif;letter-spacing:.16em;text-decoration:none">← PANEL DE ADMIN</a>');
 // biblioteca real
 const saved=(D().forja||[]);if(saved.length){LIB=saved.map(x=>Object.assign(DEF(),x.c||{},{id:+x.id,name:x.name,kind:x.kind,uses:(x.uses||[]).slice()}));SEQ=Math.max(1,...LIB.map(x=>+x.id||0))+1;ED={...LIB[0],uses:[...LIB[0].uses]}}else{LIB=[];ED=DEF()}
 // a dónde se puede asignar: los logros reales del sitio
 Object.keys(TGT).forEach(k=>delete TGT[k]);TGT['Logro']=(D().achs||[]).map(a=>a.name).filter(Boolean);if(!TGT['Logro'].length)TGT['Logro']=['(no hay logros todavía)'];
 const persist=async(newUses)=>{const out=LIB.map(x=>{const c=clone(x);delete c.id;delete c.uses;const old=(D().forja||[]).find(y=>+y.id===+x.id)||{};return{id:+x.id,name:x.name,kind:x.kind,uses:x.uses.slice(),img:old.img||'',c}});
  // emblemas recién asignados a un logro: subir el SVG y ponerlo de icono
  for(const [id,u] of newUses){const it=LIB.find(x=>+x.id===+id),o=out.find(x=>+x.id===+id);if(!it||!o)continue;const an=u.replace(/^Logro · /,''),a=(D().achs||[]).find(x=>x.name===an);if(!a)continue;
   const slug=(it.name||'emblema').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'emblema',path='img/forja/'+slug+'-'+id+'.svg';
   try{NXTOAST('Subiendo el emblema…');const svg=svgOf(it,{anim:false});await W.repoPut(path,btoa(unescape(encodeURIComponent(svg))),'Emblema de la forja: '+it.name);o.img=path;
    W.NXG(`(()=>{const a=D.achs.find(x=>x.id===${JSON.stringify(a.id)});if(a)a.icon=${JSON.stringify(path)}})()`);NXTOAST('Listo: «'+it.name+'» es el icono de «'+an+'».')}catch(e){NXTOAST('No se pudo subir el emblema. Revisa tu sesión de admin.')}}
  try{W.NXG(`(()=>{pre=JSON.stringify(D);D.forja=${JSON.stringify(out).replace(/</g,'\\u003c')};pend='Guardó emblemas en la forja';touch()})()`)}catch(e){NXTOAST('No se pudo guardar.')}};
 let prevUses=JSON.stringify(LIB.map(x=>[x.id,x.uses]));
 const save0=save;save=function(q){save0(q);const now=LIB.map(x=>[x.id,x.uses]),old=JSON.parse(prevUses),add=[];
  now.forEach(([id,us])=>{const o=(old.find(y=>y[0]===id)||[0,[]])[1];us.forEach(u=>{if(!o.includes(u)&&/^Logro · /.test(u))add.push([id,u])})});prevUses=JSON.stringify(now);persist(add)};
 // borrar o duplicar también se guarda
 document.addEventListener('click',e=>{const b=e.target.closest('#bdel,#bdup,#bser,[data-un]');if(b)setTimeout(()=>{prevUses=JSON.stringify(LIB.map(x=>[x.id,x.uses]));persist([])},50)},true);
 // el menú lateral lleva al panel
 document.addEventListener('click',e=>{const b=e.target.closest('.fg-ra');if(b&&!/Forja/.test(b.textContent)){e.preventDefault();e.stopPropagation();location.href='admin.html'}},true);
 // aviso de cambios sin publicar
 const pub=document.createElement('div');pub.style.cssText='position:fixed;right:16px;bottom:16px;max-width:420px;z-index:60;display:flex;gap:8px;align-items:center;padding:8px 12px;background:#11161af2;border:1px solid #343c43;font:700 12px Fira Sans,sans-serif;color:#cfd6da';
 pub.innerHTML='<span id="fgpn">Los cambios se guardan en el sitio. Publica para que los vean todos.</span><button class="fg-b pri" id="fgpub">Publicar</button>';document.body.appendChild(pub);
 document.getElementById('fgpub').onclick=()=>{NXACT('publish')};
 try{rail();upd(true,true);DIRTY=false}catch(e){}
});
