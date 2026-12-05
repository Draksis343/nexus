// NEXUS ARENA · Sección: triunfos (sellos)
// D.tri = [{id,n,d,title,rar,type,legacy,secret,ic,img,t:[{id,n,d,ic,src,m,goal}]}]
// rep = se puede dorar cada temporada (D.tgild[jugador][sello] = [temporadas]); con al menos un dorado el título sale dorado.
// m = qué se cuenta (ver TRIM). «manual» = lo entrega el admin (D.trg[jugador][triunfo] = fecha).
// Se carga en orden desde index.html; comparte variables globales con los demás archivos.
const TRIM={manual:['Lo entrega el admin','Admin'],medallas:['Medallas ganadas (bronce o mejor)','Desafíos'],oros:['Medallas de oro o platino','Desafíos'],platinos:['Medallas de platino','Desafíos'],desafios:['Desafíos distintos en los que participó','Desafíos'],
 retos:['Retos cumplidos','Retos'],retados:['Retos enviados a otros','Retos'],logros:['Logros del sitio conseguidos','Logros'],ra:['Logros Hardcore que suman en la Biblioteca','RetroAchievements'],ra_total:['Logros de RetroAchievements (con «Siempre» incluye los de antes)','RetroAchievements'],
 holocartas:['Holocartas conseguidas (siempre)','Holocartas'],pl:['PL de la temporada actual','Temporada'],pl_total:['PL de todas las temporadas (siempre)','Temporada']};
// sc = alcance: por defecto solo cuenta lo de la temporada actual; 'all' = todas las temporadas.
function triSS(){return Math.max(0,...(D.seasons||[]).map(x=>+x.at||0))}
function triVal(p,m,sc){try{const all=sc==='all',SS=triSS(),inS=r=>all||(r.s?r.s===D.season:(+r.at||0)>=SS),R=()=>[...D.results,...duelRes(),...raRes()].filter(r=>r.p===p.id&&inS(r)),ms=f=>R().reduce((s,r)=>s+mset(r).filter(f).length,0),lf=()=>typeof libFeed==='function'?libFeed().filter(x=>x.p===p.id&&!x.med&&inS(x)).length:0;
 switch(m){case'medallas':return ms(k=>k!=='participacion');case'oros':return ms(k=>k==='oro'||k==='platino');case'platinos':return ms(k=>k==='platino');
  case'desafios':return new Set(D.results.filter(r=>r.p===p.id&&r.c&&inS(r)).map(r=>r.c)).size;case'retos':return duelRes().filter(r=>r.p===p.id&&inS(r)).length;case'retados':return D.duels.filter(d=>d.a===p.id&&inS(d)).length;
  case'logros':return[...D.grants,...raGrants()].filter(g=>g.p===p.id&&inS(g)).length;case'ra':return lf();
  case'ra_total':return all&&typeof raProg==='function'?(raProg(p.id).h||[]).reduce((s,g)=>s+(+g[4]||+g[6]||0),0):lf();case'holocartas':return rwOwned(p).length;case'pl':return stats(p).pl;case'pl_total':return stats(p).plAll}}catch(e){}return 0}
function triOf(p){const G=(D.trg||{})[p.id]||{};return(D.tri||[]).filter(s=>s&&!s.off).map(s=>{const t=(s.t||[]).map(t=>{const goal=Math.max(1,+t.goal||1),man=!t.m||t.m==='manual',v=man?(G[t.id]?goal:0):triVal(p,t.m,t.sc);return{...t,goal,v:Math.max(0,+v||0),ok:(+v||0)>=goal,at:G[t.id]||0}});const gl=((D.tgild||{})[p.id]||{})[s.id]||[];return{...s,t,done:!!t.length&&t.every(x=>x.ok),n2:t.filter(x=>x.ok).length,gild:s.rep?gl.length:0,gilds:s.rep?gl.slice():[]}})}
function triTitles(p){try{return triOf(p).filter(s=>(s.done||s.gild)&&s.title).map(s=>({name:s.title,rar:s.gild?'Dorado':s.rar||(s.legacy?'Reliquia':'Épica'),gild:s.gild||0,from:'Triunfo «'+s.n+'»'+(s.gild?' · dorado ×'+s.gild:''),season:'',at:Math.max(0,...s.t.map(x=>x.at||0))}))}catch(e){return[]}}
