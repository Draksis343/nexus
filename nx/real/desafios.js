// Desafíos con datos reales: los desafíos activos del sitio van en «Destacados»,
// los Atemporales abajo y la actividad de la liga en el lateral. La Biblioteca sigue con juegos de ejemplo.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now();
 const RC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#d9b95b','Reliquia':'#b5564e','Atemporal':'#4fd6b8'};
 const fd=t=>t?new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'}):'—';
 const MK=['bronce','plata','oro','platino'];
 const live=(D.challenges||[]).filter(c=>c.rarity!=='Atemporal'&&c.status!=='Finalizado');
 const mine=c=>(D.results||[]).filter(r=>r.c===c.id&&r.p===X.me.id);
 const medIdx=r=>{const ms=(Array.isArray(r.ms)&&r.ms.length?r.ms:[r.m]);return Math.max(-1,...ms.map(k=>MK.indexOf(k)))};
 const realIdx={};
 live.forEach(c=>{const key='R_'+c.id;CON[key]=[RC[c.rarity]||'#ffc266',c.game||c.rarity];
  const goals=(c.goals||[]).map(g=>({n:g.name,d:g.desc||'',t:(+g.pl||0)>=50?3:(+g.pl||0)>=25?2:(+g.pl||0)>=10?1:0,pl:+g.pl||0,win:false,got:false,ra:g.ra}));if(goals[0])goals[0].win=true;
  const res=(D.results||[]).filter(r=>r.c===c.id),pls={};res.forEach(r=>{const n=X.pname(r.p);pls[n]=(pls[n]||0)+((W.rpl&&W.rpl(r))||0)});
  const id=LIB.length;realIdx[id]=c;
  LIB.push({id,t:c.title,c:key,ach:goals.length?goals:[{n:'Objetivo del desafío',d:X.strip(c.ob_bronce||c.desc).slice(0,90),t:0,win:true,got:false}],players:Object.entries(pls).map(([p,pl])=>({p,pl})),pts:1,hard:({Fácil:.1,Normal:.3,Difícil:.6,Extrema:.9}[c.difficulty]||.3),
   g:(c.img||(c.ra&&c.ra.im))?`linear-gradient(180deg,transparent 40%,#0b0d10cc),url('${X.url(c.img||c.ra.im)}') center/cover`:`linear-gradient(135deg,${RC[c.rarity]||'#ffc266'}55,#0b0d10 70%),#11161a`,real:c})});
 const PR={Nexus:'nexus',Reliquia:'anom'};FEAT.length=0;live.forEach((c,i)=>{const id=+Object.keys(realIdx).find(k=>realIdx[k]===c);const best=Math.max(-1,...mine(c).map(medIdx)),cup=+c.slots||+c.limit||+c.cupos||0,used=(D.results||[]).filter(r=>r.c===c.id).length;FEAT.push({g:id,end:fd(c.end),my:best+1,dif:c.difficulty||'Normal',pro:PR[c.rarity],cup:[Math.max(0,cup-used),cup||'?']})});FEAT.sort((a,b)=>(b.pro==='nexus')-(a.pro==='nexus'));
 const MIS=c=>`<section class="pnl"><h3>Misión <small>${esc(c.mode||'')} · ${esc(c.category||'')}</small></h3><div style="color:#cfd6da;font-size:13px;line-height:1.5">${X.strip(c.desc)}</div>${c.rules?`<p style="color:var(--muted);font-size:12px;margin:10px 0 0"><b>Reglas:</b> ${esc(X.strip(c.rules))}</p>`:''}</section>`;
 // detalle de un desafío real: misión, objetivos por medalla y quién lo ha hecho
 const og=openGame;window.openGame=function(id,feat){const g=LIB[id];og(id,feat||!!g.real);if(!g.real)return;const c=g.real;$('det').querySelectorAll('.ach .win').forEach(e=>e.remove());
  const mi=Math.max(-1,...mine(c).map(medIdx)),ms=$('det').querySelector('.ms');
  if(ms){ms.innerHTML=MK.map((k,i)=>{const t=c['ob_'+k];if(!t)return'';return`<div class="mrow${i<=mi?' on':''}" style="--mc:${MED[i][1]}"><div class="gm2"></div><div><b>${MED[i][0]}</b><p>${esc(X.strip(t))}</p></div><em>+${(W.MED&&W.MED[k]?W.MED[k].pl:MPL[i])+(c.rarity==='Nexus'?' +'+(+c.bonus||0):'')} PL</em></div>`}).join('');
   const h=ms.parentElement.querySelector('h3');if(h)h.innerHTML=`Medallas del desafío <small>${esc({Nexus:'Protocolo Nexus',Reliquia:'Anomalía',Atemporal:'Atemporal'}[c.rarity]||'Desafío')} · ${esc(c.difficulty||'')}</small>`;
   ms.parentElement.querySelectorAll('.ptb,.ptl').forEach(e=>e.remove());
   ms.parentElement.insertAdjacentHTML('afterend',MIS(c))}
  else{const col=$('det').querySelector('.dbody>div:last-child')||$('det').querySelector('.dbody');if(col)col.insertAdjacentHTML('afterbegin',MIS(c))}
  const rows=(D.results||[]).filter(r=>r.c===c.id).map(r=>`<span>${esc(X.pname(r.p))} <em>${(W.MED&&W.MED[r.m]?W.MED[r.m].n:r.m)}</em></span>`).join('');
  const who=$('det').querySelector('.who');if(who)who.innerHTML=rows||'<span style="color:var(--muted)">Nadie lo ha completado todavía. ¡Sé el primero!</span>';
  const a=$('det').querySelector('.rab');if(a){const ra=(c.goals||[]).find(x=>x.ra);a.href=c.link||(ra?'https://retroachievements.org/achievement/'+ra.ra:'#');a.target='_blank';a.textContent=c.link?'▶ Enlace del juego':'▶ Ver en RetroAchievements'}
  const lg=$('det').querySelector('.pnl h3 small');if(lg&&!(c.goals||[]).length)lg.textContent='OBJETIVO GENERAL'};
 // atemporales reales
 const at=(D.challenges||[]).filter(c=>c.rarity==='Atemporal');
 $('atl').innerHTML=at.length?at.map(c=>{const n=(D.atem||[]).filter(x=>x.c===c.id||x.t===c.title).length;return`<button class="atc"><span class="sy">∞</span><div><div class="tg2">${proTag('atem')}${difTag(c.difficulty)}</div><b>${esc(c.title)}</b><p style="margin:2px 0 0;color:var(--muted);font-size:12px">${esc(c.game||'')} · ${esc(X.strip(c.desc).slice(0,80))}</p><small style="color:#4fd6b8;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.14em">SIN FECHA LÍMITE · ${n} LO HAN LOGRADO</small></div></button>`}).join(''):'<p style="color:var(--muted)">No hay desafíos atemporales.</p>';
 // actividad reciente de la liga
 try{const F=W.feed().sort((a,b)=>b.at-a.at).slice(0,5),ago=t=>{const m=Math.round((now-t)/6e4);return m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' d'};
  $('feed').innerHTML=F.map(x=>{const p=X.byId[x.p]||{name:'—'};return`<div class="it"><div class="av" style="position:relative;overflow:hidden">${esc(p.name.slice(0,2).toUpperCase())}</div><div><b>${esc(p.name)}</b><p>${esc(x.t)} · ${esc(x.bt)} · ${ago(x.at)}</p></div><span class="pl">${x.pl?'+'+x.pl:''}</span></div>`}).join('')||'<p style="color:var(--muted);padding:10px">Sin actividad todavía.</p>';
  $('feed').querySelectorAll('.it').forEach((el,i)=>{const p=X.byId[F[i].p];if(p)NXAV(el.querySelector('.av'),p.svg,'sq')})}catch(e){}
 // PL reales de cada logro del desafío
 const og2=window.openGame;window.openGame=function(id,f){og2(id,f);const g=LIB[id];if(!g.real)return;$('det').querySelectorAll('.ach').forEach((el,i)=>{const a=g.ach[i];if(!a)return;const v=el.querySelector('.v');if(v)v.innerHTML=a.pl?`<b>+${a.pl} PL</b><small>Logro del desafío</small>`:'<small>Objetivo</small>'})};
 // racha y sincronías reales del jugador
 const sy=document.querySelector('.sync');if(sy){const st=X.me.streak||0,syn=X.me.sync||0;sy.querySelector('.r b').innerHTML=`🔥 ${st} <em>${st===1?'semana':'semanas'}</em>`;sy.querySelector('.sc b').textContent=syn;
  sy.querySelectorAll('.streak i').forEach((e,i)=>{if(i<6)e.classList.toggle('on',i<st)});sy.querySelectorAll('.sylv .sl').forEach((e,i)=>e.classList.toggle('on',i<syn))}
 drawFeat();drawLib()});
