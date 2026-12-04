// NEXUS ARENA · Sección: biblioteca
// Biblioteca de RetroAchievements: juegos elegidos por el admin (D.lib.games).
// Cada logro que consigas en Hardcore suma PL según su rareza (común 1, rara 2, épica 4, legendaria 8).
// Los juegos destacados valen el doble, no cuentan para el tope semanal y dan medallas por % del juego.
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
let RATES=[];
const LIBT=[['Común','#a3adb5',1,'Lo desbloquea mucha gente'],['Rara','#5aa9ff',2,'Requiere habilidad'],['Épica','#b57bff',4,'Muy pocos lo tienen'],['Legendaria','#ffc266',8,'Casi imposible']];
const LIBM=[['bronce','Bronce','Pasarte el juego',10],['plata','Plata','40% de los puntos del juego',20],['oro','Oro','75% de los puntos del juego',35],['platino','Platino','Maestría: el 100%',50]];
const libCfg=()=>D.lib||{};
const libGames=()=>(libCfg().games||[]).filter(g=>g&&g.L&&!g.off);
const libCap=()=>{const c=+libCfg().cap;return isFinite(c)&&c>=0&&libCfg().cap!==''&&libCfg().cap!=null?c:100};
// rareza de un logro: % de jugadores Hardcore que lo tienen
function libTier(g,a){const np=+g.nph||+g.np||0,n=np?(+g.nph?+a.nh:+a.n)||0:0;if(!np)return 0;const pc=100*n/np;return pc>=20?0:pc>=5?1:pc>=1?2:3}
const libPL=(g,a)=>LIBT[libTier(g,a)][2]*(g.ft?2:1);
// semana que empieza el lunes 00:00 (hora local)
function libWeek(t){const d=new Date(+t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
let LIBC=null,LIBK='';
function libCache(){const rows=typeof raRows==='function'?raRows():[],k=rows.length+'|'+libCap()+'|'+D.players.length+'|'+(D.season||'')+'|'+(libCfg().games||[]).map(g=>g&&g.id+(g.ft?'f':'')+(g.off?'x':'')+(+g.since||0)+(g.L||[]).length+(g.s||'')).join();if(LIBC&&LIBK===k)return LIBC;LIBK=k;
 const G=libGames(),byA={},feed=[],got={},cap=libCap();G.forEach(g=>g.L.forEach(a=>{byA[a.id]={g,a}}));
 const ev=rows.filter(r=>r.h&&byA[r.a]&&r.at>=(+byA[r.a].g.since||0)).sort((x,y)=>x.at-y.at),seen={},wk={};
 ev.forEach(r=>{const key=r.p+'|'+r.a;if(seen[key])return;seen[key]=1;const {g,a}=byA[r.a];(got[r.p+'|'+g.id]=got[r.p+'|'+g.id]||{})[a.id]=r.at;
  let pl=libPL(g,a);const s=g.s||D.season;if(!g.ft){const w=r.p+'|'+libWeek(r.at),u=wk[w]||0;pl=Math.max(0,Math.min(pl,cap-u));wk[w]=u+pl}
  feed.push({p:r.p,at:r.at,s,pl,g:g.id,a:a.id,t:'Biblioteca · '+g.t+' · «'+a.t+'»',bt:LIBT[libTier(g,a)][0]+(g.ft?' · ★ ×2':''),lib:1,cut:pl<libPL(g,a)})});
 // medallas por % de puntos en los destacados
 G.filter(g=>g.ft).forEach(g=>{const tot=g.L.reduce((s,a)=>s+(+a.p||0),0)||1,win=g.L.filter(a=>/win/i.test(a.ty||''));
  D.players.forEach(p=>{const m=got[p.id+'|'+g.id];if(!m)return;const L=g.L.filter(a=>m[a.id]).map(a=>({a,at:m[a.id]})).sort((x,y)=>x.at-y.at);let pts=0;const hit={};
   L.forEach(x=>{pts+=+x.a.p||0;const pc=pts/tot;if(!hit.plata&&pc>=.4)hit.plata=x.at;if(!hit.oro&&pc>=.75)hit.oro=x.at;if(!hit.platino&&pc>=.999)hit.platino=x.at;if(!hit.bronce&&(win.length?win.some(w=>w.id===x.a.id):pc>=.2))hit.bronce=x.at});
   LIBM.forEach(([k,n,,v])=>{if(hit[k])feed.push({p:p.id,at:hit[k],s:g.s||D.season,pl:v*2,g:g.id,t:'Biblioteca · '+g.t,bt:'Medalla '+n+' · ★ Destacado',lib:1,med:k})})})});
 LIBC={feed,got,wk};return LIBC}
const libFeed=()=>libCache().feed;
// progreso de un jugador en un juego: logros, puntos, medallas
function libMine(pid,g){const m=libCache().got[pid+'|'+g.id]||{},tot=g.L.reduce((s,a)=>s+(+a.p||0),0)||1,pts=g.L.filter(a=>m[a.id]).reduce((s,a)=>s+(+a.p||0),0);
 return{got:m,n:Object.keys(m).length,pts,tot,pc:pts/tot,pl:libFeed().filter(x=>x.p===pid&&x.g===g.id).reduce((s,x)=>s+x.pl,0),ms:libFeed().filter(x=>x.p===pid&&x.g===g.id&&x.med).map(x=>x.med)}}
// PL de biblioteca (no destacados) que lleva el jugador esta semana
function libWeekPL(pid){const w=libWeek(Date.now());return libFeed().filter(x=>x.p===pid&&!x.med&&libWeek(x.at)===w&&!(libGames().find(g=>g.id===x.g)||{}).ft).reduce((s,x)=>s+x.pl,0)}
// valoraciones de videos (servidor v22)
function rateOf(v){const L=RATES.filter(r=>r.v===String(v)&&r.s>0),me=U&&RATES.find(r=>r.v===String(v)&&r.p===U.pid);return{n:L.length,avg:L.length?L.reduce((s,r)=>s+r.s,0)/L.length:0,mine:me?me.s:0}}
