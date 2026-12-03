// Torneos: el sitio todavía no tiene torneos creados, así que se quedan los de ejemplo con una leyenda discreta abajo.
NXD.then(X=>{if(!X)return;const D=X.D,L=(D.trn&&D.trn.L)||[],on=!!(D.trn&&D.trn.on);
 const n=document.createElement('div');n.id='trnnote';
 n.style.cssText="position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:30;max-width:min(560px,70vw);text-align:center;font:600 11px/1.4 'Fira Sans',sans-serif;letter-spacing:.04em;color:#a3adb5;pointer-events:none;text-shadow:0 2px 8px #000";
 n.innerHTML=`ℹ️ El sitio real tiene ${L.length} ${L.length===1?'torneo':'torneos'} y la sección está ${on?'visible':'oculta'}. Los torneos que ves son de <b style="color:#ffc266">ejemplo</b> para probar el diseño.`;
 if(innerWidth<=900){n.style.cssText+=';position:static;transform:none;margin:18px auto 0;max-width:none';(document.querySelector('main')||document.body).appendChild(n)}else document.body.appendChild(n);
});
