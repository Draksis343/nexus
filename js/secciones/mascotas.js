// NEXUS ARENA · Sección: Archivo de mascotas
// 100 niveles sin caducidad. Usa la «XP de temporadas»: la misma actividad que da XP en el Archivo
// (medallas, contratos, logros, eventos, torneos y Biblioteca), pero NO se reinicia cada temporada y
// solo cuenta lo ganado desde que se integró la mecánica (D.pets.start). La XP vieja no vale.
// Las recompensas viven junto a las del Archivo (passAll) y se reclaman con la misma acción del servidor
// (passclaim), así que Reliquias, boosters y cosméticos funcionan solos. La mascota equipada va en EQ[pid].mascota.
const PETN=[['Chispa','Común'],['Copito','Común'],['Bit','Rara'],['Ember','Rara'],['Nébula','Rara'],['Glitch','Épica'],['Pixel','Épica'],['Cometa','Épica'],['Runa','Legendaria'],['Aurora','Legendaria'],['Nexo','Nexus']];
function petDefault(){const L=[];let k=0;
 for(let lv=1;lv<=100;lv++){
  if(lv===1||lv%10===0){const[n,r]=PETN[k++]||['Mascota','Rara'];L.push({id:'pet-'+lv,lv,type:'mascota',name:n,v:'pet-'+n.toLowerCase(),rar:r,desc:'Mascota pixel para tu perfil. Equípala y te acompaña en todo el sitio.',arch:'pets'});continue}
  if(lv%5===0){L.push(lv%20===5?{id:'pet-'+lv,lv,type:'booster',name:'Escudo anti-penalización',v:'escudo',bm:0,bh:72,rar:'Rara',arch:'pets'}:{id:'pet-'+lv,lv,type:'booster',name:'Multiplicador ×2 PL',v:'pl',bm:2,bh:24,rar:'Épica',arch:'pets'});continue}
  L.push({id:'pet-'+lv,lv,type:'reliquias',name:(lv%2?5:10)+' Reliquias',v:lv%2?5:10,rar:'Común',arch:'pets'})}
 return L}
function petCfg(){const P=D.pets||{};return{start:+P.start||0,per:Math.max(1,+P.per||150),N:100,name:P.name||'Archivo de mascotas',rewards:(Array.isArray(P.rewards)&&P.rewards.length?P.rewards:petDefault()).filter(r=>typeof dispOk!=='function'||dispOk(r,'Archivo de mascotas'))}}
const petRlv=r=>Math.min(100,Math.max(1,+r.lv||1));
function petXP(p){const P=petCfg(),X=(PS().xp)||{},t0=P.start,b={med:0,part:0,reto:0,logro:0,evento:0,torneo:0,lib:0};
 if(t0&&p){const ok=at=>(+at||0)>=t0;
  [...D.results,...raRes()].filter(r=>r.p===p.id&&ok(r.at)).forEach(r=>{if(r.m==='participacion')b.part+=+X.participacion||0;else mset(r).forEach(k=>b.med+=+X[k]||0)});
  D.duels.filter(d=>d.b===p.id&&dst(d)==='Cumplido'&&ok(d.at)).forEach(d=>{b.reto+=+X.reto||0;(dms(d).length?dms(d):raDuel(d).ms).forEach(k=>b.med+=+X[k]||0)});
  (D.events||[]).forEach(e=>evDoneL(e).forEach(x=>{if(x.p!==p.id||!ok(x.at))return;const[t,id]=String(x.k).split(':'),it=(t==='c'?evCh(e):evAc(e)).find(y=>y.id===id);if(it)b.evento+=Math.max(0,+it.xp||0)}));
  [...D.grants,...raGrants()].filter(g=>g.p===p.id&&ok(g.at)).forEach(()=>b.logro+=+X.logro||0);
  (typeof tFeed==='function'?tFeed():[]).forEach(x=>{if(x.p===p.id&&ok(x.at))b.torneo+=+x.xp||0});
  (typeof libFeed==='function'?libFeed():[]).forEach(x=>{if(x.p===p.id&&ok(x.at))b.lib+=Math.max(0,+((D.pets||{}).libxp)||10)})}
 const xp=Object.values(b).reduce((s,v)=>s+v,0),per=P.per,N=P.N,lv=Math.min(N,Math.floor(xp/per));
 return{xp,b,per,N,lv,into:lv>=N?per:xp-lv*per,pct:Math.min(100,xp/(N*per)*100),on:!!t0}}
const petCanClaim=(p,q)=>petCfg().start?petCfg().rewards.filter(r=>petRlv(r)<=q.lv&&!passHas(p.id,r.id)):[];
async function petClaimDo(ids){if(!U||!U.pid)return toast('Inicia sesión para reclamar.');const p=D.players.find(x=>x.id===U.pid);if(!p)return;const q=petXP(p),ok=petCanClaim(p,q).map(r=>r.id),rids=ids?ids.filter(x=>ok.includes(x)):ok;if(!rids.length)return toast('No tienes recompensas por reclamar.');
 const now=Date.now();PEND++;rids.forEach(r=>PASSC.push({p:p.id,r,at:now}));sfx('accept');render();lootPlay(rids.map(id=>passRw(id)).filter(Boolean).map(r=>({r,rar:rwRar(r),src:'Archivo de mascotas nv. '+petRlv(r)})),p);
 const j=await api({action:'passclaim',token:TOK(),rids});PEND--;if(j.ok)softSync();else{PASSC=PASSC.filter(c=>!(c.p===p.id&&c.at===now&&rids.includes(c.r)));render();apiErr(j,8)}}
// mascotas del jugador y la equipada
const petOwned=p=>p?passMine(p.id).filter(r=>r.type==='mascota'):[];
function petEq(p){if(!p)return null;const L=petOwned(p),q=(EQ[p.id]||{}).mascota;if(q==='none')return null;return L.find(r=>r.id===q)||L.sort((a,b)=>(b.at||0)-(a.at||0))[0]||null}
async function petEquip(id){if(!U||!U.pid)return;const p=D.players.find(x=>x.id===U.pid);if(!p)return;if(id!=='none'&&!petOwned(p).some(r=>r.id===id))return toast('Esa mascota aún no es tuya.');
 const prev=EQ[p.id];EQ[p.id]={...(EQ[p.id]||{}),mascota:id};PEND++;render();sfx('equip');const j=await api({action:'equip',token:TOK(),eq:EQ[p.id]});PEND--;if(j.ok){softSync();toast(id==='none'?'Mascota guardada.':'¡Mascota equipada!')}else{EQ[p.id]=prev;render();apiErr(j,9)}}
Object.assign(act,{
 petclaim(e){petClaimDo(e&&e.id?[e.id]:null)},
 peteq(e){petEquip(e&&e.id||'none')},
 // admin: arrancar el contador (solo una vez; la XP cuenta desde ese momento)
 petstart(){if(!A)return;const P=D.pets=D.pets||{};if(P.start&&!confirm('El Archivo de mascotas ya está activo desde el '+new Date(P.start).toLocaleString('es-MX')+'. ¿Reiniciar el contador a este momento? La XP ganada se pierde.'))return;pre=JSON.stringify(D);pend='Activó el Archivo de mascotas';P.start=Date.now();touch();toast('Archivo de mascotas activo: la XP cuenta desde ahora.')}
});
