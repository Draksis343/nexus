// Holocartas reales: las recompensas cifradas de tu cuenta (eventos y logros) se descifran aquí.
NXD.then(X=>{if(!X)return;const W=X.W,raw=X.me.raw;
 const IC={marco:'🖼️',fondo:'🌌',efecto:'✨',emblema:'🔰',color:'🎨',borde:'⭕',avatar:'🤖',reliquias:'💎',titulo:'🏷️',trofeo:'🏆',insignia:'🎖️'},TN={marco:'Marco de perfil',fondo:'Fondo de tarjeta',efecto:'Efecto de perfil',emblema:'Emblema',color:'Color de nombre',borde:'Margen de foto',avatar:'Pieza de robot',reliquias:'Reliquias',titulo:'Título',trofeo:'Trofeo',insignia:'Insignia'};
 const RMAP=r=>({'Común':'Común','Rara':'Rara','Épica':'Épica','Legendaria':'Nexus','Nexus':'Nexus','Reliquia':'Nexus','Anomalía':'Nexus','Mítica':'Nexus'}[r]||'Rara');
 let Q=[];try{Q=W.sealedOf(raw)}catch(e){}
 let CURR=null;
 document.querySelectorAll('.pn').forEach(e=>{const h=e.querySelector('h3');if(!h)return;if(/Nombres que van|Cómo se abre/.test(h.textContent))e.style.display='none';if(/toca una/.test(h.textContent))h.textContent='Las 4 rarezas'});
 const cnt=()=>{N=Q.length;$('ncnt').textContent='◆ '+N};cnt();
 // catálogo con lo que se puede ganar en los eventos
 const core=(X.D.events||[]).flatMap(e=>e.core||[]);core.forEach(c=>{const r=RMAP(c.rar);if(LOOT[r])LOOT[r].unshift([c.type==='emblema'&&c.v?c.v:IC[c.type]||'🎁',c.type==='reliquias'?(c.v||'')+' Reliquias':c.name,TN[c.type]||c.type])});
 const od=decrypt;
 document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#rr button')){e.stopPropagation();e.preventDefault();const b=t.closest('#rr button');PICK=b.dataset.r;gallery();return}
  if(t.closest('#hc')){e.stopPropagation();e.preventDefault();if(busy||!hc.classList.contains('ready'))return;
   if(!Q.length)return NXTOAST('No tienes holocartas por descifrar. Las ganas completando eventos y logros.');
   CURR=Q.shift();const rr=RMAP((()=>{try{return W.rwRar(CURR)}catch(x){return CURR.rar}})());
   const save=LOOT[rr];LOOT[rr]=[[CURR.type==='emblema'&&CURR.v?CURR.v:IC[CURR.type]||'🎁',CURR.type==='reliquias'?(CURR.v||'')+' Reliquias':CURR.name||TN[CURR.type],TN[CURR.type]||CURR.type]];
   PICKED=rr;od();LOOT[rr]=save;N=Q.length;$('ncnt').textContent='◆ '+N;
   try{W.markSeen(raw,[CURR.id])}catch(x){}
   setTimeout(()=>{const eq=['marco','fondo','efecto','emblema','color','borde','titulo'].includes(CURR.type);$('req').style.display=eq?'':'none'},3200);return}
  if(t.closest('#req')){e.stopPropagation();e.preventDefault();if(!CURR)return;if(CURR.type==='titulo')NXACT('ttlset',{n:CURR.name});else NXACT('equip',{t:CURR.type,id:CURR.id});$('req').textContent='✔ Equipado';return}
  if(t.closest('#ragain')){e.stopPropagation();e.preventDefault();fresh(true);try{SND.open()}catch(x){}if(!Q.length)NXTOAST('Ya descifraste todas tus holocartas.');return}
 },true);
});
