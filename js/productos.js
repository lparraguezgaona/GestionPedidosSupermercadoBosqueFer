/* Productos y formularios (RIU 6, 6.1-6.3) */
/* Productos (RIU 6, 6.1, 6.2, 6.3) */
const vProd=()=>shell(`<section class=panel style="--w2:960px"><h2>Productos</h2>${tbl(['','N° prod','Nombre del producto','Cantidad','Valor unitario','Estado'],prods.map(p=>{const on=p.e&&p.q;return `<tr>${chk(p.id)}<td>${p.id}</td><td>${p.n}</td><td>${p.q}</td><td class=r>${money(p.v)}</td><td><span class="badge st ${on?'':'off'}">${on?'Habilitado':'Deshabilitado'}</span></td></tr>`}).join(''))}<div class=acts><button class=pri onclick="ep=null;go('producto')">Ingresar</button><button ${sel?'':'disabled'} onclick="ep=prods.find(p=>p.id===sel);go('producto')">Editar</button><button class=del ${sel?'':'disabled'} onclick=delP()>Eliminar</button></div></section>`);
const delP=()=>confirmar('Eliminar producto',`¿Eliminar el producto ${sel} del catálogo?`,()=>{prods=prods.filter(p=>p.id!==sel);sel=null;route()});
function vForm(){const p=ep||{id:'',n:'',q:'',v:'',e:1},use=ep&&inUse(ep);ST.e=p.e;
shell(`<section class=panel style="--w2:480px"><h2>${ep?'Editar':'Ingresar'} Producto</h2>${[['pid','Producto Número','id','Ej: PRD-0105',ep],['pn','Nombre','n','Ej: Arroz Integral 1kg'],['pq','Cantidad','q','Ej: 50'],['pv','Valor','v','$0',use||(ep&&!ep.e)]].map(([i,l,k,ph,ro])=>`<label>${l}<input id=${i} value="${p[k]}" placeholder="${ph}" ${ro?'readonly':''}></label><small class=err id=e-${i}></small>`).join('')}${use?'<small>El valor no se puede editar: el producto está en pedidos ingresados.</small>':''}<label>Estado</label><div class=seg id=sg></div><div class=acts style="justify-content:space-between"><button onclick=clr()>Borrar</button><span class=acts style="margin:0"><button onclick=back()>Volver</button><button class=pri onclick=saveP()>Guardar</button></span></div></section>`);
segE();$('#pq').oninput=()=>{if($('#pq').value.trim()==='0'){ST.e=0;segE()}}}
const segE=()=>{$('#sg').innerHTML=[['Habilitado',1],['Deshabilitado',0]].map(([l,v])=>`<button class="${ST.e==v?'on':''}" onclick="setE(${v})">${l}</button>`).join('')};
const inUse=p=>orders.some(o=>o.items.some(i=>i.p===p.n));
function setE(v){if(!v&&ep&&inUse(ep))return modal('No se puede deshabilitar','El producto está siendo usado en pedidos.');if(v&&$('#pq').value.trim()==='0'){modal('Cantidad en cero','Un producto sin stock queda Deshabilitado.');v=0}ST.e=v;segE()}
const clr=()=>confirmar('Borrar datos','¿Desea vaciar los campos del formulario?',()=>{['pid','pn','pq','pv'].forEach(i=>{if(!$('#'+i).readOnly)$('#'+i).value=''});ST.e=1;segE()});
const back=()=>confirmar('Volver','Se perderán los cambios sin guardar.',()=>go('productos'));
function saveP(){const g=i=>$('#'+i).value.trim(),E={},v=g('pv').replace(/[$.]/g,'');
if(!/^PRD-\d{4}$/.test(g('pid')))E.pid='Use el formato PRD-0105';else if(!ep&&prods.some(p=>p.id===g('pid')))E.pid='Ese número ya existe';
if(!g('pn'))E.pn='Campo obligatorio';
if(!/^\d+$/.test(g('pq')))E.pq='Ingrese un entero mayor o igual a 0';
if(!(+v>0))E.pv='Ingrese un valor mayor a 0';
['pid','pn','pq','pv'].forEach(k=>$('#e-'+k).textContent=E[k]||'');
if(Object.keys(E).length)return modal('Revise el formulario','Corrija los campos indicados.');
const d={id:g('pid'),n:g('pn'),q:+g('pq'),v:+v,e:+g('pq')?ST.e:0};
if(ep){const old=ep.n;Object.assign(ep,d);orders.forEach(o=>o.items.forEach(i=>{if(i.p===old)i.p=d.n}))}else prods.push(d);
modal('Producto guardado','Los cambios se guardaron correctamente.',[['Aceptar',()=>go('productos'),'pri']])}
