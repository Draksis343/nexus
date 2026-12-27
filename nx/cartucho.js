// NEXUS ARENA · Cartuchos (NXCART): cada juego de RetroAchievements dibujado como cartucho, con su carátula en la etiqueta.
// Lo usan Expedientes y la Biblioteca de Desafíos. Las imágenes las junta el servidor (función portadas-ra):
// carátula para los juegos de la liga e icono para el resto del catálogo. Si no hay imagen, queda la inicial del juego.
(()=>{
 const E=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])),T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const SRC=n=>'https://media.retroachievements.org/Images/'+n+'.png';let I={},P={},listo=null;
 // etiqueta: carátula → pantalla del juego → icono
 const img=id=>{const p=P[id];if(p){if(p[0])return[SRC(p[0]),'cj'];if(p[1]||p[2])return[SRC(p[1]||p[2]),'pt']}return I[id]?[SRC(I[id]),'ic']:null};
 const pinta=()=>document.querySelectorAll('.crt [data-ci]').forEach(e=>{const x=img(e.dataset.ci);if(!x)return;e.removeAttribute('data-ci');const m=new Image();m.alt='';m.loading='lazy';m.decoding='async';m.className=x[1];m.onload=()=>e.classList.add('si');m.onerror=()=>m.remove();m.src=x[0];e.prepend(m)});
 const carga=X=>listo=listo||(async()=>{const u=T(()=>X.W.win.NXG('FBU()'),'')||'';if(!/\/functions\/v1\/api$/.test(u))return;try{const j=await(await fetch(u.replace(/api$/,'portadas-ra'))).json();if(j.ok){I=j.i;P=j.p;pinta()}}catch(e){}})();
 const con=s=>String(s||'RetroAchievements').replace('SNES/Super Famicom','SNES').replace('NES/Famicom','NES').replace('Genesis/Mega Drive','Mega Drive').replace('PlayStation Portable','PSP').replace('PC Engine/TurboGrafx-16','PC Engine');
 // o: {id,t,cn,k:color,attr:'data-…',sobre:html encima de la etiqueta,pie:html}
 const html=o=>{const t=String(o.t||'Juego').replace(/^(~[^~]+~\s*)+/,'');return`<button class="crt${o.cls?' '+o.cls:''}" ${o.attr||''} style="--gc:${o.k}"><span class="cg"><i></i><small>${E(con(o.cn))}</small><i></i></span><span class="ce"><span class="cm" data-ci="${+o.id||0}"><u>${E((t.match(/[\p{L}\p{N}]/u)||['?'])[0].toUpperCase())}</u></span>${o.sobre||''}<b title="${E(o.t)}">${E(o.t)}</b></span><span class="cx">${o.pie||''}</span></button>`};
 document.head.insertAdjacentHTML('beforeend',`<style>
 .crt{--fm:polygon(9px 0,calc(100% - 15px) 0,100% 15px,100% calc(100% - 17px),86% calc(100% - 17px),86% 100%,14% 100%,14% calc(100% - 17px),0 calc(100% - 17px),0 9px);position:relative;display:flex;flex-direction:column;width:100%;min-width:0;padding:0 11px 28px;border:0;background:color-mix(in srgb,var(--gc) 55%,#8a959c);color:#eef0ec;font:inherit;text-align:left;cursor:pointer;clip-path:var(--fm);transition:transform .2s}
 .crt::before{content:'';position:absolute;inset:1.5px;clip-path:var(--fm);background:repeating-linear-gradient(90deg,#ffffff08 0 2px,transparent 2px 7px),linear-gradient(165deg,color-mix(in srgb,var(--gc) 78%,#0b0d10),color-mix(in srgb,var(--gc) 14%,#0b0d10) 88%)}
 .crt::after{content:'';position:absolute;left:17%;right:17%;bottom:2px;height:14px;background:repeating-linear-gradient(90deg,#d9a441 0 5px,#0b0d10 5px 9px)}
 .crt>*{position:relative}.crt:hover{transform:translateY(-6px)}.crt:hover{background:#ffc266}.crt:focus-visible{outline:0;background:#73dbe4}
 .crt .cg{display:flex;align-items:center;gap:8px;height:31px;flex:none}.crt .cg i{flex:1;min-width:8px;height:13px;background:repeating-linear-gradient(0deg,#0b0d1099 0 2px,#ffffff24 2px 3px,transparent 3px 5px)}.crt .cg small{font:700 11.5px/1 'Fira Sans',sans-serif;letter-spacing:.01em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .crt .ce{display:block;padding-bottom:8px;background:#0b0d10;box-shadow:0 0 0 2px #0b0d10}.crt .cm{position:relative;display:grid;place-items:center;aspect-ratio:1/.88;overflow:hidden;background:repeating-linear-gradient(-45deg,#ffffff0d 0 5px,transparent 5px 11px),color-mix(in srgb,var(--gc) 32%,#0b0d10)}
 .crt .cm u{font:700 54px 'Space Mono',monospace;letter-spacing:-.08em;text-decoration:none;color:color-mix(in srgb,var(--gc) 60%,#eef0ec);opacity:.55}.crt .cm.si u{display:none}.crt .cm img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}.crt .cm img.pt{object-position:center;image-rendering:pixelated}.crt .cm img.ic{inset:0;margin:auto;width:62%;height:auto;aspect-ratio:1;object-fit:contain;image-rendering:pixelated;box-shadow:0 0 0 3px #0b0d10}
 .crt .ce>b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;height:2.3em;margin:8px 9px 0;font:700 14.5px/1.15 'Space Mono',monospace;letter-spacing:-.05em;overflow-wrap:anywhere}
 .crt .cx{display:block;flex:1;padding:10px 1px 0;font:500 12px/1.35 'Fira Sans',sans-serif;color:#d3d7d8}.crt .ca{position:relative;display:flex;align-items:center;gap:8px;font:700 12px 'Space Mono',monospace;color:#eef0ec}.crt .ca>i{flex:1;height:5px;background:#0b0d10aa}.crt .ca>i>u{display:block;height:100%;background:#ffc266}
 .crt .cj2{position:absolute;right:5px;top:5px;z-index:2;padding:3px 7px;background:#4fd6b8;color:#0b0d10;font:700 11px 'Fira Sans',sans-serif}.crt .cj2.y{background:#ffc266}
 .crt .cp4{position:absolute;right:6px;bottom:calc(2.3em + 23px);z-index:2;display:flex;gap:3px;font-size:14.5px}.crt .cp4 img{width:24px;height:24px;image-rendering:pixelated;background:#14191d;outline:1px solid #0b0d10}
 .crt .cl{display:flex;justify-content:space-between;gap:6px;margin-top:5px}.crt .cl em{font-style:normal;font-weight:700;color:#ffc266}.crt .cw{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}.crt .cw s{text-decoration:none;padding:2px 6px;background:#0b0d1099;font:600 11px/1.3 'Fira Sans',sans-serif;color:#d3d7d8}.crt .cw s.me{color:#73dbe4}
 .crt.fijo{cursor:default}.crt.fijo:hover{transform:none;background:color-mix(in srgb,var(--gc) 55%,#8a959c)}
 @media(prefers-reduced-motion:reduce){.crt{transition:none}}
 </style>`);
 window.NXCART={carga,html,pinta};
})();
