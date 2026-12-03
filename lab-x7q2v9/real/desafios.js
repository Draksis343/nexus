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
   g:c.img?`linear-gradient(180deg,transparent 40%,#0b0d10cc),url('${X.url(c.img)}') center/cover`:`linear-gradient(135deg,${RC[c.rarity]||'#ffc266'}55,#0b0d10 70%),#11161a`,real:c})});
 const PR={Nexus:'nexus',Reliquia:'anom'};FEAT.length=0;live.forEach((c,i)=>{const id=+Object.keys(realIdx).find(k=>realIdx[k]===c);const best=Math.max(-1,...mine(c).map(medIdx)),cup=+c.slots||+c.limit||+c.cupos||0,used=(D.results||[]).filter(r=>r.c===c.id).length;FEAT.push({g:id,end:fd(c.end),my:best+1,dif:c.difficulty||'Normal',pro:PR[c.rarity],cup:[Math.max(0,cup-used),cup||'?']})});FEAT.sort((a,b)=>(b.pro==='nexus')-(a.pro==='nexus'));
 // detalle de un desafío real: misión, objetivos por medalla y quién lo ha hecho
 const og=openGame;window.openGame=function(id,feat){const g=LIB[id];og(id,feat||!!g.real);if(!g.real)return;const c=g.real;$('det').querySelectorAll('.ach .win').forEach(e=>e.remove());
  const mi=Math.max(-1,...mine(c).map(medIdx)),ms=$('det').querySelector('.ms');
  if(ms){ms.innerHTML=MK.map((k,i)=>{const t=c['ob_'+k];if(!t)return'';return`<div class="mrow${i<=mi?' on':''}" style="--mc:${MED[i][1]}"><div class="gm2"></div><div><b>${MED[i][0]}</b><p>${esc(X.strip(t))}</p></div><em>+${(W.MED&&W.MED[k]?W.MED[k].pl:MPL[i])+(c.rarity==='Nexus'?' +'+(+c.bonus||0):'')} PL</em></div>`}).join('');
   const h=ms.parentElement.querySelector('h3');if(h)h.innerHTML=`Medallas del desafío <small>${esc({Nexus:'Protocolo Nexus',Reliquia:'Anomalía',Atemporal:'Protocolo Atemporal'}[c.rarity]||'Desafío')} · ${esc(c.difficulty||'')}</small>`;
   ms.parentElement.querySelectorAll('.ptb,.ptl').forEach(e=>e.remove());
   ms.parentElement.insertAdjacentHTML('afterend',`<section class="pnl"><h3>Misión <small>${esc(c.mode||'')} · ${esc(c.category||'')}</small></h3><div style="color:#cfd6da;font-size:13px;line-height:1.5">${X.strip(c.desc)}</div>${c.rules?`<p style="color:var(--muted);font-size:12px;margin:10px 0 0"><b>Reglas:</b> ${esc(X.strip(c.rules))}</p>`:''}</section>`)}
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
