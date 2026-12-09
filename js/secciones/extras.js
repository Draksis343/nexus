// NEXUS ARENA · Opciones del panel que antes estaban ocultas:
//  1 Sincronías y rachas (premios por días seguidos) · 2 Reglas para retar · 3 Inscripción de pago (PayPal.me)
//  4/5 Misiones diarias y su programación · 7 Rotación diaria y ofertas · 9 Equipos y capitanes · 10 Premios de torneo
// Todo vive en data.json; lo que hacen los jugadores (votos de capitán) se guarda como reclamos del servidor (PASSC).

// ---------- 1 · premios de la racha diaria ----------
// D.dsk = { ms:[[días,PL],…], ev:cada cuántos días sigue dando premio después del último, evpl:PL de ese premio }
const DSK0={ms:[[7,10],[14,15],[30,30]],ev:30,evpl:30};
function dskCfg(){const c=D.dsk||{},ms=Array.isArray(c.ms)&&c.ms.length?c.ms.map(x=>[Math.max(1,+x[0]||1),Math.max(0,+x[1]||0)]).sort((a,b)=>a[0]-b[0]):DSK0.ms;return{ms,ev:c.ev==null?DSK0.ev:Math.max(0,+c.ev||0),evpl:c.evpl==null?DSK0.evpl:Math.max(0,+c.evpl||0)}}
function dskAt(run){const c=dskCfg(),m=c.ms.find(x=>x[0]===run);if(m)return m;const last=c.ms[c.ms.length-1][0];return c.ev&&run>last&&(run-last)%c.ev===0?[run,c.evpl]:null}

// ---------- 2 · reglas para retar ----------
const RRULES0={L:[{t:'Que se pueda hacer en una sola sesión',d:'Nada de «pásate el juego» si es largo, ni «saca el 100%». El reto dura una semana y debe poder cumplirse en una sola sentada.'},{t:'Pregúntale a tu rival',d:'Confirma que tiene el juego o que su PC/consola puede correrlo.'},{t:'Nada de retos exagerados',d:'La mayoría somos jugadores casuales. Que sea un reto, pero que se pueda lograr.'},{t:'Si no puede jugarlo, cámbialo',d:'Por el motivo que sea: mejor otro juego que un reto perdido.'}],tip:'Juegos ligeros, que se puedan emular, gratuitos o muy accesibles.'};
function rrules(){const r=D.rrules||{};return{L:Array.isArray(r.L)&&r.L.length?r.L:RRULES0.L,tip:r.tip==null?RRULES0.tip:r.tip}}

