/* La Viniteca · El panel publica variaciones sobre los datos originales. */
(function(w){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const html=t=>'<p>'+esc(t).replace(/\r?\n/g,'<br>')+'</p>';
const fonts={original:'',editorial:'Georgia,serif',limpia:'Roboto,Arial,sans-serif',clasica:'Abril,Georgia,serif'};
const pen=new Intl.NumberFormat('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
function soles(c){return 'S/\u00a0'+pen.format(c/100)}
function prices(previous,actual){
 const pair=Number.isSafeInteger(previous)&&Number.isSafeInteger(actual)&&previous>actual&&actual>0;
 const old=pair?'<span class="vn-before"><del aria-label="Antes '+soles(previous)+'">'+soles(previous)+'</del><mark>Ahorras '+soles(previous-actual)+'</mark></span>':'';
 return '<span class="vn-prices">'+old+'<b class="price" aria-label="Precio de venta '+soles(actual)+'">'+soles(actual)+'</b></span>';
}
function active(r){let t=new Date(Date.now()-5*3600000).toISOString().slice(0,10);return r.enabled&&(!r.from||r.from<=t)&&(!r.to||r.to>=t)}
function merge(d,state,all=false){
 const m=new Map(d.products.map(p=>[p.id,{...p}])),ed=state.items||{}, c=Object.fromEntries(Object.entries(d.categories).map(([k,v])=>[k,{...v,items:v.items.slice()}]));
 for(const [key,o] of Object.entries(ed)){
  const id=+key, old=m.get(id);
  if(o.hidden&&!all){m.delete(id);continue}
  const p=old||{id,ref:'',base:0,category:2,stock:0,min:1,pics:[],features:{},groups:[],available:true,brand:'',short:'',long:'',title:'',meta:'',accessories:[],tags:[],added:o.added,url:'/seleccion/'+id+'-viniteca.html',own:true};
  for(const k of ['name','ref','brand','base','price','category','min','stock','available','pics','hidden','threshold','featured','bundle','extra'])if(Object.hasOwn(o,k))p[k]=o[k];
  if(o.name)p.title=o.name;
  if(o.pics?.length)p.thumb=o.pics[0];
  if(o.features)p.features={...p.features,...o.features};
  if(o.shortText!==undefined){p.short=html(o.shortText);p.meta=o.shortText.slice(0,155)}
  if(o.longText!==undefined)p.long=html(o.longText);
  if(!old||p.category!==d.products.find(x=>x.id===id)?.category||o.extra!==undefined){
   let groups=new Set([2,...(o.extra||p.groups||[])]),cur=p.category;
   while(cur>2&&c[cur]&&!groups.has(cur)){groups.add(cur);cur=c[cur].parent}
   for(let k of [...groups]){let cur=c[k]?.parent;while(cur>1&&c[cur]&&!groups.has(cur)){groups.add(cur);cur=c[cur].parent}}
   p.groups=[...groups];for(const cat of Object.values(c)){
    if(groups.has(cat.id)){if(!cat.items.includes(id))cat.items.unshift(id)}else cat.items=cat.items.filter(x=>x!==id)
   }
  }
  p.own=!!p.own||!!(o.price!==undefined&&o.price!==d.products.find(x=>x.id===id)?.price)||!!p.bundle;
  m.set(id,p);
 }
 const offers=(state.offers||[]).filter(active);
 for(const p of m.values()){
  p.sell=p.price;
  const sale=offers.filter(r=>r.kind==='sale'&&(r.target===0||r.target===p.category||p.groups.includes(r.target))&&(!r.product||r.product===p.id)).sort((a,b)=>b.percent-a.percent)[0];
  if(sale){const reduced=Math.max(1,Math.round(p.base*(100-sale.percent)/100));if(reduced<p.price){p.price=reduced;p.own=true;p.sale=sale.name}}
 }
 for(const cat of Object.values(c))cat.items=cat.items.filter(id=>m.has(id));
 if(c[226])c[226].items=[...new Set([...Array.from(m.values()).filter(p=>p.base>p.price&&!p.hidden).map(p=>p.id),...c[226].items])];
 const look=state.look||{};
 return {...d,products:[...m.values()],categories:c,slides:d.slides.map((s,i)=>({...s,...(look.slides?.[i]||{})})),look,offers};
}
function style(look){
 const css=[];
 if(/^#[0-9a-f]{6}$/i.test(look.color))css.push(':root{--wine:'+look.color+'}');
 if(fonts[look.font])css.push('.overlay h2,.secTitle h2,.info h1,.content h1{font-family:'+fonts[look.font]+'!important}');
 if(look.motion==='off')css.push('.slide,.track,.slide img,.card *{transition:none!important;animation:none!important}');
 for(const k of ['quotes','occasion','discounts','faq','trust','mosaic'])if(look.hide?.includes(k))css.push('main .'+k+'{display:none!important}');
 if(css.length){const s=document.createElement('style');s.textContent=css.join('\n');document.head.append(s)}
}
function summary(d){
 const groups=[11,12,13,162,14,182,203,230,234].map(k=>d.categories[k]), fix={Tinto:'Tintos',Blanco:'Blancos',Inicio:'Packs y promociones'};
 return d.products.map(p=>{
  const cat=groups.find(g=>g?.items.includes(p.id))?.name||p.features.Color||d.categories[p.category]?.name||'Otros';
  return {id:'ps-'+p.id,sourceId:p.id,name:p.name,reference:p.ref,category:fix[cat]||cat,country:p.features['País']||'',winery:p.features.Bodega||p.brand||'',grape:p.features.Cepa||'',region:p.features['Región']||'',vintage:p.features['Añada']||'',price:p.price/100,baseCents:p.base,unitCents:p.price,currency:'PEN',image:'/'+p.thumb.replace(/^\//,''),stock:p.stock,min:p.min,own:p.own,
  productUrl:p.own?'/#'+p.url:'https://viniteca.com.pe'+p.url,addToCartUrl:p.own?'':'https://viniteca.com.pe/index.php?controller=cart&add=1&id_product='+p.id+'&qty=1',hasCombinations:!!p.own,status:p.stock>=p.min&&p.available?'Consultar disponibilidad':'Agotado'}
 });
}
async function live(){
 const e=document.querySelector('#datos'),d=JSON.parse(e.textContent);
 let x={};
 try{
  const res=await fetch('/gestion/catalogo',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(5800)});
  if(!res.ok)throw Error();x=await res.json();if(x.ok!==true)throw Error();
 }catch{w.vnSinConexion=true;x={};}
 const data=merge(d,x);style(data.look);
 e.textContent=JSON.stringify(data);
 if(w.vnAsesoria)w.VINITECA_CATALOG=summary(data);
 if(w.vnSinConexion){let banner=document.createElement('div');banner.setAttribute('role','status');banner.style.cssText='background:#55172d;color:white;text-align:center;padding:9px;font:14px Arial';banner.textContent='Catálogo de respaldo. Confirma precio y disponibilidad con la tienda antes de comprar.';document.body.prepend(banner)}
}
w.VN={merge,active,esc,summary,live,prices,soles};
})(window);

