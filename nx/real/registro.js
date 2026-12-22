// Registro de misión: las hazañas de la liga como holocartas (logros de RetroAchievements, maestrías al 100 %,
// medallas de desafíos y contratos cumplidos). Mismo diseño que el prototipo v2 de la app.
NXD.then(X=>{if(!X)return;const T=NXRA.T,R=T(()=>NXRA.build(X),null);if(!R)return;
 $('reln').textContent=X.me?X.me.bal:0;
 const nm=id=>(X.byId[id]||{}).name||'—',RC=NXRA.RCOL,GL={'Común':0,'Rara':10,'Épica':18,'Nexus':26,'Anomalía':34};
 let seen=0;try{seen=+localStorage.getItem('nx_reg_seen')||0;localStorage.setItem('nx_reg_seen',String(Date.now()))}catch(e){}
 let F='todo',Q='',N=40;
 const MED={bronce:['🥉','#ca9066'],plata:['🥈','#c6d2da'],oro:['🥇','#ffc266'],platino:['💎','#9fe7ef'],participacion:['🎖','#a3adb5']};
 const medOf=bt=>{const m=String(bt||'').toLowerCase();return['platino','oro','plata','bronce'].find(k=>m.includes(k))||'participacion'};
 const holo=h=>{if(h.k==='mast')return`<div class="holo gold"><div class="rr">Maestría · 100 %</div><div class="big">🏆</div><b>${esc(h.t)}</b><span class="pt">${h.tot}/${h.tot}</span></div>`;
  if(h.k==='med'||h.k==='win'){const m=MED[medOf(h.bt)]||MED.participacion;return`<div class="holo med" style="--rc:${m[1]};--gl:12"><div class="rr">${h.k==='win'?'Contrato':'Desafío'} · ${esc(h.bt||'Medalla')}</div><div class="big">${h.k==='win'?'📜':m[0]}</div><b>${esc(h.t)}</b>${h.pl?`<span class="pt">+${h.pl}</span>`:''}</div>`}
  const rc=RC[h.rar]||RC['Común'];return`<div class="holo" style="--rc:${rc};--gl:${GL[h.rar]||0}"><div class="rr">${esc(h.rar)}</div><img src="${NXRA.badge(h.t,h.g?NXRA.gcol(h.gt||h.t):'#73dbe4')}" alt=""><b>${esc(h.t)}</b>${h.hc?'<span class="hcx">HARDCORE</span>':''}</div>`};
 const ent=h=>{const nw=h.at>seen?' new':'',who=`<span class="who" data-p="${esc(nm(h.p))}">${esc(nm(h.p))}</span>`,gt=h.gt?`<button class="gt" data-g="${h.g}" style="--gc:${NXRA.gcol(h.gt)}">${esc(h.gt)}</button>`:'',ts=new Date(h.at).toLocaleString('es-MX',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  if(h.k==='ach')return`<div class="ent${nw}">${holo(h)}<div class="tx"><div class="ts">${NXRA.ago(h.at)} · ${ts} · Logro desbloqueado</div><h4>${who} consiguió «${esc(h.t)}»</h4><p>${h.rar!=='Común'?'Logro de rareza '+esc(h.rar)+'. ':''}${h.hc?'En modo Hardcore.':''}</p>${gt}</div></div>`;
  if(h.k==='mast')return`<div class="ent gold${nw}">${holo(h)}<div class="tx"><div class="ts">${NXRA.ago(h.at)} · Maestría</div><h4>${who} dominó ${esc(h.t)}</h4><p>Todos los logros del juego (${h.tot}/${h.tot}).</p>${gt}</div></div>`;
  if(h.k==='win')return`<div class="ent gold${nw}">${holo(h)}<div class="tx"><div class="ts">${NXRA.ago(h.at)} · Contrato cumplido</div><h4>${who} cumplió «${esc(h.t)}»</h4><p>${esc(h.bt||'')}${h.pl?' · +'+h.pl+' PL':''}</p></div></div>`;
  return`<div class="ent${nw}">${holo(h)}<div class="tx"><div class="ts">${NXRA.ago(h.at)} · Desafío</div><h4>${who} ganó ${esc(h.bt||'una medalla')}</h4><p>«${esc(h.t)}»${h.pl?' · +'+h.pl+' PL':''}</p></div></div>`};
 function draw(){document.querySelectorAll('#tabs .tb').forEach(b=>b.classList.toggle('on',b.dataset.t===F));
  const q=Q.trim().toLowerCase(),f={todo:()=>1,ach:h=>h.k==='ach',mast:h=>h.k==='mast'||h.k==='win'||h.k==='med',yo:h=>X.me&&h.p===X.me.id}[F];
  const L=R.H.filter(f).filter(h=>!q||[h.t,h.gt,nm(h.p)].some(s=>String(s||'').toLowerCase().includes(q)));
  $('scr').innerHTML=L.length?`<div class="log">${L.slice(0,N).map(ent).join('')}</div>${L.length>N?`<button class="more" id="mr">Ver más (${L.length-N})</button>`:''}`:'<p class="emp">Todavía no hay hazañas aquí.</p>';
  if($('mr'))$('mr').onclick=()=>{N+=40;draw()};
  document.querySelectorAll('.holo').forEach(h=>{h.onpointermove=e=>{const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;h.style.setProperty('--mx',x*100+'%');h.style.setProperty('--my',y*100+'%');h.style.transform=`perspective(600px) rotateY(${(x-.5)*18}deg) rotateX(${(.5-y)*18}deg)`};h.onpointerleave=()=>{h.style.transform='';h.style.setProperty('--mx','50%');h.style.setProperty('--my','50%')}})}
 $('scr').addEventListener('click',e=>{const w=e.target.closest('.who');if(w){location.href='players.html?p='+encodeURIComponent(w.dataset.p);return}const g=e.target.closest('[data-g]');if(g){try{sessionStorage.setItem('nx_exp_g',g.dataset.g)}catch(_){}location.href='expedientes.html'}});
 document.querySelectorAll('#tabs .tb').forEach(b=>b.onclick=()=>{F=b.dataset.t;N=40;try{SND.open()}catch(e){}draw()});
 if($('q'))$('q').oninput=e=>{Q=e.target.value;N=40;draw()};
 $('sub').textContent=`Hazañas de la liga · ${R.H.length} en total`;
 draw()});
