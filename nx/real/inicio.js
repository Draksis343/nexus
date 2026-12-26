// Inicio con datos reales
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now(),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const T0=(f,d)=>{try{return f()}catch(e){return d}};
 const fd=t=>new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
 // ===== Última actividad (reemplaza a Novedades) =====
 const R=T0(()=>NXRA.build(X),null);
 if(R){const it=R.H.slice(0,4),nm=id=>(X.byId[id]||{}).name||'—';
  $('feed').innerHTML=it.length?it.map(h=>{const col=h.g?NXRA.gcol(h.gt||h.t):'#ffc266',img=NXRA.badge(h.t,col);
   const ln=h.k==='ach'?`${esc(h.gt||'RetroAchievements')}${h.hc?' · <em>HC</em>':''} · ${NXRA.ago(h.at)}`:h.k==='mast'?`<em>★ 100 %</em> · ${NXRA.ago(h.at)}`:`${esc(h.bt||'')} · ${NXRA.ago(h.at)}`,ti=h.k==='mast'?'100 % · '+h.t:String(h.t||'').replace(/^Evento «[^»]*»:\s*/,'');
   return`<div class="it nxact" data-p="${esc(h.p)}"><img src="${img}" alt="" style="width:38px;height:38px;image-rendering:pixelated;border:1px solid #ffffff22"><div><b title="${esc(h.t)}">${esc(ti)}</b><p>${esc(nm(h.p))} · ${ln}</p></div>${h.pl?`<em>+${h.pl} PL</em>`:''}</div>`}).join(''):'<p style="padding:12px 14px;color:var(--muted);font-size:12px">Aún no hay actividad.</p>';
  document.head.insertAdjacentHTML('beforeend','<style>.side .nxact{display:grid;grid-template-columns:38px 1fr;gap:10px;align-items:center;padding:9px 14px;border-bottom:1px solid #ffffff0d;cursor:pointer}.side .nxact:hover{background:#ffffff08}.side .nxact b{display:block;font-size:12px;line-height:1.25}.side .nxact p{margin:2px 0 0;font-size:11px;color:var(--muted)}.side .nxact em{font-style:normal;color:var(--amber)}.side #seeall{display:block!important;width:100%;padding:10px;border:0;border-top:1px solid #ffffff0d;background:none;color:var(--amber);font:800 10px "Fira Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase;cursor:pointer}</style>');
  $('feed').onclick=()=>location.href='registro.html';
  // insignia de nuevas en el menú (desde tu última visita al Registro)
  let seen=0;try{seen=+localStorage.getItem('nx_reg_seen')||0}catch(e){}const nn=R.H.filter(h=>h.at>seen&&h.at>now-7*864e5).length,mn=$('mnew');if(mn&&nn){mn.style.display='';mn.textContent=nn+(nn===1?' NUEVA':' NUEVAS')}
  // contratos que te esperan
  const mc=$('mcon');if(mc&&X.me){const L=(D.duels||[]).filter(d=>d.lb&&d.b===X.me.id&&d.status==='Pendiente');if(L.length){mc.style.display='';mc.textContent=L.length===1?'1 TE RETÓ':L.length+' TE RETARON'}if((D.duels||[]).some(d=>!d.lb&&d.a===X.me.id&&T0(()=>W.canDef(d),false)&&!T0(()=>W.dready(d),true))){mc.style.display='';mc.textContent='DEFINE EL TUYO'}}}
 // ===== Notas de versión (ya no hay panel de Novedades: quedan en el menú de pausa) =====
 {const pb=document.querySelector('#pause .pb'),rs=$('resume');if(pb&&rs&&!$('nxnotes')){const b=document.createElement('button');b.className='op';b.id='nxnotes';b.innerHTML='Notas de versión <span>›</span>';rs.before(b);
  const clean=h=>{const d=document.createElement('div');d.innerHTML=String(h||'');d.querySelectorAll('script,iframe,object,embed,style').forEach(e=>e.remove());d.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(x=>{if(/^on/i.test(x.name)||/javascript:/i.test(x.value))e.removeAttribute(x.name)}));return d.innerHTML};
  b.onclick=e=>{e.stopPropagation();const L=[...(D.notes||[])].sort((a,b)=>b.at-a.at).slice(0,6),o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:9500;display:grid;place-items:center;background:#05070acc;backdrop-filter:blur(6px);padding:18px';
   o.innerHTML=`<div style="width:min(720px,100%);max-height:86vh;overflow:auto;background:linear-gradient(180deg,#1c2228,#11161a);border:1px solid #343c43;padding:20px 24px;color:#e6ecef;font:14px/1.55 'Fira Sans',sans-serif"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font:700 16px 'Space Mono',monospace;text-transform:uppercase">Notas de versión</b><button data-x style="background:none;border:1px solid #343c43;color:#cfd6da;width:30px;height:30px;cursor:pointer">✕</button></div>${L.map(n=>`<section style="border-top:1px solid #ffffff14;padding:12px 0"><small style="color:#ffc266;font:700 10px 'Space Mono',monospace;letter-spacing:.12em">${esc(n.ver||'')} · ${fd(n.at)}</small><h3 style="margin:4px 0 6px;font:700 15px 'Space Mono',monospace">${esc(n.title||'')}</h3><div style="color:#cfd6da">${clean(n.body)}</div></section>`).join('')||'<p>Sin notas.</p>'}</div>`;
   const cl=()=>{o.remove();removeEventListener('keydown',k,true)},k=ev=>{if(ev.key==='Escape'){ev.stopPropagation();ev.preventDefault();cl()}};o.onclick=ev=>{if(ev.target===o||ev.target.closest('[data-x]'))cl()};addEventListener('keydown',k,true);document.body.appendChild(o)}}}
 // ===== Temporada actual =====
 {const b=$('ssn'),S=X.season;if(b&&S.name&&!D.sPaused){const n=(D.seasons||[]).length,t0=+S.start||0,t1=+S.end||0,q=t0&&t1>t0?Math.max(0,Math.min(1,(now-t0)/(t1-t0))):null,d=t1?Math.ceil(Math.max(0,t1-now)/864e5):null;
  b.innerHTML=`<small>Temporada ${n}</small><b>${esc(S.name)}</b><span>${q==null?'':`<i>${Array.from({length:20},(_,i)=>`<u class="${i<Math.round(q*20)?'on':''}"></u>`).join('')}</i>`}<em>${d==null?'Sin fecha de cierre':d?`Quedan ${d} ${d===1?'día':'días'}`:'Terminó'}</em></span>`;b.hidden=false;const m=$('mid').querySelector('svg'),pos=()=>{const r=m.getBoundingClientRect(),c=r.left+r.width/2;if(r.width)b.style.setProperty('--sx',(c-b.offsetParent.getBoundingClientRect().left-b.offsetParent.clientWidth/2).toFixed(0)+'px')};pos();setTimeout(pos,400);addEventListener('resize',pos)}}
 // ===== Modo compañero =====
 const cb=$('comp');if(cb)cb.onclick=()=>{try{SND.open()}catch(e){}if(window.NXCOMP)NXCOMP.open();else location.href='companero.html'};
 // MVP de la semana (misma regla que el sitio: más PL en los últimos 7 días)
 try{const WK=604800000,f=W.feed().filter(x=>x.at&&now-x.at<WK),by={};f.forEach(x=>{by[x.p]=(by[x.p]||0)+(+x.pl||0)});const id=Object.keys(by).sort((a,b)=>by[b]-by[a])[0],mc=$('mvpc');
  if(mc){if(id&&by[id]>0&&X.byId[id]){const p=X.byId[id],rs=[...D.results,...T0(()=>W.raRes(),[])].filter(x=>x.p===id&&x.at&&now-x.at<WK);let med=0;rs.forEach(x=>{if(x.m&&x.m!=='participacion')med+=T0(()=>W.mset(x).length,1)});const ch=new Set(rs.map(x=>x.c)).size;
    $('mvn').textContent=p.name;$('mvs').textContent=`${p.rank} · ${ch} ${ch===1?'desafío':'desafíos'} · ${med} ${med===1?'núcleo':'núcleos'}`;$('mvpl').textContent='+'+by[id]+' PL';mc.querySelector('.ini').remove();NXAV(mc.querySelector('.mav'),p.svg,'sq');mc.onclick=()=>location.href='players.html?p='+encodeURIComponent(p.name)}
   else{$('mvn').textContent='Aún nadie';$('mvs').textContent='¡El primero en jugar esta semana se lleva el MVP!';$('mvpl').textContent=''}}}catch(e){console.warn(e)}
 // evento en vivo
 const ev=(D.events||[]).filter(e=>+e.start<=now&&(!+e.end||+e.end>now)).sort((a,b)=>b.start-a.start)[0]||(D.events||[]).filter(e=>+e.start>now).sort((a,b)=>a.start-b.start)[0],lv=document.querySelector('.live');
 if(lv){if(ev){lv.querySelector('h3').textContent=ev.title||'Evento';lv.querySelector('p').textContent=ev.sub||'Evento de temporada';{const n=(D.events||[]).indexOf(ev)+1;$('evfo').textContent='EV-'+String(n).padStart(2,'0');const c=$('evbar'),x=c.getContext('2d'),q=String(ev.id||ev.title);x.fillStyle='#0b0d10';let a=0,h=7;for(let i=0;a<160;i++){h=(h*31+q.charCodeAt(i%q.length)+i)%997;const w=1+h%4;x.fillRect(a,0,w,28);a+=w+1+(h>>3)%3}}
   const live=+ev.start<=now;lv.querySelector('.lv').innerHTML=live?'<i></i>EN VIVO':'PRÓXIMAMENTE';if(+ev.end||!live){const end=live?+ev.end:+ev.start;window.EVEND_REAL=end}}else lv.style.display='none'}
 const cdE=$('cd');if(cdE){cdE.id='cdreal';const dm=document.createElement('span');dm.id='cd';dm.hidden=true;document.body.appendChild(dm)}
 const so=window.tick;window.tick=function(){so();const ms=Math.max(0,(window.EVEND_REAL||0)-Date.now()),dd=Math.floor(ms/864e5),hh=Math.floor(ms/36e5)%24,mm=Math.floor(ms/6e4)%60,s2=Math.floor(ms/1e3)%60,p=n=>String(n).padStart(2,'0');
  if(window.EVEND_REAL&&$('cdreal'))$('cdreal').innerHTML=`<span>${p(dd)}<small>DÍAS</small></span><span>${p(hh)}<small>HRS</small></span><span>${p(mm)}<small>MIN</small></span><span>${p(s2)}<small>SEG</small></span>`;
  if(X.season.left!=null&&$('sleft'))$('sleft').textContent='QUEDAN '+Math.ceil(Math.max(0,X.season.end-Date.now())/864e5)+' DÍAS'};setInterval(tick,1000);tick();
 // menú: secciones apagadas no se muestran
 const vis={Retos:T0(()=>W.retosVis(),true),Torneos:T0(()=>W.trnVis(),true),Tienda:T0(()=>W.shopVis(),true)};
 document.querySelectorAll('.mi,.mt').forEach(b=>{const t=b.textContent.replace(/[^\wÁ-ú ]/g,'').trim(),k=Object.keys(vis).find(k=>t.startsWith(k));if(k&&!vis[k])b.style.display='none'});
 // nivel del pase
 try{const q=W.passXP(X.me.raw),c=document.querySelector('.mi .cnt');if(c)c.textContent='NV '+q.lv}catch(e){}
 // eslogan
 if(D.slogan){const s=document.querySelector('.logo small');if(s)s.textContent=D.slogan.toLowerCase().replace(/(^|\.\s*)\S/g,m=>m.toUpperCase()).replace(/\.\s*/g,' · ').replace(/ · $/,'')}
 // Triunfos aún en vista previa
 if(!(X.D.tri||[]).length)document.querySelectorAll('.mi,.mt').forEach(b=>{if(/Triunfos/.test(b.textContent)&&!b.querySelector('.nxpr'))b.insertAdjacentHTML('beforeend',' <span class="tag nxpr" style="background:#343c43;color:#cfd6da">PRONTO</span>')});
});
NXD.then(X=>{if(!X)return;window.NXADMX=()=>(X.W.D.news||[]).slice().sort((a,b)=>b.at-a.at).slice(0,6).map(n=>['✏️ '+n.title,'editn',{id:n.id}])});
// ---- barra del jefe de la comunidad en el Command Center (si la mecánica está prendida) ----
NXD.then(X=>{if(!X||!window.NXBOSS)return;const W=X.W,T=(f,d)=>{try{return f()}catch(e){return d}};
 const draw=()=>{const old=document.getElementById('nxbossi');if(!T(()=>W.mOn('jefe'),false)){if(old)old.remove();return}const now=Date.now(),B=T(()=>W.bossOf(W.mWeek(now)),null);if(!B)return;
  const B2=Object.assign({},B,{img:B.img?(X.url?X.url(B.img):B.img):''}),hrs=Math.max(0,Math.floor((B.end-now)/36e5)),note=B.dead?'':'Huye en '+(hrs>=24?Math.floor(hrs/24)+' d '+(hrs%24)+' h':hrs+' h');
  if(old&&old.dataset.k===B.name+'|'+B.hp+'|'+(B.img||'')){const el=old.querySelector('.nxbb');NXBOSS.set(el,B);const s=old.querySelector('.hpn small');if(s)s.textContent=note;return}
  if(old)old.remove();const m=document.getElementById('menu');if(!m)return;m.insertAdjacentHTML('afterbegin',`<a id="nxbossi" href="desafios.html" data-k="${(B.name+'|'+B.hp+'|'+(B.img||'')).replace(/"/g,'')}" style="display:block;margin:0 0 26px 22px;max-width:620px;text-decoration:none;color:inherit" title="Jefe de la comunidad · ver en Desafíos">${NXBOSS.html(B2,{note})}</a>`);NXBOSS.mount(document)};
 draw();if(window.NXON)NXON(draw);setInterval(draw,60000)});
