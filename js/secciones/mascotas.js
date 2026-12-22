// NEXUS ARENA · Sección: Archivo de mascotas
// 100 niveles sin caducidad. Avanza con LOGROS conseguidos desde que se integró la mecánica (D.pets.start); los de antes no valen.
// Las recompensas viven junto a las del Archivo (passAll) y se reclaman con la misma acción del servidor
// (passclaim), así que Reliquias, boosters y cosméticos funcionan solos. La mascota equipada va en EQ[pid].mascota.
const PETN=[['Chispa','Común'],['Copito','Común'],['Bit','Rara'],['Ember','Rara'],['Nébula','Rara'],['Glitch','Épica'],['Pixel','Épica'],['Cometa','Épica'],['Runa','Nexus'],['Aurora','Nexus'],['Nexo','Anomalía']];
function petDefault(){const L=[];let k=0;
 for(let lv=1;lv<=100;lv++){
  if(lv===1||lv%10===0){const[n,r]=PETN[k++]||['Mascota','Rara'];L.push({id:'pet-'+lv,lv,type:'mascota',name:n,v:'pet-'+n.toLowerCase(),rar:r,desc:'Mascota pixel para tu perfil. Equípala y te acompaña en todo el sitio.',arch:'pets'});continue}
  if(lv%5===0){L.push(lv%20===5?{id:'pet-'+lv,lv,type:'booster',name:'Escudo anti-penalización',v:'escudo',bm:0,bh:72,rar:'Rara',arch:'pets'}:{id:'pet-'+lv,lv,type:'booster',name:'Multiplicador ×2 PL',v:'pl',bm:2,bh:24,rar:'Épica',arch:'pets'});continue}
  L.push({id:'pet-'+lv,lv,type:'reliquias',name:(lv%2?5:10)+' Reliquias',v:lv%2?5:10,rar:'Común',arch:'pets'})}
 return L}
function petCfg(){const P=D.pets||{};return{start:+P.start||0,per:Math.max(1,+P.per||150),N:100,name:P.name||'Archivo de mascotas',rewards:(Array.isArray(P.rewards)&&P.rewards.length?P.rewards:petDefault()).filter(r=>typeof dispOk!=='function'||dispOk(r,'Archivo de mascotas'))}}
const petRlv=r=>Math.min(100,Math.max(1,+r.lv||1));
// Progreso por LOGROS (v31b): cada logro vale 1, solo cuentan los de modo Hardcore de RetroAchievements
// (Steam, Minecraft y los logros del sitio no tienen modo normal/hardcore, así que cuentan siempre).
// Niveles 1–10 piden 1 logro cada uno · 11–40: 2 · 41–70: 3 · 71–100: 4  → 280 logros en total.
const PET_STEP=lv=>lv<=10?1:lv<=40?2:lv<=70?3:4;
const PET_CUM=(()=>{const c=[0];for(let lv=1;lv<=100;lv++)c[lv]=c[lv-1]+PET_STEP(lv);return c})();
function petXP(p){const P=petCfg(),t0=P.start;let n=0;
 if(t0&&p){const ok=at=>(+at||0)>=t0;
  (typeof RAU!=='undefined'?RAU:[]).forEach(a=>{if(a&&a.p===p.id&&ok(a.at)&&+a.h===1)n++});
  [...D.grants,...raGrants()].forEach(g=>{if(g.p===p.id&&ok(g.at))n++})}
 let lv=0;while(lv<100&&n>=PET_CUM[lv+1])lv++;
 const per=lv>=100?PET_STEP(100):PET_STEP(lv+1),into=lv>=100?per:n-PET_CUM[lv];
 return{xp:n,per,N:100,lv,into,pct:Math.min(100,n/PET_CUM[100]*100),on:!!t0,unit:'logros',at:l=>PET_CUM[Math.min(100,Math.max(0,l))]}}
// Oculto hasta tener el pixel art de las mascotas (solo el admin lo ve). Se muestra con D.pets.visible=true.
const petVisible=()=>!!((D.pets||{}).visible)||!!A;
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
