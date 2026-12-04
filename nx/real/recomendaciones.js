// Recomendaciones reales: llegan al buzón del admin (el buzón completo se administra en el sitio clásico).
NXD.then(X=>{if(!X)return;const W=X.W;
 const vm=document.querySelector('.vmode');if(vm)vm.style.display='none';
 ON=!!(X.D.fb&&X.D.fb.url);
 // tus envíos se recuerdan en este dispositivo
 try{MINE=JSON.parse(localStorage.getItem('nx_mine_recs')||'[]')}catch(e){MINE=[]}mine();
 window.send=async function(){const t=$('ti').value.trim(),m=$('tm').value.trim();if(!t||!m){$('msg').textContent=!t?'Ponle un título a tu mensaje.':'Escribe tu mensaje.';(!t?$('ti'):$('tm')).focus();return}
  if(!ON){$('msg').textContent='El buzón está cerrado por ahora.';return}
  if(Date.now()-(+localStorage.getItem('nx_lastrec')||0)<20000){$('msg').textContent='Espera unos segundos antes de enviar otro mensaje.';return}
  $('msg').textContent='';$('tx').classList.add('on');$('txc').classList.remove('ok');$('txb').style.width='0';requestAnimationFrame(()=>requestAnimationFrame(()=>$('txb').style.width='100%'));SND.open();
  let r={st:'fail'};try{r=await W.fbPost({action:'add',etiqueta:SEL.k,titulo:t,mensaje:m,nombre:ANON?'':(X.U.nombre||X.U.mostrar||X.me.name)})}catch(e){}
  if(r.st==='fail'){$('tx').classList.remove('on');$('msg').textContent='No se pudo enviar. '+(r.msg||'Intenta de nuevo.');return}
  localStorage.setItem('nx_lastrec',Date.now());
  setTimeout(()=>{$('txc').classList.add('ok');SND.open();MINE.unshift({k:SEL.k,t,at:Date.now()});try{localStorage.setItem('nx_mine_recs',JSON.stringify(MINE.slice(0,20)))}catch(e){}form();mine()},900)};
 $('go').onclick=send;
 const fo=window.form;window.form=function(){fo.apply(this,arguments);const g=$('go');if(g)g.onclick=send};
});