// ---------- 3 · inscripción de pago ----------
// D.pay = { on, me:'usuario de PayPal.me', cur:'MXN' } · cada torneo: t.fee (monto), t.paid = [ids de jugadores que ya pagaron]
function payCfg(){const p=D.pay||{};return{on:!!p.on,me:String(p.me||'').replace(/^https?:\/\/(www\.)?paypal\.me\//i,'').replace(/[^\w.\-]/g,''),cur:/^[A-Z]{3}$/.test(p.cur||'')?p.cur:'MXN'}}
function payOf(t){const c=payCfg(),fee=Math.max(0,+(t&&t.fee)||0);if(!c.on||!fee)return null;return{fee,cur:c.cur,url:c.me?'https://paypal.me/'+encodeURIComponent(c.me)+'/'+fee+c.cur:'',paid:(t.paid||[]).slice()}}

// ---------- 10 · premios base de torneo (D.tpz sobrescribe los de TPZ) ----------
if(typeof TPZ==='object')Object.keys(TPZ).forEach(k=>['pl','xp','rq'].forEach(f=>{const v0=TPZ[k][f];Object.defineProperty(TPZ[k],f,{enumerable:true,configurable:true,get(){const o=((typeof D!=='undefined'&&D&&D.tpz)||{})[k];return o&&o[f]!=null&&o[f]!==''?Math.max(0,+o[f]||0):v0},set(){}})}));

// ---------- 7 · rotación diaria y ofertas ----------
// D.shop.rot = { n:cuántos al día, pct:% de descuento en la rotación, pin:[ids de artículos; vacío = cualquiera], feat:'' (auto) o id del destacado }
function shopRot(){const r=(D.shop&&D.shop.rot)||{};return{n:Math.max(1,Math.min(8,+r.n||4)),pct:Math.max(0,Math.min(90,+r.pct||0)),pin:Array.isArray(r.pin)?r.pin:[],feat:r.feat||''}}
function shopDaily(now){now=now||Date.now();const sh=D.shop||{},R=shopRot(),ok=i=>i&&i.rw&&!(+i.until&&now>+i.until),all=(sh.items||[]).filter(ok);
 const feat=(R.feat&&all.find(i=>i.id===R.feat))||all.find(i=>i.feat)||null,pool=(R.pin.length?all.filter(i=>R.pin.includes(i.id)):all).filter(i=>!feat||i.id!==feat.id);
 const seed=Math.floor(now/864e5),out=[];for(let k=0;out.length<Math.min(R.n,pool.length)&&k<pool.length*4+20;k++){const i=pool[(seed*7+k*13)%pool.length];if(!out.includes(i))out.push(i)}
 return{feat,daily:out.map(i=>i.id)}}
function shopPr(it,now){const base=Math.max(0,+(it&&it.price)||0),R=shopRot();if(!R.pct||!it)return base;return shopDaily(now).daily.includes(it.id)?Math.max(0,Math.round(base*(100-R.pct)/100)):base}

// ---------- 9 · equipos fijos y capitanes ----------
// D.teams = [ { id, name, color, emo, logo, P:[ids], cap:'' (fijo por el admin; vacío = por votación) } ]
// voto: reclamo 'cap:<equipo>:<candidato>' (cuenta el último de cada integrante)
function teamsAll(){return(D.teams||[]).filter(t=>t&&t.id)}
function teamOf(pid){return teamsAll().find(t=>(t.P||[]).includes(pid))||null}
function teamVotes(t){const V={};(typeof PASSC!=='undefined'?PASSC:[]).filter(c=>String(c.r).indexOf('cap:'+t.id+':')===0&&(t.P||[]).includes(c.p)).sort((a,b)=>(+a.at||0)-(+b.at||0)).forEach(c=>{const cand=String(c.r).split(':')[2];if((t.P||[]).includes(cand))V[c.p]=cand});return V}
function teamCap(t){if(t.cap&&(t.P||[]).includes(t.cap))return{id:t.cap,fixed:1,votes:{}};const V=teamVotes(t),n={};Object.values(V).forEach(c=>{n[c]=(n[c]||0)+1});const best=Object.entries(n).sort((a,b)=>b[1]-a[1])[0];return{id:best?best[0]:'',n,votes:V}}

// ---------- 4/5 · misiones diarias ----------
// D.dmis = { on, since, off, rw:{pl,xp,rq} por misión, pf:{pl,rq} por día perfecto, week:{ '0'..'6': [ {k,n}, … ] } (0 = domingo) }
const DMK={lib:['Consigue {n} logros de RetroAchievements','Consigue un logro de RetroAchievements',[1,2,3]],st:['Consigue {n} logros de Steam','Consigue un logro de Steam',[1,2]],epi:['Consigue {n} logros Épicos o mejores','Consigue un logro Épico o mejor',[1]],leg:['Consigue un logro Legendario','Consigue un logro Legendario',[1]],
 dest:['Consigue {n} logros en juegos Destacados','Consigue un logro en un juego Destacado',[1,2]],games:['Consigue logros en {n} juegos distintos','Consigue logros en {n} juegos distintos',[2]],any:['Consigue {n} logros (RetroAchievements o Steam)','Consigue un logro (RetroAchievements o Steam)',[2,3,4]],
 med:['Gana {n} medallas en desafíos','Gana una medalla en un desafío',[1]],
 gm:['Consigue {n} logros de {g}','Consigue un logro de {g}',[1,2,3]],gf:['Consigue {n} logros de {g} (Destacado)','Consigue un logro de {g} (Destacado)',[1,2]]};
const DMKN={lib:'Logros de RetroAchievements',st:'Logros de Steam',epi:'Logros Épicos o mejores',leg:'Un logro Legendario',dest:'Logros en juegos Destacados',games:'Logros en N juegos distintos',any:'Logros de RA o Steam',med:'Medallas en desafíos',gm:'Logros de un juego de su biblioteca (se elige solo)',gf:'Logros de un juego Destacado (se elige solo)'};
const DMAUTO=[['gm',2],['gm',1],['gm',3],['any',2],['lib',1],['games',2],['st',1],['gf',1],['dest',1],['epi',1],['med',1],['any',3]];
function dmCfg(){const c=D.dmis||{},rw=c.rw||{},pf=c.pf||{};return{on:!!c.on,since:+c.since||0,off:+c.off||0,rw:{pl:rw.pl==null?5:+rw.pl||0,xp:rw.xp==null?40:+rw.xp||0,rq:rw.rq==null?10:+rw.rq||0},pf:{pl:pf.pl==null?10:+pf.pl||0,rq:pf.rq==null?25:+pf.rq||0},week:c.week||{}}}
function dmTxt(m){const d=DMK[m.k];if(!d)return m.t||'Misión';const n=Math.max(1,+m.n||1);return(n===1?d[1]:d[0]).replace('{n}',n).replace('{g}',m.gt||'un juego')}
function dmDow(d){const n=Date.now(),t=n+(d-dayN(n))*864e5;return new Date(t-6*36e5).getUTCDay()}
function dmHash(t){let h=7;for(const c of String(t||''))h=(h*31+c.charCodeAt(0))%2147483647;return h}
// juegos de la biblioteca del jugador que le faltan logros (los más recientes primero) y juegos destacados
function dmGames(pid,d){let G=[];try{G=libGames()}catch(e){}const fd=(()=>{try{return libFeed().filter(x=>x.p===pid&&!x.med&&(d==null||dayN(+x.at)<d))}catch(e){return[]}})(),last={};fd.forEach(x=>{if((+x.at||0)>(last[x.g]||0))last[x.g]=+x.at});
 const mine=G.filter(g=>{if(!last[g.id])return false;let n=0;try{n=libMine(pid,g).n||0}catch(e){}return!g.na||n<g.na}).sort((a,b)=>(last[b.id]||0)-(last[a.id]||0)).slice(0,6);
 return{mine,feat:G.filter(g=>g.ft)}}
function dmOf(d,pid){const c=dmCfg(),w=c.week[String(dmDow(d))],GS=pid?dmGames(pid,d):{mine:[],feat:[]};let s=(d*7919+dmHash(pid))%2147483647||17;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},used=new Set();
 const fill=m=>{let k=m.k,n=Math.max(1,+m.n||1),g=null;if(k==='gm'){const L=GS.mine.filter(x=>!used.has(x.id));if(L.length)g=L[Math.floor(R()*Math.min(3,L.length))];else{k='lib'}}
  if(k==='gf'){const L=GS.feat.filter(x=>!used.has(x.id));if(L.length)g=L[Math.floor(R()*L.length)];else{k='dest'}}if(g)used.add(g.id);const o={k,n,g:g?g.id:null,gt:g?g.t:''};o.t=dmTxt(o);return o};
 if(Array.isArray(w)&&w.filter(m=>m&&DMK[m.k]).length)return w.filter(m=>m&&DMK[m.k]).slice(0,3).map((m,i)=>({i,...fill(m)}));
 const hasSt=pid&&(typeof RAU!=='undefined'?RAU:[]).some(r=>r.p===pid&&/^st:/.test(String(r.a))),P=DMAUTO.filter(x=>(hasSt||(x[0]!=='st'&&x[0]!=='any'))&&(GS.feat.length||x[0]!=='gf')),out=[],ks=new Set(),pair={gf:'dest',dest:'gf'};
 if(GS.mine.length){const o=fill({k:'gm',n:1+Math.floor(R()*3)});out.push({i:0,...o});ks.add('gm')}
 if(!hasSt)P.push(['lib',2],['lib',3]);while(out.length<3&&P.length){const x=P.splice(Math.floor(R()*P.length),1)[0];if(pair[x[0]]&&ks.has(pair[x[0]]))continue;if(x[0]!=='gm'&&ks.has(x[0]))continue;if(x[0]==='gm'&&out.filter(o=>o.k==='gm').length>=2)continue;const o=fill({k:x[0],n:x[1]});if(o.k!=='gm'&&ks.has(o.k))continue;ks.add(o.k);out.push({i:out.length,...o})}return out}
function dmAct(pid,d){const inD=t=>(+t||0)>0&&dayN(+t)===d;let A={};try{A=mAct(pid,(d-dayN(0))*864e5-3*864e5,(d-dayN(0))*864e5+3*864e5)}catch(e){}
 const lg=(A.feed||[]).filter(x=>inD(x.at)),res=(A.res||[]).filter(r=>inD(r.at)),st=(typeof RAU!=='undefined'?RAU:[]).filter(r=>r.p===pid&&/^st:/.test(String(r.a))&&inD(r.at)).length;
 const site=[...D.grants,...(typeof raGrants==='function'?raGrants():[])].filter(g=>g.p===pid&&inD(g.at)).length;
 return{lg,lib:lg.length,st,any:lg.length+st,epi:lg.filter(x=>(+x.tr||0)>=2).length,leg:lg.filter(x=>(+x.tr||0)>=3).length,dest:lg.filter(x=>x.f).length,games:new Set(lg.map(x=>x.g)).size,
  med:res.reduce((q,r)=>q+mset(r).filter(k=>k!=='participacion').length,0),reto:(typeof duelRes==='function'?duelRes():[]).filter(r=>r.p===pid&&inD(r.at)).length,retar:(D.duels||[]).filter(x=>x.a===pid&&inD(x.at)).length,site}}
function dmDay(p,d){const A=dmAct(p.id,d),M=dmOf(d,p.id).map(m=>{const v=m.g!=null?A.lg.filter(x=>+x.g===+m.g).length:(A[m.k]||0);return{...m,v:Math.min(m.n,v),ok:v>=m.n}});return{d,M,done:M.filter(m=>m.ok).length,perfect:M.length&&M.every(m=>m.ok)}}
function dmDays(){const c=dmCfg();if(!c.since)return[];const a=dayN(c.since),b=c.on?dayN(Date.now()):dayN(c.off||Date.now()),out=[];for(let d=a;d<=b&&out.length<400;d++)out.push(d);return out}
function dmSum(p){const K=p.id+'|'+dayN(Date.now())+'|'+(typeof LIBR!=='undefined'?LIBR.length:0)+'|'+(typeof RAU!=='undefined'?RAU.length:0)+'|'+D.grants.length+'|'+(D.duels||[]).length+'|'+JSON.stringify(D.dmis||{}).length;dmSum.c=dmSum.c||{};if(dmSum.c[p.id]&&dmSum.c[p.id].K===K)return dmSum.c[p.id];
 const c=dmCfg(),s0=typeof triSS==='function'?triSS():0,d0=s0?dayN(s0):0,R={K,pl:0,plAll:0,xp:0,rq:0,done:0,perf:0,days:[]};
 dmDays().forEach(d=>{const x=dmDay(p,d);if(!x.done)return;const pl=x.done*c.rw.pl+(x.perfect?c.pf.pl:0);R.plAll+=pl;if(d>=d0)R.pl+=pl;R.xp+=x.done*c.rw.xp;R.rq+=x.done*c.rw.rq+(x.perfect?c.pf.rq:0);R.done+=x.done;if(x.perfect)R.perf++;R.days.push(x)});
 return dmSum.c[p.id]=R}

// ---------- se suma al PL, XP y Reliquias ----------
{const st0=stats;stats=function(p){const s=st0(p);try{if((D.dmis||{}).since){const R=dmSum(p);s.dmis=R;s.pl+=R.pl;s.plAll+=R.plAll;if(typeof s.xp==='number')s.xp+=R.xp}}catch(e){}return s}}
{const r0=rqOf;rqOf=function(p){let v=0;try{v=r0(p)}catch(e){}try{if((D.dmis||{}).since)v+=dmSum(p).rq}catch(e){}return v}}
