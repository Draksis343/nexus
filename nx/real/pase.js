// Pase de temporada con datos reales: recompensas, tu XP, lo que ya reclamaste, misiones y XP por actividad.
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,P=W.PS?W.PS():D.pass;if(!P||!(P.rewards||[]).length)return;
 const N=Math.max(1,+P.levels||10),per=Math.max(1,+P.per||150),k=PER/per;
 const RT={reliquias:'Reliquia',titulo:'Título'},GT={emblema:'insignia',titulo:'titulo',insignia:'insignia',trofeo:'insignia'};
 const byLv={};(P.rewards||[]).forEach(r=>{const lv=W.rlv?W.rlv(r):+r.lv;(byLv[lv]=byLv[lv]||[]).push(r)});
 const tro=(byLv[N]||[]).filter(r=>r.img&&/^img\/forja\//.test(r.img)).pop()||(byLv[N]||[]).find(r=>r.type==='trofeo');
 LV.length=0;for(let lv=1;lv<=N;lv++){const L=(byLv[lv]||[]).filter(r=>!(lv===N&&r===tro));const r=lv===N&&tro?tro:L[0];
  if(!r){LV.push({t:'insignia',n:'—',r:'Común',d:'Sin recompensa en este nivel.',ids:[]});continue}
  const extra=lv===N&&tro?L:L.slice(1);
  LV.push({t:GT[r.type]||(G[r.type]?r.type:'insignia'),n:r.type==='reliquias'?(r.v||'')+' Reliquias':r.name,_tro:r.type==='trofeo',r:RC[NXRWR(r.rar)]?NXRWR(r.rar):'Rara',d:(r.desc||'')+(extra.length?` + ${extra.map(e=>e.name).join(', ')}`:''),fin:lv===N?1:0,ids:[r,...extra].map(x=>x.id),_rw:r})}
 let q={xp:0,lv:0};try{q=W.passXP(X.me.raw)}catch(e){}
 XP=Math.round(q.xp*k);REL=X.me.bal;$('reln').textContent=REL;
 CL=new Set();LV.forEach((x,i)=>{if(x.ids.length&&x.ids.every(id=>{try{return W.passHas(X.me.id,id)}catch(e){return false}}))CL.add(i)});
 // textos de la cabecera
 const sm=document.querySelector('.ttl small');if(sm)sm.textContent=(P.name||X.season.name)+' · '+(P.status==='Activo'?'Gratis para todos':P.status||'');
 const e=X.season.end;if(e){$('left').textContent=Math.max(0,Math.ceil((e-Date.now())/864e5))+' días'}
 // misiones reales
 const ms=(P.missions||[]).map(m=>{let v=0;try{v=W.misDone(m,X.me.raw)?Math.max(1,+m.n||1):(W.misAuto(m)?W.misCount(m,X.me.raw):0)}catch(e){}return[m.t,m.desc||'',+m.xp||0,v,Math.max(1,+m.n||1)]});
 $('ms').innerHTML=ms.map(([t,d,x,v,n])=>`<div class="ps-m${v>=n?' ok':''}"><b>${esc(t)}</b><em>+${x} XP</em><p>${esc(d)}</p><div class="pb"><i style="width:${Math.min(100,v/n*100)}%"></i></div><div class="n"><span>${v>=n?'✔ Completada':Math.min(v,n)+' / '+n}</span></div></div>`).join('')||'<p style="color:var(--muted)">Sin misiones por ahora.</p>';
 $('msum').textContent=ms.filter(m=>m[3]>=m[4]).length+' / '+ms.length;
 const XL={participacion:'Participar en un desafío',bronce:'Núcleo de bronce',plata:'Núcleo de plata',oro:'Núcleo de oro',platino:'Núcleo de platino',reto:'Cumplir un reto',logro:'Obtener un logro'};
 $('xpl').innerHTML=Object.entries(P.xp||{}).filter(([k])=>XL[k]).map(([kk,v])=>`<div><span>${XL[kk]}</span><b>+${v} XP</b></div>`).join('');
 // si el pase usa otra XP por nivel, se muestran los números reales
 const od=draw;window.draw=function(){od();$('xpt').textContent=`${q.xp.toLocaleString('es-MX')} / ${(N*per).toLocaleString('es-MX')} XP`;const L=Math.min(N,Math.floor(q.xp/per));$('nxt').textContent=L>=N?'¡Pase completo!':`${q.xp%per} / ${per} XP para el nivel ${L+1}`;
  document.querySelectorAll('.ps-t .ps-ft .lk').forEach((el,i)=>{const n=+el.closest('.ps-t').dataset.i+1;el.innerHTML=`<i>🔒</i>${(n*per).toLocaleString('es-MX')} XP`})};
 draw();setTimeout(()=>{const c=document.querySelector('.ps-t.cur');if(c)$('scr').scrollLeft=Math.max(0,c.offsetLeft-$('scr').clientWidth/2+c.offsetWidth/2);bar()},60);
 // reclamar de verdad (la lógica original guarda en tu cuenta y muestra la apertura)
 window.claim=function(ix){const ids=[];ix.forEach(i=>(LV[i].ids||[]).forEach(id=>{try{if(!W.passHas(X.me.id,id))ids.push(id)}catch(e){ids.push(id)}}));if(!ids.length)return;NXCALL('passClaimDo',ids)};
 // vista real de cada recompensa (la misma que usa el sitio)
 const st=document.createElement('style');st.textContent='.ps-gl .nxcos,.pv .nxcos{width:100%;height:100%}.ps-gl .nxcos>*{transform:scale(1.5)}.pv .nxcos>*{transform:scale(2.2)}.nxrq{font:700 54px "Space Mono",monospace;color:#73dbe4;display:grid;place-items:center;gap:4px}.nxrq small{font-size:11px;letter-spacing:.14em;color:#a3adb5}.nxtt{font:800 12px "Fira Sans",sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border:1px solid currentColor;color:#ffc266;text-align:center}';document.head.appendChild(st);
 const real=r=>NXRW(r);
 const fimg=r=>r&&r.img&&/^img\/([\w\-]+\/)?[\w.\-]+$/.test(r.img)?`<img src="${esc(r.img)}" alt="" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 8px 20px #000a)">`:'';
 const paint=()=>{document.querySelectorAll('.ps-t[data-i]').forEach(t=>{const x=LV[+t.dataset.i],h=x&&real(x._rw),g=t.querySelector('.ps-gl');if(h&&g)g.innerHTML=h;const rr=t.querySelector('.ps-rr');if(rr&&rr.textContent==='Reliquia')rr.textContent='Nexus'});const f=LV[LV.length-1],tr=document.querySelector('#fin .tro');if(f&&tr&&f._rw){const h=fimg(f._rw);if(h)tr.innerHTML=h}};
 const d2=window.draw;window.draw=function(){d2();paint()};
 const v2=window.view;window.view=function(i){v2(i);const x=LV[i],h=x&&(x.fin?fimg(x._rw):real(x._rw)),pv=document.querySelector('#ov .pv');if(h&&pv)pv.innerHTML='<div class="ps-burst"></div>'+h};
 draw();
 document.querySelectorAll('.ps-tabs .tb').forEach(b=>{if(b.dataset.t==='mis'||/^\s*Misiones\s*$/i.test(b.textContent))b.style.display='none'});
});
NXD.then(X=>{if(!X)return;window.NXADMX=()=>{if(SEL==null||!LV[SEL])return[];return(LV[SEL].ids||[]).map(id=>['✏️ Recompensa del nivel '+(SEL+1),'passrw',{id}])}});
