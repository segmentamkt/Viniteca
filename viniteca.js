VN.live().then(()=>{
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const D=JSON.parse($('#datos').textContent),C=D.categories, P=Object.fromEntries(D.products.map(x=>[x.id,x])), docs=D.pages,posts=D.posts;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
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
const panels=(id,children)=>id===226?'<a href="#/anuncio-hormigueros">Pack Hormigueros · No disponible</a>'+(P[246]?link(P[246]):'')+'<a href="#/anuncio-brillante">Pack Brillante · No disponible</a>'+'<a href="#/ofertas">Todos los descuentos</a>':join(children.filter(i=>C[i]),i=>`<div>${link(C[i])}${id===10?join(C[i].children,k=>link(C[k])):''}</div>`);
function header(){
 return `<div class="nav wrap">${btn('menu','Abrir menú','menu','burger')}<a href="#/" class="logo" aria-label="La Viniteca · Inicio">${marca10()}</a>
 <nav aria-label="Menú principal">${join(menus,([i,n,j])=>`<div class="navitem"><a href="${url(C[i])}">${esc(n)}${i===234?'':ic('drop')}</a>${i===234?'':`<div class="subnav ${i===10?'mega':''}">${panels(i,j)}</div>`}</div>`)}</nav>
 <div class="tools">${btn('search','Buscar','search')}${btn('account','Mi cuenta','account')}<a href="#/carrito" aria-label="Carrito de compras">${ic('cart')}<span id="count">${count()}</span></a></div></div><button class="phoneSearch" data-do="search">Busca un vino, una bodega o un producto ${ic("search")}</button>`;
}
const reviewQuotes=[['La viniteca tiene una Excelente atención','Angie C.'],['Excelente Maridaje, súper atención!!!','Alfredo V.'],['muy buenos vinos muy buena atencion','Miguel Angel C.'],['Buena selección de vinos desde que estaban en su antiguo local.','Rocio C.']];
const faq=[['¿Realizan envíos fuera de Lima?','Sí. Realizamos despachos desde Miraflores hacia todo el Perú.'],['¿Cómo confirmo la cobertura de mi zona?','Consulta las condiciones aplicables durante el proceso de compra o contáctanos antes de confirmar tu pedido.'],['¿Qué medios de pago puedo usar?','Las opciones disponibles se muestran en el checkout al finalizar tu compra.'],['¿Cómo hago un pedido?','Elige tus productos, agrégalos al carrito y completa tus datos de entrega y pago en el checkout.'],['¿Cómo consulto el estado de mi pedido?','Escríbenos a pedidos@viniteca.pe o llámanos al (511) 240-7095 / 902-751439.'],['¿Cuál es el horario de atención?','Atendemos de lunes a sábado, de 9:00 a.m. a 6:00 p.m.']];
const footer=()=>`<div class="promises"><div class="wrap"><div><b>PAGO SEGURO</b>El pago se realiza en la tienda oficial de La Viniteca.</div><div><b>ENVÍOS A TODO EL PERÚ</b>Despachos desde Miraflores hacia todo el Perú.</div><div><b>ATENCIÓN PERSONALIZADA</b>Escríbenos de lunes a sábado, de 9:00 a.m. a 6:00 p.m.</div></div></div>
 <div class="foot"><div class="wrap footrow"><div><h3>LA VINITECA</h3>${link(docs[4],'Quiénes Somos')}<a href="#/tiendas">Nuestra Tienda</a>Teléf: (511)240-7095 / 902-751439<br>Email: pedidos@viniteca.pe
 <div class="social"><a href="#/videos">Videos</a><a href="#/opiniones">Opiniones</a></div><div class="social"><a href="https://www.instagram.com/laviniteca.pe/" target="_blank" rel="noopener noreferrer">${img(art('1dfdfa91c8bfcd51'),'Instagram')}</a><a href="/asesoria.html">Consultar con SIRA</a></div></div>
 <div><h3>SERVICIOS</h3>${link(docs[6])}${link(docs[7],'Canal HORECA')}${link(docs[8],'Servicios a Empresas')}<a href="#/content/10-por-mayor">Por Mayor</a></div>
 <div><h3>AYUDA AL CLIENTE</h3>${link(docs[1])}${link(docs[3])}${link(docs[2],'Términos Legales')}<a href="mailto:pedidos@viniteca.pe">Atención de reclamos</a></div>
 <div><h3>ATENCIÓN PERSONALIZADA</h3><a href="/asesoria.html">Hablar con SIRA</a><a href="https://wa.me/${D.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="https://viniteca.com.pe/" target="_blank" rel="noopener noreferrer">Tienda oficial ↗</a></div></div>
 <div class="warning">TOMAR BEBIDAS ALCOHÓLICAS EN EXCESO ES DAÑINO, ESTÁ PROHIBIDA LA VENTA DE ALCOHOL A MENORES DE 18 AÑOS</div></div>`;
const section=(h,s='',cls='')=>`<div class="secTitle ${cls}"><h2>${h}</h2>${s?'<p>'+s+'</p>':''}</div>`;
const occasions=[[230,'gift','Para regalar','Ideas listas para dar'],[162,'glass','Para celebrar','Espumantes y champagne'],[11,'grill','Para la parrilla','Tintos con cuerpo'],[203,'home','Para compartir','Gourmet para disfrutar en casa'],[226,'tag','Ofertas','Precios especiales vigentes']];
const homeCats=[[11,'Tintos','d7c207f235c91ec7'],[12,'Blancos','3be841330c2767c1'],[13,'Rosados','fdf5d9ca6f6ac21d'],[162,'Espumantes','05effae1fe158cba'],[203,'Gourmet','8bf154f36913e9b1'],[182,'Destilados','0f04919d94b4a772']];
const featured=[...new Set([...D.products.filter(p=>p.featured).map(p=>p.id),...[270,68,163,260,268,263,43,230,231,232,234,235].filter(id=>P[id]?.featured!==false)])],hot=[373,255,372,246,441,371,370,291],best=[508,232,483,222,122,44,189,260,576,414];
const sales=D.products.filter(p=>p.price<p.base).sort((p,q)=>Number(ok(q))-Number(ok(p))||p.price/p.base-q.price/q.base);
const newItems=[...D.products].sort((a,b)=>b.added.localeCompare(a.added)||b.id-a.id);
const tabRows={pick:[['VINOS DESTACADOS',ids(featured)],['NUEVOS PRODUCTOS',newItems],['OFERTAS',sales]],kind:[12,11,13,162,14,182,203].map(i=>[({14:'Generosos',162:'Espumantes',182:'Destilados'})[i]||C[i].name,ids(C[i].items)])};
const heart=p=>btn('fav:'+p.id,'Favoritos','heart',fav.includes(p.id)?'on':'');
const comp=p=>btn('compare:'+p.id,'Comparar','compare',compare.includes(p.id)?'on':'');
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
    const impresa=codigos.length===1 && !!referencia && Number(referencia[1])!==129 && impresas[codigos[0]].has(Number(referencia[1]));
    const banderas=impresa?'':codigos.map(c=>'<i class="vn-flag vn-flag-'+c+'" aria-hidden="true"></i>').join('');
    const texto=codigos.length>1?codigos.length+' países':codigos[0]==='us'?'EE. UU.':nombre;
    const clase=' vn-frame vn-pais-'+codigos.join('-')+(codigos.length>1?' vn-varios':impresa?' vn-impresa':'');
    const sello='<span class="vn-origin" role="img" aria-label="Origen: '+nombre+'" title="'+nombre+'">'+banderas+'<span>'+texto+'</span></span>';
    return {clase,sello,nombre,banderas,impresa};
  }
  return {origen,paisesDe};
})();
function card(p,extra=''){
 const insignia=VNO.origen(p.features.País,p.thumb);
 return `<article class="card ${extra}${insignia.clase}"><div class="photo"><a href="${url(p)}">${img(p.thumb,p.name)}</a>
 <div class="acts">${btn('quick:'+p.id,'Vista rápida','search')}${heart(p)}${comp(p)}${ok(p)?btn('add:'+p.id,'Añadir al carrito','cart'):''}</div></div>
 <div class="legend">${insignia.sello}${link(p,p.name,'pname')}<div>${prices(p)}</div>${ok(p)?'':'<small class="out">'+(p.stock?'Mínimo no disponible':'Agotado')+'</small>'}
 <div class="excerpt">${p.short}</div>${compra14(p,'vn14-card-buy')}${extra==='special'?link(p,'Ver producto    →','deal'):''}</div></article>`;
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
const mapa7={"filas":[{"nombre":"Valdemar H.","estrellas":5,"fecha":"Hace 3 meses","texto":"Amazing wine store in Lima. Staff speaks excellent English and can guide you to whatever you need. For South American wine they import from Argentina and have varieties of Peruvian wine - some very interesting local bottles that you likely won’t find otherwise. Can warmly recommend to fellow wine enthusiasts😊…","avatar":"assets/resenas/perfil-001.png","medios":[{"mini":"assets/resenas/visita-001-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhCm8VCkPEU1P_VxYxsjJx57!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WhNoET-Lm-dbp63ej2rh5JfUMYPr1bZXLzVgkXj5IOTBJw2EMRLzY3xVYC9i6koFnhZaEpcvyUhmr1GCi1f4Zy2F_2Mt-mX-2CwM3DC78RNIHD4R4fVt1GGkApGheV0EfEb_WeEJzogZZ8o%3Dk-no!7i3024!8i4032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-001-1.jpg","alt":"Entrada de La Viniteca con dos barricas en la vitrina"}]},{"nombre":"Manuel P.","estrellas":5,"fecha":"Hace 3 meses","texto":"Los mejores vinos, la mejor atención y detalle de cada vino para la mejor elección","avatar":"assets/resenas/perfil-002.png","medios":[{"mini":"assets/resenas/visita-002-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBArQGDEIVAxMPqKlG-tTzv!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WguWxtgAdQQZjHzJTao_lwhdFnNAYv45MHm9JILzJpUwwHqspnH_DR4_O8qbsBY0lJkK0C9PmJaTHpFfAr50uN2zVEHT9oXOn9KezDm1426lTq20Y2Jw4Z-Ebq4nhvx1d29EQxpQvl0MetO%3Dk-no!7i9024!8i12032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-002-1.jpg","alt":"Botella en un estuche rojo de La Viniteca"},{"mini":"assets/resenas/visita-002-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBVHfkexpJMezKODtRcNu6N!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WiVAEHUIMjIXPki4l2U_ZuVW5aqyoiRiPL62Sv9vVh_szMGTMyeQZ8yTN31cKFCWBT1yXTl8FhGaj6Be4cvhDu23TAPiIE_-arsk_PAqDVObmxprncu3nb4u38SZEmYlXp-EVeFW9pnMkvZ%3Dk-no!7i9024!8i12032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-002-2.jpg","alt":"Detalle de la etiqueta de San Marzano"},{"mini":"assets/resenas/visita-002-3-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhDjtjuOpjHGWS03Aro-Z32A!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8Wg3cRyAryYkEaZm5bQ7lpMfc60n_C6Lk3NIge7N-4ACcue9hbeF-n1SgbtKDjayu_ScUPGK97d3Qkq0x81BDY5m-dVxyFDk0XCc7IzCC5SOWIYdMAsrUGxyNf_5lX92_0rVP156CTU5AHrN%3Dk-no!7i9024!8i12032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-002-3.jpg","alt":"Texto de la contraetiqueta de San Marzano"}]},{"nombre":"Lucia M.","estrellas":5,"fecha":"Hace un año","texto":"Excelente colección de vinos que no encuentras en canales tradicionales. Los precios super buenos y la atención es demasiado personalizada! Volveremos por esas pizzas y pastas italianas","avatar":"assets/resenas/perfil-003.png","medios":[{"mini":"assets/resenas/visita-003-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhDD8HHSJ8GtZKXjgqoWC8vm!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgqMqjUkUpaWLYGCLLYgxYw90nfHa5MhvMxI2zKbRm_YciapG5TVTvSdAYtmarXxa8t7KvJw_rJnQMbaXSjsxrNdO8t7a2rMNj6FJhZLD6gc8i0UE7oS0Aj2qf57QLUD0P2PD3iNPclZrg%3Dk-no!7i1080!8i1920!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","duracion":"0:05","alt":"Pizza recién cortada"},{"mini":"assets/resenas/visita-003-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhA7VsfaCV74lPOABNMYF5aP!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjTazxQsoOekF9BF5WzDH0pfhoGx96taTlPF03R-HCa46KodrKsFBhjnZhmbNlfj3CU5gU3yPlHUBa-H2aiWjvwf7cJjGZeYL60EfQgZ3aiOjP5faHHrzWAddM-NldJbV2ZmOWuEMEKG0LR%3Dk-no!7i1080!8i1920!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","duracion":"0:05","alt":"Dos copas frente a los estantes de vino"},{"mini":"assets/resenas/visita-003-3-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhDX9766eDnGujxtuf-fUCtV!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WhehxBK4jFWUkPaNnDWM7wdueRLnOaEpTUelak8QLob-U_OY0irMkjn7-JTIny8bnL3NpKxTE92Xg_ggYEhJjJFnNs-PET2vuCO8-t41FtUwFYzaLKcT0P_4SZAAwgbEYvbrT1jIjjbVixY%3Dk-no!7i1080!8i1920!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","duracion":"0:07","alt":"Recorrido por las estanterías de la tienda"}]},{"nombre":"Thalles N.","estrellas":5,"fecha":"Hace 11 meses","texto":"El mejor lugar en Lima para tomar vino.\nExcelente selección y atención impecable por parte de Alessandro.","avatar":"assets/resenas/perfil-004.png","medios":[{"mini":"assets/resenas/visita-004-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhAvyJ1bmt1ripAPSmPfxyq5!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WiYdG9CEWGiM72eXtUaeeEVakp_sAIIkKeYiJAuoVkz8ldeLp9azayF6ES9uHqAwYdxNojls-xu-uhPoxGT7AqXM3a8SJUtmnu6b_713_K8bZb8f7dD0hUkO8tJKXfadHk0Uh3YVLqAusiU%3Dk-no!7i3024!8i4032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-004-1.jpg","alt":"Botella de Aloxe-Corton junto a una copa de vino tinto"},{"mini":"assets/resenas/visita-004-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBrOJteP545UPfEOZEVVIDQ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjSUrIFLe38djD8R-Dsjy-azCZp4K_hMgexYLpAfds4SjFswXHFuny0_PY6jyYaUJRzTa9xWAOT77YuXLeFU9l-sNguXnP47ZnwOQrNelAEhiBlNSkL5aKwDuwFK7s1vaApR_Ttn4jwGw_T%3Dk-no!7i3024!8i4032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-004-2.jpg","alt":"Botella de Arcane XV y una copa de tinto"}]},{"nombre":"Esteban H.","estrellas":5,"fecha":"Hace 2 años","texto":"Excelente lugar para degustar el vino que uno compra, me lleve una grata sorpresa al saber más de vinos peruanos, me atendió Paul, una muy agradable persona, que compartió su tiempo y conversación por un largo rato, pase un gran e inesperado momento, muchas gracias.","avatar":"assets/resenas/perfil-005.png","medios":[{"mini":"assets/resenas/visita-005-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICT7efTiQE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8Wh6JFTybaq_T-WVqdX978Ns0U4_B9-H9JHEGS9QDh5JXvyEbVgIpvh_ut9s2gkdvtOuYsVMUyDm6BZ_IYyLquz_nztJntoKtEjehEWOau61nFm9GVoTafRogcDQn07gFsR5DaaBjg%3Dk-no!7i2252!8i4000!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-005-1.jpg","alt":"Copa de vino tinto sobre una barrica frente a los estantes"},{"mini":"assets/resenas/visita-005-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICT7efTSQ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgR7anxMu3gAATaMLKE-jFNo_NEZaZK-69GTa8kpdbJmmzN2mBW2akH5HWlwpTlV0JwSdk2xDse8ccPpcOaee-AFkMk9wj9sPNfBsCmvAoPzVivDH5eZ9PbX5BVgo0ds54qTeo%3Dk-no!7i2252!8i4000!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-005-2.jpg","alt":"Cajas de madera con botellas en la cava"}]},{"nombre":"Peppe","estrellas":5,"fecha":"Hace un año","texto":"La Viniteca es un excelente lugar para descubrir vinos de gran calidad. La atención es profesional, conocen muy bien cada etiqueta y saben recomendar según el gusto y la ocasión. El ambiente es agradable y siempre tienen novedades interesantes. Muy recomendable para quienes buscan una buena experiencia en el mundo del vino. 🍷…","avatar":"assets/resenas/perfil-006.png","medios":[]},{"nombre":"Javier A.","estrellas":5,"fecha":"Hace 3 años","texto":"Excelente lugar para comprar, degustar y hasta aprender sobre todo tipo de vinos, cuenta con un sommelier muy amable y capacitado al aconsejarnos.","avatar":"assets/resenas/perfil-007.png","medios":[{"mini":"assets/resenas/visita-007-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgIDhsqaTdw!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjT47iOFU-lxwUPX4IzoMn8TdP9KT6tNx4JRTNsGCLIM37kPUxcxfzNPSQO-bwy0XVgCOz8iaGGCMVC3bNMXHqU3WviZZW9HpEsL5vOM3d0hpH5z7K8-GSEEaQf1j88CJ06whXv%3Dk-no!7i2144!8i4608!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-007-1.jpg","alt":"Estanterías de madera y luces del salón"}]},{"nombre":"James C.","estrellas":5,"fecha":"Hace 2 meses","texto":"Great selection of argentine and Italian wines.","avatar":"assets/resenas/perfil-008.png","medios":[]},{"nombre":"Claudio C.","estrellas":5,"fecha":"Hace 5 meses","texto":"Excelente variedad de vinos y la asesoría para comprarlos","avatar":"assets/resenas/perfil-009.png","medios":[]},{"nombre":"Jᴓrge A.","estrellas":5,"fecha":"Fecha de edición: Hace 8 años","texto":"Buen lugar para adquirir y degustar vinos. Bastante amabilidad en el servicio. Ambiente tranquilo y acogedor tipo bodega vintage, excelente para una plática.","avatar":"assets/resenas/perfil-010.png","medios":[{"mini":"assets/resenas/visita-010-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgIC4h9vBqgE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WhFntaQxIOpXQBpGvcO5-UcqVGx1f20bAKnlNK8cQQK4fclZQoFfwrFbF0URyjfRJd8hR1oTCOqW3aHKehmRUq70WleZSQFbuLggHXHPq8ZQKrupG4-cHCPVxWxJg1j6fgEa46gbw%3Dk-no!7i3465!8i4616!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-010-1.jpg","alt":"Botella de Verum y copas sobre la mesa de vidrio"}]},{"nombre":"D F.","estrellas":5,"fecha":"Fecha de edición: Hace 6 meses","texto":"Good selection,  knowledgeable staff. Casey was very helpful with the excellent selection of Argentine wines","avatar":"assets/resenas/perfil-011.png","medios":[]},{"nombre":"rachel M.","estrellas":5,"fecha":"Hace un año","texto":"highly knowledgeable and friendly staff. they have mostly french and italian wines, but the staff helped us pick out an EXCELLENT Argentinean Merlot and a Peruvian White, both at good prices.","avatar":"assets/resenas/perfil-012.png","medios":[]},{"nombre":"Deisy M.","estrellas":5,"fecha":"Hace un año","texto":"Precioso lugar, con un ambiente especial para degustar vinos exquisitos y lo mejor: una atención tan amable, espontánea y cálida. Realmente fascinada ❤️","avatar":"assets/resenas/perfil-013.png","medios":[]},{"nombre":"Zekun S.","estrellas":5,"fecha":"Hace 9 años","texto":"Very good, small and unique wine bar in Lima where you even can find natural wine from Peru. Diego is very good at what he does and he surely can recommend many good wines to consumers. Many decent Bordeaux here.","avatar":"assets/resenas/perfil-014.png","medios":[]},{"nombre":"Gustavo M.","estrellas":5,"fecha":"Fecha de edición: Hace 5 años","texto":"Gran variedad de vinos y muy buena atención. El personal es muy amable y saben guiarte adecuadamente. Uno entra con un presupuesto y lo respetan totalmente.","avatar":"assets/resenas/perfil-015.png","medios":[]},{"nombre":"Antonio L.","estrellas":5,"fecha":"Hace 3 años","texto":"Great place , great people, fantastic products.\nIt is my favorite place to enjoy when I go to Lima. George is an incredible Manager.\nThank you for your hospitality!","avatar":"assets/resenas/perfil-016.png","medios":[]},{"nombre":"Fabrizio V.","estrellas":4,"fecha":"Hace 6 años","texto":"Un local con un escaparate pequeño, pero a mi parecer hecho con buen gusto.\nUna vez dentro, me sorprendí realmente por la gran variedad de vinos. Como fui buscando vinos italianos, puedo compartir que ofrecen de varias regiones como sicilia, veneto, puglia. Vi Chianti y venden una mezcla de verdejo con albariño portugués.\nCerca a la caja, pude ver que ofrecen igualmente licores.\nVariedad de precios y algunos vinos que pienso no se encuentran en muchos de los negocios de vino.\nRegresaré para comprar más.","avatar":"assets/resenas/perfil-017.png","medios":[]},{"nombre":"Rodrigo R.","estrellas":5,"fecha":"Hace 7 años","texto":"Por la primera vez me fue y me encantó. La viniteca es de un italiano muy simpático y tiene una variedad de rótulos para todos los gustos y bolsillos, muchos de Italia pero de otros países también. Si puede simplesmente comprar una botella para llevar, o tomarla ahí o pedir por copas (y así probar vários rótulos) acompañados por quesos y jamones.\nEl sitio es pequeño, tiene tres o cuatro mesitas, y es ideal para juntar un par de amigos, su pareja o para una primera cita pues si puede disfrutar de un buen vino mientras se tiene una charla agradable en un ambiente agradable y tranquilo.","avatar":"assets/resenas/perfil-018.png","medios":[]},{"nombre":"Roberto R.","estrellas":5,"fecha":"Hace 8 años","texto":"Hoy hicimos una cata de vinos blancos en un lugar a destacar en la ciudad de Lima: La Vinacoteca. Gerenciada por italianos con un gusto por el buen hacer, con una selección de vinos de calidad, de bodegas diferentes. Un bonito negocio que disfrutamos en cada visita.\nMaestro y director de la cata de hoy: Carlos de Piérola.","avatar":"assets/resenas/perfil-019.png","medios":[]},{"nombre":"Maria M.","estrellas":5,"fecha":"Hace un año","texto":"Al visitarlo te trasladas a un ambiente acogedor, además de su excelente atención. Calidad en cada uno de sus productos.","avatar":"assets/resenas/perfil-020.png","medios":[]},{"nombre":"Ignacio S.","estrellas":4,"fecha":"Hace 8 años","texto":"Seguramente uno de las mejores bodegas de Lima, sabe, entiende , asesora, tiene una cava atemperada interesante con unos vinos extraordinarios, Un chanapana frances muy interesante, tiene productos de calidad mas que aceptables calidad precio como es su vino Albarado Reyes y algún vino francés y  en su la bodega atemperada que es capricho de Baco con su correspondiente caprichoso costo. Conservas interesantes donde podemos mencionar sus anchoas , sus alcaparras. Una zona de catas bien elaborada. SE nota que el propietarios es italiano con sugerentes vino de  Portugal, España, Francia, Italia, Chile, Argentina, California, Australia, . Tambien tiene interesante Brandy. Tiene muy claro la Botella MAGNUM cosa que es de agradecer a los amantes del vino.\nA mejorar ampliar la DO Rivera del Duero, DO Priorato, Toscana, Piamonte,Burdeux, Bourgogne, Beajulais, Wutemberg, RRheintenger. Seguramente eso supondria una inversion de un riesgo considerable.\nEs seguramente mi lugar preferido para vino en LIma.\nPuntuación global 4,6,","avatar":"assets/resenas/perfil-021.png","medios":[]},{"nombre":"Mariela M.","estrellas":5,"fecha":"Hace un año","texto":"Calidad en todas las variedades de vino que ofrecen y una excelente atención","avatar":"assets/resenas/perfil-022.png","medios":[]},{"nombre":"Daniel B.","estrellas":5,"fecha":"Hace 2 años","texto":"Espectacular, simplemente espectacular. La atención, los vinos y los demás insumos traídos directamente de Italia son increíbles","avatar":"assets/resenas/perfil-023.png","medios":[]},{"nombre":"Jorge G.","estrellas":5,"fecha":"Hace 9 años","texto":"Se encuentran muy buenos vinos por copas a precio razonables, si te gustan los compras por botella .Y lo mejor es que tienes una excelente atención  de uno de los mejores Sommeliers del medio. Eso no lo vas a encontrar en otra parte!","avatar":"assets/resenas/perfil-024.png","medios":[]},{"nombre":"Lucciano D.","estrellas":5,"fecha":"Hace un año","texto":"Excelente atención y gran variedad de vinos","avatar":"assets/resenas/perfil-025.png","medios":[]},{"nombre":"Robbie","estrellas":5,"fecha":"Hace 2 años","texto":"I found exactly what I was hoping for in this store - some bottles from small-scale Peruvian winemakers, thanks to the help and expertise of the staff!","avatar":"assets/resenas/perfil-026.png","medios":[]},{"nombre":"Michael K.","estrellas":5,"fecha":"Hace 9 años","texto":"Neat wine store , friendly staff and very knowledgeable. They also have wine tasting by the glass if one cares to sample the wines.","avatar":"assets/resenas/perfil-027.png","medios":[]},{"nombre":"Rafael A.","estrellas":5,"fecha":"Hace 8 años","texto":"Gran variedad de vinos para todos los gustos y precios, para los que se inician y para conocedores del vino. Excelente atención","avatar":"assets/resenas/perfil-028.png","medios":[]},{"nombre":"Roger F.","estrellas":5,"fecha":"Hace 3 años","texto":"Excelente atencion. Entrega a tiempo, sin demoras. Excelente producto.  En verdad me siento satisfecho con el servicio brindado.","avatar":"assets/resenas/perfil-029.png","medios":[]},{"nombre":"Imran J.","estrellas":5,"fecha":"Hace 4 años","texto":"Helped me pick out a bottle and delivered it within 1 hour. Great service and wide selection!","avatar":"assets/resenas/perfil-030.png","medios":[]},{"nombre":"robert G.","estrellas":5,"fecha":"Hace un año","texto":"Un gran sitio para aprender y disfrutar del vino","avatar":"assets/resenas/perfil-031.png","medios":[]},{"nombre":"Luis M.","estrellas":5,"fecha":"Hace un año","texto":"La  mejor de Lima, excelente ambiente, calidad, precio y atención esmerada..","avatar":"assets/resenas/perfil-032.png","medios":[]},{"nombre":"Lirio G.","estrellas":5,"fecha":"Hace 4 años","texto":"Es una muy buena tienda toda variedad de vinos a muy buenos precios la atencion es muy  buena 🙂 l…","avatar":"assets/resenas/perfil-033.png","medios":[]},{"nombre":"Robert G.","estrellas":4,"fecha":"Hace 7 años","texto":"Great little wine store, the owner really knows his wine and helped us choose a excellent wine from Peru.","avatar":"assets/resenas/perfil-034.png","medios":[]},{"nombre":"Nicolas S.","estrellas":5,"fecha":"Hace 8 años","texto":"Muy buen servicio. Muy buena variedad de vinos Italianos y Argentinos notte otros.","avatar":"assets/resenas/perfil-035.png","medios":[]},{"nombre":"rodrigo S.","estrellas":5,"fecha":"Hace un año","texto":"Excelente atención y la calidad de las bebidas es grandiosa.","avatar":"assets/resenas/perfil-036.png","medios":[]},{"nombre":"Jorge R.","estrellas":5,"fecha":"Hace 10 años","texto":"Atención excelente y una increíble variedad de vinos de calidad.","avatar":"assets/resenas/perfil-037.png","medios":[]},{"nombre":"Milagritos R.","estrellas":5,"fecha":"Hace 9 años","texto":"Maravillosa selección de vinos. Muy buena atención. Tabla de quesos y fiambres de primera.","avatar":"assets/resenas/perfil-038.png","medios":[]},{"nombre":"edaurdo R.","estrellas":5,"fecha":"Hace 7 años","texto":"Super amabilidad y super variedades en vinos recomendado al 1000%","avatar":"assets/resenas/perfil-039.png","medios":[]},{"nombre":"Willy V.","estrellas":4,"fecha":"Hace 7 años","texto":"Excelente rincón para buscar vinos italianos y piqueos también","avatar":"assets/resenas/perfil-040.png","medios":[]},{"nombre":"Emanuela P.","estrellas":4,"fecha":"Hace 9 años","texto":"Buenos vinos y buena comida.. buenísimos lugar donde tomar en compañía","avatar":"assets/resenas/perfil-041.png","medios":[]},{"nombre":"Diego E.","estrellas":5,"fecha":"Hace 2 años","texto":"Calidad de vinos variada, oportunidad de experimentar vinos nuevos","avatar":"assets/resenas/perfil-042.png","medios":[]},{"nombre":"German L.","estrellas":5,"fecha":"Hace 7 años","texto":"Puedes escoger un buen vino y tomarlo ahí con variedad de piqueos\nBuenos precios","avatar":"assets/resenas/perfil-043.png","medios":[]},{"nombre":"Fabiana C.","estrellas":5,"fecha":"Hace un año","texto":"Excelente lugar de calidad y muy cómodo 🥰…","avatar":"assets/resenas/perfil-044.png","medios":[]},{"nombre":"Mauricio M.","estrellas":5,"fecha":"Hace 6 años","texto":"Buenos vinos y una excelente atención.","avatar":"assets/resenas/perfil-045.png","medios":[]},{"nombre":"Ciro (.","estrellas":5,"fecha":"Hace 8 años","texto":"Cuando busques vinos este es el sitio","avatar":"assets/resenas/perfil-046.png","medios":[{"mini":"assets/resenas/visita-046-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID44IXKoAE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjXbtlMCJBMNj_0VCH5G1gnNIeCz7_fW6u6fHoSuiFti54x7SWASVGk8iWdebKmd8GMd8dgsueCRLIqrBIGfaHolS4YbgJxf9G431HTaRqbAuajvKDpHPM015WLSVTZ8ZmAjeG96g%3Dk-no!7i731!8i1310!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-046-1.jpg","alt":"Botellas en cajas abiertas al lado de los botelleros"}]},{"nombre":"Jean V.","estrellas":5,"fecha":"Hace 8 años","texto":"Excelente buenisima gama de vinos","avatar":"assets/resenas/perfil-047.png","medios":[]},{"nombre":"Roxana N.","estrellas":5,"fecha":"Hace 8 años","texto":"La atención muy buena y los vinos de primera!","avatar":"assets/resenas/perfil-048.png","medios":[]},{"nombre":"Geraldo C.","estrellas":4,"fecha":"Hace 5 años","texto":"Buena variedad de vinos y productos gourmet.","avatar":"assets/resenas/perfil-049.png","medios":[]},{"nombre":"Guillermo W.","estrellas":4,"fecha":"Hace 8 años","texto":"Variedad de vinos y puedes probar los vinos que te interesan muy buena atencion del vendedor!!!","avatar":"assets/resenas/perfil-050.png","medios":[]},{"nombre":"Olef E.","estrellas":5,"fecha":"Hace 7 años","texto":"Excelente atención,  y ahora también pizzas via Rappy","avatar":"assets/resenas/perfil-051.png","medios":[]},{"nombre":"Jorge L.","estrellas":5,"fecha":"Fecha de edición: Hace 8 años","texto":"A1 - excelente atención!!","avatar":"assets/resenas/perfil-052.png","medios":[{"mini":"assets/resenas/visita-052-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICkqsLV1wE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjMn_GkD6fsmb4PoeU61mqfxdOKOXP4q3M1begQ4fTLEbQDnPwZM9hR_7o1jB3GeeBykBVMkdgWVZDSKxbYGmnESZDAtBNBsARB-PNYXeZfzc0uD8aLFUDYBuRznFKKxr4RoKD1kw%3Dk-no!7i3120!8i4160!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-052-1.jpg","alt":"Botella de Château Rouët frente a los estantes"}]},{"nombre":"Ricardo D.","estrellas":5,"fecha":"Hace 8 años","texto":"Lo mejor de vinos en Lima... Matteo y Leone unos cracks","avatar":"assets/resenas/perfil-053.png","medios":[]},{"nombre":"Jonh M.","estrellas":5,"fecha":"Fecha de edición: Hace 9 años","texto":"Los mejores vinos y buen trato","avatar":"assets/resenas/perfil-054.png","medios":[]},{"nombre":"Pedro E.","estrellas":5,"fecha":"Hace 7 años","texto":"Buenos vinos y buena atención","avatar":"assets/resenas/perfil-055.png","medios":[]},{"nombre":"Juan C.","estrellas":5,"fecha":"Hace 7 años","texto":"Una grata experiencia con gente que sabe de vinos","avatar":"assets/resenas/perfil-056.png","medios":[]},{"nombre":"Ivan S.","estrellas":5,"fecha":"Hace 8 años","texto":"Los mejores vinos de Lima estan aqui","avatar":"assets/resenas/perfil-057.png","medios":[]},{"nombre":"Fabio S.","estrellas":5,"fecha":"Hace 6 años","texto":"Good selection of Italian wines.","avatar":"assets/resenas/perfil-058.png","medios":[]},{"nombre":"Miguel V.","estrellas":5,"fecha":"Hace 5 años","texto":"Buenos vinos y ingredientes para pastas y platos italianos.","avatar":"assets/resenas/perfil-059.png","medios":[]},{"nombre":"Oscar C.","estrellas":4,"fecha":"Fecha de edición: Hace 7 años","texto":"Selecto y deliciosos néctares de uvas. Vinos, piscos y otros licores del mundo!","avatar":"assets/resenas/perfil-060.png","medios":[]},{"nombre":"luis G.","estrellas":3,"fecha":"Hace 7 años","texto":"Degustar un buen licor y tal vez una hamburguesa 😊…","avatar":"assets/resenas/perfil-061.png","medios":[]},{"nombre":"J C.","estrellas":5,"fecha":"Hace 8 años","texto":"Food and wine by the glass at this very nice wine bar.","avatar":"assets/resenas/perfil-062.png","medios":[]},{"nombre":"MrLookusta","estrellas":5,"fecha":"Hace 7 años","texto":"Buenos vinos y buena gente!","avatar":"assets/resenas/perfil-063.png","medios":[]},{"nombre":"Patricia C.","estrellas":5,"fecha":"Hace 7 años","texto":"Excelentes vinos ... precios accesibles...","avatar":"assets/resenas/perfil-064.png","medios":[]},{"nombre":"Gregory S.","estrellas":5,"fecha":"Hace 9 años","texto":"Excellent neighborhood wine shop.","avatar":"assets/resenas/perfil-065.png","medios":[]},{"nombre":"Reynaldo P.","estrellas":5,"fecha":"Hace 8 años","texto":"Buen lugar y la gente es bien asesorada","avatar":"assets/resenas/perfil-066.png","medios":[]},{"nombre":"BABY H.","estrellas":5,"fecha":"Hace 5 años","texto":"Satisfecha con sus exelentes productos.","avatar":"assets/resenas/perfil-067.png","medios":[]},{"nombre":"Paolo V.","estrellas":4,"fecha":"Hace 9 años","texto":"Excelente variedad y precios oportunos","avatar":"assets/resenas/perfil-068.png","medios":[]},{"nombre":"Alexandra M.","estrellas":5,"fecha":"Hace 5 años","texto":"Lindo  lugar y excelente  atención","avatar":"assets/resenas/perfil-069.png","medios":[]},{"nombre":"Matias F.","estrellas":5,"fecha":"Hace 7 años","texto":"La mejor selección de vinos de Lima","avatar":"assets/resenas/perfil-070.png","medios":[]},{"nombre":"Walter C.","estrellas":4,"fecha":"Hace 3 años","texto":"Buen vino, buena atención","avatar":"assets/resenas/perfil-071.png","medios":[]},{"nombre":"Arturo N.","estrellas":4,"fecha":"Hace 8 años","texto":"Muy buena atencion !!!!","avatar":"assets/resenas/perfil-072.png","medios":[]},{"nombre":"Pedro B.","estrellas":5,"fecha":"Hace 7 años","texto":"Muy buenas opciones","avatar":"assets/resenas/perfil-073.png","medios":[]},{"nombre":"Dany P.","estrellas":1,"fecha":"Hace 4 años","texto":"Mal servicio precios caros","avatar":"assets/resenas/perfil-074.png","medios":[]},{"nombre":"Claudia A.","estrellas":5,"fecha":"Hace 8 años","texto":"Variedad y excelente atención.","avatar":"assets/resenas/perfil-075.png","medios":[]},{"nombre":"Giovanni B.","estrellas":5,"fecha":"Hace 8 años","texto":"buenas opciones de vinos y demás bebidas","avatar":"assets/resenas/perfil-076.png","medios":[]},{"nombre":"Rosario","estrellas":5,"fecha":"Hace 3 años","texto":"Buenos precios","avatar":"assets/resenas/perfil-077.png","medios":[]},{"nombre":"Carlos V.","estrellas":5,"fecha":"Hace 7 años","texto":"Gran variedad de vinos","avatar":"assets/resenas/perfil-078.png","medios":[]},{"nombre":"Gladys A.","estrellas":5,"fecha":"Hace un año","texto":"Excelente👌…","avatar":"assets/resenas/perfil-079.png","medios":[]},{"nombre":"Chaval C.","estrellas":5,"fecha":"Hace 8 años","texto":"Lo maximo","avatar":"assets/resenas/perfil-080.png","medios":[]},{"nombre":"Carlos G.","estrellas":4,"fecha":"Hace 8 años","texto":"Buena atencion","avatar":"assets/resenas/perfil-081.png","medios":[]},{"nombre":"hernan C.","estrellas":3,"fecha":"Hace 7 años","texto":"Buena pero no barata","avatar":"assets/resenas/perfil-082.png","medios":[]},{"nombre":"Miluska B.","estrellas":5,"fecha":"Hace 5 años","texto":"Vinos exclusivos importados","avatar":"assets/resenas/perfil-083.png","medios":[]},{"nombre":"César C.","estrellas":5,"fecha":"Hace 6 años","texto":"Variedad, orden, productos","avatar":"assets/resenas/perfil-084.png","medios":[]},{"nombre":"Roberto Y.","estrellas":5,"fecha":"Hace 8 años","texto":"Bien","avatar":"assets/resenas/perfil-085.png","medios":[]},{"nombre":"Jorge B.","estrellas":5,"fecha":"Hace 11 años","texto":"Great!","avatar":"assets/resenas/perfil-086.png","medios":[]},{"nombre":"Mayra P.","estrellas":5,"fecha":"Hace 7 años","texto":"Variedad y amabilidad.","avatar":"assets/resenas/perfil-087.png","medios":[]},{"nombre":"Daniel J.","estrellas":5,"fecha":"Hace 7 años","texto":"Great service","avatar":"assets/resenas/perfil-088.png","medios":[]},{"nombre":"Daniel V.","estrellas":5,"fecha":"Hace 8 años","texto":"Genial","avatar":"assets/resenas/perfil-089.png","medios":[]},{"nombre":"Franco R.","estrellas":5,"fecha":"Hace 8 años","texto":"Excelencia en vinos","avatar":"assets/resenas/perfil-090.png","medios":[]},{"nombre":"federico G.","estrellas":5,"fecha":"Hace 6 años","texto":"Calidad superior","avatar":"assets/resenas/perfil-091.png","medios":[]},{"nombre":"Alessandro G.","estrellas":5,"fecha":"Hace 6 años","texto":"Top en Lima !","avatar":"assets/resenas/perfil-092.png","medios":[]},{"nombre":"Ronald P.","estrellas":5,"fecha":"Hace 7 años","texto":"Extraordinarios vinos!!","avatar":"assets/resenas/perfil-093.png","medios":[]},{"nombre":"jose G.","estrellas":4,"fecha":"Hace 9 años","texto":"Buena atención","avatar":"assets/resenas/perfil-094.png","medios":[]},{"nombre":"Rosalia D.","estrellas":5,"fecha":"Fecha de edición: Hace 3 años","texto":"Lo maximo!!!","avatar":"assets/resenas/perfil-095.png","medios":[]},{"nombre":"Oscar N.","estrellas":4,"fecha":"Hace 8 años","texto":"Excelente","avatar":"assets/resenas/perfil-096.png","medios":[]},{"nombre":"Pierre C.","estrellas":5,"fecha":"Hace 7 años","texto":"Excelente","avatar":"assets/resenas/perfil-097.png","medios":[]},{"nombre":"Luiz","estrellas":5,"fecha":"Hace 5 meses","texto":"Excelente lugar para comprar vinos, incluyendo opciones peruanas. Servicio muy atento.\n\n¡Lo recomiendo!","avatar":"assets/resenas/perfil-098.png","medios":[{"mini":"assets/resenas/visita-098-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhCxw0EIgPoDhY3Px75QhTM2!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8Wj0ij3cuhPTXpDA02qIzcDN0tUBFwEKGYOljYJWf3DZHc6QhagVPj086IWfqOq7tH4qyy8kp3cq7iSvWZS2KHHfellYuOiW0iKpvN95ImOjsTRwhpGfRUIJ5EpZV4c5RMHEYvf8qYAGKCdP%3Dk-no!7i4284!8i5712!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-098-1.jpg","alt":"Vinos en estantes de madera iluminados desde arriba"},{"mini":"assets/resenas/visita-098-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhD6xOCogztEbO-IH5JHZQUd!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8Wh4b5xtatDF5DVUXW8ccb_FNYt7XZJPYpYupeG3F94wSeNCZsqbpXvTJ6S1jSoUsZcfqDIHh5uUdr740UH4grxDphkEZA3MeiiGsTa8ik3U3CgD9qhA8FkNbdZMCzX6D3RlalN-koEq93U%3Dk-no!7i4284!8i5712!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-098-2.jpg","alt":"Botellas de vino blanco en exposición"},{"mini":"assets/resenas/visita-098-3-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBey44rj7w6qqbFC1OJzrdh!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgsTLjWq6bzbnyNoPw8lJyXEmNMD5Wo2kbcysH7YdG84kxj_8zlDbQndB8Lbwgng1gXuYxSHd2y7IagVHq35NSOd58P5C2V5wzt7YbA4fWFIaylJxEJ2ByGLZD2b2gVfgBp1uJBGgBCDzW3%3Dk-no!7i4284!8i5712!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-098-3.jpg","alt":"Vinos tintos con etiquetas de precio"},{"mini":"assets/resenas/visita-098-4-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhC3p3iXKZvCKQEvPsE5tt89!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WhtUMCTDBlF7aniJO0ELnhFieGJJIx7mQDu-rmFyDy8cKNsSB4sKLjAe1I4x2h5JMAYRXVeQyO3x7MLHWvXeKQbBc6UzS03Vp09_yXvOmSODEd15LT-5MQ25F4IRulQqowUf7Fuq-z3M_4%3Dk-no!7i4284!8i5712!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-098-4.jpg","alt":"Botellas de Perro Negro y Tres Generaciones"}]},{"nombre":"Luca C.","estrellas":5,"fecha":"Hace 6 meses","texto":"Excelente vinoteca italiana, donde se pueden comprar muchos vinos italianos a buen precio. También se pueden comprar productos como guanciale, pecorino, bizcochos de soletilla, pasta, etc. Muy buena y competente.","avatar":"assets/resenas/perfil-099.png","medios":[]},{"nombre":"Sergio C.","estrellas":5,"fecha":"Hace 7 años","texto":"Un lugar excelente, todo es de primera calidad, tanto el vino como la comida. ¡Enhorabuena!","avatar":"assets/resenas/perfil-100.png","medios":[]},{"nombre":"ivan M.","estrellas":5,"fecha":"Hace 2 años","texto":"Vinos italianos excepcionales y mucho más.\n\nLima, Miraflores","avatar":"assets/resenas/perfil-101.png","medios":[]},{"nombre":"Franco A.","estrellas":5,"fecha":"Hace 3 años","texto":"UN LUGAR IDEAL PARA CONOCER EL MUNDO DEL VINO Y LA CALIDAD DE LOS PRODUCTOS ITALIANOS.","avatar":"assets/resenas/perfil-102.png","medios":[]},{"nombre":"Kaisy D.","estrellas":5,"fecha":"Hace un año","texto":"","avatar":"assets/resenas/perfil-103.png","medios":[{"mini":"assets/resenas/visita-103-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgMCIoZqBuQE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgrUw8B5itpvgH4S2e3FWsyW4Zjp01q_UDiO4cnNoo9UHwprObleQIp6lBxDxnbM_FVswzqj5dBvZlhnuGBZNtsuuCiH8pR9vWcXyuHrkbC8IzC_6MQRuswef1meOoMbOaLpaajDg%3Dk-no!7i2448!8i3264!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-103-1.jpg","alt":"Pasillo de vinos con la barra al fondo"},{"mini":"assets/resenas/visita-103-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgMCIoZqBeQ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8Wg8UxYjWiKzoPDkeYt4HtCW7WUns8jxHXdSAH7CXrUGY_Jwhf4cXOuXSTR23APEvUt9vTC5yjs780qjscAccBVF7NWMOTphaZ9ptjdZFyoPr5STIFTu45U1htE2I3n08aNnyVw%3Dk-no!7i2448!8i3264!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-103-2.jpg","alt":"Letrero luminoso y botellas junto a la ventana"},{"mini":"assets/resenas/visita-103-3-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgMCIoZqB-QE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WibGHfYdrJ7w4_YgJhjRqzvQmSewyB_265UskRR5VPOmwWrDoUeUGm8R1fEqIbAUt_28NhhBKNS_sdWaZtKo11R0B7lcFWofl9A9OJ3y7-fQMhTGfRyPtgjEe2tJRcD9Zw2XBVHEg%3Dk-no!7i2448!8i3264!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-103-3.jpg","alt":"Frascos de conservas en exhibición"}]},{"nombre":"Andrea K.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-104.png","medios":[{"mini":"assets/resenas/visita-104-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID4o5vdPw!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgBvHeLpq9AItqq5WrS0zuocF1OCTeMlF9hkE9Xh9E-DcwlHD8AZK4iIVMmlWhzTFa74j49__LbE6a2pMC3JhGuJKttxhJBijkpKNVbEnm4D6SJWG44ioxgOul0KXbH7cAxW4U%3Dk-no!7i721!8i728!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-104-1.jpg","alt":"Botella de Le Grance y copa de blanco"},{"mini":"assets/resenas/visita-104-2-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID4o5u9iAE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjOmsdOoSrjH9IIbdv9RO6QQiSzuZ5Ev3w5wkSISJWgLuMJsH_Sm2maXY0pPFH4f42QqTTavnno_EiR4qGbubT9IDMLhQnvZFpe-Vz7xBQb7iwE7XSNXa8IIjAQ9qpZmznEFnD7rg%3Dk-no!7i721!8i728!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-104-2.jpg","alt":"Vino Hanami junto a una copa de tinto"},{"mini":"assets/resenas/visita-104-3-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID4o5u98AE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WjINmsobx7IophBuJftJ0exxdd0XMYha5VvkgX6RjLv_zUyZnV-dPNshwCl2-ERwVogdO184gF23I2pEFPSs1Q-u6eTI7ftB70lazLYvia32VeghNYbCgboQINDT84WJ2Zi-3ocPw%3Dk-no!7i722!8i728!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-104-3.jpg","alt":"Detalle de la etiqueta de un Cour-Cheverny"},{"mini":"assets/resenas/visita-104-4-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID4o5vdpwE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8Wi0f8lxW40m8ukOoDSxjzPQXT0HRfNyxPZIPHtN9eM1bIseY5ZnF-BcBs7MNLBon9xnUi_IY6kQgMYsMp79yTccPW3B5w8wNvCPdqCUy-xCuABiKzMulpTgI48hQ676cnQsrxQ8lA%3Dk-no!7i721!8i728!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-104-4.jpg","alt":"Botella de Bocado sobre la mesa"}]},{"nombre":"Danitza C.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-105.png","medios":[{"mini":"assets/resenas/visita-105-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICk-5rnJA!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgbsozJS-rBjZQk9WkqwQgDS_MB19u0v9V1YjJUd7fQaJ3ZOWsy5YXhtKITG_Seq3nt9PV0AB7GsxHpR3EOlNAOkqeADGozLAlflcRnN73vwxCM0vxuDV7u6SfTM09J1Wlxz2IV%3Dk-no!7i1960!8i4032!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-105-1.jpg","alt":"Copas de vino blanco y tinto sobre la mesa"}]},{"nombre":"javier P.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-106.png","medios":[{"mini":"assets/resenas/visita-106-1-mini.jpg","url":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICspZTLfw!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAL4_8WgsVvXT-i-6bgSgioIqi7nJ4_GyCs9XbJdSn2FvvX5ULpGh3NDYEPFbSp8jS6GytQqpvcCNKzcIx_Arr_WfQfjgk82hsnfpSXlmzBCZQKCqik1X08okA5CGB5DdOSPAI0G7OOs%3Dk-no!7i1080!8i1920!4m18!1m9!3m8!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!2sLa+Viniteca!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","foto":"assets/resenas/visita-106-1.jpg","alt":"Puerta de cristal con el logotipo de La Viniteca"}]},{"nombre":"Giuseppe S.","estrellas":5,"fecha":"Hace 7 años","texto":"Excelente vino","avatar":"assets/resenas/perfil-107.png","medios":[]},{"nombre":"Gianfranco C.","estrellas":5,"fecha":"Hace 9 meses","texto":"","avatar":"assets/resenas/perfil-108.png","medios":[]},{"nombre":"Daniel P.","estrellas":5,"fecha":"Hace un año","texto":"","avatar":"assets/resenas/perfil-109.png","medios":[]},{"nombre":"Jos M.","estrellas":3,"fecha":"Hace un año","texto":"","avatar":"assets/resenas/perfil-110.png","medios":[]},{"nombre":"Mario A.","estrellas":4,"fecha":"Hace un año","texto":"","avatar":"assets/resenas/perfil-111.png","medios":[]},{"nombre":"Ray3574 2.","estrellas":5,"fecha":"Hace un año","texto":"","avatar":"assets/resenas/perfil-112.png","medios":[]},{"nombre":"Grecia B.","estrellas":5,"fecha":"Hace un año","texto":"","avatar":"assets/resenas/perfil-113.png","medios":[]},{"nombre":"Selwyn R.","estrellas":5,"fecha":"Hace 2 años","texto":"","avatar":"assets/resenas/perfil-114.png","medios":[]},{"nombre":"nasim M.","estrellas":5,"fecha":"Hace 2 años","texto":"","avatar":"assets/resenas/perfil-115.png","medios":[]},{"nombre":"Agustín D.","estrellas":5,"fecha":"Hace 3 años","texto":"","avatar":"assets/resenas/perfil-116.png","medios":[]},{"nombre":"Luis G.","estrellas":5,"fecha":"Hace 3 años","texto":"","avatar":"assets/resenas/perfil-117.png","medios":[]},{"nombre":"Juan C.","estrellas":4,"fecha":"Hace 3 años","texto":"","avatar":"assets/resenas/perfil-118.png","medios":[]},{"nombre":"Susan R.","estrellas":5,"fecha":"Hace 4 años","texto":"","avatar":"assets/resenas/perfil-119.png","medios":[]},{"nombre":"pier C.","estrellas":5,"fecha":"Hace 5 años","texto":"","avatar":"assets/resenas/perfil-120.png","medios":[]},{"nombre":"Vinos P.","estrellas":5,"fecha":"Hace 5 años","texto":"","avatar":"assets/resenas/perfil-121.png","medios":[]},{"nombre":"juan Q.","estrellas":5,"fecha":"Hace 5 años","texto":"","avatar":"assets/resenas/perfil-122.png","medios":[]},{"nombre":"Rocio D.","estrellas":5,"fecha":"Hace 5 años","texto":"","avatar":"assets/resenas/perfil-123.png","medios":[]},{"nombre":"Freddy S.","estrellas":5,"fecha":"Hace 5 años","texto":"","avatar":"assets/resenas/perfil-124.png","medios":[]},{"nombre":"Carina C.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-125.png","medios":[]},{"nombre":"María A.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-126.png","medios":[]},{"nombre":"Victor G.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-127.png","medios":[]},{"nombre":"Ivanna R.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-128.png","medios":[]},{"nombre":"Gamalich P.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-129.png","medios":[]},{"nombre":"Aurora P.","estrellas":5,"fecha":"Hace 6 años","texto":"","avatar":"assets/resenas/perfil-130.png","medios":[]},{"nombre":"Roberto R.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-131.png","medios":[]},{"nombre":"Anthony B.","estrellas":4,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-132.png","medios":[]},{"nombre":"soledad M.","estrellas":4,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-133.png","medios":[]},{"nombre":"Ricardo N.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-134.png","medios":[]},{"nombre":"Mirian S.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-135.png","medios":[]},{"nombre":"Matias J.","estrellas":4,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-136.png","medios":[]},{"nombre":"Cindy C.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-137.png","medios":[]},{"nombre":"Armando Z.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-138.png","medios":[]},{"nombre":"Ian U.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-139.png","medios":[]},{"nombre":"Keiran N.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-140.png","medios":[]},{"nombre":"Victor R.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-141.png","medios":[]},{"nombre":"DIEGO N.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-142.png","medios":[]},{"nombre":"Edward O.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-143.png","medios":[]},{"nombre":"Willman T.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-144.png","medios":[]},{"nombre":"Leslie H.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-145.png","medios":[]},{"nombre":"B M.","estrellas":4,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-146.png","medios":[]},{"nombre":"José C.","estrellas":5,"fecha":"Hace 7 años","texto":"","avatar":"assets/resenas/perfil-147.png","medios":[]},{"nombre":"Roberto B.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-148.png","medios":[]},{"nombre":"Luis T.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-149.png","medios":[]},{"nombre":"Gisella S.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-150.png","medios":[]},{"nombre":"Jorge P.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-151.png","medios":[]},{"nombre":"Jaime S.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-152.png","medios":[]},{"nombre":"rubio B.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-153.png","medios":[]},{"nombre":"Karen T.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-154.png","medios":[]},{"nombre":"Carlos G.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-155.png","medios":[]},{"nombre":"Andrea P.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-156.png","medios":[]},{"nombre":"Chris V.","estrellas":4,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-157.png","medios":[]},{"nombre":"Edwin O.","estrellas":5,"fecha":"Hace 8 años","texto":"","avatar":"assets/resenas/perfil-158.png","medios":[]},{"nombre":"Mariana B.","estrellas":5,"fecha":"Hace 9 años","texto":"","avatar":"assets/resenas/perfil-159.png","medios":[]},{"nombre":"Douglas L.","estrellas":3,"fecha":"Hace 9 años","texto":"","avatar":"assets/resenas/perfil-160.png","medios":[]},{"nombre":"Aline S.","estrellas":4,"fecha":"Hace 9 años","texto":"","avatar":"assets/resenas/perfil-161.png","medios":[]},{"nombre":"Antonio O.","estrellas":4,"fecha":"Hace 9 años","texto":"","avatar":"assets/resenas/perfil-162.png","medios":[]},{"nombre":"Andrés H.","estrellas":5,"fecha":"Hace 9 años","texto":"","avatar":"assets/resenas/perfil-163.png","medios":[]},{"nombre":"Jimena D.","estrellas":3,"fecha":"Hace 9 años","texto":"","avatar":"assets/resenas/perfil-164.png","medios":[]},{"nombre":"Jorge A.","estrellas":5,"fecha":"Hace 10 años","texto":"","avatar":"assets/resenas/perfil-165.png","medios":[]},{"nombre":"Silvia C.","estrellas":4,"fecha":"Hace 10 años","texto":"","avatar":"assets/resenas/perfil-166.png","medios":[]},{"nombre":"Victor R.","estrellas":5,"fecha":"Hace 11 años","texto":"","avatar":"assets/resenas/perfil-167.png","medios":[]}],"total":167,"media":4.8,"fecha":"21 de diciembre de 2026"};
const pumo8=[{"archivo":"01-origen","categoria":"Origen","titulo":"Puglia, Italia","pie":"Primitivo del Salento de la bodega San Marzano.","alt":"Botella de Il Pumo frente a un viñedo al atardecer"},{"archivo":"02-perfil","categoria":"En boca","titulo":"Cuerpo pleno","pie":"Suave en boca, con un toque especiado.","alt":"El vino tinto de color rubí gira en la copa"},{"archivo":"03-aromas","categoria":"Aromas","titulo":"Cereza y ciruela","pie":"También se perciben notas de hierbas mediterráneas.","alt":"Cerezas, ciruelas y una rama de romero junto a la copa"},{"archivo":"04-maridaje","categoria":"Maridaje peruano","titulo":"Lomo saltado","pie":"Otras opciones de la casa son el osobuco y el queso manchego añejo.","alt":"Una copa de tinto y lomo saltado con papas y arroz"},{"archivo":"05-servicio","categoria":"Cómo servirlo","titulo":"De 16 a 18 °C","pie":"A esta temperatura se aprecian mejor sus notas frutales.","alt":"Vino tinto servido en una copa de cristal"}];
/* Galerías de todas las referencias: foto original y composiciones con la misma foto.
 * Las imágenes añadidas por el catálogo/panel tienen prioridad. Nunca se comparte
 * una fotografía entre referencias ni se simulan ángulos que no existen. */
function vnText13(html){
 const doc=new DOMParser().parseFromString(String(html||''),'text/html');
 doc.querySelectorAll('style,script,noscript').forEach(el=>el.remove());
 return doc.body;
}
function vnClean13(s){return String(s||'').replace(/\s+/g,' ').trim()}
function vnExcerpt13(s,n=145){
 s=vnClean13(s);if(s.length<=n)return s;
 const cut=s.slice(0,n+1),sentence=cut.match(/^.+?[.!?](?=\s|$)/)?.[0];
 if(sentence&&sentence.length>45)return sentence;
 return cut.slice(0,cut.lastIndexOf(' ' )>0?cut.lastIndexOf(' '):n).replace(/[,;:]$/,'')+'…';
}
function vnProductFacts13(p){
 const f=p.features||{},short=vnText13(p.short),long=vnText13(p.long);
 const body=vnClean13(short.textContent),paras=[...short.querySelectorAll('p,li')].map(e=>vnClean13(e.textContent)).filter(Boolean);
 const specific=(p.groups||[]).map(id=>C[id]?.name).find(n=>n&&!/^(Inicio|Home|Vinos & Espumosos|Ofertas|Todos|Productos)$/i.test(n));
 const heading=[...long.querySelectorAll('h2,h3,h4,h5,h6')];
 const after=(re,sel)=>{
  const h=heading.find(e=>re.test(e.textContent));if(!h)return [];
  const out=[];for(let next=h.nextElementSibling;next&&!/^H[1-6]$/.test(next.tagName);next=next.nextElementSibling){
   if(next.matches(sel))out.push(vnClean13(next.textContent));else next.querySelectorAll(sel).forEach(e=>out.push(vnClean13(e.textContent)));
  }return out.filter(Boolean);
 };
 const servicio=after(/temperatura|servicio/i,'p').join(' ').match(/\b\d{1,2}\s*(?:–|-|a|y)\s*\d{1,2}\s*°\s*C|\b\d{1,2}\s*°\s*C/i)?.[0];
 const pairing=after(/maridaje/i,'li').map(s=>s.replace(/^Maridaje\s*[^:]*:\s*/i,''));
 const includes=/incluye\s*:/i.test(body)?[...short.querySelectorAll('li')].map(e=>vnClean13(e.textContent)).filter(Boolean):[];
 const list=[...long.querySelectorAll('li')].map(e=>vnClean13(e.textContent)).filter(Boolean);
 const size=f['Tamaño']||p.name.match(/\b\d+(?:[.,]\d+)?\s*(?:ml|cl|litros?|lt|l|kg|gr|g)\b/i)?.[0]||'';
 const producer=f.Bodega||f.Marca||p.brand||'';
 const origin=[f['País'],f['Región']].filter(Boolean);
 const facts=[['Origen',f['País']],['Región',f['Región']],['Bodega / marca',producer],['Cepa',f.Cepa],['Tipo',f.Color||f.Tipo],['Dosaje',f.Dosaje],['Contenido',size],['Alcohol',f.Alcohol]].filter(([,v])=>v);
 const matchingYear=p.name.match(/\b(?:19|20)\d{2}\b/)?.[0];
 if(f.Añada&&(!matchingYear||matchingYear===String(f.Añada)))facts.push(['Añada',f.Añada]);
 const profile=paras.find(t=>t.length>=26&&!/^incluye\s*:/i.test(t))||body;
 const detailList=includes.length?includes.slice(0,4):list.filter(s=>!/^Maridaje/i.test(s)).slice(0,3);
 return {origin,producer,size,specific: specific||C[p.category]?.name||'',facts,profile,servicio,pairing,includes,detailList};
}
function vnSlides13(p){
 const pics=[...new Set((p.pics||[]).filter(Boolean))];if(!pics.length)return [];
 const originals=pics.map((src,i)=>({src,title:i?'Fotografía '+(i+1):'Fotografía principal',modo:'studio',pos:'50% 50%',origen:'',kind:'original',key:'original-'+i}));
 if(originals.length>=6)return originals;
 const v=vnProductFacts13(p), src=pics[0], kind=(kind,title,options={})=>({src,title,kind,key:kind,modo:'studio',pos:'50% 50%',...options});
 const name=p.name, primary=v.origin[0]||v.producer||v.specific||name, secondary=v.origin[1]||((primary!==v.producer)?v.producer:'');
 const facts=v.facts.filter(([k])=>!['Origen','Región','Bodega / marca'].includes(k)).slice(0,3);
 const uses=v.pairing.length?{title:'Maridaje',text:vnExcerpt13(v.pairing[0],125),second:v.servicio?'Servicio · '+v.servicio:''}:v.servicio?{title:'Temperatura de servicio',text:v.servicio}:v.includes.length?{title:'Qué incluye',items:v.includes.slice(0,4)}:v.detailList.length?{title:'Detalles',items:v.detailList.slice(0,3).map(s=>vnExcerpt13(s,62))}:v.profile?{title:'Sobre el producto',text:vnExcerpt13(v.profile,130)}:{title:'Presentación',text:v.size||name};
 const fallback=[kind('detalle','Detalle de la fotografía'),kind('editorial','Presentación del producto',{headline:name,second:v.producer||v.size}),kind('origen',v.origin.length?'Origen y selección':'Identidad del producto',{headline:primary,second:secondary,items:v.facts.filter(([k])=>['Bodega / marca','Cepa','Tipo','Contenido'].includes(k)).slice(0,2).map(([k,val])=>val).filter(val=>val!==primary&&val!==secondary)}),kind('perfil','Perfil del producto',{headline:v.profile? 'Perfil del producto':'Detalles del producto',text:vnExcerpt13(v.profile,144),facts:v.profile?facts.slice(0,2):facts}),kind('uso',uses.title,{headline:uses.title,text:uses.text,second:uses.second,items:uses.items})];
 return [...originals,...fallback.slice(0,Math.max(0,6-originals.length))];
}
function vnSlidePhoto13(p,f,main){
 const load=main?'eager':'lazy';
 if(f.kind==='original')return `<img src="${esc(f.src)}" class="${main?'mainImg':'v-preview'} studio" alt="${main?esc(p.name+' · '+f.title):''}" loading="${load}" draggable="false">`;
 const name=esc(p.name),kind=esc(f.kind),heading=esc(f.headline||''), second=esc(f.second||''),body=esc(f.text||'');
 const photo=`<span class="v13-photo"><img src="${esc(f.src)}" alt="${main?name:''}" loading="${load}" draggable="false"></span>`;
 const info=`<span class="v13-copy">${heading?`<strong>${heading}</strong>`:''}${second?`<span class="v13-sub">${second}</span>`:''}${body?`<span class="v13-description">${body}</span>`:''}${f.items?.length?`<span class="v13-lines">${f.items.map(t=>`<span>${esc(t)}</span>`).join('')}</span>`:''}${f.facts?.length?`<span class="v13-facts">${f.facts.map(([k,v])=>`<span><small>${esc(k)}</small><b>${esc(v)}</b></span>`).join('')}</span>`:''}</span>`;
 return `<span class="v13-scene v13-${kind}${main?' v13-large':' v13-thumb'}" data-vn-product="${p.id}" data-vn-scene="${kind}"${main?'':' aria-hidden="true"'}>${photo}${kind==='detalle'?`<span class="v13-detail-label">${name}</span>`:info}</span>`;
}

const v7={"maps":"https://www.google.com/maps/place/La+Viniteca/@-12.1170401,-77.0360674,17z/data=!4m8!3m7!1s0x9105c836e9b4bc03:0x1d9cac82a8503008!8m2!3d-12.1170401!4d-77.0360674!9m1!1b1!16s%2Fg%2F1yj2pcnb6","reels":[["DfIOzCuvmFJ","Un brindis con Drappier","Champagne"],["DdAhAAAN0zb","La vendimia, antes de la copa","En el viñedo"],["DdiTEi9tZBO","Un paseo por La Viniteca","Miraflores"],["Dd1WaXQHGBE","De vuelta entre botellas","La tienda"]]};

const htmlExt='target="_blank" rel="noopener noreferrer"';
const play7='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6 4.1Q6 2.2 7.7 3.2l13 7.9q1.55.9 0 1.8l-13 7.9Q6 21.8 6 19.9Z"/></svg>';
const icon7=(path)=>`<svg width="25" height="25" class="v-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const num7=n=>String(n).padStart(2,'0');
const textoInicial11='Selecciones para celebrar, regalar y disfrutar. Entrega en Lima en 24 a 48 h y despacho a todo el Perú.';
const heroFoto7=v=>v.pic==='imagenes/0fe0f018c5d1e654.PNG'?'assets/portada-v14.jpg':v.pic;
const heroNombre7=v=>{
  const s=esc(v.name),cortes=['para cada ocasión','para tu parrilla','para compartir y regalar'];
  const linea=cortes.find(x=>s.endsWith(x));
  return linea?s.slice(0,-linea.length)+`<em>${linea}</em>`:s;
};
const destino7=v=>v.url==='/10-vinos-y-espumantes'?url(C[10]):url(v);
function portada7(){
  const pie=['Miraflores, Lima','San Marzano · Puglia','La despensa italiana'];
  const oferta=j=>j===0?P[596]:j===1?P[68]:null;
  return `<section class="hero v-hero" aria-roledescription="carrusel" aria-label="Selección de portada">
  ${join(D.slides,(v,j)=>`<div class="slide ${j===hero?'show':''}" aria-hidden="${j!==hero}" ${j===hero?'':'inert'}>
   ${img(heroFoto7(v),'','v-cava',j===hero)}
   <div class="overlay"><div class="v-kicker">${pie[j]||'La Viniteca'}</div>
   <h2>${heroNombre7(v)}</h2>${v.desc?`<p>${esc(v.desc)}</p>`:''}
   <div class="v-links"><a href="${destino7(v)}" class="cta">${esc(v.button)} <span aria-hidden="true">→</span></a>
   <a class="v-under" href="${url(C[2])}">Ver catálogo</a></div>
   </div>${oferta(j)&&ok(oferta(j))?`<div class="vn14-hero-ficha"><a href="${url(oferta(j))}">${img(oferta(j).thumb,oferta(j).name,'',j===hero)}</a><div><a class="vn14-hero-nombre" href="${url(oferta(j))}">${esc(oferta(j).name)}</a>${prices(oferta(j))}${compra14(oferta(j),'vn14-hero-buy')}</div></div>`:''}</div>`)}
   <div class="v-hnav">${btn('left:hero','Portada anterior','prev')}<div class="dots">${join(D.slides,(v,j)=>`<button data-do="slide:${j}" aria-label="Ver ${esc(v.name)}" aria-pressed="${j===hero}" class="${j===hero?'sel':''}"></button>`)}</div>${btn('right:hero','Portada siguiente','next')}</div></section>`;
}
function confianza7(){
 return `<div class="trust v-trust">
 <a href="#/tiendas">${icon7('M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0')}Tienda en Miraflores</a>
 <a href="${url(docs[1])}">${icon7('M2 17V5h13v12M2 17h2m4 0h8m4 0h2v-5l-4-4h-3M4 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0')}Lima en 24 a 48 h</a>
 <a href="${url(docs[1])}">${icon7('M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5')}Envíos a todo el Perú</a>
 <a href="#/opiniones">${icon7('m12 2 3.1 6.4 7 .9-5.1 5 1.3 7L12 18l-6.3 3.3 1.3-7-5.1-5 7-.9Z')}<strong>${nota7}</strong> · ${mapa7.total} reseñas en Google</a></div>`;
}
const clips11=['Merlot en la copa','Selección de botellas en la tienda','Una copa de blanco'];
function reels7(){
 const pagina=route()[0]==='/videos';
 const clips=join(clips11,(titulo,i)=>`<figure class="clip11">
 <video muted playsinline loop preload="none" aria-label="${titulo}" poster="${raiz10}video/viniteca-${num7(i+1)}.jpg" src="${raiz10}video/viniteca-${num7(i+1)}.mp4"></video>
 <button class="pausa11" type="button" aria-label="Reproducir · ${titulo}">${play7}</button>
 <a href="https://www.instagram.com/laviniteca.pe/" ${htmlExt} hidden>Ver en Instagram</a>
 <button class="ampliar11" type="button" data-clip="${i}" aria-label="Ampliar video · ${titulo}">${icon7('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}</button>
 </figure>`);
 const reels=join(v7.reels,([slug,title,tag])=>`<a class="v-tape" href="https://www.instagram.com/laviniteca.pe/reel/${slug}/" ${htmlExt} aria-label="Ver en Instagram · ${esc(title)}">${img('assets/reels/'+slug+'.jpg',title)}<i>${play7}</i><span>Instagram</span></a>`);
 return `<section class="v-reels wrap cine10" aria-label="Videos de La Viniteca">
 <div class="v-reelhead"><h2>Dentro de La Viniteca</h2>
 <div>${pagina?'':'<a href="#/videos" class="v-under">Ver todos los videos</a>'}<a class="v-under" href="https://www.instagram.com/laviniteca.pe/reels/" ${htmlExt}>@laviniteca.pe</a></div></div>
 <div class="cinta11" tabindex="0" aria-label="Videos de la tienda y reels de Instagram">${clips}${reels}</div></section>`;
}
document.addEventListener('click',evt=>{
 const boton=evt.target.closest('[data-clip]');
 if(!boton)return;
 const i=Number(boton.dataset.clip),titulo=clips11[i];
 if(!titulo)return;
 const original=boton.parentElement.querySelector('video');
 const tiempo=original.currentTime||0;
 const previos=$$('.clip11 video').filter(v=>!v.paused);
 previos.forEach(v=>v.pause());
 modal(`<video aria-label="${esc(titulo)}" playsinline controls muted autoplay loop poster="${raiz10}video/viniteca-${num7(i+1)}.jpg" src="${raiz10}video/viniteca-${num7(i+1)}.mp4"></video>`,'teatro11');
 const v=dialog.querySelector('video');
 v.muted=true;
 v.addEventListener('loadedmetadata',()=>{if(tiempo&&tiempo<v.duration)v.currentTime=tiempo},{once:true});
 dialog.addEventListener('close',()=>{
  if(!boton.isConnected||dialog.open)return;
  previos.forEach(c=>{if(c.isConnected&&c.dataset.pausa!=='si')c.play().catch(()=>{})});
  boton.focus({preventScroll:true});
 },{once:true});
});
const nota7=String(mapa7.media).replace('.',',');
const comentarios7=mapa7.filas.map((f,i)=>({...f,i})),textos7=comentarios7.filter(f=>f.texto);
const citas7=[4,2,1,3,9,97,6,45,51,0,19,8,14].map(i=>comentarios7[i]).filter(r=>r?.texto);
const portadaCitas7=[...new Set([...citas7,...textos7])];
const stars7=n=>`<span class="v-stars" role="img" aria-label="${n} de 5 estrellas" style="--grado:${(n/5*100).toFixed(1)}%"><span aria-hidden="true">★★★★★</span></span>`;
const firma7=f=>`<span class="v-autor"><b aria-hidden="true">${esc(f.nombre[0]||'·')}<img loading="lazy" decoding="async" width="36" height="36" src="${esc(f.avatar)}" alt=""></b><span><strong>${esc(f.nombre)}</strong><small>${esc(f.fecha.replace('Fecha de edición: ','Editada · '))}</small></span></span>`;
function opinion7(i){
 const f=portadaCitas7[i];
 const larga=f.texto.length>148;
 const breve=larga?f.texto.slice(0,137).replace(/\s+\S*$/,'').replace(/[,.…:;]+$/,'')+'…':f.texto;
 const medios=f.medios.length?adjuntos9(f,true):'';
 return `<div class="v-cita-main${medios?' v-con-visita':''}"><div class="v-cita-voz">${stars7(f.estrellas)}<blockquote>“${esc(breve)}”${larga?` <button data-v="texto:${f.i}">Leer más</button>`:''}</blockquote></div>${medios}<div class="v-linea">${firma7(f)}</div></div>`;
}
function resumen7(){
 return `<div class="v-calificacion"><div class="fuente11">Reseñas de Google</div>
 <div class="v-nota"><strong>${nota7}</strong><div>${stars7(mapa7.media)}<small>${mapa7.total} valoraciones</small></div></div>
 <a class="v-under" href="#/opiniones">Ver todas las reseñas</a>
 <div class="adjuntos11"><a href="#/opiniones?contenido=fotos">${album9.length} fotos</a><a href="#/opiniones?contenido=videos">${videos9.length} videos</a></div></div>`;
}
function escaparate7(){
 return `<section class="quotes v-escaparate" aria-label="Lo que dicen de La Viniteca"><div class="narrow v-split">${resumen7()}
 <div class="v-cita" data-pos="0" aria-roledescription="carrusel" aria-label="Comentarios de clientes"><div class="v-current" aria-live="polite">${opinion7(0)}</div><div class="v-controls">${nav7('cita','Comentario')}<span>01 / ${portadaCitas7.length}</span></div></div></div></section>`;
}
function unaOpinion7(f){
 const contenido=f.texto?`<p dir="auto">${esc(f.texto)}</p>`:f.medios.length?'':'<small class="v-solo">Solo calificación</small>';
 return `<article class="v-resena${f.medios.length?' v-con-adjuntos':''}" data-resena="${f.i}"><div class="v-linea">${firma7(f)}${stars7(f.estrellas)}</div>${contenido}${adjuntos9(f)}</article>`;
}
function paginaOpiniones7(){
 const tipo=tipoInicial9(),lista=comentarios7.filter(f=>incluir9(f,tipo));
 return crumbs('Opiniones')+`<section class="v-resenas wrap"><div class="v-mast"><div><div class="v-kicker">La Viniteca · Miraflores</div><h1>Opiniones de clientes</h1>
 <div class="v-nota"><strong>${nota7}</strong><div>${stars7(mapa7.media)}<small>${mapa7.total} valoraciones en Google</small></div></div>
 <div class="v-procedencia"><a href="${esc(v7.maps)}" ${htmlExt} class="v-under">Ver en Google Maps ↗</a>
 <details class="v-desglose"><summary>Ver puntuaciones</summary><div class="v-counts" aria-label="Distribución de calificaciones">${join([5,4,3,2,1],n=>{
 const total=comentarios7.filter(x=>x.estrellas===n).length;
 return `<button data-v="filtro:${n}" aria-label="${n} ${n===1?'estrella':'estrellas'}, ${total} ${total===1?'valoración':'valoraciones'}" aria-pressed="false" ${!total?'disabled':''}><span>${n} ★</span><i><b style="width:${total*100/mapa7.total}%"></b></i><span>${total}</span></button>`;
 })}</div></details></div></div>
 ${portadaVisitas9()}</div>
 <div class="v-library">${atajos9(tipo)}<div class="v-filtros">
 <label class="v-busca">${ic('search')}<input id="v-term" type="search" maxlength="90" placeholder="Buscar en las reseñas" aria-label="Buscar en las reseñas"></label>
 <select id="v-stars" aria-label="Puntuación"><option value="0">Todas las estrellas</option>${join([5,4,3,2,1],n=>`<option value="${n}">${n} ${n===1?'estrella':'estrellas'}</option>`)}</select>
 <select id="v-tipo" aria-label="Contenido">${join(tipos9,([k,t])=>`<option value="${k}" ${k===tipo?'selected':''}>${t}</option>`)}</select>
 <select id="v-orden" aria-label="Ordenar opiniones"><option value="fuente">Orden de Google</option><option value="alta">Mayor puntuación</option><option value="baja">Menor puntuación</option></select></div>
 <div class="v-linea v-result"><span role="status" id="v-count">${cantidad9(lista)}</span><button data-v="limpiar" ${tipo==='todo'?'hidden':''}>Limpiar filtros</button></div>
 <div class="v-grid" id="v-list">${join(lista,unaOpinion7)}</div>
 <p class="v-source">Reseñas de Google Maps consultadas el ${mapa7.fecha}. La antigüedad de cada valoración corresponde al día de la consulta.</p></div>
 <details class="v-facebook"><summary>Opiniones de Facebook (${reviewQuotes.length})</summary><p>Estas opiniones se muestran por separado de la puntuación de Google.</p><div class="v-grid">${join(reviewQuotes,([c,n])=>`<article class="v-resena"><strong>${esc(n)}</strong><p>${esc(c)}</p></article>`)}</div></details>
 <a class="v-under" href="${url(C[10])}">Explorar vinos ${ic('arrow')}</a></section>`;
}
function buscar7(){
 const buscador=$('#v-term');
 if(!buscador)return;
 const puntuacion=Number($('#v-stars').value),tipo=$('#v-tipo').value,orden=$('#v-orden').value,consulta=norm(buscador.value).trim();
 const lista=comentarios7.filter(f=>(!puntuacion||puntuacion===f.estrellas)&&incluir9(f,tipo)&&(!consulta||norm([f.nombre,f.texto,...f.medios.map(m=>m.alt)].join(' ')).includes(consulta)));
 if(orden!=='fuente')lista.sort((a,b)=>(orden==='alta'?-1:1)*(a.estrellas-b.estrellas));
 $('#v-list').innerHTML=join(lista,unaOpinion7)||'<p class="v-empty">No hay opiniones que coincidan con estos filtros.</p>';
 $('#v-count').textContent=cantidad9(lista);
 actualizarAtajos9(tipo);
 $('.v-result button').hidden=!(consulta||puntuacion||tipo!=='todo'||orden!=='fuente');
 $$('.v-counts [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==='filtro:'+puntuacion));
}
document.addEventListener('input',e=>{if(e.target.id==='v-term')buscar7()});
document.addEventListener('change',e=>{if(['v-stars','v-tipo','v-orden'].includes(e.target.id))buscar7()});


function pendienteVino7(p){
  const titulo=p.name.match(/\b(?:19|20)\d{2}\b/)?.[0],anada=p.features.Añada;
  return titulo&&anada&&titulo!==String(anada)?'<p class="v-aviso">Consulta la añada disponible antes de comprar.</p>':'';
}
function videoteca7(){
 const visita=comentarios7.find(f=>incluir9(f,"videos"));
 return crumbs('Videos')+'<div class="v-videoteca">'+reels7()+'<section class="wrap v-visita"><div class="v-kicker">Google Maps · Visita a la tienda</div><h2>Una visita en tres videos</h2>'+firma7(visita)+adjuntos9(visita)+'<a href="#/opiniones" class="v-under">Opiniones de clientes '+ic('arrow')+'</a></section></div>';
}
function nav7(action,title){
 return `<button type="button" data-v="${action}:-1" aria-label="${title} anterior">${ic('prev')}</button><button type="button" data-v="${action}:1" aria-label="${title} siguiente">${ic('next')}</button>`;
}
// Un enlace de la lámina abre la escena por nombre. La ficha normal conserva la foto de catálogo.
function vistaInicial8(p){
 const vista=route()[1].get('vista');
 const aliases={'01-origen':'origen','02-perfil':'perfil','03-aromas':'perfil','04-maridaje':'uso','05-servicio':'uso'};
 return vista?Math.max(0,fotos7(p).findIndex(f=>f.key===vista||f.kind===aliases[vista])):0;
}
function fotos7(p){return vnSlides13(p)}
function galeria7(p,ampliada=false,pos=0){
 const fotos=fotos7(p),total=fotos.length;
 if(!total)return '<div class="v-sin-foto">Fotografía pendiente</div>';
 const n=(pos+total)%total,act=fotos[n];
 const foto=(f,main=false)=>vnSlidePhoto13(p,f,main);
 const marco=act.kind==='original'?VNO.origen(p.features.País,act.src):{sello:"",clase:""};
 const primera=marco.sello,e=act.escena;
 const rotulo=e?`<span class="v-epigrafe" aria-hidden="true"><span>${esc(e.categoria)}</span><strong>${esc(e.titulo)}</strong></span>`:'';
 return `<div class="gallery v-gallery${ampliada?' v-wide':''}${fotos.some(f=>f.escena)?' v-modelo':''}" data-sku="${p.id}" data-pos="${n}" role="region" aria-label="Galería de ${esc(p.name)}" aria-roledescription="carrusel">
  <div class="v-frame">
    <button type="button" data-v="${ampliada?'lupa':'ampliar'}" class="mainPic${marco.clase}" aria-label="${ampliada?'Acercar o alejar':'Ampliar imagen'}" ${e?'aria-description="'+esc(e.alt+(e.original?'':' · Escena ilustrativa'))+'"':''}>${primera}${foto(act,true)}${rotulo}${ic('zoom')}</button>
    ${total>1?`<div class="v-arrows">${nav7('foto','Imagen')}</div>`:''}
  </div>
  ${total>1?`<div class="v-pie" aria-live="polite" aria-atomic="true"><span>${num7(n+1)} <i>/ ${num7(total)}</i></span><span>${e?'<span class="v-lectura">'+esc(act.title)+'. </span>'+esc(e.pie)+(e.archivo?' · Escena ilustrativa':''):esc(act.title)+(act.kind!=='original'?' · Composición con la foto original':'')}${act.dest?` · <a href="${url(P[act.dest])}">Ver pack</a>`:''}</span></div>
  <div class="thumbs" style="--v-count:${total}">${join(fotos,(f,i)=>`<button type="button" data-v="elegir:${i}" aria-label="Foto ${i+1} de ${total} · ${esc(f.title)}" aria-pressed="${n===i}">${foto(f)}</button>`)}</div>`:''}
 </div>`;
}
function girar7(gallery,n){
 if(!gallery)return;
 const p=P[gallery.dataset.sku];
 if(!p||fotos7(p).length<2)return;
 const focused=gallery.contains(document.activeElement)?document.activeElement.dataset.v:null;
 const base=document.createElement('template');
 base.innerHTML=galeria7(p,gallery.classList.contains('v-wide'),n);
 const next=base.content.firstElementChild;
 gallery.dataset.pos=next.dataset.pos;
 gallery.querySelector('.mainPic').replaceWith(next.querySelector('.mainPic'));
 gallery.querySelector('.v-pie').innerHTML=next.querySelector('.v-pie').innerHTML;
 gallery.querySelectorAll('.thumbs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===+next.dataset.pos));
 if(focused==='ampliar'||focused==='lupa')gallery.querySelector('.mainPic').focus({preventScroll:true});
}
function resenaPaso7(box,delta){
 const pos=(+box.dataset.pos+delta+portadaCitas7.length)%portadaCitas7.length;
 box.dataset.pos=pos;
 box.querySelector('.v-current').innerHTML=opinion7(pos);
 box.querySelector('.v-controls span').textContent=num7(pos+1)+' / '+portadaCitas7.length;
}
function sale7(){return `<a href="#/opiniones" class="v-confianza">${stars7(mapa7.media)} <span>${nota7} · ${mapa7.total} opiniones sobre La Viniteca en Google</span></a>`}
function tabOpiniones7(p){
 return `<div class="v-tab-google"><div><h3>Opiniones sobre la tienda</h3><p>Las valoraciones de Google corresponden a La Viniteca en Miraflores.</p>${sale7()}</div><a href="${esc(official(p))}" target="_blank" rel="noopener noreferrer" class="v-under">${p.own?'Contactar a La Viniteca':'Opinar sobre este producto'} ↗</a></div>`;
}
let swipe7=null,bloqueo7=0,zonaBloqueada7=null;
document.addEventListener('touchstart',e=>{
 const area=e.target.closest('.v-frame,.v-cita,.v-hero,.v-lienzo');
 if(!area||e.touches.length!==1){swipe7=null;return}
 swipe7=[area,e.touches[0].clientX,e.touches[0].clientY];
},{passive:true});
document.addEventListener('touchcancel',()=>swipe7=null,{passive:true});
document.addEventListener('touchend',e=>{
 if(!swipe7||e.changedTouches.length!==1)return;
 const [area,x,y]=swipe7;swipe7=null;
 const dx=x-e.changedTouches[0].clientX;
 if(Math.abs(dx)<40||Math.abs(dx)<1.5*Math.abs(y-e.changedTouches[0].clientY))return;
 const delta=dx>0?1:-1;
 if(area.classList.contains('v-lienzo'))pasarVisita9(delta);
 else if(area.classList.contains('v-frame')){
   const g=area.closest('.gallery');girar7(g,+g.dataset.pos+delta);
 }else if(area.classList.contains('v-hero')){clearInterval(auto);turnHero(delta)}
 else resenaPaso7(area,delta);
 bloqueo7=Date.now()+350;zonaBloqueada7=area;
},{passive:true});
document.addEventListener('click',e=>{
 if(Date.now()<bloqueo7&&zonaBloqueada7?.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();return}
 const b=e.target.closest('[data-v]');if(!b)return;
 const [a,k]=b.dataset.v.split(':'),i=Number(k),g=b.closest('.gallery');
 if(a==='visita')abrirVisita9(i,b);
 if(a==='pasovisita')pasarVisita9(i);
 if(a==='tipo'){$('#v-tipo').value=k;buscar7()}
 if(a==='foto'||a==='elegir')girar7(g,a==='foto'?+g.dataset.pos+i:i);
 if(a==='ampliar'){
  const p=P[g.dataset.sku];
  if(dialog.open){
   dialog.querySelector('.quick')?.setAttribute('hidden','');
   dialog.insertAdjacentHTML('beforeend',galeria7(p,true,+g.dataset.pos));
   dialog.classList.add('v-viewer');dialog.querySelector('.v-wide .mainPic').focus({preventScroll:true});
  }else modal(galeria7(p,true,+g.dataset.pos),'v-viewer');
 }
 if(a==='lupa')b.classList.toggle('v-plus');
 if(a==='texto')modal(unaOpinion7(comentarios7[i])+'<a class="v-under" href="#/opiniones">Ver todas las opiniones</a>','v-display');
 if(a==='cita')resenaPaso7(b.closest('.v-cita'),i);
 if(a==='limpiar'){
   $('#v-term').value='';$('#v-stars').value='0';$('#v-tipo').value='todo';$('#v-orden').value='fuente';buscar7();
 }
 if(a==='filtro'){$('#v-stars').value=$('#v-stars').value===k?'0':k;buscar7();b.closest('details').open=false;$('.v-desglose summary').focus({preventScroll:true})}
},true);
function cerrarVista7(){
 const vista=dialog.querySelector('.v-wide');
 if(!vista)return false;
 const quick=dialog.querySelector('.quick');
 const g=quick?quick.querySelector('.gallery'):main.querySelector('.gallery');
 girar7(g,+vista.dataset.pos);
 if(!quick)return false;
 vista.remove();dialog.classList.remove('v-viewer');quick.hidden=false;
 g.querySelector('.mainPic').focus({preventScroll:true});return true;
}
document.addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft','Escape'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==='Escape'){
   if(dialog.open&&cerrarVista7())e.preventDefault();
   return;
 }
 const delta=e.key==='ArrowRight'?1:-1;
 if(dialog.open&&dialog.classList.contains('v-fototeca')){e.preventDefault();pasarVisita9(delta);return}
 if(e.target.closest('.v-cita')){e.preventDefault();resenaPaso7(e.target.closest('.v-cita'),delta);return}
 if(e.target.closest('.v-hero')){e.preventDefault();clearInterval(auto);turnHero(delta);return}
 const box=(dialog.open?dialog:main).querySelector('.v-wide')||e.target.closest('.v-gallery')||(dialog.open?dialog:main).querySelector('.v-gallery');
 if(box){e.preventDefault();girar7(box,+box.dataset.pos+delta)}
});


// Una foto pertenece siempre a una única valoración, incluso si no se escribió un comentario.
const album9=comentarios7.flatMap(autor=>autor.medios.filter(m=>m.foto).map(medio=>({autor,medio})));
const videos9=comentarios7.flatMap(f=>f.medios.filter(m=>m.duracion));
const incluir9=(f,t)=>t==='todo'||(t==='texto'&&!!f.texto)||(t==='votos'&&!f.texto&&!f.medios.length)
  ||(t==='fotos'&&f.medios.some(m=>m.foto))||(t==='videos'&&f.medios.some(m=>m.duracion));
const tipos9=[['todo','Todas las opiniones'],['fotos','Con fotos'],['videos','Con videos'],['texto','Con comentario'],['votos','Solo estrellas']]
 .map(([tipo,rotulo])=>[tipo,rotulo+' ('+comentarios7.filter(f=>incluir9(f,tipo)).length+')']);
function tipoInicial9(){
 const k=route()[1].get('contenido');
 return tipos9.some(([tipo])=>tipo===k)?k:'todo';
}
const cantidad9=lista=>lista.length+' de '+mapa7.total+' valoraciones';
const camara9=icon7('M4 6.5h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z');
const retrato9=(m,prioridad=false)=>`<img src="${esc(m.mini)}" alt="${esc(m.alt)}" loading="${prioridad?'eager':'lazy'}" decoding="async">`;
const posicion9=m=>album9.findIndex(x=>x.medio===m);
function portadaVisitas9(){
 // Tres ángulos del local. Al abrir la colección se identifica el crédito de cada toma.
 const seleccion=['005-1','103-1','010-1'].map(id=>album9.find(x=>x.medio.foto.endsWith('visita-'+id+'.jpg'))).filter(Boolean);
 return `<div class="v-muestra" role="group" aria-label="Fotos de clientes en La Viniteca">${join(seleccion,({autor,medio},j)=>`<button type="button" data-v="visita:${posicion9(medio)}" aria-label="${esc(j===0?'Abrir galería de '+album9.length+' fotos':'Ampliar foto')} · ${esc(medio.alt)} · ${esc(autor.nombre)}">${retrato9(medio,true)}${j===0?`<span>${camara9}Ver ${album9.length} fotos</span>`:''}</button>`)}</div>`;
}
function atajos9(k){
 const items=[['todo','Todas',''],['fotos',album9.length+' fotos',camara9],['videos',videos9.length+' videos',play7]];
 return `<div class="v-atajos" role="group" aria-label="Filtrar por imágenes o videos">${join(items,([tipo,texto,icono])=>`<button type="button" data-v="tipo:${tipo}" aria-pressed="${tipo===k}">${icono}${texto}</button>`)}</div>`;
}
function actualizarAtajos9(tipo){
 $$('.v-atajos button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==='tipo:'+tipo));
 const params=route()[1];
 if(tipo==='todo')params.delete('contenido');else params.set('contenido',tipo);
 const destino='#/opiniones'+(params.size?'?'+params.toString():'');
 if(location.hash!==destino&&location.protocol!=='file:')history.replaceState(history.state,'',destino);
}
function adjuntos9(f,portada=false){
 if(!f.medios.length)return '';
 const fotos=f.medios.filter(m=>m.foto),videos=f.medios.filter(m=>m.duracion);
 let salida='';
 if(fotos.length){
   const grupo=portada?[fotos[0]]:fotos;
   const cantidad=fotos.length+(fotos.length===1?' foto':' fotos');
   const botones=join(grupo,(m,j)=>`<button type="button" class="v-foto-cliente" data-v="visita:${posicion9(m)}" aria-label="Ampliar foto ${j+1} de ${fotos.length} de ${esc(f.nombre)} · ${esc(m.alt)}">${retrato9(m)}${portada?`<span>${camara9}${cantidad}</span>`:''}</button>`);
   salida+=`<div class="v-tomas v-tomas-${grupo.length}">${botones}</div>`;
 }
 if(videos.length){
   const clips=join(videos,(m,j)=>`<a href="${esc(m.url)}" ${htmlExt} aria-label="Ver video ${j+1} de ${esc(f.nombre)} en Google Maps · ${esc(m.alt)}">${retrato9(m)}<i>${play7}</i><span>${esc(m.duracion)} ↗</span></a>`);
   salida+=`<div class="v-videolinks" aria-label="Videos de la visita en Google Maps">${clips}</div>`;
 }
 if(!portada){
   const n=f.medios.length;
   const texto=videos.length?'Ver en Google Maps ↗':'Fotos en Google Maps ↗';
   const etiqueta=videos.length?n+(n===1?' video':' videos'):n+(n===1?' foto':' fotos');
   salida+=`<div class="v-pie-visita"><span>${etiqueta}</span><a href="${esc(f.medios[0].url)}" ${htmlExt}>${fotos.length===1?'Foto en Google Maps ↗':texto}</a></div>`;
 }
 return salida;
}
// El visor mantiene la foto sin recorte y cambia foto, autor, texto y enlace juntos.
let recorrido9=[],indice9=0;
function abrirVisita9(i,boton){
 const inicio=album9[i];
 if(!inicio)return;
 const todas=!!boton.closest('.v-muestra');
 // La panorámica arranca en la portada del álbum. Una tarjeta se limita a su autor.
 const portada=album9.findIndex(x=>x.medio.foto.endsWith('visita-005-1.jpg'));
 recorrido9=todas?[...album9.slice(portada),...album9.slice(0,portada)]:album9.filter(x=>x.autor===inicio.autor);
 indice9=recorrido9.indexOf(inicio);
 if(indice9<0)return;
 const unica=recorrido9.length===1;
 modal(`<div class="v-visor" role="group" aria-label="Fotografías de las reseñas de La Viniteca">
  <div class="v-lienzo"><div class="v-obra"></div><div class="v-pasos" ${unica?'hidden':''}>${nav7('pasovisita','Foto de cliente')}<span></span></div></div>
  <div class="v-historia" aria-live="polite" aria-atomic="true"></div></div>`,'v-fototeca');
 pasarVisita9(0);
}
function pasarVisita9(delta){
 const total=recorrido9.length;
 if(!total||!dialog.open||!dialog.classList.contains('v-fototeca'))return;
 indice9=(indice9+delta+total)%total;
 const {autor:f,medio:m}=recorrido9[indice9];
 dialog.querySelector('.v-obra').innerHTML=`<img src="${esc(m.foto)}" alt="${esc(m.alt)}" decoding="sync">`;
 dialog.querySelector('.v-pasos span').textContent=num7(indice9+1)+' / '+num7(total);
 const detalle=total===album9.length?' · Galería':' · Visita';
 const historia=dialog.querySelector('.v-historia');
 historia.innerHTML=`<div class="v-kicker">Google Maps${detalle}</div>${firma7(f)}${stars7(f.estrellas)}${f.texto?`<p dir="auto">${esc(f.texto)}</p>`:''}<a class="v-under" href="${esc(m.url)}" ${htmlExt}>Ver foto en Google Maps ↗</a>`;
 historia.scrollTop=0;
 dialog.scrollTop=0;
}
document.addEventListener('error',e=>{
 if(e.target.matches?.('.v-autor img'))e.target.remove();
},true);
document.addEventListener('click',e=>{
 const menu=document.querySelector('.v-desglose[open]');
 if(menu&&!menu.contains(e.target))menu.open=false;
});

// La marca permanece nítida a cualquier densidad de pantalla.
function marca10(){
 return `<svg class="marca10" viewBox="0 0 310 105" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
 <path stroke-width="1.3" d="M29 16H133 M177 16H281 M29 94H108 M202 94H281"/>
 <g stroke-width="1.6"><path d="M142 4Q155 0 168 4C168 21 163 28 155 31C147 28 142 21 142 4Z M155 11q0-6 5-6 M155 10q-5-5-8-3q3 4 8 3"/>
 <g fill="currentColor" stroke="none">${join([[149,13],[155,13],[161,13],[152,18],[158,18],[155,23]],([x,y])=>`<circle cx="${x}" cy="${y}" r="2.35"/>`)}</g></g>
 <path d="M4 43V75H21 M31 75L44 43L57 75 M36 64H52 M78 43L91 75L104 43 M119 43V75 M137 75V43L160 75V43 M178 43V75 M193 43H219 M206 43V75 M253 43H233V75H253 M233 58H249 M285 47C274 37 261 45 261 59C261 72 274 81 285 71" transform="scale(.956 1)"/>
 <path d="M281 75L294 43L307 75M286 64H302"/>
 <text x="155" y="99" font-family="Georgia,serif" font-style="italic" font-size="13.4" text-anchor="middle" fill="currentColor" stroke="none">Wine &amp; Spirits</text></svg>`;
}
const raiz10='assets/cava/';
let observador10;
function desmontar10(){
 if(observador10)observador10.disconnect();
 for(const v of $$('.cine10 video'))if(!v.paused)v.pause();
}
function montar10(){
 const sinMovimiento=D.look?.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 main.classList.toggle('quieto10',sinMovimiento);
 const peliculas=$$('.cine10 video');
 if(!peliculas.length)return;
 const canObserve=typeof IntersectionObserver!=='undefined';
 if(canObserve)observador10=new IntersectionObserver(entries=>{
  for(const {target:v,intersectionRatio:n} of entries){
   if(n<.32){if(!v.paused)v.pause();continue}
   if(!sinMovimiento&&v.dataset.pausa!=='si'&&!document.hidden&&!dialog.open)v.play().catch(()=>{});
  }
 },{threshold:[0,.32,.65]});
 for(const v of peliculas){
   const b=v.nextElementSibling;
   const actualizar=()=>{
    b.innerHTML=v.paused?play7:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h4v18H5zm10 0h4v18h-4z"/></svg>';
    b.setAttribute('aria-label',(v.paused?'Reproducir':'Pausar')+' · '+v.getAttribute('aria-label'));
   };
   const alternar=()=>{
    if(v.paused){v.dataset.pausa='no';v.play().catch(()=>{})}
    else{v.dataset.pausa='si';v.pause()}
   };
   v.muted=true;
   v.addEventListener('playing',actualizar);
   v.addEventListener('pause',actualizar);
   v.addEventListener('error',()=>{b.hidden=true;b.nextElementSibling.hidden=false});
   b.addEventListener('click',alternar);
   v.addEventListener('click',alternar);
   if(canObserve)observador10.observe(v);
 }
}


// En cada ficha manda el material del catálogo y del panel. Las escenas son apoyos de contexto.
function completar10(p,album){
 const f=p.features||{},tipo=[p.name,f.Tipo,f.Color].filter(Boolean).join(' '),g=p.groups||[];
 const texto=[p.short,p.long].join(' ').replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ');
 const acceso=g.includes(234)||/enfriador|copas de|sacacorchos|decantador|cortacápsula/i.test(tipo);
 const cesta=/canasta|box |baúl/i.test(tipo);
 const cocina=g.includes(203)||/aceite de oliva|vinagre|pasta di|jugo de lim[oó]n|passata/i.test(tipo);
 const licor=g.includes(182)||/\b(pisco|ron|gin|coñac|brandy|cognac|grappa|whisky|amaro|whiskey|vodka|tequila|bourbon)\b/i.test(tipo);
 const blanco=g.includes(12)||/blanc[oha]?|bianco|riesling|chardonnay|torront[eé]s|pinot grigio/i.test(tipo);
 const rosado=g.includes(13)||/rosado|ros[ée]|rosato/i.test(tipo);
 const burbuja=g.includes(162)||/champagne|prosecco|espuma|spumante|lambrusco|cava\b|brut/i.test(tipo);
 const pisco=/pisco/i.test(tipo),claro=pisco||/gin |grappa bianca|quebranta|sambuca|vodka/i.test(tipo);
 const dulce=g.includes(212)||/galletas|panettone|bizcotela|pandoro|chocolate|cantuccini|tiramis[uú]|cacao/i.test(tipo);
 const despensa=dulce?(/chocolate|cacao/i.test(tipo)?'postre':'biscotti'):/aceite de oliva/i.test(tipo)?'aceite':g.includes(207)?'funghi':g.includes(209)?'nidos':/pesto (alla genovese|al basilico)|pesto verde/i.test(tipo)?'pesto':g.includes(214)?'pasta':g.includes(204)?'aceite':'pan';
 const base=acceso?'corcho':cesta?'regalo':cocina?despensa:licor?(claro?'cristal':'destilados'):burbuja?'espumantes':rosado?'rosados':blanco?'blancos':f.Color==='Tinto'||g.includes(11)?'tintos':'cava';
 const escenas={
  cristal:['En copa','Destilado transparente en copa de cata'],sour:['Pisco sour','Cóctel con espuma en copa baja'],biscotti:['Café y galletas','Galletas italianas junto a una taza de café'],funghi:['Hongos salteados','Hongos con hierbas en una sartén'],nidos:['Pasta al huevo','Nidos de pasta sobre una mesa enharinada'],pesto:['Albahaca y piñones','Pesto de albahaca en mortero de mármol'],
  tintos:['Uvas tintas','Racimo de uva tinta'],blancos:['Vino blanco','Vino blanco en copa'],rosados:['Vino rosado','Una copa de rosado'],espumantes:['Espumantes','Burbujas en la copa'],destilados:['Destilados','Vaso de destilado en cristal tallado'],
  premium:['La botella','Detalle de una botella'],cava:['En la cava','Botellas en una cava'],corcho:['El descorche','Sacacorchos y corcho sobre lino'],copas:['La mesa','Cristalería a la luz de las velas'],regalo:['Para obsequiar','Caja de regalo con lazo de tela'],aceite:['Aceite de oliva','Aceite de oliva servido en un plato'],pan:['Aperitivo','Pan de masa madre y aceitunas'],
  ceviche:['Ceviche','Ceviche con cebolla y hierbas'],carne:['A la parrilla','Corte de carne a la parrilla'],pasta:['Pasta fresca','Pasta con tomate y albahaca'],queso:['Quesos','Quesos sobre tabla de madera'],pollo:['Pollo al horno','Pollo asado con hierbas'],postre:['Chocolate','Torta de chocolate y fruta']
 };
 function agregar(src,categoria,titulo,pie,alt){
  if(album.length>=6||album.some(otra=>otra.src===src))return;
  album.push({src,title:categoria+' · '+titulo,modo:'scene',pos:'50% 50%',escena:{categoria,titulo,pie,alt,original:src.startsWith('editorial/')}});
 }
 function escena(clave,categoria,titulo,detalle){
  const [nombre,alt]=escenas[clave];const tituloCorto=titulo&&titulo.length<=37?titulo:nombre;
  agregar(raiz10+clave+'.jpg',categoria,tituloCorto,(detalle?detalle+' · ':'')+'Escena ilustrativa',alt);
 }
 const datos=[f.Tipo,f.Color,f.Dosaje,f.Tamaño].filter(Boolean).join(' · ');
 const candidata=cocina||acceso?f.Marca:licor?f.Tipo:f.Cepa;
 const perfil=candidata?.length<=37?candidata:null;
 escena(base,perfil&&perfil.length<=37?(cocina||acceso?'Marca':licor?'Estilo':'Cepa'):'Selección',perfil||null,datos);
 const origen=[f.Región,f.País].filter(Boolean).join(', ');
 const editorial=[...String(p.long||'').matchAll(/src=["'](editorial\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp))["']/ig)].map(m=>m[1]).find(src=>!src.includes('70e938f006d036bf95'));
 if(editorial)agregar(editorial,origen?'Origen':'De cerca',origen||f.Bodega||f.Marca||'La selección',[f.Bodega,'Imagen de la ficha original'].filter(Boolean).join(' · '),'Fotografía de la ficha de '+p.name);
 else if(!cocina&&!acceso&&!cesta&&!licor&&origen)escena('cava','Origen',origen,f.Bodega);
 const platos=[['ceviche',/ceviche|cebiche|tiradito/i],['carne',/carnes? rojas?|carnes? a la parrilla|lomo saltado|carne de res|\bbistec|entrecot|bife de/i],['pasta',/pasta|lasaña|spaghetti|tagliatelle/i],['queso',/queso|parmesano/i],['pollo',/pollo|aves? asad/i],['postre',/chocolate|cacao/i]];
 const pares=platos.filter(([,r])=>r.test(texto)).map(([k])=>k);
 const mesa=dulce?['biscotti','postre','copas','regalo','cava']:
  g.includes(207)?['funghi','nidos','pasta','aceite','copas']:
  g.includes(209)||g.includes(214)?['nidos','pasta','aceite','queso','pesto']:
  g.includes(215)?['pan','queso','copas','tintos','cava']:
  /lim[oó]n/i.test(tipo)?['ceviche','sour','copas','blancos']:['pan','aceite','pasta','queso','copas','regalo'];
 const ideas=acceso?['copas','corcho','cava','regalo','premium']:cesta?['pan','queso','copas','cava']:cocina?mesa:pisco?['sour','ceviche','copas','regalo']:licor?['postre','copas','regalo']:burbuja?['queso','copas','corcho']:rosado?['pan','copas','corcho']:blanco?['ceviche','copas','corcho']:g.includes(14)?['biscotti','copas','corcho']:['carne','copas','corcho'];
 if(!acceso&&!cesta&&!dulce&&!pisco&&pares.length)escena(pares[0],'Para la mesa');
 if(pisco&&origen&&!editorial)escena('copas','Origen',origen,f.Marca);
 if(!acceso&&!cesta&&!cocina&&!licor&&f.Bodega&&f.Bodega.length<=37)escena('corcho','Bodega',f.Bodega,origen);
 for(const k of [...ideas,'copas','regalo','pan','cava','queso','premium']){
   if(album.length===6)break;
   escena(k,k==='regalo'?'Inspiración':k==='copas'||k==='corcho'?'Servicio':'Para la mesa');
 }
}



// Recomendaciones calculadas con el catálogo y su disponibilidad actual.
function ofertasVenta(p, excluir=[]){
 const bloqueados=new Set([p.id,...excluir.map(Number)]);
 const disponible=q=>q&&!bloqueados.has(q.id)&&ok(q);
 const bebida=Boolean(p.features.Alcohol)||p.groups.some(i=>[10,11,12,13,162,182].includes(i))||/vino|champagne|espumante|limoncello|pisco|grappa/i.test(p.name);
 let superior=null;
 if(p.id===270&&disponible(P[289]))superior=P[289];
 else if(bebida){
  const comparables=D.products.filter(q=>disponible(q)&&q.price>p.price&&q.price<=p.price*2.2&&(!p.features.Color||q.features.Color===p.features.Color)&&((q.category===p.category&&p.category!==2)||q.features.Bodega===p.features.Bodega)&&((p.features.Cepa&&q.features.Cepa===p.features.Cepa)||(p.features.Bodega&&q.features.Bodega===p.features.Bodega)||(p.brand&&q.brand===p.brand)));
  comparables.sort((a,b)=>a.price-b.price);superior=comparables[0]||null;
 }
 const elegidos=[];
 function sumar(ids){for(const id of ids){const q=P[id];if(disponible(q)&&!elegidos.some(o=>o.id===q.id)&&q.id!==superior?.id)elegidos.push(q)}}
 if(p.id===270||/limoncello/i.test(p.name))sumar([578,223,225]);
 else if(bebida)sumar([576,207,205]);
 else if(p.groups.includes(203))sumar([68,163,260]);
 return {superior,complementos:elegidos.slice(0,3)};
}
function tarjetaVenta(q,principal,esSuperior=false){
 const cantidad=minQ(q),subtotal=principal.price+q.price*cantidad;
 return `<article class="vn-sugerencia"><a class="vn-sugerencia-img" href="${url(q)}">${img(q.thumb,q.name)}</a><div><a class="vn-sugerencia-nombre" href="${url(q)}">${esc(q.name)}</a><div class="vn-sugerencia-precio">${money(q.price)}${cantidad>1?` · mínimo ${cantidad}`:''}</div>${esSuperior?`<small>${esc([q.features.Tamaño,q.features.Alcohol?'Alcohol '+q.features.Alcohol:''].filter(Boolean).join(' · '))}</small>`:''}${esSuperior?`<small>${q.price>principal.price?'Diferencia de '+money(q.price-principal.price):''}</small>`:`<small>Juntos desde ${money(subtotal)}</small>`}</div>${esSuperior?`<a class="vn-sugerencia-enlace" href="${url(q)}">Ver opción</a>`:`<button type="button" data-do="add:${q.id}" class="vn-sugerencia-boton">Añadir</button>`}</article>`;
}
function sugerenciasVenta(p,enCarrito=false){
 const excluir=enCarrito?Object.keys(basket):[];
 const {superior,complementos}=ofertasVenta(p,excluir);
 if(!superior&&!complementos.length)return '';
 return `<section class="vn-ventas" aria-label="Recomendaciones para ${esc(p.name)}">${superior&&!enCarrito?`<div class="vn-venta-grupo"><div class="vn-venta-titulo"><h2>Descubre otra opción</h2><p>Compara con tu elección ${esc([p.features.Tamaño,p.features.Alcohol?'Alcohol '+p.features.Alcohol:''].filter(Boolean).join(' · '))}</p></div>${tarjetaVenta(superior,p,true)}</div>`:''}${complementos.length?`<div class="vn-venta-grupo"><div class="vn-venta-titulo"><h2>Completa tu selección</h2><p>Una sugerencia para acompañar ${esc(p.name)}</p></div><div class="vn-venta-lista">${join(complementos,q=>tarjetaVenta(q,p))}</div></div>`:''}</section>`;
}
function sugerenciasCarrito(){const p=ids(Object.keys(basket)).find(q=>q&&ofertasVenta(q,Object.keys(basket)).complementos.length);return p?sugerenciasVenta(p,true):''}

// Portada orientada al recorrido comercial de La Viniteca.
function destacar12(p){
 if(!p)return '';
 const ori=VNO.origen(p.features.País,p.thumb);
 return `<article class="v12-producto${ori.clase}"><a class="v12-producto-foto" href="${url(p)}">${ori.sello}${img(p.thumb,p.name)}</a><div class="v12-producto-cuerpo"><a href="${url(p)}" class="v12-nombre">${esc(p.name)}</a><p class="v12-producto-dato">${esc([p.features.Cepa,p.features.País,p.features.Tamaño].filter(Boolean).join(' · '))}</p>${prices(p)}<div class="v12-producto-accion">${ok(p)?`${compra14(p)}<button type="button" class="vn14-add" data-do="add:${p.id}" aria-label="Añadir ${esc(p.name)} al carrito">${ic('cart')}</button>`:`<span>No disponible</span>`}<a href="${url(p)}" aria-label="Ver detalles de ${esc(p.name)}">Ver detalles</a></div></div></article>`;
}
function experiencias12(){
 const conFoto=mapa7.filas.filter(f=>f.texto&&f.medios.some(m=>m.foto));
 const fichas=conFoto.map(f=>{const fotos=f.medios.filter(m=>m.foto).slice(0,2);return `<article class="v12-testimonio"><a class="v12-testimonio-fotos" href="#/opiniones?contenido=fotos" aria-label="Ver fotografías de las reseñas de Google">${join(fotos,m=>img(m.foto,m.alt||'Fotografía de la visita'))}</a><div class="v12-testimonio-cuerpo">${stars7(f.estrellas)}<blockquote>“${esc(f.texto.length>155?f.texto.slice(0,152).replace(/\s+\S*$/,'')+'…':f.texto)}”</blockquote>${firma7(f)}<a href="#/opiniones?contenido=fotos" class="v12-link">Ver reseñas con fotos →</a></div></article>`});
 return `<section class="v12-experiencias"><div class="v12-contenedor"><div class="v12-titulo"><span>LA VINITECA EN GOOGLE</span><h2>Momentos compartidos</h2><p>Fotografías y opiniones de quienes nos visitan</p></div><div class="v12-prueba"><a href="#/opiniones">${stars7(mapa7.media)} <strong>${nota7} de 5</strong> · ${mapa7.total} valoraciones en Google</a><a href="#/opiniones?contenido=fotos">Ver todas las fotos →</a></div><div class="trackWrap v12-track">${shift()}<div class="track v12-testimonios">${fichas.join('')}</div></div><div class="v12-centro"><a class="v12-outline" href="#/opiniones">Ver todas las opiniones</a></div></div></section>`;
}
function categorias12(){
 const items=[[11,'Tintos','Para descubrir nuestra selección de tintos',68],[12,'Blancos','Frescura para la mesa y el aperitivo',85],[162,'Espumantes','Burbujas para brindar',125]];
 return `<section class="v12-categorias v12-contenedor"><div class="v12-titulo"><span>ENCUENTRA TU PRÓXIMA BOTELLA</span><h2>Explora por estilo</h2></div><div class="v12-categoria-grid">${join(items,([id,n,desc,pid])=>C[id]&&P[pid]?`<a href="${url(C[id])}" class="v12-categoria"><div><h3>${n}</h3><p>${desc}</p><span>Ver ${n.toLowerCase()} ↗</span></div>${img(P[pid].thumb,n)}</a>`:'')}</div></section>`;
}
function portadaVenta12(){
 const destacados=[68,100,125,270].map(id=>P[id]).filter(p=>p&&ok(p));
 const editorial=mapa7.filas.find(f=>f.texto&&f.medios.some(m=>m.foto));
 const separador='<div class="vn-led-separador" aria-hidden="true"></div>';
 return `<div class="v12-aviso"><a href="${url(docs[1])}">Envíos a todo el Perú &nbsp; · &nbsp; Lima de 24 a 48 h</a></div>${cronometro14()}${portada7()}${confianza7()}
 <section class="v12-destacados v12-contenedor"><div class="v12-titulo"><span>UNA SELECCIÓN PARA TI</span><h2>Encuentra tu próxima botella</h2></div><div class="v12-grid">${join(destacados,destacar12)}</div><div class="v12-centro"><a class="v12-outline" href="${url(C[2])}">Ver todo el catálogo →</a></div></section>
 ${separador}${experiencias12()}${separador}${categorias12()}${separador}${reels7()}${separador}
 <section class="v12-relato v12-contenedor"><div class="v12-relato-texto"><span>LA VINITECA · MIRAFLORES</span><h2>Una buena botella empieza con una buena recomendación</h2><p>Explora nuestra selección de vinos, espumantes y destilados. Si necesitas ayuda para elegir, nuestro equipo te acompaña.</p><a href="/asesoria.html" class="v12-cta">Recibir asesoría →</a></div><div class="v12-relato-imagen">${editorial?img(editorial.medios.find(m=>m.foto).foto,'Fotografía compartida por un visitante de La Viniteca'):''}<small>Fotografía compartida en Google</small></div></section>
 ${separador}<section class="v12-blog v12-contenedor"><div class="v12-titulo"><span>PARA SEGUIR DESCUBRIENDO</span><h2>Desde nuestra cava</h2></div>${blog()}<div class="v12-centro"><a class="v12-outline" href="#/blog">Leer el blog →</a></div></section>
 ${separador}<section class="faq narrow v12-faq">${section('Preguntas frecuentes')}${join(faq,([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</section>
 ${separador}<section class="v12-contacto v12-contenedor"><div><span>ESTAMOS PARA AYUDARTE</span><h2>Encuentra la botella ideal</h2><p>Escríbenos y te ayudamos a elegir.</p></div><a href="https://wa.me/${esc(D.whatsapp)}" target="_blank" rel="noopener noreferrer" class="v12-cta">Hablar con La Viniteca ↗</a></section>`;
}

// Campaña de muestra: fecha absoluta de Perú, nunca reinicia por visitante.
const cierre14Fin=Date.parse('2026-12-31T23:59:59-05:00');
const cierre14Propuesto=false;
const precio14=p=>p&&p.base>p.price&&ok(p);
const oferta14=()=>[P[68],P[596],P[270],...sales].find(p=>precio14(p));
function cronometro14(){
 const p=oferta14();
 if(!p||Date.now()>=cierre14Fin)return '';
 return `<section class="vn14-oferta" aria-label="Campaña de fin de año"><div class="vn14-oferta-inner">
 <a href="${url(p)}" class="vn14-oferta-producto">${img(p.thumb,p.name)}<div><span class="vn14-etiqueta">-${Math.floor((p.base-p.price)/p.base*100)}%</span><b>${esc(p.name)}</b><div><del>${money(p.base)}</del> <strong>${money(p.price)}</strong></div></div></a>
 <div class="vn14-oferta-timer"><div class="vn14-fecha">${cierre14Propuesto?'Fecha propuesta de campaña':'La campaña termina'} · 31 DIC · 11:59 P. M. (PERÚ)</div><div class="vn14-reloj" role="timer" aria-label="Tiempo restante">${join(['Días','Horas','Minutos','Segundos'],(n,i)=>`<div><strong data-vn14-tiempo="${i}">00</strong><small>${n}</small></div>`)}</div></div>
 <button type="button" class="vn14-oferta-cta" data-buy14="${p.id}">Comprar ahora <span aria-hidden="true">→</span></button></div></section>`;
}
function actualizar14(){
 const el=$('.vn14-oferta');
 if(!el)return;
 const restante=Math.max(0,Math.ceil((cierre14Fin-Date.now())/1000));
 if(!restante){el.remove();return}
 const ns=[Math.floor(restante/86400),Math.floor(restante/3600)%24,Math.floor(restante/60)%60,restante%60];
 for(const n of $$('[data-vn14-tiempo]')){const s=String(ns[Number(n.dataset.vn14Tiempo)]).padStart(2,'0');if(n.textContent!==s)n.textContent=s}
}
setInterval(actualizar14,1000);
function compra14(p,clase='vn14-comprar',titulo='Comprar ahora'){
 return ok(p)?`<button class="${clase}" type="button" data-buy14="${p.id}">${titulo}</button>`:'';
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-buy14]');if(!b)return;
 const p=P[Number(b.dataset.buy14)];if(!p)return;
 ev.preventDefault();ev.stopImmediatePropagation();
 const q=b.closest('.buy')?.querySelector('[data-quantity]');
 const n=q?Number(q.value):minQ(p);
 if(!put(p.id,n)){modal('<h2>Revisa las unidades</h2><p>La cantidad seleccionada supera las existencias disponibles o el mínimo del producto.</p><a class="cta" href="#/carrito">Ver carrito</a>');return}
 trackCommerce('AddToCart',[[p.id,n]]);navTo('#/pedido');
},true);
function compraResumen14(lines){
 return `<div class="vn14-resumen-lista">${join(lines,p=>`<div class="vn14-resumen-producto"><a href="${url(p)}">${img(p.thumb,p.name)}</a><div><a href="${url(p)}">${esc(p.name)}</a><small>${basket[p.id]} × ${money(p.price)}</small></div><strong>${money(p.price*basket[p.id])}</strong></div>`)}</div><div class="vn14-totales"><span>Precio anterior</span><span>${money(total()+savings())}</span><span>Ahorro en productos</span><strong class="vn14-ahorro">− ${money(savings())}</strong>${discount()?'<span>Cupón '+esc(code)+'</span><strong class="vn14-ahorro">− '+money(discount())+'</strong>':''}<span>Envío</span><span>Por confirmar</span><b class="vn14-subtotal">Subtotal</b><b class="vn14-subtotal">${money(fullTotal())}</b></div>`;
}
const contacto14={nombre:'',telefono:'',ciudad:'',direccion:'',forma:'domicilio',nota:''};
function checkout14(){
 if(!count())return cart();
 const lines=ids(Object.keys(basket));
 const oficial=lines.every(p=>!p.own)&&!discount();
 const val=k=>esc(contacto14[k]||'');
 return crumbs('Finalizar compra')+`<div class="wrap cart vn14-checkout"><div class="white content vn14-checkout-main">
 <a class="vn14-volver" href="#/carrito">‹ Volver al carrito</a>
 <h1>Finaliza tu pedido</h1>
 <p class="vn14-ayuda">Sin crear una cuenta. Completa tus datos para que La Viniteca confirme la entrega y el pago.</p>
 <form id="vn14-datos" class="vn14-form" autocomplete="on">
 <fieldset><legend><span>1</span> Datos de contacto</legend><div class="vn14-form-grid">
 <label>Nombre completo<input name="nombre" autocomplete="name" value="${val('nombre')}" required></label>
 <label>WhatsApp / teléfono<input name="telefono" type="tel" autocomplete="tel" value="${val('telefono')}" required></label></div></fieldset>
 <fieldset><legend><span>2</span> Entrega</legend><div class="vn14-choice"><label><input type="radio" name="forma" value="domicilio" ${contacto14.forma!=='retiro'?'checked':''}> Envío a domicilio</label><label><input type="radio" name="forma" value="retiro" ${contacto14.forma==='retiro'?'checked':''}> Consultar retiro en tienda</label></div>
 <div id="vn14-envio" class="vn14-form-grid" ${contacto14.forma==='retiro'?'hidden':''}>
 <label>Ciudad y distrito<input name="ciudad" autocomplete="address-level2" value="${val('ciudad')}" ${contacto14.forma==='retiro'?'':'required'}></label>
 <label>Dirección de entrega<input name="direccion" autocomplete="street-address" value="${val('direccion')}" ${contacto14.forma==='retiro'?'':'required'}></label></div>
 <label>Indicaciones adicionales (opcional)<textarea name="nota" rows="2">${val('nota')}</textarea></label></fieldset>
 <fieldset><legend><span>3</span> Pago y confirmación</legend><div class="vn14-canal"><b>Confirmación por WhatsApp</b><p>Valida disponibilidad, costo de envío y método de pago con el equipo. No se realiza ningún cobro aquí.</p></div>
 <a class="cta vn14-confirmar" data-contact="wa" href="${esc(whatsapp())}" target="_blank" rel="noopener noreferrer">Confirmar pedido por WhatsApp ↗</a>
 <small class="vn14-ayuda">Al continuar, se abre un mensaje con tu pedido y los datos que ingresaste. Tú decides si lo envías.</small>
 </fieldset></form>
 ${oficial?`<details class="vn14-pago-oficial"><summary>¿Prefieres pagar en la tienda oficial?</summary><p>Abre los productos en la tienda oficial y arma tu carrito allí. Este carrito no se transfiere automáticamente.</p>${join(lines,p=>`<a class="shopProduct" href="${esc(official(p))}" target="_blank" rel="noopener noreferrer" data-contact="shop">${img(p.thumb,p.name)}<span>${basket[p.id]} × ${esc(p.name)}</span><b>Ir a tienda ↗</b></a>`)}</details>`:''}
 </div><aside class="white content vn14-checkout-summary"><h2>Resumen del pedido</h2>${compraResumen14(lines)}<p class="vn14-ayuda">El total final se confirma con el envío y el método de pago. Venta solo a mayores de 18 años.</p><a href="#/carrito" class="vn14-editar">Editar pedido</a><div class="vn14-seguridad"><b>¿Necesitas ayuda?</b><a href="/asesoria.html">Hablar con nuestro equipo →</a></div></aside></div>`;
}
function datos14(form){
 if(!form)return;
 for(const [k,v] of new FormData(form))if(k in contacto14)contacto14[k]=String(v).trim();
 const retiro=contacto14.forma==='retiro';
 const envio=form.querySelector('#vn14-envio');
 envio.hidden=retiro;
 for(const input of envio.querySelectorAll('input')){input.required=!retiro;input.disabled=retiro}
}
document.addEventListener('input',ev=>{const f=ev.target.closest('#vn14-datos');if(f)datos14(f)});
document.addEventListener('change',ev=>{const f=ev.target.closest('#vn14-datos');if(f)datos14(f)});
document.addEventListener('submit',ev=>{if(ev.target.id==='vn14-datos'){ev.preventDefault();ev.target.querySelector('.vn14-confirmar')?.click()}});
document.addEventListener('click',ev=>{
 const a=ev.target.closest('.vn14-confirmar');if(!a)return;
 const f=a.closest('form');datos14(f);
 if(!f.reportValidity()){ev.preventDefault();ev.stopImmediatePropagation();return}
 const base=new URL(whatsapp());
 const info=['','Datos del pedido:','Nombre: '+contacto14.nombre,'Teléfono: '+contacto14.telefono,'Entrega: '+(contacto14.forma==='retiro'?'Consultar retiro en tienda':'Envío a domicilio'),...(contacto14.forma==='retiro'?[]:['Ciudad y distrito: '+contacto14.ciudad,'Dirección: '+contacto14.direccion]),...(contacto14.nota?['Indicaciones: '+contacto14.nota]:[])].join('\n');
 base.searchParams.set('text',base.searchParams.get('text')+info);a.href=base.toString();
},true);

function home(){return portadaVenta12()}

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
const attributes=p=>`<div class="attrs">${join(['País','Cepa','Añada','Alcohol'].filter(k=>p.features[k]&&(k!=='Añada'||!p.name.match(/\b(?:19|20)\d{2}\b/)||p.name.includes(String(p.features[k])))),k=>`<div><small>${k}</small>${esc(p.features[k])}</div>`)}</div>`;
const qty=(p,cart=false)=>`<div class="qty"><span>CANTIDAD</span><input aria-label="Cantidad de ${esc(p.name)}" type="number" value="${cart?basket[p.id]:minQ(p)}" min="${minQ(p)}" max="${p.stock}" data-quantity="${p.id}" data-cart="${cart}"><button data-do="qty:-1" aria-label="Restar una unidad">−</button><button data-do="qty:1" aria-label="Sumar una unidad">+</button></div>`;
const buy=p=>`<div class="buy">${ok(p)?qty(p):''}<div class="buyrow"><button type="button" class="cta" data-do="add:${p.id}" ${ok(p)?'':'disabled'}>${ic('cart')} ${ok(p)?'Añadir al carrito':p.stock?'Mínimo no disponible':'Agotado'}</button>${heart(p)}${comp(p)}</div>${compra14(p,"vn14-buydetail")}</div>
 <div class="stock">${ok(p)?'En stock · '+p.stock+' disponibles':p.stock?'Solo hay '+p.stock+' unidades. Compra mínima de '+p.min+'.':'Sin existencias'}</div>`;
function product(p,quick=false){
 const related=p.accessories.length?ids(p.accessories):D.products.filter(o=>o.id!==p.id&&ok(o)).map(o=>[o,(o.category===p.category&&o.category!==2?4:0)+['Bodega','Cepa','Color','País'].reduce((s,k,i)=>s+(o.features[k]&&o.features[k]===p.features[k]?4-i:0),0)+o.groups.filter(i=>i!==2&&p.groups.includes(i)).length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,12);
 
 const body=`<div class="detail white ${quick?'quick':''}">${galeria7(p,false,quick?0:vistaInicial8(p))}
 <div class="info">${p.features.Bodega?`<div class="v-kicker">${esc([p.features.Bodega,p.features.Región].filter(Boolean).join(" · "))}</div>`:""}<h1>${esc(p.name)}</h1>${attributes(p)}<div class="sum">${prices(p)} <span class="vn-tax">Impuestos incluidos</span></div>${pendienteVino7(p)}${buy(p)}<div class="short">${p.short}${p.bundle?"<p><b>Contenido</b> "+esc(p.bundle)+"</p>":""}</div>
 ${quick?link(p,'Ver todos los detalles →'):`${shareProduct(p)}<div class="reassure">${sale7()}<p>Entrega en Lima en 24 a 48 h. Despachamos a todo el Perú.</p><p>Si llega dañado o incorrecto, avísanos dentro de las 48 h.</p><p>Precio con impuestos incluidos. Venta solo a mayores de 18 años.</p><p>Atención de lunes a sábado, de 9 a. m. a 6 p. m. Tienda en Miraflores.</p></div><div class="policies">${link(docs[3],'Política De Seguridad')}${link(docs[1],'Política De Envío')}${link(docs[1],'Política De Devolución')}</div>`}</div></div>`;
 if(quick)return body;
 return crumbs(p.name,chain(p.category))+`<div class="wrap">${body}<div class="mobileBuy"><b>${money(p.price)}</b><button class="cta" data-do="add:${p.id}" ${ok(p)?'':'disabled'}>${ok(p)?'Añadir al carrito':'No disponible'}</button></div>
 <section class="white specs"><div class="tabs">${join(['Descripción','Detalles del producto','Opiniones'],(t,i)=>`<button data-do="spec:${i}" class="${!i?'sel':''}">${t}</button>`)}</div>
 <div class="spec prose">${p.long||p.short||dataSheet(p)}</div>
 <div class="spec" hidden>${p.ref||Object.keys(p.features).length?dataSheet(p):'<p>'+esc(p.name)+'</p>'}</div><div class="spec" hidden>${tabOpiniones7(p)}</div></section>
 ${sugerenciasVenta(p)}<section class="related">${section('Productos relacionados')}${track(related,'five')}</section></div>`;
}
function article(t,post=false){
 return crumbs(t.title,post?[{url:'/blog',name:'Blog'}]:[])+`<article class="white wrap content prose">${t.html.includes('<h1>')?'':'<h1>'+esc(t.title)+'</h1>'}${post?img(art(covers[t.id]),t.title,'cover'):''}${t.html}${post?link({url:'/blog'},'‹ Todos los artículos','back'):''}</article>`;
}
const store=()=>panel('Nuestras tiendas',`<div class="store">${img(art('a137a430edf121e8.jpg'),D.shop.title)}<div><h2>${esc(D.shop.title)}</h2><p>${esc(D.shop.address)}<br>Miraflores, Lima, Perú</p><p>(511) 240-7095 / 902-751439<br>pedidos@viniteca.pe</p></div><dl>${join(D.shop.hours,([h],j)=>`<dt>${['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'][j]}</dt><dd>${h==='Closed'?'Cerrado':esc(h)}</dd>`)}</dl></div>`);
function comparison(){
 const products=ids(compare),keys=[...new Set(products.flatMap(p=>Object.keys(p.features)))];
 return panel('Comparar productos',products.length?`<div class="scroller"><table><thead><tr><th>Producto</th>${join(products,p=>`<td>${img(p.thumb,p.name)}${link(p)}<button data-do="compare:${p.id}">Quitar</button></td>`)}</tr></thead><tbody>${join(['Precio','Disponibilidad',...keys],k=>`<tr><th>${esc(k)}</th>${join(products,p=>`<td>${k==='Precio'?prices(p):k==='Disponibilidad'?(ok(p)?'En stock':'No disponible'):esc(p.features[k]||'—')}</td>`)}</tr>`)}</tbody></table></div>`:link(C[2],'Elige hasta 4 productos del catálogo →'));
}
// Aplicar promociones del panel en el carrito de la tienda.
let code='';
try{code=sessionStorage.getItem('vn-cupon')||''}catch{}
function discount(){
 const offer=(D.offers||[]).find(r=>r.kind==='coupon'&&r.code===code&&VN.active(r));
 return offer?Math.round(total()*offer.percent/100):0
}
const fullTotal=()=>total()-discount();
function couponBox(){
 if(!count()||!D.offers?.some(r=>r.kind==='coupon'))return '';
 return `<form id="promoForm" class="promoPanel"><label for="coupon">Cupón de descuento</label><div><input id="coupon" maxlength="24" placeholder="Código" value="${esc(code)}"><button class="cta">Aplicar</button></div><small role="status" id="couponMessage">${discount()?'Descuento para pedidos por WhatsApp.':'Se confirma por WhatsApp.'}</small></form>`
}
const savings=()=>Object.entries(basket).reduce((s,[id,n])=>s+Math.max(0,P[id].base-P[id].price)*n,0);
const savingsLine=()=>savings()?'<div class="vn-saving-total">Ahorro en productos <b class="vn-cart-save">'+VN.soles(savings())+'</b></div>':'';
const summaryCart=()=>savingsLine()+`<div class="totals"><b>${count()} producto(s)</b><span>${money(total())}</span>${discount()?'<span>Cupón '+esc(code)+'</span><span>− '+money(discount())+'</span>':''}<span>Transporte</span><span>Por confirmar</span><strong>Subtotal</strong><strong>${money(fullTotal())}</strong></div>`;
document.addEventListener('submit',e=>{
 if(e.target.id!=='promoForm')return;e.preventDefault();
 const value=$('#coupon').value.trim().toUpperCase();
 if(value&&!D.offers.some(o=>o.kind==='coupon'&&o.code===value&&VN.active(o))){$('#couponMessage').textContent='Cupón no válido o vencido.';return}
 code=value;try{sessionStorage.setItem('vn-cupon',code)}catch{}render(false);
});


function cart(){
 if(!count())return panel('Carrito de compras','<p>No hay más artículos en su carrito.</p>'+link(C[2],'Continuar comprando','cta'));
 return crumbs('Carrito de compras')+`<div class="wrap cart"><div class="white content"><h1>Carrito de compras</h1>${join(ids(Object.keys(basket)),p=>`<div class="line"><a href="${url(p)}">${img(p.thumb,p.name)}</a><div>${link(p)}<p>${prices(p)}</p></div>${qty(p,true)}<b>${money(basket[p.id]*p.price)}</b>${btn('remove:'+p.id,'Quitar producto','close')}</div>`)}${link(C[2],'‹ Continuar comprando','back')}${sugerenciasCarrito()}</div>
 <div class="white content">${couponBox()}${summaryCart()}<a class="cta" href="#/pedido">Finalizar compra</a><p class="local">Confirma existencias, precio final y entrega con la tienda.</p></div></div>`;
}
function official(p){return p.own?'https://wa.me/'+D.whatsapp+'?text='+encodeURIComponent('Hola La Viniteca, quiero confirmar '+p.name+' por '+money(p.price)): 'https://viniteca.com.pe'+p.url}
function whatsapp(){
 const lines=['Hola La Viniteca, quiero confirmar este pedido',...Object.entries(basket).map(([i,n])=>n+' × '+P[i].name+' — '+money(P[i].price*n)),...(discount()?['Cupón '+code+' − '+money(discount())]:[]),'Subtotal referencial de '+money(fullTotal()),'¿Me confirman disponibilidad y envío?'];
 return 'https://wa.me/'+D.whatsapp+'?text='+encodeURIComponent(lines.join('\n'))
}
function checkout(){return checkout14()}
function trackCommerce(event,entries){
 if(typeof window.fbq!=='function')return;
 const contents=entries.map(([id,n])=>({id:'ps-'+id,quantity:n,item_price:P[id].price/100}));
 window.fbq('track',event,{content_type:'product',currency:'PEN',contents,content_ids:contents.map(o=>o.id),value:entries.reduce((v,[id,n])=>v+P[id].price*n,0)/100});
}
function shareProduct(p){
 if(p.own)return '<div class="share"><a class="deal" data-contact="wa" href="'+esc(official(p))+'" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp ↗</a></div>';
 if(!p)return '';
 const page=encodeURIComponent(official(p));
 return `<div class="share"><a href="https://www.facebook.com/sharer/sharer.php?u=${page}" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://twitter.com/intent/tweet?url=${page}" target="_blank" rel="noopener noreferrer">X (Twitter)</a><a class="deal" data-contact="shop" target="_blank" rel="noopener noreferrer" href="${esc(official(p))}">Ver en la tienda oficial ↗</a></div>`;
}

function resolvePage(){
 const [path,params]=route(),item=path.match(/^\/(?:[^/]+\/)?(\d+)-[^/]+\.html$/),cat=path.match(/^\/(\d+)-/),page=path.match(/^\/content\/(\d+)-/),post=path.match(/^\/blog\/post\/(\d+)/);
 const q=(params.get('q')||params.get('s')||'').slice(0,120);
 if(path==='/videos')return ['Videos · La Viniteca',videoteca7()];
 if(path==='/opiniones')return ['Opiniones de clientes · La Viniteca',paginaOpiniones7()];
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
 desmontar10();main.innerHTML=body;montar10();actualizar14();
 if(top)window.scrollTo(0,0);
 const page=route()[0];
 const match=page.match(/\/(\d+)-[^/]+\.html$/);
 if(top&&match&&P[+match[1]])trackCommerce('ViewContent',[[+match[1],1]]);
 if(top&&page==='/pedido'&&count())trackCommerce('InitiateCheckout',Object.entries(basket));
 if(D.look?.motion==='auto'&&$('.hero')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  auto=setInterval(()=>{if(!document.hidden&&!dialog.open&&!$('.hero')?.matches(':hover,:focus-within'))turnHero(1)},6800);
 }
}
function turnHero(delta){
 hero=(hero+delta+D.slides.length)%D.slides.length;
 $$('.v-hnav .dots button').forEach((e,i)=>{e.classList.toggle('sel',i===hero);e.setAttribute('aria-pressed',i===hero)});
 $$('.slide').forEach((e,i)=>{e.classList.toggle('show',i===hero);e.setAttribute('aria-hidden',i!==hero);e.toggleAttribute('inert',i!==hero)});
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
 case 'close':if(!cerrarVista7())closeModal();break;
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
  if(location.hash.startsWith('#/carrito'))render(false);trackCommerce('AddToCart',[[id,n]]);   modal(`<h2>Producto añadido correctamente al carrito</h2><div class="added">${img(p.thumb,p.name)}<div>${esc(p.name)}<p>${n} × ${money(p.price)}</p></div></div>${summaryCart()}<div class="buttons"><button data-do="close">Continuar comprando</button><a href="#/carrito" class="cta">Ver carrito</a><a href="#/pedido" class="cta">Finalizar compra</a></div>`,'confirm');break}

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


});
