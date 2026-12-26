// NEXUS ARENA · Escuadrón: quién juega qué en RetroAchievements. Se abre desde la barra inferior o con Tab, en cualquier sección.
// NXSQ() lo abre o lo cierra; nx/datos.js lo carga la primera vez que se usa.
window.NXSQX=X=>{const W=X.W,D=X.D,esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),T0=(f,d)=>{try{return f()}catch(e){return d}},R=NXRA.build(X);
  // ===== Escuadrón (Tab) =====
  document.head.insertAdjacentHTML('beforeend',`<style>
  #nxsq{position:fixed;top:0;right:0;bottom:0;width:310px;z-index:60;transform:translateX(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1);background:#14191d;border-left:1px solid #343c43;display:flex;flex-direction:column}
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
  sq.innerHTML=`<div class="h"><b>Escuadrón</b><small>Quién juega qué · RetroAchievements en vivo · Tab</small></div>
   <div class="l">${me?`<div class="g">Tú</div>${mem(me)}`:''}<div class="g">Jugando ahora · ${on.length}</div>${on.map(mem).join('')||'<p style="padding:4px 8px;color:var(--muted);font-size:12px">Nadie en este momento.</p>'}<div class="g">Recientes</div>${R.squad.filter(x=>x.st!=='on'&&(!X.me||x.p.id!==X.me.id)).map(mem).join('')}</div>
   <div class="f"><button data-go="retos.html">📜 Proponer contrato</button></div>`;
  document.body.appendChild(sq);
  sq.addEventListener('click',e=>{const m=e.target.closest('.m');if(m){location.href='players.html?p='+encodeURIComponent(m.dataset.p);return}const g=e.target.closest('[data-go]');if(g){try{sessionStorage.setItem('nx_cnew','1')}catch(_){}location.href=g.dataset.go}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&sq.classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();sq.classList.remove('on')}},true)
 return sq};
