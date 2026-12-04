// Línea de tiempo con los pines reales del sitio: imagen de fondo, ícono y texto de cada temporada.
// Los eventos de temporada reales (como WinterFest) aparecen como hitos.
NXD.then(X=>{if(!X)return;const D=X.D,TL=(D.tl||[]).slice().sort((a,b)=>(+a.n)-(+b.n));if(!TL.length)return;
 const ST={Pasada:'done','En vivo':'cur',Actual:'cur',Próxima:'soon',Proxima:'soon'};
 const K={done:'#73dbe4',cur:'#d8e86a',soon:'#b57bff'};
 const bgs=$('bgs');
 const addBg=(id,img)=>{if(!img||bgs.querySelector(`[data-bg="${id}"]`))return id;bgs.insertAdjacentHTML('beforeend',`<div class="bg" data-bg="${id}" style="background:url('${X.url(img)}') center/cover"></div>`);return id};
 const fd=t=>t?new Date(+t).toLocaleDateString('es-MX',{month:'short',year:'numeric'}):'';
 const evs=(D.events||[]);
 S.length=0;TL.forEach(t=>{const st=ST[t.state]||'done',txt=X.strip(t.text),bg=addBg('tl_'+t.id,t.img);
  const sea=(D.seasons||[]).find(s=>(s.name||'').toLowerCase().includes((t.name||'').toLowerCase())),champ=sea&&sea.rows&&sea.rows.slice().sort((a,b)=>b.pl-a.pl)[0];
  const kv=[];if(champ)kv.push(['Campeón',champ.name]);if(sea&&sea.rows)kv.push(['Jugadores',String(sea.rows.length)]);if(st==='cur'){kv.push(['Jugadores',String(X.players.length)]);if(X.season.left!=null)kv.push(['Quedan',X.season.left+' días'])}
  // eventos de esta temporada (por fecha, o el evento activo si es la actual)
  const inCur=e=>+e.start>=(D.sStart||0)-7*864e5;const mine=evs.filter(e=>st==='cur'?inCur(e):(!inCur(e)&&sea&&e.season===sea.name)).map(e=>{const b=addBg('ev_'+e.id,e.img);return['🎉',e.title||'Evento',(e.sub?e.sub+'. ':'')+X.strip(e.desc).slice(0,160),b,1]});
  S.push({id:t.id,num:+t.n,n:t.name,tag:txt.length>70?txt.slice(0,68)+'…':txt,ic:t.icon?`<img src="${X.url(t.icon)}" alt="" style="width:54px;height:54px;object-fit:contain;filter:none">`:'◆',st,k:K[st],bg,dates:st==='cur'?`${fd(D.sStart)} – ${fd(D.sEnd)}`:st==='soon'?'Próximamente':'',d:txt.length>240?txt.slice(0,238)+'…':txt,kv,ev:mine})});
 // íconos reales: el hexágono muestra la imagen (no emoji)
 const od=draw;window.draw=function(){od();document.querySelectorAll('.hx .ic img').forEach(i=>i.parentElement.style.filter='none')};
 const oh=hover;window.hover=function(el,s,e){oh(el,s,e);const a=document.querySelector('#pop .art');if(a){const id=e?e[3]:s.bg,b=bgs.querySelector(`[data-bg="${id}"]`);if(b&&/url/.test(b.style.background)){a.style.background=b.style.background;a.querySelector('span').innerHTML=''}}};
 const cur=S.findIndex(s=>s.st==='cur');PAGE=Math.max(0,Math.floor(Math.max(0,cur)/3));draw()});
NXD.then(X=>{if(!X)return;window.NXADMX=()=>(X.W.D.tl||[]).map(t=>['📍 Editar '+(t.name||t.title||'pin'),'editt',{id:t.id}])});
