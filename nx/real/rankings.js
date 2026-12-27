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
 // récords (ya no hay tarjeta «Tu posición»)
 const L=X.players;
 const best=(k)=>L.slice().sort((a,b)=>b[k]-a[k])[0];const rec=document.querySelector('.recs');
 if(rec){const R=[['Más núcleos','medals',v=>v+' núcleos'],['Más logros','ach',v=>v+' logros'],['Racha diaria','dstreak',v=>'🔥 '+v+(v===1?' día':' días')],['Más PL','pl',v=>v+' PL']];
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
 #trov .bx{width:min(760px,94vw);max-height:86vh;overflow:auto;background:#11161af5;border:1px solid #343c43;padding:18px 20px;font-family:'Fira Sans',sans-serif;color:#e6ecef}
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

// 📤 Compartir ranking: genera una imagen (PNG) con el top de la temporada
NXD.then(X=>{if(!X)return;const b=document.querySelector('.share');if(!b)return;
 const ld=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
 async function img(){const L=X.players.slice().sort((a,b)=>b.pl-a.pl).slice(0,10),W=1080,H=260+L.length*92+120,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  try{await document.fonts.ready}catch(e){}
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1a0f14');bg.addColorStop(.5,'#0d1216');bg.addColorStop(1,'#140d0b');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.strokeStyle='#ffc26655';g.lineWidth=3;g.strokeRect(24,24,W-48,H-48);
  g.fillStyle='#ff7772';g.font="700 26px 'Space Mono',monospace";g.fillText('NEXUS ARENA · RANKING',64,96);
  g.fillStyle='#eef0ec';g.font="800 58px 'Fira Sans',sans-serif";g.fillText(String(X.season.name||'Temporada').slice(0,30),64,170);
  g.fillStyle='#a3adb5';g.font="500 24px 'Fira Sans',sans-serif";g.fillText(new Date().toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'})+(X.season.left!=null?' · quedan '+X.season.left+' días':''),64,212);
  const med=['#ffc266','#c6d2da','#ca9066'];
  for(let i=0;i<L.length;i++){const p=L[i],y=260+i*92;g.fillStyle=i%2?'#ffffff06':'#ffffff0c';g.fillRect(48,y,W-96,80);g.fillStyle=p.color||'#a3adb5';g.fillRect(48,y,6,80);
   g.fillStyle=med[i]||'#8f9aa3';g.font="800 40px 'Space Mono',monospace";g.textAlign='center';g.fillText(String(i+1),112,y+54);g.textAlign='left';
   let ok=false;if(p.svg){const im=await ld(NXPX.png('avatar',p.id));if(im){try{g.imageSmoothingEnabled=false;g.fillStyle='#14191d';g.fillRect(160,y+8,64,64);g.drawImage(im,5,2,21,21,160,y+8,64,64);ok=true}catch(e){}}}
   if(!ok){g.fillStyle=p.color||'#555';g.fillRect(160,y+8,64,64);g.fillStyle='#0d1216';g.font="800 26px 'Fira Sans',sans-serif";g.textAlign='center';g.fillText(String(p.name).slice(0,2).toUpperCase(),192,y+50);g.textAlign='left'}
   g.fillStyle='#eef0ec';g.font="700 32px 'Fira Sans',sans-serif";g.fillText(String(p.name).slice(0,20),248,y+44);
   g.fillStyle='#a3adb5';g.font="500 20px 'Fira Sans',sans-serif";g.fillText(p.rank+' · '+p.medals+(p.medals===1?' núcleo':' núcleos')+' · '+p.ach+(p.ach===1?' logro':' logros'),248,y+70);
   g.fillStyle=med[i]||'#ffc266';g.font="800 38px 'Space Mono',monospace";g.textAlign='right';g.fillText(p.pl+' PL',W-80,y+54);g.textAlign='left'}
  g.fillStyle='#73dbe4';g.font="600 22px 'Space Mono',monospace";g.fillText('draksis343.github.io/nexus',64,H-64);
  return new Promise(r=>c.toBlob(r,'image/png'))}
 b.onclick=async()=>{try{SND.open()}catch(e){}b.disabled=true;const t=b.textContent;b.textContent='Generando imagen…';
  try{const bl=await img(),fn='ranking-nexus-arena.png',fl=new File([bl],fn,{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[fl]})){try{await navigator.share({files:[fl],title:'Ranking NEXUS ARENA'})}catch(e){}}
   else{let copied=false;try{await navigator.clipboard.write([new ClipboardItem({'image/png':bl})]);copied=true}catch(e){}
    const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    NXTOAST(copied?'Imagen copiada y descargada: pégala donde quieras.':'Imagen descargada.')}}
  catch(e){NXTOAST('No se pudo generar la imagen.')}b.disabled=false;b.textContent=t}});
