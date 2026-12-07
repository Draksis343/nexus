// NEXUS ARENA · Sección: catálogo de artículos (Forja de artículos) y piezas propias del robot
// D.arts = [{id,type,v,c,img,name,desc,rar,bm,bh,dest:'tienda'|'recompensa'|''}]: cada cosmético vive en UN solo lugar.
// Si alguien intenta poner en la tienda un artículo de recompensas (o al revés), el cambio se deshace con un aviso.
// D.rparts = piezas del robot hechas en la forja (capas de figuras o imágenes); D.rbfree = piezas navideñas que se liberaron para todos.
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
const ARTT=['marco','color','fondo','efecto','emblema','avatar','titulo','booster','objeto','descarga','trofeo','tarjeta','borde'];
function artK(r){if(!r||!ARTT.includes(r.type))return'';const t=r.type,n=String(r.name||'').trim().toLowerCase();
 if(['marco','efecto','avatar','borde'].includes(t))return t+'|'+r.v;if(t==='color')return t+'|'+String(r.v||'').toLowerCase()+'|'+(r.c||'');
 if(t==='emblema')return t+'|'+(r.img||r.v||'');if(t==='titulo')return t+'|'+n;if(t==='booster')return t+'|'+r.v+'|'+(r.bm||'')+'|'+(r.bh||'')+'|'+n;
 return t+'|'+(r.img||'')+'|'+n+'|'+(r.v==null?'':r.v)}
// dónde se usa cada recompensa: tienda o recompensas (pase, logros, núcleo de eventos, adviento)
function artUses(DD){DD=DD||D;const L=[],add=(r,where,lbl,ref)=>{if(r&&ARTT.includes(r.type))L.push({r,where,lbl,ref})};
 (((DD.shop||{}).items)||[]).forEach(i=>add(i.rw,'tienda','Tienda · '+(+i.price||0)+' 💎',{k:'shop',id:i.id}));
 (((DD.pass||{}).rewards)||[]).forEach(r=>add(r,'recompensa','Pase · nivel '+r.lv,{k:'pass',id:r.id}));
 (DD.achs||[]).forEach(a=>{if(a.rw)add(a.rw,'recompensa','Logro «'+(a.name||'')+'»',{k:'ach',id:a.id})});
 (((DD.trn||{}).L)||[]).forEach(t=>{if(t.rwc)add(t.rwc,'recompensa','Torneo «'+(t.title||'')+'» · campeón',{k:'trc',id:t.id});if(t.rwp)add(t.rwp,'recompensa','Torneo «'+(t.title||'')+'» · participación',{k:'trp',id:t.id})});
 (DD.events||[]).forEach(e=>{(e.core||[]).forEach(r=>add(r,'recompensa','Evento «'+(e.title||'')+'» · Núcleo',{k:'core',ev:e.id,id:r.id}));const R=(e.adv||{}).rw||{};Object.keys(R).forEach(d=>add(R[d],'recompensa','Evento «'+(e.title||'')+'» · Adviento día '+d,{k:'adv',ev:e.id,d}))});
 return L}
function artOf(r,DD){DD=DD||D;const A=DD.arts||[];if(!r)return null;return(r.aid&&A.find(a=>a.id===r.aid))||A.find(a=>artK(a)===artK(r))||null}
function artBad(DD){DD=DD||D;if(!(DD.arts||[]).length)return[];return artUses(DD).filter(u=>{const a=artOf(u.r,DD);return a&&a.dest&&a.dest!==u.where}).map(u=>({...u,a:artOf(u.r,DD)}))}
// candado: si un cambio pone un artículo en el lugar equivocado, se deshace
{const t0=touch;touch=function(){if(window.__artok){window.__artok=0;return t0.apply(this,arguments)}try{if(pre!==null&&(D.arts||[]).length){const b1=artBad(D),b0=artBad(JSON.parse(pre));if(b1.length>b0.length){const k0=new Set(b0.map(x=>x.lbl+'|'+x.a.id)),x=b1.find(z=>!k0.has(z.lbl+'|'+z.a.id))||b1[0];
  D=JSON.parse(pre);pre=null;pend=null;toast(`⛔ «${x.a.name||'Ese artículo'}» es de ${x.a.dest==='tienda'?'la Tienda':'Recompensas'}: no se puede poner en ${x.where==='tienda'?'la tienda':'recompensas'}. Cámbialo en la Forja de artículos.`);try{closeM()}catch(e){}render();return}}}catch(e){}return t0.apply(this,arguments)}}
