// El Excel anterior y el precio cobrado están expresados en céntimos.
function aplicarAnteriores(data,pares) {
  for(const p of data.products){
    const par=pares[p.id];
    if(!par)continue;
    const [antes,hoy]=par;
    // No volver a usar un precio comparativo si cambia el precio de origen.
    if(p.price!==hoy || !Number.isSafeInteger(antes) || antes<=p.price || hoy<=0)continue;
    p.base=antes;
  }
  return data;
}

const paresHistoricos={"20":[70756,53200],"22":[47916,36300],"27":[52930,39500],"33":[80784,61200],"34":[19418,14600],"35":[21320,16400],"36":[55510,42700],"37":[28034,21400],"40":[40831,30700],"41":[41138,30700],"43":[8910,6600],"44":[8241,6150],"54":[858000,650000],"55":[1614575,1232500],"64":[27872,20800],"65":[59400,44000],"67":[37204,28400],"68":[9246,6900],"69":[9177,6900],"71":[12969,9900],"72":[8970,6900],"73":[13068,9900],"75":[16482,12300],"76":[8970,6900],"77":[5808,4400],"79":[6885,5100],"80":[14472,10800],"81":[34848,26400],"83":[80730,59800],"85":[17955,13500],"86":[21484,16400],"88":[14820,11400],"89":[14040,10400],"91":[24180,18600],"93":[31702,24200],"96":[20881,15700],"97":[34706,25900],"98":[34188,25900],"99":[17556,13300],"100":[11745,8700],"101":[7920,6000],"102":[8253,6300],"105":[5719,4300],"107":[14364,10800],"108":[34584,26400],"109":[19500,15000],"111":[8100,6000],"112":[7920,6000],"115":[67080,51600],"116":[46498,34700],"119":[129360,98000],"122":[7980,6000],"123":[58290,43500],"125":[20020,15400],"127":[7128,5400],"128":[9372,7100],"129":[9301,7100],"130":[15470,11900],"132":[17816,13600],"133":[28600,22000],"134":[7788,5900],"135":[7906,5900],"136":[11790,9000],"137":[14715,10900],"138":[14170,10900],"139":[11790,9000],"140":[11256,8400],"141":[7670,5900],"142":[11088,8400],"144":[10773,8100],"145":[11880,9000],"146":[7729,5900],"147":[11700,9000],"148":[7182,5400],"149":[11745,8700],"150":[18850,14500],"151":[5360,4000],"157":[12730,9500],"158":[8580,6500],"159":[8775,6500],"160":[8645,6500],"163":[7847,5900],"164":[5895,4500],"165":[7965,5900],"166":[8450,6500],"167":[8710,6500],"169":[7965,5900],"170":[10692,8100],"173":[23450,17500],"175":[11880,9000],"176":[7205,5500],"177":[23530,18100],"178":[3724,2800],"179":[3752,2800],"180":[4725,3500],"181":[4550,3500],"182":[11790,9000],"183":[2772,2100],"184":[8515,6500],"185":[6164,4600],"186":[9360,7200],"187":[10824,8200],"188":[1541,1150],"189":[975,750],"191":[26650,20500],"192":[15812,11800],"193":[9315,6900],"194":[3780,2800],"197":[1122,850],"198":[1131,850],"199":[1114,850],"200":[2010,1500],"201":[2025,1500],"203":[1690,1300],"204":[1072,800],"205":[2025,1500],"206":[2025,1500],"207":[2565,1900],"208":[1965,1500],"209":[1742,1300],"210":[1950,1500],"211":[2772,2100],"219":[8911,6700],"221":[13390,10300],"222":[3458,2600],"223":[2430,1800],"224":[5460,4200],"225":[5593,4143],"226":[3497,2610],"227":[10800,8000],"228":[8040,6000],"230":[23760,18000],"231":[20960,16000],"232":[20960,16000],"234":[72360,54000],"235":[82460,62000],"245":[24388,18200],"246":[29127,21900],"252":[19404,14700],"253":[17420,13400],"255":[37506,28200],"260":[10480,8000],"262":[6118,4600],"263":[13200,10000],"267":[5764,4400],"268":[14410,11000],"270":[13167,9900],"277":[6968,5200],"281":[13167,9900],"282":[9585,7100],"285":[12276,9300],"286":[13534,10100],"288":[12369,9300],"289":[20100,15000],"290":[11921,9100],"291":[14300,11000],"295":[12864,9600],"296":[16900,13000],"297":[12690,9400],"298":[14520,11000],"299":[15589,11900],"300":[17685,13100],"301":[47250,35000],"302":[39000,30000],"303":[35910,27000],"304":[52930,39500],"305":[20328,15400],"306":[18221,13700],"307":[21842,16300],"308":[18850,14500],"309":[17685,13500],"310":[20250,15000],"311":[20196,15300],"312":[21280,16000],"313":[24235,18500],"314":[27265,20500],"315":[29480,22000],"316":[24890,19000],"317":[68850,51000],"318":[10640,8000],"320":[53460,40500],"321":[19126,14600],"322":[18200,14000],"323":[31020,23500],"324":[4256,3200],"326":[6650,5000],"327":[35235,26100],"328":[33500,25000],"330":[12060,9000],"331":[19551,14700],"332":[3300,2500],"333":[4290,3300],"334":[3250,2500],"336":[4422,3300],"337":[5940,4400],"338":[5070,3900],"339":[5265,3900],"340":[12012,9100],"341":[2227,1700],"342":[10773,8100],"343":[792,600],"346":[11837,8900],"347":[22680,16800],"351":[13000,10000],"352":[9648,7200],"354":[21353,16300],"355":[19551,14700],"356":[12480,9600],"357":[12960,9600],"358":[1147,850],"359":[6336,4800],"360":[3275,2500],"362":[2527,1900],"363":[7906,5900],"364":[13596,10300],"365":[13230,9800],"366":[2860,2200],"368":[20436,15600],"370":[18850,14500],"371":[23085,17100],"372":[29999,22900],"373":[91307,69700],"382":[4550,3500],"387":[38090,29300],"388":[15210,11700],"390":[8976,6800],"391":[15678,11700],"392":[15795,11700],"393":[15561,11700],"394":[15327,11700],"395":[39555,29300],"396":[51612,39100],"401":[19370,14900],"402":[43065,31900],"404":[65868,49900],"405":[74347,55900],"407":[8710,6700],"408":[8710,6500],"409":[10586,7900],"410":[7800,6000],"411":[7860,6000],"412":[9177,6900],"413":[11220,8500],"414":[8978,6700],"415":[8777,6700],"416":[10507,7900],"417":[7920,6000],"418":[8911,6700],"419":[10800,8000],"420":[40635,30100],"421":[13034,9800],"422":[20655,15300],"423":[67000,50000],"424":[18070,13900],"425":[42182,32200],"426":[27950,21500],"427":[31152,23600],"436":[26730,19800],"437":[13832,10400],"439":[23010,17700],"441":[27772,21200],"443":[28620,21200],"444":[46898,35800],"445":[37252,27800],"446":[46898,35800],"447":[21384,16200],"448":[27772,21200],"449":[21976,16400],"450":[21465,15900],"451":[29213,22300],"452":[62176,46400],"453":[28620,21200],"454":[44352,33600],"455":[18894,14100],"456":[78000,60000],"457":[23010,17700],"459":[31787,23900],"460":[20670,15900],"461":[19418,14600],"463":[48330,35800],"464":[51604,38800],"465":[37935,28100],"468":[22780,17000],"470":[22620,17400],"471":[8908,6800],"472":[17556,13300],"474":[31255,23500],"475":[29737,22700],"476":[99484,74800],"478":[30150,22500],"479":[197910,146600],"480":[32500,25000],"481":[42968,32800],"483":[15029,11300],"484":[53196,40300],"485":[38190,28500],"486":[17955,13300],"487":[12870,9900],"488":[19272,14600],"489":[23940,18000],"491":[64583,49300],"493":[51876,39300],"494":[36287,27700],"495":[25996,19400],"496":[19008,14400],"497":[9170,7000],"502":[31020,23500],"503":[13100,10000],"505":[6345,4700],"506":[6026,4600],"507":[13300,10000],"508":[21600,16000],"510":[26999,20300],"511":[19966,14900],"512":[20881,15700],"513":[47029,35900],"514":[17820,13500],"515":[18480,14000],"517":[15340,11800],"518":[15458,11800],"520":[15812,11800],"522":[10480,8000],"523":[10640,8000],"525":[10720,8000],"526":[10800,8000],"527":[10640,8000],"528":[5850,4500],"533":[5940,4500],"541":[8100,6000],"546":[9177,6900],"547":[11135,8500],"548":[18200,14000],"550":[19140,14500],"551":[32562,24300],"552":[37772,28400],"554":[6834,5100],"556":[8844,6700],"557":[13167,9900],"558":[2394,1800],"559":[3857,2900],"560":[40698,30600],"561":[7336,5600],"562":[6157,4700],"563":[650,500],"564":[4655,3500],"570":[36680,28000],"571":[2700,2000],"572":[2700,2000],"573":[2600,2000],"576":[1300,1000],"577":[2680,2000],"578":[20280,15600],"579":[21060,15600],"581":[7336,5600],"582":[15960,12000],"583":[17685,13500],"584":[18980,14600],"585":[17550,13000],"586":[13699,10300],"587":[15812,11800],"588":[17160,13000],"594":[48240,36000],"595":[42240,32000],"596":[71500,55000],"597":[30290,23300],"598":[32585,24500],"599":[14820,11400],"600":[15162,11400],"601":[13992,10600],"602":[11790,9000],"603":[9301,7100],"604":[9301,7100],"605":[14175,10500],"606":[11658,8700],"607":[11616,8800],"608":[12555,9300],"609":[10790,8300],"610":[10560,8000],"611":[10720,8000],"612":[49815,36900],"614":[41540,31000],"616":[30228,22900],"617":[18090,13400],"618":[15840,12000],"620":[11475,8500],"621":[12730,9500],"622":[12183,9300],"623":[13130,10100],"624":[15795,11700],"625":[22308,16900],"626":[16875,12500],"628":[10530,8100],"629":[97755,73500],"630":[19800,15000],"632":[56950,42500],"633":[28140,21000],"634":[10824,8200],"635":[11571,8700],"636":[5280,4000],"637":[4061,3100],"638":[10507,7900],"639":[2730,2100],"640":[26000,20000],"641":[124470,92200],"642":[20436,15600],"643":[31944,24200],"644":[21190,16300],"645":[21353,16300],"646":[2620,2000],"647":[2700,2000],"648":[2680,2000],"649":[5200,4000],"650":[13860,10500],"651":[8512,6400],"652":[8308,6200],"653":[8370,6200],"654":[8060,6200],"655":[7392,5600],"656":[7336,5600],"657":[9504,7200],"658":[10260,7600],"659":[9709,7300],"660":[9648,7200],"661":[8180,6150],"662":[37597,28700],"663":[39732,30100],"664":[43065,31900],"665":[10586,7900],"666":[10665,7900],"670":[10452,7800]};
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
aplicarAnteriores(data,paresHistoricos);
function completarPaises(data) {
  const catalogo = new Map(data.products.map(p => [p.id, p]));
  const paises = new Set(['Italia','Francia','Perú','Portugal','Argentina','USA']);
  const secciones = new Map();
  for (const grupo of Object.values(data.categories)) {
    if (!paises.has(grupo.name)) continue;
    for (const id of grupo.items) {
      if (!secciones.has(id)) secciones.set(id, new Set());
      secciones.get(id).add(grupo.name);
    }
  }
  for (const p of data.products) {
    const opciones = secciones.get(p.id);
    if (opciones?.size !== 1) continue;
    const pais = [...opciones][0];
    const ficha = p.features;
    // Dos errores del catálogo de origen confirmados por la bodega y por la región.
    const alain = p.id === 20 && ficha.Bodega === 'Alain Gras' && ficha.Región === 'Borgoña' && pais === 'Francia' && ficha.País === 'Italia';
    const talo = p.id === 557 && ficha.Bodega === 'San Marzano' && ficha.Región === 'Puglia' && pais === 'Italia' && ficha.País === 'Perú';
    if (!ficha.País || alain || talo) ficha.País = pais;
  }
  // Por pack, etiqueta en el contenido y referencias que acreditan el origen del vino.
  // El país de una pasta, de la caja o de un regalo no se propaga a la bebida.
  const packs = {
    291:['Colli Euganei',[165]],
    295:['Domodo Montepulciano',[77]], 296:['Domodo Montepulciano',[77]],
    297:['Naif',[267]], 298:['Chianti',[277]],
    299:['Hormiga Negra Malbec',['Argentina']], 300:['Naif',[267]], 301:['Naif',[267]],
    302:['Il Pumo',[68]], 303:['Domodo',[105,77,79]], 304:['Il Pumo',[68,69]],
    305:['Vitese Cabernet',[139]], 306:['Ligabue',[260]], 307:['Vitese Zibibbo',[145]],
    308:['Gaucho Club Malbec',['Argentina']], 309:['Colli Euganei Merlot',[163]],
    310:['Granatey',[134]], 311:['Fortana',[262]], 312:['Domodo Zinfandel',[79]],
    313:['Il Pumo',[68]],
    // Fotografía 1002, etiqueta Gualtieri Fogarina Demi-Sec.
    314:['frizzante semiseco',[263]],
    315:['Il Pumo',[68,69]], 316:['Naca',[72,277,163]], 317:['Cuvelier',[508,231,232]],
    318:['Fortana',[262,267]], 320:['Barollo',[108,'Italia']], 321:['Granatey',[141,146]],
    322:['Rosato',[149,148]], 323:['Barollo',[130,132]],
    372:['Drappier',[130,125]], 373:['Morgon',[22,36,230]],
    582:['Lambrusco',[267]], 583:['Astoria',[408]], 584:['Astoria',[411]],
    585:['Fashion Victim',[665]], 586:['Fortana',[262]], 587:['Granatey',[134]],
    588:['Naif',[267]], 594:['Vitese',[140]], 595:['Astoria',[408]], 596:['Cuvelier',[109]]
  };
  for(const [id,[etiqueta,refs]] of Object.entries(packs)) {
    const p = catalogo.get(Number(id));
    if (!p || p.features.País) continue;
    const contenido = (p.short+' '+p.long).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').toLowerCase();
    if(!contenido.includes(etiqueta.toLowerCase())) continue;
    const origenes = refs.map(ref => typeof ref === 'string' ? ref : catalogo.get(ref)?.features.País);
    if (origenes.every(o => paises.has(o))) p.features.País = [...new Set(origenes)].join(' / ');
  }
  return data;
}
completarPaises(data);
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

