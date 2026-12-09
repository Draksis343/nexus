// Desafíos con datos reales: los desafíos activos del sitio van en «Destacados»,
// los Atemporales abajo y la actividad de la liga en el lateral. La Biblioteca sigue con juegos de ejemplo.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now();
 const RC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#d9b95b','Reliquia':'#b5564e','Atemporal':'#4fd6b8'};
 const fd=t=>t?new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'}):'—';
 const MK=['bronce','plata','oro','platino'];
 const live=(D.challenges||[]).filter(c=>c.rarity!=='Atemporal'&&c.status!=='Finalizado');
 const mine=c=>[...(D.results||[]),...(()=>{try{return W.raRes()}catch(e){return[]}})()].filter(r=>r.c===c.id&&r.p===X.me.id);
 const mySet=c=>{const S=new Set();mine(c).forEach(r=>(Array.isArray(r.ms)&&r.ms.length?r.ms:[r.m]).forEach(k=>{const i=MK.indexOf(k);if(i>=0)S.add(i)}));return[...S]};
 const medIdx=r=>{const ms=(Array.isArray(r.ms)&&r.ms.length?r.ms:[r.m]);return Math.max(-1,...ms.map(k=>MK.indexOf(k)))};
 const realIdx={};
 live.forEach(c=>{const key='R_'+c.id;CON[key]=[RC[c.rarity]||'#ffc266',c.game||c.rarity];
  const goals=(c.goals||[]).map(g=>({n:g.name,d:g.desc||'',t:(+g.pl||0)>=50?3:(+g.pl||0)>=25?2:(+g.pl||0)>=10?1:0,pl:+g.pl||0,win:false,got:false,ra:g.ra}));if(goals[0])goals[0].win=true;
  const res=(D.results||[]).filter(r=>r.c===c.id),pls={};res.forEach(r=>{const n=X.pname(r.p);pls[n]=(pls[n]||0)+((W.rpl&&W.rpl(r))||0)});
  const id=LIB.length;realIdx[id]=c;
  LIB.push({id,t:c.title,c:key,ach:goals.length?goals:[{n:'Objetivo del desafío',d:X.strip(c.ob_bronce||c.desc).slice(0,90),t:0,win:true,got:false}],players:Object.entries(pls).map(([p,pl])=>({p,pl})),pts:1,hard:({Fácil:.1,Normal:.3,Difícil:.6,Extrema:.9}[c.difficulty]||.3),
   g:(c.img||(c.ra&&c.ra.im))?`linear-gradient(180deg,transparent 40%,#0b0d10cc),url('${X.url(c.img||c.ra.im)}') center/cover`:`linear-gradient(135deg,${RC[c.rarity]||'#ffc266'}55,#0b0d10 70%),#11161a`,real:c})});
 const PR={Nexus:'nexus',Reliquia:'anom'};FEAT.length=0;live.forEach((c,i)=>{const id=+Object.keys(realIdx).find(k=>realIdx[k]===c);const best=Math.max(-1,...mine(c).map(medIdx)),cup=+c.slots||+c.limit||+c.cupos||0,used=(D.results||[]).filter(r=>r.c===c.id).length;FEAT.push({g:id,end:fd(c.end),my:best+1,mys:mySet(c),dif:c.difficulty||'Normal',pro:PR[c.rarity],cup:[Math.max(0,cup-used),cup||'?']})});FEAT.sort((a,b)=>(b.pro==='nexus')-(a.pro==='nexus'));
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
 // desafíos con RetroAchievements: lista real de logros por medalla (sirve aunque no tengan textos de objetivos)
 const BADGE=b=>!b?'':/^https?:/.test(b)?b:'https://media.retroachievements.org/Badge/'+encodeURIComponent(b)+'.png';
 const MKN={bronce:'Bronce',plata:'Plata',oro:'Oro',platino:'Platino',goal:'Objetivo extra'};
 const raFix=c=>{const ra=c.ra;if(!ra||!Array.isArray(ra.L)||!ra.as)return;const AS=ra.as,L=ra.L.filter(a=>AS[a.id]);if(!L.length)return;
  const lo=ra.old?0:+ra.since||0,hc=ra.hc!==false,R=(()=>{try{return W.raRows()||[]}catch(e){return[]}})();
  const got=new Set(R.filter(r=>r.p===X.me.id&&+r.at>=lo&&(!hc||r.h)).map(r=>+r.a));
  const ord=k=>k==='goal'?9:MK.indexOf(k);L.sort((a,b)=>ord(AS[a.id])-ord(AS[b.id]));
  const gpl=id=>{const g=(c.goals||[]).find(x=>+x.ra===+id);return g?+g.pl||0:(+((ra.gpl||{})[id])||0)};
  const plOf=k=>(W.MED&&W.MED[k]?W.MED[k].pl:[10,20,35,50][MK.indexOf(k)]||0);
  const rows=L.map(a=>{const k=AS[a.id],i=MK.indexOf(k),col=i>=0?MED[i][1]:'#73dbe4',ok=got.has(+a.id);
   return`<div class="ach${ok?'':' lk'}" style="--k:${col}"><div class="ic">${a.b?`<img src="${BADGE(a.b)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover">`:(ok?'✔':'◆')}</div><div><b>${esc(a.t||'Logro')}${ok?'<span class="ok">✔</span>':''}</b><p>${esc(a.d||'')}</p></div><div class="v"><b style="color:${col}">${k==='goal'?(gpl(a.id)?'+'+gpl(a.id)+' PL':'Extra'):MKN[k]}</b><small>${k==='goal'?'Objetivo extra':'Medalla · +'+plOf(k)+' PL'}</small></div></div>`}).join('');
  const sec=[...$('det').querySelectorAll('.pnl')].find(p=>/^\s*Logros/i.test((p.querySelector('h3')||{}).textContent||''));
  if(sec)sec.innerHTML=`<h3>Logros <small>${L.filter(a=>got.has(+a.id)).length} / ${L.length} TUYOS · ${hc?'SOLO HARDCORE':'HARDCORE O SOFTCORE'}</small></h3>${rows}`;
  // medallas sin texto: decir qué logros piden
  const ms=$('det').querySelector('.ms');if(ms){const mi=Math.max(-1,...mine(c).map(medIdx));ms.innerHTML=MK.map((k,i)=>{const ids=L.filter(a=>AS[a.id]===k);if(!c['ob_'+k]&&!ids.length)return'';
    const need=Math.min(ids.length,Math.max(1,+((ra.need||{})[k])||ids.length)),txt=c['ob_'+k]?X.strip(c['ob_'+k]):(need<ids.length?`Consigue ${need} de estos: `:'Consigue ')+ids.map(a=>'«'+a.t+'»').join(', ');
    return`<div class="mrow${i<=mi?' on':''}" style="--mc:${MED[i][1]}"><div class="gm2"></div><div><b>${MED[i][0]}</b><p>${esc(txt)}</p></div><em>+${plOf(k)+(c.rarity==='Nexus'?+c.bonus||0:0)} PL</em></div>`}).join('')}
  // misión sin texto
  const mis=[...$('det').querySelectorAll('.pnl')].find(p=>/^\s*Misi/i.test((p.querySelector('h3')||{}).textContent||''));const md=mis&&mis.querySelector('div');
  if(md&&!md.textContent.trim()){const g=ra.g||{};md.textContent=`Desafío automático de RetroAchievements${g.t?' en '+g.t+(g.cn?' ('+g.cn+')':''):''}. Cada medalla se gana sola al desbloquear sus logros${hc?' en Hardcore':''}${lo?' desde el '+new Date(lo).toLocaleDateString('es-MX',{day:'numeric',month:'long'}):''}.`}
  const a2=$('det').querySelector('.rab');if(a2&&ra.g&&ra.g.id&&!c.link){a2.href='https://retroachievements.org/game/'+ra.g.id}
  [...$('det').querySelectorAll('.dhero .bg2')].forEach(e=>{if(/LOGROS?$/i.test(e.textContent.trim()))e.textContent=L.length+(L.length===1?' logro':' logros')})};
 window.NXRAFIX=raFix;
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
 const sy=document.querySelector('.sync');if(sy){const R=X.W.dStreak?X.W.dStreak(X.me.raw):{cur:0,best:0,ms:[],free:0,today:false},st=R.cur,DK=(()=>{try{return X.W.dskCfg()}catch(e){return{ms:[[7,10],[14,15],[30,30]],ev:30,evpl:30}}})(),lv=DK.ms.slice(0,3).map(x=>x[0]),c0=Math.min(10,lv[0]||7),cyc=st?((st-1)%c0)+1:0;
  sy.querySelector('.r span').textContent='Racha diaria';sy.querySelector('.r b').innerHTML=`🔥 ${st} <em>${st===1?'día':'días'}</em>`;
  sy.querySelectorAll('.streak i').forEach((e,i)=>{e.classList.toggle('on',i<cyc)});
  const pp=sy.querySelector('p');if(pp)pp.innerHTML=`Consigue al menos un logro al día (Biblioteca de RetroAchievements o logros del sitio). ${DK.ms.map((m,i)=>(i?(i===DK.ms.length-1?' y al':', al'):'Al día')+` <b>${m[0]}</b> ganas <b style="color:var(--amber)">+${m[1]} PL</b>`).join('')}${DK.ev&&DK.evpl?`; después, cada ${DK.ev} días, <b style="color:var(--amber)">+${DK.evpl} PL</b>`:''}.${st&&!R.today?' <b style="color:#ff9f8f">Hoy aún no consigues ninguno.</b>':''}${R.free?` <span style="color:#73dbe4">🧊 ${R.free} protector${R.free===1?'':'es'} de racha.</span>`:''}`;
  sy.querySelectorAll('.sylv .sl').forEach((e,i)=>{e.style.display=lv[i]?'':'none';e.classList.toggle('on',st>=lv[i]);const sm=e.querySelector('small');if(sm&&lv[i])sm.textContent=lv[i]+' días'});{const dots=sy.querySelectorAll('.streak i');dots.forEach((e,i)=>{e.style.display=i<c0-1||e.classList.contains('sy')?'':'none'})}const sc=sy.querySelector('.sc');if(sc)sc.innerHTML=`<b>${R.ms.length}</b><small>Premios de<br>racha</small>`}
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
 .nxev p{margin:0;font-size:11px;color:var(--muted)}.nxev[hidden]{display:none!important}`;document.head.appendChild(st);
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
// ===== Biblioteca RetroAchievements abierta: cualquier juego que juegue la liga =====
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,me=X.me,T=(f,d)=>{try{return f()}catch(e){return d}};
 const LS=T(()=>W.libStart(),0),G=LS?T(()=>W.libGames(),[])||[]:[],LT=T(()=>W.LIBT,null)||[['Común','#a3adb5',1],['Rara','#5aa9ff',2],['Épica','#b57bff',4],['Legendaria','#ffc266',8]],LM=T(()=>W.LIBM,null)||[],cap=T(()=>W.libCap(),100);
 const tab=document.querySelector('.tb[data-v="lib"]'),boxes=[...document.querySelectorAll('.box')],bx=re=>boxes.find(e=>re.test(e.textContent));
 const wkBox=bx(/PL de Biblioteca/),tiBox=bx(/Cuánto PL da cada logro/);
 document.head.insertAdjacentHTML('beforeend',`<style>@media(max-width:900px){.tb[data-v]{grid-column:span 2!important;font-size:10px!important;letter-spacing:.08em!important}.tb.alt{grid-column:span 3!important}}
 #grid.lbg{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))!important}
 .lbc{display:flex;flex-direction:column;gap:9px;text-align:left;padding:14px 15px 13px;background:linear-gradient(180deg,#141a1ff0,#0e1216f0);border:1px solid #2a3238;border-left:3px solid var(--k);color:#e9edef;font:inherit;cursor:pointer;position:relative;transition:border-color .15s,transform .15s}
 .lbc:hover{border-color:#4a5560;border-left-color:var(--k);transform:translateY(-2px)}
 .lbc .k1{display:flex;gap:6px;align-items:center;font:800 9px 'Fira Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--k)}
 .lbc .k1 em{margin-left:auto;font-style:normal;color:#ffc266;border:1px solid #ffc26688;padding:2px 6px}
 .lbc b.tt{font:700 16px 'Chakra Petch',sans-serif;line-height:1.15;color:#fff}
 .lbc .k2{display:flex;justify-content:space-between;font-size:11.5px;color:#9aa6ae}.lbc .k2 i{font-style:normal;color:#ffc266;font-weight:800}
 .lbc .pg2{height:4px;background:#ffffff12}.lbc .pg2 i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),#ffc266)}
 .lbc .who2{display:flex;gap:4px;flex-wrap:wrap}.lbc .who2 u{text-decoration:none;font:800 9.5px 'Fira Sans',sans-serif;padding:3px 6px;background:#ffffff0d;border:1px solid #ffffff1a;color:#cfd6da}.lbc .who2 u.me{border-color:#73dbe4aa;color:#73dbe4}
 .lbw{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.lbw span{font:700 10.5px 'Fira Sans',sans-serif;padding:2px 7px;background:#73dbe414;border:1px solid #73dbe433;color:#bfe9ee}.lbw span.me{background:#ffc26618;border-color:#ffc26655;color:#ffd99a}.lbw span.old{opacity:.6;border-style:dashed}
 .lbt{width:100%;border-collapse:collapse;font-size:13px}.lbt td{padding:8px 6px;border-bottom:1px solid #ffffff10}.lbt td:last-child{text-align:right;color:#ffc266;font-weight:800}.lbt tr.me td:first-child{color:#73dbe4;font-weight:800}
 .lbsel{background:#11161a;border:1px solid #343c43;color:#eef0ec;padding:9px 12px;font:700 12.5px 'Fira Sans',sans-serif;min-width:260px;margin-right:8px}#chips:has(.lbsel){display:flex;flex-wrap:wrap;gap:8px;align-items:center}
 .lbld{grid-column:1/-1;padding:30px;text-align:center;color:#9aa6ae}</style>`);
 {const at=document.querySelector('.tb[data-v="atem"]'),mq=matchMedia('(max-width:900px)'),f=()=>{if(at)at.textContent=mq.matches?'∞ Atemporal':'∞ Protocolo Atemporal'};f();mq.addEventListener('change',f)}
 if(!LS){const gr=$('grid');if(gr)gr.insertAdjacentHTML('beforebegin','<div id="lbcl" style="margin:0 0 14px;padding:12px 14px;border:1px solid #ffc26655;border-left:3px solid #ffc266;background:#ffc2660d;color:#e9d9b8;font-size:13px">La Biblioteca todavía no está abierta: puedes ver los juegos, pero los logros aún no suman PL. El admin la abre desde el panel.</div>')}
 if(tab){tab.style.display='';tab.insertAdjacentHTML('beforeend',` <span class="c">${G.length}</span>`)}
 const badge=b=>!b?'':/^https?:/.test(b)?b:'https://media.retroachievements.org/Badge/'+encodeURIComponent(b)+'.png';
 const HC=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return'hsl('+(Math.abs(h)%360)+' 70% 62%)'};
 const nm=pid=>(X.byId[pid]||{}).name||'¿?',ago=t=>{const m=(Date.now()-t)/6e4;return m<60?'hace '+Math.max(1,Math.round(m))+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' d'};
 const fd=t=>t?new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'}):'fin de temporada';
 const ids=G.map(g=>{const key='L_'+(g.cn||'RA');if(!CON[key])CON[key]=[HC(g.cn),g.cn||'RA'];const m=T(()=>W.libMine(me.id,g),{got:{},n:0,pc:0,pl:0,ms:[],last:0});
  const pls=X.players.map(p=>{const x=T(()=>W.libMine(p.id,g),{n:0,pl:0,last:0,ms:[]});return{id:p.id,p:p.name,pl:x.pl,n:x.n,last:x.last,ms:x.ms}}).filter(x=>x.n>0).sort((a,b)=>b.pl-a.pl||b.n-a.n);
  const id=LIB.length;LIB.push({id,t:g.t,c:key,lib:g,mine:m,players:pls,last:Math.max(0,...pls.map(x=>x.last)),ach:[],pts:1,hard:0,g:`linear-gradient(135deg,${HC(g.cn)}44,#0b0d10 70%),#11161a`});return id});
 ids.forEach(i=>{const g=LIB[i];if(g.lib.ft)FEAT.push({g:i,end:fd(D.sEnd),my:LM.filter(m=>g.mine.ms.includes(m[0])).length,dif:'',lib:1})});
 // catálogo completo de RetroAchievements (lo carga el admin en ra-catalogo.json)
 const LG={};ids.forEach(i=>{LG[+LIB[i].lib.id]=i});let ALL=ids.map(i=>LIB[i]),CAT=null,SHOWN=48;
 const conKey=cn=>{const k='L_'+(cn||'RA');if(!CON[k])CON[k]=[HC(cn),cn||'RA'];return k};
 // logros de antes (avance de cada quien en todos sus juegos, sin PL)
 const HG={};X.players.forEach(p=>{const R=T(()=>W.raProg(p.id),{h:[]});(R.h||[]).forEach(([gid,t,cn,na,nh,ls,ns])=>{nh=nh||+ns||0;if(!nh)return;const o=HG[gid]=HG[gid]||{t,cn,na,L:[]};o.L.push({id:p.id,p:p.name,n:nh,last:ls*1000})})});
 const addHist=g=>{const h=HG[+g.lib.id];if(!h)return;g.lib.na=g.lib.na||h.na;h.L.forEach(x=>{const e=g.players.find(y=>y.id===x.id);if(e){e.n=Math.max(e.n,x.n);e.last=Math.max(e.last||0,x.last)}else g.players.push({id:x.id,p:x.p,pl:0,n:x.n,last:x.last,ms:[]});if(x.id===me.id){g.mine.n=Math.max(g.mine.n,x.n);g.mine.last=Math.max(g.mine.last||0,x.last)}});g.players.sort((a,b)=>b.pl-a.pl||b.n-a.n);g.last=Math.max(g.last||0,...g.players.map(x=>x.last||0))};
 ids.forEach(i=>addHist(LIB[i]));
 Object.keys(HG).forEach(gid=>{if(LG[gid]!=null)return;const h=HG[gid],o={gid:+gid,t:h.t,c:conKey(h.cn),lib:{id:+gid,t:h.t,cn:h.cn,na:h.na},players:[],mine:{n:0,pl:0,got:{},ms:[],last:0},last:0,cat:1};addHist(o);ALL.push(o);LG[gid]=-1});
 if(tab){const c=tab.querySelector('.c');if(c)c.textContent=ALL.length}
 const catAt=+((D.lib||{}).catAt)||0;
 if(catAt)fetch('ra-catalogo.json?v='+catAt).then(r=>r.ok?r.json():null).then(j=>{if(!j||!Array.isArray(j.g))return;CAT=j;
  const keep=ALL.filter(o=>o.cat),extra=j.g.filter(x=>LG[x[0]]==null).map(x=>({gid:x[0],t:x[1],c:conKey(j.c[x[2]]),lib:{id:x[0],t:x[1],cn:j.c[x[2]]||'',na:x[3],tp:x[4]},players:[],mine:{n:0,pl:0,got:{},ms:[],last:0},last:0,cat:1}));
  ALL=ids.map(i=>LIB[i]).concat(keep,extra);if(tab){const c=tab.querySelector('.c');if(c)c.textContent=ALL.length>999?(ALL.length/1000).toFixed(1).replace('.0','')+'k':ALL.length}drawChips();drawLib()}).catch(()=>{});
 const openAny=o=>{if(!o.cat)return openGame(o.id);if(o.id==null){o.id=LIB.length;LIB.push(Object.assign(o,{ach:[],pts:1,hard:0,g:''}))}openGame(o.id)};
 const q=$('q');if(q)q.placeholder=catAt?'Buscar entre todos los juegos de RetroAchievements…':'Buscar en los juegos de la liga…';
 const ord=$('ord');if(ord)ord.innerHTML='<option value="rec">Actividad reciente</option><option value="pop">Más jugados por la liga</option><option value="ft">Destacados primero</option><option value="az">A → Z</option><option value="mine">Mis juegos</option>';
 window.drawChips=function(){const ks=[...new Set(ALL.map(g=>g.c))].sort((a,b)=>CON[a][1].localeCompare(CON[b][1])),cnt={};ALL.forEach(g=>{cnt[g.c]=(cnt[g.c]||0)+1});
  $('chips').innerHTML=`<select id="lbcon" class="lbsel"><option value="">🎮 Todas las consolas (${ALL.length.toLocaleString('es-MX')})</option>${ks.map(k=>`<option value="${k}"${k===CF?' selected':''}>${esc(CON[k][1])} (${cnt[k]})</option>`).join('')}</select>${CF?'<button class="chp" id="lbconx">✕ Quitar filtro de consola</button>':''}`;
  $('lbcon').onchange=e=>{CF=e.target.value;SHOWN=48;drawChips();drawLib();try{SND.tick()}catch(x){}};const bx=$('lbconx');if(bx)bx.onclick=()=>{CF='';SHOWN=48;drawChips();drawLib()}};
 window.drawLib=function(){const qq=(q&&q.value||'').trim().toLowerCase(),o=ord?ord.value:'rec';let L=ALL.filter(g=>(!CF||g.c===CF)&&(!qq||g.t.toLowerCase().includes(qq)));
  const az=(a,b)=>a.t.localeCompare(b.t);
  if(o==='az')L.sort(az);else if(o==='ft')L.sort((a,b)=>(!!b.lib.ft)-(!!a.lib.ft)||b.last-a.last||az(a,b));else if(o==='mine')L=L.filter(g=>g.mine.n).sort((a,b)=>b.mine.last-a.mine.last);else if(o==='pop')L.sort((a,b)=>b.players.length-a.players.length||b.last-a.last||az(a,b));else L.sort((a,b)=>b.last-a.last||az(a,b));
  if(qq){const sc=g=>{const t=g.t.toLowerCase();return(t===qq?0:t.startsWith(qq)?1:2)+(/^~|\[subset/i.test(g.t)?3:0)};L=L.map((g,i)=>[g,i]).sort((a,b)=>(b[0].players.length>0)-(a[0].players.length>0)||sc(a[0])-sc(b[0])||a[1]-b[1]).map(x=>x[0])}
  const gr=$('grid');gr.classList.add('lbg');const V=L.slice(0,SHOWN);
  gr.innerHTML=V.map((g,k)=>{const n=g.mine.n,na=g.lib.na||0;return`<button class="lbc" data-k="${k}" style="--k:${CON[g.c][0]}"><div class="k1">${esc(CON[g.c][1])}${g.lib.ft?'<em>★ ×2</em>':''}</div><b class="tt">${esc(g.t)}</b>
   <div class="k2"><span>${n?`Tú: ${n}${na?' / '+na:''} logros`:`${na||'¿?'} logros${g.lib.tp?' · '+g.lib.tp+' pts':''}`}</span>${g.mine.pl?`<i>+${g.mine.pl} PL</i>`:''}</div>${n&&na?`<div class="pg2"><i style="width:${Math.min(100,100*n/na)}%"></i></div>`:''}
   <div class="k2"><span>${g.players.length?`${g.players.length} de la liga · ${ago(g.last)}`:'Nadie de la liga lo ha jugado'}</span></div>${g.players.length?`<div class="who2">${g.players.slice(0,6).map(x=>`<u class="${x.id===me.id?'me':''}">${esc(x.p)} · ${x.n}</u>`).join('')}</div>`:''}</button>`}).join('')
   ||`<p class="lbld">${ALL.length?'No hay juegos con ese filtro.':(LS?'Todavía nadie de la liga ha conseguido logros en Hardcore desde que abrió la Biblioteca. ¡Juega lo que quieras en RetroAchievements y aparecerá aquí!':'Aún no hay juegos para mostrar: el admin tiene que abrir la Biblioteca y cargar el catálogo completo desde el panel.')}</p>`;
  gr.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>openAny(V[+b.dataset.k]));
  if(CF&&qq){const oth=ALL.filter(g=>g.c!==CF&&g.t.toLowerCase().includes(qq)).length;if(oth){gr.insertAdjacentHTML(L.length?'beforeend':'afterbegin',`<button class="chp" id="lbothr" style="grid-column:1/-1;justify-self:start">🔎 Hay ${oth} ${oth===1?'resultado':'resultados'} más en otras consolas · ver todas</button>`);$('lbothr').onclick=()=>{CF='';SHOWN=48;drawChips();drawLib()}}}
  const m2=$('more2');if(m2){m2.style.display=L.length>SHOWN?'block':'none';m2.textContent='Ver más juegos ('+(L.length-SHOWN)+')';m2.onclick=()=>{SHOWN+=96;drawLib()}}};
 if(q){let tq;q.addEventListener('input',e=>{e.stopImmediatePropagation();clearTimeout(tq);tq=setTimeout(()=>{SHOWN=48;drawLib()},180)},true)}
 if(ord)ord.addEventListener('change',()=>{SHOWN=48},true);
 const CACHE={};
 const og=window.openGame;window.openGame=async function(id,f){const g=LIB[id];if(!g||!g.lib)return og(id,f);const L=g.lib,m=g.mine,F=!!L.ft;
  $('det').innerHTML=`<button class="dx" id="dx">✕</button><div class="lbld">Leyendo los logros de «${esc(g.t)}»…</div>`;$('det').classList.add('on');$('det').scrollTop=0;SND.open();$('dx').onclick=closeDet;
  let j=CACHE[L.id];if(!j){j=await NXAPI({action:'libgame',game:L.id});if(j&&j.ok)CACHE[L.id]=j}
  if(!$('det').classList.contains('on'))return;
  const A=j&&j.ok?j.L:(L.L||[]).map(a=>({id:a.id,t:a.t,d:a.d,p:a.p,b:a.b,ty:a.ty,nh:a.nh})),nph=j&&j.ok?+j.g.nph||0:+L.nph||0;
  const who={};g.players.forEach(x=>{const mm=T(()=>W.libMine(x.id,L).got,{});Object.keys(mm).forEach(a=>{(who[a]=who[a]||[]).push({id:x.id,p:x.p,at:mm[a].at,t:mm[a].t})})});
  if(j&&j.ok&&j.who)Object.entries(j.who).forEach(([pid,m])=>{const nm=(X.byId[pid]||{}).name;if(!nm)return;Object.entries(m).forEach(([aid,sec])=>{const W2=who[aid]=who[aid]||[];if(!W2.some(y=>y.id===pid))W2.push({id:pid,p:nm,at:sec*1000,t:null,old:1})});if(pid===me.id)Object.keys(m).forEach(aid=>{if(!m.got)m.got={}})});
  const myOld=j&&j.ok&&j.who&&j.who[me.id]||{};
  if(j&&j.ok&&j.who)Object.entries(j.who).forEach(([pid,m])=>{const nm=(X.byId[pid]||{}).name,n=Object.keys(m).length;if(!nm||!n)return;const e=g.players.find(y=>y.id===pid);if(e)e.n=Math.max(e.n,n);else g.players.push({id:pid,p:nm,pl:0,n,last:0,ms:[]})});
  const tierNow=a=>{if(!nph)return 0;const pc=100*(+a.nh||0)/nph;return pc>=20?0:pc>=5?1:pc>=1?2:3};
  const rows=A.map(a=>{const W2=(who[a.id]||[]).sort((x,y)=>x.at-y.at),mine=W2.find(x=>x.id===me.id),t=mine&&mine.t!=null?mine.t:tierNow(a),tt=LT[t];
   return`<div class="ach${mine?'':' lk'}" style="--k:${tt[1]}"><div class="ic">${a.b?`<img src="${badge(a.b)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover">`:(mine?'✔':'◆')}</div><div><b>${esc(a.t)}${/win/i.test(a.ty||'')?'<span class="win">TERMINA EL JUEGO</span>':''}${mine?'<span class="ok">✔</span>':''}</b><p>${esc(a.d||'')}</p>${W2.length?`<div class="lbw">${W2.map(x=>`<span class="${x.id===me.id?'me':''}${x.old?' old':''}" title="${new Date(x.at).toLocaleString('es-MX')}${x.old?' · antes de la Biblioteca':''}">${esc(x.p)} · ${fd(x.at)}</span>`).join('')}</div>`:''}</div><div class="v">${mine&&mine.old?`<b style="color:#8a959c">Antes</b><small>${tt[0]} · sin PL</small>`:`<b>+${tt[2]*(F?2:1)} PL · <span style="color:#ffc4ba">+${(T(()=>W.libRqT(),[5,10,20,40])[t]||0)*(F?2:1)} 💎</span></b><small>${tt[0]}</small>`}</div></div>`}).join('');
  const got=A.filter(a=>(who[a.id]||[]).some(x=>x.id===me.id)).length;
  $('det').innerHTML=`<button class="dx" id="dx">✕</button>
  <div class="dhero" style="min-height:0;padding-top:40px"><div class="in" style="position:relative"><div class="bdg">${F?'<span class="bg2 a">★ Destacado · PL ×2</span>':''}<span class="bg2 k" style="--k:${CON[g.c][0]}">${esc(CON[g.c][1])}</span><span class="bg2">${A.length||L.na||'?'} logros</span><span class="bg2">${g.players.length} de la liga lo juegan</span></div>
   <h2>${esc(g.t)}</h2></div></div>
  <div class="dbody"><section class="pnl"><h3>Logros <small>${got} / ${A.length} TUYOS · SOLO HARDCORE</small></h3>${rows||`<p style="color:#ff9f8f">${j&&j.error?esc(j.error):'No se pudieron leer los logros (falta actualizar el servidor a la v23).'}</p>`}</section>
   <div style="display:grid;gap:18px;align-content:start">
   <section class="pnl"><h3>La liga en este juego</h3>${g.players.length?`<table class="lbt">${g.players.map(x=>`<tr class="${x.id===me.id?'me':''}"><td>${esc(x.p)}</td><td>${x.n}${A.length?' / '+A.length:''} logros${x.ms.length?' · '+x.ms.map(k=>({bronce:'🥉',plata:'🥈',oro:'🥇',platino:'💎'})[k]).join(''):''}</td><td>${x.pl?'+'+x.pl+' PL':'—'}</td></tr>`).join('')}</table>`:'<p style="margin:0;color:var(--muted)">Nadie lo ha jugado todavía.</p>'}</section>
   ${F?`<section class="pnl"><h3>Medallas del destacado <small>PL ×2</small></h3><div class="ms">${LM.map((x,k)=>`<div class="mrow${m.ms.includes(x[0])?' on':''}" style="--mc:${MED[k][1]}"><div class="gm2"></div><div><b>${x[1]}</b><p>${x[2]}</p></div><em>+${x[3]*2} PL<br><span style="color:#ffc4ba">+${T(()=>W.libRqM()[x[0]],0)} 💎</span></em></div>`).join('')}</div>
    <div class="ptb"><i style="width:${Math.min(100,m.pc*100)}%"></i><u style="left:40%;--mc:#c9d1d8"></u><u style="left:75%;--mc:#ffc266"></u></div><div class="ptl"><span>TUS PUNTOS: ${m.pts||0} / ${L.tp||m.tot||0}</span><span>${Math.round((m.pc||0)*100)}%</span></div></section>`
   :`<section class="pnl"><h3>Cómo suma</h3><p style="margin:0;color:#cfd6da;font-size:13px">Cada logro Hardcore suma PL según qué tan raro es (la rareza se guarda al momento de conseguirlo). Tope de <b style="color:var(--amber)">${cap} PL por semana</b> entre todos los juegos; se reinicia el lunes. Llevas <b style="color:var(--amber)">+${m.pl||0} PL</b> aquí.</p></section>`}
   <a class="rab" href="https://retroachievements.org/game/${+L.id}" target="_blank" rel="noopener" style="justify-self:start">Ver en RetroAchievements ↗</a>
  </div></div>`;$('dx').onclick=closeDet};
 if(wkBox){wkBox.style.display='';const u=T(()=>W.libWeekPL(me.id),0);wkBox.querySelector('.r b').innerHTML=`${u} <em>/ ${cap}</em>`;wkBox.querySelector('.hpb i').style.width=Math.min(100,cap?100*u/cap:0)+'%';
  const p=wkBox.querySelector('p');if(p)p.textContent='Tope semanal de la Biblioteca para que sea justo. Se reinicia el lunes. Los Destacados no cuentan para el tope.'}
 if(tiBox){tiBox.style.display='';const RQT=T(()=>W.libRqT(),[5,10,20,40]);$('tiers').innerHTML=LT.map((t,k)=>`<div class="tier" style="--k:${t[1]}"><i></i><span>${t[0]} · ${['20% o más de jugadores lo tiene','5–20% lo tiene','1–5% lo tiene','Menos del 1%'][k]}</span><b>+${t[2]} PL · <span style="color:#ffc4ba">+${RQT[k]} 💎</span></b></div>`).join('')+`<div class="tier" style="--k:var(--amber)"><i></i><span>En un juego Destacado</span><b>×2 PL y 💎</b></div>`}
 drawChips();drawLib();drawFeat();
 document.querySelectorAll('#fz [data-g]').forEach(b=>{const g=LIB[+b.dataset.g];if(g&&g.lib){const t=b.querySelector('.tl');if(t)t.textContent='Biblioteca · cuenta hasta '+fd(D.sEnd);const g2=b.querySelector('.gm');if(g2)g2.textContent=CON[g.c][1]+' · '+(g.lib.na||'')+' logros'}});
});
// los logros reales de RA van al final, después de los demás ajustes del detalle
NXD.then(X=>{if(!X||!window.NXRAFIX)return;const og=window.openGame;window.openGame=function(id,f){const r=og(id,f);const g=LIB[id];if(g&&g.real)try{window.NXRAFIX(g.real)}catch(e){}return r}});
// ---- mecánicas extra: contratos, jefe de la comunidad y predicciones (se prenden en el panel) ----
NXD.then(X=>{if(!X)return;const W=X.W,T=(f,d)=>{try{return f()}catch(e){return d}},E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),$$=id=>document.getElementById(id);
 document.head.insertAdjacentHTML('beforeend',`<style>.nxmc .bh small{font:700 10px 'Fira Sans',sans-serif;letter-spacing:.08em;color:var(--muted,#8a959c)}
.nxct{display:grid;gap:8px;padding:10px 16px 14px}.nxct .c{display:grid;grid-template-columns:1fr auto;gap:3px 10px;padding:8px 10px;border:1px solid #ffffff14;background:#0b0d10aa}.nxct .c.ok{border-color:#4fd6b866;background:#4fd6b80d}
.nxct .c b{font:700 12.5px 'Fira Sans',sans-serif;color:#eef0ec}.nxct .c em{font-style:normal;font:700 12px 'Space Mono',monospace;color:#ffc4ba;white-space:nowrap}.nxct .c .d{font:800 9px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase}
.nxct .bar{grid-column:1/3;height:4px;background:#ffffff14}.nxct .bar i{display:block;height:100%;background:linear-gradient(90deg,#4aa3b0,#73dbe4)}.nxct .c.ok .bar i{background:#4fd6b8}.nxct small{grid-column:1/3;font-size:11px;color:#8a959c}
.nxboss{padding:12px 16px 16px}.nxboss .top{display:flex;gap:12px;align-items:center}.nxboss .ic{width:62px;height:62px;flex:none;display:grid;place-items:center;font-size:38px;border:1px solid var(--bc);background:radial-gradient(circle,color-mix(in srgb,var(--bc) 30%,transparent),transparent 70%);animation:nxbo 2.6s ease-in-out infinite}.nxboss .ic img{width:100%;height:100%;object-fit:contain}
@keyframes nxbo{50%{transform:translateY(-3px)}}.nxboss.dead .ic{filter:grayscale(1);animation:none;opacity:.6}.nxboss h4{margin:0;font:700 17px 'Space Mono',monospace;text-transform:uppercase;letter-spacing:-.03em}.nxboss p{margin:2px 0 0;font-size:11.5px;color:#8a959c}
.nxboss .hp{position:relative;height:16px;margin:12px 0 6px;background:#2a0d0d;border:1px solid #ff6b4a55}.nxboss .hp i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ff6b4a,#ffc266);transition:width .6s}.nxboss .hp span{position:relative;display:block;text-align:center;font:700 10.5px 'Space Mono',monospace;line-height:14px;color:#fff;text-shadow:0 1px 2px #000}
.nxboss .tp{display:grid;gap:3px;margin-top:8px}.nxboss .tp div{display:flex;justify-content:space-between;font-size:12px;color:#cfd6da}.nxboss .tp b{font:700 11px 'Space Mono',monospace;color:#ffc266}.nxboss .win{margin-top:8px;padding:8px 10px;border:1px solid #4fd6b866;background:#4fd6b812;font-size:12.5px;color:#bff3e6}
.nxpr{display:grid;gap:8px;padding:10px 16px 14px}.nxpr .m{padding:9px 10px;border:1px solid #ffffff14;background:#0b0d10aa}.nxpr .m b{display:block;font:700 12.5px 'Fira Sans',sans-serif}.nxpr .m small{display:block;font-size:11px;color:#8a959c;margin-top:2px}
.nxpr .m .r{display:flex;gap:6px;align-items:center;margin-top:7px}.nxpr .m button{border:0;cursor:pointer;padding:6px 10px;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;background:linear-gradient(90deg,#c9f4f5,#ffc266);color:#1a1306}.nxpr .m .st{margin-left:auto;font:700 11px 'Space Mono',monospace;color:#ffc4ba}
#nxbet{position:fixed;inset:0;z-index:60;display:none;place-items:center;background:#05070acc;backdrop-filter:blur(6px)}#nxbet.on{display:grid}#nxbet .b{width:min(420px,92vw);padding:18px;background:linear-gradient(180deg,#1c2228,#0b0d10);border:1px solid #ffc26688}
#nxbet h3{margin:0 0 2px;font:700 18px 'Space Mono',monospace;text-transform:uppercase}#nxbet p{margin:0 0 10px;font-size:12.5px;color:#9aa6ae}#nxbet .o{display:grid;gap:6px;margin-bottom:10px}#nxbet .o button{display:flex;justify-content:space-between;gap:8px;padding:10px 12px;border:1px solid #343c43;background:#0b0d10;color:#eef0ec;cursor:pointer;font:700 13px 'Fira Sans',sans-serif;text-align:left}#nxbet .o button.on{border-color:#ffc266;background:#ffc26614;color:#ffc266}#nxbet .o small{color:#8a959c;font-weight:600}
#nxbet input{width:100%;padding:10px;background:#0b0d10;border:1px solid #343c43;color:#eef0ec;font:700 15px 'Space Mono',monospace}#nxbet .f{display:flex;gap:8px;margin-top:12px}#nxbet .f button{flex:1;padding:10px;border:1px solid #343c43;background:#14191d;color:#eef0ec;cursor:pointer;font:800 11px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase}#nxbet .f button.y{background:linear-gradient(90deg,#c9f4f5,#ffc266);color:#1a1306;border:0}</style>`);
 document.body.insertAdjacentHTML('beforeend','<div id="nxbet"><div class="b"></div></div>');
 const left=ms=>{const h=Math.max(0,Math.floor(ms/36e5));return h>=24?Math.floor(h/24)+' d '+(h%24)+' h':h+' h'};
 const DIF=[['Fácil','#7fe0a0'],['Medio','#73dbe4'],['Difícil','#ff9f8f']];
 function draw(){const me=X.me&&X.me.raw,anchor=document.querySelector('.box.sync')||document.querySelector('.box.kpi');if(!anchor)return;document.querySelectorAll('.nxmc').forEach(e=>e.remove());const now=Date.now(),w=T(()=>W.mWeek(now),0);let h='';
  if(T(()=>W.mOn('contratos'),false)&&me){const L=T(()=>W.ctProg(me,w),[]),done=L.filter(c=>c.ok).length;
   h+=`<section class="box nxmc"><div class="bh"><span>📜 Contratos de la semana</span><small>${done}/${L.length} · se renuevan en ${left(w+7*864e5-now)}</small></div><div class="nxct">${L.map(c=>`<div class="c${c.ok?' ok':''}"><span><span class="d" style="color:${DIF[c.d][1]}">${DIF[c.d][0]}</span><br><b>${E(c.t)}</b></span><em>${c.ok?'✓ ':''}+${c.rq} 💎</em><div class="bar"><i style="width:${Math.round(c.v/c.goal*100)}%"></i></div><small>${c.v} / ${c.goal}${c.ok?' · ¡Cumplido! Las Reliquias ya son tuyas':''}</small></div>`).join('')}</div></section>`}
  if(T(()=>W.mOn('jefe'),false)){const B=T(()=>W.bossOf(w),null);if(B){const top=Object.entries(B.by).sort((a,b)=>b[1]-a[1]).slice(0,3),mine=me?B.by[me.id]||0:0,pct=Math.round((B.hp-B.dmg)/B.hp*100);
   const B2=Object.assign({},B,{img:B.img?(X.url?X.url(B.img):B.img):''});
   h+=`<section class="box nxmc nxbossb"><div class="bh"><span>⚔ Jefe de la comunidad</span><small>${B.dead?'Derrotado':'Huye en '+left(B.end-now)}</small></div><div style="padding:16px 16px 14px">${window.NXBOSS?NXBOSS.html(B2,{sm:1}):''}
    <p style="margin:12px 0 0;font-size:11.5px;color:#8a959c;line-height:1.45">Cada logro, medalla y reto de cualquiera de la liga le hace daño. Si cae antes del lunes, todos los que le pegaron ganan <b style="color:#ffc4ba">+${B.rq} 💎</b>.<br>Tu daño esta semana: <b style="color:#ff8a8a">${mine}</b> · Común 1 · Rara 2 · Épica 4 · Legendaria 8 (×2 en Destacados) · medalla 10 · reto 10</p>
    ${top.length?`<div style="display:grid;gap:3px;margin-top:8px">${top.map(([p,v],i)=>`<div style="display:flex;justify-content:space-between;font-size:12px;color:#cfd6da"><span>${['🥇','🥈','🥉'][i]} ${E(T(()=>W.pname(p),'?'))}</span><b style="font:700 11px 'Space Mono',monospace;color:#ff8a8a">${v}</b></div>`).join('')}</div>`:''}
    ${B.dead?`<div style="margin-top:8px;padding:8px 10px;border:1px solid #4fd6b866;background:#4fd6b812;font-size:12.5px;color:#bff3e6">💥 ¡Derrotado! ${mine?`Ganaste <b>+${B.rq} 💎</b>.`:'No le pegaste esta vez: la próxima semana llega otro.'}</div>`:''}</div></section>`}}
  if(T(()=>W.mOn('pred'),false)){const M=T(()=>W.mktList(),[]),bets=T(()=>W.betsAll(),[]),mineB=me?bets.filter(b=>b.p===me.id):[];
   const open=M.filter(m=>m.open),past=M.filter(m=>!m.open&&mineB.some(b=>b.k===m.k&&b.id===String(m.id))).slice(0,3);
   const row=m=>{const P=T(()=>W.mktPool(m),{tot:0,per:{}}),my=mineB.find(b=>b.k===m.k&&b.id===String(m.id)),inside=me&&m.who.has(me.id),opt=k=>(m.opts.find(o=>o.k===k)||{n:k}).n;let st='';
    if(my){const pay=T(()=>W.betPay(my),0);st=m.open||(!m.win&&!m.void)?`Apostaste ${my.amt} 💎 a «${E(opt(my.pick))}»`:m.void?`Anulada · te regresamos ${my.amt} 💎`:pay>my.amt?`🎉 Ganaste ${pay} 💎`:pay===my.amt?`Nadie le atinó · te regresamos ${my.amt} 💎`:`Perdiste ${my.amt} 💎`}
    return`<div class="m"><b>${E(m.title)}</b><small>${E(m.q)} · Bote: ${P.tot} 💎</small><div class="r">${m.open&&!my&&!inside&&me?`<button data-bet="${m.k}|${E(m.id)}">🎲 Predecir</button>`:''}${inside&&m.open?'<small>Participas: no puedes apostar aquí.</small>':''}<span class="st">${st}</span></div></div>`};
   h+=`<section class="box nxmc"><div class="bh"><span>🎲 Predicciones</span><small>Apuesta Reliquias</small></div><div class="nxpr">${open.length||past.length?[...open,...past].map(row).join(''):'<p style="font-size:12px;color:#8a959c;margin:0">No hay torneos ni retos abiertos para predecir ahora. Aparecen aquí cuando arranca un torneo (antes de su primera partida) o cuando alguien manda un reto.</p>'}</div></section>`}
  if(h){anchor.insertAdjacentHTML('afterend',h);if(window.NXBOSS)NXBOSS.mount(document)}}
 // ---- ventana de apuesta ----
 let BET=null;
 function betOpen(k,id){const m=T(()=>W.mkt(k,id),null),me=X.me&&X.me.raw;if(!m||!m.open||!me)return;const bal=T(()=>W.rqBal(me),0),mn=T(()=>W.BETMIN(),10),mx=Math.min(bal,T(()=>W.BETMAX(),200)),P=T(()=>W.mktPool(m),{tot:0,per:{}});BET={m,pick:null};
  const box=document.querySelector('#nxbet .b');box.innerHTML=`<h3>🎲 Predecir</h3><p>${E(m.title)}<br><b style="color:#eef0ec">${E(m.q)}</b></p><div class="o">${m.opts.map(o=>`<button data-pk="${E(o.k)}"><span>${E(o.n)}</span><small>${P.per[o.k]||0} 💎 apostadas</small></button>`).join('')}</div>
   ${bal<mn?`<p style="color:#ff9f8f">Necesitas al menos ${mn} 💎 (tienes ${bal}).</p>`:`<label style="font-size:12px;color:#9aa6ae">¿Cuántas Reliquias? (${mn} a ${mx} · tienes ${bal})</label><input type="number" id="nxbamt" min="${mn}" max="${mx}" value="${Math.min(mx,Math.max(mn,50))}">`}
   <p style="margin-top:10px;font-size:11.5px">Si aciertas, te llevas tu parte del bote según lo que apostaste. Si nadie le atina o se anula, te regresamos tus Reliquias. No se puede cambiar después.</p><div class="f"><button data-bx="0">Cancelar</button>${bal<mn?'':'<button class="y" data-bx="1">Apostar</button>'}</div>`;$$('nxbet').classList.add('on')}
 addEventListener('click',async e=>{const b=e.target.closest('[data-bet]');if(b){e.preventDefault();e.stopPropagation();const [k,id]=b.dataset.bet.split('|');betOpen(k,id);return}
  if(!e.target.closest('#nxbet'))return;if(e.target.id==='nxbet'){$$('nxbet').classList.remove('on');return}
  const pk=e.target.closest('[data-pk]');if(pk&&BET){BET.pick=pk.dataset.pk;document.querySelectorAll('#nxbet [data-pk]').forEach(x=>x.classList.toggle('on',x===pk));return}
  const bx=e.target.closest('[data-bx]');if(!bx)return;if(bx.dataset.bx==='0'){$$('nxbet').classList.remove('on');return}
  if(!BET||!BET.pick)return NXTOAST('Elige tu predicción.');const me=X.me.raw,bal=T(()=>W.rqBal(me),0),mn=T(()=>W.BETMIN(),10),mx=Math.min(bal,T(()=>W.BETMAX(),200)),amt=Math.floor(+($$('nxbamt')||{}).value||0);
  if(amt<mn||amt>mx)return NXTOAST(`Apuesta entre ${mn} y ${mx} Reliquias.`);const rid=('bet:'+BET.m.k+':'+BET.m.id+':'+BET.pick+':'+amt);if(rid.length>40)return NXTOAST('No se pudo registrar esta apuesta.');
  bx.disabled=true;bx.textContent='…';const j=await NXAPI({action:'passclaim',rids:[rid]});if(!j||!j.ok){bx.disabled=false;bx.textContent='Apostar';return NXTOAST('No se pudo registrar. Inténtalo de nuevo.')}
  T(()=>W.win.NXG(`PASSC.push({p:${JSON.stringify(me.id)},r:${JSON.stringify(rid)},at:Date.now()})`));$$('nxbet').classList.remove('on');NXTOAST('🎲 Predicción registrada: '+amt+' 💎');try{SND.open()}catch(_){}draw()},true);
 draw();if(window.NXON)NXON(draw);setInterval(draw,60000)});
// ===== misiones diarias (se activan en el panel) =====
NXD.then(X=>{if(!X||!X.me)return;const W=X.W,T=(f,d)=>{try{return f()}catch(e){return d}},esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const draw=()=>{document.querySelectorAll('.nxdm').forEach(e=>e.remove());const C=T(()=>W.dmCfg(),null);if(!C||!C.on)return;const me=X.me.raw,d=T(()=>W.dayN(Date.now()),0),x=T(()=>W.dmDay(me,d),null),S=T(()=>W.dmSum(me),{done:0,perf:0});if(!x)return;
  const anchor=document.querySelector('.box.sync')||document.querySelector('.box.kpi');if(!anchor)return;const el=document.createElement('section');el.className='box nxdm';
  el.innerHTML=`<style>.nxdm .dmr{display:grid;grid-template-columns:22px 1fr auto;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid #ffffff10}.nxdm .dmr:last-of-type{border:0}.nxdm .dmr i{width:20px;height:20px;display:grid;place-items:center;border:1px solid #4a535b;font-style:normal;font-size:12px}.nxdm .dmr.ok i{background:#4fd6b8;border-color:#4fd6b8;color:#05231c}.nxdm .dmr b{font:600 13px 'Fira Sans',sans-serif}.nxdm .dmr.ok b{color:#a3adb5;text-decoration:line-through}.nxdm .dmr small{font:700 12px 'Space Mono',monospace;color:#ffc266}.nxdm .pb{height:3px;background:#ffffff14;margin-top:4px}.nxdm .pb u{display:block;height:100%;background:#73dbe4}.nxdm .ft{font-size:12px;color:#a3adb5;margin:8px 0 0}</style>
   <div class="bh"><span>🎯 Misiones de hoy</span><small>${x.done}/${x.M.length}</small></div>
   ${x.M.map(m=>`<div class="dmr${m.ok?' ok':''}"><i>${m.ok?'✓':''}</i><div><b>${esc(m.t)}</b><div class="pb"><u style="width:${Math.round(100*m.v/m.n)}%"></u></div></div><small>${m.v}/${m.n}</small></div>`).join('')}
   <p class="ft">Cada misión: <b style="color:var(--amber)">+${C.rw.pl} PL</b>${C.rw.rq?` · <b style="color:#73dbe4">+${C.rw.rq} 💎</b>`:''}${C.rw.xp?` · +${C.rw.xp} XP`:''}. ${x.perfect?'<b style="color:#4fd6b8">¡Día perfecto!</b>':'Completa las 3 para el <b>día perfecto</b>'}: +${C.pf.pl} PL${C.pf.rq?` · +${C.pf.rq} 💎`:''}. Cambian a medianoche. Llevas <b>${S.done}</b> misiones y <b>${S.perf}</b> días perfectos.</p>`;
  anchor.after(el)};
 draw();NXON&&NXON(draw)});
