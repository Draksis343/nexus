// NEXUS ARENA · Prototipo del rediseño
// Puente con los datos REALES del sitio, en modo SOLO LECTURA.
// Carga motor.html (la lógica original del sitio sin dibujar nada) en un iframe oculto
// y expone NXD: una promesa que entrega un objeto con los datos ya calculados.
// Si algo falla (o el archivo se abre sin servidor), las pantallas usan sus datos de ejemplo.
(function(){
 const PALS=['#73dbe4','#ffc266','#3ddc84','#5aa9ff','#ff7772','#ff8a3d','#ff6bc6','#b57bff','#4fd6b8','#d9b95b'];
 const RARC={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Legendaria':'#d9b95b','Nexus':'#d9b95b','Reliquia':'#b5564e','Atemporal':'#4fd6b8','Mítica':'#ff6b4a'};
 const strip=h=>{const d=document.createElement('div');d.innerHTML=String(h||'').replace(/<(br|\/p|\/li|\/div|\/h\d)[^>]*>/gi,' $&');return(d.textContent||'').replace(/\s+/g,' ').trim()};
 const url=u=>!u?'':/^(data:|https?:|blob:)/.test(u)?u:'../'+String(u).replace(/^\.?\//,'');
 const wait=new Promise(res=>{
  if(location.protocol==='file:')return res(null);
  const f=document.createElement('iframe');f.src='motor.html';f.title='datos';f.setAttribute('aria-hidden','true');f.tabIndex=-1;
  f.style.cssText='position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none';
  const to=setTimeout(()=>res(null),15000);
  f.onload=()=>{const W=f.contentWindow;let n=0;const t=setInterval(()=>{if(W.NXREADY){clearInterval(t);W.NXREADY.then(()=>{clearTimeout(to);const G=new Proxy({},{get:(_,k)=>typeof k==='string'?W.NXG(k):undefined});const DD=G.D;res(DD&&DD.players?G:null)},()=>res(null))}else if(++n>100){clearInterval(t);res(null)}},50)};
  (document.body||document.documentElement).appendChild(f)});
 window.NXD=wait.then(W=>{if(!W)return null;try{return build(W)}catch(e){console.warn('NXD',e);return null}});
 function build(W){const D=W.D,now=Date.now();
  const R=(()=>{try{return W.ranking()}catch(e){return D.players.map(p=>({p,s:W.stats(p),g:0}))}})();
  const players=R.map((x,i)=>{const p=x.p,s=x.s;let svg='',col=PALS[i%PALS.length];
   try{svg=W.RB.svg(W.avSt(p),{thumb:true});const m=svg.match(/data-c="(#[0-9a-fA-F]{3,8})"/);if(m)col=m[1]}catch(e){}
   const photo=p.img&&/^data:image\//.test(p.img)?p.img:'';
   let bal=0;try{bal=W.rqBal(p)}catch(e){bal=+s.rp||0}
   return{id:p.id,name:p.name,bal,pos:i+1,title:p.title&&p.title.name||'',titleRar:p.title&&p.title.rar||'',titleCol:RARC[p.title&&p.title.rar]||'#a3adb5',
    rank:s.rank||'Recluta',pl:+s.pl||0,plAll:+s.plAll||0,xp:+s.xp||0,medals:+s.medals||0,ach:+x.g||0,rp:+s.rp||0,lvl:+s.lvl||0,prest:+s.prest||0,
    streak:+s.streak||0,next:s.next,from:s.from,max:s.max,n:s.n||{},sync:+(s.sync&&s.sync.length||s.sync)||0,paused:!!p.paused,color:col,svg,photo,raw:p,s}});
  const byId=Object.fromEntries(players.map(p=>[p.id,p]));
  const pname=id=>(byId[id]||{}).name||'—';
  const left=D.sEnd?Math.max(0,Math.ceil((D.sEnd-now)/864e5)):null;
  const season={name:D.season||'',start:D.sStart,end:D.sEnd,left,logo:url(D.slogo),slogan:D.slogan||'',rounds:D.rounds||{total:0,cur:0}};
  return{W,D,players,byId,pname,season,url,strip,RARC,me:byId[(D.players.find(p=>p.name==='Draksis')||{}).id]||players[0]}}
 // coloca el avatar real dentro de un rombo/círculo del prototipo
 window.NXAV=(el,svg,shape)=>{if(!el||!svg)return;const cp=shape==='circ'?'circle(48% at 50% 50%)':shape==='sq'?'none':'polygon(50% 4%,96% 50%,50% 96%,4% 50%)';el.querySelectorAll('.nxav').forEach(x=>x.remove());const sp=document.createElement('span');sp.className='nxav';sp.style.cssText=`position:absolute;inset:${shape==='sq'?0:'7%'};clip-path:${cp};display:block;z-index:1;pointer-events:none`;sp.innerHTML=svg;const v=sp.querySelector('svg');if(v){v.style.cssText='width:100%;height:100%;display:block'}el.appendChild(sp);el.querySelectorAll(':scope>span:not(.nxav)').forEach(x=>x.style.visibility='hidden')};
 // tarjeta del jugador en el header de todas las pantallas (se usa a Draksis como «tú» en el prototipo)
 window.NXD.then(X=>{if(!X||!X.me)return;document.querySelectorAll('.top .chip').forEach(c=>{const b=c.querySelector('b'),sm=c.querySelector('small'),av=c.querySelector('.av');if(b)b.innerHTML=`${X.W.esc?X.W.esc(X.me.name):X.me.name} <i>#${X.me.pos}</i>`;if(sm&&sm.querySelector('[id]')){const r=sm.querySelector('#reln');if(r)r.textContent=X.me.bal;if(sm.firstChild&&sm.firstChild.nodeType===3)sm.firstChild.textContent=X.me.rank+' · '}else if(sm&&!/Admin/i.test(sm.textContent))sm.innerHTML=`${X.me.rank} · <em>💎 ${X.me.bal}</em>`;else if(sm)sm.innerHTML=`Admin · <em>💎 ${X.me.bal}</em>`;if(av&&X.me.svg){av.style.position='relative';av.style.overflow='hidden';av.style.color='transparent';NXAV(av,X.me.svg,'sq')}})});
 window.NXD.then(X=>{if(!X||!X.me)return;let fb='';try{const u=X.W.pfondo(X.me.raw);if(u)fb=X.url(u)}catch(e){}
  document.querySelectorAll('.top .chip').forEach(c=>{if(fb)c.style.background=`linear-gradient(90deg,#0b0d10e6,#0b0d1077),url('${fb}') center/cover`;c.style.cursor='pointer';c.title='Ir a mi perfil';c.onclick=()=>location.href='players.html?p=me'})});
 // etiqueta que indica de dónde salen los datos
 const tag=document.createElement('div');tag.id='nxdb';
 tag.style.cssText="position:fixed;left:150px;bottom:20px;z-index:99980;font:800 10px 'Fira Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:6px 10px;background:#0b0d10ee;border:1px solid #343c43;color:#a3adb5;pointer-events:none";
 tag.textContent='● Cargando datos…';
 addEventListener('DOMContentLoaded',()=>document.body.appendChild(tag));
 window.NXD.then(X=>{const nr=window.NXNOREAL;tag.textContent=nr&&X?'● Función nueva · datos de ejemplo':X?'● Datos reales · solo lectura':'● Datos de ejemplo';tag.style.color=X&&!nr?'#4fd6b8':'#a3adb5';tag.style.borderColor=X&&!nr?'#4fd6b866':'#343c43';if(innerWidth<=900){tag.style.bottom='100px';tag.style.left='140px';tag.style.transition='opacity .6s';setTimeout(()=>tag.style.opacity='0',6000)}});
})();
