// NEXUS ARENA · Sección: boosters y racha diaria
// Booster = recompensa de tipo 'booster' (pase, eventos, logros, tienda). Campos: v = clase, bm = multiplicador, bh = horas, img = imagen propia.
// El jugador lo activa desde su perfil; la activación se guarda como reclamo del pase con id 'bst:<clave>' (no hace falta cambiar el Apps Script).
// El Protector de racha no se activa: se gasta solo el día que fallas la racha diaria.
// Racha diaria: días (hora de Ciudad de México) con al menos un logro (Biblioteca de RetroAchievements o logros del sitio).
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
const BKT={pl:['Multiplicador de PL','⚡','Durante el tiempo activo, todo el PL que ganes se multiplica.'],escudo:['Escudo anti-penalización','🛡️','Mientras está activo, no te pueden quitar PL por penalizaciones.'],congelar:['Protector de racha','🧊','Si un día no consigues ningún logro, salva tu racha diaria. Se usa solo.'],tope:['Biblioteca sin tope','📚','Mientras está activo, tus logros de la Biblioteca no cuentan para el tope semanal de PL.']};
const BKD={pl:24,escudo:72,congelar:0,tope:48};
PT.booster=['Booster','⚡','#ffc266','Ventaja que el jugador activa desde su perfil (multiplicador de PL, escudo, protector de racha…)'];
if(!RWT.includes('booster'))RWT.push('booster');
// ---- formularios de recompensas ----
function BKF(){return[['vbk','Clase de booster','select',Object.entries(BKT).map(([k,v])=>[k,v[1]+' '+v[0]])],['vbm','Multiplicador (solo para «Multiplicador de PL»)','select',[['2','×2'],['3','×3']]],['vbh','Duración en horas desde que el jugador lo activa (no aplica al Protector de racha)','number',{min:1}]]}
function BKS(sh,t){['vbk','vbm','vbh'].forEach(n=>sh(n,t==='booster'))}
function BKP(n,o){if(!n||n.type!=='booster')return;n.v=BKT[o.vbk]?o.vbk:'pl';n.bm=n.v==='pl'?Math.min(5,Math.max(2,+o.vbm||2)):0;n.bh=n.v==='congelar'?0:Math.max(1,Math.round(+o.vbh||BKD[n.v]||24))}
function BKV(r){const b=r&&r.type==='booster';return{vbk:b&&BKT[r.v]?r.v:'pl',vbm:String(b&&r.bm||2),vbh:b&&r.bh||24}}
// ---- inventario de boosters de un jugador ----
const bstHash=s=>{let h=5381;for(const c of String(s))h=((h*33)^c.charCodeAt(0))>>>0;return h.toString(36)};
// bstList usa rwOwned, que a su vez puede pedir stats() (trofeos de temporada, eventos) → evitar recursión y repetir cálculos
let BSTB=0;const BSTC={};
function bstList(p){if(!p||BSTB)return[];const K=[typeof PASSC!=='undefined'?PASSC.length:0,((D.pass||{}).rewards||[]).length,D.grants.length,(D.events||[]).length,(((D.shop||{}).items)||[]).length,typeof LIBR!=='undefined'?LIBR.length:0,Math.floor(Date.now()/60000)].join('|');const c=BSTC[p.id];if(c&&c.K===K)return c.L.map(x=>({...x}));BSTB++;try{const L=bstList0(p);BSTC[p.id]={K,L};return L.map(x=>({...x}))}finally{BSTB--}}
function bstList0(p){let L=[];try{L=rwOwned(p).filter(r=>r&&r.type==='booster'&&!(typeof isSealed==='function'&&isSealed(p,r)))}catch(e){}const seen={};
 return L.map(r=>{const base=String(r.id||r.name||'b'),n=seen[base]=(seen[base]||0)+1,key=bstHash(base+'#'+n),c=(typeof PASSC!=='undefined'?PASSC:[]).find(x=>x.p===p.id&&x.r==='bst:'+key),k=BKT[r.v]?r.v:'pl',h=+r.bh||BKD[k]||24,act=c?(+c.at||0):0;
  return{...r,key,k,m:k==='pl'?Math.max(2,+r.bm||2):1,h,act,end:act?act+h*36e5:0,got:+r.at||0}})}
