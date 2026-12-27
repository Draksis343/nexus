// Holocartas reales: las recompensas cifradas de tu cuenta (eventos y logros) se descifran aquí.
NXD.then(X=>{if(!X)return;const W=X.W,raw=X.me.raw;
 const IC={marco:'🖼️',fondo:'🌌',efecto:'✨',emblema:'🔰',color:'🎨',borde:'⭕',avatar:'👾',reliquias:'💎',titulo:'🏷️',trofeo:'🏆',insignia:'🎖️',lote:'🎁'},TN={booster:'Booster',objeto:'Objeto',marco:'Marco de perfil',fondo:'Fondo de tarjeta',efecto:'Efecto de perfil',emblema:'Emblema',color:'Color de nombre',borde:'Marco de perfil',avatar:'Pieza de avatar',reliquias:'Reliquias',titulo:'Título',trofeo:'Trofeo',insignia:'Insignia',lote:'Lote de 5 piezas'};
 const RMAP=r=>({'Común':'Común','Rara':'Rara','Épica':'Épica','Legendaria':'Nexus','Nexus':'Nexus','Reliquia':'Nexus','Anomalía':'Nexus','Mítica':'Nexus'}[r]||'Rara');
 let Q=[];try{Q=W.sealedOf(raw)}catch(e){}
 const DEMO=/[?&]demo=1/.test(location.search);
 if(DEMO){const pool=[...(X.D.events||[]).flatMap(e=>e.core||[]),...(X.D.achs||[]).filter(a=>a.rw).map(a=>({...a.rw,rar:a.rw.rar||a.rar})),...(((X.D.shop||{}).items)||[]).map(i=>i.rw).filter(Boolean)].filter(r=>r&&r.type);
  const sh=pool.sort(()=>Math.random()-.5).slice(0,5);Q=(sh.length?sh:[{type:'emblema',v:'🎁',name:'Emblema de prueba',rar:'Rara'}]).map((r,i)=>({...r,id:'demo-'+i}));
  document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:60;padding:8px 14px;background:#ffc266;color:#1a1306;font:800 11px Fira Sans,sans-serif;letter-spacing:.14em;text-transform:uppercase">Modo prueba · no gasta ni guarda nada · <a href="admin.html" style="color:#1a1306">volver al panel</a></div>')}
 let CURR=null;
 document.querySelectorAll('.pn').forEach(e=>{const h=e.querySelector('h3');if(!h)return;if(/Nombres que van|Cómo se abre/.test(h.textContent))e.style.display='none';});
 const cnt=()=>{N=Q.length;$('ncnt').textContent=N};cnt();
 // ?abrir=<id>: abrir esa holocarta en cuanto la pantalla esté lista (p. ej. al reclamar el regalo del adviento)
 {const m=location.search.match(/[?&]abrir=([^&]+)/);if(m&&!DEMO){const id=decodeURIComponent(m[1]),i=Q.findIndex(r=>r.id===id);if(i>0)Q.unshift(Q.splice(i,1)[0]);
  if(i>=0){let n=0;const tk=setInterval(()=>{const h=document.getElementById('hc');if(++n>60)return clearInterval(tk);if(h&&h.classList.contains('ready')&&!busy){clearInterval(tk);h.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));h.click()}},150)}
  try{history.replaceState(null,'',location.pathname)}catch(e){}}}
 // catálogo con lo que se puede ganar en los eventos
 const core=(X.D.events||[]).flatMap(e=>e.core||[]);core.forEach(c=>{const r=RMAP(c.rar);if(LOOT[r])LOOT[r].unshift([c.type==='emblema'&&c.v?c.v:IC[c.type]||'🎁',c.type==='reliquias'?(c.v||'')+' Reliquias':c.name,TN[c.type]||c.type])});
 const od=decrypt;
 document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#rr button')){e.stopPropagation();e.preventDefault();const b=t.closest('#rr button');PICK=b.dataset.r;gallery();return}
  if(t.closest('#hc')){e.stopPropagation();e.preventDefault();if(busy||!hc.classList.contains('ready'))return;
   if(!Q.length)return NXTOAST('No tienes holocartas por descifrar. Las ganas completando eventos y logros.');
   CURR=Q.shift();const rr=RMAP((()=>{try{return W.rwRar(CURR)}catch(x){return CURR.rar}})());
   const save=LOOT[rr];LOOT[rr]=[[CURR.type==='emblema'&&CURR.v?CURR.v:IC[CURR.type]||'🎁',CURR.type==='reliquias'?(CURR.v||'')+' Reliquias':CURR.name||TN[CURR.type],TN[CURR.type]||CURR.type]];
   PICKED=rr;od();LOOT[rr]=save;{const L=LOOTNOW[1],v=window.NXRW?NXRW(CURR):'';if(v)$('ff').innerHTML=card(rr,[L[0],L[1],L[2],v])}N=Q.length;$('ncnt').textContent=N;
   if(!DEMO)try{W.markSeen(raw,[CURR.id])}catch(x){}
   setTimeout(()=>{const eq=!DEMO&&['marco','fondo','efecto','emblema','color','borde','titulo','lote'].includes(CURR.type);$('req').style.display=eq?'':'none'},3200);return}
  if(t.closest('#req')){e.stopPropagation();e.preventDefault();if(!CURR)return;if(CURR.type==='lote')return NXAVED.open({sec:'cab'});if(CURR.type==='titulo')NXACT('ttlset',{n:CURR.name});else NXACT('equip',{t:CURR.type,id:CURR.id});$('req').textContent='✔ Equipado';return}
  if(t.closest('#ragain')){e.stopPropagation();e.preventDefault();fresh(true);try{SND.open()}catch(x){}if(!Q.length)NXTOAST('Ya descifraste todas tus holocartas.');return}
 },true);
});
// ===== sonido de holocarta: digital y glitcheado (se genera en el navegador) =====
NXD.then(X=>{if(!X)return;const T=(f,d)=>{try{return f()}catch(e){return d}};
 const on=()=>T(()=>X.W.FXON(),true)!==false,VOL=()=>{const v=T(()=>X.D.sfx2&&X.D.sfx2.vol,null);return(v==null||v===''?.8:+v)*.75};
 let C=null;const ctx=()=>{if(!C)C=new(window.AudioContext||window.webkitAudioContext)();if(C.state==='suspended')C.resume();return C};
 const out=()=>{const c=ctx(),g=c.createGain();g.gain.value=VOL();const comp=c.createDynamicsCompressor();g.connect(comp);comp.connect(c.destination);return g};
 // reduce los bits de la señal (sonido digital "roto")
 const crush=(c,bits)=>{const w=c.createWaveShaper(),n=4096,cu=new Float32Array(n),st=Math.pow(2,bits);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cu[i]=Math.round(x*st)/st}w.curve=cu;return w};
 const NB=c=>{if(NB.b&&NB.b.sampleRate===c.sampleRate)return NB.b;const b=c.createBuffer(1,c.sampleRate*.5,c.sampleRate),d=b.getChannelData(0);let h=0;for(let i=0;i<d.length;i++){if(i%6===0)h=Math.random()*2-1;d[i]=h}return NB.b=b};
 const burst=(dst,t,d,f,q,g)=>{const c=ctx(),s=c.createBufferSource(),bp=c.createBiquadFilter(),a=c.createGain();s.buffer=NB(c);bp.type='bandpass';bp.frequency.value=f;bp.Q.value=q||4;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.004);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(bp);bp.connect(a);a.connect(dst);s.start(t,Math.random()*.3);s.stop(t+d+.02)};
 const tone=(dst,t,d,f,type,g,f2)=>{const c=ctx(),o=c.createOscillator(),a=c.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.005);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(dst);o.start(t);o.stop(t+d+.02)};
 // 1) la carta se "corrompe" al empezar a descifrar
 const glitch=()=>{if(!on())return;const c=ctx(),o=out(),cr=crush(c,3);cr.connect(o);const t=c.currentTime+.01;
  tone(cr,t,.5,1400,'sawtooth',.18,70);
  for(let i=0;i<10;i++){const tt=t+Math.random()*.55;burst(o,tt,.02+Math.random()*.05,300+Math.random()*5000,3+Math.random()*8,.35)}
  for(let i=0;i<7;i++){const tt=t+.04+i*.07+Math.random()*.02;tone(cr,tt,.035,[220,1760,440,3520,330,2640,110][i],'square',.12)}};
 // 2) cada paso de la ruleta: un "bip" de datos que sube de tono
 let STEP=0;const blip=()=>{if(!on())return;const c=ctx(),o=out(),t=c.currentTime+.005,f=380*Math.pow(2,Math.min(STEP,24)/12);STEP++;
  tone(o,t,.045,f,'square',.09);tone(o,t+.012,.03,f*2.01,'square',.04);if(STEP%3===0)burst(o,t,.018,7000,2,.12)};
 // 3) revelación según la rareza: arpegio digital + destello
 const NOTES={'Común':[0,7,12],'Rara':[0,4,7,12],'Épica':[0,3,7,10,15],'Nexus':[0,4,7,11,14,19,24]};
 const rev=r=>{if(!on())return;const c=ctx(),o=out(),cr=crush(c,5),t=c.currentTime+.02,base=r==='Nexus'?261.6:r==='Épica'?293.7:r==='Rara'?329.6:349.2,N=NOTES[r]||NOTES.Rara;cr.connect(o);
  burst(o,t,.12,2500,1,.4);tone(cr,t,.25,90,'square',.2,45);
  N.forEach((s,i)=>{const tt=t+.06+i*.055;tone(cr,tt,.32,base*Math.pow(2,s/12),'square',.11);tone(o,tt,.36,base*2*Math.pow(2,s/12),'triangle',.07)});
  const end=t+.06+N.length*.055;const sh=c.createBufferSource(),hp=c.createBiquadFilter(),a=c.createGain();sh.buffer=NB(c);hp.type='highpass';hp.frequency.value=6000;a.gain.setValueAtTime(.0001,end);a.gain.exponentialRampToValueAtTime(r==='Nexus'?.25:.14,end+.05);a.gain.exponentialRampToValueAtTime(.001,end+(r==='Nexus'?1.4:.8));sh.loop=true;sh.connect(hp);hp.connect(a);a.connect(o);sh.start(end);sh.stop(end+1.5);
  if(r==='Nexus'||r==='Épica'){[0,4,7].forEach(s=>tone(o,end,1.2,base*Math.pow(2,s/12),'sawtooth',.05));tone(o,end,1,55,'sine',.3,40)}};
 // conectar con la animación
 const r0=window.roulette,v0=window.reveal;
 window.roulette=function(r){STEP=0;let S0;try{S0=SND.hover;SND.hover=blip}catch(e){}const x=r0(r);setTimeout(()=>{try{if(SND.hover===blip)SND.hover=S0}catch(e){}},6000);return x};
 window.reveal=function(){const r=(LOOTNOW||[])[0];let S0;try{S0=SND.open;SND.open=()=>{}}catch(e){}rev(r);const x=v0();setTimeout(()=>{try{SND.open=S0}catch(e){}},50);return x};
 // al tocar la carta para descifrar
 document.addEventListener('pointerdown',e=>{const h=document.getElementById('hc');if(e.target.closest('#hc')&&h&&h.classList.contains('ready')&&!busy&&(typeof N==='undefined'||N>0)){let S0;try{S0=SND.open;SND.open=()=>{};setTimeout(()=>{SND.open=S0},450)}catch(x){}glitch()}},true);
});
