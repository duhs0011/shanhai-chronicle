"""Compile small map metadata once. The browser downloads outlines on demand."""
import hashlib,json,math,re
from pathlib import Path
root=Path(__file__).resolve().parent
def load(name):return json.loads((root/name).read_text())
def compact(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def point(x,y):return x*math.cos(y*.0118),-y*(1.23-.000019*y*y)
def measure(features,cities):
    meta=[];winners=[None]*len(cities);ranks=[None]*len(cities)
    for i,(name,sub,part,polys) in enumerate(features):
        area=0;big=-1;found=set()
        for rings in polys:
            p=rings[0];ls=[point(x,y) for x,y in zip(p[::2],p[1::2])]
            x,y=zip(*ls);bx=(min(x),min(y),max(x),max(y))
            line=list(zip(ls,ls[1:]+ls[:1]))
            weight=[a*d-b*c for (a,b),(c,d) in line]
            mass=sum(weight)
            area+=abs(mass)/2
            if abs(mass)>big:
                big=abs(mass);box=bx
                center=[sum((a[k]+b[k])*w for (a,b),w in zip(line,weight))/(3*mass) for k in range(2)] if abs(mass)>.0000001 else [(bx[k]+bx[k+2])/2 for k in range(2)]
            for j,(u,v) in enumerate(cities):
                if bx[0]<=u<=bx[2] and bx[1]<=v<=bx[3] and sum((b>v)!=(d>v) and u<(c-a)*(v-b)/(d-b)+a for (a,b),(c,d) in line)%2:
                    found.add(j)
        rank=(bool(re.search(r'hunter|gather|pastoral|fishers|farmers|people|culture|Siberian|Khoisan|Saami|Ainu|Athabaskan|^Bantu|Dorset|Thule|tribes|aboriginal',name,re.I)),area)
        for j in found:
            if ranks[j] is None or rank<ranks[j]:ranks[j]=rank;winners[j]=i
        meta.append([name,sub,part,round(area,3),[round(p,3) for p in box],[round(p,3) for p in center]])
    return meta,winners
def build(folder):
    db={key:load(name+'.json') for key,name in dict(extra='extra-names',events='events',sites='sites',cities='cities',sources='city-sources',land='maps/land').items()}
    if any(e['year']>1945 for e in db['events']+db['sites']) or any(r[1]>1945 for c in db['cities'] for r in c[4]):
        raise ValueError('世界篇的事件、遗址和城市记录止于 1945 年')
    maps={};preloaded={};lookup={}
    coords=[point(c[1],c[2]) for c in db['cities']]
    (folder/'shapes').mkdir(parents=True,exist_ok=True)
    for file in sorted((root/'maps').glob('*.json')):
        if file.stem=='land':continue
        data=load(file)
        y=data['year'];features=data['features']
        if y>1945:raise ValueError('世界篇的图幅止于 1945 年')
        maps[y],lookup[y]=measure(features,coords)
        outlines=[e[3] for e in features]
        if y==1500:preloaded[y]=outlines
        else:(folder/'shapes'/f'{y}.json').write_text(compact(outlines))
    db.update(maps=maps,geoms=preloaded,lookup=lookup)
    (folder/'atlas-data.js').write_text('const DATA='+compact(db)+';\n')
if __name__=='__main__':
    build(root)
    # Rev new scripts and styles together so an old cached range cannot leak into the UI.
    def asset(match):
        ref=match[1]
        digest=hashlib.sha256((root/ref).read_bytes()).hexdigest()[:16]
        return '"'+ref+'?v='+digest+'"'
    page=root/'index.html'
    page.write_text(re.sub(r'"((?:\.\./)?[-a-z]+\.(?:js|css))(?:\?v=[a-f0-9]+)?"',asset,page.read_text()))
