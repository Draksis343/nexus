// Expedientes (el «Archivo» del prototipo; se renombró porque los pases ahora se llaman Archivos):
// los juegos de RetroAchievements de la liga, quién los está jugando y la carrera al 100 % entre amigos.
NXD.then(X=>{if(!X)return;const T=NXRA.T,R=T(()=>NXRA.build(X),null);if(!R)return;
 $('reln').textContent=X.me?X.me.bal:0;
 const nm=id=>(X.byId[id]||{}).name||'—',meId=X.me&&X.me.id,now=Date.now();
 const live=new Set(R.squad.filter(x=>x.st==='on').map(x=>x.g));
 const G=Object.values(R.GM).filter(g=>g.t&&Object.keys(g.pl).length).map(g=>({...g,lastAt:Math.max(0,...Object.values(g.last))})).sort((a,b)=>b.lastAt-a.lastAt);
 let F='todos',Q='',SEL=null;try{const s=sessionStorage.getItem('nx_exp_g');if(s){SEL=+s;sessionStorage.removeItem('nx_exp_g')}}catch(e){}
 const px=id=>T(()=>NXPX.png('avatar',id),'');
 const cover=(g,fijo)=>{const mine=meId?(g.pl[meId]||0):0,pls=Object.keys(g.pl);return NXCART.html({id:g.id,t:g.t,cn:g.cn,k:NXRA.gcol(g.t),attr:fijo?'tabindex="-1"':`data-g="${g.id}"`,cls:fijo?'fijo':'',
  sobre:`${live.has(g.id)?'<span class="cj2">Jugando</span>':''}<span class="cp4">${pls.slice(0,4).map(p=>`<img src="${px(p)}" title="${esc(nm(p))}" alt="">`).join('')}</span>`,
  pie:g.tot?`<span class="ca"><i><u style="width:${Math.min(100,mine/g.tot*100)}%"></u></i>${mine}/${g.tot}</span>`:''})};
 function detail(g){const rows=Object.entries(g.pl).sort((a,b)=>b[1]-a[1]),H=R.H.filter(h=>h.k==='ach'&&h.g===g.id).slice(0,18);
  return`<button class="bk" id="bk">◂ Todos los juegos</button><div class="exp"><div>${cover(g,1)}<p style="color:#8a959c;font-size:12px;margin-top:10px">${esc(g.cn||'')}${g.tot?' · '+g.tot+' logros en RetroAchievements':''}</p></div>
  <div><div class="ttl3">🏁 Carrera al 100 %</div><div class="race">${rows.map(([p,v])=>`<div class="r ${g.tot&&v>=g.tot?'done':''}${p===meId?' me':''}" data-p="${esc(nm(p))}"><img src="${px(p)}" alt=""><b>${esc(nm(p))}</b><div class="pg"><u style="width:${g.tot?Math.min(100,v/g.tot*100):0}%"></u></div><em>${g.tot&&v>=g.tot?'★ 100 %':v+(g.tot?'/'+g.tot:'')}</em></div>`).join('')}</div>
  <div class="ttl3" style="margin-top:20px">Hazañas en este juego</div><div style="display:flex;gap:14px;flex-wrap:wrap">${H.map(h=>`<div class="holo nxh" data-r="${esc(h.rar)}" style="--rc:${NXRA.RCOL[h.rar]||'#a3adb5'};--gl:${{Rara:10,'Épica':18,Nexus:26,'Anomalía':34}[h.rar]||0}"><div class="rr">${esc(nm(h.p))} · ${esc(h.rar)}</div><img src="${NXRA.badge(h.t,NXRA.gcol(g.t))}" alt=""><b>${esc(h.t)}</b>${h.hc?'<span class="hcx">HARDCORE</span>':''}</div>`).join('')||'<p class="emp" style="padding:0">Aún no hay hazañas registradas.</p>'}</div></div></div>`}
 NXCART.carga(X);
 function draw(){document.querySelectorAll('#tabs .tb').forEach(b=>b.classList.toggle('on',b.dataset.t===F));const s=$('scr');
  if(SEL){const g=G.find(x=>x.id===SEL);if(g){s.innerHTML=detail(g);NXCART.pinta();$('bk').onclick=()=>{SEL=null;draw()};return}SEL=null}
  const q=Q.trim().toLowerCase(),L=G.filter(g=>F==='vivo'?live.has(g.id):F==='mios'?meId&&g.pl[meId]!=null:1).filter(g=>!q||(g.t+' '+g.cn).toLowerCase().includes(q));
  setTimeout(NXCART.pinta);s.innerHTML=L.length?`<div class="arch">${L.map(g=>cover(g)).join('')}</div>`:`<p class="emp">${F==='vivo'?'Nadie está jugando en este momento.':'No hay juegos aquí todavía.'}</p>`}
 $('scr').addEventListener('click',e=>{const r=e.target.closest('.race .r');if(r){location.href='players.html?p='+encodeURIComponent(r.dataset.p);return}const c=e.target.closest('.crt[data-g]');if(c&&!SEL){SEL=+c.dataset.g;try{SND.open()}catch(_){}draw();$('scr').scrollTop=0}});
 document.querySelectorAll('#tabs .tb').forEach(b=>b.onclick=()=>{F=b.dataset.t;SEL=null;try{SND.open()}catch(e){}draw()});
 if($('q'))$('q').oninput=e=>{Q=e.target.value;SEL=null;draw()};
 $('sub').textContent=`${G.length} juegos · ${live.size} jugándose ahora`;
 addEventListener('keydown',e=>{if(e.key==='Escape'&&SEL){e.preventDefault();e.stopImmediatePropagation();SEL=null;draw()}},true);
 draw()});
