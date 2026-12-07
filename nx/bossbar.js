// NEXUS ARENA · Barra del jefe de la comunidad (estilo neón rojo con partículas y glitch)
// La usan el Command Center (inicio) y Desafíos. La imagen del jefe siempre se pinta en rojo, aunque se suba a color.
// NXBOSS.html(B,{big}) arma la barra; NXBOSS.mount(contenedor) arranca las chispas. En modo rendimiento hay menos chispas.
(()=>{if(window.NXBOSS)return;
 const css=`.nxbb{position:relative;display:grid;grid-template-columns:auto 1fr;gap:4px 16px;align-items:center;--hp:100%}
.nxbb .bi{position:relative;width:96px;height:96px;grid-row:1/3}
.nxbb .bi::before{content:'';position:absolute;inset:-18%;border-radius:50%;background:radial-gradient(circle,#ff1a1a55,#ff000018 45%,transparent 70%);animation:nxbbp 2.4s ease-in-out infinite}
.nxbb .bi .gl{position:absolute;inset:0;display:grid;place-items:center}
.nxbb .bi img,.nxbb .bi .em{width:100%;height:100%;object-fit:contain;display:grid;place-items:center;font-size:70px;line-height:1;
 filter:url(#nxred) drop-shadow(0 0 6px #ff1a1a) drop-shadow(0 0 18px #ff0000aa)}
.nxbb .bi .g1,.nxbb .bi .g2{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.85}
.nxbb .bi .g1{animation:nxbbg1 3.2s steps(1) infinite}.nxbb .bi .g2{animation:nxbbg2 3.2s steps(1) infinite}
.nxbb .bi .g1 img,.nxbb .bi .g1 .em{filter:url(#nxred2)}
.nxbb .bi .g2 img,.nxbb .bi .g2 .em{filter:url(#nxred3)}
@keyframes nxbbp{50%{transform:scale(1.12);opacity:.7}}
@keyframes nxbbg1{0%,86%,100%{clip-path:inset(0 0 100% 0);transform:none}87%{clip-path:inset(12% 0 62% 0);transform:translate(-6px,1px)}89%{clip-path:inset(55% 0 20% 0);transform:translate(5px,-1px)}91%{clip-path:inset(30% 0 48% 0);transform:translate(-3px,0)}93%{clip-path:inset(72% 0 5% 0);transform:translate(7px,2px)}95%{clip-path:inset(0 0 100% 0)}}
@keyframes nxbbg2{0%,87%,100%{clip-path:inset(0 0 100% 0);transform:none}88%{clip-path:inset(40% 0 35% 0);transform:translate(6px,0)}90%{clip-path:inset(8% 0 78% 0);transform:translate(-7px,1px)}92%{clip-path:inset(62% 0 12% 0);transform:translate(4px,-2px)}94%{clip-path:inset(20% 0 66% 0);transform:translate(-5px,0)}96%{clip-path:inset(0 0 100% 0)}}
.nxbb .bi .gl.sh{animation:nxbbsh 3.2s steps(1) infinite}@keyframes nxbbsh{0%,86%,96%,100%{transform:none}87%{transform:translate(3px,0) skewX(-6deg)}90%{transform:translate(-3px,1px)}93%{transform:translate(2px,-1px) skewX(4deg)}}
.nxbb .bn{align-self:end;font:400 22px 'Space Mono',monospace;letter-spacing:.02em;color:#fff;text-shadow:0 0 8px #ff3030,0 0 20px #ff000099;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxbb .bar{position:relative;height:16px;align-self:start}
.nxbb .tr{position:absolute;inset:3px 0;border-radius:8px;background:#2a0606;box-shadow:inset 0 0 8px #000,0 0 0 1px #ff1a1a33}
.nxbb .lag{position:absolute;left:0;top:3px;bottom:3px;width:var(--hp);border-radius:8px;background:#ff9a9a55;transition:width 1.6s .4s ease}
.nxbb .fill{position:absolute;left:0;top:0;bottom:0;width:var(--hp);border-radius:9px;transition:width .6s cubic-bezier(.2,.9,.3,1);
 background:linear-gradient(180deg,#ff6a6a 0%,#fff 38%,#fff 52%,#ff3b3b 72%,#b30000 100%);box-shadow:0 0 6px #ff3030,0 0 16px #ff0000,0 0 34px #ff000099,0 0 60px #ff000055;animation:nxbbf 2.8s ease-in-out infinite}
.nxbb .fill::after{content:'';position:absolute;right:-4px;top:50%;width:14px;height:14px;transform:translateY(-50%);border-radius:50%;background:#fff;box-shadow:0 0 10px #fff,0 0 22px #ff3030,0 0 40px #ff0000}
@keyframes nxbbf{50%{filter:brightness(1.18)}55%{filter:brightness(.92)}58%{filter:brightness(1.1)}}
.nxbb canvas{position:absolute;left:-30px;right:-60px;top:-60px;bottom:-40px;width:calc(100% + 90px);height:calc(100% + 100px);pointer-events:none}
.nxbb .hpn{font:400 20px 'Space Mono',monospace;color:#fff;text-shadow:0 0 8px #ff3030;margin-top:2px}
.nxbb .hpn small{font:700 10px 'Fira Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ff9a9a;margin-left:10px;text-shadow:none}
.nxbb.dead .fill{width:0!important}.nxbb.dead .bi img,.nxbb.dead .bi .em{filter:url(#nxred) brightness(.4)}.nxbb.dead .bi::before{animation:none;opacity:.25}
.nxbb.dead .bn::after{content:' · DERROTADO';color:#7fe0a0;text-shadow:0 0 8px #4fd6b8}
.nxbb.hit .bi .gl{animation:nxbbhit .4s}@keyframes nxbbhit{25%{transform:translate(-5px,0) scale(1.06);filter:brightness(2)}60%{transform:translate(4px,0)}}
.nxbb.sm{gap:2px 12px}.nxbb.sm .bi{width:70px;height:70px}.nxbb.sm .bi .em{font-size:50px}.nxbb.sm .bn{font-size:15px;white-space:normal;line-height:1.15}.nxbb.sm .hpn{font-size:15px}.nxbb.sm .bar{height:13px}
html.nxperf .nxbb .g1,html.nxperf .nxbb .g2{display:none}html.nxperf .nxbb .fill{box-shadow:0 0 6px #ff3030,0 0 16px #ff0000}
@media(max-width:900px){.nxbb .bi{width:72px;height:72px}.nxbb .bi .em{font-size:52px}.nxbb .bn{font-size:17px}.nxbb .hpn{font-size:16px}}`;
 const put=()=>{if(document.getElementById('nxbbcss'))return;const s=document.createElement('style');s.id='nxbbcss';s.textContent=css;(document.head||document.documentElement).appendChild(s);
  // filtros que pasan cualquier imagen a rojo según su brillo (blanco → rojo intenso, negro → negro)
  const M=(r,g,b)=>`${r*.3} ${r*.59} ${r*.11} 0 0  ${g*.3} ${g*.59} ${g*.11} 0 0  ${b*.3} ${b*.59} ${b*.11} 0 0  0 0 0 1 0`;
  const add=()=>{if(document.getElementById('nxredf'))return;document.body.insertAdjacentHTML('beforeend',`<svg id="nxredf" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="nxred" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${M(1.7,.22,.16)}"/></filter><filter id="nxred2" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${M(1.9,.75,.2)}"/></filter><filter id="nxred3" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${M(1.3,.05,.45)}"/></filter></svg>`)};
  if(document.body)add();else addEventListener('DOMContentLoaded',add)};
 const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const pic=B=>B.img?`<img src="${E(B.img)}" alt="">`:`<span class="em">${E(B.ic||'👹')}</span>`;
 function html(B,o={}){put();const pct=Math.max(0,Math.min(100,(B.hp-B.dmg)/B.hp*100));
  return`<div class="nxbb${B.dead?' dead':''}${o.sm?' sm':''}" style="--hp:${pct.toFixed(2)}%" data-hp="${pct.toFixed(2)}"><div class="bi"><div class="gl sh">${pic(B)}</div><div class="gl g1">${pic(B)}</div><div class="gl g2">${pic(B)}</div></div>
   <div class="bn">"${E(B.name)}"</div><div><div class="bar"><div class="tr"></div><div class="lag"></div><div class="fill"></div><canvas></canvas></div><div class="hpn">${Math.max(0,B.hp-B.dmg)}/${B.hp}${o.note?`<small>${E(o.note)}</small>`:''}</div></div></div>`}
 // chispas que salen de la barra
 function mount(root){(root||document).querySelectorAll('.nxbb').forEach(el=>{if(el._nx)return;el._nx=1;const cv=el.querySelector('canvas');if(!cv)return;const x=cv.getContext('2d'),P=[];let W=0,H=0,run=true;
  const perf=()=>!!(window.NXPERF&&NXPERF.on()),rs=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,perf()?1:1.5);W=cv.width=Math.max(1,r.width*d);H=cv.height=Math.max(1,r.height*d);x.setTransform(d,0,0,d,0,0)};rs();addEventListener('resize',rs);
  const io=window.IntersectionObserver?new IntersectionObserver(e=>{run=e[0].isIntersecting}):null;if(io)io.observe(el);
  const tick=()=>{if(!el.isConnected)return;requestAnimationFrame(tick);if(!run||document.hidden)return;const r=cv.getBoundingClientRect(),bw=r.width-90,hp=parseFloat(el.dataset.hp)||0,dead=el.classList.contains('dead'),ox=30,oy=60+8;
   const n=dead?0:perf()?.25:1;if(Math.random()<n){const along=Math.random()<.45;P.push({x:ox+(along?Math.random()*bw*hp/100:bw*hp/100),y:oy+(Math.random()*8-4),vx:along?(Math.random()-.5)*.6:Math.random()*1.6+.2,vy:-(Math.random()*1.4+.3),l:1,s:Math.random()*1.8+.6})}
   x.clearRect(0,0,r.width,r.height);for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.012;p.l-=.016;if(p.l<=0){P.splice(i,1);continue}x.beginPath();x.arc(p.x,p.y,p.s*p.l,0,7);x.fillStyle=`rgba(255,${Math.round(90+120*p.l)},${Math.round(80*p.l)},${p.l})`;x.shadowBlur=8;x.shadowColor='#ff2020';x.fill()}};
  requestAnimationFrame(tick)})}
 // cambia la vida con animación de golpe
 function set(el,B){if(!el)return;const pct=Math.max(0,Math.min(100,(B.hp-B.dmg)/B.hp*100)),old=parseFloat(el.dataset.hp)||100;el.dataset.hp=pct.toFixed(2);el.style.setProperty('--hp',pct.toFixed(2)+'%');el.classList.toggle('dead',!!B.dead);const n=el.querySelector('.hpn');if(n&&n.firstChild)n.firstChild.textContent=Math.max(0,B.hp-B.dmg)+'/'+B.hp;if(pct<old){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}}
 window.NXBOSS={html,mount,set}})();
