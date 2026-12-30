// NEXUS ARENA · marcador de torneos que manda el servidor de Minecraft (mod «Torneos Nexus Arena»).
// NXMCT.aplica(t, filas) pone en el torneo «t» lo que ya se jugó en el servidor. Sirve igual para ver (sobre una copia)
// que para guardar (sobre el torneo de verdad). La función mc-torneo de Supabase usa esta misma lógica.
(function(g){
 const vale=(t,m,f)=>m&&!m.w&&m.a&&m.b&&m.a===f.a&&m.b===f.b&&+f.creado>=(+t.Rat||0)-12e4&&+f.at>(+m.mc||0);
 function aplica(t,filas){let n=0,viva=null,fin=null;if(!t||!t.R||!t.R.length)return 0;
  const F=(filas||[]).filter(f=>f.torneo===t.id).sort((x,y)=>x.r-y.r||x.i-y.i);
  for(const f of F){const m=(t.R[f.r]||[])[f.i];if(!vale(t,m,f))continue;
   m.sa=+f.sa||0;m.sb=+f.sb||0;m.k=f.k||{};
   if(f.g){const w=f.g==='a'?m.a:m.b;m.w=w;m.at=+f.at;m.mc=+f.at;delete m.va;delete m.vb;n++;
    if(f.r+1<t.R.length){const x=t.R[f.r+1][f.i>>1];if(f.i%2===0)x.a=w;else x.b=w}
    else{t.status='Finalizado';t.ended=+f.at}
    if(t.live&&t.live[0]===f.r&&t.live[1]===f.i)t.live=null;
    if(!fin||f.at>fin.at)fin=f}
   else if(!viva||f.at>viva.at)viva=f}
  if(viva){const m=t.R[viva.r][viva.i];m.va=viva.va;m.vb=viva.vb;m.mcv=viva.viva?1:0;t.live=[viva.r,viva.i];t.fin=null;t.mcl=1}
  else if(fin&&!t.live&&(!t.fin||!Array.isArray(t.fin)))t.fin=[fin.r,fin.i];
  return n}
 // para guardar: solo los enfrentamientos terminados; lo que está en juego se queda en el servidor
 const guarda=(t,filas)=>aplica(t,(filas||[]).filter(f=>f.g));
 let U='https://gffqkagllqzlzdyiroxa.supabase.co/functions/v1/mc-torneo',ult=[];
 async function trae(){try{const r=await fetch(U,{cache:'no-store'}),j=await r.json();if(j&&j.ok)ult=j.filas||[]}catch(e){}return ult}
 g.NXMCT={aplica,guarda,trae,filas:()=>ult};
})(typeof window!=='undefined'?window:globalThis);