// ===== misiones diarias: solo un aviso en el Command Center (la lista está en Desafíos) =====
NXD.then(X=>{if(!X||!X.me)return;const W=X.W,T=(f,d)=>{try{return f()}catch(e){return d}},esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 if(!document.getElementById('nxdmcss')){const st=document.createElement('style');st.id='nxdmcss';st.textContent=`
  #nxdmi{display:block;margin:0 0 0 18px;max-width:440px;text-decoration:none;color:inherit}
  #nxdmi .dh{display:flex;align-items:baseline;gap:10px;font:700 11px 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a959c;padding-bottom:6px;border-bottom:1px solid #ffffff1a}
  #nxdmi .dh b{color:#73dbe4;font-weight:700}#nxdmi .dh span{margin-left:auto;color:#ffc266}#nxdmi .dh span.pf{color:#4fd6b8}
  #nxdmi ul{list-style:none;margin:0;padding:0}
  #nxdmi li{display:grid;grid-template-columns:16px 1fr auto;gap:10px;align-items:center;padding:5px 0;border-bottom:1px solid #ffffff0d}
  #nxdmi li i{width:14px;height:14px;border:1px solid #5b656d;display:grid;place-items:center;font-style:normal;font-size:10px;line-height:1}
  #nxdmi li.ok i{background:#4fd6b8;border-color:#4fd6b8;color:#05231c}
  #nxdmi li em{font:500 14px 'Fira Sans',sans-serif;font-style:normal;color:#e6ecef;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #nxdmi li.ok em{color:#8a959c;text-decoration:line-through}
  #nxdmi li small{font:700 12px 'Space Mono',monospace;color:#a3adb5}#nxdmi li.ok small{color:#4fd6b8}
  #nxdmi:hover .dh b{text-decoration:underline}`;document.head.appendChild(st)}
 const draw=()=>{['nxdmi','nxdmn'].forEach(id=>{const o=document.getElementById(id);if(o)o.remove()});const C=T(()=>W.dmCfg(),null);if(!C||!C.on)return;const x=T(()=>W.dmDay(X.me.raw,W.dayN(Date.now())),null);if(!x||!x.M.length)return;const m=document.getElementById('menu');if(!m)return;
  const n=x.M.length,a=`<a id="nxdmn" href="desafios.html" title="Ver las misiones diarias en Desafíos">🎯 <b>${n} ${n===1?'misión diaria activa':'misiones diarias activas'}</b><em class="${x.perfect?'pf':''}">${x.perfect?'Día perfecto ✓':x.done+' / '+n}</em> ▸</a>`;
  const h=m.querySelector('#hint');if(h)h.insertAdjacentHTML('afterend',a);else m.insertAdjacentHTML('beforeend',a)};
 draw();NXON(draw);setInterval(draw,60000)});
