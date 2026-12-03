// Inicio con datos reales
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now(),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const fd=t=>new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
 // novedades: noticias + notas de versión
 const N=[...(D.news||[]).map(n=>({t:n.title,d:X.strip(n.body),at:n.at})),...(D.notes||[]).map(n=>({t:'🛠 '+(n.ver?n.ver+' · ':'')+n.title,d:X.strip(n.body),at:n.at}))].sort((a,b)=>b.at-a.at);
 NEWS.length=0;N.slice(0,4).forEach(n=>NEWS.push({t:esc(n.t),d:esc(n.d.length>110?n.d.slice(0,108)+'…':n.d),n:now-n.at<7*864e5?1:0,at:fd(n.at)}));feed();
 const nw=NEWS.filter(x=>x.n).length,bh=document.querySelector('.side .bh small');if(bh)bh.textContent=nw?nw+(nw>1?' NUEVAS':' NUEVA'):N.length+' EN TOTAL';
 // Desafío Nexus activo
 const nx=(D.challenges||[]).find(c=>c.rarity==='Nexus'&&/Activo|Disponible/.test(c.status)),nc=document.querySelector('.nxc');
 if(nc){if(nx){nc.querySelector('b').textContent=nx.title;nc.querySelector('em').textContent='+'+(+nx.bonus||0)+' PL';const im=nc.querySelector('.im');if(nx.img)im.style.backgroundImage=`url('${X.url(nx.img)}')`}else nc.style.display='none'}
 // evento en vivo
 const ev=(D.events||[]).filter(e=>+e.start<=now&&(!+e.end||+e.end>now)).sort((a,b)=>b.start-a.start)[0]||(D.events||[]).filter(e=>+e.start>now).sort((a,b)=>a.start-b.start)[0],lv=document.querySelector('.live');
 if(lv){if(ev){lv.querySelector('h3').textContent=ev.title||'Evento';lv.querySelector('p').textContent='Evento de temporada · '+(ev.sub||'');if(ev.img)lv.querySelector('.bg').style.backgroundImage=`url('${X.url(ev.img)}')`;
   const live=+ev.start<=now;lv.querySelector('.lv').innerHTML=live?'<i></i>EN VIVO':'PRÓXIMAMENTE';if(+ev.end||!live){const end=live?+ev.end:+ev.start;window.EVEND_REAL=end}}else lv.style.display='none'}
 // top 3 y temporada
 const sl=document.querySelectorAll('.party .sl');X.players.slice(0,3).forEach((p,i)=>{const e=sl[i];if(!e)return;e.title=p.name;e.style.position='relative';e.style.overflow='hidden';e.innerHTML=`<sup>${i+1}</sup>`;NXAV(e,p.svg,'sq');e.querySelector('sup').style.zIndex=2});
 const ss=document.querySelector('.party .ss');if(ss)ss.firstChild.textContent=X.season.name;
 const so=window.tick;window.tick=function(){so();const ms=Math.max(0,(window.EVEND_REAL||0)-Date.now()),dd=Math.floor(ms/864e5),hh=Math.floor(ms/36e5)%24,mm=Math.floor(ms/6e4)%60,s2=Math.floor(ms/1e3)%60,p=n=>String(n).padStart(2,'0');
  if(window.EVEND_REAL)$('cd').innerHTML=`<span>${p(dd)}<small>DÍAS</small></span><span>${p(hh)}<small>HRS</small></span><span>${p(mm)}<small>MIN</small></span><span>${p(s2)}<small>SEG</small></span>`;
  if(X.season.left!=null)$('sleft').textContent='QUEDAN '+Math.ceil(Math.max(0,X.season.end-Date.now())/864e5)+' DÍAS'};setInterval(tick,1000);tick();
 // menú: secciones apagadas en el sitio real
 const off={Retos:!!D.retosOff,Torneos:!(D.trn&&D.trn.on),Tienda:!(D.shop&&D.shop.on)};
 document.querySelectorAll('.mi').forEach(b=>{const k=Object.keys(off).find(k=>b.textContent.trim().startsWith(k));if(!k)return;b.querySelectorAll('.tag').forEach(t=>t.remove());if(off[k]){b.insertAdjacentHTML('beforeend',' <span class="tag" style="background:#343c43;color:#cfd6da">OCULTO</span>');b.dataset.h+=' <b>Ahora está oculta para los jugadores en el sitio real.</b>'}});
 document.querySelectorAll('.mt').forEach(b=>{const k=Object.keys(off).find(k=>b.textContent.includes(k));if(!k)return;b.querySelectorAll('em').forEach(t=>t.remove());if(off[k])b.insertAdjacentHTML('beforeend','<em style="background:#343c43;color:#cfd6da">OCULTO</em>')});
 // nivel del pase
 try{const q=W.passXP(X.me.raw),c=document.querySelector('.mi .cnt');if(c)c.textContent='NV '+q.lv}catch(e){}
 // eslogan
 if(D.slogan){const s=document.querySelector('.logo small');if(s)s.textContent=D.slogan.toLowerCase().replace(/(^|\.\s*)\S/g,m=>m.toUpperCase()).replace(/\.\s*/g,' · ').replace(/ · $/,'')}
});
