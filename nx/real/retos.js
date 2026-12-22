// Contratos (antes Retos) con datos reales: libres (cuando quieran) + de temporada (rondas): ronda actual e historial salen del sitio.
// Si no hay retos en curso, «Mis retos» conserva los dos ejemplos y lo avisa.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const MK={participacion:'Participación',bronce:'Bronce',plata:'Plata',oro:'Oro',platino:'Platino'};
 const ini=n=>esc(String(n||'?').slice(0,2).toUpperCase());
 const rd=D.rounds||{},cur=+rd.cur||0,tot=+rd.total||0;
 const rc=document.querySelector('.rchip');if(rc)rc.innerHTML=tot?`<b>RONDA ${cur}</b><small>de ${tot} · esta temporada</small>`:`<b>SIN RONDAS</b><small>${D.retosOff?'Retos ocultos en el sitio':'esta temporada'}</small>`;
 const ttl=document.querySelector('.ttl small');if(ttl)ttl.textContent=X.season.name;
 // ronda actual
 const ALL=D.duels||[],duels=ALL.filter(d=>!d.lb),game=d=>{try{return W.edf(d).game||'—'}catch(e){return d.game||'—'}},st=d=>{try{return W.dst(d)}catch(e){return d.status||'—'}};
 const sc=s=>({Cumplido:'#4fd6b8','No cumplido':'#ff7772',Rechazado:'#ff7772',Aceptado:'#4fd6b8',Pendiente:'var(--cyan)'}[s]||'var(--amber)');
 $('rows').innerHTML=duels.length?duels.map(d=>{const a=X.pname(d.a),b=X.pname(d.b),s=st(d);return`<div class="rw"><div class="p"><span class="mini">${ini(a)}</span>${esc(a)}</div><div class="x">VS</div><div class="p b">${esc(b)}<span class="mini">${ini(b)}</span></div><div class="g"><b>${esc(game(d))}</b>Ronda ${esc(d.r||cur||'—')}</div><div class="r"><span class="stb" style="color:${sc(s)}">${esc(s)}</span></div></div>`}).join(''):'<p style="color:var(--muted);padding:14px">No hay contratos de temporada en curso. Puedes retar a quien quieras desde «Mis contratos».</p>';
 const sep=document.querySelector('#v-ronda .sep');if(sep)sep.textContent=`Ronda ${cur||'—'} · ${duels.length} ${duels.length===1?'duelo':'duelos'}`;
 // historial: retos cumplidos que dieron medalla (agrupados por temporada)
 const vids=D.videos||[];
 const H=(D.results||[]).filter(r=>/^Reto/.test(r.t||'')).sort((a,b)=>b.at-a.at).map(r=>{const g=(r.t||'').replace(/^Reto:\s*/,''),b=X.pname(r.p),v=vids.find(v=>(v.title||'').includes(g)&&(v.title||'').includes(' reta a '+b)),a=v?(v.title.split('·').pop().split(' reta a ')[0]||'').trim():'Retador';return{s:r.s||D.season,a,b,g,m:MK[r.m]||r.m}});
 const G={};H.forEach(x=>(G[x.s]=G[x.s]||[]).push(x));
 $('hist').innerHTML=Object.keys(G).length?Object.entries(G).map(([t,L])=>`<div class="sep">${esc(t)} · ${L.length} ${L.length===1?'reto':'retos'}</div><div class="rows">${L.map(r=>`<div class="rw"><div class="p"><span class="mini">${ini(r.a)}</span>${esc(r.a)}</div><div class="x">VS</div><div class="p b">${esc(r.b)}<span class="mini">${ini(r.b)}</span></div><div class="g"><b>${esc(r.g)}</b>Medalla para ${esc(r.b)}</div><div class="r"><span class="md2" style="--mc:${MC[r.m]||'#8f9aa3'}"><u></u>${esc(r.m)}</span></div></div>`).join('')}</div>`).join(''):'<p style="color:var(--muted);padding:14px">Todavía no hay retos en el historial.</p>';
 // mis contratos: tablero de tres columnas (Te retaron · En curso · Cerrados), con toda la información del contrato
 const T0=(f,d)=>{try{return f()}catch(e){return d}},meId=X.me.id,MCOL={bronce:'var(--bz)',plata:'var(--ag)',oro:'var(--au)',platino:'var(--pt)'},LV=['bronce','plata','oro','platino'];
 const MED=T0(()=>W.MED,{})||{},fin=s=>['Cumplido','No cumplido','Rechazado'].includes(s);
 const info=d=>{const e=T0(()=>W.edf(d),d),rs=T0(()=>W.dresp(d),null);let s=st(d);if(rs&&rs.e==='rechazado'&&s!=='Cumplido')s='Rechazado';if(rs&&rs.e==='aceptado'&&s==='Pendiente')s='Aceptado';return{d,e,rs,s}};
 const all=ALL.map(info).sort((a,b)=>(+b.d.at||0)-(+a.d.at||0)),mio=x=>x.d.a===meId||x.d.b===meId;
 const c1=all.filter(x=>x.d.b===meId&&!fin(x.s)&&!x.rs),c2=all.filter(x=>mio(x)&&!fin(x.s)&&!c1.includes(x)),c3=all.filter(x=>fin(x.s)&&(x.d.lb||mio(x)));
 const tb=document.querySelector('.tb[data-v="mis"] .c');if(tb)tb.textContent=c1.length+c2.length;
 const vence=x=>{const v=x.d.lb?+x.d.vence:+D.rdl;if(!v||fin(x.s))return'';const ms=v-Date.now();return ms<=0?'⏱ Plazo terminado':ms<864e5?'⏳ Vence en '+Math.max(1,Math.ceil(ms/36e5))+' h':'⏳ Vence en '+Math.ceil(ms/864e5)+' días'};
 const objetivos=x=>{const e=x.e,ra=e.ra&&(e.ra.L||[]).length?e.ra:null,pl=k=>MED[k]?'+'+MED[k].pl+' PL':'';
  if(ra){const got=T0(()=>W.raMed({ra,end:0},x.d.b).got,{})||{};return LV.map(k=>{const L=ra.L.filter(a=>ra.as[a.id]===k);if(!L.length)return'';const need=Math.min(L.length,+(ra.need||{})[k]||L.length);
    return`<div class="om" style="--mc:${MCOL[k]}"><h6><u></u>${MK[k]}<em>${pl(k)}</em></h6>${L.length>1?`<p>Consigue ${need} de estos ${L.length} logros:</p>`:''}${L.map(a=>`<a class="ach${got[a.id]?' ok':''}" href="${esc(T0(()=>W.raAchUrl(a),'#'))}" target="_blank" rel="noopener"><img src="${esc(T0(()=>W.raBadge(a.b),''))}" alt="" onerror="this.style.visibility='hidden'"><span><b>${esc(a.t)}${got[a.id]?' ✓':''}</b><small>${esc(a.d||'')}</small></span></a>`).join('')}</div>`}).join('')+`<p class="nt">${esc(ra.g&&ra.g.cn||'')}${ra.hc!==false&&!T0(()=>W.isSt(ra),false)?' · solo cuenta en modo Hardcore':''} · la medalla se da sola al conseguir los logros.</p>`}
  return LV.filter(k=>e['ob_'+k]).map(k=>`<div class="om" style="--mc:${MCOL[k]}"><h6><u></u>${MK[k]}<em>${pl(k)}</em></h6><p>${esc(X.strip(e['ob_'+k]))}</p></div>`).join('')};
 const av=id=>`<span class="cav" data-pid="${esc(id)}">${ini(X.pname(id))}</span>`;
 const card=(x,col,cerrado)=>{const d=x.d,e=x.e,ui=T0(()=>W.duelUI(d),''),canD=T0(()=>W.canDef(d),false),v=vence(x);
  const ms=(T0(()=>W.dms(d),[])||[]).concat(T0(()=>W.raDuel(d).ms,[])||[]).filter((k,i,L)=>L.indexOf(k)===i);
  const obs=objetivos(x),det=`${e.rules?`<div class="cond"><small>📌 Condiciones</small>${esc(X.strip(e.rules))}</div>`:''}${obs?`<div class="oms">${obs}</div>`:''}`;
  const pg=d.lb&&d.vence&&x.s==='Aceptado'?Math.min(100,Math.max(0,Math.round(100*(Date.now()-d.at)/(d.vence-d.at||1)))):null;
  return`<article class="ct" style="--c:${col}"><div class="k">${av(d.a)}<span>${esc(X.pname(d.a))} ➜ ${esc(X.pname(d.b))}</span><i style="color:${sc(x.s)};border-color:${sc(x.s)}">${x.s==='Pendiente'?(d.b===meId?'Por responder':'Sin respuesta'):esc(x.s)}</i></div>
   <h5>${esc(e.game||'Juego por definir')}</h5>
   <div class="meta"><span>${d.lb?'Contrato libre':'De temporada'}</span>${e.cat?`<span class="cg">${esc(e.cat)}</span>`:''}${v?`<span>${v}</span>`:''}</div>
   ${cerrado?`<div class="res" style="color:${sc(x.s)}">${x.s==='Cumplido'?'🏅 '+esc(X.pname(d.b))+(ms.length?' · '+ms.map(k=>MK[k]||k).join(', '):''):x.s==='Rechazado'?'✕ Rechazado':'✕ No cumplido'}</div>${det?`<details><summary>Ver contrato</summary>${det}</details>`:''}`:det||(canD?'':'<p class="nt">Aún no se definen los objetivos.</p>')}
   ${pg!=null?`<div class="pg"><u style="width:${pg}%"></u></div><small class="pgt">${pg}% del plazo</small>`:''}
   ${canD?`<div class="acts2"><button class="btn2" data-nx="defreto" data-id="${esc(d.id)}">⚔ Configurar reto</button></div>`:''}
   ${ui?`<div class="nxeng">${ui}</div>`:''}</article>`};
 const col=(t,c,L,cerr)=>`<div class="col" style="--c:${c}"><h4><i></i>${t}<small>${L.length}</small></h4>${L.length?L.map(x=>card(x,c,cerr)).join(''):'<p class="vac">Nada por aquí.</p>'}</div>`;
 const vm=document.querySelector('#v-mis');
 vm.innerHTML=`<div class="bhd"><p>Reta a quien quieras, cuando quieras. Tu rival acepta, juega, sube su evidencia y tú calificas qué objetivos cumplió.</p><button class="btn2" data-nx="cnew">📜 Nuevo contrato</button></div><div class="board">${col('Te retaron','#ff7772',c1)}${col('En curso','#ffc266',c2)}${col('Cerrados','#4fd6b8',c3,true)}</div>`;
 const css=document.createElement('style');css.textContent=`.ui2.bd .mainz{grid-column:1/-1}.ui2.bd .rcol{display:none}
 .bhd{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}.bhd p{margin:0;color:#cfd6da;font-size:13px}
 .board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}@media(max-width:1000px){.board{grid-template-columns:minmax(0,1fr)}}
 .col h4{margin:0 0 10px;display:flex;align-items:center;gap:8px;font:700 12px 'Space Mono',monospace;text-transform:uppercase}.col h4 i{width:9px;height:9px;transform:rotate(45deg);background:var(--c)}.col h4 small{margin-left:auto;color:var(--muted)}.vac{color:var(--muted);font-size:12px}
 .ct{position:relative;margin-bottom:12px;padding:14px 16px 14px 18px;background:linear-gradient(180deg,#1c2228f0,#11161af0);border:1px solid var(--line);clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%)}.ct::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c)}
 .ct .k{display:flex;align-items:center;gap:8px;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.ct .k i{margin-left:auto;margin-right:8px;font-style:normal;border:1px solid;padding:2px 7px}
 .cav{position:relative;width:26px;height:26px;flex:none;overflow:hidden;display:grid;place-items:center;background:#0b0d10;font-size:9px}
 .ct h5{margin:10px 0 6px;font:700 15px/1.25 'Space Mono',monospace}.ct .meta{display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:11px;color:var(--muted)}.ct .meta .cg{border:1px solid var(--line);padding:1px 7px;text-transform:uppercase;font-weight:700;font-size:10px}
 .cond{margin-top:10px;padding:8px 10px;background:#ffc2660f;border-left:2px solid var(--amber);font-size:12px;color:#e6eaec;overflow-wrap:anywhere}.cond small{display:block;font:800 9px 'Fira Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--amber);margin-bottom:2px}
 .oms{display:grid;gap:8px;margin-top:10px}.om{border-top:1px dashed #ffffff18;padding-top:8px}.om h6{margin:0;display:flex;align-items:center;gap:7px;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mc)}.om h6 u{width:8px;height:8px;transform:rotate(45deg);background:var(--mc)}.om h6 em{margin-left:auto;font-style:normal;color:var(--amber)}.om p{margin:4px 0 0;font-size:12px;color:#cfd6da;overflow-wrap:anywhere}
 .ach{display:flex;gap:9px;align-items:center;margin-top:6px;color:inherit;text-decoration:none}.ach img{width:36px;height:36px;flex:none;background:#0b0d10}.ach b{display:block;font-size:12px}.ach small{display:block;font-size:11px;color:var(--muted);line-height:1.35}.ach.ok b{color:var(--cyan)}
 .nt{margin:8px 0 0;font-size:11px;color:var(--muted)}.res{margin-top:10px;font:700 13px 'Space Mono',monospace}.ct details{margin-top:8px}.ct summary{cursor:pointer;font-size:11px;color:var(--cyan)}
 .ct .pg{height:5px;background:#ffffff12;margin-top:12px}.ct .pg u{display:block;height:100%;background:var(--amber)}.pgt{display:block;text-align:right;font-size:10px;color:var(--muted)}
 .acts2,.ct .nxeng{margin-top:10px}.ct .nxeng:empty{display:none}`;document.head.appendChild(css);
 const main=document.querySelector('main.ui2'),wide=()=>{const t=document.querySelector('.tb[data-v].on');main&&main.classList.toggle('bd',!!t&&t.dataset.v==='mis')};wide();document.querySelectorAll('.tb[data-v]').forEach(t=>t.addEventListener('click',wide));
 vm.querySelectorAll('.cav[data-pid]').forEach(el=>{const p=X.byId[el.dataset.pid];if(p)NXAV(el,p.svg,'sq')});
 vm.querySelectorAll('[data-nx]').forEach(b=>b.onclick=()=>NXACT(b.dataset.nx,{id:b.dataset.id}));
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
