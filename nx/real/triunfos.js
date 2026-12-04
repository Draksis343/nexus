// Triunfos: todavía no tienen sistema propio en el sitio; se muestran como vista previa.
NXD.then(X=>{if(!X)return;const m=document.querySelector('main')||document.body,b=document.createElement('div');
 b.style.cssText="position:relative;z-index:5;margin:0 auto 14px;max-width:920px;padding:10px 14px;border:1px dashed #ffc26699;background:#ffc2660f;color:#eef0ec;font:600 12px/1.45 'Fira Sans',sans-serif;text-align:center";
 b.innerHTML='🛡️ <b style="color:#ffc266">Próximamente</b> · Así se verán los Triunfos. El progreso que ves es de ejemplo hasta que se activen.';
 const t=document.querySelector('.tpan');if(t)t.prepend(b);else m.prepend(b)});