// ---- piezas del robot ----
const RPSH={circ:['Círculo','M50 4a46 46 0 1 0 0.1 0Z'],anillo:['Anillo','M50 4a46 46 0 1 0 0.1 0ZM50 22a28 28 0 1 1-0.1 0Z'],cuadro:['Cuadrado','M6 6H94V94H6Z'],redondo:['Redondeado','M24 6H76Q94 6 94 24V76Q94 94 76 94H24Q6 94 6 76V24Q6 6 24 6Z'],
 triang:['Triángulo','M50 6L96 90H4Z'],rombo:['Rombo','M50 4L94 50L50 96L6 50Z'],hex:['Hexágono','M50 4L90 27V73L50 96L10 73V27Z'],estrella:['Estrella','M50 6 62 37 95 38 69 58 78 91 50 72 22 91 31 58 5 38 38 37Z'],
 corazon:['Corazón','M50 90C20 68 6 52 6 34 6 19 17 9 31 9c9 0 15 5 19 12 4-7 10-12 19-12 14 0 25 10 25 25 0 18-14 34-44 56Z'],luna:['Media luna','M62 6A46 46 0 1 0 94 70A36 36 0 1 1 62 6Z'],
 rayo:['Rayo','M60 2 16 58h28l-8 40 48-58H56Z'],cruz:['Cruz','M38 6H62V38H94V62H62V94H38V62H6V38H38Z'],flecha:['Flecha','M50 4L92 50H66V96H34V50H8Z'],gota:['Gota','M50 4C66 30 84 48 84 66A34 34 0 0 1 16 66C16 48 34 30 50 4Z'],
 llama:['Llama','M52 4c8 20 32 30 30 58-2 20-16 34-32 34S18 84 18 64c0-16 12-24 14-38 8 10 8 18 12 22 4-12 10-26 8-44Z'],hoja:['Hoja','M50 4c22 18 30 38 22 58-4 10-12 18-22 22-10-4-18-12-22-22C20 42 28 22 50 4Z'],
 ala:['Ala','M96 30C70 30 40 40 6 80C30 74 44 70 56 70C48 76 42 82 38 90C58 80 76 68 96 54Z'],cuerno:['Cuerno','M20 96C20 60 40 24 86 4C66 30 58 56 52 96Z'],nube:['Nube','M26 78A18 18 0 0 1 24 42A24 24 0 0 1 70 34A20 20 0 0 1 78 78Z'],
 corona:['Corona','M10 74 16 26l19 24L50 18l15 32 19-24 6 48ZM12 80h76v12H12Z'],calavera:['Calavera','M50 8C25 8 11 26 11 47c0 14 7 23 17 27v16h44V74c10-4 17-13 17-27C89 26 75 8 50 8ZM24 50a10 10 0 1 0 20 0a10 10 0 1 0-20 0ZM56 50a10 10 0 1 0 20 0a10 10 0 1 0-20 0Z'],
 escudo:['Escudo','M50 4l38 13-2 35c-2 23-17 37-36 45C31 89 16 75 14 52L12 17Z'],ojo:['Ojo','M4 50C16 28 32 18 50 18s34 10 46 32C84 72 68 82 50 82S16 72 4 50ZM36 50a14 14 0 1 0 28 0a14 14 0 1 0-28 0Z'],
 engrane:['Engrane','M44 4h12l3 12 9 4 11-6 8 8-6 11 4 9 12 3v12l-12 3-4 9 6 11-8 8-11-6-9 4-3 12H44l-3-12-9-4-11 6-8-8 6-11-4-9-12-3V44l12-3 4-9-6-11 8-8 11 6 9-4ZM50 34a16 16 0 1 0 0.1 0Z'],
 linea:['Línea','M50 6V94',1],arco:['Arco','M10 70C10 30 90 30 90 70',1],zigzag:['Zigzag','M6 70L26 30L46 70L66 30L86 70',1],espiral:['Espiral','M50 50C54 46 58 52 54 56C48 62 40 54 44 46C50 34 64 38 66 50C68 66 50 74 38 66C22 56 28 30 48 26',1],copo:['Copo','M50 8v84M14 29l72 42M86 29 14 71',1]};
