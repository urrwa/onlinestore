import json, re, glob, os, sys, collections
CAT=sys.argv[2] if len(sys.argv)>2 else '/tmp/cat'; OUT=sys.argv[1]
mapping=[l.split() for l in open(os.path.join(os.path.dirname(__file__),'collections-map.txt')) if l.strip()]
def kw(t, rules, default):
    for sub, pat in rules:
        if re.search(pat, t, re.I): return sub
    return default
FROZEN=[('ice-cream',r'ice ?cream|kulfi|cone|magnum|cornetto'),('nuggets-fries',r'fries|nugget|crispoes|tender pop|strips'),('frozen-vegetables',r'\bpeas\b|vegetable|\bcorn\b|spinach|okra|mixed veg'),('frozen-snacks',r'paratha|samosa|roll|kabab|kebab|patt|snack|shami|pakora|wings|bun|nugget|cutlet')]
BEV=[('mineral-water',r'\bwater\b'),('energy-drinks',r'energy|stimulant|red ?bull|sting|monster|power horse|predator'),('hot-chocolate',r'hot chocolate|cocoa'),('matcha-green-tea',r'green tea|matcha'),('instant-drinks',r'tang|powder|instant|squash|sharbat|syrup|rooh afza|jam-e-shirin'),('juices',r'juice|nectar|nesfruita|nesfruta|frooti|slice'),('soft-drinks',r'cola|coke|pepsi|sprite|fanta|7 ?up|soda|dew|mirinda|carbonated|\bcsd\b|pakola|gourmet|next')]
ACR={'LU','FF','UHT','BBQ','USB','LED','AA','AAA','PK','XL','XXL','XXXL','MAC','NYX','CC','BB','SPF','UV','TV','DC','ZB','PH','3D','HD','SP','CP','HR','TP','FP','KFC','UK','USA','IR'}
UNITS={'ml':'ML','gm':'GM','g':'G','kg':'KG','ltr':'LTR','l':'L','pcs':'PCS','pc':'PC','mm':'MM','cm':'CM'}
def title(t):
    t=re.sub(r'\s*-\s*carton\b',' (Carton)',t,flags=re.I)
    t=re.sub(r'\s+',' ',t).strip()
    out=[]
    for w in t.split(' '):
        lw=w.lower()
        m=re.fullmatch(r'([\d.,/*x+]+)([a-z]+)?',lw)
        if m:
            u=m.group(2); out.append(m.group(1)+(UNITS.get(u,u.upper()) if u else '')); continue
        if lw in UNITS: out.append(UNITS[lw]); continue
        core=re.sub(r'[^A-Za-z0-9&]','',w).upper()
        if core in ACR: out.append(w.upper()); continue
        out.append(re.sub(r"(^|[(&/-])([a-z])", lambda m:m.group(1)+m.group(2).upper(), lw))
    return ' '.join(out)
seen=set(); res=collections.defaultdict(lambda: collections.defaultdict(list)); stats=collections.Counter()
skipped=collections.Counter()
for row in mapping:
    target, handles = row[0], row[1:]
    cat, sub = target.split('/')
    for h in handles:
        for f in sorted(glob.glob(f'{CAT}/{h}.*.json'), key=lambda x:int(x.split('.')[-2])):
            try: prods=json.load(open(f))['products']
            except Exception: continue
            for p in prods:
                if p['id'] in seen: continue
                vs=[v for v in p['variants'] if v.get('available')]
                if not vs: skipped['unavailable']+=1; continue
                v=vs[0]; price=float(v['price'])
                if price<=0: continue
                imgs=p.get('images') or []
                if not imgs: skipped['no photo']+=1; continue
                t=p['title']
                if re.search(r'cheese',t,re.I) and cat=='dairy-eggs': skipped['cheese']+=1; continue
                if re.search(r'\((lahore|islamabad|rawalpindi|faisalabad|sialkot)[^)]*only\)',t,re.I): skipped['city only']+=1; continue
                s=sub
                if sub=='*':
                    s = kw(t,FROZEN,'frozen-meals') if cat=='frozen-foods' else kw(t,BEV,'cold-beverages')
                elif cat=='beverages' and sub=='tea' and re.search(r'green tea|matcha',t,re.I): s='matcha-green-tea'
                seen.add(p['id'])
                cmp=v.get('compare_at_price'); cmp=float(cmp) if cmp else None
                img=imgs[0]['src'].split('?')[0]
                res[cat][s].append({'name':title(t),'price':round(price),**({'originalPrice':round(cmp)} if cmp and cmp>price else {}),'image':img+'?width=400'})
                stats[f'{cat}/{s}']+=1
os.makedirs(OUT,exist_ok=True)
for cat,subs in res.items():
    json.dump(subs,open(f'{OUT}/{cat}.json','w'),separators=(',',':'),ensure_ascii=False)
print(sum(stats.values()), dict(skipped))
for k,v in sorted(stats.items()): print(k,v)
