// Panel de admin con el estado REAL del sitio (solo lectura: nada de lo que cambies aquí se publica).
NXD.then(X=>{if(!X)return;const D=X.D,now=Date.now();
 TOG.retoson=!D.retosOff;TOG.trnon=!!(D.trn&&D.trn.on);TOG.shopon=!!(D.shop&&D.shop.on);TOG.musicaon=!!(D.music&&D.music.src);TOG.misiones=false;
 TOG.evento=(D.events||[]).some(e=>+e.start<=now&&(!+e.end||+e.end>now));
 const duels=D.duels||[],porCal=duels.filter(d=>{try{return/calificar|evidencia/i.test(X.W.dst(d))}catch(e){return false}}).length;
 TODO[1][3]=porCal;TODO[1][5]=porCal?'Ronda '+((D.rounds||{}).cur||'—'):'Nada pendiente';
 [0,2,3].forEach(i=>{TODO[i][3]='?';TODO[i][5]='Se ve al entrar con tu sesión de admin'});
 cnt.retos=porCal;cnt.buzon=0;cnt.jugadores=0;
 // valores actuales en las filas
 const set=(id,v)=>{if(BY[id])BY[id].v=v};
 set('ajtemp',X.season.name);set('ronda',(D.rounds&&+D.rounds.total)?`Ronda ${D.rounds.cur} de ${D.rounds.total}`:'Sin rondas');set('editj',D.players.length+' jugadores');
 set('listad',(D.challenges||[]).filter(c=>c.status!=='Finalizado').length+' activos');set('noticias',(D.news||[]).length+' publicadas');set('encuestas',(D.polls||[]).filter(p=>!p.closed).length+' activas');
 set('videos',(D.videos||[]).length+' videos');set('arts',((D.shop||{}).items||[]).length+' artículos');set('pase',((D.pass||{}).levels||'—')+' niveles');set('tiempo',(D.tl||[]).length+' pines');
 set('nucleo',(D.events||[]).reduce((s,e)=>s+(e.core||[]).length,0)+' premios');set('registro',(D.log||[]).length+' cambios');
 const of=main;window.main=function(){of();const sea=document.querySelector('.ad-sea .ad-pn');if(sea){sea.querySelector('.big').textContent=X.season.name;const kv=sea.querySelectorAll('.kv b');if(kv[0])kv[0].textContent=(X.season.left??'—')+' días';if(kv[1])kv[1].textContent=(D.rounds&&+D.rounds.total)?`${D.rounds.cur} / ${D.rounds.total}`:'—';if(kv[2])kv[2].textContent=D.players.length;
  const tot=(X.season.end-X.season.start)||1,p=Math.min(100,Math.max(0,(now-X.season.start)/tot*100));const b=sea.querySelector('.ad-bar i');if(b)b.style.width=p+'%'}
  if(CUR==='inicio'&&!document.querySelector('.nxro'))$('main').insertAdjacentHTML('afterbegin','<div class="nxro" style="margin:0 0 14px;padding:10px 14px;border:1px dashed #73dbe466;background:#73dbe40d;color:#cfd6da;font-size:13px">👁 Mostrando el estado <b>real</b> del sitio. Es una prueba: los interruptores y botones funcionan, pero nada se publica.</div>')};
 rail();main()});
