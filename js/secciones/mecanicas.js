// NEXUS ARENA · Sección: mecánicas extra (contratos semanales, jefe de la comunidad y predicciones)
// Se activan o apagan en el panel de admin (D.mech). Todo se calcula con los datos que ya existen:
//  - Contratos: 3 objetivos por semana (fácil, medio, difícil), iguales para todos; al cumplirlos dan Reliquias solas.
//  - Jefe: cada semana un jefe con vida; los logros, medallas y retos de toda la liga le hacen daño.
//    Si cae antes del lunes, cada quien que le pegó gana Reliquias.
//  - Predicciones: apostar Reliquias a quién gana un torneo o si un reto se cumple. Se guardan como reclamos 'bet:…'.
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
const MECH=()=>{if(!D.mech||typeof D.mech!=='object')D.mech={};return D.mech};
const mOn=k=>!!(MECH()[k]&&MECH()[k].on);
const mCfg=(k,f,d)=>{const c=MECH()[k]||{},v=c[f];return v==null||v===''?d:v};
const mWeek=t=>libWeek(t),WKMS=7*864e5;
const mRng=seed=>{let s=(seed>>>0)||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
// semanas en que estuvo activa una mecánica (desde que se prendió; si se apagó, hasta ese día)
function mWeeks(k){const c=MECH()[k]||{};if(!+c.since)return[];const end=c.on?Date.now():(+c.off||0);const L=[];for(let w=mWeek(+c.since);w<=end&&L.length<200;w+=WKMS)L.push(mWeek(w+36e5*12));return L}
// ---- actividad de un jugador en un rango de tiempo ----
function mAct(pid,a,b){const inR=t=>(+t||0)>=a&&(+t||0)<b,L=(typeof libFeed==='function'?libFeed():[]).filter(x=>x.p===pid&&inR(x.at)),lg=L.filter(x=>!x.med);
 const res=[...D.results,...raRes()].filter(r=>r.p===pid&&inR(r.at)&&MED[r.m]&&r.m!=='participacion'),meds=res.reduce((q,r)=>q+mset(r).filter(k=>k!=='participacion').length,0);
 const site=[...D.grants,...raGrants()].filter(g=>g.p===pid&&inR(g.at));
 const days=new Set([...lg.map(x=>dayN(x.at)),...site.map(g=>dayN(g.at))]);
 return{lib:lg.length,epi:lg.filter(x=>(+x.tr||0)>=2).length,leg:lg.filter(x=>(+x.tr||0)>=3).length,dest:lg.filter(x=>x.f).length,games:new Set(lg.map(x=>x.g)).size,days:days.size,
  med:meds,reto:duelRes().filter(r=>r.p===pid&&inR(r.at)).length,retar:(D.duels||[]).filter(d=>d.a===pid&&inR(d.at)).length,site:site.length,feed:lg,res}}
// ---- contratos ----
// [clave, dificultad 0-2, texto, métrica, metas posibles]. Solo se agregan al final para no cambiar semanas pasadas.
const CTP=[['lib',0,n=>`Consigue ${n} logros en la Biblioteca`,'lib',[3,5]],['games',0,n=>`Consigue logros en ${n} juegos distintos`,'games',[2]],['site',0,()=>'Desbloquea un logro del sitio','site',[1]],['retar',0,()=>'Reta a otro jugador','retar',[1]],
 ['lib2',1,n=>`Consigue ${n} logros en la Biblioteca`,'lib',[10,12]],['epi',1,n=>n>1?`Consigue ${n} logros Épicos o Legendarios`:'Consigue un logro Épico o Legendario','epi',[1,2]],['dest',1,n=>`Consigue ${n} logros en juegos Destacados`,'dest',[3,5]],['days',1,n=>`Consigue logros en ${n} días distintos`,'days',[3,4]],['med',1,()=>'Gana una medalla en un desafío','med',[1]],['reto',1,()=>'Cumple un reto','reto',[1]],
 ['leg',2,()=>'Consigue un logro Legendario','leg',[1]],['lib3',2,n=>`Consigue ${n} logros en la Biblioteca`,'lib',[20,25]],['days2',2,n=>`Consigue logros ${n} días de la semana`,'days',[6]],['med2',2,n=>`Gana ${n} medallas en desafíos`,'med',[3]],['games2',2,n=>`Consigue logros en ${n} juegos distintos`,'games',[4]]];
const CTRQ=()=>{const r=mCfg('contratos','rq',null);return Array.isArray(r)&&r.length===3?r.map(Number):[40,80,150]};
function ctOf(w){const R=mRng(Math.floor(w/864e5)*7919+13),out=[];[0,1,2].forEach(d=>{const P0=CTP.filter(x=>x[1]===d),P=P0.filter(x=>!out.some(o=>o.m===x[3])),x=(P.length?P:P0)[Math.floor(R()*(P.length?P:P0).length)],n=x[4][Math.floor(R()*x[4].length)];out.push({id:x[0]+'@'+w,d,t:x[2](n),m:x[3],goal:n,rq:CTRQ()[d]})});return out}
function ctProg(p,w){const A=mAct(p.id,w,w+WKMS);return ctOf(w).map(c=>({...c,v:Math.min(c.goal,A[c.m]||0),ok:(A[c.m]||0)>=c.goal}))}
function ctRq(p){return mWeeks('contratos').reduce((q,w)=>q+ctProg(p,w).filter(c=>c.ok).reduce((s,c)=>s+c.rq,0),0)}
// ---- jefe de la comunidad ----
const BOSSES=[['Golem de Hielo','🧊','#73dbe4'],['Krampus de Píxeles','👹','#ff6b4a'],['Yeti Glitch','❄️','#c4f0ff'],['Rey Escarcha','👑','#b3d9ff'],['Dragón de Brasas','🐉','#ff8a3d'],['Espectro del Cartucho','👻','#b57bff'],['Titán de 16 bits','🗿','#ffc266'],['Hidra del Lag','🐍','#3ddc84']];
const BDMG={tier:[1,2,4,8],med:10,reto:10,site:3};
function bossOf(w){const R=mRng(Math.floor(w/864e5)*104729+7),b=BOSSES[Math.floor(R()*BOSSES.length)],cn=mCfg('jefe','name',''),hp=Math.max(10,+mCfg('jefe','hp',400)),rq=Math.max(0,+mCfg('jefe','rq',80));
 const ev=[],by={};D.players.forEach(p=>{const A=mAct(p.id,w,w+WKMS);A.feed.forEach(x=>ev.push([x.at,p.id,BDMG.tier[+x.tr||0]*(x.f?2:1)]));A.res.forEach(r=>ev.push([+r.at,p.id,BDMG.med*mset(r).filter(k=>k!=='participacion').length]));
  duelRes().filter(r=>r.p===p.id&&r.at>=w&&r.at<w+WKMS).forEach(r=>ev.push([+r.at,p.id,BDMG.reto]));[...D.grants,...raGrants()].filter(g=>g.p===p.id&&g.at>=w&&g.at<w+WKMS).forEach(g=>ev.push([+g.at,p.id,BDMG.site]))});
 ev.sort((a,b)=>a[0]-b[0]);let dmg=0,dead=0;ev.forEach(([t,p,v])=>{if(dead)return;by[p]=(by[p]||0)+v;dmg+=v;if(dmg>=hp)dead=t});
 return{w,name:cn||b[0],ic:mCfg('jefe','img','')?'':b[1],img:mCfg('jefe','img',''),col:b[2],hp,dmg:Math.min(dmg,hp),dead,by,rq,end:w+WKMS}}
function bossRq(p){return mWeeks('jefe').reduce((q,w)=>{const B=bossOf(w);return q+(B.dead&&B.by[p.id]>0?B.rq:0)},0)}
// ---- predicciones ----
const BETMIN=()=>Math.max(1,+mCfg('pred','min',10)),BETMAX=()=>Math.max(BETMIN(),+mCfg('pred','max',200));
function betsAll(){return(typeof PASSC!=='undefined'?PASSC:[]).filter(c=>/^bet:/.test(c.r||'')).map(c=>{const x=c.r.split(':');return{p:c.p,at:+c.at||0,k:x[1],id:x[2],pick:x[3],amt:Math.max(0,+x[4]||0)}}).filter(b=>b.amt>0)}
// mercado: opciones, si está abierto, quién ganó o si se anula
function mkt(k,id){if(k==='t'){const t=tById(id);if(!t||!t.R||!t.R.length)return null;const opts=[...new Set(t.R[0].flatMap(m=>[m.a,m.b]).filter(Boolean))],started=t.R.some(R=>R.some(m=>m&&m.w)),pl=t.status==='Finalizado'?tPlace(t):null,win=pl&&pl.c?pl.c[0]:null;
  const who=new Set(opts.flatMap(o=>tWho(t,o)));return{k,id,title:t.title||'Torneo',q:'¿Quién gana el torneo?',opts:opts.map(o=>({k:o,n:tNmT(o)})),open:t.status==='En curso'&&!started,win:win&&opts.includes(win)?win:null,void:t.status==='Finalizado'&&!win,who}}
 if(k==='d'){const d=(D.duels||[]).find(x=>String(x.id)===String(id));if(!d)return null;const s=dst(d),r=typeof dresp==='function'?dresp(d):null,rej=r&&r.e==='rechazado';
  return{k,id,title:'Reto de '+pname(d.a)+' a '+pname(d.b)+(d.t?' · '+d.t:d.title?' · '+d.title:''),q:'¿'+pname(d.b)+' lo cumple?',opts:[{k:'si',n:'Sí lo cumple'},{k:'no',n:'No lo cumple'}],open:!rej&&(s==='Pendiente'||s==='Aceptado'),win:s==='Cumplido'?'si':s==='No cumplido'?'no':null,void:!!rej,who:new Set([d.a,d.b])}}
 return null}
function mktList(){const L=[];TRN().L.forEach(t=>{const m=mkt('t',t.id);if(m)L.push(m)});(D.duels||[]).forEach(d=>{const m=mkt('d',d.id);if(m&&(m.open||betsAll().some(b=>b.k==='d'&&b.id===String(d.id))))L.push(m)});return L}
function mktPool(m){const B=betsAll().filter(b=>b.k===m.k&&b.id===String(m.id)),tot=B.reduce((q,b)=>q+b.amt,0),per={};B.forEach(b=>{per[b.pick]=(per[b.pick]||0)+b.amt});return{B,tot,per}}
// lo que gana o pierde cada apuesta (0 si sigue abierta: la apuesta ya se descontó)
function betPay(b){const m=mkt(b.k,b.id);if(!m)return b.amt;if(m.void)return b.amt;if(!m.win)return 0;const P=mktPool(m),ws=P.per[m.win]||0;if(!ws)return b.amt;return b.pick===m.win?Math.floor(b.amt/ws*P.tot):0}
function betNet(p){return betsAll().filter(b=>b.p===p.id).reduce((q,b)=>q-b.amt+betPay(b),0)}
// ---- reliquias: contratos + jefe + resultado de apuestas ----
{const r0=rqOf;rqOf=function(p){let n=r0(p);try{n+=ctRq(p)+bossRq(p)+betNet(p)}catch(e){}return Math.max(0,n)}}
// ---- premios de torneo (los pone la forja: t.rwc = premio del campeón, t.rwp = premio por participar) ----
function tRw(p){const out=[];try{TRN().L.forEach(t=>{if(t.status!=='Finalizado'||(!t.rwc&&!t.rwp))return;const pl=tPlace(t),at=+t.fin||+t.end||+t.at||0,ents=t.R&&t.R[0]?[...new Set(t.R[0].flatMap(m=>[m.a,m.b]).filter(Boolean))]:[],has=e=>(tWho(t,e)||[]).includes(p.id);
 if(t.rwc&&pl&&pl.c&&pl.c.some(has))out.push({...t.rwc,id:'trc-'+t.id,at,src:'Campeón · '+(t.title||'Torneo'),from:'Torneo «'+(t.title||'')+'»'});
 if(t.rwp&&ents.some(has))out.push({...t.rwp,id:'trp-'+t.id,at,src:'Participación · '+(t.title||'Torneo'),from:'Torneo «'+(t.title||'')+'»'})})}catch(e){}return out}
document.addEventListener('DOMContentLoaded',()=>{if(typeof seasonRw!=='function')return;const s0=seasonRw;seasonRw=function(p){let L=[];try{L=s0(p)}catch(e){}return[...L,...tRw(p)]}});