// ===== sitio real: participar, evidencias, logros y emuladores =====
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,me=X.me;
 // sin biblioteca de ejemplo ni «PL ×2» inventado
 document.querySelectorAll('.box').forEach(e=>{if(/PL de Biblioteca|Cuánto PL da cada logro/i.test(e.textContent))e.style.display='none'});const tl=document.querySelector('.tb[data-v="lib"]');if(tl)tl.style.display='none';const m2=$('more2');if(m2)m2.style.display='none';
 document.querySelectorAll('.tb[data-v] .c').forEach(c=>c.remove());
 const st=document.createElement('style');st.textContent=`@media(max-width:900px){.tb[data-v]{grid-column:span 3!important}}
 .nxjb{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--amber);background:#0b0d10aa;color:var(--amber);cursor:pointer;font:800 11px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:9px 14px}
 .nxjb.y{background:var(--amber);color:#1a1306}.nxjb.t{border-color:var(--teal);color:var(--teal)}.nxjb:hover{filter:brightness(1.15)}
 .nxev{margin-top:14px;padding:14px;border:1px solid var(--line);background:#0b0d10cc;display:grid;gap:10px;max-width:520px}
 .nxev label{display:grid;gap:4px;font:800 9px 'Fira Sans',sans-serif;letter-spacing:.16em;color:var(--muted);text-transform:uppercase}
 .nxev select,.nxev input{background:#11161a;border:1px solid #343c43;color:var(--txt);padding:9px 10px;font:500 13px 'Fira Sans',sans-serif}
 .nxev p{margin:0;font-size:11px;color:var(--muted)}`;document.head.appendChild(st);
 document.querySelectorAll('.tb.alt').forEach(b=>{if(/Logros/.test(b.textContent))b.onclick=()=>NXLOGROS();if(/Emuladores/.test(b.textContent))b.onclick=()=>{try{W.win.NXG('S.emi=0;emuView()')}catch(e){}}});
 // atemporales también se abren
 const at=(D.challenges||[]).filter(c=>c.rarity==='Atemporal'),atIds=at.map(c=>{const id=LIB.length;LIB.push({id,t:c.title,c:'R_at',ach:(c.goals||[]).length?c.goals.map((g,k)=>({n:g.name,d:g.desc||'',t:(+g.pl||0)>=50?3:(+g.pl||0)>=25?2:(+g.pl||0)>=10?1:0,pl:+g.pl||0,win:k===0,got:false})):[{n:'Objetivo',d:X.strip(c.ob_bronce||c.desc),t:0,win:true,got:false}],players:[],pts:1,hard:.3,g:(c.img||(c.ra&&c.ra.im))?`linear-gradient(180deg,transparent 40%,#0b0d10cc),url('${X.url(c.img||c.ra.im)}') center/cover`:'linear-gradient(135deg,#4fd6b855,#0b0d10 70%),#11161a',real:c});return id});
 CON['R_at']=['#4fd6b8','Atemporal'];
 document.querySelectorAll('#atl .atc').forEach((b,i)=>{if(atIds[i]!=null)b.onclick=()=>{openGame(atIds[i],false);SND.open()}});
 const MEDN={bronce:'Bronce',plata:'Plata',oro:'Oro',platino:'Platino'};
 const og=window.openGame;window.openGame=function(id,f){og(id,f);const g=LIB[id];if(!g||!g.real)return;const c=g.real,box=$('det').querySelector('.dhero .in>div:last-child');if(!box)return;
  $('det').querySelectorAll('.bg2.a').forEach(e=>e.textContent=c.rarity==='Atemporal'?'∞ Atemporal':'★ Activo');
  let inn=false,open=true;try{inn=W.partIds(c).includes(me.id);open=W.cOpen(c)}catch(e){}
  const jb=c.rarity==='Atemporal'?'':inn?(open?`<button class="nxjb t" id="nxleave">✔ Participando · Salir</button>`:'<span class="nxjb t">✔ Participas</span>'):open?`<button class="nxjb y" id="nxjoin">⚔ Participar</button>`:'';
  box.insertAdjacentHTML('beforeend',jb+`<button class="nxjb" id="nxevb">📎 Enviar evidencia</button>`);
  box.insertAdjacentHTML('afterend',`<form class="nxev" id="nxev" hidden><label>Medalla que pides<select id="nxevm"><option value="">— Elige —</option>${(c.rarity==='Atemporal'?[['atemporal','Atemporal']]:Object.entries(MEDN)).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label><label>Enlace del video de YouTube<input id="nxevu" placeholder="https://youtu.be/…" required></label><label>Comentario (opcional)<input id="nxevc" maxlength="300"></label><div><button class="nxjb y">Enviar evidencia</button></div><p>El admin la revisa y, si es válida, te da la medalla.</p></form>`);
  const on=(i,fn)=>{const e=$(i);if(e)e.onclick=fn};
  on('nxjoin',()=>NXACT('join',{id:c.id}));on('nxleave',()=>NXACT('leave',{id:c.id}));on('nxevb',()=>{const f=$('nxev');f.hidden=!f.hidden;SND.open()});
  $('nxev').onsubmit=async e=>{e.preventDefault();const m=$('nxevm').value,u=$('nxevu').value.trim(),cm=$('nxevc').value.trim();
   if(!m)return NXTOAST('Elige la medalla que pides.');if(!/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(u))return NXTOAST('El enlace debe ser de un video de YouTube.');
   const pn=X.U.nombre||X.U.mostrar||me.name,mn=MEDN[m]||'Atemporal';
   const j=await NXAPI({action:'add',etiqueta:'Evidencia',titulo:(pn+' · '+c.title+' · '+mn).slice(0,120),mensaje:'[c:'+c.id+']\nJugador: '+pn+'\nDesafío: '+c.title+'\nMedalla solicitada: '+mn+'\nVideo: '+u+'\nComentario: '+cm});
   if(j&&j.ok){$('nxev').hidden=true;$('nxevu').value='';$('nxevc').value='';NXTOAST('¡Evidencia enviada! El admin la revisará.')}else NXTOAST('No se pudo enviar. '+((j&&j.error)||''))}};
});
// al recargar después de participar, vuelve a abrir el mismo desafío
NXD.then(X=>{if(!X)return;let CG=null;const og=window.openGame;window.openGame=function(id,f){CG=id;return og(id,f)};
 const dx=()=>{const b=$('dx');if(b&&!b._nx){b._nx=1;b.addEventListener('click',()=>{CG=null})}};new MutationObserver(dx).observe($('det'),{childList:true});
 window.NXKEEP={get:()=>{const g=CG!=null&&LIB[CG];return g&&g.real?{c:g.real.id}:null},set:o=>{if(!o||!o.c)return;const i=LIB.findIndex(g=>g.real&&g.real.id===o.c);if(i>=0)openGame(i,FEAT.some(f=>f.g===i))}}});
// admin: acciones sobre el desafío abierto
NXD.then(X=>{if(!X)return;window.NXADMX=()=>{const k=window.NXKEEP&&NXKEEP.get();const c=k&&k.c&&(X.W.D.challenges||[]).find(x=>x.id===k.c);if(!c)return[];return[['✏️ Editar «'+c.title+'»','editc',{id:c.id}],['🏅 Resultados / medallas','reg',{c:c.id}],['➕ Logro del desafío','newgoal',{c:c.id}],['🗑 Borrar desafío','delc',{id:c.id}]]}});
