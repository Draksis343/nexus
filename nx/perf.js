// NEXUS ARENA · Modo rendimiento
// En celulares (o equipos con poca memoria) se activa solo: quita desenfoques, partículas pesadas y animaciones de fondo.
// Se puede forzar desde el engrane ⚙ → «Modo rendimiento» (Automático / Activado / Desactivado). Se guarda en este navegador.
// Además, en cualquier modo, las animaciones se pausan cuando la pestaña no está a la vista.
(()=>{if(window.NXPERF)return;
 {const st=document.createElement('style');st.textContent='@media (max-width:820px){html,body{overflow-x:clip}}';(document.head||document.documentElement).appendChild(st)}
 const get=()=>{try{return localStorage.getItem('nx_perf')||'auto'}catch(e){return'auto'}};
 const auto=()=>{try{const touch=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<900,low=(navigator.deviceMemory||8)<=3;return touch||low}catch(e){return false}};
 const on=()=>{const v=get();return v==='1'||(v==='auto'&&auto())};
 const css=`html.nxperf *,html.nxperf *::before,html.nxperf *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html.nxperf .fog,html.nxperf .scan,html.nxperf .flash,html.nxperf .sweep,html.nxperf .rays,html.nxperf canvas#fx{display:none!important}
html.nxperf .scene,html.nxperf .scene *,html.nxperf .nxs,html.nxperf .nxs *,html.nxperf .core *,html.nxperf .glow{animation:none!important;transition:none!important}
html.nxperf .scene{transform:none!important}
html.nxperf .vig{background:radial-gradient(ellipse at 55% 45%,transparent 55%,#000000a0 100%)!important}
html.nxhid *,html.nxhid *::before,html.nxhid *::after{animation-play-state:paused!important}`;
 const apply=()=>{const r=document.documentElement;if(!r)return;r.classList.toggle('nxperf',on());if(!document.getElementById('nxperfcss')){const s=document.createElement('style');s.id='nxperfcss';s.textContent=css;(document.head||r).appendChild(s)}};
 window.NXPERF={on,mode:get,set(v){try{localStorage.setItem('nx_perf',v)}catch(e){}apply();
  // avisa a los demás marcos (el evento storage no llega al que hizo el cambio)
  const tell=w=>{try{if(w&&w!==window&&w.NXPERF)w.NXPERF.apply()}catch(e){}};try{tell(top);document.querySelectorAll('iframe').forEach(f=>tell(f.contentWindow));tell(parent);if(top.document)top.document.querySelectorAll('iframe').forEach(f=>tell(f.contentWindow))}catch(e){}},apply,label(){const v=get();return v==='1'?'Activado':v==='0'?'Desactivado':'Automático ('+(auto()?'activo':'apagado')+')'}};
 apply();addEventListener('storage',e=>{if(e.key==='nx_perf')apply()});
 document.addEventListener('visibilitychange',()=>{document.documentElement.classList.toggle('nxhid',document.hidden)});
})();
