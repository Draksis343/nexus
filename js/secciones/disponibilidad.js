// NEXUS ARENA · Disponibilidad de objetos (regla v31)
// Al crear un cosmético u objeto nuevo, el admin marca primero DÓNDE estará disponible.
// Lo que no se marque no aparece ahí. Se guarda por objeto en D.disp["tipo:valor"] = [lugares].
// Los objetos viejos (sin registro) siguen como estaban.
const DISP_L=['Tienda','Archivo','Archivo de mascotas','Logros','Eventos','Contratos','Desafíos','Órdenes semanales'];
const DISP_T=['marco','color','emblema','fondo','efecto','avatar','titulo','mascota','trofeo','descarga','tarjeta','objeto'];
const dispKey=r=>r&&DISP_T.includes(r.type)?r.type+':'+String(r.v||r.img||r.name||'').slice(0,80):'';
const dispOf=r=>{const k=dispKey(r);return k&&D.disp&&Array.isArray(D.disp[k])?D.disp[k]:null};
const dispOk=(r,place)=>{const L=dispOf(r);return!L||L.includes(place)};
// lugar según el formulario que se abre
function dispPlace(title){const t=String(title||'').toLowerCase();if(/tienda/.test(t))return'Tienda';if(/mascota/.test(t))return'Archivo de mascotas';if(/pase|archivo/.test(t))return'Archivo';if(/núcleo|nucleo|regalo del día|evento/.test(t))return'Eventos';if(/orden/.test(t))return'Órdenes semanales';if(/contrato|reto/.test(t))return'Contratos';if(/desaf/.test(t))return'Desafíos';if(/logro|triunfo/.test(t))return'Logros';return''}
// objeto que saldría del formulario (antes de guardar), para su clave
function dispFromForm(o){const t=o.rwt||o.type;if(!DISP_T.includes(t))return null;
 const v=t==='marco'?o.vfr:t==='efecto'?o.vef:t==='color'?(o.vcm&&o.vcm!=='solido'?o.vcm:o.vcol):t==='emblema'?[...String(o.vemb||'').trim()].slice(0,2).join(''):t==='fondo'?(o.vfb||''):t==='avatar'?(o.vav||''):'';
 return{type:t,v,name:String(o.rwname||o.name||'').trim()}}
{const of=openForm;openForm=function(title,fields,vals,cb,...rest){
  const isRw=Array.isArray(fields)&&fields.some(f=>f&&(f[0]==='rwt'||(f[0]==='type'&&fields.some(g=>g&&g[0]==='vfr'))));
  const place=isRw?dispPlace(title):'';if(!isRw||!place||!A||typeof cb!=='function')return of.call(this,title,fields,vals,cb,...rest);
  const cur=dispOf(dispFromForm(vals||{})||{});
  const F=[['','¿Dónde estará disponible este objeto?','sec'],['disp','Marca los lugares donde se podrá conseguir. Lo que no marques no aparecerá ahí.','checks',DISP_L.map(x=>[x,x])],...fields];
  const V={...(vals||{}),disp:cur||[place]};
  return of.call(this,title,F,V,async function(o,...a){const r=dispFromForm(o||{}),L=(Array.isArray(o.disp)?o.disp:[]).filter(x=>DISP_L.includes(x));
   if(r&&!L.includes(place))L.push(place); // donde lo estás agregando siempre cuenta
   if(r){const k=dispKey(r);if(k){D.disp=D.disp||{};D.disp[k]=L}} // se guarda junto con el objeto
   return cb.call(this,o,...a)},...rest)}}

// Rango por PL acumulado (todas las temporadas): va al final para contar también misiones diarias, boosters y mecánicas.
// s.max se queda como estaba (por XP): solo lo usa el Prestigio.
{const st0=stats;stats=function(p){const s=st0(p);let k=0;RANKS.forEach((q,i)=>{if(s.plAll>=q[0])k=i});s.lvl=k;s.rank=RANKS[k][1];s.from=RANKS[k][0];s.next=RANKS[k+1];return s}}
