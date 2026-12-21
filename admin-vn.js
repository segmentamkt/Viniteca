const VNO=(function crearDistintivo(){
  const paises = {
    it:'Italia', fr:'Francia', pe:'Perú', ar:'Argentina', pt:'Portugal', us:'Estados Unidos'
  };
  const alias = {usa:'us', eeuu:'us', estadosunidosdeamerica:'us', unitedstates:'us', italy:'it', france:'fr'};
  const clave = s => s.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');
  const indices = new Map(Object.entries(alias));
  for(const [k,pais] of Object.entries(paises)){
    indices.set(k,k);
    indices.set(clave(pais),k);
  }
  const paisesDe = valor => [...new Set(String(valor||'').split(/\s*(?:\/|,|;|\||\+|·)\s*/).map(v=>v.trim()).filter(Boolean))];
  // Fotos originales con bandera impresa. Una foto nueva recibe su propia insignia.
  const impresas={
    it:new Set([25,37,38,39,71,72,73,75,76,77,79,80,81,83,84,85,92,93,105,106,109,111,112,115,132,133,134,136,137,138,139,140,141,142,143,144,145,146,148,149,150,151,152,153,155,167,168,169,170,171,173,174,238,303,305,307,316,317,319,323,349,351,353,356,357,358,360,361,624,626,628,630,632,633,635,637,639,641,643,645,647,649,659,661,663,683,697,703,705,707,709,711,713,715,719,721,723,727,731,734,737,741,751,755,757,759,763,802,805,824,825,827,829,831,834,843,845,849,853,855,859,861,863,865,875,887,889,892,910,912,916,920,922,964,973,974,975,976,977,978,979,980,982,983,984,985,1041,1046,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1073,1075,1077,1080,1081,1083,1090,1094,1102,1103,1106,1107,1108,1109,1130,1132,1135]),
    fr:new Set([24,40,41,58,59,68,69,87,90,95,119,129,271,290,620,781,785,787,789,791,793,965,966,967,968,969,970,972,1092,1126,1127,1128]),
    ar:new Set([44,45,104,113,252,276,277,284,287,549,553,559,561,563,564,566,568,570,572,820,1131]),
    pe:new Set([47,48,116,126,161,162,163,164,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125]),
    pt:new Set([31,123]),
    us:new Set([89,97,100,101,102,255,1089])
  };
  function origen(valor,foto){
    const codigos = [...new Set(paisesDe(valor).map(pais=>indices.get(clave(pais))))];
    // No mostrar una bandera única para un pack cuyo segundo origen se desconoce.
    if(!codigos.length || codigos.includes(undefined))return {clase:'',sello:'',nombre:''};
    const nombres=codigos.map(c=>paises[c]);
    const nombre=nombres.join(' · ');
    const referencia=/^\/?(?:mini|fotos)\/(\d+)(?:-home_default)?\.(?:png|jpg|webp)$/i.exec(foto||'');
    const impresa=codigos.length===1 && !!referencia && impresas[codigos[0]].has(Number(referencia[1]));
    const banderas=impresa?'':codigos.map(c=>'<i class="vn-flag vn-flag-'+c+'" aria-hidden="true"></i>').join('');
    const texto=codigos.length>1?codigos.length+' países':codigos[0]==='us'?'EE. UU.':nombre;
    const clase=' vn-frame vn-pais-'+codigos.join('-')+(codigos.length>1?' vn-varios':impresa?' vn-impresa':'');
    const sello='<span class="vn-origin" role="img" aria-label="Origen: '+nombre+'" title="'+nombre+'">'+banderas+'<span>'+texto+'</span></span>';
    return {clase,sello,nombre,banderas,impresa};
  }
  return {origen,paisesDe};
})();
(()=>{
'use strict';
const $=(q,p=document)=>p.querySelector(q),$$=(q,p=document)=>[...p.querySelectorAll(q)],app=$('#app'),dlg=$('#editor'),esc=VN.esc,fmt=x=>Number(x).toLocaleString('es-PE'),money=x=>'S/ '+(x/100).toFixed(2),norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(), join=(a,f)=>a.map(f).join(''),date=s=>new Date(s).toLocaleString('es-PE',{timeZone:'America/Lima',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}),csv=s=>'"'+(/^[\s]*[=+\-@]/.test(s)?"'":'')+String(s).replaceAll('"','""')+'"',cash=s=>Math.round(Number(s)*100),abs=p=>'/'+p.replace(/^\//,'');
const paths={
 wine:'M7 3h10l1 6a6 6 0 1 1-12 0zM6.3 8h11.4M12 15v6M8 21h8',box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',stock:'M3 5h18v4H3zM5 9v11h14V9M10 13h4',tag:'M3 3h9l10 10-9 9L3 12zM8 8h.01',chart:'M4 20V10m7 10V4m7 16v-7M2 20h20',bag:'M5 7h14l2 14H3zM9 10V5a3 3 0 0 1 6 0v5',person:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',users:'M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2M16 4a4 4 0 0 1 0 7m2 3q4 1 4 7',brush:'M3 4h18v7H3zM3 8h18M5 11v3h5v5a2 2 0 0 0 4 0v-5h5v-3',time:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2',key:'M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3M12 14v3',logout:'M10 4H4v16h6M8 12h13m-5-5 5 5-5 5',new:'M12 4v16M4 12h16',close:'M6 6l12 12M6 18L18 6',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',up:'M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',menu:'M3 5h18M3 12h18M3 19h18',external:'M14 4h6v6M20 4L10 14M10 5H4v15h15v-6',warn:'M12 2l10 18H2zM12 9v4m0 3v.5',ok:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 6-6',out:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M5 5l14 14',magic:'M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M19 1v6m-3-3h6',reset:'M3 11a9 9 0 1 1 2 7M3 5v6h6',save:'M3 4h15l3 3v14H3zM7 4v6h9V4m-9 17v-8h10v8',eye:'M2 12Q12-4 22 12 12 28 2 12M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0'};
const svg=(n,k=17)=>`<svg width="${k}" height="${k}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]||''}"/></svg>`;
const stamp=`<div class="stamp"><svg viewBox="0 0 42 53" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M3 4h36l-4 21-14 17L7 25ZM8 10l13 26 13-26M15 10h12v7a6 6 0 0 1-12 0ZM21 23v6m-6-14h12M10 48h22"/></svg><div>LA VINITECA<small>MIRAFLORES · PERÚ</small></div></div>`;
const button=(a,t,ic='',cl='btn',extra='')=>`<button type="button" class="${cl}" data-act="${esc(a)}" ${extra}>${ic?svg(ic):''}${esc(t)}</button>`,ico=(a,t,n,off=false)=>button(a,'',n,'icon',`aria-label="${esc(t)}" title="${esc(t)}" ${off?'disabled':''}`),pill=(s,k='')=>`<span class="pill ${k}">${esc(s)}</span>`,
 fld=(label,body,cl='')=>`<label class="field ${cl}">${esc(label)}${body}</label>`,
 field=(n,label,v='',type='text',attrs='',cl='')=>fld(label,`<input type="${type}" name="${n}" value="${esc(v)}" ${attrs}>`,cl),
 check=(n,label,on=false)=>`<label class="check"><input name="${n}" type="checkbox" ${on?'checked':''}>${esc(label)}</label>`,
 options=(o,v)=>join(Object.entries(o),([k,s])=>`<option value="${esc(k)}" ${String(v)===k?'selected':''}>${esc(s)}</option>`),
 select=(n,l,o,v,cl='')=>fld(l,`<select name="${n}">${options(o,v)}</select>`,cl),
 area=(n,l,v='',max=8000,cl='span')=>fld(l,`<textarea name="${n}" maxlength="${max}">${esc(v)}</textarea>`,cl),
 box=(title,body)=>`<section class="box pad"><h3 class="minihead">${esc(title)}</h3><div class="stack">${body}</div></section>`,
 empty=(h,p,actions='')=>`<div class="empty">${svg('wine',30)}<h3>${esc(h)}</h3><p>${esc(p)}</p>${actions}</div>`,
 head=(h,p,actions='')=>`<div class="head"><div><h1>${esc(h)}</h1><p class="sub">${esc(p)}</p></div><div class="actions">${actions}</div></div>`,
 table=(headers,body,cl='')=>`<div class="scroll"><table class="${cl}"><thead><tr>${join(headers,h=>'<th>'+esc(h)+'</th>')}</tr></thead><tbody>${body}</tbody></table></div>`,
 kpi=(title,value,label,icon,action='')=>`<${action?'button data-act="'+action+'"':'div'} class="kpi"><span>${svg(icon)}${esc(title)}</span><b>${esc(value)}</b>${label?'<small>'+esc(label)+'</small>':''}</${action?'button':'div'}>`;
const local=location.hostname==="127.0.0.1";
const roles={admin:'Administrador',catalogo:'Catálogo',ventas:'Ventas'},labels={productos:['Productos','box'],inventario:['Inventario','stock'],promociones:['Promociones','tag'],diseno:['Diseño de tienda','brush'],pedidos:['Pedidos','bag'],clientes:['Clientes','person'],estadisticas:['Estadísticas','chart'],usuarios:['Usuarios','users'],historial:['Historial','time'],cuenta:['Mi cuenta','key']};
let S,seed,D,P,tab='productos',search='',status='all',cat='',sort='id',page=1,editPics=[],edited=null,editorSubmit,timeout,busy=false,activation='',lines=[],designPics=[],lastFocus,dirty=false,mode='',part='all';
const canEdit=()=>S.me.role!=='ventas',canSell=()=>S.me.role!=='catalogo',owner=()=>S.me.role==='admin',
 allowed=k=>({usuarios:owner(),historial:owner(),promociones:canEdit(),diseno:canEdit(),pedidos:canSell(),clientes:canSell(),estadisticas:canSell()})[k]??true;
const alertFor=p=>p.hidden?'hidden':(!p.available||p.stock<p.min)?'out':p.stock<=(p.threshold??5)?'low':'ok',
 statuses={ok:['Disponible','ok'],out:['Sin disponibilidad','bad'],low:['Stock bajo','warn'],hidden:['Oculto','']},
 statusOf=p=>pill(...statuses[alertFor(p)]),category=p=>D.categories[p.category]?.name||'Sin categoría activa',productBy=id=>P?.get(+id);
function toast(t,error=false){const e=$('#toast');e.className=error?'error':'';e.textContent=t;clearTimeout(timeout);timeout=setTimeout(()=>e.textContent='',4800)}
function report(e){const t=e.message||String(e),err=dlg.open?$('.err',dlg):$('#loginError');if(err){err.textContent=t;err.scrollIntoView({block:'nearest'})}else toast(t,true)}
async function api(op,data){
 const r=await fetch('/gestion/'+op,{method:data?'POST':'GET',cache:'no-store',credentials:'same-origin',headers:{'X-Viniteca':'panel',...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(25000)});
 let x;try{x=await r.json()}catch{throw Error('El servicio no está disponible. Vuelve a intentarlo.')}
 if(!r.ok||!x.ok){if(r.status===401&&S){S=null;dlg.close();login('Vuelve a iniciar sesión.')}throw Error(x.error||'No se pudo completar la operación.')}return x;
}
function login(msg=''){
 document.body.classList.remove('open');activation=location.hash.startsWith('#activar=')?location.hash.slice(9):activation;
 if(location.hash.startsWith('#activar='))history.replaceState(null,'',location.pathname);
 app.innerHTML=`<div class="login"><div class="scene">${stamp}<div><div class="sectionlabel">Administración de tienda</div><div class="serif">La Viniteca<br>de Miraflores.</div></div></div><div class="signin"><form id="login">${stamp}<div class="kicker">Acceso privado · La Viniteca${local?" · Local":""}</div><h1>${activation?'Activa tu cuenta':'Iniciar sesión'}</h1><p>${activation?'Confirma tu correo y crea una contraseña de al menos 12 caracteres.':'Usa tu cuenta de administrador o de equipo.'}</p>
 ${field('email','Correo electrónico','','email','autocomplete="username" required maxlength="180" placeholder="nombre@empresa.com"')}
 ${field('pass',activation?'Nueva contraseña':'Contraseña','','password','required autocomplete="'+(activation?'new-password':'current-password')+'" maxlength="72" '+(activation?'minlength="12"':''))}
 ${activation?field('confirm','Repite tu contraseña','','password','autocomplete="new-password" required'):''}
 <div class="err" id="loginError" role="alert">${esc(msg)}</div><button class="btn primary wide" type="submit">${activation?'Activar y entrar':'Entrar al panel'} ${svg('next')}</button>
 <div class="pair"><a class="textbtn" href="/">← Volver a la tienda</a>${activation?button('noactivation','Iniciar sesión','','textbtn'):button('help','¿Primer acceso?','','textbtn')}</div><p id="loginHelp" class="small" hidden>${local?'En este Mac, abre Abrir-Viniteca.command y pulsa «Activar mi cuenta» en la ventana de primer acceso. También puedes abrir el archivo privado Activar-Viniteca.html.':'Usa el enlace de activación privado que te compartió el administrador.'} Si tienes una invitación del equipo, usa el enlace de Usuarios.</p></form></div></div>`;
 $('#login').onsubmit=async ev=>{ev.preventDefault();const f=ev.target,b=$('button[type=submit]',f),v=Object.fromEntries(new FormData(f));if(activation&&v.pass!==v.confirm)return report(Error('Las contraseñas no coinciden.'));b.disabled=true;try{await api(activation?'activar':'entrar',{email:v.email.trim(),pass:v.pass,code:activation});activation='';await load()}catch(e){report(e)}finally{b.disabled=false}};
}
async function load(){
 const x=await api('estado');
 if(!seed)seed=await fetch('/catalogo-base.json').then(r=>r.json());
 setState(x);render();
}
function setState(x){S=x;D=VN.merge(seed,S,true);P=new Map(D.products.map(p=>[p.id,p]))}
function close(force=false){if(!force&&dirty&&!confirm('¿Descartar los cambios sin guardar?'))return;dlg.close();dlg.innerHTML='';dirty=false;editorSubmit=null;lastFocus?.focus?.({preventScroll:true})}
function modal(name,body,submit,label='Guardar',extra='',drawer=false){
 if(!dlg.open)lastFocus=document.activeElement;
 dirty=false;editorSubmit=submit;dlg.className=drawer?'drawer':'';
 dlg.innerHTML=`<form id="details"><div class="pair modalhead"><h2 id="dialog-title">${esc(name)}</h2>${ico('close','Cerrar','close')}</div><div class="bodyform">${body}<div class="err" role="alert"></div></div><footer class="pair modalfoot"><div>${extra}</div><div class="actions">${button('close',submit?'Cancelar':'Cerrar') }${submit?'<button type="submit" class="btn primary">'+svg('save')+esc(label)+'</button>':''}</div></footer></form>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
dlg.addEventListener('cancel',e=>{e.preventDefault();if(!busy)close()});
dlg.addEventListener('input',()=>dirty=!!editorSubmit);
dlg.addEventListener('submit',async e=>{e.preventDefault();if(busy||!editorSubmit)return;const b=$('button[type=submit]',dlg);busy=b.disabled=true;try{await editorSubmit(Object.fromEntries(new FormData(e.target)),e.target)}catch(err){report(err)}finally{busy=b.disabled=false}});
async function save(op,value,message='Cambios guardados'){
 const data=await api('guardar',{op,value,revision:S.revision});setState(data);close(true);render();toast(message);return data
}
function render(){
 if(!S)return;
 const from=location.hash.slice(1);tab=Object.hasOwn(labels,from)&&allowed(from)?from:'productos';
 const section=(title,keys)=>`<div class="sectionlabel">${title}</div>`+join(keys.filter(allowed),k=>`<a href="#${k}" class="navitem ${tab===k?'active':''}">${svg(labels[k][1],18)}${labels[k][0]}</a>`);
 app.innerHTML=`<aside>${stamp}<nav>${section('Tienda',['productos','inventario','promociones','diseno'])}${canSell()?section('Operación',['pedidos','clientes','estadisticas']):''}${section('Configuración',['usuarios','historial','cuenta'])}</nav><div class="who"><div class="avatar">${esc(S.me.email.slice(0,2).toUpperCase())}</div><div class="clip" title="${esc(S.me.email)}"><div class="clip">${esc(S.me.email.split('@')[0])}</div><small>${roles[S.me.role]}</small></div>${ico('exit','Cerrar sesión','logout')}</div></aside>
 <div class="workspace"><div class="top"><div class="crumb">${button('menu','','menu','icon mobile','aria-label="Abrir menú"')}<span>La Viniteca</span>${svg('next',12)}<b>${labels[tab][0]}</b></div><div class="actions">${local?'<span class="env">Local</span>':''}${ico('reload','Actualizar datos','reset')}<a class="btn" target="_blank" rel="noopener" href="/">Ver tienda ${svg('external',15)}</a></div></div><main></main></div>`;
 ({productos:catalog,inventario:catalog,promociones:promos,diseno:design,pedidos:orders,clientes:clients,estadisticas:stats,usuarios:users,historial:log,cuenta:account})[tab]();
}
function main(html){$('main').innerHTML=html}
function go(){if(!S && location.hash.startsWith('#activar=')){login();return}search='';status='all';cat='';part='all';page=1;sort='id';document.body.classList.remove('open');if(S){if(dlg.open)close(true);render();window.scrollTo(0,0)}}
function categoryOptions(){return Object.fromEntries(Object.entries(seed.categories).map(([id,x])=>[id,x.name]))}
function query(text){return `<label class="query">${svg('search')}<input id="query" type="search" aria-label="Buscar" value="${esc(search)}" placeholder="${esc(text)}"></label>`}
function catalog(){
 const st=tab==='inventario',a=D.products,active=a.filter(p=>!p.hidden),n=k=>a.filter(p=>alertFor(p)===k).length;
 const cats=Object.entries(categoryOptions()).sort((a,b)=>a[1].localeCompare(b[1],'es'));
 main(head(st?'Inventario':'Productos',st?'Control de existencias, mínimos de venta y alertas.':(local?'Los cambios se guardan en este Mac. Usa «Ver tienda» para revisarlos.':'Gestiona las fichas que aparecen en tu tienda y en asesoría.'),button('csv','Exportar','down')+(canEdit()?button('new','Nuevo producto','new','btn primary'):''))+
 `<div class="kpis">${kpi(st?'Unidades': 'Publicados',fmt(st?active.reduce((t,p)=>t+p.stock,0):active.length),st?'Stock en catálogo':'En la tienda',st?'stock':'box','filter:active')}${kpi('Disponibles',fmt(n('ok')+n('low')),'Cumplen el mínimo','ok','filter:available')}${kpi('Stock bajo',fmt(n('low')),'Hasta el límite de alerta','warn','filter:low')}${kpi('Sin disponibilidad',fmt(n('out')),'Agotados o bajo mínimo','out','filter:out')}</div>
 <section class="box"><div class="tabs">${join([['all','Todos'],['active','Publicados'],['low','Stock bajo'],['out','No disponibles'],['sale','En oferta'],['hidden','Ocultos']],([v,n])=>button('filter:'+v,n,'',status===v?'selected':''))}</div>
 <div class="controls">${query('Buscar por producto, referencia o ID')}<select aria-label="Categoría" id="cat"><option value="">Todas las categorías</option>${join(cats,([k,v])=>`<option value="${k}" ${k===cat?'selected':''}>${esc(v)}</option>`)}</select><select aria-label="Ordenar por" id="sort">${options({id:'Más recientes',name:'Nombre A–Z',stock:'Menor stock',expensive:'Mayor precio',cheap:'Menor precio'},sort)}</select></div><div id="rows"></div></section>`);rows();
}
function filtered(){
 const q=norm(search);
 return D.products.filter(p=>(!cat||p.category==cat||p.groups.includes(+cat)||cat==='2')&&(!q||norm([p.id,p.ref,p.name,p.brand,...Object.values(p.features)].join(' ')).includes(q))&&({all:true,active:!p.hidden,available:['ok','low'].includes(alertFor(p)),sale:p.price<p.base&&!p.hidden}[status]??(alertFor(p)===status))).sort(({id:(a,b)=>b.id-a.id,name:(a,b)=>a.name.localeCompare(b.name,'es'),stock:(a,b)=>a.stock-b.stock,cheap:(a,b)=>a.price-b.price,expensive:(a,b)=>b.price-a.price})[sort]);
}
function pname(p,a){return `<button class="pname" data-act="${a}:${p.id}"><img class="mini" src="${esc(abs(p.thumb))}" alt=""><span>${esc(p.name)}<small>#${p.id}${p.ref?' · '+esc(p.ref):''}${p.featured?' · Destacado':''}</small></span></button>`}
function rows(){
 const st=tab==='inventario',l=filtered(),total=l.length,pages=Math.max(1,Math.ceil(total/12));page=Math.min(pages,Math.max(1,page));const slice=l.slice((page-1)*12,page*12);
 $('#rows').innerHTML=!total?empty('No hay coincidencias','Prueba con otra categoría o palabra.',button('clear','Limpiar filtros')):table(['Producto',st?'Alerta':'Categoría',st?'Mínimo':'Precio','Stock','Estado',''],join(slice,p=>`<tr><td>${pname(p,st?'quantity':'edit')}</td><td>${st?fmt(p.threshold??5):esc(category(p))}</td><td class="num">${st?p.min:money(p.price)+(p.price<p.base?'<del>'+money(p.base)+'</del>':'')}</td><td>${canEdit()?button('quantity:'+p.id,fmt(p.stock),'','textbtn'):fmt(p.stock)}</td><td>${statusOf(p)}</td><td>${ico((st?'quantity:':'edit:')+p.id,(canEdit()?'Editar ':'Ver ')+p.name,canEdit()?'edit':'eye')}</td></tr>`),'product-table')+`<div class="foot"><span>${(page-1)*12+1}–${Math.min(total,page*12)} de ${fmt(total)}</span><div class="actions">${ico('prev','Anterior','prev',page===1)} ${page} / ${pages} ${ico('next','Siguiente','next',page===pages)}</div></div>`
}
function exportList(){
 let entries=[['ID','Referencia','Producto','Categoría','Precio PEN','Precio base PEN','Stock','Mínimo','Alerta','Estado','URL'],...filtered().map(p=>[p.id,p.ref,p.name,category(p),(p.price/100).toFixed(2),(p.base/100).toFixed(2),p.stock,p.min,p.threshold??5,statuses[alertFor(p)][0],p.hidden?'':location.origin+'/#'+p.url])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+join(entries,r=>r.map(csv).join(';')+'\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Viniteca-'+new Date().toISOString().slice(0,10)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function plain(s){const t=document.createElement('template');t.innerHTML=String(s||'').replace(/<br\s*\/?>|<\/(?:p|li|div)>/gi,'\n');return t.content.textContent.trim()}
const stockFields=p=>field('stock','Existencias',p.stock,'number','min="0" max="1000000" required')+field('min','Mínimo por compra',p.min,'number','min="1" max="99999" required')+field('threshold','Avisar al llegar a',p.threshold??5,'number','min="0" max="99999" required');
function quantity(p){
 if(!canEdit())return product(p);
 modal('Ajustar inventario',`<div class="row"><img class="mini" src="${esc(abs(p.thumb))}" alt=""><div class="grow"><b>${esc(p.name)}</b><small>${p.stock} unidades actuales</small></div>${statusOf(p)}</div><div class="twocol">${stockFields(p)}${field('reason','Motivo del ajuste','','text','maxlength="150" placeholder="Ej. Llegada de cajas"')}</div><p class="small">${local?'Solo cambia las existencias de la copia local.':'Solo cambia las existencias de la nueva tienda.'} El inventario de PrestaShop se mantiene separado.</p>`,v=>save('stock',{id:p.id,stock:+v.stock,min:+v.min,threshold:+v.threshold,reason:v.reason},'Inventario actualizado'),'Guardar ajuste');
}
function drawPics(){
 $('#photos').innerHTML=join(editPics,(pic,i)=>`<div><img class="${i===0?'cover':''}" src="${esc(abs(pic))}" alt="Foto ${i+1}"><div>${i?ico('first:'+i,'Usar como principal','up'):'<small>Principal</small>'}${ico('remove:'+i,'Quitar foto','close')}</div></div>`)+(editPics.length<8?`<label class="upload">${svg('up')} Añadir fotos <input id="photosInput" hidden type="file" accept="image/jpeg,image/png,image/webp" multiple></label>`:'')
}
const featureKeys=['País','Región','Bodega','Cepa','Color','Añada','Alcohol','Tamaño'];
function product(existing){
 const p=existing||{id:0,name:'',ref:'',brand:'',category:11,stock:0,min:1,available:true,pics:[],base:0,sell:0,features:{},short:'',long:'',groups:[]};edited=p;editPics=[...p.pics];
 const show=existing&&!p.hidden?`<a class="textbtn" target="_blank" rel="noopener" href="/#${esc(p.url)}">Ver ficha ${svg('external',15)}</a>`:'';
 if(!canEdit())return modal('Ficha de producto',`<div class="row"><img class="mini" src="${esc(abs(p.thumb))}" alt=""><strong>${esc(p.name)}</strong>${statusOf(p)}</div><div class="pair"><b>${money(p.price)}</b>${p.stock} unidades</div><p>${esc(plain(p.short))}</p>${show}`);
 const categories=categoryOptions();if(!categories[p.category])categories[p.category]='Categoría original inactiva';
 const originalShort=plain(p.short).replace(/\r\n?/g,'\n'),originalLong=plain(p.long).replace(/\r\n?/g,'\n');
 const identity=field('name','Nombre del producto',p.name,'text','required maxlength="190"','span')+field('ref','Referencia / SKU',p.ref,'text','maxlength="75"')+field('brand','Marca',p.brand,'text','maxlength="90"')+select('category','Categoría principal',categories,p.category,'span');
 const amount=field('base','Precio anterior o regular (S/)',p.base?(p.base/100).toFixed(2):'','number','min="0.01" step="0.01" max="1000000" required')+field('price','Precio de venta (S/)',p.sell&&p.sell<p.base?(p.sell/100).toFixed(2):'','number','min="0.01" step="0.01" max="1000000" placeholder="Opcional"');
 const content=box('Datos del producto',`<div class="twocol">${identity}</div><div class="actions">${check('public','Publicado',!p.hidden&&!!existing)}${check('featured','En destacados',p.featured??[270,68,163,260,268,263,43,230,231,232,234,235].includes(p.id))}${check('available','Permitir la compra',p.available)}</div>`)+
 box('Fotos',`<div class="gallery" id="photos"></div><small>La primera es la portada. Hasta 8 fotos JPG, PNG o WebP de 2 MB cada una.</small>`)+
 box('Precio e inventario',`<div class="twocol">${amount}${stockFields(p)}${field('bundle','Contenido del pack',p.bundle||'','text','maxlength="240" placeholder="Ej. 2 botellas y 1 copa"')}</div>${p.sale?'<p>Promoción activa · '+esc(p.sale)+'</p>':''}<p class="small">Los nuevos productos y precios diferentes a los originales se confirman por WhatsApp. Cada pack tiene su propio stock.</p>`)+
 box('Ficha técnica',`<div class="twocol">${join(featureKeys,(k,i)=>field('feature'+i,k,p.features[k]||'','text','maxlength="180"'))}</div>`)+
 box('Descripción',`<div class="actions">${button('draft','Crear borrador con la ficha','magic')}${button('ia','Preparar para ChatGPT','external','textbtn')}</div><div id="draft" hidden class="note"></div>${area('shortText','Resumen',originalShort,5000)}${area('longText','Descripción completa',originalLong,12000)}<small>Si editas la descripción, se guarda como texto y reemplaza los bloques e imágenes de ese texto. Las fotos de la galería se conservan.</small>`)+
 box('Vista previa',`<div class="flex" id="miniPreview"></div>${show}`);
 modal(p.id?'Editar producto':'Nuevo producto',content,async v=>{
  if(!editPics.length)throw Error('Añade al menos una foto.');if(v.price&&cash(v.price)>cash(v.base))throw Error('La oferta supera el precio regular.');
  const out={id:p.id,name:v.name.trim(),ref:v.ref.trim(),brand:v.brand.trim(),category:+v.category,base:cash(v.base),price:cash(v.price||v.base),min:+v.min,threshold:+v.threshold,stock:+v.stock,available:!!v.available,featured:!!v.featured,hidden:!v.public,bundle:v.bundle.trim(),pics:editPics,features:Object.fromEntries(featureKeys.map((k,i)=>[k,v['feature'+i].trim()]).filter(([k,x])=>x||p.features[k]))};
  if(originalShort!==v.shortText.trim()||!p.id)out.shortText=v.shortText.trim();
  if(originalLong!==v.longText.trim()||!p.id)out.longText=v.longText.trim();
  if(out.category!==p.category||p.extra!==undefined)out.extra=out.category===p.category?p.extra:[];
  await save('producto',out,out.hidden?'Guardado sin publicar':local?'Producto guardado en la tienda local':'Producto publicado en la nueva tienda');
 },'Guardar producto',p.id?button('hide:'+p.id,p.hidden?'Republicar':'Ocultar producto',p.hidden?'eye':'out','textbtn danger'):'',true);
 drawPics();updateMini()
}
function updateMini(){
 if(!$('#miniPreview'))return;const v=Object.fromEntries(new FormData($('#details')));
 const insignia=VNO.origen(v.feature0,editPics[0]);
 $('#miniPreview').className='flex'+insignia.clase;
 $('#miniPreview').innerHTML=insignia.sello+(editPics[0]?`<img class="mini" src="${esc(abs(editPics[0]))}" alt="">`:'')+`<div class="grow"><b>${esc(v.name||'Nuevo producto')}</b><div>${VN.prices(cash(v.base),cash(v.price||v.base))}</div><small>${v.stock||0} unidades</small></div>${v.public?pill('Para publicar','ok'):pill('Oculto')}`;
}
async function upload(files,isBanner=false){
 if(files.length>8-editPics.length&&!isBanner)throw Error('Puedes subir hasta ocho fotos.');
 if(!files.length)return;
 const f=$('#details'),b=$('button[type=submit]',f);busy=b.disabled=true;$('.err',dlg).textContent='Cargando imágenes…';
 try{for(const file of files){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>2097152)throw Error('Selecciona archivos JPG, PNG o WebP de hasta 2 MB.');
  const data=await new Promise((ok,bad)=>{let r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=()=>bad(Error('No se pudo abrir la foto.'));r.readAsDataURL(file)});
  const result=await api('foto',{data});
  if(isBanner){designPics[0]=result.path;updateSlide()}else{editPics.push(result.path);drawPics();updateMini()}
  dirty=true
 }}finally{busy=b.disabled=false;$('.err',dlg).textContent=''}
}
async function draft(ai){
 const f=$('#details'),v=Object.fromEntries(new FormData(f)),parts=featureKeys.map((k,i)=>[k,v['feature'+i]]).filter(a=>a[1]);
 if(!v.name.trim())throw Error('Escribe primero el nombre del producto.');
 const text=[v.name.trim()+(v.brand?' de '+v.brand:'')+'.', [v.feature1,v.feature0].filter(Boolean).join(', '),...parts.filter(([k])=>!['Región','País','Bodega'].includes(k)).map(([k,x])=>k+' · '+x)].filter(Boolean).join('  ');
 const copy='Redacta una descripción comercial de 45 palabras en español de Perú para La Viniteca. Usa solo los siguientes datos de producto. No inventes notas, puntajes, añadas, ofertas ni beneficios de salud. Entrega solo la descripción.\\n'+JSON.stringify({producto:v.name,marca:v.brand,datos:Object.fromEntries(parts),contenido:v.bundle,descripcion:v.shortText});
 const b=$('#draft');b.hidden=false;
 if(ai){b.innerHTML='Copia la instrucción y pégala en ChatGPT. Revisa el resultado antes de guardar.'+area('prompt','Instrucción para ChatGPT',copy,8500)+'<div class="actions">'+button('copyPrompt','Copiar instrucción')+'<a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Abrir ChatGPT ↗</a></div>';return}
 b.innerHTML='<p>'+esc(text)+'</p>'+button('useDraft','Usar este resumen','','textbtn');
}
function promos(){
 const state=S.offers||[];const sales=D.products.filter(p=>!p.hidden&&p.price<p.base);
 main(head('Promociones','Las fechas se aplican en hora de Lima.',button('promo','Nueva promoción','new','btn primary'))+`<div class="stack">${box('Campañas y cupones',state.length?join(state,r=>`<div class="row"><div class="grow"><b>${esc(r.name)}</b><small>${r.kind==='coupon'?'Cupón '+esc(r.code):r.product?esc(productBy(r.product)?.name):r.target?esc(D.categories[r.target]?.name):'Todo el catálogo'} · ${r.percent}% · ${r.from||'Hoy'} a ${r.to||'sin fecha final'}</small></div>${VN.active(r)?pill('Activa','ok'):pill(r.enabled?'Fuera de fecha':'Pausada')}${ico('promo:'+r.id,'Editar promoción','edit')}</div>`):empty('Sin campañas adicionales','Los descuentos de las fichas se muestran a continuación. El mejor precio prevalece y los cupones se confirman por WhatsApp.'))}
 ${box('Precios especiales · '+sales.length,join(sales,p=>`<div class="row">${pname(p,'edit')}<div class="grow"></div>${VN.prices(p.base,p.price)}</div>`))}</div>`)
}
function promo(id){
 const r=S.offers.find(x=>x.id===id)||{enabled:true,percent:10},cats={0:'Todo el catálogo',...categoryOptions()};
 modal('Promoción',`<div class="twocol">${field('name','Nombre',r.name,'text','required maxlength="90"','span')}${select('kind','Tipo',{sale:'Descuento automático',coupon:'Cupón de carrito'},r.kind)}${field('percent','Descuento (%)',r.percent,'number','min="1" max="90" required')}${field('code','Código de cupón',r.code||'','text','placeholder="Solo para cupones" maxlength="24" pattern="[A-Za-z0-9_\\x2D]{3,24}"','span')}${select('target','Categoría del descuento',cats,r.target||0,'span')}${field('product','ID de un producto específico (opcional)',r.product||'','number','min="1"','span')}${field('from','Comienza',r.from||'','date')}${field('to','Finaliza',r.to||'','date')}</div>${check('enabled','Habilitar campaña',r.enabled)}<p class="small">El ID de producto tiene prioridad sobre la categoría. El cupón se aplica al subtotal del carrito y se confirma por WhatsApp.</p>`,v=>{
 if(v.product&&!productBy(v.product))throw Error('No hay un producto con ese ID.');
 if(v.to&&v.from&&v.to<v.from)throw Error('Revisa las fechas.');
 if(v.kind==='coupon'&&!v.code)throw Error('Ingresa el código.');
 return save('promo',{id:id||0,name:v.name.trim(),kind:v.kind,code:v.kind==='coupon'?v.code.toUpperCase():'',percent:+v.percent,enabled:!!v.enabled,target:v.kind==='sale'&&!v.product?+v.target:0,product:v.kind==='sale'?+v.product:0,from:v.from,to:v.to});
 });
}
function design(){
 const l=D.look;main(head('Diseño de tienda','Personaliza la portada sin tocar el código.',button('theme','Editar apariencia','brush','btn primary'))+
 `<div class="stack">${box('Carrusel de portada',join(D.slides,(s,i)=>`<div class="row"><img class="slidepic" src="${esc(abs(s.pic==='imagenes/0fe0f018c5d1e654.PNG'?'assets/portada-v11.jpg':s.pic))}" alt=""><div class="grow"><b>${esc(s.name)}</b><small>${esc(s.button)}</small></div>${button('slide:'+i,'Editar','edit')}</div>`))}${box('Identidad visual',`<div class="flex"><input aria-label="Color actual" disabled type="color" style="width:48px" value="${esc(l.color||'#78233f')}"><p>${esc(l.color||'#78233f')} · ${esc(l.font||'original')} · ${l.motion==='off'?'Carrusel manual':'Carrusel automático'}</p></div>`)}</div>`)
}
const blocks={trust:'Beneficios',quotes:'Opiniones',mosaic:'Mosaico de categorías',discounts:'Promociones',faq:'Preguntas frecuentes'};
function theme(){
 const l=D.look;modal('Apariencia',`<div class="twocol">${field('color','Color principal',l.color||'#78233f','color')}${select('font','Tipografía de títulos',{original:'Abril y cursiva',editorial:'Georgia',limpia:'Roboto',clasica:'Abril'},l.font)}${select('motion','Movimiento',{auto:'Carrusel automático',off:'Manual, sin animaciones'},l.motion,'span')}</div>${box('Secciones visibles',join(Object.entries(blocks),([k,v])=>check(k,v,!l.hide?.includes(k))))}`,v=>save('look',{color:v.color,font:v.font,motion:v.motion,hide:Object.keys(blocks).filter(k=>!v[k])}),'Aplicar cambios');
}
function updateSlide(){
 if(!$('#previewSlide'))return;let v=Object.fromEntries(new FormData($('#details')));
 $('#previewSlide').innerHTML=`<img src="${esc(abs(designPics[0]==='imagenes/0fe0f018c5d1e654.PNG'?'assets/portada-v11.jpg':designPics[0]))}" alt=""><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p><span style="background:${esc(D.look.color||'#78233f')}">${esc(v.button)}</span>`
}
function slide(i){
 const s=D.slides[i];designPics=[s.pic];const links=Object.fromEntries([...Object.values(D.categories),...D.products.filter(p=>!p.hidden)].map(p=>[p.url,p.name]));links[s.url]??=s.url;
 modal('Editar portada',`<div class="sample" id="previewSlide"></div><label class="upload">${svg('up')}Cambiar imagen · Máximo 2 MB<input type="file" id="banner" accept="image/png,image/jpeg,image/webp" hidden></label>${field('name','Título',s.name,'text','required maxlength="100"')}${area('desc','Texto',s.desc,240)}${field('button','Botón',s.button,'text','required maxlength="48"')}${select('url','Destino del botón',links,s.url)}`,v=>save('slide',{i,name:v.name,button:v.button,desc:v.desc,url:v.url,pic:designPics[0]}),'Publicar portada');updateSlide()
}
const phases={pendiente:'Pendiente',confirmado:'Confirmado',despachado:'Despachado',entregado:'Entregado',cancelado:'Cancelado'},pay={pendiente:'Por cobrar',pagado:'Pagado',reembolsado:'Reembolsado'},channels={whatsapp:'WhatsApp',tienda:'Tienda física',web:'Web',otro:'Otro'};
const buyer=id=>S.clients.find(c=>c.id===+id)?.name||'Sin cliente',actionOrder=()=>button('order','Registrar pedido','new','btn primary');
function orders(){
 main(head('Pedidos','Registra las ventas de tus canales y sigue cada entrega.',actionOrder())+
 `<div class="box"><div class="controls">${query('Buscar por número o cliente')}<select id="phase" aria-label="Estado del pedido">${options({all:'Todos los estados',...phases},part)}</select></div><div id="orders"></div></div>`);orderRows()
}
function orderRows(){
 const l=S.orders.filter(o=>(part==='all'||part===o.status)&&norm([o.id,buyer(o.client),o.note].join(' ')).includes(norm(search)));
 $('#orders').innerHTML=l.length?table(['Pedido','Cliente','Total','Pago','Estado',''],join(l,o=>`<tr><td><b>#${o.id}</b><br><small>${date(o.created)}</small></td><td>${esc(buyer(o.client))}<br><small>${channels[o.channel]}</small></td><td class="num">${money(o.total)}</td><td>${pill(pay[o.payment],o.payment==='pagado'?'ok':'warn')}</td><td>${phases[o.status]}</td><td>${button('order:'+o.id,'Abrir','','textbtn')}</td></tr>`)):empty('Sin pedidos en esta vista','Puedes registrar los que recibas por WhatsApp, web o tienda física. Este registro no importa pedidos históricos ni procesa cobros.')
}
const sum=arr=>arr.reduce((s,x)=>s+x,0);
function order(id,clientId){
 const o=S.orders.find(x=>x.id===id);lines=o?o.lines.map(l=>({...l})):[];
 if(!o&&!S.clients.length){client(0,true);return}
 const cs=Object.fromEntries(S.clients.map(x=>[x.id,x.name+' · '+x.phone]));
 const details=o?`<div class="row"><div class="grow"><b>${esc(buyer(o.client))}</b><small>${channels[o.channel]} · ${date(o.created)}</small></div><b>${money(o.total)}</b></div>`:
 `<div class="twocol">${select('client','Cliente',cs,clientId||S.clients[0].id,'span-m')}${select('channel','Canal',channels,'whatsapp','span-m')}</div><div class="flex"><label class="field grow">Buscar producto<input id="orderQuery" list="items" placeholder="Nombre o ID"><datalist id="items">${join(D.products.filter(p=>!p.hidden&&p.available&&p.stock>=p.min),p=>`<option value="${p.id} · ${esc(p.name)}">${money(p.price)}</option>`)}</datalist></label>${button('line','Añadir','new')}</div>`;
 modal(o?'Pedido #'+o.id:'Registrar pedido',details+`<div id="lines"></div><div class="twocol">${select('status','Entrega',phases,o?.status||'pendiente')}${select('payment','Pago',pay,o?.payment||'pendiente')}${field('tracking','Guía de despacho',o?.tracking||'','text','maxlength="110"','span')}${area('note','Notas del pedido',o?.note||'',700)}</div><p class="note">Al confirmar, despachar o entregar se descuenta el inventario una sola vez. Al cancelar se repone. El estado del pago es un registro manual.</p>`,v=>{
 if(!lines.length)throw Error('Añade un producto.');return save('pedido',{id:o?.id||0,client:o?.client||+v.client,channel:o?.channel||v.channel,lines:lines.map(l=>({id:l.id,qty:l.qty,price:l.price})),status:v.status,payment:v.payment,note:v.note,tracking:v.tracking},'Pedido guardado')
 },'Guardar pedido','',true);orderLines(!!o)
}
function orderLines(fixed=false){
 $('#lines').innerHTML=join(lines,(l,i)=>`<div class="row"><div class="grow">${esc(l.name)}<small>${money(l.price)} por unidad</small></div>${fixed?'× '+l.qty:`<input aria-label="Unidades" data-qty="${i}" style="width:78px" required type="number" value="${l.qty}" min="${productBy(l.id).min}" max="${productBy(l.id).stock}">`}<b>${money(l.price*l.qty)}</b>${fixed?'':ico('delLine:'+i,'Quitar producto','close')}</div>`)+`<div class="pair row"><b>Total</b><strong class="money">${money(sum(lines.map(l=>l.qty*l.price)))}</strong></div>`
}
function clients(){
 main(head('Clientes','Datos de contacto e historial de pedidos registrados aquí.',button('client','Nuevo cliente','new','btn primary'))+`<div class="box"><div class="controls">${query('Buscar por nombre, correo o teléfono')}</div><div id="clients"></div></div>`);clientRows()
}
function clientRows(){
 const a=S.clients.filter(c=>norm([c.name,c.phone,c.email].join(' ')).includes(norm(search)));
 $('#clients').innerHTML=a.length?table(['Nombre','Teléfono','Pedidos','Total cobrado',''],join(a,c=>{const o=S.orders.filter(o=>o.client===c.id&&o.status!=='cancelado');return `<tr><td>${esc(c.name)}<br><small>${esc(c.email)}</small></td><td>${esc(c.phone)}</td><td>${o.length}</td><td class="num">${money(sum(o.filter(x=>x.payment==='pagado').map(x=>x.total)))}</td><td>${ico('client:'+c.id,'Ver cliente','edit')}${ico('sale:'+c.id,'Registrar pedido del cliente','bag')}</td></tr>`})):empty('Sin clientes en esta vista','Registra un cliente para poder asociar su primer pedido.')
}
function client(id,pending=false){
 const c=S.clients.find(x=>x.id===id)||{},hist=S.orders.filter(o=>o.client===c.id);
 modal(c.id?'Datos del cliente':pending?'Primero registra el cliente':'Nuevo cliente',`<div class="twocol">${field('name','Nombre',c.name,'text','required maxlength="120"','span')}${field('phone','Teléfono',c.phone,'tel','required maxlength="25"','span-m')}${field('email','Correo opcional',c.email,'email','maxlength="150"','span-m')}${field('address','Dirección de entrega',c.address,'text','maxlength="280"','span')}${area('note','Próxima gestión y notas',c.note||'',750)}</div>${hist.length?box('Pedidos',join(hist,o=>`<div class="pair"><b>#${o.id} · ${date(o.created)}</b>${phases[o.status]} · ${money(o.total)}</div>`)):''}`,async v=>{await save('cliente',{...v,id:c.id||0},'Cliente guardado');if(pending)order(0,S.clients[0].id)},pending?'Guardar y seguir':'Guardar cliente');
}
function stats(){
 const l=S.orders.filter(o=>o.status!=='cancelado'),paid=l.filter(o=>o.payment==='pagado'),total=sum(paid.map(x=>x.total)),by={};
 for(const o of paid)for(const i of o.lines){by[i.id]??={n:i.name,q:0,v:0};by[i.id].q+=i.qty;by[i.id].v+=i.qty*i.price}
 const top=Object.values(by).sort((a,b)=>b.v-a.v).slice(0,8);
 main(head('Estadísticas','Acumulado de los pedidos registrados en este panel. Excluye cancelaciones.',actionOrder())+`<div class="kpis">${kpi('Ventas cobradas',money(total),'Pagos registrados','chart')}${kpi('Pedidos',fmt(l.length),'Sin cancelaciones','bag')}${kpi('Ticket medio',paid.length?money(Math.round(total/paid.length)):'—','Órdenes pagadas','tag')}${kpi('Tasa de pago',l.length?Math.round(100*paid.length/l.length)+' %':'—','Pagados / pedidos','ok')}</div><div class="split">${box('Más vendidos',top.length?join(top,(r,i)=>`<div><div class="pair"><b>${esc(r.n)}</b><span class="num">${money(r.v)}</span></div><div class="bar"><i style="width:${100*r.v/top[0].v}%"></i></div><small>${r.q} unidades</small></div>`):empty('Aún sin ventas cobradas','Los productos se ordenarán por el importe pagado.'))}${box('Ventas por canal',join(Object.entries(channels),([k,v])=>`<div class="pair"><b>${v}</b><span>${money(sum(paid.filter(x=>x.channel===k).map(x=>x.total)))}</span></div>`)+'<p class="small">Para medir conversión de visitas a compras haría falta vincular las sesiones y los pagos de la tienda.</p>')}</div>`)
}
function users(){
 main(head('Usuarios','Controla quién puede administrar la tienda.',button('user','Nuevo usuario','new','btn primary'))+`<div class="box">${table(['Correo','Rol','Acceso',''],join(S.users,u=>`<tr><td>${esc(u.email)}</td><td>${roles[u.role]}</td><td>${u.disabled?pill('Inactivo'):u.pending?pill('Por activar','warn'):pill('Activo','ok')}</td><td>${u.id===S.me.id?'Tu cuenta':button('user:'+u.id,'Gestionar','','textbtn')}</td></tr>`))}</div><br><p class="small">Catálogo puede editar fichas, inventario, diseño y ofertas. Ventas puede consultar productos y gestionar clientes y pedidos. Administración tiene acceso completo.</p>`)
}
function user(id){
 const u=S.users.find(x=>x.id===id)||{};
 modal(u.id?'Gestionar acceso':'Nuevo usuario',field('email','Correo de acceso',u.email,'email','required maxlength="170" '+(u.id?'readonly':''))+select('role','Permisos',roles,u.role||'ventas')+check('enabled','Acceso habilitado',!u.disabled)+(u.id?check('reset','Generar nuevo enlace e invalidar la contraseña anterior'):'')+'<p class="note">Comparte el enlace de activación de un solo uso por un canal privado. Caduca en 24 horas. El sistema no envía correos.</p>',async v=>{
 const data=await save('usuario',{id:u.id||0,email:v.email,role:v.role,disabled:!v.enabled,reset:!!v.reset},'Permisos actualizados');
 if(data.invitation)modal('Activar cuenta',field('invite','Enlace de un solo uso',location.origin+'/admin#activar='+data.invitation,'text','readonly')+button('copyLink','Copiar enlace')+'<p>Al cerrar esta ventana el enlace no volverá a mostrarse.</p>')
 },'Guardar acceso')
}
function log(){main(head('Historial','Últimos movimientos del equipo.')+'<div class="box">'+(S.history.length?table(['Cuándo','Usuario','Operación'],join(S.history,x=>`<tr><td>${date(x.at)}</td><td>${esc(x.who)}</td><td>${esc(x.action)}</td></tr>`)):empty('Todavía no hay cambios','Aquí se registrarán las modificaciones del equipo.'))+'</div>')}
function account(){main(head('Mi cuenta',S.me.email,button('exit','Cerrar sesión','logout'))+box('Acceso',`<div class="pair">${roles[S.me.role]}${button('pass','Cambiar contraseña','key')}</div><p class="small">${local?'Los cambios los ves en la tienda de este Mac. No se han publicado en Internet.':'Los cambios de este panel corresponden a viniteca.vercel.app.'} PrestaShop conserva su catálogo independiente.</p>`))}
function pass(){modal('Cambiar contraseña',field('current','Contraseña actual','','password','autocomplete="current-password" required')+field('pass','Nueva contraseña','','password','autocomplete="new-password" minlength="12" maxlength="72" required')+field('repeat','Confirmar contraseña','','password','autocomplete="new-password" required'),async v=>{if(v.pass!==v.repeat)throw Error('Las contraseñas no coinciden.');await save('clave',{current:v.current,pass:v.pass},'Contraseña actualizada')})}
document.addEventListener('input',e=>{
 let t=e.target;if(t.id==='query'){search=t.value;page=1;(tab==='clientes'?clientRows:tab==='pedidos'?orderRows:rows)()}
 if(t.closest('dialog')){updateMini();updateSlide()}
});
document.addEventListener('change',async e=>{
 const t=e.target;try{
 if(t.id==='cat'){cat=t.value;page=1;rows()}if(t.id==='sort'){sort=t.value;page=1;rows()}if(t.id==='phase'){part=t.value;orderRows()}
 if(['photosInput','banner'].includes(t.id))await upload([...t.files],t.id==='banner');
 if(t.hasAttribute('data-qty')){if(!t.reportValidity())return;lines[+t.dataset.qty].qty=+t.value;orderLines(false)}
 }catch(err){report(err)}
});
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]');
 if(!el){if(e.target.closest('aside a'))document.body.classList.remove('open');if(document.body.classList.contains('open')&&!e.target.closest('aside'))document.body.classList.remove('open');return}
 if(busy)return;
 const [a,b]=el.dataset.act.split(':'),id=Number(b||0),p=productBy(id);
 try{switch(a){
 case 'help':$('#loginHelp').hidden=!$('#loginHelp').hidden;break;
 case 'noactivation':activation='';login();break;
 case 'exit':await api('salir',{});S=D=P=null;history.replaceState(null,'','/admin');login();break;
 case 'reload':await load();toast('Datos actualizados');break;
 case 'menu':document.body.classList.toggle('open');break;
 case 'close':close();break;
 case 'clear':go();break;
 case 'filter':status=b;page=1;catalog();break;
 case 'prev':case 'next':page+=a==='prev'?-1:1;rows();$('.controls').scrollIntoView({block:'start'});break;
 case 'csv':exportList();break;
 case 'edit':product(p);break;
 case 'quantity':quantity(p);break;
 case 'new':product();break;
 case 'first':editPics.unshift(...editPics.splice(id,1));dirty=true;drawPics();updateMini();break;
 case 'remove':editPics.splice(id,1);dirty=true;drawPics();updateMini();break;
 case 'draft':case 'ia':await draft(a==='ia');break;
 case 'useDraft':$('[name="shortText"]').value=$('#draft p').textContent;dirty=true;$('#draft').hidden=true;break;
 case 'copyPrompt':case 'copyLink':{let f=$(a==='copyPrompt'?'[name="prompt"]':'[name="invite"]');f.select();await navigator.clipboard.writeText(f.value);el.textContent='Copiado';break}
 case 'hide':if(confirm((p.hidden?'¿Volver a publicar ':'¿Ocultar de la tienda ')+p.name+'? Los demás cambios sin guardar se descartarán.'))await save('ocultar',{id,hidden:!p.hidden},p.hidden?'Producto publicado':'Producto oculto');break;
 case 'promo':promo(id);break;case 'slide':slide(id);break;case 'theme':theme();break;
 case 'client':client(id);break;case 'sale':order(0,id);break;case 'order':order(id);break;
 case 'line':{let q=$('#orderQuery'),item=productBy(parseInt(q.value))||D.products.find(p=>norm(p.name)===norm(q.value));
 if(!item||item.hidden||!item.available||item.stock<item.min)throw Error('Selecciona un producto disponible.');
 const line=lines.find(l=>l.id===item.id);if(line){if(line.qty>=item.stock)throw Error('La cantidad supera las existencias.');line.qty++}else lines.push({id:item.id,name:item.name,price:item.price,qty:item.min});
 q.value='';$('.err',dlg).textContent='';dirty=true;orderLines(false);break}
 case 'delLine':lines.splice(id,1);dirty=true;orderLines(false);break;
 case 'user':user(id);break;case 'pass':pass();break;
 }}catch(err){report(err)}
});
window.addEventListener('hashchange',go);
(async()=>{try{if(location.hash.startsWith('#activar='))return login();const r=await api('sesion');if(r.auth)await load();else login()}catch{login('No se pudo conectar con el administrador. Intenta nuevamente en unos minutos.')}})()
})();
