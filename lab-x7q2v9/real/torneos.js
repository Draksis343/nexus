// Torneos: el sitio todavía no tiene torneos creados, así que se quedan los de ejemplo con un aviso.
NXD.then(X=>{if(!X)return;const D=X.D,L=(D.trn&&D.trn.L)||[],on=!!(D.trn&&D.trn.on);
 const m=document.querySelector('.mainz')||document.querySelector('main');if(!m)return;
 m.insertAdjacentHTML('afterbegin',`<div style="margin:0 0 14px;padding:12px 14px;border:1px dashed #ffc26688;background:#ffc2660d;color:#cfd6da;font-size:13px">ℹ️ En el sitio real hay <b>${L.length}</b> ${L.length===1?'torneo':'torneos'} y la sección está <b>${on?'visible':'oculta'}</b> para los jugadores. Los torneos de abajo son de <b>ejemplo</b> para probar el diseño (llaves, equipos, marcador y premios).</div>`);
});
