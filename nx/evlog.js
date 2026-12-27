// NEXUS ARENA · Logros por evento (NXEVL): franja con sello, fecha y avance + rejilla de iconos + detalle.
// La usan Eventos y la pestaña Colección del perfil. En modo admin deja cambiar iconos, sellos y marcar logros secretos.
(()=>{
 const E=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const RARC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#ffc266','Anomalía':'#ff5c8a','Reliquia':'#ff5c8a'};
 // iconos provisionales (12×12) de WinterFest: se usan hasta que el admin suba los definitivos
 const C={k:'#0b0d10',w:'#ffffff',g:'#8a959c',d:'#4b545a',r:'#ff7772',o:'#ff9a4d',a:'#ffc266',b:'#5aa9ff',c:'#9fe7ef',m:'#9a6440',n:'#6e4329',t:'#4fd6b8',p:'#b57bff'};
 const F=l=>['....'+(l>2?'aa':'..')+'....'+'..',l>1?'...'+'a..a'+'.....':'............',l>0?'..a.oo.a....':'............','....oooo....','...ooaaoo...','...oawwao...','..gggggggg..','..gddddddg..','..gdrrrrdg..','..gdrrrrdg..','..gddddddg..','..gg....gg..'];
 const SP={k0:F(0),k1:F(1),k2:F(2),k3:F(3),
 carbon:['............','.....dd.....','...ddggd....','..ddgggdd...','..dddgddddd.','.ddddddddgd.','.ddgddddggd.','.dgggdddddd.','.ddgddddddd.','..ddddgddd..','...dddddd...','............'],
 cabana:['............','....ww......','...wwww..mm.','..wwwwwwwmm.','.wwwwwwwwww.','wwmmmmmmmmww','..mnnnnnnm..','..mnaanmmm..','..mnaanmam..','..mnnnnmmm..','..mnnnnmmm..','wwwwwwwwwwww'],
 lana:['............','.ww......ww.','.wrw.ww.wrw.','wwrwwwwwwrww','wwrrwrrwrrww','ww.rwwwwr.ww','ww.rrrrrr.ww','...rwwwwr...','...rrwwrr...','...rwwwwr...','...rrrrrr...','...wwwwww...'],
 fuego:['.....r......','.....rr.....','...r.rrr....','...rrrorr...','..rroooor.r.','..roooaorrr.','.rrooaaaoor.','.roooawaaor.','.rooawwwaor.','..rooawaor..','.nnmmnnmmnn.','nmmnnmmnnmmn'],
 regalo:['............','...aa..aa...','...a.aa.a...','....aaaa....','.rrrraarrrr.','.rrrraarrrr.','.aaaaaaaaaa.','..rrraarrr..','..rrraarrr..','..rrraarrr..','..rrraarrr..','............'],
 lobo:['............','.gg......gg.','.gdg....gdg.','.gggggggggg.','.ggkgggggkg.','.ggaggggagg.','..gggwwggg..','..ggwwwwgg..','...gwkkwg...','....wwww....','...tttttt...','..tt.aa.tt..'],
 monte:['............','.....ww.....','....wwww..r.','...wwwwbw.r.','...wbwbbb...','..bbbbbbbb..','..bbbbbbbbb.','.bbbbbbbbbb.','.ww.....www.','.wwwwwwwwww.','wwwwwwwwwwww','............'],
 tumba:['............','...gggggg...','..gggggggg..','..gggddggg..','..gddddddg..','..gggddggg..','..gggddggg..','..gggddggg..','..gggggggg..','..gggggggg..','.wwggggggww.','wwwwwwwwwwww'],
 copo:['.....cc.....','..c..cc..c..','..cc.cc.cc..','...cccccc...','....cwwc....','cccccwwccccc','cccccwwccccc','....cwwc....','...cccccc...','..cc.cc.cc..','..c..cc..c..','.....cc.....'],
 sello:['....dddd....','..ddwwwwdd..','.ddbbccbbdd.','.dbbwccwbbd.','ddbcwccwcbdd','ddbbccccbbdd','ddbbccccbbdd','ddbcwccwcbdd','.dbbwccwbbd.','.ddbbccbbdd.','..ddmmmmdd..','....nnnn....']};
 const PROV={mwx8hu6p909:'k0',mwx8vzbzq2n:'k1',mwx8vzbz5kq:'k2',mwx8vzbzhlk:'k3',mwxnkg5tvqs:'carbon',mwxp9qi7jw3:'cabana',mwxp9qi7blm:'lana',mwxp9qi7tzb:'fuego',mwxp9qi7i3u:'regalo',mwxr5y9n8ta:'lobo',mwxr7p8srvs:'monte',mwxr7p8smfk:'tumba',mwxr7p8sxxy:'copo',evmwoo5wywu6v:'sello'},IM={};
 const spr=k=>{if(IM[k])return IM[k];const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');SP[k].forEach((r,j)=>[...r].forEach((q,i)=>{if(C[q]){x.fillStyle=C[q];x.fillRect(i,j,1,1)}}));return IM[k]=c.toDataURL()};
 let X=null,ALL=[];const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const adm=()=>!!(X&&T(()=>X.W.A,null)),prev=()=>X.W.win.NXPREV=X.W.win.NXPREV||{};
 const src=p=>prev()[p]||X.url(p),ok=p=>/^img\/[\w./-]+$/.test(p||'');
 const icono=(it,col)=>ok(it.icon)?src(it.icon):PROV[it.id]?spr(PROV[it.id]):window.NXRA?NXRA.badge(it.name||it.title,col):spr('sello');
 function leer(x){X=x;const W=X.W,now=Date.now(),me=X.me&&X.me.id;
  ALL=(X.D.events||[]).map(e=>{const D={};T(()=>W.evDoneL(e),[]).forEach(q=>{(D[q.k]=D[q.k]||{})[q.p]=q.at||0});
   const st=T(()=>W.evSt(e),''),veil=T(()=>W.evVeil(e),false)&&!adm();
   const L=veil?[]:[...(e.ch||[]).map(c=>['c',c]),...(e.ac||[]).map(a=>['a',a])].map(([t,it])=>{const k=t+':'+it.id,by=D[k]||{};return{k,t,n:it.name||'',d:it.desc||'',rar:it.rar==='Reliquia'?'Anomalía':it.rar||'Común',dif:t==='c'?it.dif||'':'',pl:+it.pl||0,xp:+it.xp||0,by,sec:!!it.sec,ve:!it.sec||adm()||!!(me&&me in by),ic:icono(it,RARC[it.rar]||'#a3adb5'),pro:!ok(it.icon)}});
   const se=ok(e.sello)?src(e.sello):PROV[e.id]?spr(PROV[e.id]):window.NXRA?NXRA.badge(e.title,'#ffc266'):spr('sello');
   return{id:e.id,n:e.title||'Evento',sub:e.sub||'',s:+e.start||0,f:+e.end||0,st,veil,se,seOk:ok(e.selloOk)?src(e.selloOk):se,pro:!ok(e.sello),proOk:!ok(e.selloOk),L}});return ALL}
 const F1=t=>new Date(t).toLocaleDateString('es-MX',{day:'numeric',month:'short'}),FA=t=>new Date(t).toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
 const fecha=e=>e.s&&e.f?`${F1(e.s)} al ${FA(e.f)}`:e.s?`Desde el ${FA(e.s)}`:e.f?`Hasta el ${FA(e.f)}`:'Sin fecha';
 const got=(e,p)=>e.L.filter(x=>p in x.by).length,full=(e,p)=>e.L.length>0&&got(e,p)===e.L.length;
 const img=(s,c)=>`<img src="${E(s)}" alt="" class="${c||''}" onload="if(this.naturalWidth<=96)this.style.imageRendering='pixelated'">`;
 const SEC='<span class="evq">?</span>';
 // destacados: «evento|c:id» separados por comas, guardados con el estilo del jugador
 const dest=p=>String((T(()=>X.W.EQ[p],null)||{}).dest||'').split(',').map(k=>{const i=k.indexOf('|'),e=ALL.find(q=>q.id===k.slice(0,i)),it=e&&e.L.find(q=>q.k===k.slice(i+1));return it&&p in it.by?{key:k,e,it}:null}).filter(Boolean).slice(0,5);
 async function destacar(key){const p=X.me&&X.me.id;if(!p)return;const L=dest(p).map(d=>d.key),on=L.includes(key);if(!on&&L.length>=5)return NXTOAST('Ya tienes 5 destacados. Quita uno para poner este.');
  const N=on?L.filter(k=>k!==key):[...L,key],prv={...(X.W.EQ[p]||{})},nx={...prv,dest:[...N,...String(prv.dest||'').split(',').filter(k=>/^c\|/.test(k))].join(',')};X.W.EQ[p]=nx;pinta();
  const j=await NXAPI({action:'equip',eq:nx});if(j&&j.ok)NXTOAST(on?'Quitado de tus destacados.':'Listo, ya aparece en tu perfil.');else{X.W.EQ[p]=prv;pinta();NXTOAST(j&&j.error==='sesion'?'Tu sesión venció. Vuelve a entrar.':'No se pudo guardar. Inténtalo de nuevo.')}}
 // ---- dibujo ----
 const ST={op:{},sel:{}};let pinta=()=>{};
 const cuerpo=(e,p,tipo)=>{const mio=X.me&&X.me.id===p,A=adm();let i=Math.min(ST.sel[e.id]||0,e.L.length-1);if(tipo&&(!e.L[i]||e.L[i].t!==tipo))i=e.L.findIndex(q=>q.t===tipo);const x=e.L[i];if(!x)return`<div class="evb0">${e.veil?'Los logros se revelan cuando empiece el evento.':'Este evento no tiene logros.'}</div>`;
  const D=dest(p).map(d=>d.key),on=p in x.by,key=e.id+'|'+x.k,quien=Object.keys(x.by).filter(q=>X.byId[q]),n=quien.length,tot=X.players.length;
  const pz=(y,j)=>`<button class="evti${p in y.by?'':' no'}${j===i?' on':''}" data-evi="${e.id}:${j}" aria-label="${y.ve?E(y.n):'Logro secreto'}">${y.ve?img(y.ic):SEC}${tipo?`<b>${y.ve?E(y.n):'Secreto'}</b>`:''}${D.includes(e.id+'|'+y.k)?'<i class="evst"></i>':''}</button>`,gr=t=>`<div class="evgr${tipo?' nm':''}">${e.L.map((y,j)=>!t||y.t===t?pz(y,j):'').join('')}</div>`,tt=(t,n)=>{const Z=e.L.filter(y=>y.t===t);return`<h5 class="evh5">${n} <span>${Z.filter(y=>p in y.by).length}/${Z.length}</span></h5>${gr(t)}`};
  return`<div class="evbd"><div>${tipo?gr(tipo):e.L.some(y=>y.t==='c')&&e.L.some(y=>y.t==='a')?tt('c','Desafíos')+tt('a','Logros'):gr()}</div>
   <div class="evdt"><span class="eves${on?'':' n'}">${on?'Desbloqueado'+(x.by[p]?' · '+FA(x.by[p]):''):e.st==='Finalizado'?(mio?'No lo conseguiste':'No lo consiguió'):'Pendiente'}${x.sec?' · Secreto':''}</span>
    <h4>${x.ve?E(x.n):'???'}</h4>${x.ve?(x.d?`<p>${E(x.d)}</p>`:''):'<p>Solo quien lo consiguió sabe qué hay que hacer.</p>'}
    <div class="evpt"><b>+${x.pl} PL</b>${x.xp?`<b>+${x.xp} XP</b>`:''}${x.dif?`<span>${E(x.dif)}</span>`:`<span style="color:${RARC[x.rar]||'#a3adb5'}">${E(x.rar)}</span>`}</div>
    <div class="evqn">${n?quien.slice(0,6).map(q=>`<span title="${E(X.pname(q))}">${X.byId[q].svg}</span>`).join('')+`<small>${n} de ${tot} lo ${n===1?'tiene':'tienen'}</small>`:'<small>Nadie lo tiene todavía</small>'}</div>
    ${mio&&on?`<button class="evbt${D.includes(key)?'':' y'}" data-evd="${key}">${D.includes(key)?'Quitar de mi perfil':'Destacar en mi perfil'}</button>`:''}
    ${A?`<div class="evad"><small>Modo admin</small><button class="evbt" data-evu="${key}">Cambiar icono</button>${x.pro?'':`<button class="evbt" data-evx="${key}">Quitar icono</button>`}<button class="evbt" data-evs="${key}">${x.sec?'Ya no es secreto':'Hacer secreto'}</button></div>`:''}</div></div>${A&&tipo!=='c'?`<div class="evad evse"><small>Sello del evento</small><button class="evbt" data-evu="${e.id}|sello">Cambiar sello</button><button class="evbt" data-evu="${e.id}|selloOk">Sello al completar${e.proOk?' (opcional)':''}</button>${e.pro?'':`<button class="evbt" data-evx="${e.id}|sello">Quitar sello</button>`}${e.proOk?'':`<button class="evbt" data-evx="${e.id}|selloOk">Quitar el de completar</button>`}</div>`:''}`};
 const franja=(e,p)=>{const g=got(e,p),t=e.L.length,k=full(e,p),op=ST.op[e.id];
  return`<article class="evfr${k?' ok':''}${op?' op':''}"><button class="evhd" data-evo="${e.id}" aria-expanded="${!!op}">${img(k?e.seOk:e.se,'evsl')}<span class="evnm"><b>${E(e.n)}</b><small>${fecha(e)}${e.sub?' · '+E(e.sub):''}${e.st==='En curso'?' · En curso':''}</small></span><span class="evpg"><b>${g}<i>/${t}</i></b><span class="evsg">${t<=30?e.L.map((_,j)=>`<i class="${j<g?'y':''}"></i>`).join(''):''}</span></span><span class="evch"></span></button>${op?cuerpo(e,p):''}</article>`};
 // ---- admin: cambios en data.json (quedan sin publicar hasta «Publicar») ----
 const edit=(code,msg)=>T(()=>X.W.win.NXG(`(()=>{pre=JSON.stringify(D);const e=(D.events||[]).find(v=>v.id===__EV);if(!e)return;const it=[...(e.ch||[]),...(e.ac||[])].find(v=>v.id===__IT);${code};pend=${JSON.stringify(msg)};touch()})()`.replace('__EV',JSON.stringify(EV)).replace('__IT',JSON.stringify(IT))));
 let EV='',IT='';
 const aplica=(key,campo,val,msg)=>{const i=key.indexOf('|');EV=key.slice(0,i);const r=key.slice(i+1),v=JSON.stringify(val);IT=/^[ca]:/.test(r)?r.slice(2):'';
  edit(IT?`if(!it)return;${val?`it.${campo}=${v}`:`delete it.${campo}`}`:`${val?`e.${r}=${v}`:`delete e.${r}`}`,msg);leer(X);pinta()};
 const nombre=key=>{const i=key.indexOf('|'),e=ALL.find(q=>q.id===key.slice(0,i)),it=e&&e.L.find(q=>q.k===key.slice(i+1));return it?it.n:(e?e.n:'')};
 function subir(key){const f=document.createElement('input');f.type='file';f.accept='image/png,image/webp,image/gif,image/jpeg';f.onchange=()=>{const a=f.files[0];if(!a)return;const r=new FileReader();r.onload=()=>{const m=new Image();m.onerror=()=>NXTOAST('Ese archivo no se pudo leer como imagen.');m.onload=async()=>{let u=String(r.result),ext=({'image/webp':'webp','image/gif':'gif','image/jpeg':'jpg'})[a.type]||'png';
    if(a.size>3e5||m.width>512||m.height>512){const z=Math.min(1,256/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(m.width*z));c.height=Math.max(1,Math.round(m.height*z));c.getContext('2d').drawImage(m,0,0,c.width,c.height);u=c.toDataURL('image/png');ext='png'}
    const path='img/eventos/'+key.replace(/[^\w]+/g,'-')+'-'+Date.now().toString(36)+'.'+ext;NXTOAST('Subiendo imagen…');
    try{await X.W.repoPut(path,u.split(',')[1],'Icono de evento')}catch(e){return NXTOAST('No se pudo subir la imagen. Revisa tu sesión de admin.')}
    prev()[path]=u;aplica(key,'icon',path,'Cambió una imagen del evento: '+nombre(key));NXTOAST('Imagen lista. Publica para que la vean todos.')};m.src=String(r.result)};r.readAsDataURL(a)};f.click()}
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-evo],[data-evi],[data-evd],[data-evu],[data-evx],[data-evs]');if(!b||!X)return;const d=b.dataset;ev.preventDefault();
  if(d.evo){ST.op[d.evo]=!ST.op[d.evo];if(ST.op[d.evo]&&API.abre)API.abre(d.evo);T(()=>SND.open());pinta()}
  else if(d.evi){const i=d.evi.lastIndexOf(':');ST.sel[d.evi.slice(0,i)]=+d.evi.slice(i+1);T(()=>SND.hover());pinta()}
  else if(d.evd)destacar(d.evd);
  else if(!adm())return;
  else if(d.evu)subir(d.evu);
  else if(d.evx)aplica(d.evx,'icon','','Quitó una imagen del evento: '+nombre(d.evx));
  else if(d.evs){const n=nombre(d.evs),i=d.evs.indexOf('|'),it=(ALL.find(q=>q.id===d.evs.slice(0,i))||{L:[]}).L.find(q=>q.k===d.evs.slice(i+1));if(it){aplica(d.evs,'sec',it.sec?'':true,(it.sec?'Quitó lo secreto a: ':'Hizo secreto: ')+n);NXTOAST('Listo. Publica para que lo vean todos.')}}});
 const API=window.NXEVL={leer,franja,cuerpo,got,full,dest,fecha,img,SEC,ST,all:()=>ALL,pinta:f=>{pinta=f},ir:key=>{const i=key.indexOf('|'),e=ALL.find(q=>q.id===key.slice(0,i));if(!e)return;ST.op[e.id]=true;const j=e.L.findIndex(q=>q.k===key.slice(i+1));if(j>=0)ST.sel[e.id]=j}};
 document.head.insertAdjacentHTML('beforeend',`<style>
 .evfr{margin:0 0 12px}.evhd{display:grid;grid-template-columns:58px minmax(0,1fr) auto 24px;gap:18px;align-items:center;width:100%;padding:12px 20px;border:0;background:#14191de6;color:#eef0ec;text-align:left;cursor:pointer}.evhd:hover{background:#1c2228}
 .evsl{width:54px;height:54px;object-fit:contain;filter:grayscale(1)}.evnm b{display:block;font:700 23px/1.1 'Space Mono',monospace;letter-spacing:-.05em}.evnm small{display:block;margin-top:3px;font:400 13px 'Fira Sans',sans-serif;color:#a3adb5}
 .evpg{text-align:right}.evpg b{font:700 21px 'Space Mono',monospace;letter-spacing:-.04em}.evpg b i{font-style:normal;color:#a3adb5}.evsg{display:flex;gap:3px;margin-top:6px;justify-content:flex-end}.evsg i{width:11px;height:6px;background:#343c43}.evsg i.y{background:#c9d1d8}
 .evch{width:12px;height:12px;border:solid #a3adb5;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}.evfr.op .evch{transform:rotate(-135deg)}
 .evfr.ok .evhd{background:#ffc266;color:#1a1306}.evfr.ok .evhd:hover{background:#ffd394}.evfr.ok .evnm small,.evfr.ok .evpg b i{color:#1a1306cc}.evfr.ok .evsl{filter:none}.evfr.ok .evsg i{background:#1a1306}.evfr.ok .evch{border-color:#1a1306}
 .evbd{display:grid;grid-template-columns:minmax(0,1fr) 320px;background:#14191de6}.evb0{padding:34px 20px;text-align:center;background:#14191de6;color:#a3adb5}
 .evgr{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:12px;padding:20px;align-content:start}.evti{position:relative;aspect-ratio:1;display:grid;place-items:center;border:0;background:none;cursor:pointer;padding:0}.evti img{width:62px;height:62px;object-fit:contain}.evti.no img{filter:grayscale(1) brightness(.6)}.evti:hover{background:#ffffff0d}.evti.on{background:#ffffff0d;box-shadow:inset 0 0 0 1px #eef0ec}
 .evgr.nm{grid-template-columns:repeat(auto-fill,minmax(134px,1fr))}.nm .evti{aspect-ratio:auto;align-content:start;gap:9px;padding:13px 8px 12px}.nm .evti b{font:500 13.5px/1.25 'Fira Sans',sans-serif;color:#eef0ec;text-align:center}.nm .evti.no b{color:#a3adb5}
 .evh5{display:flex;justify-content:space-between;margin:0;padding:16px 22px 0;font:700 15px 'Space Mono',monospace;letter-spacing:-.03em;color:#eef0ec}.evh5 span{color:#a3adb5}
 .evst{position:absolute;right:5px;top:5px;width:10px;height:10px;background:#ffc266;transform:rotate(45deg)}.evq{width:54px;height:60px;display:grid;place-items:center;background:#000;color:#fff;font:700 25px 'Space Mono',monospace;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
 .evdt{display:flex;flex-direction:column;gap:11px;padding:20px;border-left:1px solid #343c43}.eves{font:700 11px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#4fd6b8}.eves.n{color:#a3adb5}.evdt h4{margin:0;font:700 19px/1.2 'Space Mono',monospace;letter-spacing:-.04em;color:#eef0ec}.evdt p{margin:0;font-size:14px;line-height:1.4;color:#cfd6da}
 .evpt{display:flex;flex-wrap:wrap;gap:4px 14px;font:700 13px 'Space Mono',monospace;color:#eef0ec}.evpt span{color:#a3adb5}.evqn{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.evqn>span{width:28px;height:28px;background:#1c2228;overflow:hidden}.evqn>span>*{width:100%!important;height:100%!important}.evqn small{font-size:13px;color:#a3adb5}
 .evbt{padding:10px 14px;border:2px solid #8a959c;background:none;color:#eef0ec;font:800 11.5px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}.evbt:hover{border-color:#eef0ec;background:#ffffff0f}.evbt.y{background:#ffc266;border-color:#ffc266;color:#1a1306}.evbt.y:hover{background:#ffd394}
 .evad{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:12px;border-top:1px dashed #56616a}.evad small{flex-basis:100%;font:700 11px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#a3adb5}.evad .evbt{padding:7px 10px;border-width:1px;font-size:11px;letter-spacing:.04em;text-transform:none}.evse{padding:12px 20px;background:#14191de6}
 @media(max-width:900px){.evhd{grid-template-columns:42px minmax(0,1fr) auto;gap:12px;padding:11px 12px}.evch,.evsg{display:none}.evsl{width:42px;height:42px}.evnm b{font-size:18px}.evpg b{font-size:17px}.evbd{grid-template-columns:minmax(0,1fr)}.evgr{grid-template-columns:repeat(4,1fr);gap:6px;padding:12px}.evti img{width:50px;height:50px}.evdt{order:-1;border-left:0;border-bottom:1px solid #343c43;padding:16px}}
 </style>`);
})();
