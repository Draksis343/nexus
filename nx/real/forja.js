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
 // más destinos: pase, torneos, eventos, adviento y tienda (se crea la recompensa con la imagen del emblema)
 const REF={};const tg=(k,key,L,empty)=>{TGT[k]=L.length?L.map(x=>x[0]):[empty];REF[key]={};L.forEach(x=>{REF[key][x[0]]=x[1]})};
 const KEY={'Logro':'Logro','Triunfo (sello)':'Triunfo','Pase de temporada':'Pase','Torneo · premio del campeón':'Campeón','Torneo · premio por participar':'Participación','Evento · núcleo de holocartas':'Núcleo','Calendario de adviento':'Adviento','Tienda (a la venta)':'Tienda','Trofeo de temporada':'Temporada'};
 const mkT=()=>{const d=D(),N=+((d.pass||{}).levels)||30,TL=((d.trn||{}).L)||[],EV=d.events||[];
  tg('Pase de temporada','Pase',Array.from({length:N},(_,i)=>['Nivel '+(i+1),i+1]),'(no hay pase)');
  tg('Torneo · premio del campeón','Campeón',TL.map(t=>[t.title||'Torneo',t.id]),'(no hay torneos)');
  tg('Torneo · premio por participar','Participación',TL.map(t=>[t.title||'Torneo',t.id]),'(no hay torneos)');
  tg('Evento · núcleo de holocartas','Núcleo',EV.map(e=>[e.title||'Evento',e.id]),'(no hay eventos)');
  tg('Calendario de adviento','Adviento',EV.filter(e=>e.adv).flatMap(e=>Array.from({length:+e.adv.n||31},(_,i)=>[(e.title||'Evento')+' · día '+(i+1),[e.id,i+1]])),'(ningún evento tiene adviento)');
  {const sn=d.sPaused?'próxima temporada':(d.season||'temporada actual');tg('Trofeo de temporada','Temporada',[[ '🥇 1.er lugar · '+sn,1],['🥈 2.º lugar · '+sn,2],['🥉 3.er lugar · '+sn,3]],'')}
  tg('Tienda (a la venta)','Tienda',[['A la venta por 100 💎',100],['A la venta por 250 💎',250],['A la venta por 500 💎',500],['A la venta por 1000 💎',1000]],'')};mkT();
 document.addEventListener('click',e=>{if(!e.target.closest('#buse'))return;e.stopImmediatePropagation();e.preventDefault();{const v=document.getElementById('use').value;if(!v){NXTOAST('Elige dónde usarlo');return}const w=document.getElementById('use2').value;if(/^\(/.test(w)){NXTOAST('No hay a dónde asignarlo todavía.');return}const n=(KEY[v]||v.split(' ')[0])+' · '+w;if(!ED.uses.includes(n))ED.uses.push(n);save(true);NXTOAST('Asignado: '+n)}},true);
 const persist=async(newUses)=>{
  // emblemas asignados a un sello de Triunfos: el sello usa este diseño
  for(const [id,u] of newUses.filter(x=>/^Triunfo · /.test(x[1]))){const it=LIB.find(x=>+x.id===+id),tn=u.replace(/^Triunfo · /,''),t=(D().tri||[]).find(x=>x.n===tn);if(!it||!t)continue;
   if(it.kind==='trofeo'){NXTOAST('Los trofeos no se pueden usar como sello. Usa una insignia, medalla o sello.');continue}
   const c=clone(it);delete c.id;delete c.uses;W.NXG(`(()=>{const t=(D.tri||[]).find(x=>x.id===${JSON.stringify(t.id)});if(t){t.fxid=${+id};t.fxc=${JSON.stringify(c).replace(/</g,'\\u003c')}}})()`);NXTOAST('Listo: «'+it.name+'» es el diseño del sello «'+tn+'».')}const out=LIB.map(x=>{const c=clone(x);delete c.id;delete c.uses;const old=(D().forja||[]).find(y=>+y.id===+x.id)||{};return{id:+x.id,name:x.name,kind:x.kind,uses:x.uses.slice(),img:old.img||'',h:old.h||'',c}});
  // emblemas asignados al pase, torneos, eventos, adviento o tienda: subir el SVG y crear la recompensa (y su artículo del catálogo)
  for(const [id,u] of newUses.filter(x=>/^(Pase|Campeón|Participación|Núcleo|Adviento|Tienda|Temporada) · /.test(x[1]))){const it=LIB.find(x=>+x.id===+id);if(!it)continue;const k=u.split(' · ')[0],w=u.slice(k.length+3),ref=(REF[k]||{})[w];if(ref==null)continue;
   const slug=(it.name||'emblema').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'emblema',path='img/forja/'+slug+'-'+id+'.svg';
   try{NXTOAST('Subiendo el emblema…');await W.repoPut(path,btoa(unescape(encodeURIComponent(svgOf(it,{anim:false})))),'Emblema de la forja: '+it.name)}catch(e){NXTOAST('No se pudo subir el emblema. Revisa tu sesión de admin.');continue}
   if(k==='Temporada'){try{W.NXG(`(()=>{pre=JSON.stringify(D);D.sTr=D.sTr||{};D.sTr[${+ref}]={img:${JSON.stringify(path)},name:${JSON.stringify(it.name||'')}};window.__artok=1;pend=${JSON.stringify('Puso «'+(it.name||'')+'» como trofeo de temporada')};touch();window.__artok=0})()`);NXTOAST('Listo: «'+it.name+'» es el trofeo del '+w+'. Se entrega al cerrar la temporada.')}catch(e){NXTOAST('No se pudo asignar.')}continue}
   const ty=it.kind==='trofeo'?'trofeo':'emblema',dest=k==='Tienda'?'tienda':'recompensa',R={type:ty,name:it.name||'Emblema',rar:it.rar||'Épica',img:path,desc:'',a:''},uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
   const add=k==='Pase'?`D.pass.rewards=(D.pass.rewards||[]).concat([{...R,id:'pr${uid()}',lv:${+ref},hid:false,season:D.season}])`:k==='Campeón'?`{const t=(D.trn.L||[]).find(x=>x.id===${JSON.stringify(ref)});if(t)t.rwc={...R,id:'z${uid()}'}}`:k==='Participación'?`{const t=(D.trn.L||[]).find(x=>x.id===${JSON.stringify(ref)});if(t)t.rwp={...R,id:'z${uid()}'}}`
    :k==='Núcleo'?`{const e=(D.events||[]).find(x=>x.id===${JSON.stringify(ref)});if(e)e.core=(e.core||[]).concat([{...R,id:'z${uid()}'}])}`:k==='Adviento'?`{const e=(D.events||[]).find(x=>x.id===${JSON.stringify(ref[0])});if(e){e.adv=e.adv||{};e.adv.rw=e.adv.rw||{};e.adv.rw[${+ref[1]}]={...R,id:'a${uid()}'}}}`
    :`D.shop=D.shop||{on:true,items:[]};D.shop.items=(D.shop.items||[]).concat([{id:'s${uid()}',at:Date.now(),rw:{...R,id:'z${uid()}'},price:${+ref},sync:0,stock:0,until:0,feat:false}])`;
   try{const rr=W.NXG(`(()=>{pre=JSON.stringify(D);const R0=${JSON.stringify(R).replace(/</g,'\\u003c')};let A=(D.arts||[]).find(a=>a.type===R0.type&&a.img===R0.img);if(A&&A.dest&&A.dest!==${JSON.stringify(dest)})return 'X'+A.dest;if(!A){A={id:'art${uid()}',type:R0.type,name:R0.name,desc:'',rar:R0.rar,dest:${JSON.stringify(dest)},v:'',c:'',img:R0.img};D.arts=(D.arts||[]).concat([A])}const R={...R0,aid:A.id};${add};window.__artok=1;pend=${JSON.stringify('Asignó «'+(it.name||'')+'» a '+u)};touch();window.__artok=0})()`);if(typeof rr==='string'&&rr[0]==='X'){NXTOAST('«'+it.name+'» ya está en '+(rr==='Xtienda'?'la tienda':'las recompensas')+'. Cada artículo va en un solo lugar; cámbialo en la Forja de artículos.');const o=LIB.find(x=>+x.id===+id);if(o){o.uses=o.uses.filter(x=>x!==u);if(ED.id===o.id)ED.uses=ED.uses.filter(x=>x!==u)}continue}NXTOAST('Listo: «'+it.name+'» quedó en '+u+'.')}catch(e){NXTOAST('No se pudo asignar.')}}
  // emblemas recién asignados a un logro: subir el SVG y ponerlo de icono
  for(const [id,u] of newUses.filter(x=>/^Logro · /.test(x[1]))){const it=LIB.find(x=>+x.id===+id),o=out.find(x=>+x.id===+id);if(!it||!o)continue;const an=u.replace(/^Logro · /,''),a=(D().achs||[]).find(x=>x.name===an);if(!a)continue;
   const slug=(it.name||'emblema').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'emblema',path='img/forja/'+slug+'-'+id+'.svg';
   try{NXTOAST('Subiendo el emblema…');const svg=svgOf(it,{anim:false});await W.repoPut(path,btoa(unescape(encodeURIComponent(svg))),'Emblema de la forja: '+it.name);o.img=path;
    W.NXG(`(()=>{const a=D.achs.find(x=>x.id===${JSON.stringify(a.id)});if(a)a.icon=${JSON.stringify(path)}})()`);NXTOAST('Listo: «'+it.name+'» es el icono de «'+an+'».')}catch(e){NXTOAST('No se pudo subir el emblema. Revisa tu sesión de admin.')}}
  try{W.NXG(`(()=>{pre=JSON.stringify(D);D.forja=${JSON.stringify(out).replace(/</g,'\\u003c')};pend='Guardó emblemas en la forja';touch()})()`)}catch(e){NXTOAST('No se pudo guardar.')}};
 let prevUses=JSON.stringify(LIB.map(x=>[x.id,x.uses]));
 const save0=save;save=function(q){save0(q);const now=LIB.map(x=>[x.id,x.uses]),old=JSON.parse(prevUses),add=[];
  now.forEach(([id,us])=>{const o=(old.find(y=>y[0]===id)||[0,[]])[1];us.forEach(u=>{if(!o.includes(u)&&/^(Logro|Triunfo|Pase|Campeón|Participación|Núcleo|Adviento|Tienda|Temporada) · /.test(u))add.push([id,u])})});prevUses=JSON.stringify(now);persist(add)};
 // borrar o duplicar también se guarda
 document.addEventListener('click',e=>{const b=e.target.closest('#bdel,#bdup,#bser,[data-un]');if(b)setTimeout(()=>{prevUses=JSON.stringify(LIB.map(x=>[x.id,x.uses]));persist([])},50)},true);
 // aviso de cambios sin publicar
 const pub=document.createElement('div');pub.style.cssText='position:fixed;right:16px;bottom:16px;max-width:420px;z-index:60;display:flex;gap:8px;align-items:center;padding:8px 12px;background:#11161af2;border:1px solid #343c43;font:700 12px Fira Sans,sans-serif;color:#cfd6da';
 pub.innerHTML='<span id="fgpn">Los cambios se guardan en el sitio. Publica para que los vean todos.</span><button class="fg-b pri" id="fgpub">Publicar</button>';document.body.appendChild(pub);
 document.getElementById('fgpub').onclick=async()=>{
  // sube la imagen de cada diseño nuevo o cambiado, para poder elegirlo en cualquier recompensa
  const F=D().forja||[],hs=x=>{const c=clone(x);delete c.id;delete c.uses;const t=JSON.stringify(c);let h=0;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return h.toString(36)},ch=[];
  for(const it of LIB){const o=F.find(y=>+y.id===+it.id);if(!o)continue;const h=hs(it);if(o.img&&o.h===h)continue;
   const slug=(it.name||'emblema').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'emblema',path='img/forja/'+slug+'-'+it.id+'.svg';
   try{NXTOAST('Subiendo «'+it.name+'»…');await W.repoPut(path,btoa(unescape(encodeURIComponent(svgOf(it,{anim:false})))),'Emblema de la forja: '+it.name);ch.push([+it.id,path,h])}catch(e){}}
  if(ch.length)try{W.NXG(`(()=>{const C=${JSON.stringify(ch)};C.forEach(([id,img,h])=>{const o=(D.forja||[]).find(x=>+x.id===id);if(o){o.img=img;o.h=h}});window.__artok=1;pend='Subió las imágenes de la forja';touch();window.__artok=0})()`)}catch(e){}
  NXACT('publish')};
 try{rail();upd(true,true);DIRTY=false}catch(e){}try{right()}catch(e){}
});