const RPCOL=[['light','Luces del robot'],['base','Carcasa'],['dark','Carcasa oscura'],['shirt','Camisa'],['jacket','Chaqueta'],['bg','Color del fondo']];
const rpC=(c,k)=>({base:k.B,light:k.L,dark:k.Bd,shirt:k.SH,jacket:k.J,bg:k.G}[c]||(/^#[0-9a-f]{6}$/i.test(c||'')?c:'#ffffff'));
function rpDraw(p,k){return(p.L||[]).map(l=>{const s=+l.s||1,tr=`translate(${+l.x||200} ${+l.y||200}) rotate(${+l.r||0}) scale(${(l.fx?-1:1)*s*(+l.sx||1)} ${s*(+l.sy||1)})`;let inner;
 if(l.img)inner=`<image href="${esc(l.img)}" x="-50" y="-50" width="100" height="100" preserveAspectRatio="xMidYMid meet"/>`;
 else{const q=RPSH[l.sh]||RPSH.circ;inner=q[2]?`<path d="${q[1]}" transform="translate(-50 -50)" fill="none" stroke="${rpC(l.c,k)}" stroke-width="${+l.w||8}" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="${q[1]}" transform="translate(-50 -50)" fill="${rpC(l.c,k)}" fill-rule="evenodd"/>`}
 const g=`<g transform="${tr}" opacity="${l.o==null?1:+l.o}">${inner}</g>`;return l.gl&&k.glow?k.glow(g):g}).join('')}
const RBX0={},RBN0={},RBXM0=RB.XMAS.slice();Object.keys(RB.CAT).forEach(c=>{RBN0[c]=RB.CAT[c].length;RB.CAT[c].forEach((it,i)=>{RBX0[c+':'+i]=!!it[2]})});
let RBXSIG='';
function rbxSync(force){const parts=D.rparts||[],sig=JSON.stringify([parts,D.rbfree||[],(D.arts||[]).filter(a=>a.type==='avatar').map(a=>[a.v,a.dest])]);if(!force&&sig===RBXSIG)return;RBXSIG=sig;
 Object.keys(RBN0).forEach(c=>{RB.CAT[c].length=RBN0[c]});
 parts.forEach(p=>{const L=RB.CAT[p.cat];if(!L)return;const top=p.cat==='top';L.push([p.name||'Pieza',p.del?(top?()=>({}):()=>''):top?(k=>({f:rpDraw(p,k)})):(k=>rpDraw(p,k)),false])});
 const free=new Set(D.rbfree||[]),art=new Set((D.arts||[]).filter(a=>a.type==='avatar'&&a.dest).map(a=>String(a.v))),cnt={};
 const IX=new Map();parts.forEach(p=>{if(!RB.CAT[p.cat])return;cnt[p.cat]=(cnt[p.cat]||0)+1;IX.set(p.cat+':'+(RBN0[p.cat]+cnt[p.cat]-1),p)});
 Object.keys(RB.CAT).forEach(c=>RB.CAT[c].forEach((it,i)=>{const id=c+':'+i,cp=IX.get(id);it[2]=art.has(id)||(!!RBX0[id]&&!free.has(id))||!!(cp&&cp.del)}));
 RB.XMAS.length=0;Object.keys(RB.CAT).forEach(c=>RB.CAT[c].forEach((it,i)=>{if(it[2]&&!(IX.get(c+':'+i)||{}).del)RB.XMAS.push([c+':'+i,RB.CATN[c]+' · '+it[0]])}));
 RB.setLite(RB.LITE)}
// índice de una pieza propia dentro de su categoría (para guardar como 'cat:i')
function rpIndex(id){const P=(D.rparts||[]).find(x=>x.id===id);if(!P||!RB.CAT[P.cat])return-1;let n=0;for(const x of D.rparts){if(x.cat===P.cat){if(x.id===id)return RBN0[P.cat]+n;n++}}return-1}
// render se define después (arranque.js): se envuelve cuando ya cargó todo
addEventListener('DOMContentLoaded',()=>{const r0=render;render=function(){try{rbxSync()}catch(e){}return r0.apply(this,arguments)}});
