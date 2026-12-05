// Triunfos reales: sellos (D.tri) con triunfos que se cumplen solos o que entrega el admin.
// El admin crea y edita sellos aquí mismo; los de Legado se entregan a mano (p. ej. Fundadores de la Temporada 0).
NXD.then(X=>{if(!X)return;const W=X.W,T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const ADM=!!T(()=>W.A,null),meRaw=X.me&&X.me.raw;
 const E2=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const TRIM=T(()=>W.TRIM,{manual:['Lo entrega el admin','Admin']});
 const RARS=['Común','Rara','Épica','Legendaria','Mítica','Reliquia','Nexus'];
 const TYPES=['Permanente','Temporada','Legado','Secreto'];
 // imágenes propias: se tiñen con el color del sello salvo que el sello diga «colores originales» (marca #nt)
 {const sv0=window.svgOf;window.svgOf=function(c,o){if(c&&c.mode==='img'&&/^#fx:/.test(c.img||'')){const r=(X.D.tri||[]).find(x=>x.id===c.img.slice(4));if(r&&r.fxc&&r.fxc.kind!=='trofeo')return sv0(Object.assign({},r.fxc,{shine:!!c.shine}),o).replace('viewBox="0 0 240 240"','viewBox="22 14 196 214"')}
  if(c&&c.mode==='img'&&/#nt$/.test(c.img||''))c=Object.assign({},c,{tint:false});return sv0(c,o)}}
 // ---- datos reales → formato de la pantalla ----
 function load(){const L=meRaw?T(()=>W.triOf(meRaw),[]):T(()=>(X.D.tri||[]).map(s=>({...s,t:(s.t||[]).map(t=>({...t,v:0,goal:Math.max(1,+t.goal||1),ok:false})),done:false})),[]);
  SEALS.length=0;L.forEach(s=>{const any=s.t.some(t=>t.ok),sec=s.type==='Secreto'||s.secret;
   SEALS.push({id:s.id,n:s.n||'Sello',d:s.d||'',title:s.title||'',type:s.type==='Temporada'&&s.tn?s.tn:(s.type||'Permanente'),legacy:s.type==='Legado'||!!s.legacy,secret:sec,ic:s.ic||'estrella',img:s.fxc?'#fx:'+s.id:s.img?s.img+(s.tint===false?'#nt':''):'',raw:s,gild:s.gild||0,gilds:s.gilds||[],now:s.t.filter(t=>t.ok).length,
    t:s.t.map(t=>[sec&&!any&&!t.ok?'???':(t.n||'Triunfo'),sec&&!any&&!t.ok?'Sigue jugando…':(t.d||(TRIM[t.m]||TRIM.manual)[0]),s.gild?t.goal:Math.min(t.v,t.goal),t.goal,t.src||(TRIM[t.m]||TRIM.manual)[1],t.ic||s.ic||'estrella'])})});
  EQT=T(()=>W.U&&W.U.titulo,null)||null}
 // ---- quitar el aviso de «próximamente» y cablear la pantalla ----
 document.head.insertAdjacentHTML('beforeend',`<style>@media(min-width:900px){.tpan{width:100%!important;max-width:min(1280px,94vw)!important;padding:22px 34px 28px!important}.sg:not(.sm){grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:22px 20px!important}.sg.sm .sc{flex:0 0 120px!important}}#nxtrbar{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.nxtb{border:1px solid #343c43;background:#14191d;color:#eef0ec;cursor:pointer;padding:8px 12px;font:800 11px 'Fira Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase}.nxtb.y{background:linear-gradient(90deg,#c9f4f5,#ffc266);color:#1a1306;border-color:transparent}.nxtb.r{color:#ff9f8f}
 .nxemp{padding:40px 20px;text-align:center;color:#9aa6ae;font-size:14px;border:1px dashed #343c43}
 #trd{position:fixed;inset:0;z-index:80;display:none;place-items:center;background:#05070acc;backdrop-filter:blur(6px);padding:14px}#trd.on{display:grid}#trd .nxb{width:min(900px,100%);max-height:94vh;overflow:auto;background:linear-gradient(180deg,#1c2228,#11161a);border:1px solid #343c43;padding:20px}
 #trd h3{margin:0 0 12px;font:700 20px 'Chakra Petch',sans-serif}#trd .nxg{display:grid;grid-template-columns:1fr 1fr;gap:10px}#trd label{display:grid;gap:4px;font:700 10.5px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#8a959c}#trd label.nxw{grid-column:1/-1}
 #trd *{box-sizing:border-box}#trd input,#trd select,#trd textarea{width:100%;min-width:0;background:#0b0d10;border:1px solid #343c43;color:#eef0ec;padding:8px 10px;font:600 13px 'Fira Sans',sans-serif;text-transform:none;letter-spacing:0}#trd textarea{min-height:56px;resize:vertical}
 #trd .nxsec{margin:16px 0 8px;font:800 10.5px 'Fira Sans',sans-serif;letter-spacing:.18em;color:#ffc266;text-transform:uppercase;display:flex;align-items:center;gap:10px}#trd .nxsec::after{content:'';flex:1;height:1px;background:#343c43}
 #trd .tr2{display:grid;grid-template-columns:52px 1.2fr 1.5fr 1.3fr 1fr 70px 34px;gap:6px;align-items:center;padding:8px;border:1px solid #262d33;background:#0b0d10;margin-bottom:6px}#trd .tr2 .ic2{width:48px;height:48px}#trd .tr2 .ic2 svg{width:100%;height:100%}
 #trd .icg{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:6px;margin-top:6px}#trd .icg button{height:54px;border:1px solid #262d33;background:#0b0d10;cursor:pointer;padding:2px}#trd .icg button.on{border-color:#ffc266;box-shadow:0 0 0 1px #ffc266}#trd .icg svg{width:100%;height:100%}#trd .fxg{grid-template-columns:repeat(auto-fill,minmax(74px,1fr))}#trd .fxg button{height:74px}
 #trd .nxft{display:flex;gap:8px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap}#trd .nxpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px}#trd .nxpl label{display:flex;gap:8px;align-items:center;padding:8px 10px;border:1px solid #262d33;background:#0b0d10;font-size:13px;letter-spacing:0;text-transform:none;color:#eef0ec;cursor:pointer}#trd .nxpl input{width:16px!important;height:16px;padding:0;flex:none}
 @media(max-width:700px){#trd .nxg{grid-template-columns:1fr}#trd .tr2{grid-template-columns:44px 1fr 34px}#trd .tr2 .hm{grid-column:2/3}}</style>`);
 document.querySelectorAll('.tpan>div[style*="dashed"]').forEach(e=>e.remove());
 const ov=document.createElement('div');ov.id='trd';document.body.appendChild(ov);
 // pantalla: lista con barra de admin
 const list0=window.list;window.list=function(){list0();const p=$('lst').querySelector('.tpan');if(!p)return;
  if(!SEALS.length)p.querySelectorAll('.sg').forEach((g,i)=>{if(!i)g.outerHTML=`<div class="nxemp">${ADM?'Todavía no hay sellos. Crea el primero con «＋ Nuevo sello».':'Pronto habrá Triunfos que conseguir. ¡Mantente atento!'}</div>`;else g.remove()});
  if(!SEALS.some(s=>s.legacy))p.querySelectorAll('.lh.lg,.sg.sm').forEach(e=>e.remove());
  if(ADM&&!$('nxtrbar'))p.insertAdjacentHTML('afterbegin',`<div id="nxtrbar"><button class="nxtb y" data-tx="new">＋ Nuevo sello</button><span style="align-self:center;font-size:12px;color:#8a959c">Toca un sello para verlo, editarlo o entregarlo.</span></div>`)};
 // pantalla: detalle con título real, botones de admin y textos correctos
 const draw0=window.draw;window.draw=function(){draw0();const s=SEALS.find(x=>x.id===CUR);if(!s)return;const d=done(s),L=$('left');
  const si=$('simg');if(si){const row=si.closest('div');if(row)row.remove()}const dm=$('demo');if(dm&&dm.parentNode)dm.parentNode.remove();
  const gn=L.querySelector('.gnote');if(gn)gn.innerHTML=s.legacy?'Sello de <b>Legado</b>: lo entrega el admin y quien lo tiene lo conserva para siempre.':s.secret?'Las pistas aparecen al cumplir el primer triunfo.':s.raw.type==='Temporada'?'Disponible durante la temporada. Después queda como Legado.':'Se completa una sola vez y el título es tuyo para siempre.';
  if(gn&&s.raw.rep)gn.innerHTML+=s.gild?`<br><b style="color:#ffd36b">★ Dorado ×${s.gild}</b> (${s.gilds.map(E2).join(', ')}). Tu título se ve dorado. Esta temporada llevas ${s.now}/${s.t.length} para dorarlo otra vez.`:'<br><b style="color:#ffd36b">★ Se puede dorar:</b> complétalo en una temporada y tu título se volverá dorado. Cada temporada que lo repitas suma ×1.';
  const eq=$('eqt');if(eq){const on=EQT===s.title;eq.textContent=on?'✔ Equipado':'Equipar';eq.disabled=on;eq.className='bt'+(on?'':' y');eq.onclick=()=>{NXACT('ttlset',{n:s.title});EQT=s.title;draw()}}
  if(ADM)L.insertAdjacentHTML('beforeend',`<div id="nxtrbar" style="margin-top:12px"><button class="nxtb y" data-tx="edit">✏ Editar sello</button>${s.raw.t.some(t=>!t.m||t.m==='manual')?'<button class="nxtb" data-tx="give">🎖 Entregar</button>':''}${s.raw.rep?'<button class="nxtb" data-tx="gild" style="color:#ffd36b">★ Dorar temporada</button>':''}<button class="nxtb r" data-tx="del">🗑 Borrar</button></div>`)};
 // navegación: atrás / Esc / botón «ESC» regresan a la lista de triunfos
 const toList=()=>{document.body.classList.add('list');O();list()};
 window.addEventListener('click',e=>{const b=e.target.closest('header .back');if(b&&!document.body.classList.contains('list')){e.preventDefault();e.stopImmediatePropagation();if(history.state&&history.state.tri)history.back();else toList()}},true);
 const open0=CUR;addEventListener('click',e=>{const sc=e.target.closest('#lst [data-s]');if(sc)history.pushState({tri:sc.dataset.s},'')},true);
 addEventListener('popstate',()=>{if(!document.body.classList.contains('list'))toList()});
 // ---- editor de sellos (admin) ----
 const save=(code,msg)=>{try{W.win.NXG(`(()=>{pre=JSON.stringify(D);${code};pend=${JSON.stringify(msg)};touch()})()`)}catch(e){NXTOAST('No se pudo guardar.');return false}load();return true};
 const ICS=Object.keys(IC||{});
 let ED=null;
 function edit(raw){ED=raw?JSON.parse(JSON.stringify(raw)):{id:'s'+Date.now().toString(36),n:'',d:'',title:'',rar:'Épica',type:'Permanente',ic:'estrella',t:[{id:'t'+Date.now().toString(36),n:'',d:'',ic:'estrella',m:'manual',goal:1}]};drawEd()}
 function drawEd(){const s=ED,opt=(L,v)=>L.map(x=>{const[k,n]=Array.isArray(x)?x:[x,x];return`<option value="${E2(k)}"${String(v)===String(k)?' selected':''}>${E2(n)}</option>`}).join('');
  ov.innerHTML=`<div class="nxb"><h3>${s.n?'Editar sello':'Nuevo sello'}</h3><div class="nxg">
   <label>Nombre del sello<input data-f="n" value="${E2(s.n)}" placeholder="Fundador"></label><label>Título que gana<input data-f="title" value="${E2(s.title)}" placeholder="Fundador"></label>
   <label class="nxw">Descripción<textarea data-f="d" placeholder="Estuviste desde la Temporada 0.">${E2(s.d)}</textarea></label>
   <label>Tipo<select data-f="type">${opt([['Permanente','Permanente · se gana una vez'],['Temporada','De temporada · luego queda como Legado'],['Legado','Legado · lo entregas tú'],['Secreto','Secreto · se revela al cumplir el primero']],s.type)}</select></label>
   <label>Rareza del título<select data-f="rar">${opt(RARS.map(r=>[r,r==='Reliquia'?'Anomalía':r]),s.rar||'Épica')}</select></label>
   <label class="nxw" style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:13px;color:#eef0ec;cursor:pointer"><input type="checkbox" data-f="rep" style="width:18px;height:18px;flex:none" ${s.rep?'checked':''}><span><b style="color:#ffd36b">★ Se puede dorar cada temporada</b> · como en Destiny: al completarlo en una temporada lo doras (×1, ×2…) y el título se vuelve dorado. Úsalo con triunfos que entregas tú o con «PL de la temporada actual», que empiezan de cero cada temporada.</span></label>
   ${s.type==='Temporada'?`<label class="nxw">Nombre de la temporada (se muestra en la etiqueta)<input data-f="tn" value="${E2(s.tn||X.D.season||'')}"></label>`:''}
   <label class="nxw">Imagen propia del sello (opcional; si no, usa el icono)<input type="file" accept="image/*" id="trimg"><small style="text-transform:none;letter-spacing:0">${s.img?'Tiene imagen · <a href="#" id="trimgx" style="color:#ff9f8f">quitar</a>':'Sin imagen'}</small></label>
   <label class="nxw">Color de la imagen<select data-f="tint"><option value="1"${s.tint!==false?' selected':''}>Teñir con el color del sello (sube el símbolo en BLANCO con fondo transparente)</option><option value="0"${s.tint===false?' selected':''}>Dejar los colores originales de la imagen</option></select></label></div>
   <div class="nxsec">Diseño de la forja (opcional)</div>${FX().length?`<div class="icg fxg"><button data-fx="" class="${s.fxid==null?'on':''}" title="Sin diseño de la forja" style="font:800 10px Fira Sans,sans-serif;color:#8a959c">NINGUNO</button>${FX().map(f=>`<button data-fx="${f.id}" class="${+s.fxid===+f.id?'on':''}" title="${E2(f.name)}">${window.svgOf(Object.assign({},f.c,{shine:false}),{anim:false})}</button>`).join('')}</div><small style="display:block;margin-top:6px;font-size:11.5px;color:#8a959c">Si eliges un diseño, el sello se ve igual que en la forja (en vez de la imagen o el icono).</small>`:`<p style="font-size:12px;color:#8a959c;margin:0">Aún no hay emblemas guardados en la forja.</p>`}
   <div class="nxsec">Icono del sello</div><div class="icg">${ICS.map(k=>`<button data-ic="${k}" class="${s.ic===k?'on':''}" title="${E2(IC[k].n||k)}">${tIcon(k,true)}</button>`).join('')}</div>
   <div class="nxsec">Triunfos del sello</div>
   ${s.t.map((t,i)=>`<div class="tr2" data-i="${i}"><div class="ic2" title="Cambiar icono" data-tic="${i}" style="cursor:pointer">${tIcon(t.ic||s.ic,true)}</div><input data-t="n" value="${E2(t.n)}" placeholder="Nombre del triunfo"><input data-t="d" class="hm" value="${E2(t.d)}" placeholder="Cómo se consigue"><select data-t="m" class="hm">${opt(Object.entries(TRIM).map(([k,v])=>[k,v[0]]),t.m||'manual')}</select><select data-t="sc" class="hm" title="Qué cuenta" ${!t.m||['manual','pl','pl_total','holocartas','pase_mis','pase_nivel','estilo'].includes(t.m)?'disabled':''}>${opt([['','Esta temporada'],['all','Siempre']],t.sc||'')}</select><input data-t="goal" class="hm" type="number" min="1" value="${+t.goal||1}" title="Cuántos se necesitan" ${!t.m||t.m==='manual'?'disabled':''}><button class="nxtb r" data-tdel="${i}" title="Quitar">✕</button></div>`).join('')}
   <button class="nxtb" data-tx="addt">＋ Agregar triunfo</button>
   <p style="font-size:12px;color:#8a959c;margin:10px 0 0"><b>Esta temporada</b> solo cuenta lo que hagan desde que empezó la temporada actual; <b>Siempre</b> suma también lo de temporadas pasadas. Los triunfos con «Lo entrega el admin» se marcan desde «🎖 Entregar». Los demás se cumplen solos con lo que cada jugador hace en el sitio.</p>
   <div class="nxft"><button class="nxtb" data-tx="close">Cancelar</button><button class="nxtb y" data-tx="saveed">Guardar sello</button></div></div>`;ov.classList.add('on')}
 const IMG={};
 const FX=()=>(X.D.forja||[]).filter(f=>f&&f.c&&(f.kind||f.c.kind)!=='trofeo');
 ov.addEventListener('input',e=>{if(!ED)return;const f=e.target.dataset.f,t=e.target.dataset.t;if(f){ED[f]=f==='tint'?e.target.value!=='0':f==='rep'?e.target.checked:e.target.value;if(f==='type')drawEd()}if(t){const i=+e.target.closest('[data-i]').dataset.i;ED.t[i][t]=t==='goal'?Math.max(1,+e.target.value||1):e.target.value;if(t==='m'){if(!e.target.value||e.target.value==='manual')ED.t[i].goal=1;drawEd()}}});
 ov.addEventListener('change',e=>{if(e.target.id==='trimg'){const f=e.target.files[0];if(!f)return;if(f.size>1.5e6)return NXTOAST('La imagen pesa más de 1.5 MB.');const r=new FileReader();r.onload=()=>{IMG[ED.id]={b64:String(r.result).split(',')[1],ext:(f.name.split('.').pop()||'png').toLowerCase().replace(/[^a-z0-9]/g,'')};ED.img=r.result;drawEd()};r.readAsDataURL(f)}});
 let TIC=null;
 ov.addEventListener('click',async e=>{const b=e.target;
  const ic=b.closest('[data-ic]');if(ic&&ED){if(TIC!=null){ED.t[TIC].ic=ic.dataset.ic;TIC=null}else ED.ic=ic.dataset.ic;drawEd();return}
  const ti=b.closest('[data-tic]');if(ti){TIC=+ti.dataset.tic;NXTOAST('Elige el icono del triunfo en la cuadrícula de arriba.');ov.querySelector('.icg').scrollIntoView({behavior:'smooth',block:'center'});return}
  const fx=b.closest('[data-fx]');if(fx&&ED){const f=FX().find(z=>String(z.id)===fx.dataset.fx);if(f){ED.fxid=+f.id;ED.fxc=JSON.parse(JSON.stringify(f.c))}else{delete ED.fxid;delete ED.fxc}drawEd();return}
  const td=b.closest('[data-tdel]');if(td){ED.t.splice(+td.dataset.tdel,1);drawEd();return}
  if(b.id==='trimgx'){e.preventDefault();ED.img='';delete IMG[ED.id];drawEd();return}
  const sz=b.closest('[data-season]');if(sz){const S=(X.D.seasons||[])[+sz.dataset.season],names=new Set(((S||{}).rows||[]).map(r=>String(r.name).toLowerCase()));ov.querySelectorAll('.nxpl input').forEach(i=>{if(names.has(i.dataset.n))i.checked=true});return}
  const x=b.closest('[data-tx]');if(!x)return;const a=x.dataset.tx;
  if(a==='close'){ov.classList.remove('on');ED=null;return}
  if(a==='addt'){ED.t.push({id:'t'+Date.now().toString(36)+ED.t.length,n:'',d:'',ic:ED.ic,m:'manual',goal:1});drawEd();return}
  if(a==='saveed'){const s=ED;if(!s.n.trim())return NXTOAST('Ponle nombre al sello.');if(!s.t.length)return NXTOAST('Agrega al menos un triunfo.');s.t.forEach(t=>{if(!t.n.trim())t.n='Triunfo'});
   if(IMG[s.id]){try{NXTOAST('Subiendo imagen…');const path='img/triunfos/'+s.id+'.'+(IMG[s.id].ext||'png');await W.repoPut(path,IMG[s.id].b64,'Imagen de sello: '+s.n);s.img=path;delete IMG[s.id]}catch(x){return NXTOAST('No se pudo subir la imagen.')}}
   if(/^data:/.test(s.img||''))s.img='';s.legacy=s.type==='Legado';s.secret=s.type==='Secreto';
   const js=JSON.stringify(s).replace(/</g,'\\u003c');if(save(`D.tri=D.tri||[];const i=D.tri.findIndex(x=>x.id===${JSON.stringify(s.id)});if(i<0)D.tri.push(${js});else D.tri[i]=${js}`,'Guardó el sello «'+s.n+'»')){ov.classList.remove('on');ED=null;CUR=s.id;document.body.classList.remove('list');draw();NXTOAST('Sello guardado. Publica para que lo vean todos.')}return}
  if(a==='givesave'){const s=SEALS.find(x=>x.id===CUR);if(!s)return;const man=s.raw.t.filter(t=>!t.m||t.m==='manual').map(t=>t.id),on=[...ov.querySelectorAll('.nxpl input:checked')].map(i=>i.value),now=Date.now();
   if(save(`D.trg=D.trg||{};D.players.forEach(p=>{const g=D.trg[p.id]=D.trg[p.id]||{},on=${JSON.stringify(on)}.includes(p.id);${JSON.stringify(man)}.forEach(t=>{if(on){if(!g[t])g[t]=${now}}else delete g[t]});if(!Object.keys(g).length)delete D.trg[p.id]})`,'Entregó el sello «'+s.n+'» a '+on.length+' jugadores')){ov.classList.remove('on');draw();NXTOAST('Listo. Publica para que lo vean todos.')}return}
  if(a==='gildsave'){const s=SEALS.find(x=>x.id===CUR);if(!s)return;const sea=String(X.D.season||'Temporada'),man=s.raw.t.filter(t=>!t.m||t.m==='manual').map(t=>t.id),on=[...ov.querySelectorAll('.nxpl input:checked')].map(i=>i.value);
   if(save(`D.tgild=D.tgild||{};const sid=${JSON.stringify(s.id)},sea=${JSON.stringify(sea)},on=${JSON.stringify(on)},man=${JSON.stringify(man)};D.players.forEach(p=>{const g=D.tgild[p.id]=D.tgild[p.id]||{},L=g[sid]=g[sid]||[],i=L.indexOf(sea);if(on.includes(p.id)){if(i<0){L.push(sea);const G=(D.trg||{})[p.id];if(G)man.forEach(t=>delete G[t])}}else if(i>=0)L.splice(i,1);if(!L.length)delete g[sid];if(!Object.keys(g).length)delete D.tgild[p.id]})`,'Doró el sello «'+s.n+'» ('+sea+') a '+on.length+' jugadores')){ov.classList.remove('on');load();draw();NXTOAST('Listo. Publica para que lo vean todos.')}return}
  if(a==='all'||a==='none'){ov.querySelectorAll('.nxpl input').forEach(i=>i.checked=a==='all');return}});
 function gildOv(){const s=SEALS.find(x=>x.id===CUR);if(!s)return;const sea=String(X.D.season||'Temporada'),TG=X.D.tgild||{},done2=p=>{try{const o=W.triOf(p).find(z=>z.id===s.id);return o&&o.done}catch(e){return false}},has=p=>((TG[p.id]||{})[s.id]||[]).includes(sea),cnt=p=>((TG[p.id]||{})[s.id]||[]).length;
  ov.innerHTML=`<div class="nxb"><h3 style="color:#ffd36b">★ Dorar «${E2(s.n)}» · ${E2(sea)}</h3><p style="font-size:13px;color:#cfd6da;margin:0 0 12px">Marca a quién se lo doras en esta temporada (ya vienen marcados quienes lo completaron). A cada uno le suma ×1 y su título se vuelve dorado. Sus triunfos «Lo entrega el admin» de este sello vuelven a cero para la siguiente temporada.</p>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><button class="nxtb" data-tx="all">Todos</button><button class="nxtb" data-tx="none">Ninguno</button></div>
   <div class="nxpl">${X.players.map(p=>{const raw=(X.D.players||[]).find(z=>z.id===p.id)||p,dn=done2(raw),c=cnt(p);return`<label><input type="checkbox" value="${E2(p.id)}" ${has(p)||dn?'checked':''}>${E2(p.name)}<small style="margin-left:auto;color:${dn?'#7be3a1':'#8a959c'}">${dn?'✔ completo':''}${c?` ★×${c}`:''}</small></label>`}).join('')}</div>
   <div class="nxft"><button class="nxtb" data-tx="close">Cancelar</button><button class="nxtb y" data-tx="gildsave">Dorar</button></div></div>`;ov.classList.add('on')}
 function give(){const s=SEALS.find(x=>x.id===CUR);if(!s)return;const man=s.raw.t.filter(t=>!t.m||t.m==='manual'),G=X.D.trg||{},has=p=>man.every(t=>(G[p.id]||{})[t.id]);
  ov.innerHTML=`<div class="nxb"><h3>🎖 Entregar «${E2(s.n)}»</h3><p style="font-size:13px;color:#cfd6da;margin:0 0 12px">Marca a quién se lo das. Se marcan sus triunfos «Lo entrega el admin»${man.length<s.raw.t.length?' (los demás se siguen cumpliendo solos)':''}. Si quitas la marca, se lo retiras.</p>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${(X.D.seasons||[]).map((S,i)=>`<button class="nxtb" data-season="${i}">Marcar a los de «${E2(S.name)}»</button>`).join('')}<button class="nxtb" data-tx="all">Todos</button><button class="nxtb" data-tx="none">Ninguno</button></div>
   <div class="nxpl">${X.players.map(p=>`<label><input type="checkbox" value="${E2(p.id)}" data-n="${E2(String(p.name).toLowerCase())}" ${has(p)?'checked':''}>${E2(p.name)}</label>`).join('')}</div>
   <div class="nxft"><button class="nxtb" data-tx="close">Cancelar</button><button class="nxtb y" data-tx="givesave">Guardar</button></div></div>`;ov.classList.add('on')}
 document.addEventListener('click',e=>{const x=e.target.closest('#nxtrbar [data-tx]');if(!x)return;const a=x.dataset.tx,s=SEALS.find(z=>z.id===CUR);
  if(a==='new')edit(null);else if(a==='edit'&&s)edit(s.raw);else if(a==='give')give();else if(a==='gild')gildOv();
  else if(a==='del'&&s){if(!confirm('¿Borrar el sello «'+s.n+'»? Quien ya lo tenga perderá su título.'))return;if(save(`D.tri=(D.tri||[]).filter(x=>x.id!==${JSON.stringify(s.id)})`,'Borró el sello «'+s.n+'»')){toList()}}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on')){e.stopImmediatePropagation();ov.classList.remove('on');ED=null}},true);
 // celebración la primera vez que completas un sello
 load();toList();
 try{const k='nx_tri_'+(X.me&&X.me.id),seen=JSON.parse(localStorage.getItem(k)||'[]'),nw=SEALS.filter(s=>done(s)&&!seen.includes(s.id));if(nw.length){localStorage.setItem(k,JSON.stringify([...seen,...nw.map(s=>s.id)]));if(seen.length||nw.length<4)setTimeout(()=>celebrate(nw[0]),600)}}catch(e){}
});
