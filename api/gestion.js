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
// Operaciones de la tienda. Precios internos en céntimos de sol.
import {randomBytes,createHash,scrypt as derive,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
const scrypt=promisify(derive);
export const hash=s=>createHash('sha256').update(s).digest('hex');
const token=()=>randomBytes(32).toString('base64url');
export function ensure(ok,message='Datos no válidos.',status=400){if(!ok)throw Object.assign(new Error(message),{status})}
const num=(v,lo=0,hi=1e6)=>{ensure(Number.isSafeInteger(v)&&v>=lo&&v<=hi,'Revisa las cantidades.');return v};
const str=(s,max=180,required=false)=>{ensure(typeof s==='string'&&s.trim().length<=max&&(!required||s.trim()),'Falta un campo obligatorio o el texto es demasiado largo.');return s.trim()};
const one=(v,...vals)=>{ensure(vals.includes(v));return v},bool=x=>one(x,true,false);
const email=s=>{let t=str(s,180,true).toLowerCase();ensure(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t),'El correo no es válido.');return t};
const now=()=>new Date().toISOString(),day=()=>new Date(Date.now()-18000000).toISOString().slice(0,10);
const event=(d,u,action)=>{d.history.unshift({at:now(),who:u.email,action});d.history=d.history.slice(0,500);d.revision++};
const lookup=(arr,id)=>{let x=arr.find(y=>y.id===id);ensure(x,'El registro ya no está disponible.',404);return x};
async function password(s,salt=token()){
 ensure(typeof s==='string'&&s.length>=12&&s.length<=72,'La contraseña debe tener entre 12 y 72 caracteres.');
 const key=await scrypt(s,salt,64,{N:32768,r:8,p:3,maxmem:67108864});
 return {salt,digest:key.toString('hex')}
}
async function verify(s,u){
 const safe=typeof s==='string'&&s.length>=12&&s.length<=72?s:'credencial-no-válida';
 const actual=await password(safe,u?.salt||'comparison-only');
 return safe===s&&!!u?.digest&&timingSafeEqual(Buffer.from(actual.digest),Buffer.from(u.digest))
}
export function initial(first,codeHash){
 return {revision:1,items:{},offers:[],look:{slides:{}},history:[],clients:[],orders:[],users:[{email:email(first),id:1,role:'admin',invite:codeHash,until:Date.now()+7*864e5,disabled:false}],sessions:[],limits:{},uploads:[],counter:100000}
}
export function visible(d){
 return {ok:true,revision:d.revision,look:d.look,offers:d.offers.filter(r=>r.enabled&&(!r.from||r.from<=day())&&(!r.to||r.to>=day())),items:Object.fromEntries(Object.entries(d.items).map(([k,v])=>[k,v.hidden?{hidden:true}:v]))}
}
function screen(d,u){
 const brief=({id,role,email,disabled,invite})=>({id,role,email,disabled,pending:!!invite});
 const result={ok:true,revision:d.revision,items:d.items,look:d.look,offers:d.offers,me:brief(u)};
 if(u.role!=='catalogo'){result.clients=d.clients;result.orders=d.orders}
 if(u.role==='admin'){result.users=d.users.map(brief);result.history=d.history}
 return result
}
function current(d,sid){
 const s=d.sessions.find(s=>s.hash===hash(sid||'')&&s.until>Date.now());
 return s&&d.users.find(u=>!u.disabled&&u.id===s.uid&&u.digest)
}
const cleanDate=s=>{if(s==='')return '';ensure(typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s,'Fecha incorrecta.');return s};
const inDate=r=>r.enabled&&(!r.from||r.from<=day())&&(!r.to||r.to>=day());
function amount(p,d){
 let best=p.price;
 for(const r of d.offers)if(r.kind==='sale'&&inDate(r)&&(!r.product||r.product===p.id)&&(!r.target||r.target===p.category||p.groups.includes(r.target)))best=Math.min(best,Math.max(1,Math.round(p.base*(100-r.percent)/100)));
 return best
}
function mutate(base,d,u,op,v){
 const edit=u.role==='admin'||u.role==='catalogo',sales=u.role==='admin'||u.role==='ventas';
 const denied=()=>ensure(false,'Tu rol no permite esta operación.',403);
 if(['producto','ocultar','stock','promo','slide','look'].includes(op)){if(!edit)denied()}
 else if(['pedido','cliente'].includes(op)){if(!sales)denied()}
 else if(op!=='usuario'||u.role!=='admin')denied();
 let action='',invitation;
 function product(id){
  num(id,1,1e9);const original=base.products.find(p=>p.id===id),patch=d.items[id];
  ensure(original||patch?.name,'No se encontró el producto.');
  const p={groups:[],...original,...patch,id};
  if(patch?.extra){const g=new Set(patch.extra);let x=p.category;while(x>1&&base.categories[x]&&!g.has(x)){g.add(x);x=base.categories[x].parent}p.groups=[...g]}
  return p;
 }
 const update=(id,o)=>d.items[id]={...d.items[id],...o};
 const isUpload=x=>typeof x==='string'&&d.uploads.includes(x);
 switch(op){
 case 'producto':{
  const current=v.id?product(v.id):null,id=current?.id||++d.counter;
  const p={name:str(v.name,190,true),ref:str(v.ref,75),brand:str(v.brand,90),base:num(v.base,1,1e8),price:num(v.price,1,1e8),stock:num(v.stock),min:num(v.min,1,99999),threshold:num(v.threshold,0,99999),category:num(v.category,1),hidden:bool(v.hidden),available:bool(v.available),featured:bool(v.featured),bundle:str(v.bundle,240)};
  ensure(p.price<=p.base,'La oferta supera el precio regular.');
  ensure(base.categories[p.category]||p.category===current?.category,'Categoría inválida.');
  ensure(Array.isArray(v.pics)&&v.pics.length>=1&&v.pics.length<=8&&v.pics.every(x=>isUpload(x)||current?.pics.includes(x)),'Elige al menos una imagen válida.');
  p.pics=v.pics.slice();if(!current)p.added=day();
  if(!current||p.category!==current.category)p.extra=[];
  p.features={};for(const f of ['País','Región','Bodega','Cepa','Color','Añada','Alcohol','Tamaño'])if(v.features&&Object.hasOwn(v.features,f))p.features[f]=str(v.features[f],180);
  if(v.shortText!==undefined)p.shortText=str(v.shortText,5000);
  if(v.longText!==undefined)p.longText=str(v.longText,12000);
  if(p.ref&&p.ref!==current?.ref)ensure(![...new Set([...base.products.map(p=>p.id),...Object.keys(d.items).map(Number)])].some(k=>k!==id&&product(k).ref?.toLowerCase()===p.ref.toLowerCase()),'Ya existe esa referencia.');
  update(id,p);action=(current?'Edición':'Alta')+' · #'+id+' '+p.name+' · '+p.stock+' uds. · S/ '+(p.price/100).toFixed(2);break}
 case 'stock':{const p=product(v.id);update(p.id,{min:num(v.min,1,99999),stock:num(v.stock),threshold:num(v.threshold,0,99999)});action='Existencias #'+p.id+' · '+p.stock+' → '+v.stock+' · '+str(v.reason,150);break}
 case 'ocultar':{const p=product(v.id);update(p.id,{hidden:bool(v.hidden)});action=(v.hidden?'Oculto':'Republicado')+' · '+p.name;break}
 case 'promo':{
  const r={kind:one(v.kind,'sale','coupon'),code:str(v.code,24).toUpperCase(),name:str(v.name,90,true),target:num(v.target),product:num(v.product,0,1e9),percent:num(v.percent,1,90),from:cleanDate(v.from),to:cleanDate(v.to),enabled:bool(v.enabled)};
  if(r.kind==='coupon'){ensure(/^[A-Z0-9_-]{3,24}$/.test(r.code)&&!r.target&&!r.product,'Código no válido.');ensure(!d.offers.some(x=>x.code===r.code&&x.id!==v.id),'Este código ya existe.')}
  if(r.product)product(r.product);if(r.target)ensure(base.categories[r.target]);
  ensure(!r.from||!r.to||r.to>=r.from,'Revisa las fechas de la campaña.');
  if(v.id)Object.assign(lookup(d.offers,v.id),r);else d.offers.unshift({id:++d.counter,...r});action='Campaña · '+r.name;break}
 case 'look':{
  ensure(/^#[a-fA-F0-9]{6}$/.test(v.color)&&Array.isArray(v.hide));
  Object.assign(d.look,{color:v.color,font:one(v.font,'original','editorial','limpia','clasica'),motion:one(v.motion,'auto','off'),hide:v.hide.map(x=>one(x,'trust','quotes','occasion','mosaic','discounts','faq'))});action='Apariencia de tienda';break}
 case 'slide':{
  const i=num(v.i,0,base.slides.length-1),pic=str(v.pic,200,true);
  ensure(pic===base.slides[i].pic||isUpload(pic),'Foto de portada no válida.');
  ensure([...base.products,...base.slides,...Object.values(base.categories)].some(x=>x.url===v.url)||(/^\/seleccion\/(\d+)-viniteca\.html$/.test(v.url)&&d.items[+v.url.split('/')[2].split('-')[0]]?.name),'Destino inválido.');
  d.look.slides[i]={pic,name:str(v.name,100,true),button:str(v.button,48,true),desc:str(v.desc,240),url:str(v.url,260,true)};action='Portada · imagen '+(i+1);break}
 case 'cliente':{
  const c={name:str(v.name,120,true),phone:str(v.phone,25,true),email:v.email?email(v.email):'',address:str(v.address,280),note:str(v.note,750)};
  ensure(/^[+\d\s().-]{6,25}$/.test(c.phone),'Revisa el teléfono.');
  if(v.id)Object.assign(lookup(d.clients,v.id),c);else d.clients.unshift({id:++d.counter,created:now(),...c});action='Registro de cliente #'+(v.id||d.counter);break}
 case 'pedido':{
  const status=one(v.status,'pendiente','confirmado','despachado','entregado','cancelado'),payment=one(v.payment,'pendiente','pagado','reembolsado');
  let o;
  if(v.id)o=lookup(d.orders,v.id);
  else{
   lookup(d.clients,v.client);ensure(Array.isArray(v.lines)&&v.lines.length>0&&v.lines.length<=120,'Faltan los artículos del pedido.');
   const seen=new Set();
   const lines=v.lines.map(l=>{const p=product(l.id);ensure(!seen.has(p.id)&&!p.hidden&&p.available,'Producto no disponible.');seen.add(p.id);const price=amount(p,d);
   ensure(l.price===price,'El precio cambió. Actualiza los datos.',409);return {id:p.id,name:p.name,price,qty:num(l.qty,p.min,p.stock)}});
   o={id:++d.counter,lines,client:v.client,channel:one(v.channel,'web','whatsapp','tienda','otro'),total:lines.reduce((s,l)=>s+l.price*l.qty,0),created:now(),reserved:false};d.orders.unshift(o);
  }
  const take=['confirmado','despachado','entregado'].includes(status);
  if(take!==o.reserved)for(const l of o.lines){
   const p=product(l.id);if(take)ensure(!p.hidden&&p.available&&l.qty>=p.min&&p.stock>=l.qty,'Stock insuficiente para '+p.name);
   update(p.id,{stock:p.stock+(take?-l.qty:l.qty)});
  }
  Object.assign(o,{status,payment,reserved:take,tracking:str(v.tracking,110),note:str(v.note,700),changed:now()});action='Pedido #'+o.id+' · '+status+' · '+payment;break}
 case 'usuario':{
  let account;const addr=email(v.email);
  if(v.id){account=lookup(d.users,v.id);ensure(account.id!==u.id&&account.email===addr,'No es posible modificar tu propio rol.')}
  else{ensure(!d.users.some(x=>x.email===addr),'Este correo ya existe.');account={id:++d.counter,email:addr};d.users.push(account)}
  account.role=one(v.role,'admin','catalogo','ventas');account.disabled=bool(v.disabled);
  d.sessions=d.sessions.filter(s=>s.uid!==account.id);
  if(account.disabled){delete account.invite;delete account.until}
  else if(v.reset||!account.digest){invitation=token();account.invite=hash(invitation);account.until=Date.now()+86400000;delete account.digest;delete account.salt}
  action='Acceso de usuario #'+account.id+' · '+(account.disabled?'desactivado':account.role);break}
 }
 event(d,u,action);return invitation
}
export async function processPanel({seed,data:d,op,body:b={},sid='',ip='',photo}){
 const me=current(d,sid);
 if(op==='catalogo')return {result:visible(d)};
 if(op==='sesion')return {result:{ok:true,auth:!!me}};
 if(op==='estado'){ensure(me,'Inicia sesión para continuar.',401);return {result:screen(d,me)}}
 if(op==='salir'){d.sessions=d.sessions.filter(s=>s.hash!==hash(sid));return {commit:!!me,result:{ok:true},cookie:''}}
 if(op==='entrar'||op==='activar'){
  const key=hash(ip),start=Date.now();
  d.limits=Object.fromEntries(Object.entries(d.limits).filter(([,v])=>v.end>start).slice(-1000));
  const lim=d.limits[key]??={tries:0,end:start+600000};
  ensure(lim.tries<10,'Espera unos minutos antes de volver a intentarlo.',429);
  const addr=email(b.email),x=d.users.find(y=>y.email===addr&&!y.disabled);
  if(op==='activar'?!(x&&x.invite===hash(String(b.code))&&x.until>start):!await verify(b.pass,x)){
   lim.tries++;return {commit:true,status:401,result:{ok:false,error:op==='activar'?'El correo o enlace no es válido o ya se utilizó.':'Revisa el correo y la contraseña.'}}
  }
  if(op==='activar'){Object.assign(x,await password(b.pass));delete x.invite;delete x.until;event(d,x,'Activación de cuenta')}
  delete d.limits[key];const cookie=token();d.sessions=d.sessions.filter(s=>s.until>start&&s.hash!==hash(sid)).slice(-149);
  d.sessions.push({uid:x.id,hash:hash(cookie),until:start+8*3600000});return {commit:true,cookie,result:{ok:true}}
 }
 ensure(me,'Inicia sesión para continuar.',401);
 if(op==='foto'){
  ensure(me.role!=='ventas','Sin permisos para subir fotos.',403);
  const path=await photo(b.data);if(!d.uploads.includes(path))d.uploads.push(path);
  return {commit:true,result:{ok:true,path}}
 }
 ensure(op==='guardar'&&b.value,'Operación incorrecta.',404);ensure(b.revision===d.revision,'Hay cambios de otro usuario. Actualiza los datos antes de guardar.',409);
 let invitation;
 if(b.op==='clave'){ensure(await verify(b.value.current,me),'La contraseña actual es incorrecta.');Object.assign(me,await password(b.value.pass));d.sessions=d.sessions.filter(x=>x.uid!==me.id||x.hash===hash(sid));event(d,me,'Cambio de contraseña')}
 else invitation=mutate(seed,d,me,b.op,b.value);
 return {commit:true,result:{...screen(d,me),invitation}}
}


const imported=/^foto\/[a-f0-9]{64}\.(?:jpg|webp|png)$/;
export function imageData(data){
 ensure(typeof data==='string'&&data.length<2850000,'Archivo de imagen demasiado pesado.');
 const bytes=Buffer.from(data,'base64');ensure(bytes.length>20&&bytes.length<=2097152,'Máximo 2 MB.');
 const raw=bytes.subarray(0,12).toString('hex');
 const ext=raw.startsWith('89504e470d0a1a0a')?'png':raw.startsWith('ffd8ff')?'jpg':(raw.startsWith('52494646')&&raw.endsWith('57454250'))?'webp':'';
 ensure(ext,'Selecciona una foto PNG, JPG o WebP.');
 return {path:'foto/'+hash(bytes)+'.'+ext,bytes};
}
const mime={jpg:'image/jpeg',png:'image/png',webp:'image/webp'};
export function handler({seed,store,origin,local=false}){
 const cookieName=local?'vn_local':'__Host-vn_panel';
 return async (req,res,op)=>{
  const json=(n,value)=>{res.statusCode=n;res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify(value))};
  res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','no-referrer');
  try{
   ensure(req.headers.host===new URL(origin).host,'Dominio no autorizado.',403);
   if(imported.test(op)&&req.method==='GET'){
    const file=await store.image(op);ensure(file,'Imagen no encontrada.',404);
    res.setHeader('Content-Type',mime[op.split('.').pop()]);res.setHeader('Cache-Control','public, max-age=86400, immutable');return res.end(file)
   }
   const write=['activar','entrar','salir','foto','guardar'].includes(op);
   ensure(write||['sesion','estado','catalogo'].includes(op),'Operación inexistente.',404);
   ensure(req.method===(write?'POST':'GET'),'Método no válido.',405);
   const sid=(req.headers.cookie||'').split(/;\s*/).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1)||'';
   let body={};
   if(op!=='catalogo')ensure(req.headers['x-viniteca']==='panel'&&(!req.headers['sec-fetch-site']||req.headers['sec-fetch-site']==='same-origin'),'Solo se permite el acceso desde el panel.',403);
   if(write){
    ensure(req.headers.origin===origin&&/^application\/json(?:;|$)/i.test(req.headers['content-type']||''),'Origen no permitido.',403);
    const max=op==='foto'?2900000:90000;ensure(+req.headers['content-length']<=max,'Tamaño no permitido.',413);
    if(typeof req.body==='object'&&req.body!==null&&!Buffer.isBuffer(req.body))body=req.body;
    else{
     const chunks=[];let size=0;
     if(!req.body)for await(const chunk of req){size+=chunk.length;ensure(size<=max,'Datos demasiado grandes.',413);chunks.push(chunk)}
     try{body=JSON.parse(req.body||Buffer.concat(chunks).toString())}catch{ensure(false,'Datos inválidos.')}
    }
    ensure(body&&typeof body==='object'&&!Array.isArray(body));
   }
   const ip=local?'local':String(req.headers['x-vercel-forwarded-for']||req.headers['x-real-ip']||'edge').split(',')[0].trim();
   const {status=200,result,cookie}=await store.run(async data=>processPanel({seed,data,op,body,sid,ip,photo:async encoded=>{
    const {path,bytes}=imageData(encoded);await store.image(path,bytes);return '/gestion/'+path
   }}));
   if(cookie!==undefined)res.setHeader('Set-Cookie',cookieName+'='+cookie+'; Path=/; Max-Age='+(cookie?28800:0)+'; HttpOnly; SameSite=Strict'+(local?'':'; Secure'));
   json(status,result);
  }catch(e){if(!e.status)console.error('Error de operación',op,e.name,e.code||'');json(e.status||503,{ok:false,error:e.status?e.message:'El almacenamiento está temporalmente fuera de servicio.'})}
 }
}


