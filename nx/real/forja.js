// Forja de emblemas conectada: la biblioteca de emblemas se guarda en los datos del sitio (D.forja)
// y un emblema se puede poner como icono de un logro (se sube como SVG a img/forja/).
NXD.then(X=>{const W=X&&X.W;const T=(f,d)=>{try{return f()}catch(e){return d}};
 if(!W||!T(()=>W.A,null)){document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:#0b0d10f2;color:#cfd6da;font:600 15px Fira Sans,sans-serif;text-align:center">La forja es solo para el admin.<br><br><a href="admin.html" style="color:#ffc266">Ir al panel de admin</a></div>');return}
 const D=()=>W.D,clone=o=>JSON.parse(JSON.stringify(o));
 // botón para volver al panel
 // sin el menú lateral de prueba; para salir: ✕ arriba a la derecha o la tecla Esc
 document.head.insertAdjacentHTML('beforeend','<style>.fg-rail{display:none!important}@media(min-width:1381px){.fg{grid-template-columns:330px 1fr 300px!important}}@media(min-width:1051px) and (max-width:1380px){.fg{grid-template-columns:310px 1fr 270px!important}}@media(min-width:1051px){.fg>.fg-hd{grid-column:1/-1!important}}.fg>.fg-hd{padding-right:56px}#fgx{position:fixed;top:14px;right:16px;z-index:70;width:42px;height:42px;display:grid;place-items:center;border:1px solid #343c43;background:#0b0d10e6;color:#eef0ec;font-size:18px;cursor:pointer}#fgx:hover{border-color:#ffc266;color:#ffc266}#fgx small{position:absolute;bottom:-16px;font:800 8.5px Fira Sans,sans-serif;letter-spacing:.14em;color:#8a959c}</style>');
 document.body.insertAdjacentHTML('beforeend','<button id="fgx" title="Salir de la forja (Esc)">✕<small>ESC</small></button>');
 const salir=()=>{location.href='admin.html'};document.getElementById('fgx').onclick=salir;
 window.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(document.querySelector('.fg-dim.on,.fg-modal.on,dialog[open]'))return;e.preventDefault();e.stopImmediatePropagation();salir()},true);
 // biblioteca real
 const saved=(D().forja||[]);if(saved.length){LIB=saved.map(x=>Object.assign(DEF(),x.c||{},{id:+x.id,name:x.name,kind:x.kind,uses:(x.uses||[]).slice()}));SEQ=Math.max(1,...LIB.map(x=>+x.id||0))+1;ED={...LIB[0],uses:[...LIB[0].uses]}}else{LIB=[];ED=DEF()}
 // a dónde se puede asignar: los logros reales del sitio
 Object.keys(TGT).forEach(k=>delete TGT[k]);TGT['Logro']=(D().achs||[]).map(a=>a.name).filter(Boolean);if(!TGT['Logro'].length)TGT['Logro']=['(no hay logros todavía)'];
 TGT['Triunfo (sello)']=(D().tri||[]).map(t=>t.n).filter(Boolean);if(!TGT['Triunfo (sello)'].length)TGT['Triunfo (sello)']=['(crea primero el sello en Triunfos)'];
 const persist=async(newUses)=>{
  // emblemas asignados a un sello de Triunfos: el sello usa este diseño
  for(const [id,u] of newUses.filter(x=>/^Triunfo · /.test(x[1]))){const it=LIB.find(x=>+x.id===+id),tn=u.replace(/^Triunfo · /,''),t=(D().tri||[]).find(x=>x.n===tn);if(!it||!t)continue;
   if(it.kind==='trofeo'){NXTOAST('Los trofeos no se pueden usar como sello. Usa una insignia, medalla o sello.');continue}
   const c=clone(it);delete c.id;delete c.uses;W.NXG(`(()=>{const t=(D.tri||[]).find(x=>x.id===${JSON.stringify(t.id)});if(t){t.fxid=${+id};t.fxc=${JSON.stringify(c).replace(/</g,'\\u003c')}}})()`);NXTOAST('Listo: «'+it.name+'» es el diseño del sello «'+tn+'».')}const out=LIB.map(x=>{const c=clone(x);delete c.id;delete c.uses;const old=(D().forja||[]).find(y=>+y.id===+x.id)||{};return{id:+x.id,name:x.name,kind:x.kind,uses:x.uses.slice(),img:old.img||'',c}});
  // emblemas recién asignados a un logro: subir el SVG y ponerlo de icono
  for(const [id,u] of newUses.filter(x=>/^Logro · /.test(x[1]))){const it=LIB.find(x=>+x.id===+id),o=out.find(x=>+x.id===+id);if(!it||!o)continue;const an=u.replace(/^Logro · /,''),a=(D().achs||[]).find(x=>x.name===an);if(!a)continue;
   const slug=(it.name||'emblema').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'emblema',path='img/forja/'+slug+'-'+id+'.svg';
   try{NXTOAST('Subiendo el emblema…');const svg=svgOf(it,{anim:false});await W.repoPut(path,btoa(unescape(encodeURIComponent(svg))),'Emblema de la forja: '+it.name);o.img=path;
    W.NXG(`(()=>{const a=D.achs.find(x=>x.id===${JSON.stringify(a.id)});if(a)a.icon=${JSON.stringify(path)}})()`);NXTOAST('Listo: «'+it.name+'» es el icono de «'+an+'».')}catch(e){NXTOAST('No se pudo subir el emblema. Revisa tu sesión de admin.')}}
  try{W.NXG(`(()=>{pre=JSON.stringify(D);D.forja=${JSON.stringify(out).replace(/</g,'\\u003c')};pend='Guardó emblemas en la forja';touch()})()`)}catch(e){NXTOAST('No se pudo guardar.')}};
 let prevUses=JSON.stringify(LIB.map(x=>[x.id,x.uses]));
 const save0=save;save=function(q){save0(q);const now=LIB.map(x=>[x.id,x.uses]),old=JSON.parse(prevUses),add=[];
  now.forEach(([id,us])=>{const o=(old.find(y=>y[0]===id)||[0,[]])[1];us.forEach(u=>{if(!o.includes(u)&&/^(Logro|Triunfo) · /.test(u))add.push([id,u])})});prevUses=JSON.stringify(now);persist(add)};
 // borrar o duplicar también se guarda
 document.addEventListener('click',e=>{const b=e.target.closest('#bdel,#bdup,#bser,[data-un]');if(b)setTimeout(()=>{prevUses=JSON.stringify(LIB.map(x=>[x.id,x.uses]));persist([])},50)},true);
 // aviso de cambios sin publicar
 const pub=document.createElement('div');pub.style.cssText='position:fixed;right:16px;bottom:16px;max-width:420px;z-index:60;display:flex;gap:8px;align-items:center;padding:8px 12px;background:#11161af2;border:1px solid #343c43;font:700 12px Fira Sans,sans-serif;color:#cfd6da';
 pub.innerHTML='<span id="fgpn">Los cambios se guardan en el sitio. Publica para que los vean todos.</span><button class="fg-b pri" id="fgpub">Publicar</button>';document.body.appendChild(pub);
 document.getElementById('fgpub').onclick=()=>{NXACT('publish')};
 try{rail();upd(true,true);DIRTY=false}catch(e){}try{right()}catch(e){}
});
