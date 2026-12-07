// NEXUS ARENA · Sección: biblioteca
// Biblioteca de RetroAchievements abierta: cualquier juego que jueguen cuenta (desde D.lib.start). El servidor guarda cada logro con su rareza.
// Cada logro que consigas en Hardcore suma PL según su rareza (común 1, rara 2, épica 4, legendaria 8).
// Los juegos destacados valen el doble, no cuentan para el tope semanal y dan medallas por % del juego.
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
let RATES=[];
const LIBT=[['Común','#a3adb5',1,'Lo desbloquea mucha gente'],['Rara','#5aa9ff',2,'Requiere habilidad'],['Épica','#b57bff',4,'Muy pocos lo tienen'],['Legendaria','#ffc266',8,'Casi imposible']];
const LIBM=[['bronce','Bronce','Pasarte el juego',10],['plata','Plata','40% de los puntos del juego',20],['oro','Oro','75% de los puntos del juego',35],['platino','Platino','Maestría: el 100%',50]];
// Reliquias por logro de la Biblioteca (se pueden cambiar en D.lib.rq / D.lib.rqm). Un Destacado da ×2; lo que pasa del tope semanal no da PL ni Reliquias.
const LIBRQ0=[5,10,20,40],LIBRQM0={bronce:25,plata:50,oro:80,platino:120};
const libRqT=()=>{const r=(D.lib||{}).rq;return Array.isArray(r)&&r.length===4?r.map(Number):LIBRQ0},libRqM=()=>Object.assign({},LIBRQM0,(D.lib||{}).rqm||{});
function libRq(x){if(!x||!(+x.pl>0))return 0;if(x.med)return Math.max(0,+libRqM()[x.med]||0);return Math.max(0,+libRqT()[+x.tr||0]||0)*(x.f?2:1)}
let LIBR=[],LIBGM=[],RAP=[];
// lo que está jugando y el avance de todos sus juegos (incluye logros de antes; no dan PL)
function raProg(pid){return RAP.find(x=>x.p===pid)||{p:pid,n:null,h:[]}}
const libCfg=()=>D.lib||{};
const libStart=()=>libCfg().all===false?0:+libCfg().start||0;
const libCap=()=>{const c=libCfg().cap;return c!=null&&c!==''&&isFinite(+c)&&+c>=0?+c:100};
// destacados que elige el admin (valen ×2, sin tope y con medallas)
const libFeat=()=>(libCfg().games||[]).filter(g=>g&&g.ft&&!g.off);
// semana que empieza el lunes 00:00 (hora local)
function libWeek(t){const d=new Date(+t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
let LIBC=null,LIBK='';
function libCache(){const LS=libStart(),k=(typeof PASSC!=='undefined'?PASSC.length:0)+'|'+LIBR.length+'|'+LIBGM.length+'|'+LS+'|'+libCap()+'|'+(D.season||'')+'|'+libFeat().map(g=>g.id+':'+(+g.since||0)+':'+(g.L||[]).length).join();if(LIBC&&LIBK===k)return LIBC;LIBK=k;
 const F={};libFeat().forEach(g=>{F[+g.id]=g});const M={};LIBGM.forEach(g=>{M[+g.id]=g});
 const feed=[],got={},wk={},cap=libCap();
 const R=LIBR.filter(r=>LS&&r[3]*1000>=LS).slice().sort((x,y)=>x[3]-y[3]),seen={};
 R.forEach(r=>{const [p,a,g,ts,t,pt,n]=r,at=ts*1000,key=p+'|'+a;if(seen[key])return;seen[key]=1;
  const f=F[g]&&at>=(+F[g].since||0),base=LIBT[Math.max(0,Math.min(3,+t||0))][2],full=base*(f?2:1);let pl=full;
  if(!f&&!(typeof bstOn==='function'&&bstOn(p,'tope',at))){const w=p+'|'+libWeek(at),u=wk[w]||0;pl=Math.max(0,Math.min(full,cap-u));wk[w]=u+pl}
  (got[p+'|'+g]=got[p+'|'+g]||{})[a]={at,pt:+pt||0,t:+t||0,n};
  const gt=(M[g]||F[g]||{}).t||'Juego';
  feed.push({p,at,s:D.season,pl,g,a,t:'Biblioteca · '+gt+' · «'+n+'»',bt:LIBT[+t||0][0]+(f?' · ★ ×2':''),lib:1,cut:pl<full,tr:+t||0,f:!!f})});
 // medallas de los destacados por % de puntos
 Object.values(F).forEach(g=>{const L=g.L||[],tot=L.reduce((s,a)=>s+(+a.p||0),0)||(M[g.id]||{}).tp||1,win=L.filter(a=>/win/i.test(a.ty||'')).map(a=>+a.id),since=+g.since||0;
  D.players.forEach(p=>{const m=got[p.id+'|'+g.id];if(!m)return;const E=Object.entries(m).map(([a,v])=>({a:+a,...v})).filter(x=>x.at>=since).sort((x,y)=>x.at-y.at);let pts=0;const hit={};
   E.forEach(x=>{pts+=x.pt;const pc=pts/tot;if(!hit.plata&&pc>=.4)hit.plata=x.at;if(!hit.oro&&pc>=.75)hit.oro=x.at;if(!hit.platino&&pc>=.999)hit.platino=x.at;if(!hit.bronce&&(win.length?win.includes(x.a):pc>=.2))hit.bronce=x.at});
   LIBM.forEach(([k,n,,v])=>{if(hit[k])feed.push({p:p.id,at:hit[k],s:D.season,pl:v*2,g:+g.id,t:'Biblioteca · '+g.t,bt:'Medalla '+n+' · ★ Destacado',lib:1,med:k})})})});
 LIBC={feed,got,wk,M,F};return LIBC}
function libFeed(){return libCache().feed}
// juegos de la biblioteca: los que alguien de la liga ha jugado + los destacados
function libGames(){const C=libCache(),out={};LIBGM.forEach(g=>{out[g.id]={id:+g.id,t:g.t,cn:g.cn,na:+g.na||0,tp:+g.tp||0}});
 libFeat().forEach(g=>{out[g.id]=Object.assign(out[g.id]||{id:+g.id,t:g.t,cn:g.cn,na:(g.L||[]).length,tp:(g.L||[]).reduce((s,a)=>s+(+a.p||0),0)},{ft:1,since:+g.since||0,L:g.L})});
 return Object.values(out).filter(g=>g.ft||D.players.some(p=>C.got[p.id+'|'+g.id]))}
function libMine(pid,g){const C=libCache(),m=C.got[pid+'|'+g.id]||{},ks=Object.keys(m),pts=ks.reduce((s,k)=>s+m[k].pt,0),tot=+g.tp||1,F=C.F[g.id],since=F?+F.since||0:0;
 return{got:m,n:ks.length,pts,tot,pc:pts/tot,pl:C.feed.filter(x=>x.p===pid&&x.g===+g.id).reduce((s,x)=>s+x.pl,0),ms:C.feed.filter(x=>x.p===pid&&x.g===+g.id&&x.med).map(x=>x.med),last:ks.reduce((s,k)=>Math.max(s,m[k].at),0)}}
// PL de biblioteca (sin destacados) que lleva el jugador esta semana
function libWeekPL(pid){const C=libCache(),w=libWeek(Date.now());return C.wk[pid+'|'+w]||0}
// valoraciones de videos (servidor v22)
function rateOf(v){const L=RATES.filter(r=>r.v===String(v)&&r.s>0),me=U&&RATES.find(r=>r.v===String(v)&&r.p===U.pid);return{n:L.length,avg:L.length?L.reduce((s,r)=>s+r.s,0)/L.length:0,mine:me?me.s:0}}