// Transporte de servidor a servidor. La URL es fija y se rechazan las redirecciones.
const baseUrl='https://viniteca.com.pe/vn-datos-v1/index.php';
export function almacen({key,init,request=fetch}){
 if(!/^[A-Za-z0-9_-]{43,96}$/.test(key||''))throw Error('Falta la configuración privada.');
 const exchange=async(op,{path='',bytes,revision=''}={})=>{
  const r=await request(baseUrl,{method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(6500),
   headers:{'Content-Type':'application/octet-stream','X-Vn-Store':key,'X-Vn-Action':op,'X-Vn-Revision':revision,'X-Vn-Photo':path},body:bytes});
  if(r.status===409)throw Object.assign(Error('Otro usuario hizo cambios. Actualiza y vuelve a intentarlo.'),{status:409});
  if(r.status===404&&op==='foto')return null;
  if(!r.ok)throw Error('Almacén no disponible.');
  return r
 };
 return {
  async run(fn){
   const r=await exchange('leer');
   const rev=r.headers.get('x-vn-revision');
   if(!/^(nuevo|[a-f0-9]{64})$/.test(rev||''))throw Error('No se pudo identificar la versión.');
   const d=rev==='nuevo'?init():await r.json();
   if(!Array.isArray(d.users)||!d.users.length||!Number.isInteger(d.revision))throw Error('Estado inválido.');
   const result=await fn(d);
   if(result.commit && !(rev==='nuevo' && !d.users[0]?.digest)){
    const bytes=Buffer.from(JSON.stringify(d));
    if(bytes.length>3500000)throw Object.assign(Error('Se alcanzó el límite de datos de gestión. Las fotos se almacenan por separado.'),{status:413});
    await exchange('guardar',{bytes,revision:rev});
   }
   return result
  },
  async image(path,bytes){
   if(!/^foto\/[a-f0-9]{64}\.(?:webp|jpg|png)$/.test(path))throw Error('Ruta no válida.');
   const r=await exchange(bytes?'subir':'foto',{path,bytes});
   if(!bytes&&r)return Buffer.from(await r.arrayBuffer());
   return null
  }
 }
}

