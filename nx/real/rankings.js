// Rankings con datos reales
NXD.then(X=>{if(!X)return;const D=X.D;
 const row=p=>[p.name,p.color,p.title,p.titleCol,p.rank,p.pl,p.medals,p.ach,p.xp,p.plAll,0];
 const cur=X.players.map(row);
 const hist=(D.seasons||[]).map(s=>({name:s.name,rows:(s.rows||[]).map(r=>{const p=X.players.find(q=>q.name===r.name)||{};return[r.name,p.color||'#a3adb5',r.ttl&&r.ttl.name||'',X.RARC[r.ttl&&r.ttl.rar]||'#a3adb5',r.rank||'Recluta',+r.pl||0,+r.medals||0,+r.g||0,0,+r.pl||0,0]})}));
 const set=L=>{P.length=0;L.forEach(r=>P.push(r))};set(cur);
 // selector de temporada
 const sel=$('seas');sel.innerHTML=`<option value="cur">${esc(X.season.name)} (actual)</option>`+hist.map((s,i)=>`<option value="${i}">${esc(s.name)}</option>`).join('');
 sel.onchange=()=>{try{SND.open()}catch(e){}set(sel.value==='cur'?cur:hist[+sel.value].rows);draw()};
 // avatares reales sobre las iniciales
 const svg=Object.fromEntries(X.players.map(p=>[p.name,p.svg]));
 document.head.insertAdjacentHTML('beforeend','<style>.nxcv::before{display:none!important}.nxcv .nxcw{position:absolute;inset:-8%;display:grid;place-items:center;z-index:1}</style>');
 const od=draw;window.draw=function(){od();document.querySelectorAll('.pd .av, .rw .mav').forEach(el=>{const n=el.closest('.pd,.rw').querySelector('b').textContent,p=X.players.find(q=>q.name===n);if(!svg[n])return;const pod=el.matches('.pd .av');let c={};try{c=NXCOS.of(X.W,p.raw)}catch(e){}el.classList.add('nxcv');el.querySelectorAll(':scope>span').forEach(x=>x.style.display='none');el.querySelectorAll('.nxcw').forEach(x=>x.remove());const w=document.createElement('div');w.className='nxcw';w.innerHTML=NXCOS.avatar({svg:svg[n],marco:c.marco,borde:c.borde,efecto:pod?c.efecto:null,size:Math.round((el.offsetWidth||40)*(pod?1.15:1.1))});el.appendChild(w)});
  document.querySelectorAll('.rw').forEach(r=>r.classList.toggle('me',r.querySelector('b').textContent===X.me.name))};
 // tarjetas de campeones
 const hc=document.querySelectorAll('.hc');
 if(hc[0])hc[0].innerHTML=`<div class="cup">🏆</div><div><small>${esc(X.season.name)} · en curso</small><b>${esc(cur[0]?cur[0][0]+' va primero':'¿Quién será?')}</b><p>${X.season.left!=null?'Quedan '+X.season.left+' días':''}</p></div>`;
 const last=hist[hist.length-1];if(hc[1]&&last&&last.rows[0]){const w=last.rows.slice().sort((a,b)=>b[5]-a[5])[0];hc[1].innerHTML=`<div class="cup">🏆</div><div><small>${esc(last.name)}</small><b>${esc(w[0])}</b><p>${esc(w[4])} · ${w[5]} PL</p></div>`}
 // tu posición y récords
 const L=X.players,me=X.me,i=L.indexOf(me),top=L[0];const mp=document.querySelector('.me2');
 if(mp&&me){mp.querySelector('.big').innerHTML=`<b>#${i+1}</b><span>${esc(me.name)}</span>`;mp.querySelector('.up').textContent=me.rank+' · Nv '+me.lvl;mp.querySelector('p').innerHTML=i===0?'¡Vas en primer lugar! Defiende tu puesto.':`Te faltan <b>${Math.max(1,top.pl-me.pl+1)} PL</b> para alcanzar a <b>${esc(top.name)}</b> (#1).`}
 const best=(k)=>L.slice().sort((a,b)=>b[k]-a[k])[0];const rec=document.querySelector('.recs');
 if(rec){const R=[['Más medallas','medals',v=>v+' medallas'],['Más logros','ach',v=>v+' logros'],['Mayor racha','streak',v=>'🔥 '+v],['Más XP','xp',v=>v+' XP']];
  rec.innerHTML=R.map(([t,k,f])=>{const b=best(k);return`<div class="rec"><span>${t}</span><b>${b&&b[k]?esc(b.name):'—'}<small>${b&&b[k]?f(b[k]):'Aún nadie'}</small></b></div>`}).join('')}
 draw()});
