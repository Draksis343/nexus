// NEXUS ARENA · Sección: triunfos (sellos)
// D.tri = [{id,n,d,title,rar,type,legacy,secret,ic,img,t:[{id,n,d,ic,src,m,goal}]}]
// rep = se puede dorar cada temporada (D.tgild[jugador][sello] = [temporadas]); con al menos un dorado el título sale dorado.
// m = qué se cuenta (ver TRIM). «manual» = lo entrega el admin (D.trg[jugador][triunfo] = fecha).
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
const TRIM={manual:['Lo entrega el admin','Admin'],mc_caldera:['Encendió la caldera (Minecraft)','Eventos'],mc_ftb:['Misiones de FTB Quests del evento','Eventos'],medallas:['Medallas ganadas (bronce o mejor)','Desafíos'],oros:['Medallas de oro o platino','Desafíos'],platinos:['Medallas de platino','Desafíos'],desafios:['Desafíos distintos en los que participó','Desafíos'],
 retos:['Retos cumplidos','Retos'],retados:['Retos enviados a otros','Retos'],logros:['Logros del sitio conseguidos','Logros'],ra:['Logros Hardcore que suman en la Biblioteca','RetroAchievements'],ra_total:['Logros de RetroAchievements (con «Siempre» incluye los de antes)','RetroAchievements'],
 holocartas:['Holocartas conseguidas (siempre)','Holocartas'],pl:['PL de la temporada actual','Temporada'],
 retos_acept:['Retos que aceptó','Retos'],retos_racha:['Retos cumplidos seguidos (racha)','Retos'],retados_dist:['Jugadores distintos a los que retó','Retos'],retos_invicto:['Retos cumplidos sin fallar ninguno','Retos'],revancha:['Revanchas: cumplir un reto de alguien que cumplió uno tuyo','Retos'],
 ra_dest:['Logros en juegos destacados de la Biblioteca','RetroAchievements'],ra_dif:['Logros difíciles (Épicos o Legendarios)','RetroAchievements'],ra_100:['Juegos completados al 100% en Hardcore','RetroAchievements'],ra_cons:['Consolas distintas jugadas en RetroAchievements','RetroAchievements'],ra_medoro:['Medallas de oro o platino en juegos destacados','Desafíos'],ra_tope:['Semanas con 100 PL o más de Biblioteca','Desafíos'],
 syncs:['Medallas de Sincronía','Desafíos'],desafios_seg:['Desafíos seguidos sin faltar a ninguno','Desafíos'],pase_mis:['Misiones del pase completadas','Pase'],pase_nivel:['Nivel del pase de temporada','Pase'],adviento:['Regalos del calendario de adviento reclamados','Eventos'],adviento_racha:['Días seguidos reclamando el adviento','Eventos'],
 torneos:['Torneos jugados','Torneos'],torneo_semi:['Torneos en los que llegó a semifinal o más','Torneos'],torneo_final:['Finales jugadas en torneos','Torneos'],torneo_campeon:['Torneos ganados','Torneos'],
 holo:['Holocartas descifradas (recompensas, sin la tienda)','Holocartas'],holo_nexus:['Holocartas Nexus (Legendaria o más)','Holocartas'],tienda:['Objetos comprados en la tienda','Tienda'],estilo:['Marco, fondo y emblema equipados a la vez','Perfil'],pl_total:['PL de todas las temporadas (siempre)','Temporada']};
