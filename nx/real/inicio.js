// Inicio con datos reales
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now(),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const T0=(f,d)=>{try{return f()}catch(e){return d}};
 const fd=t=>new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
 // novedades: noticias + notas de versión
 const N=[...(D.news||[]).map(n=>({t:n.title,d:X.strip(n.body),at:n.at})),...(D.notes||[]).map(n=>({t:'🛠 '+(n.ver?n.ver+' · ':'')+n.title,d:X.strip(n.body),at:n.at}))].sort((a,b)=>b.at-a.at);
 NEWS.length=0;N.slice(0,4).forEach(n=>NEWS.push({t:esc(n.t),d:esc(n.d.length>110?n.d.slice(0,108)+'…':n.d),n:now-n.at<7*864e5?1:0,at:fd(n.at)}));feed();
 // leer la noticia completa
 const SRC=[...(D.news||[]).map(n=>({...n,_t:n.title})),...(D.notes||[]).map(n=>({...n,_t:'🛠 '+(n.ver?n.ver+' · ':'')+n.title}))].sort((a,b)=>b.at-a.at);
 const clean=h=>{const d=document.createElement('div');d.innerHTML=String(h||'');d.querySelectorAll('script,iframe,object,embed,style').forEach(e=>e.remove());d.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(a=>{if(/^on/i.test(a.name)||/javascript:/i.test(a.value))e.removeAttribute(a.name)}));d.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});return d.innerHTML};
 document.head.insertAdjacentHTML('beforeend',`<style>#nxnews{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;background:#05070acc;backdrop-filter:blur(6px);padding:18px;animation:nxf .25s}#nxnews .b{position:relative;width:min(720px,100%);max-height:88vh;overflow:auto;background:linear-gradient(180deg,#1c2228,#11161a);border:1px solid #343c43;clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%)}#nxnews img.cv{width:100%;max-height:320px;object-fit:cover;display:block}#nxnews .in{padding:22px 26px 26px}#nxnews small{font:800 10px 'Fira Sans',sans-serif;letter-spacing:.2em;color:var(--amber);text-transform:uppercase}#nxnews h2{margin:6px 0 14px;font:700 24px/1.15 'Space Mono',monospace}#nxnews .tx{font-size:14px;line-height:1.65;color:#d7dde0}#nxnews .tx img{max-width:100%}#nxnews .tx a{color:var(--cyan)}#nxnews .x{position:absolute;right:12px;top:12px;z-index:2;width:38px;height:38px;border:1px solid #343c43;background:#0b0d10cc;color:#eef0ec;cursor:pointer;font-size:16px}#nxnews .lk{display:inline-block;margin-top:16px;padding:10px 16px;background:var(--amber);color:#1a1306;font:800 11px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none}@keyframes nxf{from{opacity:0}}#feed .it{cursor:pointer}#feed .it:hover b{color:var(--amber)}</style>`);
 const openN=i=>{const n=SRC[i];if(!n)return;const o=document.createElement('div');o.id='nxnews';o.innerHTML=`<div class="b"><button class="x" aria-label="Cerrar">✕</button>${n.img?`<img class="cv" src="${esc(X.url(n.img))}" alt="">`:''}<div class="in"><small>${esc(n.kind||'Novedad')} · ${fd(n.at)}</small><h2>${esc(n._t)}</h2><div class="tx">${clean(n.body)}</div>${n.link?`<a class="lk" href="${esc(n.link)}" target="_blank" rel="noopener">${esc(n.linkText||'Abrir enlace')} ↗</a>`:''}</div></div>`;
  const cl=()=>{o.remove();removeEventListener('keydown',k,true)},k=e=>{if(e.key==='Escape'){e.stopPropagation();cl()}};o.onclick=e=>{if(e.target===o||e.target.closest('.x'))cl()};addEventListener('keydown',k,true);document.body.appendChild(o);try{SND.open()}catch(e){}};
 $('feed').addEventListener('click',e=>{const it=e.target.closest('.it');if(!it)return;openN([...$('feed').querySelectorAll('.it')].indexOf(it))});
 const nw=NEWS.filter(x=>x.n).length,bh=document.querySelector('.side .bh small');if(bh)bh.textContent=nw?nw+(nw>1?' NUEVAS':' NUEVA'):N.length+' EN TOTAL';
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
