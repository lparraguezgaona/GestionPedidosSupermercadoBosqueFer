/* Login (RIU 2) y dashboards (RIU 3, 8, 9) */
/* Login (RIU 2) */
function vLogin(){shell(`<div class="card glass" style="width:min(100%,420px);margin:auto"><h2>Ingresar</h2><label>Usuario<input id=u autocomplete=username></label><small class=err id=eu></small><label>Contraseña<input id=pw type=password autocomplete=current-password></label><small class=err id=ep></small><button class=pri id=bi style="width:100%;margin-top:16px" onclick=login()>Ingresar</button></div>`);$('#pw').onkeydown=e=>{if(e.key=='Enter')login()}}
function login(){const u=$('#u').value.trim(),p=$('#pw').value;let bad=0;$('#eu').textContent=$('#ep').textContent='';
if(!u){$('#eu').textContent='Complete este campo';bad=1}if(!p){$('#ep').textContent='Complete este campo';bad=1}if(bad)return;
const x=USERS[u];if(!x){$('#eu').textContent='El usuario no existe.';return}
if(x.p!==p){if(++fails>=3){$('#bi').disabled=true;modal('Cuenta bloqueada','Superó los 3 intentos fallidos. Contacte al administrador.')}else $('#ep').textContent=`Contraseña incorrecta. Intento ${fails} de 3.`;return}
S={r:x.r,n:x.n};sessionStorage.setItem('s',JSON.stringify(S));fails=0;go('home')}

/* Dashboards */
function vHome(){const a=S.r=='admin',c=a?[['Inventario de Productos','Ir a Productos','productos'],['Validación de Pedidos','Procesar Pedidos','procesar']]:[['Nuevo Pedido','Ir a Pedidos','pedidos'],['Historial de Pedidos','Ver Ingresados','ingresados']];
shell(`<h1 class=hi>Bienvenido, ${S.n} <span class=badge>${a?'ADMIN':'USER'}</span></h1><div class=cards>${c.map(x=>`<section class="card glass"><h2>${x[0]}</h2><button class=pri onclick="go('${x[2]}')">${x[1]}</button></section>`).join('')}</div>`)}
