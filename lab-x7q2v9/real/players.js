// Players con datos reales
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D;
 Object.assign(RK,{Recluta:['#4fd6b8',1],Rival:['#5aa9ff',2],Veterano:['#b57bff',3],'Élite':['#ff6bc6',4],Maestro:['#ff8a3d',5],Leyenda:['#ffc266',6]});
 const ach=p=>{try{const s=p.s;return W.allAch().filter(a=>W.has(p.raw,a,s)).map(a=>({n:a.name,r:a.rar})).concat((p.raw.hall||[]).map(h=>({n:h.name,r:h.rar})))}catch(e){return[]}};
 const L=X.players.map(p=>{const r=p.s.r||[],nx=Array.isArray(p.next)?p.next:null,fr=Array.isArray(p.from)?+p.from[0]:+p.from||0,span=nx?nx[0]-fr:0;
  return{n:p.name,c:p.color,lv:p.lvl,xp:span>0?Math.max(0,Math.min(1,(p.xp-fr)/span)):1,xpTxt:`${p.xp} XP${nx?' · '+nx[1]+' en '+nx[0]:''}`,r:p.rank,t:p.title?[p.title,p.titleCol]:null,
   pl:p.pl,plAll:p.plAll,md:p.medals,lg:p.ach,sy:p.sync,rw:r.filter(x=>/^Reto/.test(x.t||'')).length,tr:0,res:0,me:p.id===X.me.id?1:0,svg:p.svg,n2:p.s.n||{},ach:ach(p),prest:p.prest}});
 P.length=0;L.forEach(x=>P.push(x));cur=Math.max(0,P.findIndex(x=>x.me));
 $('lu').innerHTML='';
 const tot=document.querySelector('.cnt2');if(tot)tot.childNodes.forEach(n=>{if(n.nodeType===3&&/\/\s*8/.test(n.textContent))n.textContent=n.textContent.replace(/\/\s*8/,'/ '+P.length)});
 const os=show;window.show=function(){os();const p=P[cur];
  $('xpl').textContent=p.xpTxt;
  const d=[['PL temporada',p.pl,'total '+p.plAll],['Medallas',p.md],['Logros',p.lg],['Sincronías',p.sy],['Retos cumplidos',p.rw],['Prestigio',p.prest?['I','II','III','IV','V'][p.prest-1]||p.prest:'—']];
  $('st').innerHTML=d.map(x=>`<div class="sr"><span>${x[0]}</span><b>${x[1]}${x[2]?`<em>(${x[2]})</em>`:''}</b></div>`).join('');
  $('lc').textContent=p.ach.length+' obtenidos';
  $('ag').innerHTML=p.ach.length?p.ach.map(a=>`<u style="--k:${X.RARC[a.r]||'#a3adb5'}" title="${esc(a.n)} · ${esc(a.r||'')}"><span>★</span></u>`).join(''):'<p style="grid-column:1/-1;color:var(--muted);font-size:12px">Todavía sin logros.</p>';
  const n=p.n2;document.querySelector('#p-vit .vit').innerHTML=[['🏅',(n.platino||0),'Platino'],['🥇',(n.oro||0),'Oro'],['🥈',(n.plata||0),'Plata'],['🥉',(n.bronce||0),'Bronce'],['◈',p.sy,'Sincronías'],['⭐',p.lg,'Logros']].map(([i,v,t])=>`<div style="${v?'':'opacity:.3'}">${i}<small>${v} ${t}</small></div>`).join('');
  // roster con avatares reales
  document.querySelectorAll('#ros .rs').forEach(b=>{const q=P[+b.dataset.i];if(q&&q.svg)NXAV(b,q.svg)})};
 order();show()});
