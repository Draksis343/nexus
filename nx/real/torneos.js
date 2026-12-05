// Torneos reales: lista, llaves, marcador en vivo e inscripción. El admin controla el marcador aquí mismo.
NXD.then(X=>{if(!X)return;const W=X.W,me=X.me;
 const T2=(f,d)=>{try{return f()}catch(e){return d}},D=()=>W.D,L=()=>((D().trn||{}).L)||[],ADM=!!W.A;
 const adm=document.querySelector('.tb.adm');if(adm){if(ADM){adm.style.display='';adm.onclick=e=>{e.stopImmediatePropagation();NXACT('tnew')}}else adm.style.display='none'}
 document.querySelectorAll('.rcol .nextm,.rcol .obsb').forEach(e=>(e.closest('.box')||e).style.display='none');
 const ST={'Inscripción':['INSCRIPCIONES','#4fd6b8','#06231d','ins'],'En curso':['EN CURSO','#d6453b','#fff','act'],'Finalizado':['FINALIZADO','#a3adb5','#111','fin']};
 const KC=['#ff5a4d','#ffc266','#4fd6b8','#5aa9ff','#b57bff'];
 const ins=t=>{try{return W.tPl(t)}catch(e){return[]}};
 T.length=0;L().forEach((t,i)=>{const s=ST[t.status]||ST['En curso'];let champ='';try{const R=t.R||[],f=R[R.length-1];if(t.status==='Finalizado'&&f&&f[0]&&f[0].w)champ=NXTRN.who(D(),t,f[0].w).n}catch(e){}
  T.push({id:t.id,f:s[3],em:t.emo||'🏆',t:t.title||'Torneo',g:t.game||'',fmt:NXTRN.isT(t)?'Por equipos':'Individual',mode:t.mode==='vivo'?'En vivo':'Por rondas',st:[s[0],s[1],s[2]],k:KC[i%KC.length],ins:ins(t).length,cap:+t.cap||Math.max(ins(t).length,8),g2:t.img?`linear-gradient(180deg,#0b0d1033,#0b0d10ee),url('${X.url(t.img)}') center/cover`:`linear-gradient(135deg,${KC[i%KC.length]}44,#11161a)`,champ,real:0,fee:0,teams:NXTRN.isT(t)})});
 document.querySelectorAll('.tb[data-f]').forEach(b=>{const c=b.querySelector('.c'),n=T.filter(t=>t.f===b.dataset.f).length;if(c)c.textContent=n||'';if(c&&!n)c.remove()});
 const cur0=['act','ins','fin'].find(f=>T.some(t=>t.f===f))||'act';F=cur0;document.querySelectorAll('.tb[data-f]').forEach(x=>x.classList.toggle('on',x.dataset.f===cur0));
 NXTRN.css();
 document.head.insertAdjacentHTML('beforeend',`<style>#nxtd{position:fixed;inset:0;z-index:60;overflow:auto;background:radial-gradient(ellipse at 50% 0,#17302e,#07090b 60%);padding:26px 34px 120px}#nxtd .x{position:fixed;right:24px;top:20px;width:44px;height:44px;border:1px solid #343c43;background:#0b0d10;color:#eef0ec;font-size:18px;cursor:pointer;z-index:2}#nxtd .pl{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 18px}#nxtd .pl span{padding:6px 10px;border:1px solid #343c43;background:#11161a;font:600 12px 'Fira Sans',sans-serif}#nxtd .sec{font:800 10px 'Fira Sans',sans-serif;letter-spacing:.22em;color:#a3adb5;text-transform:uppercase;margin:18px 0 8px}#nxtd .act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}#nxtd .act button,#nxtd .act a{border:1px solid #343c43;background:#14191d;color:#eef0ec;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:10px 14px;cursor:pointer;text-decoration:none}#nxtd .act .y{background:#ffc266;color:#1a1306;border-color:#ffc266}#nxtd .pz{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}#nxtd .pz div{padding:10px;border:1px solid #343c43;background:#11161a;font-size:12px}#nxtd .pz b{display:block;font:700 13px 'Space Mono',monospace;color:#ffc266}@media(max-width:700px){#nxtd{padding:18px 14px 140px}.nxvs{grid-template-columns:1fr;text-align:center}.nxvs .sc{justify-content:center;font-size:44px}}</style>`);
 let OPEN=null;
 function det(id){const t=L().find(x=>x.id===id);if(!t)return;OPEN=id;let o=document.getElementById('nxtd');if(!o){o=document.createElement('div');o.id='nxtd';document.body.appendChild(o)}
  const P=ins(t),mine=me&&P.includes(me.id),open=t.status==='Inscripción'&&(!+t.regEnd||+t.regEnd>Date.now()),base=location.href.replace(/\/[^\/]*$/,'/'),PZ=[['c','🥇','Campeón'],['s','🥈','Subcampeón'],['t','🥉','Semifinal'],['win','⚔️','Cada victoria'],['part','🎟️','Participar']];
  let pz='';try{pz=PZ.map(([k,ic,n])=>{const z=W.tPz(t,k);return`<div><b>${ic} ${n}</b>+${z.pl||0} PL · +${z.xp||0} XP</div>`}).join('')}catch(e){}
  o.innerHTML=`<button class="x" aria-label="Cerrar">✕</button><div class="nxt-h"><div><small>${TE(t.game||'Torneo')}</small><h2>${TE(t.title)}</h2></div><div class="nxt-tg"><span>${TE(t.status)}</span><span>${NXTRN.isT(t)?'Por equipos':'Individual'}</span><span>${t.mode==='vivo'?'● En vivo':'Por rondas'}</span><span>Bo${+t.bo||3} · Final Bo${+t.boF||+t.bo||3}</span></div></div>
   ${t.desc?`<p style="color:#cfd6da;max-width:760px">${X.strip(t.desc)}</p>`:''}
   <div class="act">${open&&me?(mine?`<button data-ta="tleave" data-id="${t.id}">✔ Inscrito · Salir</button>`:`<button class="y" data-ta="tjoin" data-id="${t.id}">⚔ Inscribirme</button>`):''}${t.stream?`<a href="${TE(t.stream)}" target="_blank" rel="noopener">📺 Ver transmisión</a>`:''}
    ${ADM?`<button data-ta="tedit" data-id="${t.id}">✏️ Editar</button><button data-ta="tplayers" data-id="${t.id}">👥 Inscritos</button>${NXTRN.isT(t)?`<button data-ta="tteam" data-id="${t.id}">🛡 Nuevo equipo</button><button data-ta="tauto" data-id="${t.id}">🎲 Equipos al azar</button>`:''}<button data-ta="tbuild" data-id="${t.id}">🧩 Armar llaves</button><button data-ta="treset" data-id="${t.id}">↺ Rehacer llaves</button><a href="${base}obs.html?t=${encodeURIComponent(t.id)}&v=llave" target="_blank">📺 OBS llaves</a><a href="${base}obs.html?t=${encodeURIComponent(t.id)}&v=vs" target="_blank">📺 OBS VS</a><a href="${base}obs.html?t=${encodeURIComponent(t.id)}&v=vs&bg=0" target="_blank">📺 OBS sin fondo</a><button data-ta="tdel" data-id="${t.id}">🗑 Borrar</button>`:''}</div>
   ${NXTRN.vs(D(),t)}${ADM?NXTRN.liveAdm(D(),t):''}
   <div class="sec">Llaves</div>${NXTRN.bracket(D(),t,{adm:ADM})}
   ${NXTRN.isT(t)&&(t.TM||[]).length?`<div class="sec">Equipos</div><div class="pl">${t.TM.map(m=>`<span style="border-color:${TE(m.color||'#343c43')}">${TE(m.emo||'')} <b style="color:${TE(m.color||'#eef0ec')}">${TE(m.name)}</b> · ${(m.P||[]).map(X.pname).map(E).join(', ')}${ADM?` <a href="#" data-ta="tteam" data-id="${t.id}" data-k="${m.id}" style="color:#73dbe4">editar</a>`:''}</span>`).join('')}</div>`:''}
   <div class="sec">Inscritos · ${P.length}${t.cap?' / '+t.cap:''}</div><div class="pl">${P.map(id=>`<span>${TE(X.pname(id))}</span>`).join('')||'<span style="color:#a3adb5">Nadie todavía</span>'}</div>
   ${pz?`<div class="sec">Premios</div><div class="pz">${pz}</div>`:''}`;
  o.onclick=e=>{if(e.target.closest('.x')){o.remove();OPEN=null;return}const b=e.target.closest('[data-ta]');if(!b)return;e.preventDefault();const d={...b.dataset},a=d.ta;delete d.ta;NXACT(a,d)}}
 window.open=function(id){det(id)};
 // chip «EN VIVO»: solo si hay un torneo en vivo en curso; si no, se oculta
 {const gl=document.getElementById('golive');if(gl){const lv=L().find(t=>t.status==='En curso'&&t.mode==='vivo'&&t.live)||L().find(t=>t.status==='En curso'&&t.mode==='vivo');
  if(!lv)gl.style.display='none';else{const r=lv.live?lv.live[0]:-1,rn=r>=0?T2(()=>W.tRN(lv,r),''):'';gl.querySelector('b').textContent=lv.title||'Torneo';gl.querySelector('small').textContent='EN VIVO'+(rn?' · '+rn.toUpperCase():'');gl.onclick=e=>{e.stopImmediatePropagation();det(lv.id)}}}}
 window.NXKEEP={get:()=>OPEN?{t:OPEN}:null,set:o=>{if(o&&o.t)det(o.t)}};
 draw();
 if(!L().length)$('posters').innerHTML=`<p style="color:var(--muted);padding:20px;border:1px dashed #ffffff1a;text-align:center">Todavía no hay torneos.${ADM?' Crea uno con «＋ Nuevo torneo».':' Cuando el admin abra uno, aquí podrás inscribirte.'}</p>`;
 // el marcador se actualiza al momento (sin recargar) cuando el admin lo cambia
 if(ADM){window.NXONPING=()=>{if(OPEN)det(OPEN)}}
 window.NXADMX=()=>L().flatMap(t=>[['✏️ '+t.title,'tedit',{id:t.id}]]);
});
const TE=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