// ===== quinielas: acceso en el menú cuando hay alguna activa (y la Lotería GOTY hasta el 13 de dic) =====
NXD.then(X=>{const sb=document.querySelector('#subf')||document.querySelector('.sub');if(!sb)return;const add=(id,t,u)=>{if(document.getElementById(id))return;const b=document.createElement('button');b.id=id;b.innerHTML=t;b.style.color='#ffc266';b.onclick=e=>{e.stopPropagation();if(/^quiniela/.test(u))location.href=u;else window.top.location.href=u};sb.appendChild(b)};
 try{const Q=(X&&X.D&&X.D.quin)||{},act=Q.on?(Q.L||[]).filter(q=>q&&q.on&&(q.cats||[]).length):[];if(act.length)add('nxquin','🎲 '+(act.length===1?String(act[0].title||'Quiniela'):'Quinielas'),'quiniela.html'+(act.length===1?'?q='+encodeURIComponent(act[0].id):''))}catch(e){}
 if(Date.now()<Date.UTC(2026,11,13,6))add('nxgoty','🏆 Lotería GOTY','goty.html')});

// ===== menú: la opción elegida es el bloque ámbar y el centro muestra su número y descripción (ratón, teclado y flechas) =====
(()=>{const m=document.getElementById('menu'),nn=document.getElementById('mn');if(!m||!nn)return;let cur=null;
 const L=()=>[...m.querySelectorAll('.mi')].filter(b=>b.style.display!=='none');
 const pick=b=>{if(!b)return;cur=b;const A=L();A.forEach(x=>x.classList.toggle('sel',x===b));const t=[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();nn.textContent=String(A.indexOf(b)+1).padStart(2,'0');document.getElementById('mh').textContent=t;document.getElementById('mp').innerHTML=b.dataset.h||''};
 m.addEventListener('mouseover',e=>pick(e.target.closest('.mi')));m.addEventListener('focusin',e=>pick(e.target.closest('.mi')));
 addEventListener('keydown',e=>{if(!/^Arrow(Up|Down)$/.test(e.key)||e.target.closest('input,textarea,select')||document.querySelector('.pause.on'))return;e.preventDefault();const A=L(),i=A.indexOf(cur);A[(i+(e.key==='ArrowUp'?-1:1)+A.length)%A.length].focus()});
 pick(L()[0]);NXD.then(()=>pick(L().includes(cur)?cur:L()[0]))})();
