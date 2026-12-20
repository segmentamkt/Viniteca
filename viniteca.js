'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const D=JSON.parse($('#datos').textContent),C=D.categories, P=Object.fromEntries(D.products.map(x=>[x.id,x])), docs=D.pages,posts=D.posts;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const VN=(()=>{
const pen=new Intl.NumberFormat('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
function soles(c){return 'S/\u00a0'+pen.format(c/100)}
function prices(previous,actual){
 const pair=Number.isSafeInteger(previous)&&Number.isSafeInteger(actual)&&previous>actual&&actual>0;
 const old=pair?'<span class="vn-before"><del aria-label="Antes '+soles(previous)+'">'+soles(previous)+'</del><mark>Ahorras '+soles(previous-actual)+'</mark></span>':'';
 return '<span class="vn-prices">'+old+'<b class="price" aria-label="Precio de venta '+soles(actual)+'">'+soles(actual)+'</b></span>';
}
return {prices,soles};
})();
const money=VN.soles;
const ids=list=>list.map(x=>P[x]).filter(Boolean);
const prices=p=>VN.prices(p.base,p.price);
const art=name=>'imagenes/'+(name.includes('.')?name:name+'.png');
const img=(src,alt='',cls='',eager=false)=>`<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="${eager?'eager':'lazy'}">`;
const url=t=>'#'+esc(t.url);
const link=(obj,title,cls='')=>`<a class="${cls}" href="${url(obj)}">${esc(title||obj.name||obj.title)}</a>`;
const join=(arr,cb)=>arr.map(cb).join('');
const paths={
 cart:'M1 2h2.7l3.2 14h13l3-10H5M7 16l-1 2h14M9 21a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 21a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 account:'M17.5 7a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0M2 22c1-12.5 19-12.5 20 0',
 gift:'M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8C0 8 7 0 10 5l2 3c12 0 5-8 2-3z',
 glass:'M5 2h6l.5 7a3.5 3.5 0 0 1-7 0zM8 13v9m-3 0h6m3-16 4-2m-2 5 5-1',
 grill:'M3 11h18c-2 11-16 11-18 0M7 22l2-4m8 4-2-4M9 8C11 5 7 5 9 2m5 6c2-3-2-3 0-6',
 home:'M2 11 12 3l10 8v10H2zM9 21v-7h6v7',tag:'M2 13 13 2h9v9L11 22zM18 7a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0',
 heart:'M12 21 3.3 12C-2 4 7 0 12 6c5-6 14-2 8.7 6z',
 compare:'M2 5h4c5 0 7 14 12 14h4l-3 3m3-3-3-3M2 19h4c2 0 3-2 4-3.5M14 8c1-2 2-3 4-3h4l-3 3m3-3-3-3',
 zoom:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 menu:'M2 5h20M2 12h20M2 19h20',close:'M4 4l16 16M20 4 4 20',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',drop:'m5 9 7 7 7-7',arrow:'M3 12h18m-7-7 7 7-7 7',
 grid:'M3 3h4v4H3zM10 3h4v4h-4zM17 3h4v4h-4zM3 10h4v4H3zM10 10h4v4h-4zM17 10h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4z',list:'M2 5h3m3 0h14M2 12h3m3 0h14M2 19h3m3 0h14'
};
const ic=n=>`<svg class="ic i-${n}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
const btn=(action,title,symbol,cls='')=>`<button class="${cls}" type="button" data-do="${action}" aria-label="${esc(title)}" title="${esc(title)}">${ic(symbol)}</button>`;
const shift=(what='',cls='')=>`<div class="turn ${cls}">${btn('left:'+what,'Anterior','prev')}${btn('right:'+what,'Siguiente','next')}</div>`;
const menus=[[10,'Vinos & Espumantes',[11,12,13,14,162,218]],[182,'Licores',[184,186,190,189,187,188]],[234,'Accesorios',[]],[203,'Gourmet',[204,207,209,210,212,213,214,215]],[226,'Ofertas',[]],[230,'Regalos',[231,232]]];
const minQ=p=>Math.max(1,p.min);
const ok=p=>p.stock>=minQ(p)&&p.available;
const available=p=>Math.max(0,p.stock-(basket[p.id]||0));
const storeKey='viniteca-segmenta-cesta-v1';
let basket={},fav=[],compare=[],hero=0,pos=0,screen=4,photoIndex=0,auto,activeTab=0;
try{
 const d=JSON.parse(localStorage.getItem(storeKey)||'{}');
 for(const [id,n] of Object.entries(d.basket||{}))if(P[id]&&ok(P[id])&&Number.isInteger(n)&&n>=minQ(P[id]))basket[id]=Math.min(n,P[id].stock);
 fav=(d.fav||[]).filter(n=>Number.isInteger(n)&&P[n]);compare=(d.compare||[]).filter(n=>Number.isInteger(n)&&P[n]).slice(0,4);
}catch{}
const count=()=>Object.values(basket).reduce((a,v)=>a+v,0);
const total=()=>Object.entries(basket).reduce((s,[i,n])=>s+P[i].price*n,0);
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify({basket,fav,compare}))}catch{}
 $('#count').textContent=count();
}
const panels=(id,children)=>id===226?'<a href="#/anuncio-hormigueros">Pack Hormigueros · No disponible</a>'+link(P[246])+'<a href="#/anuncio-brillante">Pack Brillante · No disponible</a>'+'<a href="#/ofertas">Todos los descuentos</a>':join(children.filter(i=>C[i]),i=>`<div>${link(C[i])}${id===10?join(C[i].children,k=>link(C[k])):''}</div>`);
function header(){
 return `<div class="nav wrap">${btn('menu','Abrir menú','menu','burger')}<a href="#/" class="logo">${img(art('ad2146e95f98e088.jpg'),'La Viniteca','',true)}</a>
 <nav aria-label="Menú principal">${join(menus,([i,n,j])=>`<div class="navitem"><a href="${url(C[i])}">${esc(n)}${i===234?'':ic('drop')}</a>${i===234?'':`<div class="subnav ${i===10?'mega':''}">${panels(i,j)}</div>`}</div>`)}</nav>
 <div class="tools">${btn('search','Buscar','search')}${btn('account','Mi cuenta','account')}<a href="#/carrito" aria-label="Carrito de compras">${ic('cart')}<span id="count">${count()}</span></a></div></div><button class="phoneSearch" data-do="search">Busca un vino, una bodega o un producto ${ic("search")}</button>`;
}
const reviewQuotes=[['La viniteca tiene una Excelente atención','Angie C.'],['Excelente Maridaje, súper atención!!!','Alfredo V.'],['muy buenos vinos muy buena atencion','Miguel Angel C.'],['Buena selección de vinos desde que estaban en su antiguo local.','Rocio C.']];
const faq=[['¿Realizan envíos fuera de Lima?','Sí. Realizamos despachos desde Miraflores hacia todo el Perú.'],['¿Cómo confirmo la cobertura de mi zona?','Consulta las condiciones aplicables durante el proceso de compra o contáctanos antes de confirmar tu pedido.'],['¿Qué medios de pago puedo usar?','Las opciones disponibles se muestran en el checkout al finalizar tu compra.'],['¿Cómo hago un pedido?','Elige tus productos, agrégalos al carrito y completa tus datos de entrega y pago en el checkout.'],['¿Cómo consulto el estado de mi pedido?','Escríbenos a pedidos@viniteca.pe o llámanos al (511) 240-7095 / 902-751439.'],['¿Cuál es el horario de atención?','Atendemos de lunes a sábado, de 9:00 a.m. a 6:00 p.m.']];
const footer=()=>`<div class="promises"><div class="wrap"><div><b>PAGO SEGURO</b>El pago se realiza en la tienda oficial de La Viniteca.</div><div><b>ENVÍOS A TODO EL PERÚ</b>Despachos desde Miraflores hacia todo el Perú.</div><div><b>ATENCIÓN PERSONALIZADA</b>Escríbenos de lunes a sábado, de 9:00 a.m. a 6:00 p.m.</div></div></div>
 <div class="foot"><div class="wrap footrow"><div><h3>LA VINITECA</h3>${link(docs[4],'Quiénes Somos')}<a href="#/tiendas">Nuestra Tienda</a>Teléf: (511)240-7095 / 902-751439<br>Email: pedidos@viniteca.pe
 <div class="social"><a href="https://www.instagram.com/laviniteca.pe/" target="_blank" rel="noopener noreferrer">${img(art('1dfdfa91c8bfcd51'),'Instagram')}</a><a href="/asesoria.html">Consultar con SIRA</a></div></div>
 <div><h3>SERVICIOS</h3>${link(docs[6])}${link(docs[7],'Canal HORECA')}${link(docs[8],'Servicios a Empresas')}<a href="#/content/10-por-mayor">Por Mayor</a></div>
 <div><h3>AYUDA AL CLIENTE</h3>${link(docs[1])}${link(docs[3])}${link(docs[2],'Términos Legales')}<a href="mailto:pedidos@viniteca.pe">Atención de reclamos</a></div>
 <div><h3>ATENCIÓN PERSONALIZADA</h3><a href="/asesoria.html">Hablar con SIRA</a><a href="https://wa.me/${D.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="https://viniteca.com.pe/" target="_blank" rel="noopener noreferrer">Tienda oficial ↗</a></div></div>
 <div class="warning">TOMAR BEBIDAS ALCOHÓLICAS EN EXCESO ES DAÑINO, ESTÁ PROHIBIDA LA VENTA DE ALCOHOL A MENORES DE 18 AÑOS</div></div>`;
const section=(h,s='',cls='')=>`<div class="secTitle ${cls}"><h2>${h}</h2>${s?'<p>'+s+'</p>':''}</div>`;
const occasions=[[230,'gift','Para regalar','Ideas listas para dar'],[162,'glass','Para celebrar','Espumantes y champagne'],[11,'grill','Para la parrilla','Tintos con cuerpo'],[203,'home','Para compartir','Gourmet para disfrutar en casa'],[226,'tag','Ofertas','Precios especiales vigentes']];
const homeCats=[[11,'Tintos','d7c207f235c91ec7'],[12,'Blancos','3be841330c2767c1'],[13,'Rosados','fdf5d9ca6f6ac21d'],[162,'Espumantes','05effae1fe158cba'],[203,'Gourmet','8bf154f36913e9b1'],[182,'Destilados','0f04919d94b4a772']];
const featured=[270,68,163,260,268,263,43,230,231,232,234,235],hot=[373,255,372,246,441,371,370,291],best=[508,232,483,222,122,44,189,260,576,414];
const sales=D.products.filter(p=>p.price<p.base).sort((p,q)=>Number(ok(q))-Number(ok(p))||p.price/p.base-q.price/q.base);
const newItems=[...D.products].sort((a,b)=>b.added.localeCompare(a.added)||b.id-a.id);
const tabRows={pick:[['VINOS DESTACADOS',ids(featured)],['NUEVOS PRODUCTOS',newItems],['OFERTAS',sales]],kind:[12,11,13,162,14,182,203].map(i=>[({14:'Generosos',162:'Espumantes',182:'Destilados'})[i]||C[i].name,ids(C[i].items)])};
const heart=p=>btn('fav:'+p.id,'Favoritos','heart',fav.includes(p.id)?'on':'');
const comp=p=>btn('compare:'+p.id,'Comparar','compare',compare.includes(p.id)?'on':'');
function card(p,extra=''){
 return `<article class="card ${extra}"><div class="photo"><a href="${url(p)}">${img(p.thumb,p.name)}</a>
 <div class="acts">${btn('quick:'+p.id,'Vista rápida','search')}${heart(p)}${comp(p)}${ok(p)?btn('add:'+p.id,'Añadir al carrito','cart'):''}</div></div>
 <div class="legend">${link(p,p.name,'pname')}<div>${prices(p)}</div>${ok(p)?'':'<small class="out">'+(p.stock?'Mínimo no disponible':'Agotado')+'</small>'}
 <div class="excerpt">${p.short}</div>${extra==='special'?link(p,'Ver producto    →','deal'):''}</div></article>`;
}
const block=(array,cls='',extra='')=>`<div class="products ${cls}">${join(array,p=>card(p,extra))}</div>`;
const track=(arr,cls='',extra='')=>`<div class="trackWrap">${shift()}<div class="track ${cls}">${join(arr,p=>card(p,extra))}</div></div>`;
function choices(key,no=0){
 const rows=tabRows[key];
 return `<div class="tabs">${join(rows,([label],j)=>`<button data-do="choose:${key}:${j}" class="${no===j?'sel':''}">${label}</button>`)}</div>${track(rows[no][1].slice(0,16),key==='pick'?'double':'five')}`;
}
const banner=(t,k,n)=>`<a href="${url(t)}">${img(art(k),n)}</a>`;
const covers={1:'e2fc70ff24d0be2d.jpg',4:'e9daa0b2e5a05815.jpg'};
function blog(){
 return `<div class="blog">${join([4,1],i=>`<article>${banner(posts[i],covers[i],posts[i].title)}<div><small>por ADMIN VINITECA　 |　 ${i===4?'07 agosto':'24 enero'} 2024</small><h3>${link(posts[i])}</h3><p>${esc(posts[i].excerpt)}</p></div></article>`)}</div>`;
}
function home(){
 return `<div class="hero" aria-roledescription="carrusel" aria-label="Selección de portada">${join(D.slides,(v,j)=>`<div class="slide ${j===hero?'show':''}" aria-hidden="${j!==hero}">${img(v.pic,'','',true)}<div class="overlay"><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p><a href="${url(v)}" class="cta">${esc(v.button)} ${ic('arrow')}</a></div></div>`)}${shift('hero')}<div class="dots">${join(D.slides,(v,j)=>`<button data-do="slide:${j}" aria-label="Ver ${esc(v.name)}" class="${j===hero?'sel':''}"></button>`)}</div></div>
 <div class="trust">${join(['Tienda en Miraflores, con asesoría personalizada','Entrega en Lima en 24 a 48 h','Despacho a todo el Perú','Recomendado por el 100 % (37 opiniones en Facebook)'],n=>'<span>'+n+'</span>')}</div>
 <section class="quotes"><div class="narrow">${section('Lo que dicen de La Viniteca','Opiniones de nuestros clientes')}
 <div class="opinions">${join(reviewQuotes,([s,n],i)=>`<article><p>“${s}”</p><b>${n}</b><div>· Opinión en Facebook · <button data-do="opinion:${i}">Ver opinión</button></div></article>`)}</div></div></section>
 <section class="narrow occasion">${section('Compra por ocasión','Elige según lo que vas a hacer y te llevamos directo.')}
 <div class="reasons">${join(occasions,([i,k,n,t])=>`<a href="${url(C[i])}">${ic(k)}<b>${n}</b><span>${t}</span></a>`)}</div></section>
 <div class="wrap home"><section>${section('COMPRA POR CATEGORIA','Encuentra rápidamente lo que buscas')}<div class="circleRow">${join(homeCats,([i,n,k])=>`<a href="${url(C[i])}">${img(art(k),n)}${n}</a>`)}</div></section>
 <div class="two">${banner(docs[6],'67405f959709d0f6','Catas & Eventos')}${banner(docs[7],'a59cf7e8efe6ba00','Canal HORECA')}</div>
 <section>${section('SELECCIONES DE LA VINITECA','Descubre vinos, espumantes y productos gourmet')}<div id="pick">${choices('pick')}</div></section>
 <section>${section('Nuestros productos con descuentos','Revisa nuestras ofertas')}${track(sales.length?sales.slice(0,12):ids(hot),'offers','desc')}</section>
 <div class="mosaic">${banner(C[226],'07d0fd4c68234780','Ofertas')}${banner(C[162],'7b748d265d247240','Espumantes')}${banner(C[218],'64e19f74152325f1','Vinos Premium')}${banner(C[203],'114c4bc7d8dfdfb7','Gourmet')}</div>
 <section>${section('VINOS POR CATEGORÍA','Tintos, blancos, rosados, espumantes y más')}<div id="kind">${choices('kind')}</div></section>
 <section>${section('Los Mas Vendidos','Nuestros Los Mas Vendidos')}${track(ids(best),'five')}</section>
 <section>${blog()}<a class="allBlog" href="#/blog">All blogs ›</a></section></div>
 <section class="discounts"><div class="narrow"><small>LA VINITECA</small><a href="${url(C[226])}" class="allDeals">Ver todas las ofertas →</a>${section('Selección en oferta','')}${block(sales.slice(0,4),'four','special')}</div></section>
 <section class="faq narrow">${section('PREGUNTAS FRECUENTES')}${join(faq,([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</section>`;
}

const crumbs=(n,par=[])=>`<div class="crumbs"><a href="#/">${ic('home')} Inicio</a>${join(par,n=>n?link(n):'')}<span>${esc(n)}</span></div>`;
function chain(i) {
 let nodes=[];
 while(i>2&&C[i]&&nodes.length<9){nodes.unshift(C[i]);i=C[i].parent}
 return nodes;
}
const panel=(n,body)=>crumbs(n)+`<div class="wrap white content"><h1>${esc(n)}</h1>${body}</div>`;
const fields=p=>Object.values(p.features).join(' ');
const index=D.products.map(p=>[p,norm(p.name),norm([p.id,p.ref,p.brand,p.name,fields(p),p.tags.join(' ')].join(' '))]);
function find(q){
 const v=norm(q),parts=v.split(' ');
 return index.filter(([p,n,h])=>parts.every(w=>h.includes(w))).sort(([p,n],[r,m])=>Number(r.id===+v)-Number(p.id===+v)||Number(m.includes(v))-Number(n.includes(v))||Number(m.startsWith(v))-Number(n.startsWith(v))||Number(ok(r))-Number(ok(p))).map(a=>a[0]);
}
function route(){
 const bits=(location.hash.slice(1)||'/').split('?');
 return [bits[0],new URLSearchParams(bits[1])];
}
function change(values){
 const [path,params]=route();
 for(let k in values)values[k]?params.set(k,values[k]):params.delete(k);
 return '#'+esc(path)+'?'+esc(params.toString());
}
function sidebar(c){
 const f=(c?.children.length&&c.id!==2)?c:C[c?.parent];
 const children=f&&f.id>2?f.children:menus.map(([i])=>i);
 return `<aside><div class="white aside"><b>${esc(f&&f.id>2?f.name:'Categorías')}</b>
 <ul>${join(children,k=>`<li>${C[k].children.length?`<details><summary>${link(C[k])}</summary>${join(C[k].children,j=>link(C[j]))}</details>`:link(C[k])}</li>`)}<li class="allCat">${link(C[2],'Todos los productos')}</li></ul></div>
 <a href="#/anuncio-hormigueros">${img(art('dc86a3d6e56c6f8c.jpg'),'Pack Hormigueros','sidepic')}</a></aside>`;
}
const sortBy={'Relevancia':null,'Ventas en orden decreciente':(a,b)=>(best.indexOf(a.id)<0?999:best.indexOf(a.id))-(best.indexOf(b.id)<0?999:best.indexOf(b.id)),'Nombre, A a Z':(a,b)=>a.name.localeCompare(b.name,'es'),'Nombre, Z a A':(a,b)=>b.name.localeCompare(a.name,'es'),'Precio, de menor a mayor':(a,b)=>a.price-b.price,'Precio, de mayor a menor':(a,b)=>b.price-a.price,'Más recientes':(a,b)=>b.added.localeCompare(a.added)||b.id-a.id};
function listing(c,list,title){
 const [path,params]=route(),arr=[...list],sort=Object.keys(sortBy)[+params.get('orden')]||'Relevancia';
 if(sortBy[sort])arr.sort(sortBy[sort]);
 const pages=Math.max(1,Math.ceil(arr.length/12)),pg=Math.max(1,Math.min(pages,parseInt(params.get('page'))||1)),from=12*(pg-1);
 const go=(page,txt)=>`<a class="${page===pg?'sel':''}" href="${change({page})}">${txt}</a>`;
 let nav='',prev=0;
 for(let i=1;i<=pages;i++)if([1,pages].includes(i)||Math.abs(i-pg)<=2){if(prev<i-1)nav+='…';nav+=go(i,i);prev=i}
 const kids=c&&c.id!==2?c.children.map(i=>C[i]):[];
 const name=title||c.name;
 const intro=c?.html||'';
 return crumbs(name,c?chain(c.parent):[])+`<div class="wrap listing">${sidebar(c)}<div class="results">
 <section class="white intro">${intro.includes('<h1>')?'':'<h1>'+esc(name)+'</h1>'}${intro}</section>
 ${kids.length?`<section class="white children"><h3>SUBCATEGORÍA</h3>${kids.length>5?shift():''}<div class="track five">${join(kids,k=>`<a href="${url(k)}">${img(k.pic||P[k.items[0]]?.thumb||art('ad2146e95f98e088.jpg'),k.name)}${esc(k.name)}</a>`)}</div></section>`:''}
 <div class="white sorter"><span>${arr.length} producto${arr.length!==1?'s':''}</span><div class="modes">${join([4,3,2,1],n=>btn('grid:'+n,n===1?'Lista':n+' columnas',n===1?'list':'grid',screen===n?'sel':''))}</div>
 <label>Ordenar por: <select id="order">${join(Object.keys(sortBy),(s,j)=>`<option value="${j}" ${sort===s?'selected':''}>${s}</option>`)}</select></label></div>
 ${arr.length?block(arr.slice(from,from+12),'grid'+screen):`<div class="white empty">No hay productos para mostrar.<p>${link(C[2],'Ver todo el catálogo','cta')}</p></div>`}
 ${pages>1?`<div class="white pagination"><span>Mostrando ${from+1}–${Math.min(arr.length,from+12)} de ${arr.length} artículo(s)</span><div>${pg>1?go(pg-1,'‹ Anterior'):''}${nav}${pg<pages?go(pg+1,'Siguiente ›'):''}</div></div>`:''}</div></div>`;
}
const dataSheet=p=>`<dl>${join(Object.entries({...p.features,...(p.ref?{Referencia:p.ref}:{})}),([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)}</dl>`;
const attributes=p=>`<div class="attrs">${join(['País','Cepa','Añada','Alcohol'].filter(k=>p.features[k]),k=>`<div><small>${k}</small>${esc(p.features[k])}</div>`)}</div>`;
const qty=(p,cart=false)=>`<div class="qty"><span>CANTIDAD</span><input aria-label="Cantidad de ${esc(p.name)}" type="number" value="${cart?basket[p.id]:minQ(p)}" min="${minQ(p)}" max="${p.stock}" data-quantity="${p.id}" data-cart="${cart}"><button data-do="qty:-1" aria-label="Restar una unidad">−</button><button data-do="qty:1" aria-label="Sumar una unidad">+</button></div>`;
const buy=p=>`<div class="buy">${ok(p)?qty(p):''}<div class="buyrow"><button type="button" class="cta" data-do="add:${p.id}" ${ok(p)?'':'disabled'}>${ic('cart')} ${ok(p)?'Añadir al carrito':p.stock?'Mínimo no disponible':'Agotado'}</button>${heart(p)}${comp(p)}</div></div>
 <div class="stock">${ok(p)?'En Stock '+p.stock+' Disponibles Restantes':p.stock?'Solo hay '+p.stock+' unidades. Compra mínima de '+p.min+'.':'Sin existencias'}</div>`;
function product(p,quick=false){
 const related=p.accessories.length?ids(p.accessories):D.products.filter(o=>o.id!==p.id&&ok(o)).map(o=>[o,(o.category===p.category&&o.category!==2?4:0)+['Bodega','Cepa','Color','País'].reduce((s,k,i)=>s+(o.features[k]&&o.features[k]===p.features[k]?4-i:0),0)+o.groups.filter(i=>i!==2&&p.groups.includes(i)).length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,12);
 const body=`<div class="detail white ${quick?'quick':''}"><div class="gallery"><button data-do="zoom:${p.id}" class="mainPic" aria-label="Ampliar imagen">${img(p.pics[0],p.name,'mainImg',true)}${ic('zoom')}</button><div class="thumbs">${join(p.pics,(src,j)=>`<button data-do="photo:${p.id}:${j}" aria-label="Foto ${j+1}">${img(src,p.name)}</button>`)}</div></div>
 <div class="info"><h1>${esc(p.name)}</h1>${attributes(p)}<div class="sum">${prices(p)} <span class="vn-tax">Impuestos incluidos</span></div><div class="short">${p.short}</div>${buy(p)}
 ${quick?link(p,'Ver todos los detalles →'):`${shareProduct(p)}<div class="reassure"><b>Recomendado por el 100 % (37 opiniones en Facebook)</b><p>Entrega en Lima en 24 a 48 h. Despachamos a todo el Perú.</p><p>Si llega dañado o incorrecto, avísanos dentro de las 48 h.</p><p>Precio con impuestos incluidos. Venta solo a mayores de 18 años.</p><p>Atención de lunes a sábado, de 9 a. m. a 6 p. m. Tienda en Miraflores.</p></div><div class="policies">${link(docs[3],'Política De Seguridad')}${link(docs[1],'Política De Envío')}${link(docs[1],'Política De Devolución')}</div>`}</div></div>`;
 if(quick)return body;
 return crumbs(p.name,chain(p.category))+`<div class="wrap">${body}<div class="mobileBuy"><b>${money(p.price)}</b><button class="cta" data-do="add:${p.id}" ${ok(p)?'':'disabled'}>${ok(p)?'Añadir al carrito':'No disponible'}</button></div>
 <section class="white specs"><div class="tabs">${join(['Descripción','Detalles del producto','Reviews'],(t,i)=>`<button data-do="spec:${i}" class="${!i?'sel':''}">${t}</button>`)}</div>
 <div class="spec prose">${p.long||p.short||dataSheet(p)}</div>
 <div class="spec" hidden>${p.ref||Object.keys(p.features).length?dataSheet(p):'<p>'+esc(p.name)+'</p>'}</div><div class="spec" hidden><a href="${esc(official(p))}" target="_blank" rel="noopener noreferrer">Escriba su opinión en La Viniteca ↗</a></div></section>
 <section class="related">${section('Productos relacionados')}${track(related,'five')}</section></div>`;
}
function article(t,post=false){
 return crumbs(t.title,post?[{url:'/blog',name:'Blog'}]:[])+`<article class="white wrap content prose">${t.html.includes('<h1>')?'':'<h1>'+esc(t.title)+'</h1>'}${post?img(art(covers[t.id]),t.title,'cover'):''}${t.html}${post?link({url:'/blog'},'‹ Todos los artículos','back'):''}</article>`;
}
const store=()=>panel('Nuestras tiendas',`<div class="store">${img(art('a137a430edf121e8.jpg'),D.shop.title)}<div><h2>${esc(D.shop.title)}</h2><p>${esc(D.shop.address)}<br>Miraflores, Lima, Perú</p><p>(511) 240-7095 / 902-751439<br>pedidos@viniteca.pe</p></div><dl>${join(D.shop.hours,([h],j)=>`<dt>${['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'][j]}</dt><dd>${h==='Closed'?'Cerrado':esc(h)}</dd>`)}</dl></div>`);
function comparison(){
 const products=ids(compare),keys=[...new Set(products.flatMap(p=>Object.keys(p.features)))];
 return panel('Comparar productos',products.length?`<div class="scroller"><table><thead><tr><th>Producto</th>${join(products,p=>`<td>${img(p.thumb,p.name)}${link(p)}<button data-do="compare:${p.id}">Quitar</button></td>`)}</tr></thead><tbody>${join(['Precio','Disponibilidad',...keys],k=>`<tr><th>${esc(k)}</th>${join(products,p=>`<td>${k==='Precio'?prices(p):k==='Disponibilidad'?(ok(p)?'En stock':'No disponible'):esc(p.features[k]||'—')}</td>`)}</tr>`)}</tbody></table></div>`:link(C[2],'Elige hasta 4 productos del catálogo →'));
}
const savings=()=>Object.entries(basket).reduce((s,[id,n])=>s+Math.max(0,P[id].base-P[id].price)*n,0);
const savingsLine=()=>savings()?'<div class="vn-saving-total">Ahorro en productos <b class="vn-cart-save">'+VN.soles(savings())+'</b></div>':'';
const summaryCart=()=>savingsLine()+`<div class="totals"><b>${count()} producto(s)</b><span>${money(total())}</span><span>Transporte</span><span>Por confirmar</span><strong>Subtotal</strong><strong>${money(total())}</strong></div>`;
function cart(){
 if(!count())return panel('Carrito de compras','<p>No hay más artículos en su carrito.</p>'+link(C[2],'Continuar comprando','cta'));
 return crumbs('Carrito de compras')+`<div class="wrap cart"><div class="white content"><h1>Carrito de compras</h1>${join(ids(Object.keys(basket)),p=>`<div class="line"><a href="${url(p)}">${img(p.thumb,p.name)}</a><div>${link(p)}<p>${prices(p)}</p></div>${qty(p,true)}<b>${money(basket[p.id]*p.price)}</b>${btn('remove:'+p.id,'Quitar producto','close')}</div>`)}${link(C[2],'‹ Continuar comprando','back')}</div>
 <div class="white content">${summaryCart()}<a class="cta" href="#/pedido">Finalizar compra</a><p class="local">Confirma existencias, precio final y entrega con la tienda.</p></div></div>`;
}
function official(p){return 'https://viniteca.com.pe'+p.url}
function whatsapp(){
 const lines=['Hola La Viniteca, quiero confirmar este pedido',...Object.entries(basket).map(([i,n])=>n+' × '+P[i].name+' — '+money(P[i].price*n)),'Subtotal referencial de '+money(total()),'¿Me confirman disponibilidad y envío?'];
 return 'https://wa.me/'+D.whatsapp+'?text='+encodeURIComponent(lines.join('\n'))
}
function checkout(){
 if(!count())return cart();
 const lines=ids(Object.keys(basket));
 return crumbs('Finalizar compra')+`<div class="wrap cart"><div class="white content"><h1>Finalizar compra</h1>
 <h3>Comprar en La Viniteca</h3><p>Abre cada producto en la tienda oficial, selecciona las unidades y completa el pago allí. El carrito de esta página se guarda por separado.</p>
 ${join(lines,p=>`<a class="shopProduct" href="${esc(official(p))}" target="_blank" rel="noopener noreferrer" data-contact="shop">${img(p.thumb,p.name)}<span>${basket[p.id]} × ${esc(p.name)}</span><b>Ver en la tienda ↗</b></a>`)}
 <p>Para coordinar todo el pedido en un solo mensaje, usa WhatsApp.</p><a class="cta" data-contact="wa" href="${esc(whatsapp())}" target="_blank" rel="noopener noreferrer">Preparar pedido en WhatsApp ↗</a>
 </div><div class="white content">${summaryCart()}<a href="#/carrito">‹ Volver al carrito</a><p class="local">Precio, disponibilidad y transporte sujetos a confirmación en la tienda oficial. Venta solo a mayores de 18 años.</p><a class="deal" href="/asesoria.html">Pedir ayuda a SIRA →</a></div></div>`;
}
function trackCommerce(event,entries){
 if(typeof window.fbq!=='function')return;
 const contents=entries.map(([id,n])=>({id:'ps-'+id,quantity:n,item_price:P[id].price/100}));
 window.fbq('track',event,{content_type:'product',currency:'PEN',contents,content_ids:contents.map(o=>o.id),value:entries.reduce((v,[id,n])=>v+P[id].price*n,0)/100});
}
function shareProduct(p){
 if(!p)return '';
 const page=encodeURIComponent(official(p));
 return `<div class="share"><a href="https://www.facebook.com/sharer/sharer.php?u=${page}" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://twitter.com/intent/tweet?url=${page}" target="_blank" rel="noopener noreferrer">X (Twitter)</a><a class="deal" data-contact="shop" target="_blank" rel="noopener noreferrer" href="${esc(official(p))}">Ver en la tienda oficial ↗</a></div>`;
}

function resolvePage(){
 const [path,params]=route(),item=path.match(/^\/(?:[^/]+\/)?(\d+)-[^/]+\.html$/),cat=path.match(/^\/(\d+)-/),page=path.match(/^\/content\/(\d+)-/),post=path.match(/^\/blog\/post\/(\d+)/);
 const q=(params.get('q')||params.get('s')||'').slice(0,120);
 if(path==='/')return ['La Viniteca | Vinos y espumantes en Perú',home()];
 if(item&&P[+item[1]]){const p=P[+item[1]];return [p.title||p.name,product(p),p.meta]}
 if(cat&&C[+cat[1]]){const c=C[+cat[1]];return [c.name,listing(c,ids(c.items)),c.meta]}
 if(page&&docs[+page[1]]){const t=docs[+page[1]];return [t.title,article(t),t.meta]}
 if(post&&posts[+post[1]]){const t=posts[+post[1]];return [t.title,article(t,true),t.meta]}
 if(page&&+page[1]===10)return ['Por Mayor',panel('Por Mayor','<p>Para compras de restaurantes y empresas, consulta el canal HORECA.</p>'+link(docs[7],'Canal HORECA →'))];
 switch(path){
 case '/anuncio-brillante':return ['Pack Brillante',panel('Pack Brillante','<p>Este pack no está disponible.</p>'+link(C[226],'Ver ofertas disponibles','cta'))];
 case '/anuncio-hormigueros':return ['Pack Hormigueros',panel('Pack Hormigueros','<p>Este pack no está disponible.</p>'+link(C[226],'Ver ofertas disponibles','cta'))];
 case '/buscar':case '/busqueda':return ['Buscar',listing(null,find(q),q?'Resultados para “'+q+'”':'Todos los productos')];
 case '/ofertas':case '/productos-rebajados':return ['Ofertas',listing(null,sales,'Ofertas')];
 case '/novedades':return ['Nuevos productos',listing(null,newItems,'Nuevos productos')];
 case '/mas-vendidos':return ['Los más vendidos',listing(null,ids(best),'Los más vendidos')];
 case '/blog':case '/blog/':return ['Blog',panel('Blog',blog())];
 case '/tiendas':case '/stores':return ['Nuestras tiendas',store()];
 case '/carrito':return ['Carrito',cart()];
 case '/pedido':return ['Pedido',checkout()];
 case '/favoritos':return ['Favoritos',listing(null,ids(fav),'Favoritos')];
 case '/comparar':return ['Comparar',comparison()];
 default:return ['No disponible',panel('Página no disponible',link(C[2],'Ir al catálogo','cta'))];
 }
}


const dialog=$('#dialog'),main=$('main');
function closeModal(){if(dialog.open)dialog.close();dialog.innerHTML='';dialog.className=''}
function modal(body,cls=''){
 closeModal();dialog.className=cls;dialog.innerHTML=btn('close','Cerrar','close','close')+body;
 dialog.showModal();
}
function render(top=true){
 closeModal();clearInterval(auto);
 const [n,body,meta]=resolvePage();
 document.title=n.includes('Viniteca')?n:n+' | La Viniteca';
 $('meta[name="description"]').content=meta||n;
 main.innerHTML=body;
 if(top)window.scrollTo(0,0);
 const page=route()[0];
 const match=page.match(/\/(\d+)-[^/]+\.html$/);
 if(top&&match&&P[+match[1]])trackCommerce('ViewContent',[[+match[1],1]]);
 if(top&&page==='/pedido'&&count())trackCommerce('InitiateCheckout',Object.entries(basket));
 if($('.hero')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  auto=setInterval(()=>{if(!document.hidden&&!dialog.open&&!$('.hero')?.matches(':hover,:focus-within'))turnHero(1)},6800);
 }
}
function turnHero(delta){
 hero=(hero+delta+D.slides.length)%D.slides.length;
 $$('.dots button').forEach((e,i)=>e.classList.toggle('sel',i===hero));
 $$('.slide').forEach((e,i)=>{e.classList.toggle('show',i===hero);e.setAttribute('aria-hidden',i!==hero)});
}
function navTo(href){
 closeModal();
 if(location.hash===href)render();else location.hash=href;
}
function put(id,quantity){
 const p=P[id];
 if(!p||!ok(p))return false;
 if(!Number.isInteger(quantity)||quantity<minQ(p)||quantity>available(p))return false;
 basket[id]=(basket[id]||0)+quantity;save();return true;
}
function adjust(input,delta){
 const p=P[input.dataset.quantity],n=Math.min(p.stock,Math.max(minQ(p),(parseInt(input.value)||minQ(p))+delta));
 input.value=n;
 if(input.dataset.cart==='true'){basket[p.id]=n;save();render(false)}
}
function suggestions(q){
 let products=find(q);
 $('#found').innerHTML=q?join(products.slice(0,6),p=>`<a href="${url(p)}">${img(p.thumb,'')}<span>${esc(p.name)}</span>${prices(p)}</a>`)+`<button class="cta">Ver resultados (${products.length})</button>`:'';
}
function toggleList(arr,id,mode){
 if(arr.includes(id))arr.splice(arr.indexOf(id),1);else if(mode==='compare'&&arr.length>=4){modal('<p>Ya tienes cuatro productos.</p><a class="cta" href="#/comparar">Revisar comparación</a>');return}else arr.push(id);
 save();$$(`[data-do="${mode}:${id}"]`).forEach(b=>b.classList.toggle('on',arr.includes(id)));
 if(['/comparar','/favoritos'].includes(route()[0])){render(false);return}
 modal(`<h2>${arr.includes(id)?'Producto guardado':'Producto retirado'}</h2><p>${esc(P[id].name)}</p><a class="cta" href="#/${mode==='compare'?'comparar':'favoritos'}">${mode==='compare'?'Comparar productos':'Ver favoritos'} (${arr.length})</a>`);
}
document.addEventListener('click',ev=>{
 const node=ev.target.closest('[data-do]'),a=ev.target.closest('a[href]');
 if(a?.dataset.contact){trackCommerce(a.dataset.contact==='wa'?'Contact':'InitiateCheckout',Object.entries(basket));return} if(a&&a.hash&&a.origin===location.origin&&a.pathname==='/'){if(dialog.open||a.hash===location.hash){ev.preventDefault();navTo(a.hash)}return}
 if(!node){if(ev.target===dialog&&ev.clientX<dialog.getBoundingClientRect().left)closeModal();return}
 const [action,arg,detail]=node.dataset.do.split(':'),id=Number(arg),p=P[id];
 switch(action){
 case 'up':window.scrollTo(0,0);break;
 case 'slide':turnHero(id-hero);clearInterval(auto);break;
 case 'close':closeModal();break;
 case 'opinion':modal(`<h2>${reviewQuotes[id][1]}</h2><p>“${reviewQuotes[id][0]}”</p><small>Opinión en Facebook recogida en la portada de La Viniteca.</small>`);break;
 case 'menu':modal(`<div class="mob">${join(menus,([i,n,j])=>`<details><summary>${esc(n)}</summary>${link(C[i],'Ver toda la categoría')}${panels(i,j)}</details>`)}${link(C[2],'Todos los productos')}<a href="#/blog">Blog</a><a href="#/tiendas">Nuestra tienda</a><button data-do="account">Mi cuenta</button></div>`,'drawer');break;
 case 'account':modal(`<h2>Mi cuenta</h2><div class="mob"><a href="#/favoritos">Favoritos (${fav.length})</a><a href="#/comparar">Comparar (${compare.length})</a><a href="#/carrito">Carrito (${count()})</a><a href="${url(C[2])}">Todos los productos</a></div><p class="local"><a href="https://viniteca.com.pe/mi-cuenta" target="_blank" rel="noopener noreferrer">Acceder a mi cuenta en la tienda oficial ↗</a></p>`);break;
 case 'search':modal(`<form id="finder"><div><input id="query" type="search" autocomplete="off" maxlength="120" placeholder="Buscar en nuestra tienda" aria-label="Buscar en nuestra tienda"><button aria-label="Ver resultados">${ic('search')}</button></div><section id="found"></section></form>`,'searchbox');$('#query').focus();break;
 case 'left':case 'right':{
  const delta=action==='left'?-1:1;
  if(arg==='hero'){turnHero(delta);clearInterval(auto);break}
  const t=node.closest('.turn').parentNode.querySelector('.track'),end=t.scrollWidth-t.clientWidth;
  t.scrollTo({left:delta===1&&t.scrollLeft>=end-2?0:delta===-1&&t.scrollLeft<2?end:t.scrollLeft+delta*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});break}
 case 'choose':$('#'+arg).innerHTML=choices(arg,+detail);break;
 case 'grid':screen=id;render(false);break;
 case 'quick':modal(product(p,true),'fast');break;
 case 'photo':node.closest('.gallery').querySelector('.mainImg').src=p.pics[+detail];break;
 case 'zoom':{
  const src=node.querySelector('img').getAttribute('src');modal(img(src,p.name,'zoomed',true),'enlarge');break}
 case 'spec':$$('.spec').forEach((e,j)=>e.hidden=j!==id);$$('.specs .tabs button').forEach((e,j)=>e.classList.toggle('sel',j===id));break;
 case 'fav':toggleList(fav,id,'fav');break;
 case 'compare':toggleList(compare,id,'compare');break;
 case 'qty':adjust(node.closest('.qty').querySelector('input'),id);break;
 case 'remove':delete basket[id];save();render(false);break;
 case 'add':{
  const n=Number((node.closest('.buy')||node.closest('.mobileBuy')&&$('.info .buy'))?.querySelector('input')?.value||minQ(p));
  if(!put(id,n)){
   modal(`<h2>Revisa la cantidad</h2><p>${esc(p.name)}</p><p>${p.stock} unidades en stock. Ya tienes ${basket[id]||0} en el carrito.</p><a href="#/carrito" class="cta">Ver carrito</a>`);break;
  }
  trackCommerce('AddToCart',[[id,n]]);   modal(`<h2>Producto añadido correctamente al carrito</h2><div class="added">${img(p.thumb,p.name)}<div>${esc(p.name)}<p>${n} × ${money(p.price)}</p></div></div>${summaryCart()}<div class="buttons"><button data-do="close">Continuar comprando</button><a href="#/carrito" class="cta">Ver carrito</a><a href="#/pedido" class="cta">Finalizar compra</a></div>`,'confirm');break}

 }
});
document.addEventListener('input',e=>{if(e.target.id==='query')suggestions(e.target.value.trim())});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='finder')navTo('#/buscar?q='+encodeURIComponent($('#query').value.trim()))});
document.addEventListener('change',e=>{
 const f=e.target;
 if(f.id==='order')navTo(change({orden:f.value,page:null}).replaceAll('&amp;','&'));
 if(f.matches('[data-quantity]'))adjust(f,0);
});
window.addEventListener('hashchange',()=>render());
const referral=new URLSearchParams(location.search).get('product');
const refProduct=referral&&referral.match(/^(?:ps-)?([0-9]+)(?:-|$)/);
if(!location.hash&&refProduct&&P[+refProduct[1]])history.replaceState(null,'','/'+location.search+'#'+P[+refProduct[1]].url);
if(location.pathname!=='/'&&location.pathname!=='/index.html'&&!location.hash)history.replaceState(null,'','/#'+location.pathname+location.search);
if(location.hash==='#catalogo')history.replaceState(null,'','/#'+C[2].url);
if(location.hash==='#inicio')history.replaceState(null,'','/#/');
$('header').innerHTML=header();$('footer').innerHTML=footer()+'<button data-do="up" aria-label="Volver arriba" class="up">↑</button>';render();
window.addEventListener('scroll',()=>$('.up').classList.toggle('show',window.scrollY>450),{passive:true});