// Se combina con operaciones, http y almacen al preparar la carpeta publicar.
import {readFileSync} from 'node:fs';
const site='https://viniteca.vercel.app';
let app;
function firstUse(){
 const {VINITECA_RESPONSABLE:addr,VINITECA_INVITACION:invite,VINITECA_VENCE:until}=process.env;
 if(!addr||!/^[a-f0-9]{64}$/.test(invite||'')||!Number.isSafeInteger(Number(until))||Number(until)<=Date.now())throw Error('Falta inicializar el acceso.');
 const first=initial(addr,invite);
 first.users[0].until=Number(until);
 return first
}
export default async function gestion(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const route=String(req.query?.ruta||new URL(req.url,site).pathname.replace(/^\/gestion\//,''));
 if(process.env.VERCEL_ENV!=='production'||req.headers.host!==new URL(site).host){res.statusCode=404;res.end();return}
 try{
  if(!app){
   const seed=JSON.parse(readFileSync(process.cwd()+'/viniteca-datos.json','utf8'));
   aplicarAnteriores(seed,paresHistoricos);completarPaises(seed);app=handler({seed,store:almacen({key:process.env.VINITECA_ALMACEN,init:firstUse}),origin:site});
  }
  await app(req,res,route)
 }catch{
  res.statusCode=503;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({ok:false,error:'La conexión con el almacén aún no está disponible.'}))
 }
}
