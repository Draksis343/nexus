// NEXUS ARENA · ventana de Logros con el diseño nuevo (datos reales del sitio)
(function(){
 const RC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#ffc266','Legendaria':'#ffc266','Reliquia':'#ff5c8a','Anomalía':'#ff5c8a','Atemporal':'#4fd6b8'};
 const RN=r=>r==='Reliquia'?'Anomalía':r;
 const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const CSS=`#nxlg{position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;background:radial-gradient(ellipse at 50% 0,#17302ecc,#07090bf5 60%);backdrop-filter:blur(8px);animation:nxlgi .25s;font-family:'Fira Sans',sans-serif;color:#eef0ec}
 @keyframes nxlgi{from{opacity:0;transform:scale(1.02)}}
 #nxlg .hd{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:22px 34px 12px}
 #nxlg .hd small{display:block;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.3em;color:#ffc266;text-transform:uppercase}
 #nxlg .hd h2{margin:2px 0 0;font:700 38px/1 'Space Mono',monospace;letter-spacing:-.05em;text-transform:uppercase}
 #nxlg .cnt{display:flex;align-items:center;gap:12px;padding:8px 16px;border:1px solid #343c43;background:#11161acc;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}
 #nxlg .cnt b{font:700 22px 'Space Mono',monospace;color:#ffc266}#nxlg .cnt span{font:800 9px 'Fira Sans',sans-serif;letter-spacing:.16em;color:#a3adb5;text-transform:uppercase}
 #nxlg .cnt u{display:block;width:120px;height:4px;background:#ffffff14;text-decoration:none}#nxlg .cnt u i{display:block;height:100%;background:linear-gradient(90deg,#ffc266,#73dbe4)}
 #nxlg .x{margin-left:auto;width:44px;height:44px;border:1px solid #343c43;background:#0b0d10cc;color:#eef0ec;font-size:18px;cursor:pointer}
 #nxlg .fl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:0 34px 14px}
 #nxlg .fl input{flex:1 1 220px;max-width:360px;background:transparent;border:0;border-bottom:1px solid #343c43;color:#eef0ec;padding:9px 2px;font:500 14px 'Fira Sans',sans-serif;outline:0}
 #nxlg .fl input:focus{border-color:#ffc266}
 #nxlg .ch{border:1px solid #343c43;background:#11161a;color:#a3adb5;cursor:pointer;padding:7px 12px;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;display:inline-flex;align-items:center;gap:6px}
 #nxlg .ch i{width:8px;height:8px;transform:rotate(45deg);background:var(--k,#a3adb5)}
 #nxlg .ch.on{color:#1a1306;background:#ffc266;border-color:#ffc266}
 #nxlg .gr{flex:1;overflow:auto;padding:4px 34px 40px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;align-content:start}
 #nxlg .cd{position:relative;display:grid;grid-template-columns:64px 1fr;gap:14px;padding:16px;border:1px solid #ffffff12;background:linear-gradient(160deg,color-mix(in srgb,var(--k) 12%,#141a1f),#0e1215 70%);clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%);transition:transform .2s}
 #nxlg .cd:hover{transform:translateY(-2px)}#nxlg .cd::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--k)}
 #nxlg .cd.no{filter:saturate(.35)}#nxlg .cd.no .ic{opacity:.55}#nxlg .cd.gone{opacity:.5}
 #nxlg .ic{position:relative;width:64px;height:64px;display:grid;place-items:center;font-size:28px}
 #nxlg .ic::before{content:"";position:absolute;inset:8px;transform:rotate(45deg);border:2px solid var(--k);background:color-mix(in srgb,var(--k) 16%,#0b0d10);box-shadow:0 0 16px color-mix(in srgb,var(--k) 35%,transparent)}
 #nxlg .ic>*{position:relative;max-width:38px;max-height:38px}#nxlg .ic img{width:38px;height:38px;object-fit:contain}
 #nxlg .ok{position:absolute;right:12px;top:12px;font:800 9px 'Fira Sans',sans-serif;letter-spacing:.14em;color:#4fd6b8}
 #nxlg .rr{font:800 9px 'Fira Sans',sans-serif;letter-spacing:.18em;color:var(--k);text-transform:uppercase}
 #nxlg .cd b{display:block;font:700 15px 'Space Mono',monospace;margin:2px 0 4px;padding-right:60px}
 #nxlg .cd p{margin:0;font-size:12.5px;line-height:1.45;color:#c4cbd0}
 #nxlg .rw{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
 #nxlg .rw span{font:700 10.5px 'Fira Sans',sans-serif;padding:4px 8px;border:1px solid #ffffff1c;background:#0b0d10aa}
 #nxlg .pb{margin-top:10px;height:5px;background:#ffffff12}#nxlg .pb i{display:block;height:100%;background:var(--k)}
 #nxlg .ft{display:flex;justify-content:space-between;gap:8px;margin-top:10px;font:800 9px 'Fira Sans',sans-serif;letter-spacing:.12em;color:#a3adb5;text-transform:uppercase}
 #nxlg .em{grid-column:1/-1;text-align:center;color:#a3adb5;padding:40px}
 @media(max-width:700px){#nxlg .hd,#nxlg .fl,#nxlg .gr{padding-left:14px;padding-right:14px}#nxlg .hd h2{font-size:28px}#nxlg .gr{grid-template-columns:1fr}}`;
 let F={q:'',m:'',r:''};
 window.NXLOGROS=function(){NXD.then(X=>{if(!X)return;const Wn=X.W.win;
  const L=Wn.NXG(`(()=>{const P=D.players.map(p=>({p,s:stats(p)})),me=myP(),ms=me?stats(me):null;return allAch().map(a=>{const sc=aSec(a),hd=aHid(a),mine=!!(me&&has(me,a,ms));let prog=null;try{if(a.am&&me&&!mine&&!sc){const[h,nd]=amCount(a,me);prog=[Math.min(h,nd),nd]}}catch(e){}
   return{id:a.id,name:sc?'Logro secreto':a.name,desc:sc?'Nadie sabe cómo se consigue… o quizá alguien sí.':(a.desc||''),rar:a.rar,ic:sc?'❔':aic(a,40,'🏅'),n:P.filter(x=>has(x.p,a,x.s)).length,tot:P.length,mine,auto:!!(a.auto||a.am),amt:a.am&&!sc?amText(a):'',prog,title:!hd&&a.title?a.title:'',trar:a.trar||a.rar,rq:hd?0:(+a.rq||0),rw:!hd&&a.rw?a.rw:null,rwr:a.rw?(a.rw.rar||a.rar||''):'',hid:!!(hd&&(a.title||+a.rq||a.rw)),left:a.rar==='Reliquia'?relicLeft(a):null,max:+a.max||0}})})()`)||[];
  if(!document.getElementById('nxlgcss')){const s=document.createElement('style');s.id='nxlgcss';s.textContent=CSS;document.head.appendChild(s)}
  let o=document.getElementById('nxlg');if(o)o.remove();o=document.createElement('div');o.id='nxlg';document.body.appendChild(o);
  const mine=L.filter(a=>a.mine).length,RS=[...new Set(L.map(a=>a.rar))];
  const draw=()=>{const q=F.q.toLowerCase(),V=L.filter(a=>(!F.m||(F.m==='si'?a.mine:!a.mine))&&(!F.r||a.rar===F.r)&&(!q||(a.name+' '+a.desc).toLowerCase().includes(q))).sort((a,b)=>(b.mine-a.mine)||(b.n-a.n));
   o.querySelector('.gr').innerHTML=V.map(a=>{const k=RC[a.rar]||'#a3adb5',gone=a.left!=null&&a.left<=0&&!a.mine,myst=!a.mine&&a.rwr&&window.NXMYST&&NXMYST(),rw=myst?'':a.rw?'🎁 '+E(a.rw.name||a.rw.type):'',hol=myst?`<span style="color:${NXRCOL(a.rwr)};border-color:${NXRCOL(a.rwr)}66">🎴 Holocarta ${E(NXRNAME(a.rwr))}</span>`:'';
    return`<div class="cd${a.mine?'':' no'}${gone?' gone':''}" style="--k:${k}">${a.mine?'<span class="ok">✔ TUYO</span>':''}<div class="ic"><span>${a.ic}</span></div><div><span class="rr">${E(RN(a.rar))}${a.auto?' · Automático':''}</span><b>${E(a.name)}</b><p>${E(a.desc)}</p>
     ${a.title||a.rq||rw||hol||a.hid?`<div class="rw">${hol||(a.hid?'<span>🎁 Recompensa secreta</span>':'')}${a.title?`<span style="color:${RC[a.trar]||'#ffc266'}">🏷 ${E(a.title)}</span>`:''}${a.rq?`<span style="color:#ffc4ba">💎 +${a.rq} Reliquias</span>`:''}${rw?`<span>${rw}</span>`:''}</div>`:''}
     ${a.amt?`<p style="margin-top:8px;color:#73dbe4;font-size:12px">⚙ ${E(a.amt)}</p>`:''}${a.prog?`<div class="pb"><i style="width:${(a.prog[0]/a.prog[1]*100).toFixed(1)}%"></i></div>`:''}
     <div class="ft"><span>${a.n}/${a.tot} jugadores</span>${a.prog?`<span>Tu progreso ${a.prog[0]}/${a.prog[1]}</span>`:''}${a.left!=null?`<span style="color:${gone?'#ff7772':k}">${gone?'🔒 Agotado':'Quedan '+a.left+' de '+a.max}</span>`:''}</div></div></div>`}).join('')||'<p class="em">No hay logros que coincidan.</p>';
   o.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===F.m));o.querySelectorAll('[data-r]').forEach(b=>b.classList.toggle('on',b.dataset.r===F.r))};
  o.innerHTML=`<div class="hd"><div><small>Las hazañas dejan huella</small><h2>Logros</h2></div><div class="cnt"><b>${mine}/${L.length}</b><div><span>Tuyos</span><u><i style="width:${L.length?mine/L.length*100:0}%"></i></u></div></div><button class="x" aria-label="Cerrar">✕</button></div>
   <div class="fl"><input placeholder="Buscar logro…" value="${E(F.q)}"><button class="ch" data-m="">Todos</button><button class="ch" data-m="si">✔ Míos</button><button class="ch" data-m="no">Me faltan</button><span style="width:10px"></span><button class="ch" data-r="">Toda rareza</button>${RS.map(r=>`<button class="ch" data-r="${E(r)}" style="--k:${RC[r]||'#a3adb5'}"><i></i>${E(RN(r))}</button>`).join('')}</div><div class="gr"></div>`;
  const cl=()=>{o.remove();removeEventListener('keydown',kk,true)},kk=e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();cl()}};addEventListener('keydown',kk,true);
  o.querySelector('.x').onclick=cl;o.querySelector('input').oninput=e=>{F.q=e.target.value;draw()};
  o.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{F.m=b.dataset.m;draw()});o.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{F.r=b.dataset.r;draw()});
  draw();try{SND.open()}catch(e){}})};
})();
