/* Estado, utilidades, modal, rutas y plantilla HEAD/FOOT */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],money=n=>'$'+n.toLocaleString('es-CL');
const USERS={user:{p:'user123',r:'user',n:'Juan Pérez'},admin:{p:'admin123',r:'admin',n:'Administrador'}};
const MENU={user:[['home','Home'],['pedidos','Pedidos'],['ingresados','Pedido Ingresado']],admin:[['home','Home'],['productos','Productos'],['procesar','Procesamiento de Pedido']]};
const OK={user:['home','pedidos','ingresados'],admin:['home','productos','producto','procesar','paso2']};
let S=JSON.parse(sessionStorage.getItem('s')||'null'),fails=0,sel=null,edit=null,ep=null,view='',ST={},N=102;
let prods=[{id:'PRD-0101',n:'Arroz Grano Largo 1kg',q:45,v:1490,e:1},{id:'PRD-0102',n:'Aceite Maravilla 900ml',q:18,v:2890,e:1},{id:'PRD-0103',n:'Harina Sin Polvos 1kg',q:0,v:1090,e:0},{id:'PRD-0104',n:'Leche Entera Tetra 1L',q:82,v:1150,e:1}];
let orders=[{id:'PED-00101',n:'Carlos Mendoza',run:'12.345.678-K',tel:'912345678',mail:'c.mendoza@email.com',dir:'Av. Siempre Viva 742',items:[{c:6,p:'Leche Entera Tetra 1L'},{c:3,p:'Aceite Maravilla 900ml'}]},{id:'PED-00102',n:'Andrea Silva',run:'18.765.432-1',tel:'987654321',mail:'andrea.silva@email.com',dir:'Avenida Las Encinas 450, Talca',items:[{c:2,p:'Arroz Grano Largo 1kg'}]}];
const price=n=>(prods.find(p=>p.n===n)||{v:0}).v,tot=o=>o.items.reduce((a,i)=>a+i.c*price(i.p),0);
const go=v=>{sel=null;location.hash==='#/'+v?route():location.hash='#/'+v};

function modal(t,m,b=[['Aceptar',null,'pri']]){const el=$('#m');el.innerHTML=`<div class=box role=dialog aria-modal=true><h3>${t}</h3><p>${m}</p><div class=acts>${b.map((x,i)=>`<button class="${x[2]||''}" data-i=${i}>${x[0]}</button>`).join('')}</div></div>`;el.hidden=false;el.onclick=e=>{const i=e.target.dataset.i;if(i==null)return;el.hidden=true;b[i][1]&&b[i][1]()}}
const confirmar=(t,m,fn)=>modal(t,m,[['Cancelar'],['Confirmar',fn,'pri']]);

function route(){view=location.hash.slice(2)||'home';
if(!S)view='login';else if(view==='login')view='home';
else if(!OK[S.r].includes(view)){view='home';location.hash='#/home';modal('Acceso restringido','Su perfil no tiene acceso a esa vista. Se le redirigió a su Home.')}
if(view!='pedidos')edit=null;if(view!='producto')ep=null;
({login:vLogin,home:vHome,pedidos:vPedidos,ingresados:vIng,productos:vProd,producto:vForm,procesar:vProc,paso2:vPaso2})[view]()}

function shell(h){const act={producto:'productos',paso2:'procesar'}[view]||view,m=S?MENU[S.r]:[];
$('#app').innerHTML=`<header class=glass><div><b class=logo>BOSQUEFER</b>${S?`<nav>${m.map(([v,l])=>`<a href="#/${v}" class="${v==act?'on':''}">${l}</a>`).join('')}</nav>`:''}</div>${S?'<button class=out onclick=logout() aria-label="Cerrar sesión" title="Cerrar sesión">⎋</button>':''}</header><main>${h}</main><footer class=glass><nav>${m.map(([v,l])=>`<a href="#/${v}">${l}</a>`).join('')}</nav><small>© 2026 Bosquefer. Todos los derechos reservados.</small><span class=soc><a href="https://facebook.com" target=_blank rel=noopener aria-label=Facebook>f</a><a href="https://instagram.com" target=_blank rel=noopener aria-label=Instagram>ig</a><a href="https://linkedin.com" target=_blank rel=noopener aria-label=LinkedIn>in</a></span></footer>`}
const logout=()=>confirmar('Cerrar sesión','¿Desea cerrar su sesión?',()=>{S=null;sessionStorage.removeItem('s');go('login')});

/* Utilidades de tabla compartidas */
const tbl=(h,r)=>`<div class=tw><table><thead><tr><th>${h.join('</th><th>')}</th></tr></thead><tbody>${r}</tbody></table></div>`;
const chk=id=>`<td><input type=checkbox class=ck ${sel===id?'checked':''} onchange="sel=this.checked?'${id}':null;route()" aria-label="Seleccionar ${id}"></td>`;
const oRows=()=>orders.map(o=>`<tr>${chk(o.id)}<td>${o.id}</td><td>${o.n}</td><td>${o.mail}</td><td>+56${o.tel}</td><td class=r>${money(tot(o))}</td></tr>`).join('')||'<tr><td colspan=6>No hay pedidos.</td></tr>';
const oHead=['','N° pedido','Nombre completo','Correo','Teléfono','Total'];
