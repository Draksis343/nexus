// Inicio con datos reales
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,now=Date.now(),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const T0=(f,d)=>{try{return f()}catch(e){return d}};
 const fd=t=>new Date(+t).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
 // novedades: noticias + notas de versión
 const N=[...(D.news||[]).map(n=>({t:n.title,d:X.strip(n.body),at:n.at})),...(D.notes||[]).map(n=>({t:'🛠 '+(n.ver?n.ver+' · ':'')+n.title,d:X.strip(n.body),at:n.at}))].sort((a,b)=>b.at-a.at);
 NEWS.length=0;N.slice(0,4).forEach(n=>NEWS.push({t:esc(n.t),d:esc(n.d.length>110?n.d.slice(0,108)+'…':n.d),n:now-n.at<7*864e5?1:0,at:fd(n.at)}));feed();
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
 const so=window.tick;window.tick=function(){so();const ms=Math.max(0,(window.EVEND_REAL||0)-Date.now()),dd=Math.floor(ms/864e5),hh=Math.floor(ms/36e5)%24,mm=Math.floor(ms/6e4)%60,s2=Math.floor(ms/1e3)%60,p=n=>String(n).padStart(2,'0');
  if(window.EVEND_REAL)$('cd').innerHTML=`<span>${p(dd)}<small>DÍAS</small></span><span>${p(hh)}<small>HRS</small></span><span>${p(mm)}<small>MIN</small></span><span>${p(s2)}<small>SEG</small></span>`;
  if(X.season.left!=null&&$('sleft'))$('sleft').textContent='QUEDAN '+Math.ceil(Math.max(0,X.season.end-Date.now())/864e5)+' DÍAS'};setInterval(tick,1000);tick();
 // menú: secciones apagadas en el sitio real
 const off={Retos:!!D.retosOff,Torneos:!(D.trn&&D.trn.on),Tienda:!(D.shop&&D.shop.on)};
 document.querySelectorAll('.mi').forEach(b=>{const k=Object.keys(off).find(k=>b.textContent.trim().startsWith(k));if(!k)return;b.querySelectorAll('.tag').forEach(t=>t.remove());if(off[k]){b.insertAdjacentHTML('beforeend',' <span class="tag" style="background:#343c43;color:#cfd6da">OCULTO</span>');b.dataset.h+=' <b>Ahora está oculta para los jugadores en el sitio real.</b>'}});
 document.querySelectorAll('.mt').forEach(b=>{const k=Object.keys(off).find(k=>b.textContent.includes(k));if(!k)return;b.querySelectorAll('em').forEach(t=>t.remove());if(off[k])b.insertAdjacentHTML('beforeend','<em style="background:#343c43;color:#cfd6da">OCULTO</em>')});
 // nivel del pase
 try{const q=W.passXP(X.me.raw),c=document.querySelector('.mi .cnt');if(c)c.textContent='NV '+q.lv}catch(e){}
 // eslogan
 if(D.slogan){const s=document.querySelector('.logo small');if(s)s.textContent=D.slogan.toLowerCase().replace(/(^|\.\s*)\S/g,m=>m.toUpperCase()).replace(/\.\s*/g,' · ').replace(/ · $/,'')}
});
