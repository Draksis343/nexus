// NEXUS ARENA · Avatares de píxeles (NXAV2): personaje de 32×32, accesorios y disfraces. Todo dibujado por código.
// Configuración de un jugador (se guarda en estilo → av.px): { c:color del cuerpo, e:color de ojos, h:pieza de cabeza, b:pieza de cuerpo, f:disfraz }
// Para agregar una pieza: una línea en PIEZAS. Se dibuja con R(x,y,ancho,alto,color), P(x,y,color) y M(x,y,[filas],{letra:color}).
//   'c' = color del cuerpo, 's' = su sombra, 'k' = contorno. El contorno de afuera se pone solo.
// Lugar en el dibujo: cabeza x 9–21, y 9–20 · ojos y 15–17 · cuerpo x 11–19, y 21–29.
(function(G){
 const K='#1b1f33',W=32,H=32,HEX=/^#[0-9a-f]{6}$/i;
 const mez=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 const som=c=>mez(c,'#4a4f86',.27);
 const ro='#e8505b',ro2='#b5324a',na='#f59042',am='#ffc94d',am2='#e09a2f',ve='#5fc46b',ve2='#3b9455',te='#4fbfb6',te2='#2f8f9b',me='#a5efd0',az='#4d8fe8',az2='#2f5fb8',mo='#9d6be0',mo2='#6f45b0',rs='#ff9ec0',rs2='#e0709c',bl='#ffffff',gr='#c4c9d8',gr2='#8d94ab',gr3='#4c526b',ne='#2c3148',ca='#a8683c',ca2='#7a4629',cr='#f7e3b5',cr2='#dcb679',ci='#7fe3f0';
 const arr=(R,y,a,c)=>a.forEach((w,i)=>R(15-(w>>1),y+i,w,1,c));
 const gorra=(a,b)=>({R,P})=>{R(11,6,9,1,a);R(10,7,11,2,a);R(9,9,13,3,a);R(15,7,5,4,bl);R(16,8,3,2,a);R(15,11,10,1,b);R(16,12,9,1,b);R(9,12,7,1,'k');R(9,13,13,1,'k');P(15,5,b)};
 const oreja=(p,q)=>({R,P})=>{for(const[x,d]of[[9,1],[21,-1]]){R(d>0?x:x-3,7,4,3,p);R(d>0?x:x-2,5,3,2,p);R(x,4,1,1,p);R(d>0?x+1:x-1,6,1,3,q)}};
 const asta=(a,b)=>({R,P})=>{for(const[x,d]of[[12,-1],[18,1]]){R(x,4,1,5,a);R(x+d,6,1,1,a);R(x+2*d,3,1,3,a);R(x+4*d,2,1,2,a);R(x+3*d,4,1,1,a);R(x-d,2,1,2,b);R(x,2,1,2,b)}};
 const casco=(R,a,b)=>{R(11,5,9,1,a);R(9,6,13,1,a);R(8,7,15,13,a);R(9,20,13,1,b);R(7,9,1,9,a);R(23,9,1,9,b);R(22,8,1,12,b)};
 const gato=(c,ex,m)=>({c,cola:({R})=>{R(5,24,3,2,c);R(4,20,2,5,c);R(7,25,4,2,c);R(4,20,2,1,m||c)},d:g=>{oreja('c',rs)(g);ex&&ex(g);g.R(11,18,1,1,rs);g.R(20,18,1,1,rs);g.R(15,17,2,1,rs2)}});
 const D=(n,g,s,d,o)=>Object.assign({n,g,s,d},o);
 // g: grupo · s: h cabeza, b cuerpo, f disfraz completo · p: detrás del cuerpo · oj: color de ojos encima (0 = tapados) · pr: solo recompensa · v: clave de premio anterior
 const PIEZAS={
  // regalo de WinterFest: se desbloquean al descifrar su holocarta (LOTES)
  orejeras:D('Orejeras polares','acc','h',({R,P})=>{R(11,6,9,2,te);R(9,7,3,2,te);R(19,7,3,2,te);R(8,9,2,4,te);R(21,9,2,4,te);R(16,6,3,1,me);R(5,12,5,6,te);R(6,11,3,8,te);R(21,12,5,6,te2);R(22,11,3,8,te2);R(6,13,2,2,me);R(23,13,2,2,te)}),
  polar:D('Gorro polar','som','h',({R})=>{R(10,4,11,1,te);R(9,5,13,5,te);R(9,8,13,1,te2);R(8,9,15,4,'#e6eaf5');R(8,12,15,1,gr);R(13,10,5,1,te);R(6,11,3,8,'#e6eaf5');R(22,11,3,8,gr);R(6,18,3,1,te);R(22,18,3,1,te);R(9,13,13,1,'k')}),
  chamarra:D('Chamarra polar','cue','b',({R})=>{R(9,21,13,6,te);R(9,21,2,6,te2);R(20,21,2,6,te2);R(10,20,11,2,'#e6eaf5');R(15,22,1,5,me);R(9,26,13,1,te2);R(12,24,2,1,me);R(17,24,2,1,me)}),
  aureola:D('Aureola de hielo','acc','h',({R})=>{R(10,2,11,1,me);R(9,3,2,2,te);R(20,3,2,2,bl);R(10,5,11,1,te);R(14,2,3,1,bl);R(11,3,9,2,'k')}),
  astas:D('Astas heladas','ore','h',g=>{asta(me,bl)(g);g.R(6,11,3,3,bl);g.R(22,11,3,3,gr);g.R(7,12,1,1,te);g.R(23,12,1,1,te);g.R(14,9,3,2,me);g.R(20,17,3,2,te2);g.P(20,17,me)}),
  // sombreros y gorros
  gorra1:D('Gorra coral','som','h',gorra('#ff8b8b',ro)),gorra2:D('Gorra lima','som','h',gorra('#a7d64f',ve2)),gorra3:D('Gorra celeste','som','h',gorra(ci,te2)),gorra4:D('Gorra naranja','som','h',gorra(am,na)),
  rescate:D('Gorra de rescate','som','h',({R})=>{R(11,5,9,1,ro);R(10,6,11,2,ro);R(9,8,13,4,ro);R(9,12,16,1,ro2);R(9,13,13,1,'k');R(15,6,2,5,bl);R(14,7,4,3,ro);R(15,6,2,5,bl);R(13,8,6,1,bl)}),
  beanie:D('Gorro tejido','som','h',({R})=>{R(11,4,9,1,ne);R(10,5,11,2,ne);R(9,7,13,3,ne);R(12,5,1,5,gr3);R(16,5,1,5,gr3);R(9,10,13,3,gr3);for(let x=10;x<22;x+=2)R(x,10,1,3,ne);R(9,13,13,1,'k')}),
  chef:D('Gorro de chef','som','h',({R})=>{R(10,1,4,1,bl);R(17,1,4,1,bl);R(8,2,15,4,bl);R(9,6,13,1,bl);R(10,7,11,4,bl);R(12,4,1,6,gr);R(16,4,1,6,gr);R(20,3,1,7,gr);R(10,11,11,1,gr);R(10,12,11,1,'k')}),
  copa:D('Sombrero de copa','som','h',({R})=>{R(10,1,11,8,ne);R(11,2,2,5,gr3);R(10,7,11,2,ro);R(7,9,17,2,ne);R(7,9,17,1,gr3);R(9,11,13,1,'k')}),
  paja:D('Sombrero de paja','som','h',({R,P})=>{R(12,4,7,1,cr);R(11,5,9,3,cr);R(11,8,9,1,te2);R(6,9,19,2,cr);R(8,11,15,1,cr2);for(let x=7;x<25;x+=3)P(x,10,cr2);P(13,6,cr2);P(17,5,cr2);R(9,12,13,1,'k')}),
  conico:D('Sombrero de arroz','som','h',({R})=>{arr(R,3,[1,5,9,13,17,21,25],ca);arr(R,3,[1,3,5,5,7,7,7],'#c98a52');R(4,9,23,1,ca2);R(9,10,13,1,'k')}),
  vaquero:D('Sombrero vaquero','som','h',({R})=>{R(10,3,4,1,ca);R(17,3,4,1,ca);R(10,4,11,4,ca);R(14,4,3,2,ca2);R(10,7,11,1,am);R(4,8,3,1,ca);R(24,8,3,1,ca);R(5,9,21,2,ca);R(7,10,17,1,ca2);R(9,11,13,1,'k')}),
  corona:D('Corona','som','h',({R,P})=>{R(10,8,11,3,am);R(10,5,2,3,am);R(15,4,1,4,am);R(14,6,3,2,am);R(19,5,2,3,am);R(10,11,11,1,am2);P(12,9,ro);P(15,9,az);P(18,9,ve2);P(10,5,bl);P(15,4,bl);P(19,5,bl);R(10,12,11,1,'k')}),
  hongo:D('Hongo','som','h',({R})=>{R(11,1,9,1,'#f2693c');R(9,2,13,2,'#f2693c');R(7,4,17,5,'#f2693c');R(6,6,19,3,'#f2693c');R(6,9,19,1,'#c9482f');R(11,3,4,3,cr);R(18,2,3,2,cr);R(7,6,3,2,cr);R(20,6,3,2,cr);R(15,7,2,1,cr);R(9,10,13,2,cr);R(9,12,13,1,'k')}),
  boina:D('Boina','som','h',({R,P})=>{R(15,4,1,1,ro2);R(9,5,13,1,ro);R(7,6,17,3,ro);R(7,8,14,2,ro);R(8,10,14,1,ro2);R(9,6,4,1,'#ff8a90');R(9,11,13,1,'k')}),
  mago:D('Sombrero de mago','som','h',({R,P})=>{R(18,0,3,1,mo);R(16,1,4,1,mo);arr(R,2,[5,7,7,9,9,11],mo);R(10,8,11,1,am);R(5,9,21,2,mo2);R(7,9,17,1,mo);P(14,4,am);P(17,6,am);P(12,6,ci);R(9,11,13,1,'k')}),
  pirata:D('Sombrero pirata','som','h',({R,P})=>{R(12,3,7,1,ne);R(9,4,13,2,ne);R(6,6,19,3,ne);R(5,8,21,2,ne);R(6,10,19,1,am);R(14,4,3,3,bl);P(14,5,'k');P(16,5,'k');R(12,8,7,1,bl);R(9,11,13,1,'k')}),
  vikingo:D('Casco vikingo','som','h',({R})=>{R(11,4,9,1,gr);R(9,5,13,5,gr);R(15,4,1,6,am);R(9,10,13,2,am2);R(18,5,3,5,gr2);for(const[x,d]of[[7,-1],[22,1]]){R(x,7,2,3,cr);R(x+d,5,2,3,cr);R(x+2*d,2,2,4,cr);R(x+2*d,2,1,1,bl)}R(9,12,13,1,'k')}),
  aviador:D('Gorro de aviador','som','h',({R})=>{R(11,5,9,1,ca);R(9,6,13,7,ca);R(7,10,2,9,ca);R(22,10,2,9,ca2);R(9,8,13,1,ne);R(9,9,6,4,am2);R(16,9,6,4,am2);R(10,10,4,2,ci);R(17,10,4,2,ci);R(10,10,1,1,bl);R(17,10,1,1,bl);R(9,13,13,1,'k')}),
  // naturaleza y orejas
  brote:D('Brote','acc','h',({M})=>M(11,3,['gg.....gg','gGgg.gGgg','.gGg.gGg.','...gGg...','....G....','....G....'],{g:ve,G:ve2})),
  flores:D('Corona de flores','acc','h',({R,M})=>{R(8,10,15,2,ve2);R(9,9,13,1,ve);const f=(x,y,a)=>M(x,y,['.aa.','ayya','ayya','.aa.'],{a,y:am});f(6,7,rs);f(11,5,bl);f(16,5,ci);f(21,7,mo);R(10,10,1,1,ve);R(15,10,2,1,rs);R(20,10,1,1,ve)}),
  laurel:D('Laurel','acc','h',({R,P})=>{for(const[x,d]of[[8,1],[22,-1]]){for(let i=0;i<5;i++){R(d>0?x+i:x-i-1,12-i*2,2,2,i%2?ve:'#9bd45c');P(x+(d>0?i+2:-i-2),12-i*2,ve2)}}P(15,6,am);P(14,7,am);P(16,7,am)}),
  gato:D('Orejas de gato','ore','h',oreja('c',rs)),
  zorro:D('Orejas de zorro','ore','h',g=>{oreja(na,cr)(g);g.R(9,3,1,3,ne);g.R(21,3,1,3,ne);g.R(10,5,1,1,ne);g.R(20,5,1,1,ne)}),
  conejo:D('Orejas de conejo','ore','h',({R})=>{for(const x of[10,17]){R(x,1,4,8,'c');R(x+1,0,2,1,'c');R(x+1,2,2,6,rs)}}),
  elfo:D('Orejas de elfo','ore','h',({R})=>{R(6,13,3,3,'c');R(4,12,3,2,'c');R(3,11,1,1,'c');R(22,13,3,3,'s');R(24,12,3,2,'s');R(27,11,1,1,'s');R(6,14,2,1,rs);R(23,14,2,1,rs)}),
  cuernos:D('Cuernitos','ore','h',({R})=>{R(10,6,3,3,ro);R(9,3,2,4,ro);R(9,3,1,1,'#ff9aa0');R(18,6,3,3,ro);R(20,3,2,4,ro2)}),
  carnero:D('Cuernos de carnero','ore','h',({R})=>{for(const[x,d]of[[4,1],[22,-1]]){R(x,8,5,9,cr2);R(x+1,7,4,1,cr2);R(x+(d>0?2:0),10,3,5,cr);R(x+2,11,1,3,ca2);R(x+(d>0?3:1),12,1,1,ca2)}R(8,7,3,3,cr);R(20,7,3,3,cr2)}),
  ajolote:D('Branquias de ajolote','ore','h',({R})=>{for(const[y,l]of[[9,4],[13,5],[17,4]]){R(9-l,y,l,2,rs);R(9-l,y-1,2,2,rs2);R(22,y,l,2,rs);R(20+l,y-1,2,2,rs2)}}),
  // tecnología y curiosidades
  audifonos:D('Audífonos gamer','acc','h',({R})=>{R(11,5,9,2,ne);R(9,6,2,3,ne);R(20,6,2,3,ne);R(8,8,2,4,ne);R(21,8,2,4,ne);R(6,11,4,7,gr3);R(21,11,4,7,ne);R(6,13,2,3,am);R(23,13,2,3,am);R(9,18,2,1,gr3);R(10,19,3,1,gr3);R(12,18,2,1,am)}),
  visor:D('Visor VR','acc','h',({R})=>{R(8,14,15,5,ne);R(10,13,12,7,gr3);R(11,14,10,5,ne);R(12,15,8,2,ci);R(12,15,3,1,bl);R(8,15,2,2,gr2)},{oj:0}),
  pixeles:D('Lentes de píxel','acc','h',({R,P})=>{R(8,14,15,2,'k');R(10,16,5,2,'k');R(16,16,5,2,'k');R(11,18,3,1,'k');R(17,18,3,1,'k');P(11,15,bl);P(12,16,bl);P(17,15,bl);P(18,16,bl)},{oj:0}),
  astronauta:D('Casco de astronauta','acc','h',({R})=>{casco(R,'#eef1fa',gr);R(10,9,11,10,ne);R(9,11,13,7,ne);R(10,10,11,8,'#27335f');R(11,11,3,1,ci);R(11,12,1,2,ci);R(6,12,2,4,ro);R(20,5,1,2,gr2);R(20,3,2,2,am)},{oj:'#ffffff'}),
  buzo:D('Casco de buzo','acc','h',({R,P})=>{casco(R,'#d98645','#a85a2c');R(10,10,11,9,'#7a3f22');R(11,11,9,7,'#16323f');R(12,12,2,1,ci);R(13,4,5,2,'#a85a2c');P(9,8,am);P(21,8,am);P(9,18,am);P(21,18,am);R(5,12,3,4,'#a85a2c')},{oj:'#aef3ff'}),
  tele:D('Televisión','acc','h',({R,P})=>{R(7,8,17,13,gr2);R(8,7,15,1,gr2);R(7,19,17,2,gr3);R(9,10,11,8,'k');R(10,11,9,6,'#1c4a52');P(21,11,ro);P(21,13,am);R(21,15,2,1,gr3);R(21,17,2,1,gr3);R(13,5,1,2,gr3);R(12,3,1,2,gr3);R(11,2,1,1,gr);R(17,5,1,2,gr3);R(18,3,1,2,gr3);R(19,2,1,1,gr)},{oj:'#8ff5ea',ox:-1.5}),
  snorkel:D('Esnórquel','acc','h',({R})=>{R(8,14,15,1,na);R(10,13,12,6,na);R(11,14,10,4,'#a9ecf5');R(12,14,3,1,bl);R(23,5,2,13,na);R(23,5,2,2,ro);R(20,19,4,1,na)},{oj:'e'}),
  arcoiris:D('Peluca arcoíris','acc','h',({R})=>{const C=[ro,na,am,ve,az,mo];C.forEach((q,i)=>{const x=6+i*3;R(x,i%5?4:6,4,i%5?6:7,q)});R(5,10,4,4,ro);R(4,12,5,4,na);R(22,10,4,4,az);R(22,12,5,4,mo);R(9,3,5,2,na);R(17,3,5,2,ve);R(12,2,6,2,am);R(9,10,13,1,'k');R(15,17,3,2,ro)}),
  estrellas:D('Diadema de estrellas','acc','h',({R,M})=>{R(10,8,11,1,mo);R(9,9,1,2,mo);R(21,9,1,2,mo);R(12,6,1,2,gr2);R(18,6,1,2,gr2);const e=['..y..','yyyyy','.yyy.','.y.y.'];M(9,2,e,{y:am});M(17,2,e,{y:am})}),
  mono:D('Moño grande','acc','h',({R})=>{R(8,4,5,6,rs);R(7,5,1,4,rs);R(18,4,5,6,rs);R(23,5,1,4,rs);R(13,5,5,4,rs2);R(14,6,3,2,rs);R(9,6,3,1,rs2);R(19,6,3,1,rs2)}),
  // cuerpo
  bufanda:D('Bufanda','cue','b',({R})=>{R(9,20,13,3,ro);R(10,22,11,1,ro2);R(11,23,3,5,ro);R(11,27,1,1,cr);R(13,27,1,1,cr);R(11,25,3,1,ro2)},{fr:1}),
  paliacate:D('Paliacate','cue','b',({R,P})=>{R(9,18,13,2,ro);R(10,20,11,1,ro);R(12,21,7,1,ro);R(14,22,3,1,ro);P(11,19,bl);P(14,20,bl);P(17,19,bl);P(20,18,bl)},{fr:1}),
  pato:D('Flotador de pato','cue','b',({R,P})=>{R(7,23,17,5,am);R(6,24,19,3,am);R(7,27,17,1,am2);R(10,23,11,1,am2);R(22,18,5,5,am);R(23,17,3,1,am);R(27,20,2,2,na);P(25,19,'k')},{fr:1}),
  corbatin:D('Corbatín','cue','b',({R})=>{R(12,21,3,3,mo);R(17,21,3,3,mo);R(15,22,2,1,mo2);R(12,22,1,1,mo2);R(19,22,1,1,mo2)},{fr:1}),
  capa:D('Capa de héroe','cue','b',({R})=>{R(10,20,11,2,ro);R(15,21,2,1,am)},{fr:1,p:({R})=>{R(8,21,15,8,ro);R(7,24,17,5,ro);R(7,28,17,1,ro2);R(10,22,1,7,ro2);R(20,22,1,7,ro2)}}),
  alas:D('Alas','cue','b',()=>{},{p:({R})=>{for(const[x,d]of[[2,1],[22,-1]]){R(d>0?x+2:x,20,6,5,bl);R(d>0?x:x+2,18,6,4,bl);R(d>0?x+3:x+1,25,4,2,gr);R(d>0?x:x+5,22,3,1,gr)}}}),
  mochila:D('Mochila','cue','b',({R})=>{R(11,21,1,5,am2);R(19,21,1,5,am2)},{p:({R})=>{R(6,20,6,8,az);R(5,22,2,5,az2);R(7,20,4,1,az2);R(19,20,5,8,az2)}}),
  // premios que ya da el evento o el pase (mismas claves de antes)
  santa:D('Gorro navideño','som','h',({R})=>{R(12,4,8,1,ro);R(10,5,12,2,ro);R(9,7,14,3,ro);R(20,6,4,3,ro2);R(23,9,3,4,bl);R(22,8,3,2,ro2);R(8,10,15,3,bl);R(8,12,15,1,gr);R(9,13,13,1,'k')},{pr:1,v:'head:18'}),
  reno:D('Diadema de reno','ore','h',g=>{asta(ca,'#c98a52')(g);g.R(10,8,11,1,ro);g.R(6,11,3,3,ca);g.R(22,11,3,3,ca2);g.R(15,17,3,2,ro);g.P(15,17,bl)},{pr:1,v:'head:19'}),
  regalo:D('Caja de regalo','acc','h',({R})=>{R(9,4,13,7,ve);R(8,3,15,2,ve2);R(14,3,3,8,ro);R(11,1,3,2,ro);R(17,1,3,2,ro);R(14,2,3,1,ro2);R(9,11,13,1,'k')},{pr:1,v:'eyes:21'}),
  copito:D('Copo de nieve','acc','h',({M})=>M(11,1,['....a....','.a..a..a.','..a.a.a..','...aba...','aaab.baaa','...aba...','..a.a.a..'],{a:ci,b:bl}),{pr:1,v:'eyes:18'}),
  arbolito:D('Arbolito','acc','h',({R,P})=>{arr(R,1,[1,3,5,3,7,9,5,11],ve2);R(14,3,2,1,ve);R(12,5,3,1,ve);R(12,8,4,1,ve);P(15,0,am);P(15,1,am);P(14,1,am);P(16,1,am);P(17,3,ro);P(13,6,am);P(18,6,ci);P(11,8,ro);P(18,8,am)},{pr:1,v:'top:19'}),
  abrigado:D('Abrigo navideño','cue','b',({R})=>{R(9,21,13,7,ro);R(9,21,2,7,ro2);R(20,21,2,7,ro2);R(10,20,11,2,bl);R(9,27,13,1,bl);R(15,22,1,5,bl);R(10,25,11,1,ne);R(14,25,3,1,am)},{pr:1,v:'jacket:12'}),
  luces:D('Luces parpadeantes','cue','b',({R,P,t})=>{R(9,21,13,1,ve2);R(10,24,11,1,ve2);R(11,27,9,1,ve2);const C=[ro,am,ci,rs];[[10,22],[13,22],[17,22],[20,22],[11,25],[15,25],[19,25],[12,28],[17,28]].forEach(([x,y],i)=>P(x,y,C[(i+t)%4]))},{fr:1,pr:1,v:'bg:14'}),
  // disfraces: solo como recompensa
  abeja:D('Abeja','dis','f',({R})=>{R(9,9,13,2,ne);R(9,13,2,2,ne);R(20,13,2,2,ne);R(11,23,9,2,ne);R(11,27,9,1,ne);R(11,5,1,4,ne);R(10,4,2,2,ne);R(19,5,1,4,ne);R(19,4,2,2,ne);R(11,18,1,1,na);R(20,18,1,1,na)},{c:am,p:({R})=>{R(4,20,7,3,'#d8f3fa');R(3,21,6,3,'#d8f3fa');R(6,25,4,1,ne)}}),
  girasol:D('Girasol','dis','f',({R})=>{R(9,9,13,2,ca2);R(9,18,2,2,ca2);R(20,18,2,2,ca2);R(9,22,2,3,ve2);R(20,22,2,3,ve2);R(7,21,3,2,ve);R(21,21,3,2,ve)},{c:cr,cu:ve,p2:({R})=>{for(const[x,y]of[[13,4],[8,5],[18,5],[5,9],[23,9],[4,13],[24,13],[6,18],[22,18]])R(x,y,5,4,am);for(const[x,y]of[[10,7],[17,7],[7,12],[22,12],[8,17],[21,17]])R(x,y,2,2,am2)}}),
  gatonaranja:D('Gato naranja','dis','f',0,gato('#f5a14b',({R})=>{R(14,9,1,3,'#cf7326');R(16,9,1,2,'#cf7326');R(9,14,2,1,'#cf7326');R(20,14,2,1,'#cf7326');R(12,18,7,2,cr);R(13,23,5,5,cr)},cr)),
  gatogris:D('Gato gris','dis','f',0,gato('#a4abc0',({R})=>{R(14,9,1,3,'#747c96');R(16,9,1,2,'#747c96');R(9,14,2,1,'#747c96');R(20,14,2,1,'#747c96');R(12,18,7,2,'#e4e8f2')},'#747c96')),
  gatonegro:D('Gato negro','dis','f',0,Object.assign(gato('#474d68',({R})=>R(13,23,5,3,'#5d6484')),{oj:'#ffd95c'})),
  gatocalico:D('Gato calicó','dis','f',0,gato('#ffffff',({R})=>{R(9,9,5,4,na);R(9,5,3,4,na);R(18,9,4,5,'#5a4a4a');R(19,5,3,4,'#5a4a4a');R(11,24,3,4,na)},na)),
  ardilla:D('Ardilla','dis','f',g=>{oreja('c',cr)(g);g.R(9,3,1,2,'#8a4a22');g.R(21,3,1,2,'#8a4a22');g.R(11,17,9,3,cr);g.R(15,17,2,1,'#6b3a1c');g.R(13,22,5,6,cr)},{c:'#d9803f',p:({R})=>{R(3,12,6,12,'#c26a2d');R(2,14,7,8,'#c26a2d');R(5,24,6,4,'#c26a2d');R(4,14,3,7,'#e9a566')}}),
  nieve:D('Muñeco de nieve','dis','f',({R,P})=>{R(16,17,6,2,na);R(9,20,13,2,ro);R(11,22,3,3,ro);P(17,24,ne);P(17,26,ne);R(9,22,2,6,'c');R(20,22,2,6,'s');R(15,25,1,5,'c');R(10,8,11,1,ne);R(12,4,7,4,ne);R(12,7,7,1,ro)},{c:'#ffffff'}),
  robot:D('Robot','dis','f',({R,P})=>{R(8,8,15,13,'#dfe5f2');R(9,7,13,1,'#dfe5f2');R(8,19,15,2,gr);R(10,11,11,8,'#17263d');R(6,12,2,5,te);R(23,12,2,5,te2);R(15,4,1,3,gr2);R(14,3,3,2,te);R(12,23,7,3,gr2);P(13,24,te);P(15,24,am);P(17,24,ro)},{c:'#dfe5f2',oj:'#7ff3ea'}),
  alien:D('Alien','dis','f',({R,par})=>{R(11,5,1,4,'c');R(10,3,3,3,'c');R(19,5,1,4,'c');R(18,3,3,3,'c');if(par){R(11,17,4,1,'k');R(17,17,4,1,'k')}else{R(11,14,4,5,'k');R(17,14,4,5,'k');R(12,15,1,1,bl);R(18,15,1,1,bl)}R(15,20,2,1,ve2)},{c:'#a4dd57',oj:0}),
  tiburon:D('Tiburón','dis','f',({R,P})=>{R(14,4,3,2,'c');R(13,6,5,3,'c');R(10,17,11,3,bl);for(let x=11;x<21;x+=2)P(x,17,'k');R(13,22,5,6,bl);R(8,22,3,3,'s');R(20,22,3,3,'s')},{c:'#7f93bd',p:({R})=>{R(4,23,4,3,'#6a7ca6');R(3,20,3,3,'#6a7ca6');R(3,26,3,3,'#6a7ca6')}}),
  buho:D('Búho','dis','f',({R,P})=>{R(8,6,3,4,'c');R(20,6,3,4,'c');R(10,12,5,7,cr);R(16,12,5,7,cr);R(15,17,2,2,na);R(12,23,7,5,cr);for(const[x,y]of[[13,24],[16,24],[14,26],[17,26]])P(x,y,cr2);R(8,22,3,5,ca2);R(20,22,3,5,ca2)},{c:ca}),
  panda:D('Panda','dis','f',({R,P,par})=>{R(8,6,4,4,ne);R(19,6,4,4,ne);R(12,14,3,5,ne);R(11,15,5,3,ne);R(18,14,3,5,ne);R(17,15,5,3,ne);if(!par){R(13,15,1,2,bl);R(18,15,1,2,bl)}R(15,18,3,1,'k');R(9,22,2,4,ne);R(20,22,2,4,ne);R(11,21,9,2,ne);R(11,27,4,3,ne);R(16,27,4,3,ne)},{c:'#ffffff',oj:0}),
  dino:D('Dinosaurio','dis','f',({R,P})=>{for(const[x,y]of[[10,6],[14,5],[18,6]]){R(x,y+1,3,2,na);R(x+1,y,1,1,na)}R(11,18,9,2,cr);for(let x=12;x<20;x+=2)P(x,18,bl);R(13,22,5,6,cr)},{c:'#46a99c',p:({R,P})=>{R(4,25,7,3,'#46a99c');R(3,23,3,3,'#46a99c');P(5,24,na);P(7,24,na)}}),
  // disfraces de Halloween: también son solo recompensa
  calabaza:D('Calabaza','dis','f',({R})=>{R(7,10,17,9,na);R(9,8,13,12,na);R(12,8,1,12,'#cf6a24');R(18,8,1,12,'#cf6a24');R(14,5,3,3,ve2);R(11,13,3,3,'k');R(17,13,3,3,'k');R(11,17,9,2,'k');R(13,17,1,1,na);R(16,18,1,1,na)},{c:'#ffffff',oj:0}),
  parca:D('Parca','dis','f',({R,par})=>{R(12,3,7,1,ne);R(10,4,11,1,ne);R(8,5,15,2,ne);R(7,7,17,13,ne);R(8,20,15,2,ne);R(8,22,15,8,ne);R(7,25,17,5,ne);R(11,8,9,1,'k');R(10,9,11,10,'k');R(12,10,7,1,'#eef1fa');R(11,11,9,5,'#eef1fa');R(12,16,7,3,'#eef1fa');R(12,12,3,par?1:3,'k');R(16,12,3,par?1:3,'k');R(15,15,1,1,'k');for(const x of[13,15,17])R(x,17,1,2,'k');R(9,7,1,5,gr3);R(8,24,1,5,gr3)},{c:'#2c3148',oj:0}),
  fantasma:D('Fantasma','dis','f',({R})=>{R(9,21,13,7,'c');R(9,28,3,2,'c');R(14,28,3,2,'c');R(19,28,3,2,'c');R(12,28,2,2,0);R(17,28,2,2,0);R(15,19,2,2,'k')},{c:'#ffffff'})
 };
 // secciones del editor: [clave, nombre, [grupos: clave y subtítulo]]
 const GRUPOS=[['cab','Cabeza',[['som','Sombreros y gorros'],['acc','Accesorios']]],['ore','Orejas y cuernos',[['ore','']]],['cue','Cuerpo',[['cue','']]],['dis','Disfraces',[['dis','']]]];
 // lotes: varias piezas que llegan juntas en una sola holocarta (quién los recibe se define en REGALOS, js/secciones/pase.js)
 const LOTES={winterfest1:['orejeras','polar','chamarra','aureola','astas']};
 const CUERPO=['#ffffff','#c4c9d8','#5b6280','#2f3550','#f6d2b0','#c98d62','#7d4d30','#ff8b8b','#ff9ec0','#f5a14b','#ffd45c','#9bd45c','#58c9a4','#73dbe4','#6fa4f5','#a98bec'];
 const OJOS=['#1b1f33','#7a4629','#2f5fb8','#2f8f9b','#3b9455','#6f45b0','#c93a56','#d97a1f','#73dbe4','#ffc266'];
 const porV={};Object.entries(PIEZAS).forEach(([id,p])=>{p.id=id;if(p.g==='dis')p.pr=1;porV['px:'+id]=id;if(p.v)porV[p.v]=id});Object.values(LOTES).flat().forEach(id=>{PIEZAS[id].pr=1});
 // configuración segura: nada raro y nada que no sea suyo (tiene: true = todo, o Set de claves de premio)
 function limpia(o,tiene){o=o&&typeof o==='object'?o:{};const ok=(k,s)=>{const p=Object.hasOwn(PIEZAS,k)?PIEZAS[k]:null;return p&&p.s===s&&(!p.pr||tiene===true||(tiene&&(tiene.has('px:'+k)||(p.v&&tiene.has(p.v)))))?k:''};
  return{c:HEX.test(o.c||'')?o.c.toLowerCase():'#ffffff',e:HEX.test(o.e||'')?o.e.toLowerCase():K,h:ok(o.h,'h'),b:ok(o.b,'b'),f:ok(o.f,'f')}}
 // cuadro: res 0/1 (respira) · par (parpadeo) · t (para luces)
 function cuadro(s,res,par,t){const g=Array.from({length:H},()=>Array(W).fill(null)),F=s.f&&PIEZAS[s.f],ph=!F&&s.h&&PIEZAS[s.h],pb=!F&&s.b&&PIEZAS[s.b],C=F&&F.c||s.c,S=som(C),CU=F&&F.cu||C,SU=som(CU);
  const pin=(dy,c1,s1)=>{const q=c=>c==='c'?c1:c==='s'?s1:c==='k'?K:c||null,P=(x,y,c)=>{y+=dy;if(x>=0&&x<W&&y>=0&&y<H)g[y][x]=q(c)},R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};return{P,R,t:t||0,par,M:(x,y,F2,m)=>F2.forEach((f,j)=>[...f].forEach((l,i)=>{if(l!=='.')P(x+i,y+j,m[l]||l)}))}};
  const ca=pin(res,C,S),cu=pin(0,CU,SU),me=pin(res&&1,CU,SU);
  if(F){F.cola&&F.cola(cu);F.p&&F.p(me);F.p2&&F.p2(ca)}if(pb&&pb.p)pb.p(me);
  // cuerpo y piernas
  cu.R(11,22,9,6,'c');cu.R(10,23,1,3,'c');cu.R(20,23,1,3,'s');cu.R(19,22,1,6,'s');cu.R(11,28,4,2,'c');cu.R(16,28,4,2,'c');cu.R(14,28,1,2,'s');cu.R(19,28,1,2,'s');cu.R(11,21,9,1,'s');
  if(pb&&!pb.fr)pb.d(me);
  // cabeza
  ca.R(11,9,9,1,'c');ca.R(10,10,11,1,'c');ca.R(9,11,13,8,'c');ca.R(10,19,11,1,'c');ca.R(11,20,9,1,'s');ca.R(21,12,1,7,'s');ca.R(20,19,1,1,'s');if(!pb)me.R(11,21,9,1,'s');
  const oj=F?F.oj:ph?ph.oj:undefined,ox=ph&&ph.ox?Math.round(ph.ox):0,ojos=c=>{for(const x of[13,18]){if(par)ca.R(x+ox,17,2,1,c===s.e?K:c);else{ca.R(x+ox,15,2,3,c);if(c===s.e){if(c!==K)ca.R(x+ox,15,2,1,mez(c,K,.6));ca.P(x+ox,15,'#ffffff')}}}};
  if(oj===undefined)ojos(s.e);
  if(F&&F.d)F.d(ca);if(ph)ph.d(ca);
  if(F&&F.oj===undefined&&F.d)ojos(s.e);
  if(oj)ojos(oj==='e'?s.e:oj);
  if(pb&&pb.fr)pb.d(me);
  // contorno
  const o=g.map(f=>f.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!g[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[y+b]&&g[y+b][x+a]&&g[y+b][x+a]!==K))o[y][x]=K;return o}
 G.NXAV2={PIEZAS,GRUPOS,LOTES,CUERPO,OJOS,limpia,cuadro,pieza:v=>porV[v]||null,
  // lo que el admin puede dar como recompensa: [clave, nombre]
  premios:()=>Object.values(PIEZAS).filter(p=>p.pr).map(p=>[p.v||'px:'+p.id,(p.s==='f'?'Disfraz':p.s==='b'?'Cuerpo':p.g==='ore'?'Orejas':'Cabeza')+' · '+p.n])};
})(typeof window!=='undefined'?window:globalThis);
