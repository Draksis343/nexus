// NEXUS ARENA · Cromos (NXCR): logros Hardcore de RetroAchievements que tiene menos del 5 % de quienes juegan ese juego.
// Los guarda el servidor (función cromos-ra), con la rareza congelada. Aquí solo se leen y se dibujan.
// Destacados: van en el mismo campo que los logros de evento («dest»), como «c|idLogro».
(()=>{
 const E=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])),T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const RN={2:'Épica',3:'Legendaria'},MAXD=3,TANDA=12;
 let X=null,C=null,G={},est='',pinta=()=>{};const PJ={},AB={},VM={};
 const url=()=>{const u=T(()=>X.W.win.NXG('FBU()'),'')||'';return/\/functions\/v1\/api$/.test(u)?u.replace(/api$/,'cromos-ra'):''};
 const pide=async q=>{const u=url();if(!u)throw 0;const r=await fetch(u+(q||'')),j=await r.json();if(!r.ok||!j.ok)throw 0;return j};
 async function carga(){if(est)return;est='c';try{const j=await pide();C=j.c;G=j.g;est='ok'}catch(e){est='mal';setTimeout(()=>{if(est==='mal')est=''},15000)}pinta()}
 async function juegos(p){if(PJ[p])return;PJ[p]='c';try{PJ[p]=(await pide('?pend='+encodeURIComponent(p))).j}catch(e){PJ[p]='mal'}pinta()}
 const de=p=>(C||[]).filter(c=>c.p===p).sort((a,b)=>b.r-a.r||a.pc-b.pc);
 const primero=c=>!(C||[]).some(o=>o.a===c.a&&o.p!==c.p&&o.at<c.at);
 const claves=p=>String((T(()=>X.W.EQ[p],null)||{}).dest||'').split(',').filter(k=>/^c\|\d+$/.test(k));
 const dest=p=>{const M=de(p);return claves(p).map(k=>M.find(c=>'c|'+c.a===k)).filter(Boolean).slice(0,MAXD)};
 async function destacar(a){const p=X.me&&X.me.id;if(!p)return;const L=dest(p).map(c=>'c|'+c.a),k='c|'+a,on=L.includes(k);if(!on&&L.length>=MAXD)return NXTOAST(`Ya tienes ${MAXD} cromos destacados. Quita uno para poner este.`);
  const prv={...(X.W.EQ[p]||{})},otros=String(prv.dest||'').split(',').filter(q=>q&&!/^c\|/.test(q)),nx={...prv,dest:[...otros,...(on?L.filter(q=>q!==k):[...L,k])].join(',')};X.W.EQ[p]=nx;pinta();
  const j=await NXAPI({action:'equip',eq:nx});if(j&&j.ok)NXTOAST(on?'Cromo quitado de tu perfil.':'Listo, el cromo ya aparece en tu perfil.');else{X.W.EQ[p]=prv;pinta();NXTOAST(j&&j.error==='sesion'?'Tu sesión venció. Vuelve a entrar.':'No se pudo guardar. Inténtalo de nuevo.')}}
 // ---- dibujo ----
 const con=s=>String(s||'').replace('SNES/Super Famicom','SNES').replace('NES/Famicom','NES').replace('Genesis/Mega Drive','Mega Drive').replace('PlayStation Portable','PSP');
 const orb={2:'<ellipse cx="75" cy="46" rx="70" ry="27" stroke-width="2.6" transform="rotate(8 75 46)"/><ellipse cx="75" cy="46" rx="70" ry="27" transform="rotate(-9 75 46)"/>',3:'<circle cx="75" cy="46" r="44"/><circle cx="75" cy="46" r="38" stroke-width="3" stroke-dasharray="12 5"/><path d="M0 46h26M124 46h26" stroke-width="2"/>'};
 const pct=v=>v<.1?'<0.1':String(+(+v).toFixed(v<1?2:1)),fch=t=>new Date(t).toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
 // c: {t,d,b,pc,n,r,g,at?}; sin «at» es uno por conseguir
 function carta(c,jt,cn,mini){const ya=!!c.at,q=ya&&primero(c);
  return`<div class="crm r${c.r}${ya?'':' no'}${mini?' mini':''}"${ya&&!mini?' data-crm="1"':''}><i class="hf"></i><i class="ht"></i><span class="cv">${E(ya?'NEXUS ARENA / '+con(cn):'POR CONSEGUIR')}</span><div class="ci"><small>${E(jt)}</small><b title="${E(c.t)}">${E(c.t)}</b>${ya?`<em>${fch(c.at)}</em>`:''}
   <div class="co"><svg viewBox="0 0 150 92" fill="none" stroke="currentColor" aria-hidden="true">${orb[c.r]}</svg>${c.b?`<img src="https://media.retroachievements.org/Badge/${encodeURIComponent(c.b)}${ya?'':'_lock'}.png" alt="" loading="lazy" onerror="this.remove()">`:''}</div>
   <p>${E(c.d)}</p><div class="cp">${q?'<span class="c1" title="Fue el primero de la liga en conseguirlo">1.º de la liga</span>':''}<small>${RN[c.r]}</small><strong>${pct(c.pc)}%</strong><small>${c.n} ${c.n===1?'jugador lo tiene':'jugadores lo tienen'}</small></div></div></div>`}
 const nj=c=>(G[c.g]||['Juego',''])[0],nc=c=>(G[c.g]||['',''])[1];
 function coleccion(p){carga();if(!C)return`<p class="empty">${est==='mal'?'No se pudieron cargar los cromos. Vuelve a entrar en un momento.':'Cargando cromos…'}</p>`;
  const M=de(p.id),D=claves(p.id),e=M.filter(c=>c.r===2).length,l=M.length-e;let h='';
  if(M.length)h+=`<div class="crg">${M.map(c=>{const on=D.includes('c|'+c.a);return`<div>${carta(c,nj(c),nc(c))}${p.me?`<button class="evbt" data-crd="${c.a}" aria-pressed="${on}">${on?'Quitar del perfil':'Destacar en mi perfil'}</button>`:''}</div>`}).join('')}</div>`;
  h=`<div class="crh"><h3>${M.length?M.length+(M.length===1?' cromo':' cromos')+`: ${e} ${e===1?'épico':'épicos'} y ${l} ${l===1?'legendario':'legendarios'}`:p.me?'Todavía no tienes cromos':'Todavía no tiene cromos'}</h3><p>Se ganan con logros de RetroAchievements en Hardcore que casi nadie tiene: <b class="k2">Épica</b>, del 1 al 5% de quienes juegan ese juego; <b class="k3">Legendaria</b>, menos del 1%. Cuentan también los de antes de la liga.</p></div>`+h;
  if(!p.ra)return h+`<p class="empty">${p.me?'Vincula tu usuario de RetroAchievements en Editar perfil → Cuenta para empezar a juntarlos.':'Todavía no vincula su cuenta de RetroAchievements.'}</p>`;
  juegos(p.id);const J=PJ[p.id];if(!Array.isArray(J))return h+(J==='mal'?'':'<p class="empty">Buscando cromos por conseguir…</p>');
  if(!J.length)return h+`<p class="empty">${p.me?'Tus juegos no tienen logros tan difíciles. Juega otro en RetroAchievements y aquí aparecerán los cromos que puedes ganar.':'Sus juegos no tienen logros tan difíciles.'}</p>`;
  const tengo=new Set(M.map(c=>c.a)),L=J.map(j=>{const F=j.L.filter(a=>!tengo.has(a[0])).sort((a,b)=>b[4]-a[4]);return{...j,F,n:j.L.length-F.length}}).filter(j=>j.F.length).sort((a,b)=>b.n-a.n||b.F[0][4]-a.F[0][4]);
  return h+`<h3 class="crt">Por conseguir en ${p.me?'tus':'sus'} juegos</h3>`+L.map(j=>{const op=AB[j.g],ver=VM[j.g]||TANDA;return`<section class="crj${op?' op':''}"><button class="crb" data-crj="${j.g}" aria-expanded="${!!op}"><span><b>${E(j.t)}</b><small>${E(con(j.cn))}</small></span><span class="cq"><b>${j.n}/${j.L.length}</b><small>${j.L.length===1?'cromo':'cromos'}</small></span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6l5 5 5-5"/></svg></button>${op?`<div class="crg">${j.F.slice(0,ver).map(a=>carta({a:a[0],t:a[1],d:a[2],b:a[3],pc:a[4],n:a[5],r:a[6]},j.t,j.cn)).join('')}</div>${j.F.length>ver?`<button class="lmore" data-crv="${j.g}">Ver más (${j.F.length-ver})</button>`:''}`:''}</section>`}).join('')}
 function perfil(p){carga();if(!C)return'';const D=dest(p.id),n=de(p.id).length;if(!p.me&&!D.length)return'';
  return`<div class="wbox"><h4>Cromos <small>${n} en total</small></h4><div class="wb"><div class="c3">${D.map(c=>`<button data-cri="1" title="${E(c.t)}, ${E(nj(c))}">${carta(c,nj(c),nc(c),1)}</button>`).join('')}${p.me?'<button class="mas" data-cri="1" title="Elegir un cromo" aria-label="Elegir un cromo">+</button>'.repeat(MAXD-D.length):''}</div></div></div>`}
 // clics (devuelve 'ir' si hay que abrir Colección → Cromos, true si ya se atendió)
 function clic(e){const b=e.target.closest('[data-crd],[data-crj],[data-crv],[data-cri]');if(!b)return false;const d=b.dataset;if(d.cri)return'ir';if(d.crd)destacar(+d.crd);else{if(d.crj)AB[d.crj]=!AB[d.crj];else VM[d.crv]=(VM[d.crv]||TANDA)+TANDA;pinta()}return true}
 // brillo que sigue al mouse
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('[data-crm]');if(!c||e.pointerType==='touch')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--x',(x*100).toFixed(0)+'%');c.style.setProperty('--y',(y*100).toFixed(0)+'%');if(!quieto)c.style.transform=`perspective(700px) rotateY(${((x-.5)*12).toFixed(1)}deg) rotateX(${((.5-y)*12).toFixed(1)}deg)`;if(!c._s){c._s=1;c.addEventListener('pointerleave',()=>{c.style.transform=''})}});
 document.head.insertAdjacentHTML('beforeend',`<style>
 .crg{display:grid;grid-template-columns:repeat(auto-fill,minmax(188px,1fr));gap:18px;margin:14px 0 24px}.crg>div:not(.crm){display:flex;flex-direction:column;gap:8px}.crg>div>.crm{flex:1}
 .crm{--x:35%;--y:20%;position:relative;display:flex;min-height:318px;color:#0b0d10;clip-path:polygon(0 0,100% 0,100% calc(100% - 30px),calc(100% - 30px) 100%,0 100%);transition:transform .15s;overflow:hidden}
 .crm .hf{position:absolute;inset:0;background-size:220% 220%;background-position:var(--x) var(--y)}.crm.r2 .hf{background-image:linear-gradient(125deg,#b57bff,#73dbe4 22%,#c9ccd2 38%,#e08bff 55%,#8fa9ff 74%,#b57bff)}.crm.r3 .hf{background-image:linear-gradient(125deg,#ffc266,#ff9a78 22%,#d6d0c6 38%,#ffe39a 55%,#ffa6c8 74%,#ffc266)}
 .crm .ht{position:absolute;inset:0;background:radial-gradient(#0b0d10 32%,transparent 34%) 0 0/7px 7px;-webkit-mask:linear-gradient(150deg,transparent 55%,#000);mask:linear-gradient(150deg,transparent 55%,#000);opacity:.22}
 .crm .cv{position:relative;flex:none;width:26px;padding:12px 0;border-right:2px dashed currentColor;writing-mode:vertical-rl;font:700 11px/26px 'Space Mono',monospace;letter-spacing:-.02em;white-space:nowrap;overflow:hidden}
 .crm .ci{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;padding:12px 12px 14px}.crm .ci>small{font:700 12px/1.3 'Fira Sans',sans-serif;overflow-wrap:anywhere}.crm .ci>b{margin:3px 0;font:700 17px/1.12 'Space Mono',monospace;letter-spacing:-.05em;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.crm em{font:500 12px 'Fira Sans',sans-serif;font-style:normal}
 .crm .co{position:relative;display:grid;place-items:center;height:92px;margin:8px 0}.crm .co svg{position:absolute;inset:0;width:100%;height:100%}.crm .co img{position:relative;width:48px;height:48px;image-rendering:pixelated}
 .crm p{margin:0 0 10px;font:500 12.5px/1.35 'Fira Sans',sans-serif;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
 .crm .cp{margin-top:auto;padding-right:16px}.crm .cp small{display:block;font:600 12px/1.3 'Fira Sans',sans-serif}.crm .cp strong{display:block;font:700 28px/1 'Space Mono',monospace;letter-spacing:-.07em}
 .crm .c1{display:inline-block;margin:0 0 7px;padding:3px 8px;background:#0b0d10;color:#ffc266;font:700 11px 'Space Mono',monospace}
 .crm.no{color:#a3adb5;background:#14191d;box-shadow:inset 0 0 0 1px #343c43}.crm.no .hf,.crm.no .ht{display:none}.crm.no .ci>b{color:#eef0ec}.crm.no .co svg{color:#4b545a}.crm.no .cv{border-color:#4b545a}.crm.no.r2 .cp{color:#c79bff}.crm.no.r3 .cp{color:#ffc266}
 .crh h3,.crt{margin:0 0 4px;font:700 18px 'Space Mono',monospace;letter-spacing:-.04em}.crh p{max-width:72ch;margin:0;font-size:14px;color:#a3adb5}.crh{margin-bottom:16px}.crh .k2{color:#b57bff}.crh .k3{color:#ffc266}.crt{margin:4px 0 10px;font-size:16px}
 .crj{margin-bottom:8px}.crb{display:grid;grid-template-columns:minmax(0,1fr) auto 18px;gap:16px;align-items:center;width:100%;padding:11px 16px;border:0;background:#14191de6;color:#eef0ec;text-align:left;cursor:pointer}.crb:hover{background:#1c2228}.crb b{display:block;font:700 16px/1.25 'Space Mono',monospace;letter-spacing:-.04em}.crb small{font:500 13px 'Fira Sans',sans-serif;color:#a3adb5}.crb .cq{text-align:right}.crb svg{width:16px;transition:transform .15s}.crj.op .crb svg{transform:rotate(180deg)}
 .c3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.c3>button{min-width:0;padding:0;border:0;background:none;color:inherit;text-align:left;cursor:pointer}.c3 .mas{aspect-ratio:3/4;border:1px dashed #56616a;color:#a3adb5;font:700 20px 'Space Mono',monospace;text-align:center}.c3 .mas:hover{background:#ffffff0d}
 .crm.mini{min-height:0;aspect-ratio:3/4;clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}.mini .cv,.mini p,.mini em,.mini .ci>small,.mini .ci>b,.mini .c1{display:none}.mini .ci{padding:8px 9px}.mini .co{height:auto;flex:1;margin:0 -4px}.mini .co img{width:42px;height:42px}.crm.mini .cp{padding:0}.crm.mini .cp small{color:#0b0d10;font-size:11px;letter-spacing:0;text-transform:none}.mini .cp strong+small{display:none!important}.crm.mini .cp strong{color:#0b0d10;font-size:19px}
 @media(max-width:900px){.crg{grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:12px}.crm{min-height:300px}.crm .cv{width:22px;line-height:22px}.crm .ci>b{font-size:15px}}
 </style>`);
 window.NXCR={usa:x=>{X=x},pinta:f=>{pinta=f},de,coleccion,perfil,clic,n:p=>de(p).length};
})();
