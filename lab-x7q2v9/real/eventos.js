// Eventos de temporada con datos REALES (solo lectura)
NXD.then(X=>{if(!X)return;const W=X.W,D=X.D,L=D.events||[];if(!L.length)return;
 const T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
 const PL2=X.players.map(p=>({id:p.id,name:p.name,av:T(()=>W.avSt(p.raw),RB.def(p.id)),c:p.color}));
 PLY.length=0;PL2.forEach(p=>PLY.push(p));ME={id:X.me.id,name:X.me.name};
 const AI=['🏅','❄️','🔥','🎄','🧶','🏠','⭐','🎁'];
 EVS=L.map(e=>{const done={};T(()=>W.evDoneL(e),[]).forEach(x=>{const id=String(x.k).split(':')[1];(done[id]=done[id]||[]).push(x.p)});
  let adv=null;if(e.adv&&e.adv.on){const n=T(()=>W.advN(e),+e.adv.n||31),raw=T(()=>W.advRaw(e,Date.now()),0),got=[];for(let k=1;k<=n;k++)if(T(()=>W.advGot(e,X.me.id,k),false))got.push(k);adv={n,s:Date.now()-(raw-1)*864e5,got}}
  return{id:e.id,title:e.title,sub:e.sub||'',color:/^#[0-9a-f]{6}$/i.test(e.color||'')?e.color:'#ff4d6d',img:e.img?X.url(e.img):'',bg:'linear-gradient(160deg,#1b3a52,#0b1520)',
   start:+e.start||0,end:+e.end||0,season:e.season||'',snow:/winter|navid|invier/i.test(e.title+' '+(e.sub||'')),desc:X.strip(e.desc||''),
   ch:(e.ch||[]).map(c=>({id:c.id,name:c.name,desc:c.desc||'',dif:c.dif||'Medio',pl:+c.pl||0,xp:+c.xp||0})),
   ac:(e.ac||[]).map((a,i)=>({id:a.id,name:a.name,desc:a.desc||'',rar:a.rar||'Común',pl:+a.pl||0,xp:+a.xp||0,i:AI[i%AI.length]})),
   core:T(()=>W.evCore(e),e.core||[]).map(z=>({type:z.type,name:z.name,rar:z.rar||'Épica',v:z.v})),
   parts:T(()=>W.evParts(e),[]),done,adv,mcip:e.mcip||'',links:e.links||[]}});
 const live=EVS.find(e=>st(e)==='En curso')||EVS[0];CUR=live.id;TAB=null;render();
});
