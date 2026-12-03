// Holocartas: los premios reales del Núcleo del evento se agregan a su rareza.
NXD.then(X=>{if(!X)return;const core=(X.D.events||[]).flatMap(e=>e.core||[]);if(!core.length)return;
 const IC={marco:'🖼️',fondo:'🌌',efecto:'✨',emblema:'🔰',color:'🎨',borde:'⭕',avatar:'🤖',reliquias:'💎',titulo:'🏷️'},TN={marco:'Marco de perfil',fondo:'Fondo de tarjeta',efecto:'Efecto de perfil',emblema:'Emblema',color:'Color de nombre',borde:'Margen de foto',avatar:'Pieza de robot',reliquias:'Reliquias',titulo:'Título'};
 core.forEach(c=>{if(!LOOT[c.rar])return;LOOT[c.rar].unshift([c.type==='emblema'&&c.v?c.v:IC[c.type]||'🎁',c.type==='reliquias'?(c.v||'')+' Reliquias':c.name,TN[c.type]||c.type])});
});
