// Inicio de sesión real (cuentas del servidor de NEXUS)
(function(){const $=id=>document.getElementById(id);
 const q=new URLSearchParams(location.search),nx=q.get('next'),NEXT=nx&&/^[a-z-]+\.html(\?[\w=&%.-]*)?$/i.test(nx)?nx:'inicio.html';
 if(q.get('pend'))msg('Tu cuenta está creada, pero el admin todavía no la activa. Vuelve a intentarlo más tarde.',1);
 const done=async t=>{try{await parent.NXSHELL.resess()}catch(e){}SND.open();$('dt').textContent=t;$('done').classList.add('on');setTimeout(()=>{location.href=NEXT},1000)};
 // ya tienes sesión: directo al inicio
 NXD.then(X=>{if(X&&X.U&&X.me&&!q.get('pend'))location.replace(NEXT)});
 $('fm').onsubmit=async e=>{e.preventDefault();const u=$('u').value.trim().toLowerCase(),p=$('p').value,n=$('n').value.trim();
  if(!u||!p||REG&&!n){msg('Completa los campos.');return shake()}
  if(REG){if(!/^[a-z0-9._]{3,20}$/.test(u)){msg('Usuario: 3 a 20 minúsculas, números, punto o _');return shake()}if(p.length<6){msg('La contraseña necesita al menos 6 caracteres');return shake()}}
  $('go').disabled=true;$('go').textContent='Conectando…';msg('');
  const j=await NXAPI(REG?{action:'register',usuario:u,mostrar:n,pass:p}:{action:'login',usuario:u,pass:p});
  $('go').disabled=false;$('go').textContent=REG?'Crear cuenta':'Iniciar sesión';
  if(!j||!j.ok){msg((j&&j.error)||'No se pudo entrar.');return shake()}
  try{localStorage.setItem('nx_tok',j.token)}catch(x){}
  if(REG){msg('Cuenta creada. El admin la activará y creará tu jugador; después podrás entrar.',1);SND.open();return}
  if(!j.pid){msg('Tu cuenta todavía no está activada por el admin. Vuelve más tarde.',1);return}
  done('Bienvenido, '+(j.nombre||j.mostrar||u))};
 // acceso de administrador: el panel completo vive en el sitio clásico
 $('adm').onclick=()=>{location.href='admin.html'};
})();
