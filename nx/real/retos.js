// Contratos (antes Retos) con datos reales: libres (cuando quieran) + de temporada (rondas): ronda actual e historial salen del sitio.
// Si no hay retos en curso, «Mis retos» conserva los dos ejemplos y lo avisa.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const MK={participacion:'Participación',bronce:'Bronce',plata:'Plata',oro:'Oro',platino:'Platino'};
 const ini=n=>esc(String(n||'?').slice(0,2).toUpperCase());
 const rd=D.rounds||{},cur=+rd.cur||0,tot=+rd.total||0;
 const rc=document.querySelector('.rchip');if(rc&&D.retosOff)rc.style.display='none';if(rc)rc.innerHTML=tot?`<b>RONDA ${cur}</b><small>de ${tot} · esta temporada</small>`:`<b>SIN RONDAS</b><small>${D.retosOff?'Retos ocultos en el sitio':'esta temporada'}</small>`;
 const ttl=document.querySelector('.ttl small');if(ttl)ttl.textContent=X.season.name;
 // ronda actual
 const ALL=D.duels||[],duels=ALL.filter(d=>!d.lb),game=d=>{try{return W.edf(d).game||'—'}catch(e){return d.game||'—'}},st=d=>{try{return W.dst(d)}catch(e){return d.status||'—'}};
 const sc=s=>({Cumplido:'#4fd6b8','No cumplido':'#ff7772',Rechazado:'#ff7772',Aceptado:'#4fd6b8',Pendiente:'var(--cyan)'}[s]||'var(--amber)');
 $('rows').innerHTML=duels.length?duels.map(d=>{const a=X.pname(d.a),b=X.pname(d.b),s=st(d);return`<div class="rw"><div class="p"><span class="mini">${ini(a)}</span>${esc(a)}</div><div class="x">VS</div><div class="p b">${esc(b)}<span class="mini">${ini(b)}</span></div><div class="g"><b>${esc(game(d))}</b>Ronda ${esc(d.r||cur||'—')}</div><div class="r"><span class="stb" style="color:${sc(s)}">${esc(s)}</span></div></div>`}).join(''):'<p style="color:var(--muted);padding:14px">No hay contratos de temporada en curso. Puedes retar a quien quieras desde «Mis contratos».</p>';
 const sep=document.querySelector('#v-ronda .sep');if(sep)sep.textContent=`Ronda ${cur||'—'} · ${duels.length} ${duels.length===1?'duelo':'duelos'}`;
 // historial: retos cumplidos que dieron núcleo (agrupados por temporada)
 const vids=D.videos||[];
 const H=(D.results||[]).filter(r=>/^Reto/.test(r.t||'')).sort((a,b)=>b.at-a.at).map(r=>{const g=(r.t||'').replace(/^Reto:\s*/,''),b=X.pname(r.p),v=vids.find(v=>(v.title||'').includes(g)&&(v.title||'').includes(' reta a '+b)),a=v?(v.title.split('·').pop().split(' reta a ')[0]||'').trim():'Retador';return{s:r.s||D.season,a,b,g,m:MK[r.m]||r.m}});
 const G={};H.forEach(x=>(G[x.s]=G[x.s]||[]).push(x));
 $('hist').innerHTML=Object.keys(G).length?Object.entries(G).map(([t,L])=>`<div class="sep">${esc(t)} · ${L.length} ${L.length===1?'reto':'retos'}</div><div class="rows">${L.map(r=>`<div class="rw"><div class="p"><span class="mini">${ini(r.a)}</span>${esc(r.a)}</div><div class="x">VS</div><div class="p b">${esc(r.b)}<span class="mini">${ini(r.b)}</span></div><div class="g"><b>${esc(r.g)}</b>Núcleo para ${esc(r.b)}</div><div class="r"><span class="md2" style="--mc:${MC[r.m]||'#8f9aa3'}"><u></u>${esc(r.m)}</span></div></div>`).join('')}</div>`).join(''):'<p style="color:var(--muted);padding:14px">Todavía no hay retos en el historial.</p>';
 // mis contratos: tablero de tres columnas (Te retaron · En curso · Cerrados), con toda la información del contrato
 const T0=(f,d)=>{try{return f()}catch(e){return d}},meId=X.me.id,MCOL={bronce:'var(--bz)',plata:'var(--ag)',oro:'var(--au)',platino:'var(--pt)'},LV=['bronce','plata','oro','platino'];
 const MED=T0(()=>W.MED,{})||{},fin=s=>['Cumplido','No cumplido','Rechazado'].includes(s);
 const info=d=>{const e=T0(()=>W.edf(d),d),rs=T0(()=>W.dresp(d),null);let s=st(d);if(rs&&rs.e==='rechazado'&&s!=='Cumplido')s='Rechazado';if(rs&&rs.e==='aceptado'&&s==='Pendiente')s='Aceptado';return{d,e,rs,s}};
 const all=ALL.map(info).sort((a,b)=>(+b.d.at||0)-(+a.d.at||0)),mio=x=>x.d.a===meId||x.d.b===meId;
 const c1=all.filter(x=>x.d.b===meId&&!fin(x.s)&&!x.rs),c2=all.filter(x=>mio(x)&&!fin(x.s)&&!c1.includes(x)),c3=all.filter(x=>fin(x.s)&&(x.d.lb||mio(x)));
 const tb=document.querySelector('.tb[data-v="mis"] .c');if(tb)tb.textContent=c1.length+c2.length;
 const vence=x=>{const v=x.d.lb?+x.d.vence:+D.rdl;if(!v||fin(x.s))return'';const ms=v-Date.now();return ms<=0?'⏱ Plazo terminado':ms<864e5?'⏳ Vence en '+Math.max(1,Math.ceil(ms/36e5))+' h':'⏳ Vence en '+Math.ceil(ms/864e5)+' días'};
 const av=id=>`<img class="cav" src="${esc(T0(()=>NXPX.png('avatar',id),''))}" alt="">`;
 // ---- tablero: pestañas · lista · documento ----
 const now=Date.now(),AB=T0(()=>W.ABIE,[])||[],folio=id=>{let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))%9973;return'CT-'+String(h).padStart(4,'0')};
 const abi=AB.filter(k=>!k.v||k.v>now).sort((x,y)=>y.at-x.at).map(k=>{const o=k.o||{},e={game:k.g,rules:k.n,cat:o.cat,ra:o.ra};LV.forEach(m=>{if(o[m])e['ob_'+m]=o[m]});return{ab:1,d:{id:k.id,a:k.a,b:'',lb:1,vence:k.v,at:k.at},e,s:'Abierto',acc:k.acc||[]}});
 const TB={mi:['Para mí',[...c1,...c2.filter(x=>x.d.b===meId)]],ab:['Abiertos',abi],en:['Publicados por mí',[...abi.filter(x=>x.d.a===meId),...c2.filter(x=>x.d.a===meId)]],ce:['Cerrados',c3]};
 const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
 let tab=TB[ss('nx_ct')]?ss('nx_ct'):c1.length||!abi.length?'mi':'ab',sel=ss('nx_cs')||'';
 const vm=document.querySelector('#v-mis'),nav=document.querySelector('.tabs2'),tMis=nav.querySelector('[data-v="mis"]');
 tMis.insertAdjacentHTML('beforebegin',Object.entries(TB).map(([k,[n,L]])=>`<button class="tb" data-ct="${k}">${n}${L.length?` <span class="c">${L.length}</span>`:''}</button>`).join(''));tMis.style.display='none';
 vm.innerHTML='<div class="cts"><div class="ctl" id="ctl"></div><div class="ctd" id="ctd"></div></div>';
 const LOCKQ='<span class="q"><svg viewBox="0 0 32 32" fill="none" stroke="#73dbe4" stroke-width="2.5"><path d="M16 3 29 16 16 29 3 16Z"/><path d="M16 11v10M11 16h10"/></svg></span>';
 const est=x=>x.ab?(x.d.a===meId?'Publicado':x.acc.includes(meId)?'Firmado':'Disponible'):x.s==='Pendiente'?(x.d.b===meId?'Por firmar':'Sin firma'):x.s;
 const vf=x=>x.d.lb&&x.d.vence?new Date(+x.d.vence).toLocaleDateString('es-MX',{day:'numeric',month:'long'}):!x.d.lb&&+D.rdl?new Date(+D.rdl).toLocaleDateString('es-MX',{day:'numeric',month:'long'}):'Sin fecha límite';
 // núcleos en juego: qué hay que lograr para cada uno y cuánto PL da
 const nucleos=x=>{const e=x.e,ra=e.ra&&(e.ra.L||[]).length?e.ra:null,got=ra&&!x.ab?T0(()=>W.raMed({ra,end:0},x.d.b).got,{})||{}:{},won=x.ab?[]:(T0(()=>W.dms(x.d),[])||[]).concat(T0(()=>W.raDuel(x.d).ms,[])||[]);
  const C=LV.map(k=>{const pl=MED[k]?'+'+MED[k].pl+' PL':'',ok=won.includes(k);let c='';
   if(ra){const L=ra.L.filter(a=>ra.as[a.id]===k);if(!L.length)return'';const need=Math.min(L.length,+(ra.need||{})[k]||L.length);c=(L.length>1?`<p>Consigue ${need} de estos ${L.length} logros:</p>`:'')+L.map(a=>`<a class="ach${got[a.id]?' ok':''}" href="${esc(T0(()=>W.raAchUrl(a),'#'))}" target="_blank" rel="noopener"><img src="${esc(T0(()=>W.raBadge(a.b),''))}" alt="" onerror="this.style.visibility='hidden'"><span><b>${esc(a.t)}${got[a.id]?' ✓':''}</b><small>${esc(a.d||'')}</small></span></a>`).join('')}
   else if(e['ob_'+k])c=`<p>${esc(X.strip(e['ob_'+k]))}</p>`;
   return c?`<div class="nc${ok?' ok':''}" style="--mc:${MCOL[k]}"><h6><i></i>${MK[k]}<em>${ok?'✓ ':''}${pl}</em></h6>${c}</div>`:''}).filter(Boolean);
  return C.length?`<div class="sec"><span class="lb">Núcleos en juego</span><div class="ncs${ra?' ra':''}">${C.join('')}</div>${ra?`<p class="nt">${esc(ra.g&&ra.g.cn||'')}${ra.hc!==false&&!T0(()=>W.isSt(ra),false)?' · solo cuenta en modo Hardcore':''} · los núcleos se dan solos al conseguir los logros.</p>`:''}</div>`:''};
 function doc(x){const box=$('ctd');if(!x){box.innerHTML=`<div class="vac"><b>${{mi:'No tienes contratos por ahora',ab:'No hay contratos abiertos',en:'No has publicado contratos',ce:'Todavía no hay contratos cerrados'}[tab]}</b><p>${tab==='ce'?'Aquí quedan los que se cumplieron, se rechazaron o vencieron.':'Publica uno para alguien en especial o déjalo abierto para quien quiera.'}</p></div>`;return}
  const d=x.d,e=x.e,mio=d.a===meId,paraMi=d.b===meId,ya=x.ab&&x.acc.includes(meId),pend=!x.ab&&paraMi&&!x.rs&&!fin(x.s),listo=T0(()=>W.dready(d),true),canD=!x.ab&&T0(()=>W.canDef(d),false),ui=x.ab||pend?'':T0(()=>W.duelUI(d),''),v=vence(x),firmo=x.ab?(ya?meId:''):x.rs&&x.rs.e==='aceptado'?d.b:'';
  let act='';if(x.ab)act=mio?`<button class="bt" data-nx="ccan">Retirar contrato</button>`:ya?'<button class="bt" disabled>✔ Lo firmaste</button>':'<button class="bt y" data-nx="cacc">Firmar contrato</button>';
  else if(pend)act=listo?'<button class="bt y" data-nx="duelok">Firmar contrato</button><button class="bt" data-nx="duelno">Rechazar</button>':'<span class="wt">Falta que se definan los objetivos</span>';
  else act=`<span class="wt">${esc(est(x))}</span>`;
  box.innerHTML=`<article class="doc"><header><span>Contrato · ${folio(d.id)}</span><span>${x.ab?'Abierto':d.lb?'Personal':'De temporada'}${e.cat?' · '+esc(e.cat):''}</span></header><div class="bdy"><h2>${esc(e.game||'Juego por definir')}</h2>
   <div class="par"><div class="pa" data-p="${esc(d.a)}">${av(d.a)}<div><span class="lb">Publicado por</span><b>${esc(X.pname(d.a))}</b></div></div><span class="fl2x">→</span><div class="pa" ${x.ab?'':`data-p="${esc(d.b)}"`}>${x.ab?LOCKQ:av(d.b)}<div><span class="lb">Dirigido a</span><b>${x.ab?'Quien quiera':esc(X.pname(d.b))}</b>${x.ab?'<small>Sin límite de participantes</small>':''}</div></div></div>
   ${nucleos(x)||(canD?'':'<p class="nt">Aún no se definen los objetivos.</p>')}
   <div class="dos">${e.rules?`<div><span class="lb">Condición extra</span><p>${esc(X.strip(e.rules))}</p></div>`:''}<div><span class="lb">Vence</span><p>${esc(vf(x))}${v?` <small>${'· '+esc(v.replace(/^[^ ]+ /,'').toLowerCase())}</small>`:''}</p></div></div>
   ${x.ab?`<div class="sec acs"><span class="lb">Lo firmaron</span>${x.acc.length?x.acc.map(i=>`<span class="ac">${av(i)}${esc(X.pname(i))}</span>`).join(''):'<span>Nadie todavía</span>'}</div>`:''}
   ${canD?'<button class="btn2" data-nx="defreto">Definir juego y objetivos</button>':''}${ui?`<div class="nxeng">${ui}</div>`:''}</div>
   <footer class="tal"><div><div class="fi">${esc(X.pname(d.a))}</div><span>Firma de quien publica</span></div><div><div class="fi${firmo?'':' no'}">${firmo?esc(X.pname(firmo)):x.s==='Rechazado'?'Rechazado':'Sin firmar'}</div><span>Firma de quien acepta</span></div><div class="ra2"><canvas width="180" height="26"></canvas>${act}</div></footer></article>`;
  const c=box.querySelector('canvas'),g=c.getContext('2d'),q=folio(d.id)+d.id;g.fillStyle='#0b0d10';let p=0,h=7;for(let i=0;p<180;i++){h=(h*31+q.charCodeAt(i%q.length)+i)%997;const w=1+h%4;g.fillRect(p,0,w,26);p+=w+1+(h>>3)%3}
  box.querySelectorAll('[data-nx]').forEach(b=>b.onclick=()=>{if(b.dataset.nx==='cacc')ss('nx_ct','mi');NXACT(b.dataset.nx,{id:d.id})});box.querySelectorAll('.pa[data-p]').forEach(b=>b.onclick=()=>location.href='players.html?p='+encodeURIComponent(b.dataset.p))}
 function pinta(ir){const L=TB[tab][1],x=L.find(q=>q.d.id===sel)||L[0];sel=x?x.d.id:'';ss('nx_ct',tab);ss('nx_cs',sel);
  nav.querySelectorAll('.tb').forEach(b=>b.classList.toggle('on',b.dataset.ct===tab));
  $('ctl').innerHTML='<button class="btn2" id="cnw">+ Publicar contrato</button>'+L.map(q=>`<button class="cit${q===x?' on':''}" data-id="${esc(q.d.id)}">${av(q.d.a)}<b>${esc(q.e.game||'Juego por definir')}</b><i style="color:${q.ab?'var(--cyan)':sc(q.s)}">${esc(est(q))}</i><small>${esc(X.pname(q.d.a))} → ${q.ab?'Todos':esc(X.pname(q.d.b))}${q.d.vence&&!fin(q.s)?' · vence '+esc(vf(q)):''}</small></button>`).join('');
  $('cnw').onclick=()=>NXACT('cnew');$('ctl').querySelectorAll('.cit').forEach(b=>b.onclick=()=>{sel=b.dataset.id;pinta(1)});doc(x);if(ir&&innerWidth<=900)$('ctd').scrollIntoView({behavior:'smooth',block:'start'})}
 const verMis=()=>{document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-mis'))};
 nav.querySelectorAll('[data-ct]').forEach(b=>b.addEventListener('click',e=>{e.stopImmediatePropagation();verMis();tab=b.dataset.ct;sel='';pinta();wide();try{SND.open()}catch(x){}},true));
 nav.querySelectorAll('.tb[data-v]').forEach(b=>b.addEventListener('click',()=>nav.querySelectorAll('[data-ct]').forEach(t=>t.classList.remove('on'))));
 if(D.retosOff&&!duels.length)nav.querySelector('[data-v="ronda"]').style.display='none';
 const css=document.createElement('style');css.textContent=`.ui2.bd .mainz{grid-column:1/-1}.ui2.bd .rcol{display:none}
 .cts{display:grid;grid-template-columns:350px minmax(0,1fr);gap:30px;align-items:start}.cts .lb,.tal span{font:700 11px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#a3adb5}
 .ctl{display:grid;gap:10px}.ctl .btn2{margin-bottom:2px}.cav{image-rendering:pixelated;background:#1c2228;object-fit:contain}
 .cit{display:grid;grid-template-columns:44px 1fr auto;gap:2px 14px;align-items:center;padding:12px 14px;border:0;text-align:left;cursor:pointer;color:var(--txt);background:var(--esqs),#14191de6;background-repeat:no-repeat}.cit:hover{background:var(--esqs),#1c2228;background-repeat:no-repeat}.cit.on{--g-esq:linear-gradient(#ffc266,#ffc266);background:linear-gradient(#ffc266,#ffc266) 0 0/3px 100% no-repeat,#1f1c17}
 .cit .cav{grid-row:span 2;width:44px;height:44px}.cit b{font:700 15px/1.2 'Space Mono',monospace;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cit i{font:800 10px 'Fira Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase}.cit small{grid-column:2/4;font-size:12.5px;color:#a3adb5}
 .doc{max-width:960px;background:var(--esqs),#14191de6;background-repeat:no-repeat}.doc>header{display:flex;justify-content:space-between;gap:10px;padding:12px 24px;border-bottom:1px solid #343c43;font:700 12px 'Space Mono',monospace;text-transform:uppercase}.doc>header span+span{color:#a3adb5}
 .bdy{padding:18px 24px;display:grid;gap:16px}.bdy h2{margin:0;font:700 clamp(22px,3.6vh,31px)/1.05 'Space Mono',monospace;letter-spacing:-.06em;text-transform:uppercase;overflow-wrap:anywhere}
 .par{display:grid;grid-template-columns:1fr 40px 1fr;align-items:center;border-top:1px solid #343c43;border-bottom:1px solid #343c43;padding:12px 0}.fl2x{font:700 24px 'Space Mono',monospace;color:#a3adb5;text-align:center}.pa{display:flex;gap:14px;align-items:center;min-width:0}.pa[data-p]{cursor:pointer}.pa .cav,.pa .q{width:54px;height:54px;flex:none}.pa .q{display:grid;place-items:center;background:var(--esqs),#1c2228;background-repeat:no-repeat}.pa .q svg{width:30px}.pa b{display:block;font:700 19px/1.2 'Space Mono',monospace;letter-spacing:-.03em}.pa small{font-size:12.5px;color:#a3adb5}
 .ncs{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:8px}.ncs.ra{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.nc{padding:11px 13px;border:1px solid #343c43;border-top:3px solid var(--mc);background:#0b0d1099}.nc.ok{background:var(--ray)}.nc h6{display:flex;align-items:center;gap:8px;margin:0 0 5px;font:700 13px 'Space Mono',monospace;color:var(--mc)}.nc h6 i{width:15px;height:15px;border-radius:50%;border:2.5px solid var(--mc);background:radial-gradient(circle,var(--mc) 0 2.5px,transparent 3px)}.nc h6 em{margin-left:auto;font-style:normal;color:#eef0ec;font-size:12px}.nc p{margin:0;font-size:13.5px;line-height:1.35;overflow-wrap:anywhere}
 .ach{display:flex;gap:9px;align-items:center;margin-top:7px;color:inherit;text-decoration:none}.ach img{width:36px;height:36px;flex:none;background:#0b0d10}.ach b{display:block;font-size:12.5px}.ach small{display:block;font-size:11.5px;color:#a3adb5;line-height:1.35}.ach.ok b{color:var(--cyan)}
 .bdy .dos{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px 26px}.bdy .dos p{margin:3px 0 0;font-size:15px;overflow-wrap:anywhere}.bdy .dos small{color:#a3adb5}.nt{margin:8px 0 0;font-size:12px;color:#a3adb5}
 .acs{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.ac{display:flex;align-items:center;gap:7px;font-weight:700;font-size:14px}.ac .cav{width:28px;height:28px}
 .tal{display:grid;grid-template-columns:1fr 1fr 220px;background:#eef0ec;color:#0b0d10}.tal>div{padding:12px 20px}.tal span{color:#4b545a;font-size:10px}.fi{height:38px;border-bottom:2px solid #0b0d10;margin-bottom:6px;display:flex;align-items:flex-end;font:italic 700 21px/1.1 'Space Mono',monospace;letter-spacing:-.05em;padding-bottom:3px;overflow:hidden;white-space:nowrap}.fi.no{border-bottom-style:dashed;border-color:#8a959c;font:400 13px 'Fira Sans',sans-serif;letter-spacing:0;color:#4b545a}
 .tal .ra2{border-left:2px dashed #8a959c;display:grid;gap:7px;align-content:center}.tal canvas{width:100%;height:24px;display:block}.tal .bt{width:100%;padding:9px;border:2px solid #0b0d10;background:none;color:#0b0d10;font:800 12px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;clip-path:none}.tal .bt:hover{background:#0b0d1014}.tal .bt.y{background:#0b0d10;color:#ffc266}.tal .bt.y:hover{background:#252b30}.tal .bt:disabled{opacity:.6;cursor:default}.tal .wt{text-align:center;font:800 12px 'Fira Sans',sans-serif;letter-spacing:.08em;color:#0b0d10}
 .vac{padding:60px 24px;text-align:center;background:var(--esqs),var(--ray);background-repeat:no-repeat,no-repeat,no-repeat,no-repeat,no-repeat,no-repeat,no-repeat,no-repeat,repeat;color:#a3adb5}.vac b{display:block;font:700 17px 'Space Mono',monospace;color:var(--txt)}
 @media(max-width:1150px) and (min-width:901px){.cts{grid-template-columns:290px minmax(0,1fr);gap:20px}.tal{grid-template-columns:1fr 1fr}.tal .ra2{grid-column:1/-1;border-left:0;border-top:2px dashed #8a959c}}
 @media(max-width:900px){.cts{grid-template-columns:minmax(0,1fr);gap:16px}.tabs2{display:flex!important;overflow-x:auto;scrollbar-width:none;gap:16px!important}.tabs2 .tb{flex:none;white-space:nowrap}.par{grid-template-columns:1fr;gap:10px}.fl2x{display:none}.bdy{padding:16px}.doc>header{padding:10px 16px}.tal{grid-template-columns:1fr 1fr}.tal>div{padding:12px 14px}.fi{font-size:16px}.tal .ra2{grid-column:1/-1;border-left:0;border-top:2px dashed #8a959c}}`;document.head.appendChild(css);
 const main=document.querySelector('main.ui2'),wide=()=>{const t=document.querySelector('.view.on');main&&main.classList.toggle('bd',!!t&&t.id==='v-mis')};document.querySelectorAll('.tb[data-v]').forEach(t=>t.addEventListener('click',()=>setTimeout(wide)));
 pinta();wide();
 // plazo de la ronda
 if(!+D.rdl){const c=document.querySelector('.cdn');if(c&&!+D.rdf&&!duels.length)c.style.display='none';if(c){c.querySelector('.r span:last-child').textContent=D.retosOff?'EN PAUSA':'SIN PLAZO';window.END_R=0}}
 else window.END_R=+D.rdl;
 const box=$('cd1'),mine2=box.cloneNode();mine2.id='cd1r';box.style.display='none';box.after(mine2);
 const tk2=function(){const ms=Math.max(0,(window.END_R||0)-Date.now()),p=n=>String(n).padStart(2,'0');mine2.innerHTML=`<span>${p(Math.floor(ms/864e5))}<small>DÍAS</small></span><span>${p(Math.floor(ms/36e5)%24)}<small>HRS</small></span><span>${p(Math.floor(ms/6e4)%60)}<small>MIN</small></span><span>${p(Math.floor(ms/1e3)%60)}<small>SEG</small></span>`};tk2();setInterval(tk2,1000);
});
// admin: calificar los retos de la ronda
NXD.then(X=>{if(!X)return;window.NXADMX=()=>(X.W.D.duels||[]).filter(d=>!d.lb).map(d=>['⚔ '+X.pname(d.a)+' vs '+X.pname(d.b),'editd',{id:d.id}])});
// reglas para retar: las que se editan en el panel (Reglas para retar)
NXD.then(X=>{if(!X)return;const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const R=(()=>{try{return X.W.rrules()}catch(e){return null}})();if(!R)return;const ol=document.querySelector('#rules .rlist');
 if(ol)ol.innerHTML=R.L.map((r,i)=>`<li><u><span>${i+1}</span></u><div><b>${esc(r.t||'')}</b>${r.d?`<p>${esc(r.d)}</p>`:''}</div></li>`).join('');
 const tp=document.querySelector('#rules .rtip');if(tp){tp.style.display=R.tip?'':'none';tp.innerHTML=`💡 <b>Recomendado:</b> ${esc(R.tip||'')}`}});

// desde el Escuadrón del Command Center: abrir directo «Nuevo contrato»
NXD.then(X=>{if(!X)return;try{if(sessionStorage.getItem('nx_cnew')){sessionStorage.removeItem('nx_cnew');setTimeout(()=>NXACT('cnew'),300)}}catch(e){}});
