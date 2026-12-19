// Construcción de la tienda pública de La Viniteca sin dependencias externas.
import {readFileSync,writeFileSync,mkdirSync,cpSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {dirname} from 'node:path';
import assert from 'node:assert/strict';
const read=f=>readFileSync(f,'utf8'),sha=x=>createHash('sha256').update(x).digest('hex');
const dist=f=>'dist/'+f,output=(f,v)=>{mkdirSync(dirname(dist(f)),{recursive:true});writeFileSync(dist(f),v)};
const media=JSON.parse(read('viniteca-media.json'));
const pending=new Set(Object.keys(media.files));
for(const {file,sha256}of media.archives){
 assert(/^viniteca-media-\d\d\.tar\.gz$/.test(file));
 const gz=readFileSync(file);assert.equal(sha(gz),sha256,file);
 const buf=gunzipSync(gz,{maxOutputLength:16000000});
 const part=(i,n)=>buf.toString('ascii',i,i+n).replace(/\0.*$/,'').trim();
 for(let i=0;i+512<=buf.length;){
  const path=part(i,100);if(!path)break;
  assert(/^(imagenes|categorias|editorial|fotos|mini)\/[\w-]+\.(png|jpg|gif|webp|woff2|ico)$/i.test(path)&&pending.has(path),path);
  assert.equal(part(i+156,1),'0');
  const bytes=parseInt(part(i+124,12),8);assert(bytes>0&&bytes<=buf.length-i-512);
  const data=buf.subarray(i+512,i+512+bytes);
  assert.equal(sha(data),media.files[path],path);output(path,data);pending.delete(path);
  i+=512+Math.ceil(bytes/512)*512;
 }
}
assert.equal(pending.size,0);
const data=JSON.parse(read('viniteca-datos.json')), {products,categories}=data;
assert.equal(new Set(products.map(p=>p.id)).size,430);
assert(products.every(p=>p.pics.length&&[p.thumb,...p.pics].every(k=>media.files[k])&&p.price>0));
const old=read('index.html');
const number=old.match(/var WA="(\d+)"/)?.[1];
assert(number&&/^51\d{9}$/.test(number),'Revisar contacto de la tienda');
const meta=old.match(/<script>\s*(!function\(f,b,e,v,n,t,s\)[\s\S]*?)<\/script>/)?.[1]||'';
const production=process.env.VERCEL_ENV==='production';
const tracking=production?'<script>if(location.hostname==="viniteca.vercel.app"&&!new URLSearchParams(location.search).has("revision")){'+meta+'}</script>':'';
const safe=d=>JSON.stringify(d).replace(/</g,'\\u003c');
output('index.html',read('viniteca-tienda.html').replace('<!--META-->',()=>tracking).replace('<!--CATALOGO-->',()=>safe({...data,whatsapp:number})));
for(const f of ['viniteca.css','viniteca.js'])output(f,read(f));
// Mantener los vídeos, el avatar y el asistente propios de esta cuenta. El feed y las funciones API permanecen en el repositorio.
for(const p of ['assets','video-01.mp4','video-02.mp4','video-03.mp4'])if(existsSync(p))cpSync(p,dist(p),{recursive:true});
const groups=[11,12,13,162,14,182,203,230,234].map(k=>categories[k]);
const legacy=products.map(p=>({
 id:'ps-'+p.id,sourceId:p.id,name:p.name,reference:p.ref,category:groups.find(g=>g.items.includes(p.id))?.name||p.features.Color||categories[p.category]?.name||'Otros',
 country:p.features['País']||'',winery:p.features.Bodega||p.brand||'',grape:p.features.Cepa||'',region:p.features['Región']||'',vintage:p.features['Añada']||'',price:p.price/100,currency:'PEN',image:'/'+p.thumb,stock:p.stock,
 productUrl:'https://viniteca.com.pe'+p.url,addToCartUrl:'https://viniteca.com.pe/index.php?controller=cart&add=1&id_product='+p.id+'&qty=1',hasCombinations:false,
 status:p.stock>=p.min&&p.available?'Consultar disponibilidad':'Agotado'
}));
output('catalogo-data.js','window.VINITECA_CATALOG='+safe(legacy)+';');
let assistant=old.replace(/<script src="\/api\/prestashop-catalog[^"]*"><\/script>/,'')
 .replace(/<script>\s*!function\(f,b,e,v,n,t,s\)[\s\S]*?<\/script>/,()=>tracking)
 .replace(/<noscript><img[^>]+facebook\.com[^>]+><\/noscript>/,'')
 .replace('if(!p)return;\n      var item=cartItem(id);','if(!p||out(p))return;\n      var item=cartItem(id);if(item&&item.qty>=p.stock)return;')
 .replace('item.qty+=delta;', 'if(item.qty+delta>item.product.stock)return;item.qty+=delta;')
 .replace('data-add-cart="\'+esc(p.id)+\'">Agregar','data-add-cart="\'+esc(p.id)+\'"\'+(out(p)?" disabled":"")+\'>\'+(out(p)?"Agotado":"Agregar")+\'')
 .replace('<body>','<body><a href="/" style="display:block;background:#3e1423;text-align:center;padding:12px 0;color:white">← Volver a la tienda de La Viniteca</a>');
output('asesoria.html',assistant);
console.log('La Viniteca · '+products.length+' productos · '+Object.keys(media.files).length+' archivos visuales comprobados.');

