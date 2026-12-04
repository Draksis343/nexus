// Videos con datos reales: canales = jugadores, videos de YouTube con su miniatura y reproductor.
NXD.then(X=>{if(!X)return;const D=X.D;
 const yt=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:''};
 const ps=[X.me,...X.players.filter(p=>p.id!==X.me.id)];
 CH.length=0;ps.forEach(p=>CH.push([p.name,p.color]));const ci=Object.fromEntries(ps.map((p,i)=>[p.id,i]));
 const kind=t=>/^Reto/i.test(t)?'Reto':/desaf/i.test(t)?'Desafío':/torneo/i.test(t)?'Torneo':/evento|winterfest/i.test(t)?'Evento':'Reto';
 const emo={Reto:'⚔️',Desafío:'💠',Torneo:'🏆',Evento:'🎉'};
 V=(D.videos||[]).slice().reverse().map((v,i)=>{const id=yt(v.url),k=v.tag&&v.tag!=='Otro'?v.tag:/^d:/.test(v.src||'')?'Reto':/^c:/.test(v.src||'')?'Desafío':/^t:/.test(v.src||'')?'Torneo':/^(a|e):/.test(v.src||'')?'Evento':kind(v.title||''),t=(v.title||'Video').replace(/^Reto:\s*/,'');
  return{id:i,t,g:t.split('·')[0].trim(),c:ci[v.p]??0,k,s:v.s||D.season,e:emo[k],avg:0,n:3,nr:1,at:v.at?new Date(+v.at).toLocaleDateString('es-MX',{day:'numeric',month:'short'}):'',du:'',my:0,yt:id,url:v.url,
   gr:id?`linear-gradient(180deg,transparent 50%,#0b0d10cc),url('https://i.ytimg.com/vi/${id}/hqdefault.jpg') center/cover,#11161a`:G(CH[ci[v.p]??0][1],'#5aa9ff')}});
 // temporadas reales en el filtro
 const SS=[...new Set(V.map(v=>v.s))];$('seas').innerHTML=`<option value="">Todas las temporadas</option>`+SS.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');F.s='';
 // sin valoraciones todavía: se muestra «Sin valoraciones» en vez de estrellas vacías
 const fix=()=>{document.querySelectorAll('.stars.ro').forEach(s=>{if(/^\s*★★★★★0\.0\(3\)\s*$/.test(s.textContent.replace(/\s/g,'')))s.innerHTML='<em style="color:var(--muted);font-style:normal;font-size:11px">☆ Sin valoraciones aún</em>'});const t=document.querySelector('.top3');if(t&&V.every(v=>v.nr))t.textContent='★ Más reciente';document.querySelectorAll('.th').forEach(e=>{if(e.closest('.vc'))e.firstChild&&e.firstChild.nodeType===3&&(e.firstChild.textContent='')});const a=document.querySelector('#hero .art');if(a)a.textContent=''};
 const od=draw;window.draw=function(){od();fix()};
 // reproductor real de YouTube
 const op=play;window.play=function(id){op(id);const v=V[id],s=document.querySelector('#pl2 .scr');if(s&&v.yt){s.style.background='#000';s.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0" style="width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`}fix();
  document.querySelectorAll('#rs i').forEach(s=>s.addEventListener('click',()=>{if(v.c===0)return;const k=+s.dataset.k;if(v.nr){v.nr=0;v.n=1;v.avg=k;op(id);window.play(id)}}))};
 document.head.insertAdjacentHTML('beforeend','<style>.vc .du:empty{display:none}.scr:has(iframe)::after,.scr:has(iframe)::before{display:none!important}</style>');
 $('cont').innerHTML=V.slice(0,2).map(v=>`<div class="cw" data-v="${v.id}"><div class="th" style="--g:${v.gr}"><i style="width:0%"></i></div><div><b>${esc(v.t)}</b><small>${esc(CH[v.c][0])}</small></div></div>`).join('');
 $('cont').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>play(+b.dataset.v));
 chans();draw();
 // avatares reales en los canales
 const oc=chans;window.chans=function(){oc();document.querySelectorAll('#chl .ch[data-c]').forEach(b=>{if(b.dataset.c==='')return;const p=ps[+b.dataset.c];if(p)NXAV(b.querySelector('.av'),p.svg)})};chans();
});
// al cerrar el reproductor se detiene el video; sin valoraciones ni «Sigue viendo» (aún no se guardan)
NXD.then(X=>{if(!X)return;const pl=$('pl2');if(pl)new MutationObserver(()=>{if(!pl.classList.contains('on')&&pl.querySelector('iframe'))pl.innerHTML=''}).observe(pl,{attributes:true,attributeFilter:['class']});
 document.head.insertAdjacentHTML('beforeend','<style>#pl2 .rate{display:none!important}</style>');
 const c=$('cont');if(c){const b=c.closest('.box');if(b)b.style.display='none'}});
