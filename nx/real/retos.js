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
 // mis retos
 const mine=ALL.filter(d=>d.a===X.me.id||d.b===X.me.id).sort((a,b)=>(+b.at||0)-(+a.at||0)),tb=document.querySelector('.tb[data-v="mis"] .c');if(tb)tb.textContent=mine.length;
 // mis retos reales (las acciones usan la lógica original: definir, aceptar, rechazar, enviar evidencia)
 const T0=(f,d)=>{try{return f()}catch(e){return d}},meId=X.me.id,MCOL={bronce:'var(--bz)',plata:'var(--ag)',oro:'var(--au)',platino:'var(--pt)'};
 const card=d=>{const yo=d.a===meId,o=X.byId[yo?d.b:d.a]||{name:'—',rank:''},m=X.me,e=T0(()=>W.edf(d),d),s=st(d),pa=X.byId[d.a]||{name:'—'},pb=X.byId[d.b]||{name:'—'};
  const side=(p,cls,lab)=>`<div class="dsd ${cls}" style="--c:var(--${cls==='a'?'rtd':'rdo'})"><div class="pav" data-pid="${p.id||''}"><span>${ini(p.name)}</span></div><div><small>${lab}</small><b>${esc(p.name)}</b><p>${esc(p.rank||'')}${p.pl!=null?' · '+p.pl+' PL temporada':''}</p></div></div>`;
  const obs=['bronce','plata','oro','platino'].filter(k=>e['ob_'+k]).map(k=>`<div class="ob" style="--mc:${MCOL[k]}"><u></u><span>${esc(X.strip(e['ob_'+k]))}</span><em>${MK[k]}</em></div>`).join('');
  const ui=T0(()=>W.duelUI(d),''),canD=T0(()=>W.canDef(d),false);
  const vz=d.lb&&d.vence&&!['Cumplido','No cumplido','Rechazado'].includes(s)?Math.max(0,d.vence-Date.now()):null,vt=vz==null?'':vz<864e5?' · vence en '+Math.max(1,Math.ceil(vz/36e5))+' h':' · vence en '+Math.ceil(vz/864e5)+' días';
  return`<article class="duel"><div class="dh"><small style="display:block;font-size:10px;letter-spacing:.12em;color:var(--muted)">${d.lb?'CONTRATO LIBRE'+vt:'CONTRATO DE TEMPORADA'}</small>${yo?`Tú retas a <b>${esc(o.name)}</b>`:`Te retó <b>${esc(o.name)}</b>`}<span class="st stb" style="color:${sc(s)}">${esc(s)}</span></div>
   <div class="vs">${side(pa,'a',yo?'Retador · tú':'Retador')}<div class="dmid"><b>VS</b></div>${side(pb,'b',yo?'Retado':'Retado · tú')}</div>
   ${e.game||obs?`<div class="dbody"><div><div class="game"><div class="gi">${ini(e.game||'?')}</div><div><small>Juego</small><b>${esc(e.game||'Por definir')}</b>${e.cat?`<small>${esc(e.cat)}</small>`:''}</div></div>${e.rules?`<p style="margin:12px 0 0;font-size:12px;color:#cfd6da">«${esc(X.strip(e.rules))}»</p>`:''}</div>${obs?`<div class="obj">${obs}</div>`:''}</div>`:''}
   ${canD?`<div class="acts"><button class="btn2" data-nx="defreto" data-id="${esc(d.id)}">⚔ Configurar reto</button></div>`:''}
   ${ui?`<div class="nxeng" style="padding:4px 18px 16px">${ui}</div>`:''}</article>`};
 const vm=document.querySelector('#v-mis');
 vm.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><p style="margin:0;color:#cfd6da;font-size:13px">Reta a quien quieras, cuando quieras. Tu rival acepta, juega, sube su evidencia y tú calificas qué objetivos cumplió.</p><button class="btn2" data-nx="cnew">📜 Nuevo contrato</button></div><div class="lgd"><span style="--k:var(--rtd)"><i></i>Retador</span><span style="--k:var(--rdo)"><i></i>Retado</span></div>`+(mine.length?mine.map(card).join(''):`<p style="color:var(--muted);padding:14px">No tienes contratos abiertos. ¡Reta a alguien!</p>`);
 vm.querySelectorAll('.pav[data-pid]').forEach(el=>{const p=X.byId[el.dataset.pid];if(p){el.style.position='relative';el.style.overflow='hidden';NXAV(el,p.svg,'sq')}});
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
