// NEXUS ARENA · datos de RetroAchievements para el Command Center, el Registro de misión, Expedientes y el modo compañero.
// Lee lo que ya trae el motor (RAP = quién juega qué, RAU = logros, LIBR/LIBGM = Biblioteca) y lo deja listo para pintar.
(function(G){
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const RCOL={'Común':'#a3adb5','Rara':'#5aa9ff','Épica':'#b57bff','Nexus':'#ffc266','Anomalía':'#ff5c8a'};
 const RNAME=['Común','Rara','Épica','Nexus'];
 // color estable por juego
 const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h%360};
 const gcol=s=>`hsl(${hue(s)} 55% 42%)`;
 // insignia pixel de 12×12 (igual idea que el prototipo): simétrica, con el color del juego
 const BC={};function badge(seed,col){const k=seed+'|'+col;if(BC[k])return BC[k];let s=7;for(const ch of String(seed))s=(s*31+ch.charCodeAt(0))>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
  const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');x.fillStyle='#0b0d10';x.fillRect(0,0,12,12);x.fillStyle=col;x.globalAlpha=.35;x.fillRect(0,0,12,12);x.globalAlpha=1;
  const pal=['#ffffff',col,'#ffc266'];for(let i=2;i<10;i++)for(let j=2;j<6;j++){if(r()<.62){x.fillStyle=pal[Math.floor(r()*3)];x.fillRect(j,i,1,1);x.fillRect(11-j,i,1,1)}}x.strokeStyle=col;x.strokeRect(.5,.5,11,11);return BC[k]=c.toDataURL()}
 const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4));return m<1?'ahora':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':m<2880?'ayer':'hace '+Math.round(m/1440)+' días'};
 function build(X){const W=X.W,D=X.D,now=Date.now();
  const RAP=T(()=>W.RAP,[])||[],RAU=T(()=>W.RAU,[])||[],LIBR=T(()=>W.LIBR,[])||[],LIBGM=T(()=>W.LIBGM,[])||[];
  // juegos: id → {id,t,cn,tot,pl:{pid:earned},last:{pid:ts}}
  const GM={};const g=(id,t,cn,tot)=>{id=+id;if(!id)return null;const o=GM[id]=GM[id]||{id,t:'',cn:'',tot:0,pl:{},last:{}};if(t&&!o.t)o.t=t;if(cn&&!o.cn)o.cn=cn;if(+tot>o.tot)o.tot=+tot;return o};
  LIBGM.forEach(x=>g(x.id,x.t,x.cn,x.na));
  RAP.forEach(r=>{(Array.isArray(r.h)?r.h:[]).forEach(a=>{const o=g(a[0],a[1],a[2],a[3]);if(!o)return;const e=Math.max(+a[4]||0,+a[6]||0);o.pl[r.p]=Math.max(o.pl[r.p]||0,e);o.last[r.p]=Math.max(o.last[r.p]||0,(+a[5]||0)*1000)});
   const n=r.n;if(n&&n.g){const o=g(n.g,n.t,n.cn);if(o)o.last[r.p]=Math.max(o.last[r.p]||0,+n.at||0)}});
  const gname=id=>(GM[+id]||{}).t||'';
  // rareza por logro (Biblioteca la guarda al conseguirlo)
  const RZ={};LIBR.forEach(x=>{RZ[x[0]+'|'+x[1]]=+x[4]||0});
  // escuadrón
  const squad=X.players.map(p=>{const r=RAP.find(x=>x.p===p.id)||{},n=r.n||null,at=n&&+n.at||0,dt=now-at,st=!n||!n.g?'off':dt<20*6e4?'on':dt<3*36e5?'idle':'off';const gm=n&&n.g?GM[+n.g]:null;
   return{p,st,at,g:n&&n.g?+n.g:0,t:n&&n.t||'',cn:n&&n.cn||'',rp:n&&n.rp||'',earned:gm?(gm.pl[p.id]||0):0,tot:gm?gm.tot:0}}).sort((a,b)=>({on:0,idle:1,off:2}[a.st]-{on:0,idle:1,off:2}[b.st])||b.at-a.at);
  // hazañas (logros RA + medallas + contratos + maestrías)
  const H=[];
  RAU.forEach(a=>{if(!a||!a.at)return;const rz=RZ[a.p+'|'+a.a];H.push({k:'ach',p:a.p,at:+a.at,t:a.t||'Logro',g:+a.g||0,gt:gname(a.g),hc:!!a.h,rar:rz!=null?RNAME[rz]||'Común':'Común'})});
  T(()=>W.feed(),[]).forEach(f=>{if(!f||!f.at)return;if(f.lib)return;const t=String(f.t||'').replace(/^Auto · /,'');H.push({k:/^Reto|contrato/i.test(t)?'win':'med',p:f.p,at:+f.at,t:t.replace(/^Reto:\s*/,''),bt:f.bt||'',pl:+f.pl||0})});
  Object.values(GM).forEach(o=>Object.entries(o.pl).forEach(([pid,e])=>{if(o.tot&&e>=o.tot)H.push({k:'mast',p:pid,at:o.last[pid]||0,t:o.t,g:o.id,gt:o.t,tot:o.tot})}));
  H.sort((a,b)=>b.at-a.at);
  return{GM,gname,squad,H,now}}
 G.NXRA={build,badge,gcol,ago,RCOL,T};
 // Modo compañero: en la app abre una ventana propia siempre encima; en el navegador, una ventana emergente
 G.NXCOMP={async open(){const url=new URL('companero.html',location.href).href;let TA=null;try{TA=top.__TAURI__||window.__TAURI__||null}catch(e){TA=window.__TAURI__||null}
  if(TA&&TA.webviewWindow){try{const WW=TA.webviewWindow.WebviewWindow,ex=await WW.getByLabel('companero');if(ex){await ex.show();await ex.setFocus();return}
    const w=new WW('companero',{url,title:'NEXUS · Compañero',width:320,height:470,minWidth:260,minHeight:300,alwaysOnTop:true,resizable:true,decorations:true});let ok=true;w.once('tauri://error',()=>{ok=false;G.open(url,'nxcomp','width=340,height=500')});return}catch(e){}}
  const w=G.open(url,'nxcomp','width=340,height=500,menubar=no,toolbar=no,location=no');if(!w)location.href=url}};
})(window);