// sc = alcance: por defecto solo cuenta lo de la temporada actual; 'all' = todas las temporadas.
function triSS(){return Math.max(0,...(D.seasons||[]).map(x=>+x.at||0))}
function triVal(p,m,sc){try{const all=sc==='all',SS=triSS(),inS=r=>all||(r.s?r.s===D.season:(+r.at||0)>=SS),R=()=>[...D.results,...duelRes(),...raRes()].filter(r=>r.p===p.id&&inS(r)),ms=f=>R().reduce((s,r)=>s+mset(r).filter(f).length,0),lf=()=>typeof libFeed==='function'?libFeed().filter(x=>x.p===p.id&&!x.med&&inS(x)).length:0;
 switch(m){case'medallas':return ms(k=>k!=='participacion');case'oros':return ms(k=>k==='oro'||k==='platino');case'platinos':return ms(k=>k==='platino');
  case'desafios':return new Set(D.results.filter(r=>r.p===p.id&&r.c&&inS(r)).map(r=>r.c)).size;case'retos':return duelRes().filter(r=>r.p===p.id&&inS(r)).length;case'retados':return D.duels.filter(d=>d.a===p.id&&inS(d)).length;
  case'logros':return[...D.grants,...raGrants()].filter(g=>g.p===p.id&&inS(g)).length;case'ra':return lf();
  case'ra_total':return all&&typeof raProg==='function'?(raProg(p.id).h||[]).reduce((s,g)=>s+(+g[4]||+g[6]||0),0):lf();case'holocartas':return rwOwned(p).length;case'pl':return stats(p).pl;case'pl_total':return stats(p).plAll}
 const fin=d=>['Cumplido','No cumplido'].includes(dst(d)),myD=()=>(D.duels||[]).filter(d=>d.b===p.id&&inS(d)).sort((a,b)=>(+a.at||0)-(+b.at||0)),cum=d=>dst(d)==='Cumplido',SSs=(t)=>all||(+t||0)>=SS;
 const feed=()=>typeof libFeed==='function'?libFeed().filter(x=>x.p===p.id&&inS(x)):[],hist=()=>typeof raProg==='function'?(raProg(p.id).h||[]).filter(g=>SSs((+g[5]||0)*1000)):[];
 const tf=()=>typeof tFeed==='function'?tFeed().filter(x=>x.p===p.id&&inS(x)):[],tn=re=>new Set(tf().filter(x=>re.test(x.t)).map(x=>x.t.split('»')[0])).size;
 const own=()=>{try{return[...passMine(p.id),...achRw(p),...evRw(p),...(typeof seasonRw==='function'?seasonRw(p):[])].filter(r=>all||!r.at||(+r.at||0)>=SS)}catch(e){return[]}},adv=()=>(typeof PASSC!=='undefined'?PASSC:[]).filter(c=>c.p===p.id&&/^adv:/.test(c.r||'')&&SSs(c.at));
 const streak=L=>{let b=0,c=0;L.forEach(x=>{c=x?c+1:0;b=Math.max(b,c)});return b};
 const mcq=()=>{const e=(D.events||[]).find(x=>(x.ch||[]).some(c=>c.mc))||{};return new Set(raRows().filter(r=>r.p===p.id&&/^mc:(?!ev_)/.test(String(r.a))&&r.at>=(+e.start||0)&&(!+e.end||r.at<=+e.end)).map(r=>String(r.a)))};
 switch(m){case'mc_caldera':return mcq().has('mc:50F8C724E61C8754')?1:0;case'mc_ftb':return mcq().size;case'retos_acept':return myD().filter(d=>{const r=typeof dresp==='function'&&dresp(d);return(r&&r.e==='aceptado')||fin(d)}).length;
  case'retos_racha':return streak(myD().filter(fin).map(cum));case'retados_dist':return new Set((D.duels||[]).filter(d=>d.a===p.id&&inS(d)).map(d=>d.b)).size;
  case'retos_invicto':{const L=myD().filter(fin);return L.some(d=>!cum(d))?0:L.length}
  case'revancha':return myD().filter(d=>cum(d)&&(D.duels||[]).some(e=>e.a===p.id&&e.b===d.a&&cum(e)&&(+e.at||0)<(+d.at||0))).length;
  case'ra_dest':return feed().filter(x=>!x.med&&x.f).length;case'ra_dif':return feed().filter(x=>!x.med&&(+x.tr||0)>=2).length;
  case'ra_100':return hist().filter(g=>+g[3]>0&&+g[4]>=+g[3]).length;case'ra_cons':return new Set(hist().map(g=>g[2]).filter(Boolean)).size;
  case'ra_medoro':return feed().filter(x=>x.med==='oro'||x.med==='platino').length;
  case'ra_tope':{try{const C=libCache();return Object.entries(C.wk||{}).filter(([k,v])=>k.split('|')[0]===p.id&&v>=100).length}catch(e){return 0}}
  case'syncs':return allSyncs().filter(x=>x.p===p.id&&inS(x)).length;
  case'desafios_seg':{const cs=(D.challenges||[]).filter(c=>SSs(c.start)&&(+c.start||0)<=Date.now()&&(!c.end||+c.end<=Date.now()||D.results.some(r=>r.c===c.id&&r.p===p.id))).sort((a,b)=>(+a.start||0)-(+b.start||0));return streak(cs.map(c=>D.results.some(r=>r.c===c.id&&r.p===p.id)))}
  case'pase_mis':return(PS().missions||[]).filter(x=>misDone(x,p)).length;case'pase_nivel':return passXP(p).lv;
  case'adviento':return adv().length;case'adviento_racha':{const ds=[...new Set(adv().map(c=>advNum(advYmd(+c.at||0))))].sort((a,b)=>a-b);let b=0,c=0,pv=null;ds.forEach(d=>{c=pv!=null&&d===pv+1?c+1:1;pv=d;b=Math.max(b,c)});return b}
  case'torneos':return tn(/participación$/);case'torneo_semi':return tn(/: (Campeón|Subcampeón|Semifinal)$/);case'torneo_final':return tn(/: (Campeón|Subcampeón)$/);case'torneo_campeon':return tn(/: Campeón$/);
  case'holo':return own().length;case'holo_nexus':return own().filter(r=>['Legendaria','Mítica','Nexus','Reliquia','Anomalía','Atemporal'].includes(r.rar)).length;
  case'tienda':return(typeof shopBuys==='function'?shopBuys(p.id):[]).filter(c=>SSs(c.at)).length;
  case'estilo':return cos(p,'marco')&&cos(p,'fondo')&&cos(p,'emblema')?1:0}
 }catch(e){}return 0}
function triOf(p){const G=(D.trg||{})[p.id]||{};return(D.tri||[]).filter(s=>s&&!s.off).map(s=>{const t=(s.t||[]).map(t=>{const goal=Math.max(1,+t.goal||1),man=!t.m||t.m==='manual',v=G[t.id]?goal:man?0:triVal(p,t.m,t.sc);return{...t,goal,v:Math.max(0,+v||0),ok:(+v||0)>=goal,at:G[t.id]||0}});const gl=((D.tgild||{})[p.id]||{})[s.id]||[];return{...s,t,done:!!t.length&&t.every(x=>x.ok),n2:t.filter(x=>x.ok).length,gild:s.rep?gl.length:0,gilds:s.rep?gl.slice():[]}})}
function triTitles(p){try{return triOf(p).filter(s=>(s.done||s.gild)&&s.title).map(s=>({name:s.title,rar:s.gild?'Dorado':s.rar||(s.legacy?'Reliquia':'Épica'),gild:s.gild||0,from:'Triunfo «'+s.n+'»'+(s.gild?' · dorado ×'+s.gild:''),season:'',at:Math.max(0,...s.t.map(x=>x.at||0))}))}catch(e){return[]}}