function bstState(b,now=Date.now()){if(b.k==='congelar')return b.used?'usado':'listo';if(!b.act)return'disponible';return now<b.end?'activo':'usado'}
function bstOn(pid,k,t=Date.now()){const p=D.players.find(x=>x.id===pid);if(!p)return false;return bstList(p).some(b=>b.k===k&&b.act&&t>=b.act&&t<b.end)}
// ---- racha diaria ----
const dayN=t=>advNum(advYmd(t));
function dStreak(p){const K=p.id+'|'+D.season+'|'+(typeof LIBR!=='undefined'?LIBR.length:0)+'|'+D.grants.length+'|'+(typeof PASSC!=='undefined'?PASSC.length:0)+'|'+dayN(Date.now());dStreak.c=dStreak.c||{};if(dStreak.c[p.id]&&dStreak.c[p.id].K===K)return dStreak.c[p.id];
 const S=new Set();try{(typeof LIBR!=='undefined'?LIBR:[]).forEach(r=>{if(r[0]===p.id&&+r[3])S.add(dayN(+r[3]*1000))})}catch(e){}
 try{[...D.grants,...raGrants()].forEach(g=>{if(g.p===p.id&&+g.at)S.add(dayN(+g.at))})}catch(e){}
 const T=dayN(Date.now()),fr=bstList(p).filter(b=>b.k==='congelar').sort((a,b)=>a.got-b.got),out={K,cur:0,best:0,frozen:[],ms:[],free:0,today:S.has(T)};
 if(S.size){let run=0,d=Math.min(...S);const MS=[[7,10],[14,15],[30,30]];
  for(;d<=T;d++){if(S.has(d)){run++;const m=MS.find(x=>x[0]===run)||(run>30&&run%30===0?[run,30]:null);if(m)out.ms.push({day:d,n:m[0],pl:m[1]})}
   else if(d===T){}else if(run>0){const f=fr.find(b=>!b.used&&dayN(b.got||0)<=d);if(f){f.used=d;out.frozen.push(d)}else run=0}
   out.best=Math.max(out.best,run)}
  out.cur=run}
 out.free=fr.filter(b=>!b.used).length;out.fr=fr;dStreak.c[p.id]=out;return out}
// ---- efectos en el PL ----
{const st0=stats;stats=function(p){const s=st0(p);try{
 const L=bstList(p).filter(b=>b.k==='pl'&&b.act);
 if(L.length){const cur=x=>(x.s||D.season)===D.season,E=[];
  [...D.results,...duelRes(),...raRes()].forEach(x=>{if(x.p!==p.id||!MED[x.m]||!cur(x))return;E.push([+x.at||0,mset(x).reduce((q,k)=>q+MED[k].pl,0)+nxb(x)])});
  [...allCg(),...evFeed(),...(typeof tFeed==='function'?tFeed():[]),...(typeof libFeed==='function'?libFeed():[]),...allSyncs()].forEach(x=>{if(x.p===p.id&&cur(x))E.push([+x.at||0,+x.pl||0])});
  let b=0;E.forEach(([t,v])=>{if(v<=0)return;const m=Math.max(1,...L.filter(z=>t>=z.act&&t<z.end).map(z=>z.m));b+=v*(m-1)});s.bst=Math.round(b);s.pl+=s.bst;s.plAll+=s.bst}
 const R=dStreak(p),s0=typeof triSS==='function'?triSS():0,d0=s0?dayN(s0):0;s.dstreak=R.cur;s.dbest=R.best;s.dms=R.ms.length;
 R.ms.forEach(m=>{s.plAll+=m.pl;if(m.day>=d0)s.pl+=m.pl})}catch(e){}return s}}
// ---- escudo: no se aplican penalizaciones a quien lo tiene activo ----
{const pa0=penApply;penApply=function(L){const keep=[],blocked=[];(L||[]).forEach(x=>(bstOn(x.p,'escudo')?blocked:keep).push(x));blocked.forEach(x=>{(D.pens=D.pens||[]).push({k:x.k,p:x.p,v:0,why:x.why+' · 🛡 Bloqueado por un Escudo',at:Date.now()})});return pa0(keep)+blocked.length}}
