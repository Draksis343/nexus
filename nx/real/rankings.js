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
 const od=draw;window.draw=function(){od();document.querySelectorAll('.pd .av, .rw .mav').forEach(el=>{const n=el.closest('.pd,.rw').querySelector('b').textContent,p=X.players.find(q=>q.name===n);if(!svg[n])return;const pod=el.matches('.pd .av');let c={};try{c=NXCOS.of(X.W,p.raw)}catch(e){}el.classList.add('nxcv');el.querySelectorAll(':scope>span').forEach(x=>x.style.display='none');el.querySelectorAll('.nxcw').forEach(x=>x.remove());const w=document.createElement('div');w.className='nxcw';w.innerHTML=NXCOS.avatar({svg:svg[n],marco:c.marco,efecto:pod?c.efecto:null,size:Math.round((el.offsetWidth||40)*(pod?1.15:1.1))});el.appendChild(w)});
  document.querySelectorAll('.rw').forEach(r=>r.classList.toggle('me',r.querySelector('b').textContent===X.me.name))};
 // tarjetas de campeones
 const hc=document.querySelectorAll('.hc');
 if(hc[0])hc[0].innerHTML=`<div class="cup">🏆</div><div><small>${esc(X.season.name)} · en curso</small><b>${esc(cur[0]?cur[0][0]+' va primero':'¿Quién será?')}</b><p>${X.season.left!=null?'Quedan '+X.season.left+' días':''}</p></div>`;
 const last=hist[hist.length-1];if(hc[1]&&last&&last.rows[0]){const w=last.rows.slice().sort((a,b)=>b[5]-a[5])[0];hc[1].innerHTML=`<div class="cup">🏆</div><div><small>${esc(last.name)}</small><b>${esc(w[0])}</b><p>${esc(w[4])} · ${w[5]} PL</p></div>`}
 // tu posición y récords
 const L=X.players,me=X.me,i=L.indexOf(me),top=L[0];const mp=document.querySelector('.me2');
 if(mp&&me){mp.querySelector('.big').innerHTML=`<b>#${i+1}</b><span>${esc(me.name)}</span>`;mp.querySelector('.up').textContent=me.rank+' · Nv '+me.lvl;mp.querySelector('p').innerHTML=i===0?'¡Vas en primer lugar! Defiende tu puesto.':`Te faltan <b>${Math.max(1,top.pl-me.pl+1)} PL</b> para alcanzar a <b>${esc(top.name)}</b> (#1).`}
 const best=(k)=>L.slice().sort((a,b)=>b[k]-a[k])[0];const rec=document.querySelector('.recs');
 if(rec){const R=[['Más medallas','medals',v=>v+' medallas'],['Más logros','ach',v=>v+' logros'],['Racha diaria','dstreak',v=>'🔥 '+v+(v===1?' día':' días')],['Más XP','xp',v=>v+' XP']];
  rec.innerHTML=R.map(([t,k,f])=>{const b=best(k);return`<div class="rec"><span>${t}</span><b>${b&&b[k]?esc(b.name):'—'}<small>${b&&b[k]?f(b[k]):'Aún nadie'}</small></b></div>`}).join('')}
 draw()});
// 🏆 Trofeos: ventana con los trofeos de la temporada actual y los ya entregados
NXD.then(X=>{if(!X)return;const D=X.D,b=[...document.querySelectorAll('.tb.alt')].find(x=>/Trofeos/.test(x.textContent));if(!b)return;
 const TP={1:['🥇','1.er lugar','#ffc266'],2:['🥈','2.º lugar','#c6d2da'],3:['🥉','3.er lugar','#ca9066']};
 const im=t=>t&&t.img&&/^img\/[\w.\-\/]+$/.test(t.img)?`<img src="${esc(t.img)}" alt="">`:`<i>🏆</i>`;
 const has=(tr,k)=>!!(tr&&tr[k]&&(tr[k].img||tr[k].name));
 const card=(tr,k,who,def)=>`<div class="trk${k===1?' p1':''}" style="--tc:${TP[k][2]}">${im(tr[k])}<b>${esc((tr[k]||{}).name||def)}</b><small>${TP[k][0]} ${TP[k][1]}${who?' · <em>'+esc(who)+'</em>':''}</small></div>`;
 const sec=(t,tr,rows,nm)=>{const K=[2,1,3].filter(k=>has(tr,k));if(!K.length)return'';return`<h4>${t}</h4><div class="trl">${K.map(k=>card(tr,k,rows&&rows[k-1]&&rows[k-1].name,(k===1?'Campeón de ':k===2?'Subcampeón de ':'Tercer lugar de ')+nm)).join('')}</div>`};
 const css=document.createElement('style');css.textContent=`#trov{position:fixed;inset:0;z-index:90;display:none;place-items:center;background:#05070acc;backdrop-filter:blur(4px)}#trov.on{display:grid}
 #trov .bx{width:min(760px,94vw);max-height:86vh;overflow:auto;background:#11161af5;border:1px solid #f5d27a55;box-shadow:0 0 40px #ffc26622;padding:18px 20px;font-family:'Fira Sans',sans-serif;color:#e6ecef}
 #trov .hd{display:flex;justify-content:space-between;align-items:center;font:700 14px 'Space Mono',monospace;text-transform:uppercase;color:#f5d27a;letter-spacing:.08em}#trov .hd button{background:none;border:1px solid #343c43;color:#cfd6da;font-size:16px;cursor:pointer;width:32px;height:32px}
 #trov h4{margin:16px 0 8px;font:700 12px 'Space Mono',monospace;text-transform:uppercase;color:#a3adb5;letter-spacing:.1em}
 .trl{display:flex;justify-content:center;align-items:flex-end;gap:14px;flex-wrap:wrap}.trk{width:150px;text-align:center;padding:12px 8px;border:1px solid color-mix(in srgb,var(--tc) 45%,#343c43);background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--tc) 18%,transparent),transparent 70%),#151b20}
 .trk.p1{width:180px;box-shadow:0 0 24px color-mix(in srgb,var(--tc) 30%,transparent)}.trk img{width:84px;height:84px;object-fit:contain;display:block;margin:0 auto;filter:drop-shadow(0 6px 14px #000a)}.trk.p1 img{width:112px;height:112px}.trk i{display:block;font-style:normal;font-size:54px}
 .trk b{display:block;font-size:13px;margin-top:6px}.trk small{display:block;color:#a3adb5;font-size:11.5px;margin-top:3px}.trk em{color:var(--tc);font-style:normal;font-weight:700}#trov .nada{color:#a3adb5;text-align:center;padding:24px 0}`;document.head.appendChild(css);
 const ov=document.createElement('div');ov.id='trov';document.body.appendChild(ov);
 const close=()=>ov.classList.remove('on');ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-x]'))close()};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();close()}},true);
 b.onclick=()=>{try{SND.open()}catch(e){}const rows=sn=>[...(sn.rows||[])].sort((a,b)=>b.pl-a.pl||(b.medals||0)-(a.medals||0));
  const h=sec('En juego · '+(X.season.name||D.season||'Temporada actual'),D.sTr||{},null,X.season.name||D.season||'')+[...(D.seasons||[])].reverse().map(sn=>sec('Entregados · '+sn.name,sn.tr||{},rows(sn),sn.name)).join('');
  ov.innerHTML=`<div class="bx"><div class="hd">🏆 Trofeos de temporada<button data-x>✕</button></div>${h||'<p class="nada">Todavía no hay trofeos configurados.</p>'}</div>`;ov.classList.add('on')}});
