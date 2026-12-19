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
const labels = new Map([['Tinto','Tintos'],['Blanco','Blancos'],['Inicio','Packs y promociones']]);
for(const p of legacy)p.category=labels.get(p.category)||p.category;
output('catalogo-data.js','window.VINITECA_CATALOG='+safe(legacy)+';');
let assistant=old.replace(/<script src="\/api\/prestashop-catalog[^"]*"><\/script>/,'')
 .replace(/<script>\s*!function\(f,b,e,v,n,t,s\)[\s\S]*?<\/script>/,()=>tracking)
 .replace(/<noscript><img[^>]+facebook\.com[^>]+><\/noscript>/,'')
 .replace('if(!p)return;\n      var item=cartItem(id);','if(!p||out(p))return;\n      var item=cartItem(id);if(item&&item.qty>=p.stock)return;')
 .replace('item.qty+=delta;', 'if(item.qty+delta>item.product.stock)return;item.qty+=delta;')
 .replace('data-add-cart="\'+esc(p.id)+\'">Agregar','data-add-cart="\'+esc(p.id)+\'"\'+(out(p)?" disabled":"")+\'>\'+(out(p)?"Agotado":"Agregar")+\'')
 .replace('<body>','<body><a href="/" style="display:block;background:#3e1423;text-align:center;padding:12px 0;color:white">← Volver a la tienda de La Viniteca</a>');
// El widget de ChatLevel puede estar bloqueado. Conservar un canal de ayuda sin enviar mensajes automáticamente.
const help = `
<dialog id="consulta" aria-labelledby="consulta-titulo">
  <form method="dialog"><button aria-label="Cerrar asesoría">×</button></form>
  <img src="/assets/sira-avatar.webp" width="56" height="56" alt="">
  <h2 id="consulta-titulo">¿Te ayudamos a elegir?</h2>
  <p>El chat de SIRA no está disponible en este momento. El equipo de La Viniteca puede recomendarte un vino por WhatsApp.</p>
  <a href="https://wa.me/${number}?text=Hola%20La%20Viniteca%2C%20quiero%20recibir%20asesor%C3%ADa." target="_blank" rel="noopener noreferrer">Consultar por WhatsApp ↗</a>
</dialog>
<style>
  .sira-avatar-overlay::after{display:none}
  button.sira-avatar-overlay{pointer-events:auto;cursor:pointer;padding:0;border:0}
  #consulta{margin:auto;padding:28px;border:0;border-radius:18px;width:min(400px,92vw);background:#fffcf8;color:#241915;box-sizing:border-box}
  #consulta::backdrop{background:#1c0c12aa}
  #consulta img{object-fit:cover;border-radius:50%}
  #consulta button{float:right;color:#5b1931;background:none;font-size:26px;min-width:36px;border:none;cursor:pointer}
  #consulta h2{font:normal 28px/1.1 Georgia,serif;margin:14px 0 10px;color:#5b1931}
  #consulta p{line-height:1.55;font-size:15px;margin:0 0 18px}
  #consulta a{display:block;text-align:center;color:#fff;border-radius:10px;background:#711931;font-size:15px;padding:14px}
</style>`;
assistant=assistant
 .replace('maximumFractionDigits:0','minimumFractionDigits:2,maximumFractionDigits:2')
 .replace(/<div class="sira-avatar-overlay" aria-hidden="true">([\s\S]*?)<\/div>/, '<button type="button" class="sira-avatar-overlay" aria-label="Abrir asesoría de SIRA">$1</button>'+help)
 .replace(/var x=window\.innerWidth-42[\s\S]*?q\("#siraPathButton"\)\.addEventListener\("click",openSiraChat\);/,`var targets=document.elementsFromPoint(window.innerWidth-42,window.innerHeight-42);
      var launch=targets.find(function(e){
        return !e.closest('.sira-avatar-overlay,.sira-online,#cartLaunch,#cartPanel,#siraPathButton,main,section') &&
          e.matches('button,[role=button],[id*="chat" i],[class*="chat" i]');
      });
      if(launch){launch.click();return}
      q("#consulta").showModal();
    }
    q("#siraPathButton").addEventListener("click",openSiraChat);
    q(".sira-avatar-overlay").addEventListener("click",openSiraChat);`);
assert(assistant.includes('q("#consulta").showModal()')&&assistant.includes('aria-label="Abrir asesoría de SIRA"'));
output('asesoria.html',assistant);
console.log('La Viniteca · '+products.length+' productos · '+Object.keys(media.files).length+' archivos visuales comprobados.');

