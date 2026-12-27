// NEXUS ARENA · avatares de píxeles dentro del motor. (Los robots y las fotos de perfil ya no se usan; el dibujo vive en nx/avatar-piezas.js y nx/nx-pixel.js.)
const RB=(()=>{let L=typeof matchMedia!=='undefined'&&(matchMedia('(pointer:coarse)').matches||matchMedia('(max-width:820px)').matches);try{const v=localStorage.getItem('nx_lite');if(v==='1')L=true;else if(v==='0')L=false}catch(e){}
 return{get LITE(){return L},setLite(v){L=!!v},svg:a=>typeof NXPX!=='undefined'?NXPX.html('avatar',a&&a.pid):''}})();
// lo que se puede dar como recompensa
const AVPR=()=>typeof NXAV2!=='undefined'?NXAV2.premios():[['','—']];
// solo lo que de verdad desbloqueó (también el admin: para ver todo está «Todas las piezas» en el panel)
const avOwn=p=>new Set(rwOwned(p).filter(r=>(r.type==='avatar'||r.type==='lote')&&!isSealed(p,r)).flatMap(r=>r.type==='lote'?((typeof NXAV2!=='undefined'&&NXAV2.LOTES[r.v])||[]).map(k=>'px:'+k):[String(r.v)]));
// qué trae puesto cada quien (los premios solo si de verdad los tiene); sin configurar sale el personaje blanco
const PXC=new Map();
window.NXPXF=id=>{const v=(EQ[id]||{}).av;if(!v||typeof NXAV2==='undefined')return null;const k=id+'|'+(typeof v==='string'?v:JSON.stringify(v));if(PXC.has(k))return PXC.get(k);let r=null;
 try{const s=(typeof v==='string'?JSON.parse(v):v).px;if(s){const p=D.players.find(x=>x.id===id),pr=[s.h,s.b,s.f].some(q=>q&&Object.hasOwn(NXAV2.PIEZAS,q)&&NXAV2.PIEZAS[q].pr);r=NXAV2.limpia(s,pr&&p?avOwn(p):null)}}catch(x){}PXC.set(k,r);return r};
const avSt=p=>({pid:p&&p.id});
const av=(p,c='')=>`<div class="avatar rbav ${c}${frm(p)}"><span class="rbcl">${RB.svg(avSt(p))}</span></div>`;

// ---- acciones de esta sección ----
Object.assign(act,{
 rbedit(e){try{closeM()}catch(x){}if(parent!==window&&parent.NXAVOPEN)return parent.NXAVOPEN(e&&e.pv?{todo:1}:undefined);toast('Tu avatar se edita en el sitio nuevo.')}
});