// Integración del panel. El escaparate y SIRA parten del mismo catálogo.
for(const f of ['admin.html','admin-vn.js','admin-vn.css','catalogo-vivo.js'])output(f,read(f));
output('catalogo-base.json',safe(data));
const overlay='<script src="/catalogo-vivo.js"></script>';
const um=read('viniteca-tienda.html').replace('<!--META-->',()=>tracking).replace('<!--CATALOGO-->',()=>safe({...data,whatsapp:number})).replace('<script src="/viniteca.js"></script>',overlay+'<script src="/viniteca.js"></script>');
output('index.html',um.replace('/imagenes/0fe0f018c5d1e654.PNG','/assets/portada-v11.jpg'));
assistant=assistant.replace('<script src="catalogo-data.js"></script>',()=>'<script id="datos" type="application/json">'+safe(data)+'</script>'+overlay)
 .replace(/<script>\s*var WA=/,'<script>window.vnAsesoria=true;VN.live().then(function(){var WA=')
 .replace(/<\/script>\s*<script src="https:\/\/platform\.chatlevel/, '});</script><script src="https://platform.chatlevel')
 .replace('if(!cart.length)return;\\n      metaTrack("InitiateCheckout"','if(!cart.length)return;\\n      if(cart.some(function(x){return x.product.own})){sendCartWhatsApp();return}\\n      metaTrack("InitiateCheckout"')
 .replace('var needsChoice=cart.find','if(cart.some(function(x){return x.product.own})){sendCartWhatsApp();return}var needsChoice=cart.find')
 .replace('qty:1});','qty:p.min||1});')
 .replace('if(item.qty<=0)','if(item.qty<(item.product.min||1))')
 .replace('id="cartPrestashop" type="button">Comprar online</button>', 'id="cartPrestashop" type="button" '+ "'+(cart.some(function(x){return x.product.own})?'hidden':'')+'" +'>Comprar online</button>');
assert(assistant.includes('window.vnAsesoria=true;')&&assistant.includes('});</script><script src="https://platform.chatlevel'));
assistant=assistant.replace('</head>',()=>'<style>'+ "/* El precio anterior y el ahorro forman una unidad. El precio de venta es el único que se cobra. */\n.vn-prices,.sum .vn-prices,#found .vn-prices{\n display:inline-flex;max-width:100%;min-width:0;flex:0 1 auto;flex-direction:column;gap:5px;\n vertical-align:middle;align-items:flex-start;line-height:1.18;letter-spacing:0;text-transform:none;\n text-align:left;margin:0;font-family:inherit;font-variant-numeric:tabular-nums;\n}\n.vn-prices .vn-before,.sum .vn-before,#found .vn-before{\n display:flex;flex:0 1 auto;max-width:100%;align-items:center;gap:5px 8px;flex-wrap:wrap;margin:0;\n font-size:13px;letter-spacing:0;color:#696564;line-height:1.25\n}\n.vn-prices .vn-before del{font:inherit;font-weight:500;color:#706965;text-decoration:line-through;text-decoration-thickness:1.3px;margin:0;white-space:nowrap}\n.vn-prices mark,.vn-cart-save{display:inline-block;white-space:nowrap;color:#432e0e;background:#ffe886;border-radius:999px;padding:4px 9px;line-height:1.15;font-weight:700;font-size:12px}\n.vn-prices .price,.sum .vn-prices .price,.legend .vn-prices .price,#found .vn-prices .price{\n display:block;font-size:21px;font-weight:800;line-height:1.12;white-space:nowrap;letter-spacing:-.35px;margin:0;color:#be2338;\n}\n.vn-prices .price:only-child{color:var(--wine,#671d36)}\n.legend .vn-prices,.legend .vn-before{align-items:center;justify-content:center}\n.card.desc .vn-prices,.grid1 .vn-prices,.card.desc .vn-before,.grid1 .vn-before{justify-content:flex-start;align-items:flex-start}\n.card.desc .vn-before,.grid1 .vn-before{align-items:center}\n.sum .vn-prices{gap:8px}\n.sum .vn-prices .price{font-size:clamp(28px,3vw,34px);letter-spacing:-.8px}\n.sum .vn-before{font-size:16px;gap:8px 11px}\n.sum .vn-before mark{font-size:14px;padding:5px 10px}\n.info .sum{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px 10px}\n.info .sum>.vn-tax{font-size:11px;margin:0 0 3px;color:#686161;white-space:nowrap}\n#found .vn-prices{align-items:flex-end;flex-shrink:0}\n#found .vn-before{justify-content:flex-end;font-size:12px;gap:4px}\n#found .vn-before mark,.cart .vn-before mark{font-size:11px}\n#found .vn-prices .price,.cart .vn-prices .price{font-size:16px}\n.mobileBuy>b{color:#be2338;font-variant-numeric:tabular-nums}\n.vn-saving-total{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:14px;margin-bottom:16px}\n.vn-saving-total .vn-cart-save{font-size:14px}\n#grid .vn-prices,#sheetContent .vn-prices{margin:3px 0 12px}\n#grid .vn-before,#sheetContent .vn-before{gap:5px 7px}\n#sheetContent .vn-prices .price{font-size:28px}\n#miniPreview .vn-prices{margin:6px 0}\n@media(max-width:720px){\n .legend .vn-prices .price,#grid .vn-prices .price{font-size:19px}\n .legend .vn-before,#grid .vn-before{font-size:12.5px;gap:4px 6px}\n .legend .vn-before mark,#grid .vn-before mark{font-size:11px;padding:4px 7px}\n #found .vn-before{flex-direction:column;align-items:flex-end}\n #found a{gap:8px}\n .info .sum .vn-prices .price{font-size:28px}\n .sum .vn-before{font-size:15px}\n .sum .vn-prices mark{font-size:13px}\n .cart .vn-before{font-size:12px}\n .cart .vn-prices mark{white-space:normal}\n}\n@media(max-width:415px){\n .legend .vn-before,#grid .vn-before{flex-direction:column}\n .desc .legend .vn-before,.grid1 .legend .vn-before,#grid .vn-before{align-items:flex-start}\n}\n@media(max-width:355px){\n .legend .vn-before mark,#grid .vn-before mark{white-space:normal}\n}\n.products:not(.grid1) .card .legend,.track .card:not(.desc) .legend{margin-top:auto}\n#grid .card .body h3{flex:1}\n@media(max-width:720px){\n .sira{padding:3px;gap:0;right:7px;bottom:10px;font-size:0}\n .sira img{width:31px;height:31px}\n}\n\n/* Un único trazo alrededor de cada tarjeta. La foto y los controles quedan por encima del fondo. */\n.vn-pais-it{--vn-trazo:linear-gradient(90deg,#009246 0 33.333%,#edeae3 33.333% 66.667%,#ce2b37 66.667%)}\n.vn-pais-fr{--vn-trazo:linear-gradient(90deg,#002b71 0 33.333%,#edeae3 33.333% 66.667%,#ed2939 66.667%)}\n.vn-pais-pe{--vn-trazo:linear-gradient(90deg,#d91023 0 33.333%,#edeae3 33.333% 66.667%,#d91023 66.667%)}\n.vn-pais-ar{--vn-trazo:linear-gradient(180deg,#69a9e5 0 33.333%,#e3e7ec 33.333% 66.667%,#69a9e5 66.667%)}\n.vn-pais-pt{--vn-trazo:linear-gradient(90deg,#00613b 0 40%,#d9202f 40%)}\n.vn-pais-us{--vn-trazo:linear-gradient(125deg,#344578 0 30%,transparent 30%),repeating-linear-gradient(180deg,#b22234 0 7.6923%,#edeae3 7.6923% 15.3846%)}\n.vn-varios{--vn-trazo:linear-gradient(90deg,#aa8758,#d9bc82,#aa8758)}\n.vn-pais-it-fr{--vn-trazo:linear-gradient(90deg,#009246 0 16.666%,#edeae3 16.666% 33.333%,#ce2b37 33.333% 50%,#002b71 50% 66.666%,#edeae3 66.666% 83.333%,#ed2939 83.333%)}\n.vn-pais-it-fr-ar{--vn-trazo:linear-gradient(90deg,#009246 0 11.11%,#edeae3 11.11% 22.22%,#ce2b37 22.22% 33.33%,#002b71 33.33% 44.44%,#edeae3 44.44% 55.55%,#ed2939 55.55% 66.66%,#69a9e5 66.66% 77.77%,#edeae3 77.77% 88.88%,#69a9e5 88.88%)}\n.card.vn-frame,.mainPic.vn-frame,.sheet-media.vn-frame,#miniPreview.vn-frame{\n  position:relative;border:2px solid transparent;\n  background:linear-gradient(#fff,#fff) padding-box,var(--vn-trazo) border-box;\n}\n.vn-frame.vn-pais-us{\n  background:linear-gradient(#fff,#fff) padding-box,linear-gradient(125deg,#344578 0 30%,transparent 30%) border-box,repeating-linear-gradient(180deg,#b22234 0 7.6923%,#f0eee8 7.6923% 15.3846%) border-box;\n}\n.vn-origin{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font:500 11.5px/1.2 Roboto,Arial,sans-serif;letter-spacing:.18px;text-transform:none;color:#453d39;pointer-events:none}\n.vn-origin .vn-flag+.vn-flag{margin-left:-3px}\n.vn-flag{display:inline-block;position:relative;flex:none;width:21px;height:14px;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px #2117121c;vertical-align:middle}\n.vn-flag-it{background:linear-gradient(90deg,#009246 0 33.333%,#fff 33.333% 66.666%,#ce2b37 66.666%)}\n.vn-flag-fr{background:linear-gradient(90deg,#002b71 0 33.333%,#fff 33.333% 66.666%,#ed2939 66.666%)}\n.vn-flag-pe{background:linear-gradient(90deg,#d91023 0 33.333%,#fff 33.333% 66.666%,#d91023 66.666%)}\n.vn-flag-ar{background:radial-gradient(circle at 50% 50%,#eeaa19 0 11%,transparent 14%),linear-gradient(#74acdf 0 33.333%,#fff 33.333% 66.666%,#74acdf 66.666%)}\n.vn-flag-pt{background:linear-gradient(90deg,#006600 0 40%,#e71622 40%)}\n.vn-flag-pt::before{content:\"\";position:absolute;left:40%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#215095 0 12%,#fff 14% 34%,#ae1027 37% 54%,#ffcf27 56%)}\n.vn-flag-us{background:repeating-linear-gradient(#b22234 0 7.6923%,white 7.6923% 15.3846%)}\n.vn-flag-us::before{content:\"\";position:absolute;inset:0 58% 46% 0;background:radial-gradient(circle,white 0 .38px,transparent .56px) 0 0/2px 2px,#344578}\n/* En una misma fila, mantener el país arriba y el precio al pie, aunque varíe el título. */\n:is(.products:not(.grid1),.track) .card:not(.desc) .legend{\n  display:flex;flex-direction:column;flex:1 0 auto;margin-top:0;container-type:inline-size;\n}\n:is(.products:not(.grid1),.track) .card:not(.desc) .pname+div{margin-top:auto}\n@container (max-width:210px){.legend .vn-before{flex-direction:column}}\n.card .legend .vn-origin{display:flex;justify-content:center;min-height:14px;color:#725c49;font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;margin:0 0 8px}\n.grid1 .card .legend .vn-origin,.card.desc .legend .vn-origin{justify-content:flex-start}\n.mainPic>.vn-origin,.sheet-media>.vn-origin{position:absolute;top:12px;left:13px;z-index:1}\n.products:not(.four){gap:16px}\n.trackWrap>.track{--vn-gap:16px;gap:var(--vn-gap);grid-auto-columns:calc((100% + var(--vn-gap)) / var(--cols) - var(--vn-gap))}\n.mainPic.vn-frame{overflow:hidden;padding:30px 4px 4px;border-radius:11px}\n.mainPic.vn-frame .vn-origin{top:14px;left:16px;font-size:13px}\n.mainPic .vn-flag{width:24px;height:16px}\n#grid .card.vn-impresa .status{left:auto;right:10px;top:8px}\n.mainPic.vn-impresa>.vn-origin,.sheet-media.vn-impresa>.vn-origin{clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n.mainPic.vn-impresa{padding:4px}\n.sheet-media.vn-impresa{padding-top:0}\n#grid .card .vn-origin{margin-bottom:10px}\n#grid .card.vn-frame .media{border-radius:calc(1em + 5px) calc(1em + 5px) 0 0}\n.sheet-media.vn-frame{padding-top:24px}\n#miniPreview.vn-frame{padding:12px;border-radius:10px}\n#miniPreview .vn-origin{display:flex;margin-bottom:8px}\n@media(max-width:720px){\n  .products:not(.four){gap:10px}\n  .trackWrap>.track{--vn-gap:10px}\n  .sheet-media>.vn-origin{top:10px;left:10px}\n  .card .legend .vn-origin{font-size:10px;letter-spacing:1px;margin-bottom:6px}\n  .vn-origin{font-size:11px;gap:5px}\n  .vn-origin .vn-flag{width:18px;height:12px}\n  .card.vn-frame .photo{padding-left:6px;padding-right:6px}\n  .card.vn-frame .acts{gap:4px}\n}\n@media(max-width:355px){\n  .products:not(.four){gap:7px}\n  .trackWrap>.track{--vn-gap:7px}\n  .vn-origin{font-size:10.5px}\n  .card.vn-frame .acts button{width:33px;height:34px}\n  .vn-varios .vn-origin .vn-flag{width:16px;height:11px}\n}\n@media(forced-colors:active){.vn-frame{border-color:CanvasText!important}.vn-flag{forced-color-adjust:none}}\n" +'</style></head>')
 .replace(`<div class="price">'+esc(money(p.price))+'</div>`,()=>"'"+' + VN.prices(p.baseCents,p.unitCents) + '+"'")
 .replace('fact("Precio",money(p.price))+','')
 .replace('<div class="facts">',()=>"'"+' + VN.prices(p.baseCents,p.unitCents) + '+"'"+'<div class="facts">');
function personalizarAsesoria(html,interfaz){
  const cambios=[
    ['function flagFor(country){', interfaz+'function flagFor(country){'],
    ['return map[country]||"🌍";','return VNO.origen(country).banderas||map[country]||"🌍";'],
    ['var countries=uniques("country");','var countries=Array.from(new Set(uniques("country").flatMap(VNO.paisesDe))).sort((a,b)=>a.localeCompare(b,"es"));'],
    ['!state.country||p.country===state.country','!state.country||VNO.paisesDe(p.country).includes(state.country)'],
    ['var line1=joined(p.winery,p.country),','var insignia=VNO.origen(p.country,p.image),line1=joined(p.winery,insignia.sello?"":p.country),'],
    ['<article class="card"><div class="media">', `<article class="card'+insignia.clase+'"><div class="media">`],
    ['<div class="body"><div class="meta">', `<div class="body">'+insignia.sello+'<div class="meta">`],
    ['<div class="sheet-media">', `<div class="sheet-media'+VNO.origen(p.country,p.image).clase+'">'+VNO.origen(p.country,p.image).sello+'`]
  ];
  for(const [desde,hasta] of cambios){
    if(!html.includes(desde))throw Error('Actualizar la plantilla de asesoría: '+desde);
    html=html.replace(desde,()=>hasta);
  }
  return html;
}
assistant=personalizarAsesoria(assistant,"const VNO=(function crearDistintivo(){\n  const paises = {\n    it:'Italia', fr:'Francia', pe:'Perú', ar:'Argentina', pt:'Portugal', us:'Estados Unidos'\n  };\n  const alias = {usa:'us', eeuu:'us', estadosunidosdeamerica:'us', unitedstates:'us', italy:'it', france:'fr'};\n  const clave = s => s.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');\n  const indices = new Map(Object.entries(alias));\n  for(const [k,pais] of Object.entries(paises)){\n    indices.set(k,k);\n    indices.set(clave(pais),k);\n  }\n  const paisesDe = valor => [...new Set(String(valor||'').split(/\\s*(?:\\/|,|;|\\||\\+|·)\\s*/).map(v=>v.trim()).filter(Boolean))];\n  // Fotos originales con bandera impresa. Una foto nueva recibe su propia insignia.\n  const impresas={\n    it:new Set([25,37,38,39,71,72,73,75,76,77,79,80,81,83,84,85,92,93,105,106,109,111,112,115,132,133,134,136,137,138,139,140,141,142,143,144,145,146,148,149,150,151,152,153,155,167,168,169,170,171,173,174,238,303,305,307,316,317,319,323,349,351,353,356,357,358,360,361,624,626,628,630,632,633,635,637,639,641,643,645,647,649,659,661,663,683,697,703,705,707,709,711,713,715,719,721,723,727,731,734,737,741,751,755,757,759,763,802,805,824,825,827,829,831,834,843,845,849,853,855,859,861,863,865,875,887,889,892,910,912,916,920,922,964,973,974,975,976,977,978,979,980,982,983,984,985,1041,1046,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1073,1075,1077,1080,1081,1083,1090,1094,1102,1103,1106,1107,1108,1109,1130,1132,1135]),\n    fr:new Set([24,40,41,58,59,68,69,87,90,95,119,129,271,290,620,781,785,787,789,791,793,965,966,967,968,969,970,972,1092,1126,1127,1128]),\n    ar:new Set([44,45,104,113,252,276,277,284,287,549,553,559,561,563,564,566,568,570,572,820,1131]),\n    pe:new Set([47,48,116,126,161,162,163,164,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125]),\n    pt:new Set([31,123]),\n    us:new Set([89,97,100,101,102,255,1089])\n  };\n  function origen(valor,foto){\n    const codigos = [...new Set(paisesDe(valor).map(pais=>indices.get(clave(pais))))];\n    // No mostrar una bandera única para un pack cuyo segundo origen se desconoce.\n    if(!codigos.length || codigos.includes(undefined))return {clase:'',sello:'',nombre:''};\n    const nombres=codigos.map(c=>paises[c]);\n    const nombre=nombres.join(' · ');\n    const referencia=/^\\/?(?:mini|fotos)\\/(\\d+)(?:-home_default)?\\.(?:png|jpg|webp)$/i.exec(foto||'');\n    const impresa=codigos.length===1 && !!referencia && impresas[codigos[0]].has(Number(referencia[1]));\n    const banderas=impresa?'':codigos.map(c=>'<i class=\"vn-flag vn-flag-'+c+'\" aria-hidden=\"true\"></i>').join('');\n    const texto=codigos.length>1?codigos.length+' países':codigos[0]==='us'?'EE. UU.':nombre;\n    const clase=' vn-frame vn-pais-'+codigos.join('-')+(codigos.length>1?' vn-varios':impresa?' vn-impresa':'');\n    const sello='<span class=\"vn-origin\" role=\"img\" aria-label=\"Origen: '+nombre+'\" title=\"'+nombre+'\">'+banderas+'<span>'+texto+'</span></span>';\n    return {clase,sello,nombre,banderas,impresa};\n  }\n  return {origen,paisesDe};\n})();\n");
output('asesoria.html',assistant);

console.log('La Viniteca · '+products.length+' productos · '+Object.keys(media.files).length+' archivos visuales comprobados.');

