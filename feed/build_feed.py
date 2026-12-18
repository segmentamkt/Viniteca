import re,json,csv,html,sys,urllib.request
from concurrent.futures import ThreadPoolExecutor
UA={'User-Agent':'Mozilla/5.0'}
def get(u):
    for _ in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=25).read().decode('utf8','ignore')
        except Exception: pass
    return ''
base='https://viniteca.com.pe'
home=get(base+'/')
cats=set(re.findall(r'href="(https://viniteca\.com\.pe/\d+-[^"#?]+)"',home))
prod=set()
isprod=lambda u: re.search(r'/\d+-[^/]+\.html$',u)
def crawl_cat(c):
    out=set();p=1
    while p<=30:
        h=get(c+('?page=%d'%p if p>1 else ''))
        links={html.unescape(x) for x in re.findall(r'href="(https://viniteca\.com\.pe/[^"#?]+/\d+-[^"#?]+\.html)"',h)}
        if not links-out: break
        out|=links;p+=1
    return out
with ThreadPoolExecutor(8) as ex:
    for s in ex.map(crawl_cat,sorted(cats)): prod|=s
print('cats',len(cats),'prods',len(prod),file=sys.stderr)
def parse(u):
    h=get(u)
    qty=None;oosp=0
    m=re.search(r'id="product-details"[^>]*data-product="([^"]+)"',h)
    if m:
        try:
            dp=json.loads(html.unescape(m.group(1)));qty=int(dp.get('quantity_all_versions',dp.get('quantity',0)) or 0);oosp=int(dp.get('allow_oosp') or 0)
        except Exception: pass
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        try: d=json.loads(m)
        except: continue
        if isinstance(d,dict) and d.get('@type')=='Product':
            o=d.get('offers',{})
            if isinstance(o,list): o=o[0]
            if qty is None: instock='InStock' in str(o.get('availability',''))
            else: instock=qty>0 or oosp==1
            img=d.get('image') if isinstance(d.get('image'),str) else (d.get('image') or [''])[0]
            img=re.sub(r'/(\d+)-home_default/',r'/\1-large_default/',img)
            return dict(id='ps-'+str(d.get('sku','')),title=d.get('name','').strip(),description=(d.get('description') or d.get('name')).strip(),
              availability='in stock' if instock else 'out of stock',condition='new',
              price='%s PEN'%o.get('price'),link=u,image_link=img,brand=(d.get('brand') or {}).get('name','La Viniteca'),
              quantity_to_sell_on_facebook=(qty if qty is not None else ''))
    return None
with ThreadPoolExecutor(8) as ex: rows=[r for r in ex.map(parse,sorted(prod)) if r and r['price']!='None PEN']
seen={};
for r in rows: seen[r['id']]=r
rows=list(seen.values())
w=csv.DictWriter(open(sys.argv[1] if len(sys.argv)>1 else 'feed_viniteca.csv','w',newline='',encoding='utf8'),fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
print(len(rows),'productos',sum(r['availability']=='in stock' for r in rows),'en stock')
