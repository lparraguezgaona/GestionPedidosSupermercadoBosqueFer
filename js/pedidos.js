/* Pedidos y Pedidos Ingresados (RIU 4 y 5) */
/* Pedidos ingresados (RIU 5) */
const vIng=()=>shell(`<section class=panel style="--w2:960px"><h2>Pedidos Ingresados</h2>${tbl(oHead,oRows())}<div class=acts><button class=pri ${sel?'':'disabled'} onclick="edit=orders.find(o=>o.id===sel);go('pedidos')">Editar</button><button class=del ${sel?'':'disabled'} onclick=delO()>Eliminar</button></div></section>`);
const delO=()=>confirmar('Eliminar pedido',`¿Eliminar el pedido ${sel}?`,()=>{orders=orders.filter(o=>o.id!==sel);sel=null;route()});

/* Pedidos (RIU 4) */
const row=(c,p)=>`<tr><td><input class=q type=number min=0 max=100 value="${c}" aria-label=Cantidad></td><td class=rel><input class=pr value="${p}" placeholder="Escriba 3 letras" autocomplete=off aria-label=Producto><div class=sug></div></td><td><input class=u readonly aria-label="Valor unitario"></td><td><input class=vv readonly aria-label="Valor venta"></td></tr>`;
function vPedidos(){const o=edit||{n:'',run:'',tel:'',mail:'',dir:'',items:[]};
const F=[['nm','Nombre Completo','n'],['run','RUN','run','Ejemplo: 12.345.678-K'],['tel','Teléfono','tel','Ejemplo: +56987654321'],['mail','Correo electrónico','mail','Ejemplo: nombre@apellido.cl'],['dir','Dirección','dir']];
shell(`<section class=panel><h2>${edit?'Editar pedido '+edit.id:'Pedidos'}</h2>${F.map(([id,l,k,h])=>`<label>${l}${h?`<br><small>${h}</small>`:''}${id=='tel'?`<span class=tel><input value=+56 disabled aria-label=Código><input id=tel inputmode=numeric maxlength=9 value="${o.tel}"></span>`:`<input id=${id} value="${o[k]}" maxlength=255>`}</label><small class=err id=e-${id}></small>`).join('')}<h3>Detalle pedido</h3><div class=acts style="justify-content:flex-start;margin:0 0 8px"><button class=pri style="height:36px" onclick=addRow()>Agregar fila</button><button style="height:36px" onclick=delRow()>Eliminar fila</button></div><small class=err id=e-rows></small>${tbl(['Cant.','Producto','Valor unitario','Valor venta'],`<tbody id=rows>${[...o.items,...Array(Math.max(0,5-o.items.length)).fill({c:'',p:''})].map(i=>row(i.c,i.p)).join('')}</tbody>`).replace(/<tbody><tbody/,'<tbody').replace('</tbody></tbody>','</tbody>')}<p class=r><b>Total:</b> <output id=tt>$0</output></p><div class=acts><button onclick="edit=null;go('pedidos')">Borrar</button><button class=pri onclick=enviar()>Enviar</button></div></section>`);
$('#run').oninput=e=>e.target.value=e.target.value.toUpperCase();scr();$('#rows').oninput=e=>{if(e.target.classList.contains('pr'))sug(e.target);calc()};calc()}
function sug(i){const v=i.value.trim().toLowerCase(),d=i.nextElementSibling;d.innerHTML=v.length<3?'':prods.filter(p=>p.e&&p.q>0&&p.n.toLowerCase().includes(v)).map(p=>`<div>${p.n}</div>`).join('');d.onclick=e=>{if(e.target.tagName=='DIV'){i.value=e.target.textContent;d.innerHTML='';calc()}}}
function calc(){let t=0;$$('#rows tr').forEach(r=>{const p=prods.find(x=>x.n===r.querySelector('.pr').value&&x.e&&x.q>0),q=+r.querySelector('.q').value||0,s=p?q*p.v:0;r.querySelector('.u').value=p?money(p.v):'';r.querySelector('.vv').value=p?money(s):'';t+=s});$('#tt').textContent=money(t)}
const scr=()=>$('#rows').closest('.tw').classList.toggle('scroll',$$('#rows tr').length>10);
const addRow=()=>{$('#rows').insertAdjacentHTML('beforeend',row('',''));scr()};
function delRow(){const r=$$('#rows tr'),l=r[r.length-1];if(r.length>1&&!l.querySelector('.q').value&&!l.querySelector('.pr').value){l.remove();calc();scr()}else modal('No se puede eliminar','Se conserva al menos una fila y no se eliminan productos ya ingresados.')}
function enviar(){const f=i=>$('#'+i).value.trim(),E={};
if(!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+$/.test(f('nm')))E.nm='Ingrese solo letras (obligatorio)';
if(!/^\d{1,2}\.\d{3}\.\d{3}-[\dK]$/.test(f('run')))E.run='Use el formato 12.345.678-K';
if(!/^\d{9}$/.test(f('tel')))E.tel='Ingrese 9 dígitos, por ejemplo 987654321';
if(!/^\S+@\S+\.\S+$/.test(f('mail')))E.mail='Correo inválido';
if(!f('dir'))E.dir='Campo obligatorio';
const items=$$('#rows tr').map(r=>({c:+r.querySelector('.q').value,p:r.querySelector('.pr').value})).filter(i=>i.c>0&&prods.some(p=>p.n===i.p&&p.e&&p.q>0));
if(!items.length)E.rows='Agregue al menos un producto válido con cantidad.';if($$('.q').some(i=>+i.value>100))E.rows='La cantidad máxima por producto es 100.';
['nm','run','tel','mail','dir','rows'].forEach(k=>{$('#e-'+k).textContent=E[k]||'';const i=$('#'+k);i&&i.classList.toggle('bad',!!E[k])});
if(Object.keys(E).length)return modal('Revise el formulario','Hay campos obligatorios pendientes o con formato inválido.');
const d={n:f('nm'),run:f('run'),tel:f('tel'),mail:f('mail'),dir:f('dir'),items},ed=!!edit;
ed?Object.assign(edit,d):orders.push({id:'PED-00'+(++N),...d});
modal('Pedido enviado',`El pedido fue ${ed?'actualizado':'ingresado'} correctamente.`,[['Aceptar',()=>{edit=null;go('ingresados')},'pri']])}
