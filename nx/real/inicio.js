// Inicio con datos reales
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now(),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const T0=(f,d)=>{try{return f()}catch(e){return d}};
 const fd=t=>new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
 // ===== Última actividad (reemplaza a Novedades) =====
 const R=T0(()=>NXRA.build(X),null);
 if(R){const it=R.H.slice(0,4),nm=id=>(X.byId[id]||{}).name||'—';
  $('feed').innerHTML=it.length?it.map(h=>{const col=h.g?NXRA.gcol(h.gt||h.t):'#ffc266',img=NXRA.badge(h.t,col);
   const ln=h.k==='ach'?`${esc(h.gt||'RetroAchievements')}${h.hc?' · <em>HC</em>':''} · ${NXRA.ago(h.at)}`:h.k==='mast'?`<em>★ 100 %</em> · ${NXRA.ago(h.at)}`:`${esc(h.bt||'')}${h.pl?' · <em>+'+h.pl+' PL</em>':''} · ${NXRA.ago(h.at)}`;
   return`<div class="it nxact" data-p="${esc(h.p)}"><img src="${img}" alt="" style="width:38px;height:38px;image-rendering:pixelated;border:1px solid #ffffff22"><div><b>${esc(nm(h.p))} · ${esc(h.k==='mast'?'dominó '+h.t:h.t)}</b><p>${ln}</p></div></div>`}).join(''):'<p style="padding:12px 14px;color:var(--muted);font-size:12px">Aún no hay actividad.</p>';
  document.head.insertAdjacentHTML('beforeend','<style>.side .nxact{display:grid;grid-template-columns:38px 1fr;gap:10px;align-items:center;padding:9px 14px;border-bottom:1px solid #ffffff0d;cursor:pointer}.side .nxact:hover{background:#ffffff08}.side .nxact b{display:block;font-size:12px;line-height:1.25}.side .nxact p{margin:2px 0 0;font-size:11px;color:var(--muted)}.side .nxact em{font-style:normal;color:var(--amber)}.side #seeall{display:block!important;width:100%;padding:10px;border:0;border-top:1px solid #ffffff0d;background:none;color:var(--amber);font:800 10px "Fira Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase;cursor:pointer}</style>');
  $('feed').onclick=()=>location.href='registro.html';
  // insignia de nuevas en el menú (desde tu última visita al Registro)
  let seen=0;try{seen=+localStorage.getItem('nx_reg_seen')||0}catch(e){}const nn=R.H.filter(h=>h.at>seen&&h.at>now-7*864e5).length,mn=$('mnew');if(mn&&nn){mn.style.display='';mn.textContent=nn+(nn===1?' NUEVA':' NUEVAS')}
  // contratos que te esperan
  const mc=$('mcon');if(mc&&X.me){const L=(D.duels||[]).filter(d=>d.lb&&d.b===X.me.id&&d.status==='Pendiente');if(L.length){mc.style.display='';mc.textContent=L.length===1?'1 TE RETÓ':L.length+' TE RETARON'}}
  // ===== Escuadrón (Tab) =====
  document.head.insertAdjacentHTML('beforeend',`<style>
  #nxsq{position:fixed;top:0;right:0;bottom:0;width:310px;z-index:60;transform:translateX(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1);background:linear-gradient(180deg,#14191df5,#0b0d10f5);border-left:1px solid #ffc26644;backdrop-filter:blur(10px);display:flex;flex-direction:column}
  #nxsq.on{transform:none}
  #nxsq .tab{position:absolute;left:-34px;top:50%;transform:translateY(-50%);width:34px;padding:14px 0;background:#14191df0;border:1px solid #ffc26644;border-right:0;display:flex;flex-direction:column;align-items:center;gap:8px;clip-path:polygon(0 10px,100% 0,100% 100%,0 calc(100% - 10px));cursor:pointer}
  #nxsq .tab span{writing-mode:vertical-rl;transform:rotate(180deg);font:700 10px 'Space Mono',monospace;letter-spacing:.2em;color:var(--amber)}
  #nxsq .tab em{font:800 10px 'Fira Sans',sans-serif;font-style:normal;background:var(--teal,#4fd6b8);color:#0b0d10;width:18px;height:18px;display:grid;place-items:center}
  #nxsq .h{padding:16px 16px 12px;border-bottom:1px solid #343c43}#nxsq .h b{font:700 15px 'Space Mono',monospace;text-transform:uppercase}#nxsq .h small{display:block;font:700 9px 'Fira Sans',sans-serif;letter-spacing:.16em;color:var(--muted);text-transform:uppercase;margin-top:2px}
  #nxsq .l{flex:1;overflow-y:auto;padding:8px}#nxsq .g{font:800 9px 'Fira Sans',sans-serif;letter-spacing:.16em;color:var(--muted);text-transform:uppercase;padding:10px 8px 6px}
  #nxsq .m{display:flex;gap:10px;padding:10px 8px;border-bottom:1px solid #ffffff0a;cursor:pointer}#nxsq .m:hover{background:#ffffff08}#nxsq .m.off{opacity:.45}
  #nxsq .m img{width:36px;height:36px;image-rendering:pixelated;border:1px solid #ffffff22;flex:none}#nxsq .m .t{flex:1;min-width:0}#nxsq .m b{display:block;font:700 12px 'Space Mono',monospace}
  #nxsq .m small{display:block;font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nxsq .m .gm{font:800 9px 'Fira Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--gc)}
  #nxsq .m .dot{display:inline-block;width:7px;height:7px;background:var(--teal,#4fd6b8);transform:rotate(45deg);margin-right:5px}#nxsq .m .pg{height:3px;background:#ffffff12;margin-top:5px}#nxsq .m .pg u{display:block;height:100%;background:var(--gc)}
  #nxsq .f{padding:12px;border-top:1px solid #343c43;display:grid;gap:8px}#nxsq .f button{padding:10px;border:1px solid #ffc266;background:#ffc26614;color:#ffc266;font:700 11px 'Space Mono',monospace;text-transform:uppercase;cursor:pointer}
  @media(max-width:900px){#nxsq{display:none}}</style>`);
  const sq=document.createElement('aside');sq.id='nxsq';const on=R.squad.filter(x=>x.st==='on'&&(!X.me||x.p.id!==X.me.id));
  const mem=x=>{const col=x.t?NXRA.gcol(x.t):'#666';return`<div class="m ${x.st==='off'?'off':''}" data-p="${esc(x.p.name)}" style="--gc:${col}"><img src="${T0(()=>NXPX.png('avatar',x.p.id),'')}" alt=""><div class="t"><b>${esc(x.p.name)}</b>${x.t&&x.st!=='off'?`<span class="gm">${x.st==='on'?'<i class="dot"></i>':''}${esc(x.t)}</span>`:''}<small>${x.st==='on'?esc(x.rp||'Jugando ahora'):x.at?(x.t?esc(x.t)+' · ':'')+NXRA.ago(x.at):'Sin actividad en RetroAchievements'}</small>${x.tot&&x.st!=='off'?`<div class="pg"><u style="width:${Math.min(100,x.earned/x.tot*100)}%"></u></div>`:''}</div></div>`};
  const me=R.squad.find(x=>X.me&&x.p.id===X.me.id);
  sq.innerHTML=`<button class="tab" aria-label="Escuadrón"><em>${on.length}</em><span>ESCUADRÓN</span></button><div class="h"><b>Escuadrón</b><small>Quién juega qué · RetroAchievements en vivo · Tab</small></div>
   <div class="l">${me?`<div class="g">Tú</div>${mem(me)}`:''}<div class="g">Jugando ahora · ${on.length}</div>${on.map(mem).join('')||'<p style="padding:4px 8px;color:var(--muted);font-size:12px">Nadie en este momento.</p>'}<div class="g">Recientes</div>${R.squad.filter(x=>x.st!=='on'&&(!X.me||x.p.id!==X.me.id)).map(mem).join('')}</div>
   <div class="f"><button data-go="retos.html">📜 Proponer contrato</button></div>`;
  document.body.appendChild(sq);
  sq.querySelector('.tab').onclick=()=>{sq.classList.toggle('on');try{SND.open()}catch(e){}};
  sq.addEventListener('click',e=>{const m=e.target.closest('.m');if(m){location.href='players.html?p='+encodeURIComponent(m.dataset.p);return}const g=e.target.closest('[data-go]');if(g){try{sessionStorage.setItem('nx_cnew','1')}catch(_){}location.href=g.dataset.go}});
  addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.target.closest('input,textarea,select')){e.preventDefault();sq.classList.toggle('on')}else if(e.key==='Escape'&&sq.classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();sq.classList.remove('on')}},true)}
 // ===== Notas de versión (ya no hay panel de Novedades: quedan en el menú de pausa) =====
 {const pb=document.querySelector('#pause .pb'),rs=$('resume');if(pb&&rs&&!$('nxnotes')){const b=document.createElement('button');b.className='op';b.id='nxnotes';b.innerHTML='Notas de versión <span>›</span>';rs.before(b);
  const clean=h=>{const d=document.createElement('div');d.innerHTML=String(h||'');d.querySelectorAll('script,iframe,object,embed,style').forEach(e=>e.remove());d.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(x=>{if(/^on/i.test(x.name)||/javascript:/i.test(x.value))e.removeAttribute(x.name)}));return d.innerHTML};
  b.onclick=e=>{e.stopPropagation();const L=[...(D.notes||[])].sort((a,b)=>b.at-a.at).slice(0,6),o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:9500;display:grid;place-items:center;background:#05070acc;backdrop-filter:blur(6px);padding:18px';
   o.innerHTML=`<div style="width:min(720px,100%);max-height:86vh;overflow:auto;background:linear-gradient(180deg,#1c2228,#11161a);border:1px solid #343c43;padding:20px 24px;color:#e6ecef;font:14px/1.55 'Fira Sans',sans-serif"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font:700 16px 'Space Mono',monospace;text-transform:uppercase">Notas de versión</b><button data-x style="background:none;border:1px solid #343c43;color:#cfd6da;width:30px;height:30px;cursor:pointer">✕</button></div>${L.map(n=>`<section style="border-top:1px solid #ffffff14;padding:12px 0"><small style="color:#ffc266;font:700 10px 'Space Mono',monospace;letter-spacing:.12em">${esc(n.ver||'')} · ${fd(n.at)}</small><h3 style="margin:4px 0 6px;font:700 15px 'Space Mono',monospace">${esc(n.title||'')}</h3><div style="color:#cfd6da">${clean(n.body)}</div></section>`).join('')||'<p>Sin notas.</p>'}</div>`;
   const cl=()=>{o.remove();removeEventListener('keydown',k,true)},k=ev=>{if(ev.key==='Escape'){ev.stopPropagation();ev.preventDefault();cl()}};o.onclick=ev=>{if(ev.target===o||ev.target.closest('[data-x]'))cl()};addEventListener('keydown',k,true);document.body.appendChild(o)}}}
 // ===== Modo compañero =====
 const cb=$('comp');if(cb)cb.onclick=()=>{try{SND.open()}catch(e){}if(window.NXCOMP)NXCOMP.open();else location.href='companero.html'};
 // MVP de la semana (misma regla que el sitio: más PL en los últimos 7 días)
 try{const WK=604800000,f=W.feed().filter(x=>x.at&&now-x.at<WK),by={};f.forEach(x=>{by[x.p]=(by[x.p]||0)+(+x.pl||0)});const id=Object.keys(by).sort((a,b)=>by[b]-by[a])[0],mc=$('mvpc');
  if(mc){if(id&&by[id]>0&&X.byId[id]){const p=X.byId[id],rs=[...D.results,...T0(()=>W.raRes(),[])].filter(x=>x.p===id&&x.at&&now-x.at<WK);let med=0;rs.forEach(x=>{if(x.m&&x.m!=='participacion')med+=T0(()=>W.mset(x).length,1)});const ch=new Set(rs.map(x=>x.c)).size;
    $('mvn').textContent=p.name;$('mvs').textContent=`${p.rank} · ${ch} ${ch===1?'desafío':'desafíos'} · ${med} ${med===1?'medalla':'medallas'}`;$('mvpl').textContent='+'+by[id]+' PL';mc.querySelector('.ini').remove();NXAV(mc.querySelector('.mav'),p.svg,'sq');mc.onclick=()=>location.href='players.html?p='+encodeURIComponent(p.name)}
   else{$('mvn').textContent='Aún nadie';$('mvs').textContent='¡El primero en jugar esta semana se lleva el MVP!';$('mvpl').textContent=''}}}catch(e){console.warn(e)}
 // evento en vivo
 const ev=(D.events||[]).filter(e=>+e.start<=now&&(!+e.end||+e.end>now)).sort((a,b)=>b.start-a.start)[0]||(D.events||[]).filter(e=>+e.start>now).sort((a,b)=>a.start-b.start)[0],lv=document.querySelector('.live');
 if(lv){if(ev){lv.querySelector('h3').textContent=ev.title||'Evento';lv.querySelector('p').textContent='Evento de temporada · '+(ev.sub||'');if(ev.img)lv.querySelector('.bg').style.backgroundImage=`url('${X.url(ev.img)}')`;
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
// ===== misiones diarias: lista debajo del menú del Command Center =====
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
 const draw=()=>{const old=document.getElementById('nxdmi');if(old)old.remove();const C=T(()=>W.dmCfg(),null);if(!C||!C.on)return;const x=T(()=>W.dmDay(X.me.raw,W.dayN(Date.now())),null);if(!x||!x.M.length)return;const m=document.getElementById('menu');if(!m)return;
  const a=`<a id="nxdmi" href="desafios.html" title="Ver las misiones en Desafíos"><div class="dh"><b>🎯 Misiones de hoy</b><span class="${x.perfect?'pf':''}">${x.perfect?'Día perfecto ✓':x.done+' / '+x.M.length}</span></div>
   <ul>${x.M.map(q=>`<li class="${q.ok?'ok':''}"><i>${q.ok?'✓':''}</i><em title="${esc(q.t)}">${esc(q.t)}</em><small>${q.v}/${q.n}</small></li>`).join('')}</ul></a>`;
  const h=m.querySelector('#hint');if(h)h.insertAdjacentHTML('afterend',a);else m.insertAdjacentHTML('beforeend',a)};
 draw();NXON(draw);setInterval(draw,60000)});
// ===== quinielas: acceso en el menú cuando hay alguna activa (y la Lotería GOTY hasta el 13 de dic) =====
NXD.then(X=>{const sb=document.querySelector('#menu .sub');if(!sb)return;const add=(id,t,u)=>{if(document.getElementById(id))return;const b=document.createElement('button');b.id=id;b.innerHTML=t;b.style.color='#ffc266';b.onclick=e=>{e.stopPropagation();window.top.location.href=u};sb.appendChild(b)};
 try{const Q=(X&&X.D&&X.D.quin)||{},act=Q.on?(Q.L||[]).filter(q=>q&&q.on&&(q.cats||[]).length):[];if(act.length)add('nxquin','🎲 '+(act.length===1?String(act[0].title||'Quiniela'):'Quinielas'),'quiniela.html'+(act.length===1?'?q='+encodeURIComponent(act[0].id):''))}catch(e){}
 if(Date.now()<Date.UTC(2026,11,13,6))add('nxgoty','🏆 Lotería GOTY','goty.html')});
