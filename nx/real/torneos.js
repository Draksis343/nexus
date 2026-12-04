// Torneos reales. Los detalles (llaves, marcador, OBS) siguen en la vista clásica mientras se termina de pasar al diseño nuevo.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,L=(D.trn&&D.trn.L)||[],me=X.me;
 const adm=document.querySelector('.tb.adm');if(adm)adm.style.display='none';
 const ST={'Inscripción':['INSCRIPCIONES','#4fd6b8','#06231d','ins'],'En curso':['EN CURSO','#d6453b','#fff','act'],'Finalizado':['FINALIZADO','#a3adb5','#111','fin']};
 const KC=['#ff5a4d','#ffc266','#4fd6b8','#5aa9ff','#b57bff'];
 T.length=0;L.forEach((t,i)=>{const s=ST[t.status]||ST['En curso'];let ins=0;try{ins=W.partIds({id:'t:'+t.id}).length}catch(e){}try{ins=(W.PARTS||[]).filter(x=>String(x.c)==='t:'+t.id).length}catch(e){}
  let champ='';try{const R=t.R||[],f=R[R.length-1];if(t.status==='Finalizado'&&f&&f[0]&&f[0].w){const w=f[0].w;champ=(X.byId[w]||{}).name||w}}catch(e){}
  T.push({id:t.id,f:s[3],em:'🏆',t:t.title||'Torneo',g:t.game||'',fmt:t.team?'Por equipos':'Individual',mode:t.mode==='vivo'||/vivo/i.test(t.mode||'')?'En vivo':'Por rondas',st:[s[0],s[1],s[2]],k:KC[i%KC.length],ins,cap:+t.cap||Math.max(ins,8),g2:t.img?`linear-gradient(180deg,#0b0d1033,#0b0d10ee),url('${X.url(t.img)}') center/cover`:`linear-gradient(135deg,${KC[i%KC.length]}44,#11161a)`,champ,real:0,fee:0,_r:t})});
 document.querySelectorAll('.tb[data-f]').forEach(b=>{const c=b.querySelector('.c'),n=T.filter(t=>t.f===b.dataset.f).length;if(c)c.textContent=n||'';if(c&&!n)c.remove()});
 const cur=['act','ins','fin'].find(f=>T.some(t=>t.f===f))||'act';F=cur;document.querySelectorAll('.tb[data-f]').forEach(x=>x.classList.toggle('on',x.dataset.f===cur));
 window.open=function(id){location.href='clasico/#torneos'};
 document.querySelectorAll('.rcol .nextm,.rcol .obsb').forEach(e=>(e.closest('.box')||e).style.display='none');
 draw();
 if(!L.length)$('posters').innerHTML='<p style="color:var(--muted);padding:20px;border:1px dashed #ffffff1a;text-align:center">Todavía no hay torneos. Cuando el admin abra uno, aquí podrás inscribirte.</p>';
});
NXD.then(X=>{if(!X)return;window.NXADMX=()=>(((X.W.D.trn||{}).L)||[]).flatMap(t=>[['✏️ '+t.title,'tedit',{id:t.id}],['👥 Inscritos · '+t.title,'tplayers',{id:t.id}],['🧩 Armar llaves · '+t.title,'tbuild',{id:t.id}]])});
